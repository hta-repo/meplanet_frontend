<template>
    <vx-card title="All Vendors">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.vendor_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/vendor/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="vendors">

          <template  slot="header" class="header-custom-style">    
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                <vs-select  v-model="status">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                </vs-select>
                </li>
                <li> <vs-button class="ml-2" color="warning" @click="getAllVendorData">Search</vs-button></li>
            </ul>
          </template>
          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Commission Type</vs-th>
              <vs-th>Fixed Commission Type</vs-th>
              <vs-th>Commission Value</vs-th>
              <vs-th>Balance Amount</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Advance</vs-th>
              <vs-th>Action</vs-th>
          </template>
          <template slot-scope="">
              <vs-tr :key="indextr" v-for="(tr, indextr) in vendors">
                  <vs-td >
                      {{vendors[indextr].sr}}
                  </vs-td>
                  <vs-td :data="vendors[indextr].name">
                      {{vendors[indextr].name}}
                  </vs-td>
                  <vs-td :data="vendors[indextr].comm_type">
                      {{vendors[indextr].comm_type}}
                  </vs-td>
                  <vs-td :data="vendors[indextr].fixed_comm_type">
                      {{vendors[indextr].fixed_comm_type}}
                  </vs-td>
                  <vs-td :data="vendors[indextr].comm_value">
                      {{vendors[indextr].comm_value}}
                  </vs-td>
                  <vs-td v-if="(JSON.parse(vendors[indextr].fields)).Balance_Amount">
                      {{ (JSON.parse(vendors[indextr].fields)).Balance_Amount }}
                  </vs-td>
                  <vs-td v-else>0</vs-td>
                  <vs-td :data="vendors[indextr].status">
                      <vs-chip v-if="vendors[indextr].status == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>
                  <template v-if="vendors[indextr].in_house == 0">
                    <vs-td>
                      <vs-button size="small" class="p-2" color="warning" @click="modalOpen(vendors[indextr].id)">Add Advance</vs-button>
                    </vs-td>
                  </template>
                  <template v-else>
                    <vs-td></vs-td>
                  </template>
                  <vs-td>
                    <router-link  v-show="$store.state.AppUserRole.vendor_edit || $store.state.AppActiveUser.role_id == 1" :to="'/vendor/edit/' + vendors[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.vendor_view || $store.state.AppActiveUser.role_id == 1" @click="open(vendors[indextr].id)" icon="EyeIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" />
                    <feather-icon v-show="$store.state.AppUserRole.vendor_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(vendors[indextr].id)"/>
                  </vs-td>
              </vs-tr>
          </template>
      </vs-table>
      <vs-popup class="holamundo"  title="Advance Deposit" :active.sync="popupActivo">
        <vx-input-group class="mb-base">
          <vs-input autocomplete="off" placeholder="Advance Deposit" name="advance_deposit" v-model="advance_deposit"/>
          <template slot="append">
            <div class="append-text btn-addon">
              <vs-button color="primary" @click="updateVendor()">Submit</vs-button>
            </div>
          </template>
        </vx-input-group>
      </vs-popup>
    <template id="modal-template">
      <div class="modal-mask" v-show="show" transition="modal">
          <div class="modal-container">
              
              <div class="modal-header">
                <slot name="header">
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-2/3 w-full">
                        <div class="w-10/12">
                          <h1>View Vendor</h1>
                        </div>
                      </div>
                      <div class="vx-col sm:w-1/3 w-full">
                          <vs-button color="success" style="float:right;" @click="close()">X</vs-button>
                      </div>
                  </div>
                </slot>
              </div>
                <component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown p-0 mb-10" :settings="settings" :key="$vs.rtl">
              <div class="modal-body">
                <slot name="body">
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                          <span>Vendor Name</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                          <vs-input class="w-10/12" v-model="form.name" :readonly="form.name"/>
                      </div>
                  </div>
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                          <span>Commission Type</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                          <vs-input class="w-10/12" v-model="form.comm_type" :readonly="form.comm_type"/>
                      </div>
                  </div>
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                          <span>Fixed Commission Type</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                          <vs-input class="w-10/12" v-model="form.fixed_comm_type" :readonly="form.fixed_comm_type"/>
                      </div>
                  </div>
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                          <span>Commission Value</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                          <vs-input class="w-10/12" v-model="form.comm_value" :readonly="form.comm_value"/>
                      </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                        <span>Special Commission</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <ul class="centerx">
                        <li>
                            <vs-checkbox v-model="form.special_comm" :vs-value="form.special_comm" disabled="disabled">Special Commission</vs-checkbox>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                          <span>Products</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                        <table style="border: 1px solid lightgray;width: 83.5%;border-radius: 6px;">
                            <thead>
                              <tr>
                                <th>Product</th>
                                <th>Commission</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr v-for="pro,pro_index in view_products" :key="pro_index">
                                <td style="padding: 4px;">{{pro.product ? pro.product.name: ''}}</td>
                                <td style="padding: 4px;">{{pro.commission}}</td>
                              </tr>
                            </tbody>
                        </table>
                      </div>
                  </div>
                  <div class="vx-row mb-6">
                      <div class="vx-col sm:w-1/3 w-full">
                        <span>Vendor Type</span>
                      </div>
                      <div class="vx-col sm:w-2/3 w-full">
                        <vs-input class="w-10/12" name="user_id" 
                            v-model="vendor_type.name" 
                            :readonly="form.vendor_type_id" 
                            v-for="vendor_type,index in allVendorTypes" :key="index" 
                            v-if="vendor_type.id == form.vendor_type_id" />
                      </div>
                  </div>



                  <template v-for="(value, name, index) in vendor_value">
                      <div class="vx-row mb-6" :key="index" v-if="name === 'Intended_Area'">
                          <div class="vx-col sm:w-1/3 w-full">
                              <span>{{name.replace(/_/g, ' ')}}</span>
                          </div>
                          <div class="vx-col sm:w-2/3 w-full">
                              <vs-input class="w-10/12" 
                                  v-model="area.name" 
                                  :readonly="area.name" 
                                  v-for="area,index in allAreas" :key="index" 
                                  v-if="area.id == value" />
                          </div>
                      </div>
                      <div class="vx-row mb-6" :key="index" v-if="name === 'Category_of_Products'">
                          <div class="vx-col sm:w-1/3 w-full">
                              <span>{{name.replace(/_/g, ' ')}}</span>
                          </div>
                          <div class="vx-col sm:w-2/3 w-full">
                              <vs-input class="w-10/12" 
                                  v-model="category.category_name" 
                                  :readonly="category.category_name" 
                                  v-for="category,index in allCategoryProducts" :key="index" 
                                  v-if="category.id == value" />
                          </div>
                      </div>
                      <div class="vx-row mb-6" :key="index" v-if="name != 'Intended_Area' && name != 'Category_of_Products'">
                          <div class="vx-col sm:w-1/3 w-full">
                              <span>{{name.replace(/_/g, ' ')}}</span>
                          </div>
                          <div class="vx-col sm:w-2/3 w-full">
                          <vs-input class="w-10/12"
                              :value="value"
                              :readonly="value" />
                          </div>
                      </div>
                  </template>
                </slot>
              </div>
                </component>
              <div class="modal-footer">
                <slot name="footer">
                  <vs-button @click="close()">Close</vs-button>
                </slot>
            </div>
        </div>
      </div>
      
    </template>
       
    </vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'

