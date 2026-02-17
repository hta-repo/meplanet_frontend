<template>
  <vx-card title="Zone Data">
    <div class="vx-row mt-4">
      <div class="vx-col sm:w-6/12 w-full ml-auto">
        <vx-input-group class="mb-base">
          <flat-pickr v-model="date" name="booking_date" :config="configdatePicker" id="date"
            style="float: right;width: 300px;" />
          <template slot="append">
            <div class="append-text btn-addon">
              <vs-button color="warning" @click="getAllData">Search</vs-button>
            </div>
          </template>
        </vx-input-group>
      </div>
      <div class="vx-col sm:w-4/12 w-full pt-2 pl-10">
        <vs-checkbox v-model="warrenty_check" :vs-value="warrenty_check">Warranty Check</vs-checkbox>
      </div>
      <div class="vx-col sm:w-2/12 w-full">
        <img src="./../../../public/csv.png" class="image_disabled"
          style="cursor: pointer;display: inline;margin-top: -8px !important;"
          v-show="$store.state.AppUserRole.zone_wise_report_export || $store.state.AppActiveUser.role_id == 1"
          @click="DownloadFile()" width="40" height="50">
      </div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col sm:w-3/12 w-full">
        <vx-input-group class="mb-base">
          <vs-input autocomplete="off" placeholder="Search Booking ID" name="name" v-model="booking_id" />
          <template slot="append">
            <div class="append-text btn-addon">
              <vs-button color="warning" @click="getAllData">Search</vs-button>
            </div>
          </template>
        </vx-input-group>
      </div>
      <div class="vx-col sm:w-3/12 w-full">
        <vs-select autocomplete name="zone" v-model="zone" width="100%" placeholder="Select Zone">
          <vs-select-item :key="index" :value="item.id" :text="item.zone_name" v-for="(item, index) in allZone" />
        </vs-select>
      </div>
      <div class="vx-col sm:w-3/12 w-full">
        <vs-select autocomplete name="zone_group" v-model="zone_group" width="100%" placeholder="Select Zone Group">
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allZoneGroup" />
        </vs-select>
      </div>
      <div class="vx-col sm:w-3/12 w-full">
        <vs-select autocomplete name="status_id" v-model="status_id" width="100%" placeholder="Select Status">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in booking_statuses" />
        </vs-select>
      </div>
    </div>

    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
      <p>{{ alert_message }}</p>
    </vs-alert><br>

    <vs-table :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems"
      noDataText="No Data Found" :data="zoneData">
      <!-- <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                  <flat-pickr v-model="date" name="booking_date" :config="configdatePicker" id="date"  />
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllData">Search</vs-button></li>
            </ul>
          </template> -->

      <template slot="thead">
        <vs-th>Zone</vs-th>
        <vs-th>Booking</vs-th>
        <vs-th>Warranty Claims</vs-th>
        <vs-th>Resolved Count</vs-th>
        <vs-th>Total</vs-th>
        <vs-th>Working Days</vs-th>
        <vs-th>Per day Average</vs-th>
        <vs-th>Relative %</vs-th>

      </template>
      <template slot-scope="">
        <vs-tr :state="indextr + 1 == 1 ? 'success' : ''" :key="indextr" v-for="(tr, indextr) in zoneData">
          <vs-td>
            {{ zoneData[indextr].zone_name }}
          </vs-td>
          <vs-td :data="zoneData[indextr].bookingCount">
            {{ (zoneData[indextr].bookingCount) }}
          </vs-td>
          <vs-td :data="zoneData[indextr].warrantyCount">
            {{ (zoneData[indextr].warrantyCount) }}
          </vs-td>
          <vs-td :data="zoneData[indextr].resolvedCount">
            {{ (zoneData[indextr].resolvedCount) }}
          </vs-td>
          <vs-td :data="zoneData[indextr].total">
            {{ (zoneData[indextr].total) }}
          </vs-td>
          <vs-td :data="zoneData[indextr].daysCount">
            {{ zoneData[indextr].daysCount }}
          </vs-td>
          <!-- <vs-td :data="zoneData[indextr].perDay">
            {{ precise_round(zoneData[indextr].perDay) }}
          </vs-td> -->
          <vs-td :data="zoneData[indextr].bookingCount / zoneData[indextr].daysCount">
            {{ precise_round(zoneData[indextr].bookingCount / zoneData[indextr].daysCount) }}
          </vs-td>
          <vs-td :data="zoneData[indextr].bookingCount / totalJobs * 100">
            {{ precise_round(zoneData[indextr].bookingCount / totalJobs * 100) }}%
          </vs-td>
          <!-- <vs-td :data="zoneData[indextr].resolvedCount / zoneData[indextr].totalSum * 100">
            {{ precise_round(zoneData[indextr].resolvedCount / zoneData[indextr].totalSum * 100) }}%
          </vs-td> -->
          <!-- <vs-td :data="zoneData[indextr].total/zoneData[indextr].totalSum *100">
                      {{precise_round(zoneData[indextr].total/zoneData[indextr].totalSum *100)}}%
                  </vs-td> -->

        </vs-tr>
        <vs-tr>
          <vs-th class="customTh">
            Grand Total
          </vs-th>
          <vs-th>
            {{ totalJobs }}
          </vs-th>
          <vs-th>
            {{ totalWarranty }}
          </vs-th>
          <vs-th>
            {{ resolvedSum }}
          </vs-th>
          <vs-th>
            {{ totalSum }}
          </vs-th>
          <vs-th>
          </vs-th>
          <vs-th>
          </vs-th>
          <vs-th>
          </vs-th>
        </vs-tr>
        <vs-tr>
          <vs-th class="customTh">

            Relative %
          </vs-th>
          <vs-th>
            {{ precise_round(totalJobs / totalSum * 100) }}%
          </vs-th>
          <vs-th>
            {{ precise_round(totalWarranty / totalSum * 100) }}%
          </vs-th>
          <vs-th>
            {{ precise_round(resolvedSum / totalSum * 100) }}%
          </vs-th>
          <vs-th>
          </vs-th>
          <vs-th>
          </vs-th>
          <vs-th>
          </vs-th>
          <vs-th>
          </vs-th>
        </vs-tr>
      </template>
    </vs-table>
  </vx-card>
