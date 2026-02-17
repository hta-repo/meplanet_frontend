    
<template>
  <vx-card title="Order Edit">
  <div class="mb-10">
    <vs-button color="primary" type="border" style="float:right" @click="$router.push('/orders')">Back
    </vs-button>
  </div>

  <form class="mt-20">
   <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Order No</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-model="order_no" readonly/>
      </div>
   </div>
   <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Client Phone</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="client_phone_no" v-model="form.phone" readonly/>
        <span class="text-danger text-sm" v-show="errors.has('client_phone_no')">{{ errors.first('client_phone_no') }}</span>
      </div>
    </div>
   <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Client Name</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="client_name" v-model="form.user_name" readonly/>
        <span class="text-danger text-sm" v-show="errors.has('client_name')">{{ errors.first('client_name') }}</span>
      </div>
    </div>    
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Category</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="category" v-model="form.category_id"  autocomplete @change="changeCategory($event)"  placeholder="Select Category" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="item,index in allCategories" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('category')">{{ errors.first('category') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Sub Category</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select multiple  v-validate="'required'" name="sub_category" v-model="form.sub_category_id"  autocomplete  placeholder="Select Sub Category" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.sub_category_name" v-for="item,index in allSubCategories" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('sub_category')">{{ errors.first('sub_category') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Area</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="area" v-model="form.area_id"  autocomplete  placeholder="Select Area" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="item,index in allAreas" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('area')">{{ errors.first('area') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Country</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="country" v-model="form.country" readonly/>
        <span class="text-danger text-sm" v-show="errors.has('country')">{{ errors.first('country') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Location</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-textarea class="w-6/12" v-validate="'required'" name="location" v-model="form.location"/>
        <span class="text-danger text-sm" v-show="errors.has('location')">{{ errors.first('location') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Appliance Quantity</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" type="number" class="w-6/12" v-validate="'required'" name="appliance_quantity" v-model="form.appliance_quantity"/>
        <span class="text-danger text-sm" v-show="errors.has('appliance_quantity')">{{ errors.first('appliance_quantity') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Booking Phone</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="booking_phone" v-model="form.booking_phone"/>
        <span class="text-danger text-sm" v-show="errors.has('booking_phone')">{{ errors.first('booking_phone') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Booking Date</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <flat-pickr v-validate="'required'" name="booking_date" v-model="form.booking_date" />
        <span class="text-danger text-sm" v-show="errors.has('booking_date')">{{ errors.first('booking_date') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Booking Time</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <flat-pickr :config="configdateTimePicker" v-validate="'required'" name="booking_time" v-model="form.booking_time" placeholder="Choose time"/>
        <span class="text-danger text-sm" v-show="errors.has('booking_time')">{{ errors.first('booking_time') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Client Comments</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-textarea class="w-6/12" v-validate="'required'" name="client_comments" v-model="form.client_comments"/>
        <span class="text-danger text-sm" v-show="errors.has('client_comments')">{{ errors.first('client_comments') }}</span>
      </div>
    </div>
    <div v-show="$store.state.AppUserRole.order_change_status || $store.state.AppActiveUser.role_id == 1" class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Booking Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="form.status_id"  autocomplete  placeholder="Select Booking Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in booking_statuses" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Assigning to Team Members</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="assign_users_ids" multiple placeholder="Select Members" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.full_name" v-for="item,index in allTeamMembers" />
        </vs-select>
      </div>
    </div>
    <vs-divider v-if="service_count>0"> Add Services </vs-divider>
    <div class="vx-row" v-if="service_count>0">
      <div class="vx-card">
        <div class="vx-card__body">
          <div  class="vx-row" v-for="(item, index) in service_items">
            
            <div class="vx-col sm:w-4/12 w-full">
              <vs-select class="sm:w-full" label="Service" v-model="item.service_id"  autocomplete  placeholder="Select Service">
                <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="item,index in allServices" />
              </vs-select>
            </div>
            <div class="vx-col sm:w-4/12 w-full">
              <vs-input autocomplete="off" label="Service Quantity" min="0" type="number" class="w-full" v-model="item.quantity" width="50%"/>
            </div>
            <div v-show="$store.state.AppUserRole.order_add_services || $store.state.AppActiveUser.role_id == 1" class="vx-col sm:w-4/12 w-full">
              <vs-button type="border" class="mr-3 mb-2 mt-6" color="warning" @click="deleteService(index , item.booking_service_id)">Delete</vs-button>
            </div>
          </div>
            
        </div>
      </div>
    </div>
    <div class="vx-row mt-10">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
        <vs-button v-show="$store.state.AppUserRole.order_add_services || $store.state.AppActiveUser.role_id == 1" class="mr-3 mb-2" color="rgb(11, 189, 135)" @click="addMoreService">Add Service</vs-button>
      </div>
    </div>
    </form>
  </vx-card>
</template>
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment'

export default {
  data() {
    return {
      form: {
        id:"",
        category_id:"",
        sub_category_id:[],
        user_id:"",
        location:"",
        country:"",
        cancelled_comments:"",
        client_comments:"N/A",
        booking_phone:"",
        booking_date:"",
        booking_time:"",
        status_id:"",
        is_cancelled:"",
        comment:"N/A",
        area_id:"",
        appliance_quantity:"",
        user_name:"",
        phone:""
        
      },
      sub_category_id_str:"",
      assign_users_ids:[],
      allUsers:[],
      allCategories:[],
      allSubCategories:[],
      allAreas:[],
      booking_services:[],
      order_no:"",
      category_name:"",
      sub_category_name:"",
      client_name:"",
      client_location:"",
      booking_phone:"",
      booking_status:"",
      booking_statuses:config.booking_statuses,
      cancelled_statuses:config.cancelled_statuses,
      configdateTimePicker: {
        enableTime: true,
        enableSeconds: false,
        noCalendar: true
      },
      service_items:[],
      service_count:0,
      allServices:[],
      allTeamMembers:[],
    }
  },
  components: {
      flatPickr
  },
  mounted() {
    this.getAllUsersData();
    this.getAllCategoriesData();
    this.getAllAreasData();
    this.getBookingData();
    //this.getAllServicesData();
  },
  methods: {
    addMoreService(){
      this.service_items.push({
        booking_id : this.$route.params.id,
        service_id : "",
        quantity:"0",
        booking_service_id : ""
      })
      this.service_count += 1
    },
    deleteService(index , booking_service_id=null){
      this.service_items.splice(index, 1)
      this.service_count -= 1
      if(booking_service_id){
        this.deleteBookingService(booking_service_id)
      }
    },
    changeCategory(event){
      this.getAllSubCategoriesByCatId(event)
    },
    changeClient(event){
      this.getUserById(event)
    },
    getUserById(id){
      axios.get('/api/get_user_by_id?id='+id, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
        this.form.phone = result.data.data.phone 
        this.form.country = result.data.data.country 
        //this.form.location = result.data.data.address 
      }, (err) => {})
    },
    getAllTeamMembersByTeamId(id){
      axios.get('/api/get_all_team_members_by_team_id?id='+id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        //this.team_lead_id = ""
        //this.allTeamMembers= result.data.data[0].users
        result.data.data[0].users.forEach((user,i)=>{
          if(user.is_lead == 0){
            this.allTeamMembers.push({
              id : user.id,
              full_name : user.full_name
            });
          }
        })
      }, (err) => { })
    },
    getAllAreasData(){
      axios.get('/api/get_all_areas?is_deleted=0&is_active=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allAreas = result.data.data }, (err) => {})
    },
    getAllServicesData(){
      let services = this.sub_category_id_str;
      console.log(services)
      axios.get('/api/get_all_services?is_active=1&is_deleted=0&subcat='+services, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allServices = result.data.data }, (err) => {})
    },
    getAllUsersData(){
      axios.get('/api/all_users', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allUsers = result.data.data }, (err) => {})
    },
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCategories = result.data.data }, (err) => {})
    },
    getAllSubCategoriesByCatId(id , subcategorybookings = null){
      axios.get('/api/get_category_by_id?id='+id, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allSubCategories = result.data.data.sub_category }, (err) => {})
    },
  	getBookingData(){
  		console.log(this.$route.params.id)
  		axios.get('/api/get_booking_by_id/?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
    		//this.order_no = result.data.data.orders.order_no || "---"
    		//this.form = result.data.data
        this.form.booking_date = result.data.data.booking_date
        this.form.booking_time = moment(String(result.data.data.booking_time)).format('hh:mm a')
        this.form.status_id = result.data.data.orders.status_id
        this.form.is_cancelled = result.data.data.orders.is_cancelled
        this.form.cancelled_comments = result.data.data.orders.comment
        this.form.client_comments = result.data.data.comments
    		this.order_no = result.data.data.orders.order_id
        this.category_name = ""
        this.sub_category_name = ""
        this.form.user_name = result.data.data.user.full_name
        this.form.phone = result.data.data.user.phone
        this.form.booking_phone = result.data.data.phone
        this.form.location = result.data.data.location
        this.form.user_id = result.data.data.user_id
        this.form.area_id = result.data.data.area_id
        this.form.appliance_quantity = result.data.data.appliance_quantity
        this.form.category_id = result.data.data.category_id
        this.sub_category_id_str = result.data.data.sub_category_id
        
        this.getUserById(this.form.user_id);
        this.getAllSubCategoriesByCatId(this.form.category_id , result.data.data.subcategorybookings);
        if(result.data.data.bookingservices.length > 0){
          result.data.data.bookingservices.forEach((value, i) => {
            this.service_count += 1;
            this.service_items.push({
              booking_id : value.booking_id,
              service_id : value.service_id,
              quantity   : value.quantity,
              booking_service_id   : value.id
            })
          })
        }
        if(result.data.data.subcategorybookings.length > 0){
          result.data.data.subcategorybookings.forEach((value , i)=>{
            this.form.sub_category_id[i] = value.subcategory_id
          })
        }
        if(result.data.data.bookingtouser.length > 0){
          result.data.data.bookingtouser.forEach((value, i) => {
            console.log(this.$store.state.AppActiveUser.id , value.user_id)
            console.log(this.$store.state.AppUserRole.order_team_view)
            if(value.user.is_lead == 1 && (this.$store.state.AppUserRole.order_team_view == undefined || value.user_id == this.$store.state.AppActiveUser.id)){
              
              let team_id = value.user.team_id;
              this.getAllTeamMembersByTeamId(team_id);
            }else{
              this.assign_users_ids[i] = value.user.id;
            }
            
          })
        }
        this.getAllServicesData();
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          text: result.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Server Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
  	},
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          
          formData.append("id", this.$route.params.id);
          formData.append("category_id", this.form.category_id);
          formData.append("sub_category_id", this.form.sub_category_id);
          formData.append("user_id", this.form.user_id);
          formData.append("location", this.form.location);
          formData.append("country", this.form.country);
          formData.append("phone", this.form.booking_phone);
          formData.append("comments", this.form.client_comments);
          formData.append("booking_date", this.form.booking_date);
          formData.append("booking_time", this.form.booking_date+" "+this.form.booking_time);
          formData.append("status_id", this.form.status_id);
          formData.append("is_cancelled", this.form.is_cancelled);
          formData.append("comment", this.form.comment);
          formData.append("area_id", this.form.area_id);
          formData.append("appliance_quantity", this.form.appliance_quantity);
          formData.append("order_edit_page","yes");

          if(this.service_items.length > 0){      
            this.service_items.forEach((value, i) => {
              formData.append('service_booking['+i+'][booking_id]', value.booking_id)
              formData.append('service_booking['+i+'][service_id]', value.service_id)
              formData.append('service_booking['+i+'][quantity]', value.quantity)
            })
          }

          if(this.assign_users_ids.length > 0){      
            this.assign_users_ids.forEach((value, i) => {
              // formData.append('booking_to_user['+i+'][booking_id]', this.$route.params.id)
              // formData.append('booking_to_user['+i+'][user_id]', value)
              formData.append('booking_to_user['+i+']', value)

            })
          }

          axios.post('/api/update_booking', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            console.log(result.data)
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Server Error',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    deleteBookingService(id){
      axios.delete('/api/delete_service_booking_by_id?id='+id ,{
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
        
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Server Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    }
  },
}
</script>
        