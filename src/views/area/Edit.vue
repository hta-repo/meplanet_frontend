<template>
  <vx-card title="Edit Area">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/area')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name" />
        <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Visit Charges</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input type="number" autocomplete="off" class="w-6/12" v-validate="'required'" name="charges" v-model="form.charges" />
        <span class="text-danger text-sm" v-show="errors.has('charges')">{{ errors.first('charges') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Select City</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" autocomplete name="city_id" v-model="form.city_id" placeholder="" width="50%" @change="CityID($event)">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.city_name" v-for="(item,index) in allCities" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('city_id')">{{ errors.first('city_id') }}</span>
      </div>
    </div>
    <template v-if="form.city_id">
      <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
              <span>Province</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
              <vs-input class="w-6/12" v-validate="'required'" name="province_id" v-model="province.province_name" disabled/>
              <span class="text-danger text-sm" v-show="errors.has('province_id')">{{ errors.first('province_id') }}</span>
          </div>
      </div>
      <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
              <span>Country</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
              <vs-input class="w-6/12" v-validate="'required'" name="country_id" v-model="country.country_name" disabled/>
              <span class="text-danger text-sm" v-show="errors.has('country_id')">{{ errors.first('country_id') }}</span>
          </div>
      </div>
    </template>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Select Zone</span>
            <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select v-validate="'required'" name="zone_id" v-model="form.zone_id" autocomplete placeholder="" width="50%">
              <vs-select-item value="" text="Please Select One" />
              <vs-select-item :key="index" :value="zones.id" :text="zones.zone_name" v-for="(zones,index) in allZones" />
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('zone_id')">{{ errors.first('zone_id') }}</span>
        </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="is_active" v-model="form.is_active"  placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('is_active')">{{ errors.first('is_active') }}</span>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
      </div>
    </div>
  </form>
  </vx-card>
</template>
        
<script>
import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
  data() {
    return {
      form:{
        name:"",
        charges:"",
        city_id:"",
        country_id:"",
        province_id:"",
        zone_id:"",
        is_active:"",
        is_deleted:"0",
        rec_created_by_id:store.state.AppActiveUser.id,
        rec_updated_by_id:store.state.AppActiveUser.id
      },
      allCities:{},
      province:{},
      country:{},
      allZones:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getAreaData();
    this.getAllCitiesData()
    this.getAllZones()
  },
  methods: {
  	getAreaData(){
  		axios.get('/api/get_area_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {

    		this.form.name = result.data.data[0].name
    		this.form.charges = result.data.data[0].charges
    		this.form.city_id = result.data.data[0].city_id
    		this.form.country_id = result.data.data[0].country_id
    		this.form.province_id = result.data.data[0].province_id
    		this.form.zone_id = result.data.data[0].zone_id
    		this.form.is_active = result.data.data[0].is_active

      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Server Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
  	},
    getAllCitiesData() {
        axios.get('/api/get_all_city?status=1', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': "Bearer " + store.state.authToken
            }
        })
        .then((result) => { 
            this.allCities = result.data.data
        })
    },
    CityID(e){
        axios.get('/api/get_city_by_id?id='+e, {
          headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization' : "Bearer "+store.state.authToken
          }
        })
        .then((result) => {
          let country_id = result.data.data.country_id
          let province_id = result.data.data.province_id


          axios.get('/api/get_province_by_id?id='+province_id, {
              headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
                  'Authorization' : "Bearer "+store.state.authToken
              }
            })
            .then((result) => {
              this.province = result.data.data
            })

            axios.get('/api/get_country_by_id?id='+country_id, {
              headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
                  'Authorization' : "Bearer "+store.state.authToken
              }
            })
            .then((result) => {
              this.country = result.data.data
            })

        })
    },
    getAllZones(){
        axios.get('/api/get_all_zone?status=1', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
        })
        .then((result) => { this.allZones = result.data.data }, (err) => {})
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();      
          formData.append("name", this.form.name);
          formData.append("charges", this.form.charges);
          formData.append("city_id", this.form.city_id);
          formData.append("country_id", this.country.id);
          formData.append("province_id", this.province.id);
          formData.append("zone_id", this.form.zone_id);
          formData.append("is_active",this.form.is_active);
          formData.append("is_deleted",this.form.is_deleted);
          formData.append("rec_created_by_id",this.form.rec_created_by_id);
          formData.append("rec_updated_by_id",this.form.rec_updated_by_id);
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_area', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'area' })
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
              text: 'Server Error',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    }
  },
}
</script>
        