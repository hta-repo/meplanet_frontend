<template>
  <vx-card title="Edit Vendor Type">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/vendor_types')">Back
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
            <span>Select Custom Fields</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <ul class="centerx">
                <li>
                    <vs-checkbox v-model="form.product_inventory" :vs-value="form.product_inventory">Product Inventry</vs-checkbox>
                </li>
            </ul>
        </div>
    </div>
    <template v-for="(value, key) in allCustomFieldsType">
    <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
              <!-- <span>{{ value }}</span> -->
          </div>
          <div class="vx-col sm:w-2/3 w-full">
              <ul class="centerx">
                  <li>
                      <vs-checkbox v-model="form.fields" :vs-value="value">{{ value }}</vs-checkbox>
                  </li>
              </ul>
          </div>
      </div>
    </template>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="status" v-model="form.status"  placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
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
        name:"",
        product_inventory: false,
        fields:[],
        status:"",
      },
      allCustomFieldsType:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getVendorTypeData();
    this.getCustomFieldsData();
  },
  methods: {
    getCustomFieldsData(){
      axios.get('/api/get_custom_field_by_type?type=VendorType', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
            let fields = result.data.data.fields
    		    this.allCustomFieldsType = fields.toString().split(",");
        })
    },
  	getVendorTypeData(){
  		axios.get('/api/get_vendor_type_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  
          this.form.name = result.data.data.name
          this.form.product_inventory = result.data.data.product_inventory
          this.form.status = result.data.data.status
          let fields = result.data.data.fields
          this.form.fields = fields.toString().split(",");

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
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();      
          formData.append("name", this.form.name);
          formData.append("status",this.form.status);
          formData.append("product_inventory",this.form.product_inventory == false ? 0 : 1);
          formData.append("fields",this.form.fields);
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_vendor_type', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'vendor_types' })
            this.$vs.notify({
              time: 2500,
              title: 'Vendor Type updated Successfully',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: '',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    clearForm(){
      this.form.name = "";
      this.form.fields = "";
      this.form.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        