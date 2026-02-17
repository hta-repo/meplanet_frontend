<template>
  <vx-card title="Create Module">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/modules')">Back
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
        <vs-input autocomplete="off" class="w-6/12" v-model="form.name" />
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Unique Name</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12"  v-model="form.unique_name" />
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Permission</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">        
        <ul class="centerx" v-for="(item , index) in permission_list">
          <li>
            <vs-checkbox  v-model="form.permission" :vs-value="form.unique_name+'_'+item.id">{{item.label}}</vs-checkbox>
          </li>
        </ul>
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
        <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
      </div>
    </div>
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
        name:"",
        unique_name:"",
        is_active:"",
        is_deleted:"0",
        rec_created_by_id:store.state.AppActiveUser.id,
        permission:[]
      },
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      permission_list:config.permission_list
    }
  },
  methods: {
    onSubmit(){
      let formData = new FormData();
      formData.append("name", this.form.name);
      formData.append("slug", this.form.unique_name);
      formData.append("permissions",this.form.permission);

      axios.post('/api/create_module', formData ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        // this.clearForm()
        this.$router.push({ name: 'modules' })
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          //text: result.data.message,
          text: "Module succesfully created",
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Module not created',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    clearForm(){
      this.form.name = "";
      this.form.unique_name = "";
      this.permission = []
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        