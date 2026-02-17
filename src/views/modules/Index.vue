<template>
    <vx-card title="All Modules">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.module_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/modules/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search max-items="10" pagination :data="users">

          <template slot="thead">
              <vs-th>Module Name</vs-th>
              <vs-th>Module Slug</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td :data="data[indextr].name">
                      {{data[indextr].name}}
                  </vs-td>
                  <vs-td :data="data[indextr].slug">
                      {{data[indextr].slug}}
                  </vs-td>

                  <vs-td >
                    <!-- <router-link v-show="$store.state.AppUserRole.module_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/area/edit/' + data[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>-->
                    <feather-icon v-show="$store.state.AppUserRole.module_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(data[indextr].id)" /> 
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
      'del_module_id': ''
    }
  },
  mounted (){
    this.getAllModulesData();
  },
  methods:{
    getAllModulesData(){
      axios.get('/api/get_all_modules', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.users = result.data.data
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
          text: err.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    deleteModule(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_active","0");
      formData.append("is_deleted","1");
      axios.delete('/api/delete_module?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllModulesData();
        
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
      this.del_module_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the Module',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_module_id){
        this.deleteModule(this.del_module_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Module',
        text: 'The Module was successfully deleted'
      })
    }
  }
}
</script>