<template>
  <vx-card title="Assignments">

    <div class="vx-row mt-2">
      <div class="vx-col sm:w-3/12 pt-12 w-full">
        <flat-pickr v-model="date" label="Date Range" name="booking_date" :config="configdatePicker" id="date" style="
    width: 100%;
" />
      </div>

      <div class="vx-col sm:w-3/12 pt-6 w-full">
        <vs-select v-validate="'required'" label="Type" name="type" v-model="type" @change="changeType($event)"
          placeholder="Select Type" width="100%">
          <!-- <vs-select-item key="All" value="" text="Select"  /> -->
          <vs-select-item key="Asset" value="Asset" text="Asset" />
          <vs-select-item key="Toolkit" value="Toolkit" text="Toolkit" />
          <vs-select-item key="Tool" value="Tool" text="Tool" />
          <vs-select-item key="Vehicle" value="Vehicle" text="Vehicle" />
        </vs-select>
      </div>


      <div v-if="type == 'Vehicle'" class="vx-col sm:w-3/12 pt-6 w-full">
        <vs-select v-validate="'required'" label="Select vehicle" name="vehicle_id" v-model="vehicle_id"
          placeholder="Select vehicle" width="100%">
          <vs-select-item key="All" value="" text="Select" />
          <vs-select-item :key="index" :value="item.id" :text="item.reg_no" v-for="(item, index) in allVehicles" />
        </vs-select>
      </div>
      <div v-if="type == 'Toolkit'" class="vx-col sm:w-3/12 pt-6 w-full">

        <vs-select name="toolkit_id" label="Select toolkit" v-model="toolkit_id" placeholder="Select toolkit"
          width="100%">
          <vs-select-item :key="index" :value="toolkit.id" :text="toolkit.bag_no"
            v-for="(toolkit, index) in allToolkits" />
        </vs-select>

      </div>
      <div v-if="type == 'Asset'" class="vx-col sm:w-3/12 pt-6 w-full">

        <vs-select  name="asset_id" label="Select assets" v-model="asset_id" placeholder="Select assets"
          width="100%">
          <vs-select-item :key="index" :value="assets.id" :text="assets.asset_code"
            v-for="(assets, index) in allAssets" />
        </vs-select>

      </div>
      <div v-if="type == 'Tool'" class="vx-col sm:w-3/12 pt-6 w-full">

        <vs-select  name="tool_id" label="Select tool" v-model="tool_id" placeholder=" Select tool" width="100%">
          <vs-select-item :key="index" :value="tools.id" :text="tools.name" v-for="(tools, index) in allTools" />
        </vs-select>

      </div>
      <div  class="vx-col sm:w-3/12 pt-12 w-full">

        <vs-button class="ml-2" color="warning" @click="getAllData">Search</vs-button>

        </div>
    </div>



    <vs-table  @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true"
      @change-page="handleChangePage" :total="totalItems" noDataText="" :data="allLogs">

      <template slot="header" class="header-custom-style">
        <ul class="demo-alignment mb-5" style="justify-content:left">

  

        </ul>
      </template>

      <template slot="thead">
        <vs-th>Sr#</vs-th>
        <vs-th>Date & Time</vs-th>
        <vs-th>Description</vs-th>
        <vs-th>Updated By</vs-th>
        <vs-th>Assigned To</vs-th>
      </template>

      <template slot-scope="">
        <vs-tr :key="indextr" v-for="(tr, indextr) in allLogs">
          <vs-td>
            {{indextr+1}}
          </vs-td>
          <vs-td :data="allLogs[indextr].created_at">
            {{ new Date(allLogs[indextr].created_at).toDateString() }}
          </vs-td>
          <vs-td :data="allLogs[indextr].type">
            {{ allLogs[indextr].type }}
          </vs-td>
        
          <vs-td :data="allLogs[indextr].created_by.full_name">
            {{ allLogs[indextr].created_by.full_name }}
          </vs-td>
          <vs-td v-if="allLogs[indextr].user"  >
            {{ allLogs[indextr].user.full_name }}
          </vs-td>
          <vs-td v-else  >
           
          </vs-td>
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

export default {
  data() {
    return {
      'alert_message': '',
      'alert_type': '',
      'zoneData': [],
      'activeConfirm': false,
      'del_category_id': '',
      limit: 10,
      page: 1,
      date: '',
      type: '',
      allVehicles: [],
      allTools: [],
      allAssets: [],
      allToolkits: [],
      allLogs: [],
      tool_id: '',
      totalItems: '',
      asset_id: '',
      toolkit_id: '',
      vehicle_id: '',
      week_start: moment().startOf('week').format('DD-MM-YYYY'),
      week_end: moment().endOf('week').format('DD-MM-YYYY'),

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

  },
  components: {
    flatPickr,
  },
  methods: {
    // getUrl(path){
    //   return config.BASE_URL+"/storage/category/"+path;
    // },
    handleChangePage(page) {
      this.page = page;
      this.getAllData();
    },

    handleSearch(e) {
      this.search = e.target.value;
      this.getAllData();
    },
    precise_round(num, decimals = 2) {
      return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },

    changeType(event) {
      this.type = event
      if (event == 'Vehicle') {
        this.getAllVehicleData()
      } else if (event == 'Tool') {
        this.getAllTools()
      } else if (event == 'Toolkit') {
        this.getAllToolkitData()
      } else if (event == 'Asset') {
        this.getAllAssetData()
      }
    },
    getAllVehicleData() {
      this.$vs.loading()
      var url = '/api/get_all_vehicle?status=&is_deleted=0';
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
          this.allVehicles = result.data.data

        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: err.data.message,
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    getAllToolkitData() {
      axios.get('/api/get_all_toolkit?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allToolkits = result.data.data
        })
    },
    getAllTools() {
      axios.get('/api/get_all_tool?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allTools = result.data.data })
    },
    getAllAssetData() {
      axios.get('/api/get_all_asset?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allAssets = result.data.data })
    },
    getAllData() {
      this.$vs.loading()
      axios.get('/api/get_assignment_data?type=' + this.type + '&vehicle_id=' + this.vehicle_id + '&asset_id=' + this.asset_id + '&tool_id=' + this.tool_id + '&toolkit_id=' + this.toolkit_id + '&week_start=' + this.week_start + '&week_end=' + this.week_end, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          this.allLogs = result.data.data
          this.totalItems = result.data.data.total
        }
          , (err) => {
            this.$vs.loading.close()
            let text = "Server Error"
            // if(err.response.status == 403)
            // text =  err.response.data.data.message
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Error',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
    },



  }

}
</script>