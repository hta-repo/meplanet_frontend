<template>
    <vx-card title="Financial Bundle ">

    <div class="vx-row mt-5">
      <div class="vx-col sm:w-7/12 w-full ml-auto">
          <flat-pickr v-model="date" label="Date Range" name="booking_date" :config="configdatePicker" id="date" style="float: right;width: 330px;"/>
      </div>
      <div class="vx-col sm:w-5/12 w-full">
          <img src="./../../../public/csv.png" style="cursor: pointer;display: inline;margin-top: -8px !important;" v-show="$store.state.AppUserRole.fin_bund_report_export || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" 
          width="40" height="50">
      </div>
    </div>    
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
      date:'',
      allCategories:[],
      allSubCategories:[],
      allServices:[],
      allUsers: [],
      source_value:[
        {name:'TP' , label:'Tech Partner'},
        {name:'ARAR' , label:'ARAR'}
      ],
      customer_name:'',
      category_id:'',
      booking_id:'',
      source:'',
      status:'',
      tech_id:'',
      service_id:'',
      sub_category_id:'',
      booking_statuses:config.booking_statuses,
      week_start:moment().startOf('week').format('DD-MM-YYYY'),
      week_end:moment().endOf('week').format('DD-MM-YYYY'),
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      week:44,
      count: 0,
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
      this.DownloadFile();
    },
    
    handleSearch(e){
      this.search = e.target.value;
        this.DownloadFile();
    }, 
    precise_round(num,decimals=2) {
      return Math.round(num*Math.pow(10, decimals)) / Math.pow(10, decimals);
    },
   
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_fin_bundle?week_start='+this.week_start+'&week_end='+this.week_end+'&count='+this.count+'&page='+this.page+'&limit='+this.limit;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        if(result.data.data > 0){
          this.countedDownloadFile()
        }
        else{
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text:  'Data Not found',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        }
      }, (err) => {
        this.$vs.loading.close()
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text:  'Data Not found',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },

    countedDownloadFile(){
      this.$vs.loading()
      var url = '/api/download_fin_bundle?week_start='+this.week_start+'&week_end='+this.week_end+'&page='+this.page+'&limit='+this.limit;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        let blob = new Blob([result.data.data], {
                            type: 'text/csv'
                        })
        let link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        
        link.download = 'FinancialBundleReport From '+this.week_start+' To '+this.week_end+'.csv'
        link.click()
      }, (err) => {
        this.$vs.loading.close()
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