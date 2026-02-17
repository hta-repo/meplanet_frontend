<template>
    <vx-card title="All Teams">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.team_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/teams/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search max-items="10" pagination :data="teams">

          <template slot="thead">
              <vs-th>Team Name</vs-th>
              <!-- <vs-th>Module Slug</vs-th> -->
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td :data="data[indextr].name">
                      {{data[indextr].name}}
                  </vs-td>
                  <!-- <vs-td :data="data[indextr].slug">
                      {{data[indextr].slug}}
                  </vs-td> -->

                  <vs-td >
                     <router-link v-show="$store.state.AppUserRole.team_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/teams/edit/' + data[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.team_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(data[indextr].id)" /> 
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
      'teams': [],
      'activeConfirm': false,
      'del_team_id': ''
    }
  },
  mounted (){
    this.getAllTeamsData();
  },
  methods:{
    getAllTeamsData(){
      this.$vs.loading()
      axios.get('/api/get_teams', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.teams = result.data.data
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
    deleteTeam(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_active","0");
      formData.append("is_deleted","1");
      axios.delete('/api/delete_team_by_id?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllTeamsData();
        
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
      this.del_team_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the Team',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_team_id){
        this.deleteTeam(this.del_team_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Team',
        text: 'The Team was successfully deleted'
      })
    }
  }
}
</script>