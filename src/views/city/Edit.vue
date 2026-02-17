<template>
  <vx-card title="Edit City">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/cities')">Back
      </vs-button>
    </div>

    <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>City Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="city_name" v-model="form.city_name" />
        <span class="text-danger text-sm" v-show="errors.has('city_name')">{{ errors.first('city_name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Country Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="country_id"  v-model="form.country_id"  autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.country_name" v-for="(item,index) in allCountries" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('country_id')">{{ errors.first('country_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Province Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="province_id"  v-model="form.province_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.province_name" v-for="(item,index) in allProvinces" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('province_id')">{{ errors.first('province_id') }}</span>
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
        <vs-select  v-validate="'required'" name="status" v-model="form.status"  placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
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
        city_name:"",
        country_id:"",
        province_id:"",
        status:"",
      },
    allCountries:{},
    allProvinces:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getCityData();
    this.getAllProvincesData();
    this.getAllCountryData();
  },
  methods: {
  	getCityData(){
  		axios.get('/api/get_city_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {    
          this.form.city_name = result.data.data.city_name
          this.form.country_id = result.data.data.country_id
          this.form.province_id = result.data.data.province_id
          this.form.status = result.data.data.status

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
  	},

    getAllCountryData(){
      axios.get('/api/get_all_country?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCountries = result.data.data })
    },

    getAllProvincesData(){
      axios.get('/api/get_all_province?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allProvinces = result.data.data })
    },

    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();      
          formData.append("city_name", this.form.city_name);
          formData.append("country_id",this.form.country_id);
          formData.append("province_id", this.form.province_id);
          formData.append("status",this.form.status);
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_city', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'cities' })
            this.$vs.notify({
              time: 2500,
              title: 'City updated Successfully',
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
    },
    clearForm(){
      this.form.city_name = "";
      this.form.country_id = "";
      this.form.province_id = "";
      this.form.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        