<template>
  <vx-card title="Edit Staff Profile">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/staff_profile')">Back
      </vs-button>
    </div>
    <form class="mt-20">
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Staff Name</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input class="w-6/12" name="user_id" v-model="users.full_name" :readonly="form.user_id" v-for="(users,index) in allUsers" :key="index" v-if="users.id == form.user_id" />
          <span class="text-danger text-sm" v-show="errors.has('user_id')">{{ errors.first('user_id') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Designation</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" name="designation_id" v-model="form.designation_id" autocomplete placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="designation.id" :text="designation.name" v-for="designation,index in allDesignations"/>
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('designation_id')">{{ errors.first('designation_id') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Select Department</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" name="department_id" v-model="form.department_id" autocomplete placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allDepartments" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('department_id')">{{ errors.first('department_id') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Personal Phone No</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" @keypress="validate($event)" v-validate="'required|length:11'" maxlength="11" name="p_phone" v-model="form.p_phone" />
          <span class="text-danger text-sm" v-show="errors.has('p_phone')">{{ errors.first('p_phone') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Official Phone No</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" @keypress="validate($event)" v-validate="'required|length:11'" maxlength="11" name="o_phone" v-model="form.o_phone" />
          <span class="text-danger text-sm" v-show="errors.has('o_phone')">{{ errors.first('o_phone') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>CNIC</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" v-validate="'required|length:13'" maxlength="13" name="cnc" v-model="form.cnc" />
          <span class="text-danger text-sm" v-show="errors.has('cnc')">{{ errors.first('cnc') }}</span>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
          <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
        </div>
      </div>
    </form>
  </vx-card>
</template>
        
<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
// import config from './../../../config.js'

export default {
  data() {
    return {
      form:{
        user_id:"",
        designation_id:"",
        p_phone:"",
        o_phone:"",
        cnc:"",
        temporary_tools:[],
        commission: 0,
        category_id: 0,
        department_id: '',
        zone_id:"",
        vehicle_id:"",
        asset_id:"",
        toolkit_id:"",
      },
      allDesignations:{},
      allUsers:{},
      allCategories:{},
      allDepartments: [],
    }
  },
  mounted() {
    this.getTechProfileData();
    this.getAllDesignationsData();
    this.getAllUsersData();
    this.getAllCategoriesData();
    this.getAllDepartmentsData();
  },
  methods: {
    validate(evt) {
      var theEvent = evt || window.event;
      // Handle paste
      if (theEvent.type === 'paste') {
          key = event.clipboardData.getData('text/plain');
      } else {
      // Handle key press
          var key = theEvent.keyCode || theEvent.which;
          key = String.fromCharCode(key);
      }
      var regex = /[0-9]|\./;
      if( !regex.test(key) ) {
        theEvent.returnValue = false;
        if(theEvent.preventDefault) theEvent.preventDefault();
      }
    },
    getTechProfileData(){
  		axios.get('/api/get_user_profile_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {      
    		this.form.user_id = result.data.data.user_id
    		this.form.designation_id = result.data.data.designation_id
    		this.form.department_id = result.data.data.department_id
    		this.form.p_phone = result.data.data.p_phone
    		this.form.o_phone = result.data.data.o_phone
    		this.form.cnc = result.data.data.cnc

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
    getAllUsersData(){
        axios.get('/api/all_users?role_id=54', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allUsers = result.data.data  })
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
    getAllDesignationsData(){
      axios.get('/api/get_all_designation?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allDesignations = result.data.data })
    },
    getAllDepartmentsData(){
      axios.get('/api/get_all_departments', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allDepartments = result.data.data })
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          
          formData.append("user_id", this.form.user_id);
          formData.append("designation_id", this.form.designation_id);
          formData.append("category_id", this.form.category_id);
          formData.append("department_id", this.form.department_id);
          formData.append("p_phone", this.form.p_phone);
          formData.append("o_phone", this.form.o_phone);
          formData.append("cnc", this.form.cnc);
          formData.append("commission", this.form.commission);
          formData.append("temporary_tools", this.form.temporary_tools);
          formData.append("zone_id", JSON.stringify(this.form.zone_id));
          formData.append("vehicle_id", this.form.vehicle_id);
          formData.append("asset_id", JSON.stringify(this.form.asset_id));
          formData.append("toolkit_id", this.form.toolkit_id);
          formData.append("id", this.$route.params.id);

          axios.post('/api/update_user_profile', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'staff_profile' })
            this.$vs.notify({
              time: 2500,
              title: 'Staff Profile updated Successfully',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })

          }, (err) => {
            let text = "Server Error"
            if(err.response.status == 403)
               text =  err.response.data.data.message
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: text,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    clearForm(){
      this.form.user_id = "";
      this.form.designation_id = "";
      this.form.p_phone = "";
      this.form.o_phone = "";
      this.form.cnc = "";
      this.form.category_id = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        