<template>
    <vx-card title="Job Details">
      <div class="vx-row mt-2 mb-4 mr-4">
        <div class="sm:w-1/1 w-full">
          <img src="./../../../public/csv.png" style="float:right;cursor: pointer;float: right;" v-show="$store.state.AppUserRole.job_detail_report_export || $store.state.AppActiveUser.role_id == 1" @click="DownloadFile()" width="40" height="50">
        </div> 
      </div>
      <div class="vx-row mt-2">
        <div class="vx-col sm:w-3/12 w-full pt-6">
            <flat-pickr v-model="date" label="Date Range" name="booking_date" :config="configdatePicker" id="date" style="width: 100% !important;" />
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-input type="text" class="w-full" label="Booking ID" placeholder="Booking ID" name="booking_id" v-model="booking_id" />
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-input type="text" class="w-full" label="Customer Name" placeholder="Customer Name" name="customer_name" v-model="customer_name" />
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select v-validate="'required'" autocomplete label="Category" name="category_id" v-model="category_id" @change="changeCategory($event)"  placeholder="" width="100%">
            <vs-select-item key="All" value="" text="All" />
            <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="(item,index) in allCategories" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-2">
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select autocomplete v-validate="'required'" label="Sub Category" name="sub_category" v-model="sub_category_id" placeholder="Select Sub Category"  @change="SelectServices_from_subCat($event)" width="100%">
            <vs-select-item key="All" value="" text="All"  />
            <vs-select-item :key="index" :value="item.id" :text="item.sub_category_name" v-for="(item,index) in allSubCategories" />
        </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select autocomplete class="sm:w-full" v-validate="'required'" label="Service" v-model="service_id"  placeholder="Select Service" width="100%">
            <vs-select-item key="All" value="" text="All"  />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allServices" />
          </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select autocomplete name="user_id" v-model="tech_id" label="Technician" placeholder="Select Technician" id="user_id" width="100%">
                <vs-select-item key="All" value="" text="All"  />
                <vs-select-item :key="index" :value="users.id" :text="users.full_name" v-for="(users,index) in allUsers" />
            </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select  autocomplete v-validate="'required'" name="source" label="Source" v-model="source" placeholder="Select Source" width="100%">
            <vs-select-item key="All" value="" text="All"  />
            <vs-select-item :key="index" :value="item.name" :text="item.label" v-for="(item,index) in source_value" />
          </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full">
          <vs-select autocomplete name="status" v-model="status" label="Status" id="status" placeholder="Select Status" width="100%">
                <vs-select-item key="All" value="" text="All"  />
                <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in booking_statuses" />
            </vs-select>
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
        axios.get('/api/all_users?role_id=53', {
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
      var url = '/api/download_job_detail_report?week_start='+this.week_start+'&week_end='+this.week_end+'&booking_id='+this.booking_id+'&customer_name='+this.customer_name+'&category_id='+this.category_id+'&sub_category_id='+this.sub_category_id+'&service_id='+this.service_id+'&tech_id='+this.tech_id+'&status='+this.status+'&source='+this.source+'&count='+this.count+'&page='+this.page+'&limit='+this.limit;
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
      var url = '/api/download_job_detail_report?week_start='+this.week_start+'&week_end='+this.week_end+'&booking_id='+this.booking_id+'&customer_name='+this.customer_name+'&category_id='+this.category_id+'&sub_category_id='+this.sub_category_id+'&service_id='+this.service_id+'&tech_id='+this.tech_id+'&status='+this.status+'&source='+this.source+'&page='+this.page+'&limit='+this.limit;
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
        link.download = 'JobDetailSummary From '+this.week_start+' To '+this.week_end+'.csv'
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