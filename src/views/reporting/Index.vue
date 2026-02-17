<template>

    <vx-card title="Reporting">

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>
      <vs-prompt title="Export To Excel" class="export-options" @cancle="clearFields" @accept="exportToExcel" accept-text="Export" @close="clearFields" :active.sync="activePrompt">
          <vs-input autocomplete="off" v-model="fileName" placeholder="Enter File Name.." class="w-full" />
          <v-select v-model="selectedFormat" :options="formats" class="my-4" />
          <div class="flex">
            <span class="mr-4">Cell Auto Width:</span>
            <vs-switch v-model="cellAutoWidth">Cell Auto Width</vs-switch>
          </div>
      </vs-prompt>
      <vs-table  :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="orders">
          <template  slot="header" class="header-custom-style">    
          <ul class="demo-alignment mb-5" style="justify-content:left">
            <li><vs-select v-model="filter.period" placeholder="Select Period" width="" autocomplete >
              <vs-select-item  :key="index" :value="item.id" :text="item.label" v-for="item,index in period" />
            </vs-select></vs-select-item>
            
            <li><vs-select class="ml-2" multiple v-model="filter.order_status" placeholder="Select Order Statuses" width="" height="10%" autocomplete >
              <vs-select-item  :key="index" :value="item_order.id" :text="item_order.label" v-for="item_order,index in allOrderStatus" />
            </vs-select></vs-select-item>

            <li><flat-pickr class="ml-2" :config="configFromdateTimePicker" v-model="filter.start_date" placeholder="Start Date" @on-change="onFromChange" /> </flat-pickr>

            <li><flat-pickr class="ml-2" :config="configTodateTimePicker" v-model="filter.end_date" placeholder="End Date" @on-change="onToChange()" /></flat-pickr> 

            <li><vs-select class="ml-2"  v-model="filter.category_id" placeholder="Select Categories" width="" autocomplete
            multiple >
              <vs-select-item  :key="index" :value="item_cat.id" :text="item_cat.category_name" v-for="item_cat,index in allCategories" /></vs-select-item>
            </vs-select>

            <li>
              <vs-select class="ml-2"  v-model="filter.user_id" placeholder="Select Users" width="" autocomplete
            multiple >
              <vs-select-item  :key="index" :value="item_user.id" :text="item_user.full_name" v-for="item_user,index in allUsers" />
            </vs-select></li>
            <li> <vs-input autocomplete="off" v-validate="'length:11'" name="booking_phone" v-model="filter.booking_phone" placeholder="Booking Phone.no"/> </li>
           <li> <vs-button class="ml-2" color="warning" @click="getReport">Search</vs-button></li>
           <li> <vs-button class="ml-2" color="danger" @click="clearFilter">Clear</vs-button></li>
            <li><vs-button class="ml-2" v-show="$store.state.AppUserRole.reporting_export || $store.state.AppActiveUser.role_id == 1" @click="activePrompt=true">Export</vs-button></li>
          </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Booking No</vs-th>
              <vs-th>Category </vs-th>
              <vs-th>Status </vs-th>
              <vs-th>Client Name</vs-th>
              <vs-th>Date / Time</vs-th>
              <vs-th>Address</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr  :key="indextr" v-for="(tr, indextr) in orders">
                  <vs-td >
                      {{orders[indextr].sr}}
                  </vs-td>
                  <vs-td v-if="orders[indextr].orders">
                      {{orders[indextr].orders.order_id}}
                  </vs-td>
                  <vs-td v-else>
                      --
                  </vs-td>
                  <vs-td >
                      {{orders[indextr].category.category_name}}
                  </vs-td>
                  <vs-td >
                      {{getStatus(orders[indextr].orders.status_id)}}
                  </vs-td>
                  <vs-td >
                      {{orders[indextr].user.full_name}}
                  </vs-td>
                  <vs-td >
                      {{dateFormat(orders[indextr].booking_date)}}--{{timeFormat(orders[indextr].booking_time)}}
                  </vs-td>
                  <vs-td >
                      {{orders[indextr].location}}, {{orders[indextr].country}}
                  </vs-td>
              </vs-tr>
          </template>
      </vs-table>
    </vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import moment from 'moment'
