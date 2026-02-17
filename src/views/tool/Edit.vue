<template>
  <vx-card title="Edit Tool">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/tools')">Back
      </vs-button>
    </div>

  <form class="mt-20">
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Tool Name</span>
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
        <span>Tool Quantity</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="quantity" v-model="form.quantity" />
        <span class="text-danger text-sm" v-show="errors.has('quantity')">{{ errors.first('quantity') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Tool Type Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select multiple v-validate="'required'" name="tool_type_id"  autocomplete v-model="form.tool_type_id" placeholder="Please Select One" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allToolType" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('tool_type_id')">{{ errors.first('tool_type_id') }}</span>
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
        name:"",
        quantity:"",
        tool_type_id:[],
        status:"",
      },
    allToolType:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getToolData();
    this.getAllToolTypeData();
  },
  methods: {
  	getToolData(){
  		axios.get('/api/get_tool_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {       
    		this.form.name = result.data.data.name
        this.form.quantity = result.data.data.quantity
        let list = result.data.data.tool_type_id.split(',').map(element => {return Number(element)})                    
        this.form.tool_type_id = list
    		this.form.status = result.data.data.status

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
          text: 'Tool Not Updated',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
  	},

    getAllToolTypeData(){
      axios.get('/api/get_all_tool_type?status=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allToolType = result.data.data })
    },

    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();      
          formData.append("name", this.form.name);
          formData.append("quantity", this.form.quantity);
          formData.append("tool_type_id",this.form.tool_type_id);
          formData.append("status",this.form.status);
          formData.append("id",this.$route.params.id);

          axios.post('/api/update_tool', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'tools' })
            this.$vs.notify({
              time: 2500,
              title: 'Tool updated Successfully',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Tool Not updated Successfully',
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
      this.form.quantity = "";
      this.form.tool_type_id = "";
      this.form.status = "";
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        