<template>
  <vx-card title="User Create">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/users')">Back
      </vs-button>
    </div>

    <div class="vx-row mb-6 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="name" v-model="form.name" placeholder="Name" />
        <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Phone</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" @keypress="validate($event)" maxlength="11" class="w-full" v-validate="'required|length:11'" name="phone" v-model="form.phone" placeholder="Phone"/>
        <span class="text-danger text-sm" v-show="errors.has('phone')">{{ errors.first('phone') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Email</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" type="email" class="w-full" name="email" v-model="form.email" placeholder="Email"/>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Password</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" v-validate="'required|length:9'" maxlength="9" class="w-full" name="password" v-model="form.password" placeholder="Password"/>
        <span class="text-danger text-sm" v-show="errors.has('password')">{{ errors.first('password') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Confirm Password</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" v-validate="'required|length:9'" maxlength="9" class="w-full" name="confirm_password" v-model="form.confirm_password" placeholder="Confirm Password"/>
        <span class="text-danger text-sm" v-show="errors.has('confirm_password')">{{ errors.first('confirm_password') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Country</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="country" v-model="form.country" placeholder="Country" readonly/>
        <span class="text-danger text-sm" v-show="errors.has('country')">{{ errors.first('country') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>City</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" autocomplete name="city" v-model="form.city" placeholder="" width="40%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.city_name" :text="item.city_name" v-for="(item,index) in cities" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('city')">{{ errors.first('city') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Address</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-textarea class="w-full" v-validate="'required'" name="address" v-model="form.address" placeholder="Address"/>
        <span class="text-danger text-sm" v-show="errors.has('address')">{{ errors.first('address') }}</span>
      </div>
    </div>
    <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Block Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="form.is_blocked" >
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in block_statuses" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Delete Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="form.is_deleted" >
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in delete_statuses" />
        </vs-select>
      </div>
    </div> -->
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>UserRole</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" autocomplete name="role_id" v-model="form.role_id" placeholder="" width="40%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.roles" v-for="(item,index) in user_roles" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('role_id')">{{ errors.first('role_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Team</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" autocomplete name="team_id" v-model="form.team_id" placeholder="" width="40%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in teams" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('team_id')">{{ errors.first('team_id') }}</span>
      </div>
    </div>
    <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Team Lead</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="form.is_lead" placeholder="Select Is Team lead">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in lead_statuses" />
        </vs-select>
      </div>
    </div> -->
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="is_active" v-model="form.is_active" placeholder="Select Status" width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in statuses" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('is_active')">{{ errors.first('is_active') }}</span>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        <vs-button color="warning" type="border" class="mb-2" @click="clearForm">Reset</vs-button>
      </div>
    </div>
  </vx-card>
</template>
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'

export default {
  data() {
    return {
      form : {
        name:"",
        phone:"",
        email:"",
        password:"",
        confirm_password:"",
        country:"Pakistan",
        city:"",
        address:"",
        is_active:"1",
        role_id:"",
        // is_lead:"0",
        team_id:"",
      },
      change_password:"",
      statuses:config.statuses,
      block_statuses:config.block_statuses,
      delete_statuses:config.delete_statuses,
      lead_statuses :[
        {id:"1" , label:"Yes"},
        {id:"0" , label:"No"},
      ],
      teams:[],
      user_roles:[],
      cities:[]
    }
  },
  mounted() {
    this.getAllRoles();
    this.getAllCities();
    this.getAllTeams();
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
    getAllTeams(){
      axios.get('/api/get_teams?is_active=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.teams = result.data.data
        // this.$vs.notify({
        //   time: 2500,
        //   title: 'Success',
        //   text: result.data.message,
        //   iconPack: 'feather',
        //   icon: 'icon-alert-circle',
        //   color: 'success'
        // })
        
        
      })
    },
    getAllRoles(){
      axios.get('/api/get_all_role' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.user_roles = result.data.data
      })
    },
    getAllCities(){
      axios.get('/api/get_all_city?status=1' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.cities = result.data.data
      })
    },
    clearForm(){
      this.form.name = ""
      this.form.phone = ""
      this.form.email = ""
      this.form.city = ""
      this.form.address = ""
      this.form.password = ""
      this.form.confirm_password = ""
      this.form.country = "Pakistan"
      this.form.role_id = ""
      this.form.team_id = ""
      // this.form.is_lead = "0"
      setTimeout(()=>{
        this.errors.clear()
      });
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          
          formData.append("user_name", this.form.name);
          formData.append("phone", this.form.phone);
          formData.append("email_id", this.form.email);
          formData.append("city", this.form.city);
          formData.append("address", this.form.address);
          formData.append("password", this.form.password || "123456789");
          formData.append("confirm_password", this.form.confirm_password || "123456789");
          formData.append("country", this.form.country);
          formData.append("is_active", this.form.is_active);
          formData.append("role_id", this.form.role_id);
          formData.append("team_id", this.form.team_id);
          // formData.append("is_lead", this.form.is_lead);

          axios.post('/api/signup', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //console.log(result.data)
            // this.clearForm();
            this.$router.push({ name: 'users' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              text: "User succesfully created",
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
    }
  },
}
</script>
<style>
  .vs-con-textarea{
    margin-bottom: 0 !important;
  }
</style>
        