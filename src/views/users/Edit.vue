<template>
  <vx-card title="User Edit">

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
        <vs-input autocomplete="off" class="w-full" type="email" v-validate="'required'" name="full_name"
          v-model="form.full_name" />
        <span class="text-danger text-sm" v-show="errors.has('full_name')">{{ errors.first('full_name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Username</span>
        <span class="pl-1">
          <vs-icon color="red">*</vs-icon>
        </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="user_name" v-model="form.user_name" />
        <span class="text-danger text-sm" v-show="errors.has('user_name')">{{ errors.first('user_name') }}</span>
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
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="phone" v-model="form.phone" />
        <span class="text-danger text-sm" v-show="errors.has('phone')">{{ errors.first('phone') }}</span>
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
        <vs-select v-validate="'required'" name="city" v-model="form.city" placeholder="" autocomplete width="40%">
          <vs-select-item :key="index" :value="item.city_name" :text="item.city_name" v-for="(item, index) in cities" />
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
        <vs-textarea class="w-full" name="address" v-model="form.description" placeholder="Address"/>
        <!-- <span class="text-danger text-sm" v-show="errors.has('address')">{{ errors.first('address') }}</span> -->
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Email</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input type="email" autocomplete="off" class="w-full" name="email" v-model="form.email" />
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Change Password</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-full" v-model="change_password" placeholder="Change Password" />
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>UserRole</span>
        <span class="pl-1">
          <vs-icon color="red">*</vs-icon>
        </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="role_id" v-model="form.role_id" placeholder="Select User Role"
          autocomplete width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.roles" v-for="(item, index) in user_roles" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('role_id')">{{ errors.first('role_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Team</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select name="team_id" v-model="form.team_id" placeholder="Select User Team" autocomplete width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in teams" />
        </vs-select>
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
        <span>Block Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-model="form.is_blocked" autocomplete width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in block_statuses" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Delete Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-model="form.is_deleted" autocomplete width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in delete_statuses" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-model="form.is_active" width="40%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in statuses" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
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
      form: {
        full_name: "",
        user_name: "",
        phone: "",
        email: "",
        city: "",
        description: "",
        is_active: "",
        is_blocked: "",
        is_deleted: "",
        role_id: "",
        team_id: "0",
        // is_lead:"",
      },
      change_password: "",
      statuses: config.statuses,
      block_statuses: config.block_statuses,
      delete_statuses: config.delete_statuses,
      lead_statuses: [
        { id: "1", label: "Yes" },
        { id: "0", label: "No" },
      ],
      user_roles: [],
      teams: [],
      cities: [],
    }
  },
  mounted() {
    this.getUserData();
    this.getAllRoles();
    this.getAllTeams();
    this.getAllCities();

  },
  methods: {
    getAllTeams() {
      axios.get('/api/get_teams?is_active=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.teams = result.data.data
        })
    },
    getAllCities() {
      axios.get('/api/get_all_city?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.cities = result.data.data
        })
    },
    getAllRoles() {
      axios.get('/api/get_all_role', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.user_roles = result.data.data
        })
    },
    getUserData() {
      //console.log(this.$route.params.id)
      axios.get('/api/get_user_by_id?id=' + this.$route.params.id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          //this.order_no = result.data.data.orders.order_no || "---"
          this.form = result.data.data
          //this.form.role_id = JSON.stringify(result.data.data.role_id)
          this.form.team_id = JSON.stringify(result.data.data.team_id)
          // this.form.is_lead = JSON.stringify(result.data.data.is_lead)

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
    getFile(e) {
      this.cat_file = event.target.files[0];
      //console.log(this.cat_file)
    },
    onSubmit() {
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          if (this.cat_file)
            formData.append("image", this.cat_file);

          formData.append("id", this.$route.params.id);
          formData.append("full_name", this.form.full_name);
          formData.append("user_name", this.form.user_name);
          formData.append("phone", this.form.phone);
          formData.append("city", this.form.city);
          formData.append("description", this.form.description == "null" ||  this.form.description === "" || this.form.description == null ? '' : this.form.description);
          // formData.append("email", this.form.email);
          formData.append("email", this.form.email == "null" ||  this.form.email === "" || this.form.email == null ? '' : this.form.email);
          formData.append("is_active", this.form.is_active);
          formData.append("is_blocked", this.form.is_blocked);
          formData.append("is_deleted", this.form.is_deleted);
          formData.append("role_id", this.form.role_id);
          formData.append("team_id", this.form.team_id);
          // formData.append("is_lead", this.form.is_lead);
          if (this.change_password)
            formData.append("password", this.change_password);

          axios.post('/api/update_user_by_id', formData, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              //console.log(result.data)
              this.$router.push({ name: 'users' })
              this.$vs.notify({
                time: 2500,
                title: 'Success',
                text: "User Edit Succesfully",
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'success'
              })
            }, (err) => {
              let text = "Server Error"
              if (err.response.status == 403)
                text = err.response.data.data.message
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
