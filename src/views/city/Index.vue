<template>
    <vx-card title="All Cities">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.city_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/city/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="cities">

          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllCitiesData">Search</vs-button></li>
            </ul>
          </template>

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>City Name</vs-th>
              <vs-th>Province Name</vs-th>
              <vs-th>Country Name</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <!-- <template slot-scope="{data}"> -->
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in cities">
                  <vs-td >
                      {{cities[indextr].sr}}
                  </vs-td>
                  <vs-td :data="cities[indextr].city_name">
                      {{cities[indextr].city_name}}
                  </vs-td>
                  <template v-for="province in allProvinces">
                    <vs-td v-if="province.id == cities[indextr].province_id" :key='province.id'>
                        {{ province.province_name }}
                    </vs-td>
                  </template>
                  <template v-for="country in allCountries">
                    <vs-td v-if="country.id == cities[indextr].country_id" :key='country.id'>
                        {{ country.country_name }}
                    </vs-td>
                  </template>
                  <vs-td :data="cities[indextr].status">
                        <vs-chip v-if="cities[indextr].status == 1" color="success">Active</vs-chip>
                        <vs-chip v-else color="danger">In-Active</vs-chip>
                    </vs-td>
                    <vs-td >
                      <router-link  v-show="$store.state.AppUserRole.city_edit || $store.state.AppActiveUser.role_id == 1" :to="'/city/edit/' + cities[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                      <feather-icon v-show="$store.state.AppUserRole.city_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(cities[indextr].id)" />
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
      'cities': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      allCountries:{},
      allProvinces:{},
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
    this.getAllCitiesData();
    this.getAllProvincesData();
    this.getAllCountryData();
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
    getAllCountryData(){
      axios.get('/api/get_all_country?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCountries = result.data.data }, (err) => {})
    },

    getAllProvincesData(){
      axios.get('/api/get_all_province?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allProvinces = result.data.data }, (err) => {})
    },

    getAllCitiesData(){
      this.$vs.loading()
      var url = '/api/get_all_city?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        this.cities = result.data.data.data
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
    deleteCity(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_city',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllCitiesData();
        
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
        text: 'Are You sure to delete the City',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteCity(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted City',
        text: 'The City was successfully deleted'
      })
    }
  }
}
</script>