<template>
    <vx-card title="Vendor Report ">

      <div class="vx-row mt-2">
        <div class="vx-col sm:w-2/12 pt-12 w-full"></div>
        <div class="vx-col sm:w-3/12 pt-6 w-full">
            <flat-pickr v-model="date" label="Date Range" name="booking_date" :config="configdatePicker" id="date" style="width: 100% !important"/>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select autocomplete name="user_id" v-model="vendor_id" label="Vendor" placeholder="Select Vendor" id="user_id" width="100%">
                <vs-select-item key="All" value="" text="All"  />
                <vs-select-item :key="index" :value="users.id" :text="users.name" v-for="(users,index) in allUsers" />
            </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <img src="./../../../public/csv.png" style="cursor: pointer;margin-top: 10px !important;" v-show="$store.state.AppUserRole.vendor_wise_report_export || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
        </div>
        <div class="vx-col sm:w-2/12 w-full"></div>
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
      vendor_id:'',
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
    this.getAllCategoriesData();
    this.getAllUsersData();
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
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCategories = result.data.data })
    },
    changeCategory(event){
      // this.changeCategory_id = event
      this.category_id = event
      this.allServices =[];
      this.getAllSubCategoriesByCatId(event)
    }, 
    getAllSubCategoriesByCatId(id){
      axios.get('/api/get_category_by_id?id='+id, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
          this.allSubCategories = result.data.data.sub_category 
      })
    },
    SelectServices_from_subCat(id){
      console.log(id)
      this.allServices = []
      // for (let index = 0; index < id.length; index++) {
        axios.get('/api/get_all_services_by_subcategory_id?subcategory_id='+this.sub_category_id, {
          headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization' : "Bearer "+store.state.authToken
          }
        })
        .then((result) => {
          let newData =   result.data.data;
         
            this.allServices=newData;
        
          // Array.prototype.push.apply(this.allServices,result.data.data) 
          // console.log(result.data.data)
        })
      // }
    },
    getAllUsersData() {
        axios.get('/api/get_all_vendor?status=1', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': "Bearer " + store.state.authToken
            }
        })
        .then((result) => {
            this.allUsers = result.data.data
        })
    },
   
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_vendor_wise_report?week_start='+this.week_start+'&week_end='+this.week_end+'&vendor_id='+this.vendor_id+'&count='+this.count+'&page='+this.page+'&limit='+this.limit;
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
      var url = '/api/download_vendor_wise_report?week_start='+this.week_start+'&week_end='+this.week_end+'&vendor_id='+this.vendor_id+'&page='+this.page+'&limit='+this.limit;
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
        link.download = 'VendorWiseReport From '+this.week_start+' To '+this.week_end+'.csv'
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