export default {
   components: {
    VuePerfectScrollbar
  },
  data () {
    return {
       settings: {
        maxScrollbarLength: 60,
        suppressScrollX: true,
        wheelSpeed: .60,
      },
      form: {
          name: "",
          vendor_type_id: "",
          comm_type: "",
          fixed_comm_type: "",
          comm_value: "",
          special_comm: false,
          status: "",
          fetched_fields: "",
      },
      advance_deposit: '',
      updated_vendor_id: '',
      getVendorByID: [],
      vendor_fetched_fields: '',

      popupActivo:false,
      view_products: '',
      'alert_message':'',
      'alert_type':'',
      'vendors': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      limit:10,
      page:1,
      totalItems:null,
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      status:1,
      search:null,
      show: false,
      allVendorTypes: {},
      vendor_value: {},
      allAreas:{},
      allCategoryProducts:{},
    }
  },
  mounted (){
    this.getAllVendorData();
    this.getAllVendorTypes();
    this.getAllAreasData();
    this.getCategoryProducts();
  },
  computed: {
    scrollbarTag() { return this.$store.getters.scrollbarTag },
  },
  methods:{
    handleChangePage(page){
      this.page = page;
      this.getAllVendorData();
    },
    handleSearch(e){
      this.search = e.target.value;
        this.getAllVendorData();
    },
    getAllVendorData(){
      this.$vs.loading()
      var url = '/api/get_all_vendor?status='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
      if(this.search)
        url += '&search='+this.search
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.vendors = result.data.data.data
        this.totalItems = result.data.data.total
        let sr = result.data.data.from - 1;
        this.bookings = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: err.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },

    modalOpen(id){
      this.popupActivo = true
      this.updated_vendor_id = id
      axios.get('/api/get_vendor_by_id?id=' + id, {
          headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
          }
      })
      .then((result) => {
          this.getVendorByID = result.data.data
          this.vendor_fetched_fields = JSON.parse(result.data.data.fields)
      })
    },
    updateVendor(){
      if(this.vendor_fetched_fields.hasOwnProperty('Advance_Deposit') && this.advance_deposit){
        this.$vs.loading()

        this.vendor_fetched_fields.Advance_Deposit = this.advance_deposit
        let formData = new FormData();
        formData.append("id", this.updated_vendor_id);
        formData.append("name", this.getVendorByID.name);
        formData.append("vendor_type_id", this.getVendorByID.vendor_type_id);
        formData.append("comm_type", this.getVendorByID.comm_type);
        formData.append("fixed_comm_type", this.getVendorByID.fixed_comm_type);
        formData.append("comm_value", this.getVendorByID.comm_value);
        formData.append("special_comm", this.getVendorByID.special_comm);
        formData.append("in_house", this.getVendorByID.in_house);
        formData.append("area_id", this.getVendorByID.area_id);
        formData.append("status", this.getVendorByID.status);
        formData.append("fields", JSON.stringify(this.vendor_fetched_fields));
        formData.append("products",JSON.stringify(this.products));

        axios.post('/api/update_vendor', formData, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': "Bearer " + store.state.authToken
            }
          })
          .then((result) => {
              this.getAllVendorData()
              this.popupActivo = false
              this.$vs.loading.close()
              this.$vs.notify({
                  time: 2000,
                  title: 'Advance Deposite updated Successfully',
                  text: result.data.message,
                  iconPack: 'feather',
                  icon: 'icon-alert-circle',
                  color: 'success'
              })
          })
      }
      else{
        this.popupActivo = false
        if(!this.vendor_fetched_fields.hasOwnProperty('Advance_Deposit')){
          this.$vs.notify({
            time: 2000,
            title: 'This vendor has no Advance Deposite Field',
            text: '',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        }
        }
      },
    open(id) {
      this.show = true;
  		axios.get('/api/get_vendor_by_id?id='+id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        console.log(result.data.data)
        this.form.name = result.data.data.name
        this.form.vendor_type_id = result.data.data.vendor_type_id
        this.form.comm_type = result.data.data.comm_type
        this.form.fixed_comm_type = result.data.data.fixed_comm_type
        this.form.comm_value = result.data.data.comm_value
        this.form.special_comm = result.data.data.special_comm
        this.form.status = result.data.data.status
        this.view_products = result.data.data.products
        let fields = JSON.parse(result.data.data.fields)
        this.vendor_value = fields
            
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          text: result.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
      })
    },
    close() {
        this.show = false;
    },

    getCategoryProducts(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCategoryProducts = result.data.data  })
    },
    getAllAreasData(){
      axios.get('/api/get_all_areas?is_deleted=0&is_active=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allAreas = result.data.data })
    },
    getAllVendorTypes() {
      axios.get('/api/get_all_vendor_type?status=1', {
          headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
          }
        })
        .then((result) => {  this.allVendorTypes = result.data.data  })
      },
    deleteVendor(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("status","0");
      axios.post('/api/delete_vendor',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllVendorData();
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: err.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    openConfirm(id) {
      this.del_category_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the Vendor',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteVendor(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Vendor',
        text: 'The Vendor was successfully deleted'
      })
    }
  }
}
</script>

<style  lang="scss" scoped>

.modal-mask{
  position: fixed;
  z-index: 1000000;
  top: 0;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, .5);
  display: table;
  transition: opacity .3s ease;
}
.modal-container{
  width: 50%;
  margin: 5% auto;
  padding: 20px 20px 30px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  font-family: Helvetica, Arial, sans-serif;
}
.modal-header{

  h1{
    font-size: 30px;
    margin: 10px 0px 50px 10px;
  }
}

.modal-body{

  margin: 20px 0;
}
</style>