</template>
<style>
.customTh {
  background-color: darkgrey;
  color: azure;
}
</style>
<script>
import axios from '../../axios.js'
import store from '../../store/store.js'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import config from '../../../config.js'
import $ from 'jquery'

export default {
  data() {
    return {
      'alert_message': '',
      'alert_type': '',
      'zoneData': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems: [2],
      allManufacturers: {},
      allAssetType: {},
      allZone: [],
      allZoneGroup: [],
      limit: 10,
      page: 1,
      totalItems: null,
      totalJobs: 0,
      totalWarranty: 0,
      totalSum: 0,
      resolvedSum: 0,
      date: '',
      booking_id: '',
      zone: '',
      zone_group: '',
      status_id: '',
      warrenty_check: false,
      booking_statuses: config.booking_statuses,
      week_start: moment().startOf('week').format('DD-MM-YYYY'),
      week_end: moment().endOf('week').format('DD-MM-YYYY'),
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ],
      week: 44,
      configdatePicker: {
        // minDate: new Date(),
        mode: "range",
        dateFormat: "d-m-Y",
        defaultDate: [moment().startOf('week').toDate(), moment().endOf('week').toDate()],
        onChange: ([start, end]) => {
          if (start && end) {
            this.week_start = moment(start).format('DD-MM-YYYY')
            this.week_end = moment(end).format('DD-MM-YYYY')

          }
        }
      },
      search: null
    }
  },
  mounted() {
    this.getAllData();
    this.getAllZone();
    this.getAllZoneGroup();
  },
  components: {
    flatPickr,
  },
  methods: {
    handleChangePage(page) {
      this.page = page;
      this.getAllData();
    },

    handleSearch(e) {
      this.search = e.target.value;
      this.getAllData();
    },
    precise_round(num, decimals = 2) {
      if (!isFinite(num)) {
        return 0;
      }
      return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },

    // precise_round(num, decimals = 2) {
    //   return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
    // },
    getAllZone() {
      axios.get('/api/get_all_zone?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allZone = result.data.data })
    },
    getAllZoneGroup() {
      axios.get('/api/get_all_zone_group?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allZoneGroup = result.data.data })
    },
    getAllData() {
      this.$vs.loading()

      if (this.warrenty_check) {
        this.warrenty_check = 'Warranty'
      }
      else {
        this.warrenty_check = ''
      }

      var url = '/api/zone_wise_weekly_summary?week_start=' + this.week_start + '&week_end=' + this.week_end + '&booking_id=' + this.booking_id + '&zone_group=' + this.zone_group + '&status_id=' + this.status_id + '&warrenty_check=' + this.warrenty_check + '&zone=' + this.zone + '&page=' + this.page + '&limit=' + this.limit;

      if (this.search)
        url += '&search=' + this.search
      axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          $(".image_disabled").prop("disabled", false).css({
            'opacity': '1',
            'pointer-events': 'auto',
          });
          this.zoneData = result.data.data

          this.totalItems = result.data.data.total
          this.totalWarranty = 0;
          this.totalJobs = 0;
          this.totalSum = 0;
          this.resolvedSum = 0;
          result.data.data.map((obj) => {
            this.totalWarranty += parseInt(obj.warrantyCount);
            this.totalJobs += parseInt(obj.bookingCount);
            this.resolvedSum += parseInt(obj.resolvedCount);
            this.totalSum += parseInt(obj.total);
            return obj
          })

        }, (err) => {
          this.$vs.loading.close()
          $(".image_disabled").attr('disabled', 'disabled').css({
            'opacity': '0.5',
            'pointer-events': 'none',
          });
          this.zoneData = []
          this.$vs.notify({
            time: 2500,
            title: 'Data Not Found',
            text: 'Error',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    DownloadFile() {
      this.$vs.loading()

      if (this.warrenty_check) {
        this.warrenty_check = 'warranty'
      }
      else {
        this.warrenty_check = ''
      }

      var url = '/api/download_zone_wise_weekly_summary?week_start=' + this.week_start + '&week_end=' + this.week_end + '&booking_id=' + this.booking_id + '&zone_group=' + this.zone_group + '&status_id=' + this.status_id + '&warrenty_check=' + this.warrenty_check + '&zone=' + this.zone + '&page=' + this.page + '&limit=' + this.limit;

      axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          console.log(result)
          let blob = new Blob([result.data.data], {
            type: 'text/csv'
          })
          let link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          link.download = 'ZoneWiseWeeklySummary From ' + this.week_start + ' To ' + this.week_end + '.csv'
          link.click()
        })
    },

  }

}
</script>