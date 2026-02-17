<template>
    <vx-card title="All Assets">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.asset_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/asset/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="assets">
          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllAssetsData">Search</vs-button></li>
                <li>        <img src="./../../../public/csv.png" style="float:right;cursor: pointer;"  @click="DownloadFile()" width="40" height="50"></li>
            </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Asset Code</vs-th>
              <vs-th>Manufacturer</vs-th>
              <vs-th>Asset Type</vs-th>
              <vs-th>Mobile No</vs-th>
              <vs-th>Mobile Mac</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <!-- <template slot-scope="{data}"> -->
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in assets">
                  <vs-td >
                      {{assets[indextr].sr}}
                  </vs-td>
                  <vs-td :data="assets[indextr].asset_code">
                      {{assets[indextr].asset_code}}
                  </vs-td>
                  <template v-for="manufacturer in allManufacturers">
                    <vs-td v-if="manufacturer.id == assets[indextr].manufacturer_id" :key='manufacturer.id'>
                        {{ manufacturer.name }}
                    </vs-td>
                  </template>
                  <template v-for="assettype in allAssetType">
                    <vs-td v-if="assettype.id == assets[indextr].asset_type_id" :key='assettype.id'>
                        {{ assettype.name }}
                    </vs-td>
                  </template>
                  <vs-td :data="assets[indextr].mobile_no">
                      {{assets[indextr].mobile_no}}
                  </vs-td>
                  <vs-td :data="assets[indextr].mobile_mac">
                      {{assets[indextr].mobile_mac}}
                  </vs-td>
                  <vs-td :data="assets[indextr].status">
                        <vs-chip v-if="assets[indextr].status == 1" color="success">Active</vs-chip>
                        <vs-chip v-else color="danger">In-Active</vs-chip>
                    </vs-td>
                    <vs-td >
                      <router-link  v-show="$store.state.AppUserRole.asset_edit || $store.state.AppActiveUser.role_id == 1" :to="'/asset/edit/' + assets[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                      <feather-icon v-show="$store.state.AppUserRole.asset_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(assets[indextr].id)" />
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
      'assets': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allManufacturers:{},
      allAssetType:{},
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
    this.getAllManufacturerData();
    this.getAllAssetTypeData();
    this.getAllAssetsData();
  },
  methods:{
    // getUrl(path){
    //   return config.BASE_URL+"/storage/category/"+path;
    // },
    handleChangePage(page){
      this.page = page;
      this.getAllCitiesData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllCitiesData();
    },
    getAllManufacturerData(){

      axios.get('/api/get_all_manufacturer?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allManufacturers = result.data.data })
    },

    getAllAssetTypeData(){
      axios.get('/api/get_all_asset_type?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allAssetType = result.data.data })
    },
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_all_asset?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        link.download = 'AssetList.csv'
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
    getAllAssetsData(){
      this.$vs.loading()
      var url = '/api/get_all_asset?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.assets = result.data.data.data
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
    deleteAsset(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_asset',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllAssetsData();
        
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
        text: 'Are You sure to delete the Asset',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteAsset(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Asset',
        text: 'The Asset was successfully deleted'
      })
    }
  }
}
</script>