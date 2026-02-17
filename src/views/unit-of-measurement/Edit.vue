<template>
  <vx-card title="Edit Unit of Measurement">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/unit-of-measurement')">Back
      </vs-button>
    </div>
    <div class="vx-row mb-6 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Unit Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="unit" v-model="form.unit" />
        <span class="text-danger text-sm" v-show="errors.has('unit')">{{ errors.first('unit') }}</span>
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
        <vs-select  v-validate="'required'" name="is_active" v-model="form.is_active" placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('is_active')">{{ errors.first('is_active') }}</span>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
      </div>
    </div>
  </vx-card>
</template>
        
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
  data() {
    return {
      form:{
        unit:"",
        is_active:"",
        is_deleted:"0",
        rec_created_by_id:store.state.AppActiveUser.id, 
        rec_updated_by_id:store.state.AppActiveUser.id, 
      },
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getUnitOfMeasurementData();
  },
  methods: {
  	getUnitOfMeasurementData(){
  		axios.get('/api/get_uom_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
    		this.form.unit = result.data.data.unit
    		this.form.is_active = result.data.data.is_active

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
          formData.append("id", this.$route.params.id);
          formData.append("unit", this.form.unit);
          formData.append("is_active",this.form.is_active);
          formData.append("is_deleted",this.form.is_deleted);
          formData.append("rec_created_by_id",this.form.rec_created_by_id);
          formData.append("rec_updated_by_id",this.form.rec_updated_by_id);

          axios.post('/api/update_uom', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //console.log(result.data)
            this.$router.push({ name: 'unit-of-measurement' })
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
              text: 'Edit Successfully',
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
        