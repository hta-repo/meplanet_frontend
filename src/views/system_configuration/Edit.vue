<template>
  <vx-card title="Edit System Configuration">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/system-configuration')">Back
      </vs-button>
    </div>

    <div class="vx-row mb-6 mt-20">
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
        <span>Configuration Type</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="unique_name" v-model="form.unique_name" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.unique_name" :text="item.label" v-for="(item,index) in system_configurations" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('unique_name')">{{ errors.first('unique_name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Value</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12"  v-validate="'required'" name="value" v-model="form.value" />
        <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
      </div>
    </div>
    <div v-if="form.unique_name == 'discount'" class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Is value in percentage</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="is_percentage" autocomplete v-model="form.is_percentage" placeholder="Is value in percentage" width="50%">
          <vs-select-item :key="index" :value="value.percent_id" :text="value.label" v-for="(value,index) in percentage" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('is_percentage')">{{ errors.first('is_percentage') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="is_active" v-model="form.is_active" placeholder="Select Status" width="50%">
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
        unique_name:"",
        value:"0",
        is_active:"",
        rec_created_by_id:"",
        is_percentage:"",
        percent: 0,
      },
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      percentage:[
        {percent_id: "1", label: 'Yes'},
        {percent_id: "0", label: 'No'},
      ],
      system_configurations:[
        {unique_name:'tax' , label:'Tax'},
        {unique_name:'booking_block' , label:'Booking Size/Duration'},
        {unique_name:'discount' , label:'Discount'},
        {unique_name:'system_configuration' , label:'System Configuration'}
      ]
    }
  },
  mounted() {
    this.getSystemConfigurationById();
  },
  methods: {
    getSystemConfigurationById(){
      axios.get('/api/get_system_configuration_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        
        this.form.name = result.data.data.name
        this.form.unique_name = result.data.data.unique_name
        this.form.value = result.data.data.value
        this.form.is_active = result.data.data.is_active
        this.form.is_percentage = result.data.data.is_percentage
        this.form.rec_created_by_id = result.data.data.rec_created_by_id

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
          formData.append("name", this.form.name);
          formData.append("unique_name", this.form.unique_name);
          formData.append("value",this.form.value);
          formData.append("is_active",this.form.is_active);
          formData.append("rec_created_by_id",this.form.rec_created_by_id);

          if(this.form.unique_name == 'discount'){
            formData.append("is_percentage",this.form.is_percentage);
          }
          else{
            formData.append("is_percentage",this.form.percent);
          }

          axios.post('/api/update_system_configurations', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'system-configuration' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "System Configuration succesfully Updated",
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
      this.form.name = "";
      this.form.unique_name = "";
      this.form.value = "";
      this.form.is_active = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        