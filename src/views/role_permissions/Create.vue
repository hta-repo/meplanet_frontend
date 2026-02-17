<template>
  <vx-card title="Role & Permission Create">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/role-permissions')">Back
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
        <span>Department</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <!-- <v-select v-model="selected" :options="options" :dir="$vs.rtl ? 'rtl' : 'ltr'" /><br> -->
        <vs-select v-model="form.department_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allDepartments" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Designation</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select autocomplete v-model="form.designation_id" placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="designation.id" :text="designation.name" v-for="(designation,index) in allDesignations"/>
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <h4>Module Name</h4>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <!-- <table width="100%">
          <tr>
            <th>View</th>
            <th>Create</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </table> -->
      </div>
    </div>
    <div class="vx-row mb-6" v-for="(module,m_index) in allModules" :key="m_index">
      <div class="vx-col sm:w-1/1 w-full">
        <b>{{ module.name }}</b>
      </div>
      <div v-if="module.id != 27" class="vx-col sm:w-1/1 w-full">
        <!-- <table class="responsive" width="100%">
          <tr>
            <td v-for="(item , index) in module.permissions"> -->
              <ul class="demo-alignment">
                <!-- <vs-checkbox  v-model="form.module_ids" :vs-value="module.id"><b>Select All</b></vs-checkbox> -->
                <li v-for="(item , index) in module.permissions" :key="index">
                  <vs-checkbox  v-model="form.permission_ids" :vs-value="item.id">{{item.name}}</vs-checkbox>
                </li>
              </ul>
            <!-- </td>
          </tr>
        </table> -->
      </div>
      <div v-if="module.id == 27" class="vx-col sm:w-1/1 ">
        <!-- <table class="responsive" width="100%">
          <tr>
            <td>
              <vs-checkbox  v-model="form.permission_ids" vs-value="310">order_enable</vs-checkbox>
            </td>
            <td>
              <vs-checkbox  v-model="form.permission_ids" vs-value="312">order_edit</vs-checkbox>
            </td>
            <td>
              <vs-select  v-model="order_premission" placeholder="Select View Permission">
                <vs-select-item             text="None"  />
                <vs-select-item value="311" text="Everyone" />
                <vs-select-item value="329" text="Team Only" />
                <vs-select-item value="330" text="Self Only" />
              </vs-select>
            </td>
          </tr>
        </table> -->
        <ul class="demo-alignment">
          <li><vs-checkbox  v-model="form.permission_ids" vs-value="310">order_enable</vs-checkbox></li>
          <li><vs-checkbox  v-model="form.permission_ids" vs-value="312">order_edit</vs-checkbox></li>
          <li>
            <vs-select  v-model="order_premission" placeholder="Select View Permission">
              <vs-select-item             text="None"  />
              <vs-select-item value="311" text="Everyone" />
              <vs-select-item value="329" text="Team Only" />
              <vs-select-item value="330" text="Self Only" />
            </vs-select>
          </li>
          <li><vs-checkbox  v-model="form.permission_ids" vs-value="352">order_change_status</vs-checkbox></li>
          <li><vs-checkbox  v-model="form.permission_ids" vs-value="353">order_add_services</vs-checkbox></li>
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

export default {
  data() {
    return {
      form:{
        name:"",
        department_id:"",
        designation_id: "",
        permission_ids:[]
      },
      order_premission:"",
      module_list:[
        {id:"1" , name: "Area"},
        {id:"1" , name: "Services"},
        {id:"2" , name: "Category"},
        {id:"3" , name: "Sub Category"},
        {id:"4" , name: "Booking Managment"},
        {id:"4" , name: "User Managment"},
        {id:"5" , name: "Modules Managment"},
        {id:"6" , name: "Role & Permissions Managment"}
      ],
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      allDepartments:[],
      allModules:[],
      allDesignations: [],
    }
  },
  mounted(){
    this.getAllDepartments();
    this.getAllModules();
    this.getAllDesignationsData();
  },
  methods: {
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
    getAllModules(){
      axios.get('/api/get_all_modules' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allModules = result.data.data  })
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
    onSubmit(){
      let formData = new FormData();
      formData.append("roles", this.form.name);
      formData.append("department_id", this.form.department_id);
      formData.append("designation_id", this.form.designation_id);
      if(this.order_premission != "")
        this.form.permission_ids += ","+this.order_premission
      formData.append("permission_ids",this.form.permission_ids);

      axios.post('/api/create_role', formData ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        // this.clearForm()
        this.$router.push({ name: 'role-permissions' })
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          //text: result.data.message,
          text: "Role succesfully created",
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Role Not created',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    clearForm(){
      this.form.name = "";
      this.form.department_id = "";
      this.form.permission_ids = [];
      this.form.order_premission = "";setTimeout(()=>{
        this.errors.clear()
      });

    }
  },
}
</script>
        