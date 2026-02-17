<template>
  <vx-card title="Create Technician Profile">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/technician_profile')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Technician Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="user_id" v-model="form.user_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="users.id" :text="users.full_name+'   |   '+users.phone" v-for="(users,index) in allUsers"/>
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('user_id')">{{ errors.first('user_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Designation</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="designation_id" v-model="form.designation_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="designation.id" :text="designation.name" v-for="(designation,index) in allDesignations"/>
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('designation_id')">{{ errors.first('designation_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Select Category</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="category" v-model="form.category_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="(item,index) in allCategories" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('category')">{{ errors.first('category') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Personal Phone No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" @keypress="validate($event)" v-validate="'required|length:11'" maxlength="11" name="p_phone" v-model="form.p_phone" />
        <span class="text-danger text-sm" v-show="errors.has('p_phone')">{{ errors.first('p_phone') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Official Phone No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" @keypress="validate($event)" v-validate="'required|length:11'" maxlength="11" name="o_phone" v-model="form.o_phone" />
        <span class="text-danger text-sm" v-show="errors.has('o_phone')">{{ errors.first('o_phone') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>CNIC</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required|length:13'" maxlength="13" name="cnc" v-model="form.cnc" />
        <span class="text-danger text-sm" v-show="errors.has('cnc')">{{ errors.first('cnc') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Commission</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" name="commission" v-model="form.commission" />
      </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Temporary Tools</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select multiple name="temporary_tools" v-model="form.temporary_tools" autocomplete placeholder="Please Select One" width="50%" >
            <vs-select-item :key="index" :value="tools.id" :text="tools.name"
                        v-for="(tools,index) in allTools" />
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('temporary_tools')">{{ errors.first('temporary_tools') }}</span>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Assign Zones</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select multiple  name="zone_id" v-model="form.zone_id" autocomplete placeholder="Please Select One" width="50%" >
            <vs-select-item :key="index" :value="zones.id" :text="zones.zone_name"
                        v-for="(zones,index) in allZones" />
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('zone_id')">{{ errors.first('zone_id') }}</span>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Assign Vehicle</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select  name="vehicle_id" v-model="form.vehicle_id" autocomplete placeholder="Please Select One" width="50%" >
            <vs-select-item :key="index" :value="vehicle.id" :text="vehicle.reg_no"
                        v-for="(vehicle,index) in allVehicles" />
            <!-- <vs-select-item :disabled="Object.keys(allVehicles).length === 0" text="No Vehicle Found"  v-if="(Object.keys(allVehicles).length === 0)"/> -->
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('vehicle_id')">{{ errors.first('vehicle_id') }}</span>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Assign Toolkit</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select  name="toolkit_id" v-model="form.toolkit_id" autocomplete placeholder="Please Select One" width="50%">
            <vs-select-item :key="index" :value="toolkit.id" :text="toolkit.bag_no" v-for="(toolkit,index) in allToolkits" />
            <!-- <vs-select-item :disabled="Object.keys(allToolkits).length === 0" text="No Toolkit Found"  v-if="(Object.keys(allToolkits).length === 0)"/> -->
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('toolkit_id')">{{ errors.first('toolkit_id') }}</span>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Assign Assets</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select multiple  name="asset_id" v-model="form.asset_id" autocomplete placeholder="Please Select One" width="50%">
            <vs-select-item :key="index" :value="assets.id" :text="assets.asset_code" 
                v-for="(assets,index) in allAssets" />
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('asset_id')">{{ errors.first('asset_id') }}</span>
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
import config from './../../../config.js'

export default {
  data() {
    return {
      form:{
        user_id:"",
        designation_id:"",
        p_phone:"",
        o_phone:"",
        cnc:"",
        commission: 0,
        category_id:"",
        department_id: 0,
        temporary_tools:[],
        zone_id:[],
        vehicle_id:"",
        asset_id:[],
        toolkit_id:"",
      },
      // allVehicleTypes:{},
      allVehicles:{},
      allToolkits:{},
      allAssets:{},
      allDesignations:{},
      allUsers:{},
      allZones:{},
      allCategories:{},
      allTools:{},
    }
  },
  mounted() {
    this.getAllVehicleData();
    this.getAllToolkitData();
    this.getAllAssetData();
    this.getAllZones();
    this.getAllDesignationsData();
    this.getAllUsersData();
    this.getAllCategoriesData();
    this.getAllTools();
  },
  methods: {
    validate(evt) {
      var theEvent = evt || window.event;
      // Handle paste
      if (theEvent.type === 'paste') {
          key = event.clipboardData.getData('text/plain');
      } else {
      // Handle key press
          var key = theEvent.keyCode || theEvent.which;
          key = String.fromCharCode(key);
      }
      var regex = /[0-9]|\./;
      if( !regex.test(key) ) {
        theEvent.returnValue = false;
        if(theEvent.preventDefault) theEvent.preventDefault();
      }
    },
    getAllUsersData(){
      axios.get('/api/get_all_unassigned_tech?role_id=53', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allUsers = result.data.data  })
    },
    getAllVehicleData(){
      axios.get('/api/get_all_vehicle_for_assign', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
                this.allVehicles = result.data.data
        })
    },
    getAllToolkitData(){
      axios.get('/api/get_all_toolkit_for_assign', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allToolkits = result.data.data })
    },
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCategories = result.data.data })
    },
    getAllAssetData(){
      axios.get('/api/get_all_asset?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
        this.allAssets = result.data.data       
      })
    },
    getAllDesignationsData(){
      axios.get('/api/get_all_designation?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allDesignations = result.data.data })
    },
    getAllZones(){
      axios.get('/api/get_all_zone?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allZones = result.data.data  })
    },
    getAllTools(){
      axios.get('/api/get_all_tool?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allTools = result.data.data  })
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("user_id", this.form.user_id);
          formData.append("designation_id", this.form.designation_id);
          formData.append("category_id", this.form.category_id);
          formData.append("department_id", this.form.department_id);
          formData.append("p_phone", this.form.p_phone);
          formData.append("o_phone", this.form.o_phone);
          formData.append("cnc", this.form.cnc);
          formData.append("commission", this.form.commission =="null" ||  this.form.commission ==="" || this.form.commission == null ? 0 :this.form.commission );
          formData.append("temporary_tools", this.form.temporary_tools);
          formData.append("zone_id", JSON.stringify(this.form.zone_id));
          formData.append("vehicle_id", this.form.vehicle_id);
          formData.append("asset_id", JSON.stringify(this.form.asset_id));
          formData.append("toolkit_id", this.form.toolkit_id);

          axios.post('/api/create_user_profile', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'technician_profile' })
            this.$vs.notify({
              time: 3000,
              title: 'Success',
              text: "User Profile succesfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })

          }, (err) => {
            let text = "Server Error"
            if(err.response.status == 403)
               text =  err.response.data.data.message
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: text,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    clearForm(){
      this.form.user_id = "";
      this.form.designation_id = "";
      this.form.p_phone = "";
      this.form.o_phone = "";
      this.form.cnc = "";
      this.form.commission = "";
      this.form.temporary_tools = "";
      this.form.vehicle_id = "";
      this.form.asset_id = "";
      this.form.toolkit_id = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        