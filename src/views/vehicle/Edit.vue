<template>
  <vx-card title="Edit Vehicle">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/vehicles')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Vehicle Type</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="vehicle_type_id"  v-model="form.vehicle_type_id" 
        autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allVehicleTypes" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('vehicle_type_id')">{{ errors.first('vehicle_type_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Registration No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="reg_no" v-model="form.reg_no" />
        <span class="text-danger text-sm" v-show="errors.has('reg_no')">{{ errors.first('reg_no') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Engine No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="engine_no" v-model="form.engine_no" />
        <span class="text-danger text-sm" v-show="errors.has('engine_no')">{{ errors.first('engine_no') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Chessis No</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="chessis_no" v-model="form.chessis_no" />
        <span class="text-danger text-sm" v-show="errors.has('chessis_no')">{{ errors.first('chessis_no') }}</span>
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
    <div class="vx-row mb-6" v-if="form.status == 0">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Reason</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" autocomplete name="veh_status" v-model="veh_status"  placeholder="Please Select One" width="50%">
          <vs-select-item :key="index" :value="item.type" :text="item.label" v-for="(item,index) in inactive_status" />
        </vs-select>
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
        vehicle_type_id:"",
        reg_no:"",
        engine_no:"",
        chessis_no:"",
        status:"",
        inactive:"",
      },
      veh_status: '',
      vehicle_status: [],
      json_arr: [],
      allVehicleTypes:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
        {id: "2", label: 'Maintenance'},
      ],
      inactive_status:[
        {type: "Corrective Maintenance", label: 'Corrective Maintenance'},
        {type: "Periodic Maintenance", label: 'Periodic Maintenance'},
        {type: "Preventive Maintenance", label: 'Preventive Maintenance'},
        {type: "Sold", label: 'Sold'},
        {type: "Stolen", label: 'Stolen'},
      ],
    }
  },
  mounted() {
    this.getVehicleData();
    this.getAllVehicleTypeData();
  },
  methods: {
  	getVehicleData(){
  		axios.get('/api/get_vehicle_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  
    		this.form.vehicle_type_id = result.data.data.vehicle_type_id
    		this.form.reg_no = result.data.data.reg_no
    		this.form.engine_no = result.data.data.engine_no
    		this.form.chessis_no = result.data.data.chessis_no
    		this.form.status = result.data.data.status
        this.veh_status = result.data.data.vehicle_status.status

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

    onSubmit(){
      this.$data.json_arr = []
      this.vehicle_status = []
      if((this.form.status == 0) && (this.veh_status != '')){
        let veh_status = { 
          status : this.veh_status,
        };
        this.$data.json_arr.push(veh_status)
        this.vehicle_status = this.$data.json_arr
      }else{
        this.vehicle_status = []
      }
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();   

          formData.append("vehicle_type_id", this.form.vehicle_type_id);
          formData.append("reg_no",this.form.reg_no);
          formData.append("engine_no",this.form.engine_no);
          formData.append("chessis_no",this.form.chessis_no);
          formData.append("status",this.form.status);
          formData.append("veh_status",JSON.stringify(this.vehicle_status));
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_vehicle', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'vehicles' })
            this.$vs.notify({
              time: 2500,
              title: 'Vehicle updated Successfully',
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
      this.form.vehicle_type_id = "";
      this.form.reg_no = "";
      this.form.engine_no = "";
      this.form.chessis_no = "";
      this.form.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        