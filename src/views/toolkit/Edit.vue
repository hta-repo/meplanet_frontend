<template>
  <vx-card title="Edit ToolKit">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/toolkits')">Back
      </vs-button>
    </div>

    <form class="mt-20">
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Bag No</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" readonly class="w-6/12" v-validate="'required'" name="bag_no"
            v-model="form.bag_no" />
          <span class="text-danger text-sm" v-show="errors.has('bag_no')">{{ errors.first('bag_no') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Toolkit Type Name</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" name="toolkit_type_id" v-model="form.toolkit_type_id" autocomplete
            placeholder="" width="50%" @change="toolkitTypeID($event)">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allToolkitType" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('toolkit_type_id')">{{
            errors.first('toolkit_type_id')
          }}</span>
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
          <!-- <span class="text-danger text-sm" v-if="tools.length === 0">{{ tool_required_error }}</span> -->
        </div>
      </div>

      <vs-popup class="holamundo" title="Select Tools" :active.sync="popupActivo">
        <vs-table search :data="allTools">
          <template slot="thead">
            <vs-th><input type="checkbox" v-model="checked_all" @click="checked_value()"></vs-th>
            <vs-th>Name</vs-th>
            <vs-th>Available QTY</vs-th>
            <vs-th>Assign QTY</vs-th>
            <vs-th>Adjustment</vs-th>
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
              <vs-td style="display: none;">
                <vs-input autocomplete="off" name="changes_quantity" v-model="tool.changes_quantity" />
              </vs-td>
              <vs-td v-if="tool.assign_qty > 0">
                <vs-input autocomplete="off" name="adjustment" v-model="tool.adjustment" @keyup="adjustmentQuantity(tool.id)"/>
              </vs-td>
              <vs-td v-else>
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
          <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
        </div>
      </div>
    </form>
  </vx-card>
</template>

<script>
import $ from 'jquery'
import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
  data() {
    return {
      form: {
        name: "",
        bag_no: "",
        toolkit_type_id: "",
        status: "",
      },
      tools: [],
      tool_id: "",
      quantity: "",
      allToolkitType: {},
      allTools: [],
      json_arr: [],
      quantity_error: '',
      tool_by_id: '',

      matched_products: [],
      popupActivo: false,
      checked_all: false,
      checked_val: false,
      checked: true,

      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ]
    }
  },
  mounted() {
    this.getToolkitData();
    this.getAllToolkitTypeData();
  },
  methods: {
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
    adjustmentQuantity(id){
        for (let index = 0; index < this.allTools.length; index++) {
          if(this.allTools[index]['id'] == id){
            if(this.allTools[index]['adjustment'] > this.allTools[index]['assign_qty']){
              $(".toolkit").attr("disabled", true).text('Value Greater Than Stock');
            }
            else{
              $(".toolkit").attr("disabled", false).text('Add Tools');
            }
          }
        }
    },
    getToolkitData() {
      axios.get('/api/get_toolkit_by_id?id=' + this.$route.params.id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.form.name = result.data.data.name
          this.form.bag_no = result.data.data.bag_no
          this.form.toolkit_type_id = result.data.data.toolkit_type_id
          this.form.status = result.data.data.status
          // this.tools = result.data.data.tools

          this.toolkitTypeID(result.data.data.toolkit_type_id)
          this.matched_products = result.data.data.tools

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
          let tool = result.data.data
          for (let index = 0; index < tool.length; index++) {

            tool[index]['assign_qty'] = '0';
            tool[index]['checked'] = this.checked_val;
            tool[index]['available_qty'] = tool[index].quantity;
            tool[index]['adjustment'] = '0';
            tool[index]['changes_quantity'] = '0';

            for (let i = 0; i < this.matched_products.length; i++) {
              if (tool[index].id == this.matched_products[i].tool_id) {
                tool[index]['checked'] = this.checked;
                tool[index]['assign_qty'] = this.matched_products[i]['quantity'];
                tool[index]['available_qty'] = tool[index].quantity;
                tool[index]['adjustment'] = '0';
                tool[index]['changes_quantity'] = this.matched_products[i]['quantity'];
              }
            }
          }
          this.allTools = tool
          this.AddQuantity()
          console.log(this.allTools, 'all Tools')

        })
    },

    AddQuantity() {
      // console.log(this.allTools)
      this.tools = []
      this.$data.json_arr = []

      let alltools = this.allTools
      if (alltools.length > 0) {
        for (let i = 0; i < alltools.length; i++) {
          parseFloat

          if (alltools[i].checked == true) {
            let tool_value = {
              tool_id: alltools[i].id,
              quantity: alltools[i].assign_qty == "null" || alltools[i].assign_qty === "" || alltools[i].assign_qty == null ? 0 : alltools[i].assign_qty,
              adjustment: alltools[i].adjustment == "null" || alltools[i].adjustment === "" || alltools[i].adjustment == null ? 0 : alltools[i].adjustment,
              changes_quantity: alltools[i].changes_quantity == "null" || alltools[i].changes_quantity === "" || alltools[i].changes_quantity == null ? 0 : alltools[i].changes_quantity
            }
            this.$data.json_arr.push(tool_value)
            this.tools = this.$data.json_arr
            console.log(this.tools)
          }
        }
      }
      this.popupActivo = false
    },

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

    getAllToolkitTypeData() {
      axios.get('/api/get_all_tool_type?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allToolkitType = result.data.data })
    },

    onSubmit() {
      this.$validator.validateAll().then(result => {
        // if (result) {
        let formData = new FormData();
        formData.append("name", this.form.name);
        formData.append("bag_no", this.form.bag_no);
        formData.append("toolkit_type_id", this.form.toolkit_type_id);
        formData.append("tools", JSON.stringify(this.tools));
        formData.append("status", this.form.status);
        formData.append("id", this.$route.params.id);

        axios.post('/api/update_toolkit', formData, {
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
              title: 'Toolkit updated Successfully',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })

          }, (err) => {
            let text = "Server Error"
            if (err.response.status == 403)
              text = err.response.data.data.message
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: text,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        // }
      })
    },
    // clearForm(){
    //   this.form.name = "";
    //   this.form.bag_no = "";
    //   this.form.toolkit_type_id = "";
    //   this.form.status = "";
    //   this.quantity = "";
    //   this.tool_id = "";
    //   this.tools =[]
    //   this.$data.json_arr=[]
    //   setTimeout(()=>{
    //     this.errors.clear()
    //   });
    // }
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
