<template>
  <vx-card title="Create Toolkit">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/toolkits')">Back
      </vs-button>
    </div>

    <form class="mt-20">
      <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
<span>Toolkit Name</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
<vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name" />
<span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
      </div>
    </div> -->
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Select Toolkit Type</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" name="toolkit_type_id" v-model="form.toolkit_type_id" autocomplete
            placeholder="" width="50%" @change="toolkitTypeID($event)">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allToolkitTypes" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('toolkit_type_id')">{{
            errors.first('toolkit_type_id')
          }}</span>
        </div>
      </div>
      <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
<span>Bag No</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
<vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="bag_no" v-model="form.bag_no" />
<span class="text-danger text-sm" v-show="errors.has('bag_no')">{{ errors.first('bag_no') }}</span>
      </div>
    </div> -->
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Status</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" name="status" v-model="form.status" placeholder="Select Status"
            width="50%">
            <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in options" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
        </div>
      </div>

      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Add Tools through Toolkit Type</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-button color="warning" class="mb-2" @click="popupActivo = true">Add Tools+</vs-button>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
          <span class="text-danger text-sm" v-if="tools.length === 0">{{ tool_required_error }}</span>
        </div>
      </div>

      <vs-popup class="holamundo" title="Select Tools" :active.sync="popupActivo">
        <vs-table search :data="allTools">
          <template slot="thead">
            <vs-th><input type="checkbox" v-model="checked_all" @click="checked_value()"></vs-th>
            <vs-th>Name</vs-th>
            <vs-th>Available QTY</vs-th>
            <vs-th>Assign QTY</vs-th>
          </template>
          <template>
            <vs-tr :key="index" v-for="(tool, index) in allTools">
              <vs-td>
                <input type="checkbox" v-model="tool.checked">
              </vs-td>
              <vs-td>
                {{ tool.name }}
              </vs-td>
              <vs-td>
                {{ tool.available_qty }}
              </vs-td>
              <vs-td>
                <vs-input autocomplete="off" name="purchase_price" v-model="tool.assign_qty"
                  @keyup="checkQuantity(tool.id)" />
                <span class="text-danger text-sm" v-if="tool_by_id == tool.id">{{ quantity_error }}</span>
              </vs-td>
            </vs-tr>
          </template>
        </vs-table>
        <div class="vx-row mb-2 mt-1">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button color="warning" class="toolkit" @click="AddQuantity()">Add Tools</vs-button>
          </div>
        </div>
      </vs-popup>
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
          <!-- <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button> -->
        </div>
      </div>
    </form>
  </vx-card>
</template>

<script type="text/javascript">
import $ from 'jquery'
import Vue from 'vue'
import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
  data() {
    return {
      form: {
        status: "1",
        toolkit_type_id: "",
      },
      popupActivo: false,
      checked_all: false,
      checked_val: false,
      tools: [{
        tool_id: "",
        quantity: "",
      }],
      tool_by_id: '',
      json_arr: [],
      allToolkitTypes: {},
      allTools: [],
      tool_required_error: '',
      quantity_error: '',
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ]
    }
  },
  mounted() {
    this.getAllToolkitTypeData();
  },
  methods: {
    getAllToolkitTypeData() {
      axios.get('/api/get_all_tool_type?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allToolkitTypes = result.data.data })
    },
    checked_value() {
      if (this.checked_all == false) {
        for (let index = 0; index < this.allTools.length; index++) {
          this.allTools[index]['checked'] = true;
        }
      }
      else {
        for (let index = 0; index < this.allTools.length; index++) {
          this.allTools[index]['checked'] = false;
        }
      }
    },
    // removeByAttr(arr, attr, value){
    //     var i = arr.length;
    //     while(i--){
    //       if( arr[i] 
    //           && arr[i].hasOwnProperty(attr) 
    //           && (arguments.length > 2 && arr[i][attr] === value ) ){ 

    //           arr.splice(i,1);

    //       }
    //     }
    //     return arr;
    // },
    checkQuantity(id) {
      axios.get('/api/get_tool_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.tool_by_id = result.data.data.id
          for (let index = 0; index < this.allTools.length; index++) {
            if (this.allTools[index].id == result.data.data.id) {
              if (result.data.data.quantity < this.allTools[index].assign_qty) {

                this.quantity_error = 'Quantity selected is more than the available stock'
                $(".toolkit").attr("disabled", true);

                if (this.allTools[index].assign_qty > 0) {
                  this.allTools[index]['checked'] = true;
                }
              }
              else {
                this.quantity_error = ''
                $(".toolkit").attr("disabled", false);
                if (this.allTools[index].assign_qty > 0) {
                  this.allTools[index]['checked'] = true;
                }
              }
            }

          }
        })
    },
    toolkitTypeID(id) {
      this.allTools = []
      axios.get('/api/get_all_tool_by_Type?tool_type_id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          // console.log(result.data.data)
          let tool = result.data.data
          for (let index = 0; index < tool.length; index++) {

            tool[index]['assign_qty'] = '0';
            tool[index]['checked'] = this.checked_val;
            tool[index]['available_qty'] = tool[index].quantity;
            Array.prototype.push.apply(this.allTools, tool)
          }
          var filtered_array_intersection = [...new Set(this.allTools)]
          this.allTools = filtered_array_intersection
          console.log(this.allTools)
        })
    },
    AddQuantity() {
      this.tools = []
      this.$data.json_arr = []

      let alltools = this.allTools
      if (alltools.length > 0) {
        for (let i = 0; i < alltools.length; i++) {

          if (alltools[i].checked == true) {
            let tool_value = {
              tool_id: alltools[i].id,
              quantity: alltools[i].assign_qty == "null" || alltools[i].assign_qty === "" || alltools[i].assign_qty == null ? 0 : alltools[i].assign_qty,
            }
            this.$data.json_arr.push(tool_value)
            this.tools = this.$data.json_arr
          }
        }
      }
      this.popupActivo = false
    },
    onSubmit() {

      this.$validator.validateAll().then(result => {
        if (this.tools.length === 0) {
          this.tool_required_error = 'The Tool field is required'
          return false
        }
        if (result) {
          let formData = new FormData();
          formData.append("toolkit_type_id", this.form.toolkit_type_id);
          formData.append("tools", this.allTools.length > 0 ? JSON.stringify(this.tools) : '');
          formData.append("status", this.form.status);

          axios.post('/api/create_toolkit', formData, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              // this.clearForm()
              this.$router.push({ name: 'toolkits' })
              this.$vs.notify({
                time: 2500,
                title: 'Success',
                //text: result.data.message,
                text: "Toolkit succesfully created",
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'success'
              })
            }, (err) => {
              this.$vs.notify({
                time: 2500,
                title: 'Error',
                // text: 'Server Error',
                text: 'Toolkit Not Created',
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'danger'
              })
            })
        }
      })
    },
    // clearForm(){
    //   // this.form.name = "";
    //   this.form.status = "";
    //   // this.form.bag_no = "";
    //   this.form.toolkit_type_id = "";
    //   this.quantity = "";
    //   this.tool_id = "";
    //   this.tools =[]
    //   this.$data.json_arr =[]
    //   setTimeout(()=>{
    //     this.errors.clear()
    //   });
    // },
  },
}
</script>
<style>
.vs-table--search {
  margin-left: 0;
  padding: 0 !important;
}

.con-vs-popup .vs-popup .vs-con-input-label {
  width: 70px !important;
}

/* .con-vs-popup .vs-popup{
  width: 800px !important;
} */
</style>
