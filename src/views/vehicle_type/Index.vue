<template>
    <vx-card title="All Vehicle Type">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.vehicle_type_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/vehicle_type/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="vehicle_types">
          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllVehicleTypesData">Search</vs-button></li>
            </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Vehicle Type Name</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <!-- <template slot-scope="{data}"> -->
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in vehicle_types">
                  <vs-td >
                      {{vehicle_types[indextr].sr}}
                  </vs-td>
                  <vs-td :data="vehicle_types[indextr].name">
                      {{vehicle_types[indextr].name}}
                  </vs-td>
                  <vs-td :data="vehicle_types[indextr].status">
                      <vs-chip v-if="vehicle_types[indextr].status == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.vehicle_type_edit || $store.state.AppActiveUser.role_id == 1" :to="'/vehicle_type/edit/' + vehicle_types[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.vehicle_type_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(vehicle_types[indextr].id)" />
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
      'vehicle_types': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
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
    this.getAllVehicleTypesData();
  },
  methods:{
    // getUrl(path){
    //   return config.BASE_URL+"/storage/category/"+path;
    // },
    handleChangePage(page){
      this.page = page;
      this.getAllVehicleTypesData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllVehicleTypesData();
    },
    getAllVehicleTypesData(){
      this.$vs.loading()
      var url = '/api/get_all_vehicle_type?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.vehicle_types = result.data.data.data
        this.totalItems = result.data.data.total
        let sr = result.data.data.from - 1;
        this.bookings = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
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
    deleteVehicleType(id){
      let formData = new FormData();
      formData.append("id",id);
      // formData.append("status","0");
      axios.post('/api/delete_vehicle_type',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllVehicleTypesData();
        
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
        text: 'Are You sure to delete the Vehicle Type',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteVehicleType(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Vehicle Type',
        text: 'Vehicle Type was successfully deleted'
      })
    }
  }
}
</script>