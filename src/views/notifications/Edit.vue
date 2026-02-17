<template>
  <vx-card title="Edit Notification">

    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/notifications')">Back
      </vs-button>
    </div>
    <div class="vx-row mb-6 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Notification Title</span>
        <span class="pl-1">
                    <vs-icon color="red">*</vs-icon>
                </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="title" v-model="form.title" />
        <span class="text-danger text-sm" v-show="errors.has('title')">{{ errors.first('title') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Notification Body</span>
        <span class="pl-1">
                    <vs-icon color="red">*</vs-icon>
                </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="body" v-model="form.body" />
        <span class="text-danger text-sm" v-show="errors.has('body')">{{ errors.first('body') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Broadcast Type</span>
        <span class="pl-1">
                    <vs-icon color="red">*</vs-icon>
                </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" autocomplete name="type" v-model="form.type" placeholder="Please Select One" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in broadcastTypes" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('type')">{{ errors.first('type') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>User Role</span>
        <span class="pl-1">
                    <vs-icon color="red">*</vs-icon>
                </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select multiple @change="changeUserRole($event)" autocomplete v-validate="'required'" name="user_roles" v-model="form.user_roles" placeholder="Please Select One" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.roles" v-for="(item,index) in allUserrRoles" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('user_roles')">{{ errors.first('user_roles') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6" v-if="noti_detail_to_user_roles.length > 0">
      <div class="vx-col sm:w-1/3 w-full">
        <h4>User Selection</h4>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <div class="vx-row mb-6" v-for="(item,i_index) in noti_detail_to_user_roles" :key="i_index">
          <div class="vx-col sm:w-1/3 w-full">
            <span><strong>{{item.role_name}}</strong></span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select  v-validate="'required'" name="user_selection" v-model="item.user_selection" placeholder="Select User Selection" width="50%">
              <vs-select-item  value="all" text="All" />
              <vs-select-item  value="relevant" text="Relevant User" />
            </vs-select>
          </div>
        </div>
      </div>
    </div>
    
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <h4>Module Action</h4>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <div class="vx-row mb-6" v-for="(module,m_index) in allModuleActions" :key="m_index">
          <div class="vx-col sm:w-1/12 w-full">
            <span ><b>{{ module.module_name }}</b></span>
          </div>
          <div class="vx-col sm:w-12/12 w-full">
            <ul class="demo-alignment">
              <li v-for="(item , index) in module.actions" :key="index">
                <vs-checkbox  v-model="form.module_actions" :vs-value="item.action_id">{{item.action_name}}</vs-checkbox>
              </li>
            </ul>
          </div>
        </div>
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
        <vs-button :disabled="disable" class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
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
        title:"",
        body:"",
        type:"",
        user_roles:[],
        module_actions:[],
        is_active:"",
      },
      disable:false,
      noti_detail_to_user_roles : [],
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      broadcastTypes:[
        {id: "sms", label: 'SMS'},
        {id: "socket", label: 'In-App'},
        {id: "both", label: 'Both'},
      ],
      allUserrRoles:[],
      allModuleActions:[],
    }
  },
  mounted(){
    this.getAllRoles()
    this.getNotificationDetailById()    
    this.getAllModuleActions()
  },
  methods: {
    async getNotificationDetailById(){
      await axios.get('/api/get_notification_detail_by_id/'+this.$route.params.id  ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {        
        let notification_detail = result.data.data

        this.form.title = notification_detail.title
        this.form.body = notification_detail.body
        this.form.type = notification_detail.broadcast_type
        this.form.is_active = notification_detail.is_active

        if(notification_detail.noti_detail_user_roles.length > 0){
          notification_detail.noti_detail_user_roles.forEach((value, i)=> {                
              this.noti_detail_to_user_roles.push( {
                "role_id" : value.role_id,
                "role_name" : value.user_role.roles,
                "user_selection" : value.user_selection          
              })
              this.form.user_roles[i] = value.role_id
          })
        }
        if(notification_detail.noti_detail_module_actions.length > 0){
          notification_detail.noti_detail_module_actions.forEach((value, j)=> {
            console.log(value.module_action_id)
            this.form.module_actions[j] = value.module_action_id
          })
        }
      })
    },
    async getAllRoles(){
      await axios.get('/api/get_all_role' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.allUserrRoles = result.data.data
      })
    },
    async getAllModuleActions(){
      await axios.get('/api/get_all_module_actions?is_active=1' ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        let allModuleActions = result.data.data
        allModuleActions.forEach((value,i)=>{

          let index = this.allModuleActions.findIndex(x => x.module_id==value.module_id);

          index === -1 ? this.allModuleActions.push({
            "module_id" : value.module_id,
            "module_name" : value.module.name,
            "actions" : [
              {
                "action_id" : value.id,
                "action_name" : value.name,
              }
            ]
          }) : this.allModuleActions[index].actions.push({
            "action_id" : value.id,
            "action_name" : value.name,
          })
        })

        //console.log(this.allModuleActions)
      })
    },
    changeUserRole(event){
      //console.log(event)
      //this.noti_detail_to_user_roles = [] 
      this.allUserrRoles.forEach((value, i)=> {
        if(event.some(function(item){ return item == value.id})){
          let index = this.noti_detail_to_user_roles.findIndex(x => x.role_id==value.id);       
          index === -1 ? this.noti_detail_to_user_roles.push( {
            "role_id" : value.id,
            "role_name" : value.roles,
            "user_selection" : ""            
          }): console.log("already")
        }
        else{
          let splice_index = this.noti_detail_to_user_roles.findIndex(x => x.role_id==value.id);
          //console.log("else Part : "+value.id , "INDEXOF : "+splice_index)
          splice_index === -1 ? console.log("Not Exist") : this.noti_detail_to_user_roles.splice(splice_index,1);
        }
      })
      //console.log(this.noti_detail_to_user_roles)
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          this.disable = true;
          let formData = new FormData();
          formData.append("title", this.form.title);
          formData.append("body", this.form.body);
          formData.append("broadcast_type", this.form.type);
          formData.append("is_active",this.form.is_active);

          this.noti_detail_to_user_roles.forEach((value,i)=>{
            formData.append("noti_detail_to_user_roles["+i+"][role_id]",value.role_id);
            formData.append("noti_detail_to_user_roles["+i+"][user_selection]",value.user_selection);
          })

          this.form.module_actions.forEach((value,i)=>{
            formData.append("noti_detail_to_module_actions["+i+"][module_action_id]",value);
          })

          axios.post('/api/update_notification_detail/'+this.$route.params.id, formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //this.clearForm()
            this.disable = false;
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Notification succesfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            this.disable = false;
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
    }
  },
}
</script>
        