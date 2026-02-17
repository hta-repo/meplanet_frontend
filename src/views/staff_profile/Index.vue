<template>
    <vx-card title="All Staff Profile">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.staff_profile_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/staff_profile/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="user_Profile">
          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Designation</vs-th>
              <vs-th>Personal Phone #</vs-th>
              <vs-th>Official Phone #</vs-th>
              <vs-th>CNIC</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <template>
              <vs-tr :key="indextr" v-for="(tr, indextr) in user_Profile" v-if="user_Profile[indextr].user">
                  <vs-td>
                      {{user_Profile[indextr].sr}}
                  </vs-td>
                  <vs-td>
                      {{ user_Profile[indextr].user.full_name }}
                  </vs-td>
                  <template v-for="designation in allDesignations">
                    <vs-td v-if="designation.id == user_Profile[indextr].designation_id" :key='designation.id'>
                        {{ designation.name }}
                    </vs-td>
                  </template>
                  <vs-td :data="user_Profile[indextr].p_phone">
                      {{user_Profile[indextr].p_phone}}
                  </vs-td>
                  <vs-td :data="user_Profile[indextr].o_phone">
                      {{user_Profile[indextr].o_phone}}
                  </vs-td>
                  <vs-td :data="user_Profile[indextr].cnc">
                      {{user_Profile[indextr].cnc}}
                  </vs-td>
                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.staff_profile_edit || $store.state.AppActiveUser.role_id == 1" :to="'/staff_profile/edit/' + user_Profile[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.staff_profile_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(user_Profile[indextr].id)" />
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

export default {
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'user_Profile': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allUsers:{},
      allDesignations:{},
      limit:10,
      page:1,
      totalItems:null,
      search:null,
      status:1,
      search:null
    }
  },
  mounted (){
    this.getAllUserProfilesData();
    this.getAllUsersData();
    this.getAllDesignationsData();
  },
  methods:{
    handleChangePage(page){
      this.page = page;
      this.getAllUserProfilesData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllUserProfilesData();
    },
    getAllUserProfilesData(){
      this.$vs.loading()
      // var url = '/api/get_all_user_profile?rol_id=54&is_active='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
      var url = '/api/get_all_user_profile?role_id=54&is_active='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.user_Profile = result.data.data.data
        this.totalItems = result.data.data.total
        let sr = result.data.data.from - 1;
        this.bookings = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
        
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

    getAllUsersData(){
      // axios.get('/api/all_users?role_id=53', {
        axios.get('/api/all_users?role_id=54', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allUsers = result.data.data }, (err) => {})
    },
    getAllDesignationsData(){
      axios.get('/api/get_all_designation?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allDesignations = result.data.data }, (err) => {})
    },

    deleteTechProfile(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_user_profile',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllUserProfilesData();
        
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
    openConfirm(id) {
      this.del_category_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the User Profile',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteTechProfile(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted User Profile',
        text: 'The User Profile was successfully deleted'
      })
    }
  }
}
</script>