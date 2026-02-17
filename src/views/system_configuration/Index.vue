<template>
    <vx-card title="All System Configuration">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.system_configuration_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/system-configuration/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table class="responsive" search max-items="10" pagination :data="system_configurations">

          <template slot="thead">
              <vs-th>Configuration Name</vs-th>
              <vs-th>Configuration Unique Name</vs-th>
              <vs-th>Configuration Value</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr  :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td >
                      {{data[indextr].name}}
                  </vs-td>
                  <vs-td >
                      {{data[indextr].unique_name}}
                  </vs-td>
                  <vs-td >
                      {{data[indextr].value}}
                  </vs-td>                  
                  <vs-td :data="data[indextr].is_active">
                      <vs-chip v-if="data[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>
                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.system_configuration_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/system-configuration/edit/' + data[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.system_configuration_delete || $store.state.AppActiveUser.role_id == 1"  icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(data[indextr].id)" />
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
      'system_configurations': [],
      'activeConfirm': false,
    }
  },
  mounted (){
    this.getAllSystemConfigurationData();
  },
  methods:{
    getAllSystemConfigurationData(){
      this.$vs.loading()
      axios.get('/api/get_sytem_configurations', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.system_configurations = result.data.data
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
    deleteSystemConfiguration(id){
      axios.delete('/api/delete_system_configuration_by_id?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllSystemConfigurationData();
        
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
        text: 'Are You sure to delete the system configuration',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteSystemConfiguration(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted system configuration',
        text: 'The system configuration was successfully deleted'
      })
    }
  }
}
</script>