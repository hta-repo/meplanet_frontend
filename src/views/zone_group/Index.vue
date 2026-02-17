<template>
    <vx-card title="All Zone Groups">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.zone_group_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/zone_group/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="zone_groups">

          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllZoneGroupData">Search</vs-button></li>
            </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Zones</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in zone_groups">
                  <vs-td >
                      {{zone_groups[indextr].sr}}
                  </vs-td>
                  <vs-td :data="zone_groups[indextr].name">
                      {{zone_groups[indextr].name}}
                  </vs-td>
                  <vs-td>
                    <template v-for="z in zone_groups[indextr].zones.split(',')">
                      <span v-for="zones in allZones" :key='zones.id' 
                        v-if="zones.id == z">
                        {{ zones.zone_name }}&nbsp;&nbsp;
                      </span>
                    </template>
                  </vs-td>
                  <vs-td :data="zone_groups[indextr].status">
                      <vs-chip v-if="zone_groups[indextr].status == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>
                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.zone_group_edit || $store.state.AppActiveUser.role_id == 1" :to="'/zone_group/edit/' + zone_groups[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.zone_group_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(zone_groups[indextr].id)" />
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
      'zone_groups': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allZones:{},
      limit:10,
      page:1,
      totalItems:null,
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      status:1,
      search:null
    }
  },
  mounted (){
    this.getAllZoneGroupData();
    this.getAllZoneData();
  },
  methods:{
    handleChangePage(page){
      this.page = page;
      this.getAllZoneGroupData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllZoneGroupData();
    },
    getAllZoneGroupData(){
      this.$vs.loading()
      var url = '/api/get_all_zone_group?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.zone_groups = result.data.data.data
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

    getAllZoneData(){
      axios.get('/api/get_all_zone?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allZones = result.data.data })
    },

    deleteZoneGroup(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_zone_group',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllZoneGroupData();
        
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
        text: 'Are You sure to delete the Zone Group',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteZoneGroup(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Zone Group',
        text: 'The Zone Group was successfully deleted'
      })
    }
  }
}
</script>