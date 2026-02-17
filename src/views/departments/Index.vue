<template>
    <vx-card title="All Departments">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.department_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/departments/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search max-items="10" pagination :data="users">

          <template slot="thead">
              <vs-th>Department Name</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td :data="data[indextr].name">
                      {{data[indextr].name}}
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.department_edit || $store.state.AppActiveUser.role_id == 1"  v-if="data[indextr].id != 1 " :to="'/departments/edit/' + data[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.department_delete || $store.state.AppActiveUser.role_id == 1" v-if="data[indextr].id != 1 " icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(data[indextr].id)" />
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
      'del_department_id': ''
    }
  },
  mounted (){
    this.getAllDepartmentsData();
  },
  methods:{
    getUrl(path){
      return config.BASE_URL+"/storage/category/"+path;
    },
    getAllDepartmentsData(){
      this.$vs.loading()
      axios.get('/api/get_all_departments', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.users = result.data.data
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
    deleteDepartment(id){
      axios.delete('/api/delete_department?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllDepartmentsData();
        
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
      this.del_department_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the department',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_department_id){
        this.deleteDepartment(this.del_department_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted department',
        text: 'The department was successfully deleted'
      })
    }
  }
}
</script>