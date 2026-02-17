<template>
  <vx-card title="Edit Team">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/teams')">Back
      </vs-button>
    </div>

    <div class="vx-row mb-6 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Name</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name" />

        <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Departments</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="department_id" autocomplete v-model="form.department_id" placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allDepartments" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('department_id')">{{ errors.first('department_id') }}</span>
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
        <!-- <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button> -->
      </div>
    </div>
  </vx-card>
</template>
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
// import config from './../../../config.js'

export default {
  data() {
    return {
      form:{
        name:"",
        department_id:"",
        is_active:""
      },
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      allDepartments:[]
    }
  },
  mounted(){
    this.getAllDepartments()
    this.getTeamData()
  },
  methods: {
    getTeamData(){
      axios.get('/api/get_team_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.form.name = result.data.data.name
        this.form.department_id = result.data.data.department_id
        this.form.is_active = result.data.data.is_active
      })
    },
    getAllDepartments(){
      axios.get('/api/get_all_departments' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allDepartments = result.data.data  })
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("id", this.$route.params.id);
          formData.append("name", this.form.name);
          formData.append("department_id", this.form.department_id);
          formData.append("is_active",this.form.is_active);

          axios.post('/api/edit_team', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //this.clearForm()
            this.$router.push({ name: 'teams' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Team succesfully created",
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
      this.form.department_id = "";
      this.form.is_active = ""
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        