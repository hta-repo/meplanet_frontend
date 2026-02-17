<template>
  <vx-card title="Ledger">

    <div class="vx-row mt-2">

      <div class="vx-col sm:w-1/12 custRow pt-6 w-full">
        <vs-input autocomplete="off" class="w-10/12" @keyup="allowSearch" placeholder="Job ID" v-validate="'required'"
          name="name" v-model="job_id" />
      </div>

      <div class="vx-col sm:w-3/12 custRow pt-6 w-full">
        <flat-pickr v-model="date" label="Date Range" name="booking_date" :config="configdatePicker" id="date" />
      </div>
      <div class="vx-col sm:w-2/12 custRow pt-6 w-full">
        <vs-select name="coa_id" autocomplete v-model="type" placeholder="Select COA" id="coa_id"
          @change="changeType($event)" v-validate="'required'">
          <vs-select-item :key="index" :value="JSON.stringify([item.id, item.name])" :text="item.name"
            v-for="(item, index) in allCOA" />
        </vs-select>
      </div>
      <template v-if="type && type == 'TP'">
        <div class="vx-col sm:w-3/12 custRow pt-6 w-full">
          <vs-select autocomplete v-model="tech_id" name="tech_id" placeholder="Select Tech Partner">
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allTech_partner" />
          </vs-select>
        </div>
      </template>
      <template v-else>
        <div class="vx-col sm:w-3/12 custRow pt-6 w-full" v-if="type && type == 'Vendors'">
          <vs-select autocomplete v-model="user_id" name="user_id" placeholder="Select Person" id="user_id">
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allUsers" />
          </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 custRow pt-6 w-full" v-else>
          <vs-select autocomplete v-model="user_id" name="user_id" placeholder="Select Person" id="user_id">
            <vs-select-item :key="index" :value="item.id" :text="item.full_name" v-for="(item, index) in allUsers" />
          </vs-select>
        </div>
      </template>
      <div class="vx-col sm:w-2/12 custRow pt-6 w-full">
        <vs-button class="ml-2" color="warning" :disabled="allow_search" @click="getLedgerReport">Search</vs-button>
      </div>
      <div class="vx-col sm:w-1/12 custRow pt-6 w-full">
        <img src="./../../../public/csv.png" class="csv_img"
          v-show="$store.state.AppUserRole.ledger_report_export || $store.state.AppActiveUser.role_id == 1"
          @click="downloadLedgerReport()" width="40" height="50">
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col sm:w-12/12 pt-6 w-full">
        <vs-table :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems"
          noDataText="" :data="ledgerData">
          <template slot="thead">
            <vs-th>Sr.</vs-th>
            <vs-th>Transaction Date</vs-th>
            <vs-th>Job ID</vs-th>
            <vs-th>Description</vs-th>
            <vs-th class="rightCol">Dr. Amount</vs-th>
            <vs-th class="rightCol">Cr. Amount</vs-th>
          </template>
          <template slot-scope="">
            <vs-tr :key="index" v-for="(tr, index) in ledgerData">
              <vs-td>{{ tr.sr }}</vs-td>
              <vs-td>{{ formatDate(tr.created_at) }}</vs-td>
              <vs-td>{{ tr.booking ? tr.booking.booking_id : "" }}</vs-td>
              <vs-td>{{ tr.note }}</vs-td>
              <vs-td style="text-align: right;">{{ tr.type == 'debit' ? (tr.amount).toFixed(2) : "0.00" }}</vs-td>
              <vs-td style="text-align: right;">{{ tr.type == 'credit' ? (tr.amount).toFixed(2) : "0.00" }}</vs-td>
            </vs-tr>
          </template>
        </vs-table>
      </div>
    </div>


  </vx-card>
</template>

<script>
import axios from "../../axios.js";
import store from "../../store/store.js";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import moment from "moment";

