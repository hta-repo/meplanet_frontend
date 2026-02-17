<template>
    <vx-card title="All Users">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.user_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/users/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="users">
          <template  slot="header" class="header-custom-style">    
          <ul class="demo-alignment mb-5" style="justify-content:left">
            <li><vs-select v-model="role_id" placeholder="Select Role" width="" autocomplete >
              <vs-select-item  :key="index" :value="item.id" :text="item.roles" v-for="item,index in allRoleList" />
            </vs-select>
            </li>
            <li> <vs-button class="ml-2" color="warning" @click="getAllUsersData">Search</vs-button></li>
          </ul>
          </template>
          <template slot="thead">
              <vs-th>Images</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Phone</vs-th>
              <vs-th>Email</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in users">
                  <vs-td :data="users[indextr].profile_picture" v-if="users[indextr].profile_picture">
                      <vs-avatar size="50px" :src="getUrl(users[indextr].profile_picture)"/>
                  </vs-td>
                  <vs-td v-else>
                      <img src="./../../../public/profile.png" width="50" height="50" />
                  </vs-td>
                  <vs-td :data="users[indextr].full_name">
                      {{users[indextr].full_name}}
                  </vs-td>
                  <vs-td :data="users[indextr].phone">
                      {{users[indextr].phone}}
                  </vs-td>
                  <vs-td :data="users[indextr].email">
                      {{users[indextr].email}}
                  </vs-td>
                  <vs-td >
                      <vs-chip v-if="users[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                      <vs-chip v-if="users[indextr].is_blocked == 1" color="danger">Block</vs-chip>
                      <vs-chip v-else color="success">Un-Blocked</vs-chip>
                      <vs-chip v-if="users[indextr].is_deleted == 1" color="danger">Deleted</vs-chip>
                      <vs-chip v-else color="success">Not-Deleted</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.user_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/users/edit/' + users[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.user_delete || $store.state.AppActiveUser.role_id == 1" v-if="users[indextr].is_deleted != 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(users[indextr].id)" />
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
      'users': [],
      'activeConfirm': false,
      'del_user_id': '',
      'role_id': 2,
      allRoleList:{},
      limit:10,
      page:1, 
      totalItems:'',
      search:"" 
    }
  },
  mounted (){
    this.getAllUsersData();
    this.getRoles();
  },
  methods:{
    getUrl(path){
      return config.BASE_URL+"/storage/users/"+path;
    },
    getRoles(){
      axios.get('/api/get_all_role', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.allRoleList = result.data.data
      })
    },
    handleChangePage(page){
			this.page = page;
			this.getAllUsersData();
		},
    handleSearch(e){
      this.search = e.target.value;
        this.getAllUsersData();
    },
    getAllUsersData(){
      this.$vs.loading()
      var url = '/api/all_users?role_id='+this.role_id+'&page='+this.page+'&limit='+this.limit;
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
        this.users = result.data.data.data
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
    deleteUser(id){
      axios.get('/api/delete_user_by_id?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        // this.$vs.notify({
        //   time: 2500,
        //   title: 'Success',
        //   text: result.data.message,
        //   iconPack: 'feather',
        //   icon: 'icon-alert-circle',
        //   color: 'success'
        // })
        this.getAllUsersData();
        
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
      this.del_user_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the user.',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_user_id){
        this.deleteUser(this.del_user_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted category',
        text: 'The user was successfully deleted'
      })
    }
  }
}
</script>