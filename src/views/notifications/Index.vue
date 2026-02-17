<template>
    <vx-card title="All Notifications">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.notification_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/notifications/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" data="notification_details" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="">

          <template slot="thead">
              <vs-th>Notifiaction Title</vs-th>
              <vs-th>Notifiaction Body</vs-th>
              <vs-th>Broadcast Type</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in notification_details">
                  <vs-td :notification_details="notification_details[indextr].name">
                      {{notification_details[indextr].title}}
                  </vs-td>
                  <vs-td :notification_details="notification_details[indextr].name">
                      {{notification_details[indextr].body}}
                  </vs-td>
                  <vs-td :notification_details="notification_details[indextr].name">
                      {{notification_details[indextr].broadcast_type}}
                  </vs-td>
                  <vs-td :data="notification_details[indextr].is_active">
                      <vs-chip v-if="notification_details[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>
                  <vs-td>
                     <router-link v-show="$store.state.AppUserRole.notification_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/notifications/edit/' + notification_details[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.notification_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(notification_details[indextr].id)" /> 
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
      'notification_details': [],
      'activeConfirm': false,
      'del_notification_detail_id': '',
      'limit': 10,
      'page' : 1,
      'totalItems':null,
      'search':''
    }
  },
  mounted (){
    this.getAllNotificationsData();
  },
  methods:{
    handleChangePage(page){
			this.page = page;
			this.getAllNotificationsData();
		},
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllNotificationsData();
    },
    getAllNotificationsData(){
      this.$vs.loading()

      var url = '/api/get_all_notification_details?page='+this.page+'&limit='+this.limit;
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
        this.notification_details = result.data.data.data
        this.totalItems = result.data.data.total           
        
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
    deleteNotification(id){
      let formData = new FormData();
      axios.delete('/api/delete_notification_detail/'+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllNotificationsData();
        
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
      this.del_notification_detail_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the notification',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_notification_detail_id){
        this.deleteNotification(this.del_notification_detail_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted notification',
        text: 'The notification was successfully deleted'
      })
    }
  }
}
</script>