export default {
  data() {
    return {
      job_id: "",
      allow_search: true,
      limit: 10,
      page: 1,
      date: "",
      type: "",
      user_id: "",
      coa_id: "",
      tech_id: "",
      allCOA: [],
      allUsers: [],
      ledgerData: [],
      totalItems: 10,
      allTech_partner: [],
      week_start: moment().startOf("week").format("DD-MM-YYYY"),
      week_end: moment().endOf("week").format("DD-MM-YYYY"),
      configdatePicker: {
        mode: "range",
        dateFormat: "d-m-Y",
        defaultDate: [
          moment().startOf("week").toDate(),
          moment().endOf("week").toDate(),
        ],
        onChange: ([start, end]) => {
          if (start && end) {
            this.week_start = moment(start).format("DD-MM-YYYY");
            this.week_end = moment(end).format("DD-MM-YYYY");
          }
        },
      },
      search: null,
    };
  },
  mounted() {
    this.getAllChartOfAccounts();
    this.getAllTechPartnersData();
  },
  components: {
    flatPickr,
  },
  methods: {
    getSrNumber(i) {
      return i + 1;
    },
    changeType(event) {

      let selected = JSON.parse(event);

      let id = selected[0]
      let name = selected[1]

      this.coa_id = id;
      this.type = name;
      // Clearing the user dropdown
      this.user_id = "";
      this.tech_id = "";
      // --------------

      if (name == 'Vendors') {
        this.getAllVendorData()
      } else if (name == 'Customer') {
        this.getAllUsersByCOA(2)
      } else if (name == 'Service Sales') {
        this.getAllUsersByCOA(53)
      } else if (name == 'Staff') {
        this.getAllUsersByCOA()
      }

      this.allow_search = false;

    },

    handleChangePage(page) {
      this.page = page;
      this.getLedgerReport()
    },

    precise_round(num, decimals = 2) {
      return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },

    getAllChartOfAccounts() {
      axios
        .get("/api/get_all_coa", {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + store.state.authToken,
          },
        })
        .then((result) => {
          this.allCOA = result.data.data;
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error in COA listing.',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        });
    },

    getAllUsersByCOA(id = null) {
      let api_url = `/api/all_users`;
      if (id !== "" && id !== null) {
        api_url = `/api/all_users?role_id=${id}`;
      }
      axios
        .get(api_url, {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + store.state.authToken,
          },
        })
        .then((result) => {
          this.allUsers = result.data.data;
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error in fetching persons.',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        });
    },

    getAllVendorData() {
      let api_url = `/api/get_all_vendor?status=1`;
      axios
        .get(api_url, {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + store.state.authToken,
          },
        })
        .then((result) => {
          this.allUsers = result.data.data;
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error in fetching persons.',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        });
    },

    getLedgerReport() {

      this.$vs.loading()

      var url = '/api/ledger_report?week_start=' + this.week_start + '&week_end=' + this.week_end + '&page=' + this.page + '&limit=' + this.limit;

      if (this.user_id) {
        url += '&user_id=' + this.user_id;
      }
      if (this.coa_id) {
        url += '&coa_id=' + this.coa_id;
      }
      if (this.job_id) {
        url += '&booking_id=' + this.job_id;
      }
      if (this.tech_id) {
        url += '&tech_id=' + this.tech_id;
      }

      axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          this.ledgerData = result.data.data.data
          this.totalItems = result.data.data.total
          let sr = result.data.data.from - 1;
          this.ledgerData = result.data.data.data.map((obj) => {
            obj.sr = sr = sr + 1
            return obj
          })
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error in fetching data.',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },

    formatDate(value) {
      return moment(value).format("DD-MM-YYYY")
    },

    downloadLedgerReport() {

      this.$vs.loading()

      var url = '/api/download_ledger_report?week_start=' + this.week_start + '&week_end=' + this.week_end + '&page=' + this.page + '&limit=' + this.limit;

      if (this.user_id) {
        url += '&user_id=' + this.user_id;
      }
      if (this.coa_id) {
        url += '&coa_id=' + this.coa_id;
      }
      if (this.job_id) {
        url += '&booking_id=' + this.job_id;
      }
      if (this.tech_id) {
        url += '&tech_id=' + this.tech_id;
      }

      axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          let blob = new Blob([result.data.data], {
            type: 'text/csv'
          })
          let link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          link.download = 'LedgerReport From ' + this.week_start + ' To ' + this.week_end + '.csv'
          link.click()
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error in fetching data.',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    getAllTechPartnersData() {
      axios.get('/api/get_all_tech_partner?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allTech_partner = result.data.data
        })
    },

    allowSearch() {
      if (this.job_id.length > 0) {
        this.allow_search = false;
      } else {
        this.allow_search = true;
      }
    }

  },
};
</script>

<style>
.customTh {
  background-color: darkgrey;
  color: azure;
}

.custRow {
  text-align: center;
}

.con-select,
.flatpickr-input,
.vs-button {
  width: 100% !important;
}

.rightCol .vs-table-text {
  justify-content: flex-end !important;
}

.csv_img {
  margin-left: 20px;
  cursor: pointer;
}
</style>