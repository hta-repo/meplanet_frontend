<template>
  <vx-card title="Edit Asset">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/assets')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Asset code</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off"  class="w-6/12" v-validate="'required'" name="asset_code" readonly v-model="form.asset_code"/>
        <span class="text-danger text-sm" v-show="errors.has('asset_code')">{{ errors.first('asset_code') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Manufacturer</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="manufacturer_id"  v-model="form.manufacturer_id"  autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allManufacturers" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('manufacturer_id')">{{ errors.first('manufacturer_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Asset Type</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="asset_type_id"  v-model="form.asset_type_id"  autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allAssetType" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('asset_type_id')">{{ errors.first('asset_type_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Mobile No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" type="text" maxlength="11" pattern="\d{11}"
 class="w-6/12" v-validate="'required'" name="mobile_no" v-model="form.mobile_no"/>
        <span class="text-danger text-sm" v-show="errors.has('mobile_no')">{{ errors.first('mobile_no') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Mobile Mac</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off"  class="w-6/12" v-validate="'required'" name="mobile_mac" v-model="form.mobile_mac"/>
        <span class="text-danger text-sm" v-show="errors.has('mobile_mac')">{{ errors.first('mobile_mac') }}</span>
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
        manufacturer_id:"",
        asset_code:"",
        asset_type_id:"",
        mobile_no:"",
        mobile_mac:"",
        status:"",
      },
      allManufacturers:{},
      allAssetType:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getAssetData();
    this.getAllManufacturerData();
    this.getAllAssetTypeData();
  },
  methods: {
  	getAssetData(){
  		axios.get('/api/get_asset_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {      
          this.form.manufacturer_id = result.data.data.manufacturer_id
          this.form.asset_code = result.data.data.asset_code
          this.form.asset_type_id = result.data.data.asset_type_id
          this.form.mobile_no = result.data.data.mobile_no
          this.form.mobile_mac = result.data.data.mobile_mac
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

    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();      
          formData.append("manufacturer_id", this.form.manufacturer_id);
          formData.append("asset_code", this.form.asset_code);
          formData.append("asset_type_id",this.form.asset_type_id);
          formData.append("mobile_no", this.form.mobile_no);
          formData.append("mobile_mac", this.form.mobile_mac);
          formData.append("status",this.form.status);
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_asset', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'assets' })
            this.$vs.notify({
              time: 3000,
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
      this.form.manufacturer_id = "";
      this.form.asset_code = "";
      this.form.asset_type_id = "";
      this.form.mobile_no = "";
      this.form.mobile_mac = "";
      this.form.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        