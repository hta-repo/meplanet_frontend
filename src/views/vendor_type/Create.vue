<template>
  <vx-card title="Create Vendor Type">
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
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="name" />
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
                    <vs-checkbox v-model="product_inventory" :vs-value="product_inventory">Product Inventry</vs-checkbox>
                </li>
            </ul>
        </div>
    </div>
    <template v-for="value in VendorTypes">
      <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
              <!-- <span>{{ value }}</span> -->
          </div>
          <div class="vx-col sm:w-2/3 w-full">
              <ul class="centerx">
                  <li>
                      <vs-checkbox v-model="fields" :vs-value="value">{{ value }}</vs-checkbox>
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
        <vs-select  v-validate="'required'" name="status" v-model="status" placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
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
        name:"",
        product_inventory: true,
        fields:['Intended Area','Category of Products','Market Name','Vendor Address','Address google coordinates','Concernd Person','Vendor Contact','Contract No','Contract Date','Advance Deposit','Advance Deposit Date','Balance Amount','Bank Details'],
        status: "1",
        VendorTypes:[],
        options:[
          {id: "1", label: 'Active'},
          {id: "0", label: 'In-Active'},
        ]
    }
  },
  mounted (){
    this.VendorTypeFields();
  },
  methods: {
    VendorTypeFields(){
        axios.get('/api/get_custom_field_by_type?type=VendorType', {
          headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization' : "Bearer "+store.state.authToken
          }
        })
        .then((result) => { 
            let vendor_type = result.data.data.fields;
            this.VendorTypes = vendor_type.toString().split(",");
          })
    },

    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("name", this.name);
          formData.append("product_inventory", this.product_inventory == false ? 0 : 1);
          formData.append("fields", this.fields);
          formData.append("status",this.status);

          axios.post('/api/create_vendor_type', formData ,{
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
              title: 'Success',
              //text: result.data.message,
              text: "Vendor Type succesfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              // text: 'Server Error',
              text: 'Vendor Type Already Exist',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    clearForm(){
      this.name = "";
      this.product_inventory = "";
      this.fields = "";
      this.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        