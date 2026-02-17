<template>
  <vx-card title="Create Vehicle">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/vehicles')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Select Vehicle Type</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="vehicle_type_id"  v-model="form.vehicle_type_id"  autocomplete @change="changeCategory($event)"  placeholder="" width="50%">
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
        <vs-select  v-validate="'required'" name="status" v-model="form.status" placeholder="Select Status" width="50%">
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
      form:{
        vehicle_type_id:"",
        reg_no:"",
        engine_no:"",
        chessis_no:"",
        status:"1",
      },
      allVehicleTypes:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getAllVehicleTypeData();
  },
  methods: {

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
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("vehicle_type_id", this.form.vehicle_type_id);
          formData.append("reg_no", this.form.reg_no);
          formData.append("engine_no", this.form.engine_no);
          formData.append("chessis_no", this.form.chessis_no);
          formData.append("status",this.form.status);

          axios.post('/api/create_vehicle', formData ,{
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
              title: 'Success',
              //text: result.data.message,
              text: "Vehicle succesfully created",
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
        