<template>
    <vx-card title="All Vehicles">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.vehicle_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/vehicle/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="vehicles">

          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                  <vs-select-item key="All" value="" text="All"  />
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllVehicleData">Search</vs-button></li>
                <li>        <img src="./../../../public/csv.png" style="float:right;cursor: pointer;"  @click="DownloadFile()" width="40" height="50"></li>

            </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Tecnician</vs-th>
              <vs-th>Vehicle Type</vs-th>
              <vs-th>Registration No</vs-th>
              <vs-th>Engine No</vs-th>
              <vs-th>Chessis No</vs-th>
              <vs-th>Entry date</vs-th>
              <vs-th>Assign date</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <!-- <template slot-scope="{data}"> -->
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in vehicles">
                  <vs-td >
                      {{vehicles[indextr].sr}}
                  </vs-td >
                  <vs-td :data="vehicles[indextr].tech">
                      {{vehicles[indextr].tech}}
                  </vs-td>
                  <template v-for="vehicleType in allVehicleTypes">
                    <vs-td v-if="vehicleType.id == vehicles[indextr].vehicle_type_id" :key='vehicleType.id'>
                        {{ vehicleType.name }}
                    </vs-td>
                  </template>
                  <vs-td :data="vehicles[indextr].reg_no">
                      {{vehicles[indextr].reg_no}}
                  </vs-td>
                  <vs-td :data="vehicles[indextr].engine_no">
                      {{vehicles[indextr].engine_no}}
                  </vs-td>
                  <vs-td :data="vehicles[indextr].chessis_no">
                      {{vehicles[indextr].chessis_no}}
                  </vs-td>
                  <vs-td v-if="vehicles[indextr].entry_date" :data="vehicles[indextr].entry_date">
                      {{vehicles[indextr].entry_date}}
                  </vs-td>
                  <vs-td v-else>

                  </vs-td>
                  <vs-td v-if="vehicles[indextr].assign_at" :data="vehicles[indextr].assign_at">
                      {{vehicles[indextr].assign_at}}
                  </vs-td>
                  <vs-td v-else>

                  </vs-td>
                  <vs-td :data="vehicles[indextr].status">
                      <vs-chip v-if="vehicles[indextr].status == 1" color="success">Active</vs-chip>
                      <vs-chip v-if="vehicles[indextr].status == 0" color="danger">In-Active</vs-chip>
                      <vs-chip v-if="vehicles[indextr].status == 2" color="danger">Maintenance</vs-chip>
                  </vs-td>
                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.vehicle_edit || $store.state.AppActiveUser.role_id == 1" :to="'/vehicle/edit/' + vehicles[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.vehicle_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(vehicles[indextr].id)" />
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
      'vehicles': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allVehicleTypes:{},
      limit:10,
      page:1,
      totalItems:null,
      options:[
        {id: "", label: 'All'},
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
        {id: "2", label: 'Maintenance'},
      ],
      status:'',
      search:null
    }
  },
  mounted (){
    this.getAllVehicleData();
    this.getAllVehicleTypeData();
  },
  methods:{
    // getUrl(path){
    //   return config.BASE_URL+"/storage/category/"+path;
    // },
    handleChangePage(page){
      this.page = page;
      this.getAllVehicleData();
    },
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_all_vehicle?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
      if(this.search)
        url += '&search='+this.search;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        // let file = result.data.data
        console.log(result)
        let blob = new Blob([result.data.data], {
                            type: 'text/csv'
                        })
        let link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        link.download = 'VehicleList.csv'
        link.click()
      }, (err) => {
        this.$vs.loading.close()
        let text = "Server Error"
        // if(err.response.status == 403)
        // text =  err.response.data.data.message
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text:  'Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllVehicleData();
    },
    getAllVehicleData(){
      this.$vs.loading()
      var url = '/api/get_all_vehicle?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.vehicles = result.data.data.data
        this.totalItems = result.data.data.total
        let sr = result.data.data.from - 1;
        this.bookings = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
      }, (err) => {
        this.$vs.loading.close()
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

    getAllVehicleTypeData(){
      axios.get('/api/get_all_vehicle_type?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allVehicleTypes = result.data.data })
    },

    deleteVehicle(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_vehicle',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllVehicleData();
        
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
        text: 'Are You sure to delete the Vehicle',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteVehicle(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Vehicle',
        text: 'The Vehicle was successfully deleted'
      })
    }
  }
}
</script>