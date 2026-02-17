<template>
    <vx-card title="Zone Data">

      <!-- <div class="mb-10">
          <img src="./../../../public/csv.png" style="float:right;cursor: pointer;" v-show="$store.state.AppUserRole.zone_wise_report_enable_view || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
      </div> -->

      <div class="vx-row mt-5">
        <div class="vx-col sm:w-7/12 w-full ml-auto">
          <vx-input-group class="mb-base">
            <vs-select name="week" autocomplete v-model="week" id="week" placeholder="Select Week" @change="changeWeek($event)" style="float: right;width: 300px;">
              <vs-select-item :key="n" :value="n" :text="'week '+n" v-for="n in parseInt(weeks)" />
            </vs-select>
            <template slot="append">
              <div class="append-text btn-addon">
                <vs-button color="warning" @click="getAllData">Search</vs-button>
              </div>
            </template>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-5/12 w-full">
          <img src="./../../../public/csv.png" class="image_disabled" style="cursor: pointer;display: inline;margin-top: -8px !important;" v-show="$store.state.AppUserRole.weekly_summary_efficiency_report_export || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
        </div>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table   :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="No Data Found" :data="zoneData">
          <!-- <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                  <vs-select name="week" v-model="week" label="Weeks" id="week" placeholder="Select Week" @change="changeWeek($event)" >
                    <vs-select-item :key="n" :value="n" :text="'week '+n" v-for="n in parseInt(weeks)" />
                  </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllData">Search</vs-button></li>
            </ul>
          </template> -->

          <template slot="thead" >
              <vs-th>Zone</vs-th>
              <vs-th>{{Sunday}}</vs-th>
              <vs-th>{{Monday}}</vs-th>
              <vs-th>{{Tuesday}}</vs-th>
              <vs-th>{{Wednesday}}</vs-th>
              <vs-th>{{Thursday}}</vs-th>
              <vs-th>{{Friday}}</vs-th>
              <vs-th>{{Saturday}}</vs-th>
             
              <vs-th>Weekly Average</vs-th>
             
          </template>
          <!-- <template slot-scope="{data}"> -->
          <template slot-scope="">
              <vs-tr :state="indextr+1 == 1 ? 'success' : ''" :key="indextr" v-for="(tr, indextr) in zoneData">
                  <vs-td >
                      {{zoneData[indextr].zone_name}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_1)">
                      {{precise_round(zoneData[indextr].avg_1)}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_2)">
                      {{(precise_round(zoneData[indextr].avg_2))}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_3)">
                      {{(precise_round(zoneData[indextr].avg_3))}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_4)">
                      {{(precise_round(zoneData[indextr].avg_4))}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_5)">
                      {{precise_round(zoneData[indextr].avg_5)}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_6)">
                      {{precise_round(zoneData[indextr].avg_6)}}
                  </vs-td>
                  <vs-td :data="precise_round(zoneData[indextr].avg_7)">
                      {{precise_round(zoneData[indextr].avg_7)}}
                  </vs-td>
                
                  <vs-td :data="precise_round((
                    parseFloat(zoneData[indextr].avg_1)+
                    parseFloat(zoneData[indextr].avg_2)+parseFloat(zoneData[indextr].avg_3)+
                    parseFloat(zoneData[indextr].avg_4)+parseFloat(zoneData[indextr].avg_5)+
                    parseFloat(zoneData[indextr].avg_6)+parseFloat(zoneData[indextr].avg_7)) > 0 ?(
                      (parseFloat(zoneData[indextr].avg_1)+parseFloat(zoneData[indextr].avg_2)+parseFloat(zoneData[indextr].avg_3)+
                    parseFloat(zoneData[indextr].avg_4)+parseFloat(zoneData[indextr].avg_5)+parseFloat(zoneData[indextr].avg_6)+
                    parseFloat(zoneData[indextr].avg_7) /7)) :0)">
                    {{precise_round((
                    parseFloat(zoneData[indextr].avg_1)+
                    parseFloat(zoneData[indextr].avg_2)+parseFloat(zoneData[indextr].avg_3)+
                    parseFloat(zoneData[indextr].avg_4)+parseFloat(zoneData[indextr].avg_5)+
                    parseFloat(zoneData[indextr].avg_6)+parseFloat(zoneData[indextr].avg_7)) > 0 ?(
                      (parseFloat(zoneData[indextr].avg_1)+parseFloat(zoneData[indextr].avg_2)+parseFloat(zoneData[indextr].avg_3)+
                    parseFloat(zoneData[indextr].avg_4)+parseFloat(zoneData[indextr].avg_5)+parseFloat(zoneData[indextr].avg_6)+
                    parseFloat(zoneData[indextr].avg_7) /7)) :0)}}
                  </vs-td>
                 
              </vs-tr>
          </template>
      </vs-table>
    </vx-card>
</template>
<style>
 .customTh{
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
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'zoneData': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allManufacturers:{},
      allAssetType:{},
      limit:10,
      page:1,
      totalItems:null,
      totalJobs:0,
      totalWeekly:0,
      weeks:53,
      week:'',
      Saturday:'',
      Friday:'',
      Thursday:'',
      Wednesday:'',
      Tuesday:'',
      Monday:'',
      Sunday:'',
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      search:null
    }
  },
  mounted (){
    this.weekDates();
    this.getAllData();
   
  },
  components: {
        flatPickr,
    },
  methods:{
    weekDates(){
      moment.updateLocale('en', {
        week: {
          dow : 0, // Sunday is the first day of the week.
        }
      });
      let week ='';

      if(this.week){
         week = this.week;
      }else{
        this.week  =week =moment().week() ;
      }
      this.Sunday = moment().day('Sunday').week(week).format('DD-MMM')
      this.Monday = moment().day('Monday').week(week).format('DD-MMM')
      this.Tuesday = moment().day('Tuesday').week(week).format('DD-MMM')
      this.Wednesday = moment().day('Wednesday').week(week).format('DD-MMM')
      this.Thursday = moment().day('Thursday').week(week).format('DD-MMM')
      this.Friday = moment().day('Friday').week(week).format('DD-MMM')
      this.Saturday = moment().day('Saturday').week(week).format('DD-MMM')
    

    },
    changeWeek(event){
      this.getAllData();
      this.weekDates();
    },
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
      var url = '/api/weekly_summary_efficiency_report?week='+this.week+'&page='+this.page+'&limit='+this.limit;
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

        this.zoneData = result.data.data
        this.totalItems = result.data.data.total
        this.totalWeekly = 0;

      }, (err) => {
        this.$vs.loading.close()
        $(".image_disabled").attr('disabled','disabled').css({
          'opacity' : '0.5',
          'pointer-events' : 'none',
        });
        this.zoneData = []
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
      var url = '/api/download_weekly_summary_efficiency_report?week='+this.week+'&page='+this.page+'&limit='+this.limit;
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
        link.download = 'ZoneWiseWeeklySummary '+week+' week.csv'
        link.click()
      }, (err) => {
        this.$vs.loading.close()
        let text = "Server Error"
        // if(err.response.status == 403)
        // text =  err.response.data.data.message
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
   
  }
  
}
</script>