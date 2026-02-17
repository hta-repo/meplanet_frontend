<template>
    <vx-card title="TECHNICIAN Data">

      <!-- <div class="mb-10">
        <img src="./../../../public/csv.png" style="float:right;cursor: pointer;" v-show="$store.state.AppUserRole.tech_wise_report_enable_view || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
      </div> -->

      <div class="vx-row mt-5">
        <div class="vx-col sm:w-7/12 w-full ml-auto">
          <vx-input-group class="mb-base">
            <flat-pickr v-model="date" name="booking_date" :config="configdatePicker" id="date" style="float: right;width: 300px;"/>
            <template slot="append">
              <div class="append-text btn-addon">
                <vs-button color="warning" @click="getAllData">Search</vs-button>
              </div>
            </template>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-5/12 w-full">
          <img src="./../../../public/csv.png" class="image_disabled" style="cursor: pointer;display: inline;margin-top: -8px !important;" v-show="$store.state.AppUserRole.tech_wise_report_export || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
        </div>
      </div> 

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table   :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText=" No Data Found" :data="techData">
          <!-- <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                  <flat-pickr v-model="date" name="booking_date" :config="configdatePicker" id="date"  />
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllData">Search</vs-button></li>
            </ul>
          </template> -->

          <template slot="thead">
              <vs-th>Sr.</vs-th>
              <vs-th>Technician Name</vs-th>
              <vs-th>Zone</vs-th>
              <vs-th>Booking</vs-th>
              <vs-th>Warranty Claims</vs-th>
              <vs-th>Total</vs-th>
              <vs-th>Working Days</vs-th>
              <vs-th>Per day Average</vs-th>
          </template>
          <template slot-scope="">
              <vs-tr :state="indextr+1 == 1 ? 'success' : ''"  :key="indextr" v-for="(tr, indextr) in techData">
                <vs-td >
                      {{indextr+1}}
                </vs-td> 
                <vs-td >
                      {{techData[indextr].full_name}}
                </vs-td>  
                <vs-td >
                      {{techData[indextr].zone_name}}
                  </vs-td>
                  <vs-td :data="techData[indextr].bookingCount">
                      {{(techData[indextr].bookingCount)}}
                  </vs-td>
                  <vs-td :data="techData[indextr].warrantyCount">
                      {{(techData[indextr].warrantyCount)}}
                  </vs-td>
                  <vs-td :data="techData[indextr].total">
                      {{(techData[indextr].total)}}
                  </vs-td>
                  <vs-td :data="techData[indextr].daysCount">
                      {{techData[indextr].daysCount}}
                  </vs-td>
                  <vs-td :data="techData[indextr].perDay">
                      {{precise_round(techData[indextr].perDay)}}
                  </vs-td>
              </vs-tr>
          </template>
      </vs-table>
    </vx-card>
</template>

<script>
import axios from '../../axios.js'
import store from '../../store/store.js'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import config from '../../../config.js'
import $ from 'jquery'

export default {
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'techData': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allManufacturers:{},
      allAssetType:{},
      limit:10,
      page:1,
      totalItems:null,
      date:'',
      order:'',
      week_start:moment().startOf('week').format('DD-MM-YYYY'),
      week_end:moment().endOf('week').format('DD-MM-YYYY'),
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      week:44,
      configdatePicker: {
          // minDate: new Date(),
          mode: "range",
          dateFormat: "d-m-Y",
          defaultDate: [moment().startOf('week').toDate(),moment().endOf('week').toDate()],
          onChange: ([start, end]) => {
              if (start && end) {
                  this.week_start = moment(start).format('DD-MM-YYYY')
                  this.week_end = moment(end).format('DD-MM-YYYY')
                 
              }
          }
      },
      search:null
    }
  },
  mounted (){
    this.getAllData();
  },
  components: {
        flatPickr,
    },
  methods:{
    // getUrl(path){
    //   return config.BASE_URL+"/storage/category/"+path;
    // },
    handleChangePage(page){
      this.page = page;
      this.getAllData();
    },
    
    handleSearch(e){
      this.search = e.target.value;
        this.getAllData();
    }, 
    precise_round(num,decimals=2) {
      return Math.round(num*Math.pow(10, decimals)) / Math.pow(10, decimals);
    },
    getAllData(){
      this.$vs.loading()
      var url = '/api/tech_wise_weekly_summary?week_start='+this.week_start+'&week_end='+this.week_end+'&order='+this.order+'&page='+this.page+'&limit='+this.limit;
      if(this.search)
        url += '&search='+this.search
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        $(".image_disabled").prop("disabled", false).css({
          'opacity' : '1',
          'pointer-events' : 'auto',
        });
        this.techData = result.data.data
        this.totalItems = result.data.data.total

      }, (err) => {
        this.$vs.loading.close()
        $(".image_disabled").attr('disabled','disabled').css({
          'opacity' : '0.5',
          'pointer-events' : 'none',
        });
        this.techData = []
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text:  'Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_tech_wise_weekly_summary?week_start='+this.week_start+'&week_end='+this.week_end+'&order='+this.order+'&page='+this.page+'&limit='+this.limit;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        // let file = result.data.data
        console.log(result)
        let blob = new Blob([result.data.data], {
                            type: 'text/csv'
                        })
        let link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        link.download = 'TechWiseWeeklySummary From '+this.week_start+' To '+this.week_end+'.csv'
        link.click()
      })
    },
   
  }
  
}
</script>