<template>
    <vx-card title="All Areas">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.area_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/area/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="areas">

          <template slot="thead">
              <vs-th>Area Name</vs-th>
              <vs-th>Visit Charges</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in areas">
                  <vs-td :data="areas[indextr].name">
                      {{areas[indextr].name}}
                  </vs-td>
                  <vs-td :data="areas[indextr].charges">
                      {{areas[indextr].charges}}
                  </vs-td>
                  <vs-td :data="areas[indextr].is_active">
                      <vs-chip v-if="areas[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.area_edit || $store.state.AppActiveUser.role_id == 1" :to="'/area/edit/' + areas[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <template v-if="areas[indextr].is_active == 1">
                      <feather-icon v-show="$store.state.AppUserRole.area_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(areas[indextr].id)" />
                    </template>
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
      'areas': [],
      'activeConfirm': false,
      'del_category_id': '',
      limit:10,
      page:1,
      totalItems:'',
      search:''
    }
  },
  mounted (){
    this.getAllAreasData();
  },
  methods:{
    getUrl(path){
      return config.BASE_URL+"/storage/category/"+path;
    },
    handleChangePage(page){
      this.page = page;
      this.getAllAreasData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllAreasData();
    },
    getAllAreasData(){
      this.$vs.loading()
      var url = '/api/get_all_areas?is_deleted=0&is_active=1&page='+this.page+'&limit='+this.limit;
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
        this.areas = result.data.data.data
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
    deleteArea(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_active","0");
      formData.append("is_deleted","1");
      axios.post('/api/update_area_flags',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllAreasData();
        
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
        text: 'Are You sure to delete the area',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteArea(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted area',
        text: 'The area was successfully deleted'
      })
    }
  }
}
</script>