<template>
  <vx-card title="Department Edit">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/departments')">Back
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
    <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Status</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-model="form.is_active" placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
        </vs-select>
      </div>
    </div> -->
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
        is_active:""
      },
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted(){
    this.getDepartmentById();
  },
  methods: {
    getDepartmentById(){
      axios.get('/api/get_department_by_id?id='+this.$route.params.id  ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {        
        this.form.name = result.data.data.name
      }, (err) => {
      })
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("name", this.form.name);
          formData.append("id", this.$route.params.id);

          axios.post('/api/update_department', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //this.clearForm()
            this.$router.push({ name: 'departments' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Department succesfully updated",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Department not updated',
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
      this.form.charges = "";
      this.form.is_active = "";
    }
  },
}
</script>
        