import vSelect from 'vue-select'
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  components: {
    vSelect , flatPickr
  },
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'orders': [],
      fileName: '',
      formats:['xlsx'],
      cellAutoWidth: true,
      selectedFormat: 'xlsx',
      activePrompt: false,
      headerTitle: ['Order Id', 'Customer Name', 'Phone No','Area - Visit Charges', 'Location', 'Country' , 'Category' , 'Sub Category' , 'Service - Quantity' ],
      headerVal: ['order_order_id', 'user_full_name', 'phone','area_charges', 'location', 'country' , 'category' , 'sub_category' , 'service_quantity' ],
      period : [
        {id:"today" , label : "Today"},
        {id:"month" , label : "Current Month"},
        {id:"year" , label : "Current Year"},
      ],
      filter : {
        period : "month",
        start_date:null,
        end_date:null,
        booking_phone:null,
        category_id:[],
        user_id:[],
        order_status:[]
      },
      allCategories: null,
      allUsers: null,
      allOrderStatus:config.booking_statuses,
      fromDate: null,
      toDate: null,
      configFromdateTimePicker: {
        minDate: null,
        maxDate: null
      },
      configTodateTimePicker: {
        minDate: null
      },
      grandTotal : 0,
      limit:10,
      page:1, 
      totalItems:'' 
    }
  },
  mounted (){
    this.getAllBookingData();
    this.getAllCategoriesData();
    this.getAllUsersData();
  },
  methods:{
    getSrNumber(i){
      return i + 1;
    },
    getStatus(status_id){
      return (status_id == 1)?"Pending":((status_id == 2)? "Processing":(status_id == 3)?"Completed" : "Cancelled");
    },
    dateFormat(value){
      return moment(String(value)).format('MMMM-DD-YYYY')
    },
    timeFormat(value){
      return moment(String(value)).format('hh:mm a')
    },
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0' , {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.allCategories = result.data.data
      }, (err) => {
      })
    },
    getAllUsersData(){
      axios.get('/api/all_users?is_active=1&is_deleted=0' , {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.allUsers = result.data.data
      }, (err) => {
      })
    },
    handleChangePage(page){
			this.page = page;
			this.getAllBookingData();
		},
    getAllBookingData(is_export = false){
      this.is_export = is_export;
      this.$vs.loading()
      let formData = new FormData();      
      formData.append("period", this.filter.period);
      if(this.filter.start_date && this.filter.end_date){
        formData.append("start_date", this.filter.start_date);
        formData.append("end_date", this.filter.end_date);
      }
      if(this.filter.category_id){
        this.filter.category_id.forEach( (value, i) => {
          formData.append("category_id["+i+"]", value);
        })
      }
      if(this.filter.user_id){
        this.filter.user_id.forEach( (value, i) => {
          formData.append("user_id["+i+"]", value);
        })
      }
      if(this.filter.order_status){
        this.filter.order_status.forEach( (value, i) => {
          formData.append("order_status["+i+"]", value);
        })
      }
      if(this.filter.booking_phone){
        formData.append("phone", this.filter.booking_phone);
      }
      let url = '/api/get_reporting_details?page='+this.page+'&limit='+this.limit;
      if (is_export) {
        url = '/api/get_reporting_details?page='+1+'&limit='+10000;
      }
      axios.post(url, formData , {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()

        if (this.is_export) {
          this.export_orders = result.data.data
          let sr = result.data.data.from - 1;
          this.export_orders = result.data.data.data.map((obj)=> {
            obj.sr = sr =sr+1
            return obj 
          })

          import('@/vendor/Export2Excel').then(excel => {
            const list = this.export_orders
            const data = this.formatJson(this.headerVal, list)
            excel.export_json_to_excel({
              header: this.headerTitle,
              data,
              filename: this.fileName,
              autoWidth: this.cellAutoWidth,
              bookType: this.selectedFormat
            })
            this.clearFields()
          })

          return;
        }

        this.orders = result.data.data
        let sr = result.data.data.from - 1;
        this.orders = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
        this.totalItems = result.data.data.total
        // this.$vs.notify({
        //   time: 2500,
        //   title: 'Success',
        //   text: result.data.message,
        //   iconPack: 'feather',
        //   icon: 'icon-alert-circle',
        //   color: 'success'
        // })
        
        
      }, (err) => {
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
    deleteBooking(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_deleted","1");
      axios.post('/api/set_delete_flag_category',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          text: result.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        this.getAllBookingData();
        
      }, (err) => {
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
    exportToExcel () {
      this.getAllBookingData(true);
      
    },
    formatJson (filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        // Add col name which needs to be translated
        if (j === 'user_full_name') {
          return v.user.full_name
        } else if(j === 'order_order_id'){
          return v.orders ? v.orders.order_id : "---" 
        } else if(j === 'area_charges') {
          this.grandTotal += v.area ? v.area.charges : 0
          return v.area ? v.area.name+"--"+v.area.charges : "---" 
        }else if(j === 'category') {
          return v.category ? v.category.category_name : "---" 
        }else if(j === 'sub_category') {
          let sub_cat_string=""
          v.subcategorybookings.forEach((value , id)=>{
            sub_cat_string += value.sub_category.sub_category_name+","
          })
          return sub_cat_string ? sub_cat_string : "---" 
        }else if(j === 'service_quantity') {
          let service_string=""
          v.bookingservices.forEach((value , id)=>{
            this.grandTotal = parseFloat(this.grandTotal) + (parseFloat(value.quantity)*parseFloat(value.service.charges))
            service_string += value.service.name+" -- "+value.quantity+","
          })
          return service_string ? service_string : "---" 
        }else if(j === 'total'){
          return this.grandTotal
        }
        
        return v[j]
      }))
    },
    clearFields () {
      this.filename = ''
      this.cellAutoWidth = true
      this.selectedFormat = 'xlsx'
    },
    autoCompleteFunc(e){
      console.log(e)
    },
    onFromChange(selectedDates, dateStr, instance) {
      this.$set(this.configTodateTimePicker, 'minDate', dateStr);
    },
    onToChange(selectedDates, dateStr, instance) {
      this.$set(this.configFromdateTimePicker, 'maxDate', dateStr);
    },
    getReport(){
      console.log(this.filter.period , this.filter.start_date , this.filter.end_date , this.filter.category_id , this.filter.user_id)
      this.getAllBookingData()
    },
    clearFilter(){
      this.filter.period = ""
      this.filter.start_date = ""
      this.filter.end_date = ""
      this.filter.category_id = ""
      this.filter.user_id = ""
    }
  }
}
</script>