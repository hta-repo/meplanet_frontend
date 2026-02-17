<template>
<vx-card title="Edit Vendor">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/vendors')">Back
      </vs-button>
    </div>

  <form class="mt-20">
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Vendor Type</span>
                <span class="pl-1">
                    <vs-icon color="red">*</vs-icon>
                </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select @change="getAllVendorTypeFields($event)" v-validate="'required'" name="vendor_type_id" v-model="form.vendor_type_id" autocomplete placeholder="Select Vendor Type" width="50%">
                    <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allVendorTypes" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('vendor_type_id')">{{ errors.first('vendor_type_id') }}</span>
            </div>
        </div>

        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>In House</span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <ul class="centerx">
                    <li>
                        <vs-checkbox v-model="form.in_house" :vs-value="form.in_house" @change="checked_value()">In House</vs-checkbox>
                        <span class="text-danger text-sm" v-show="errors.has('in_house')">{{ errors.first('in_house') }}</span>
                    </li>
                </ul>
            </div>
        </div>
        
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Vendor Name</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name" />
                <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
            </div>
        </div>

    <template v-if="form.in_house == 0">
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Commission Type</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select v-validate="'required'" name="comm_type" v-model="form.comm_type" autocomplete placeholder="" width="50%" @change="commission_type($event)">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="comm.value" :text="comm.label" v-for="(comm,index) in commissions" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('comm_type')">{{ errors.first('comm_type') }}</span>
            </div>
        </div>
        <div class="vx-row mb-6" v-if="form.comm_type === 'Fixed' || form.comm_type === 'Variable'">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Type</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select v-validate="'required'" name="fixed_comm_type" autocomplete v-model="form.fixed_comm_type" placeholder="" width="50%" @change="fixed_commission_type($event)">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="comm.value" :text="comm.label" v-for="(comm,index) in fixed_commissions" />
                </vs-select>
            </div>
        </div>
        <div class="vx-row mb-3" v-if="form.fixed_comm_type === 'Percent' || form.fixed_comm_type === 'Actual'">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Commission Value</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-1/3 w-full">
                <vs-input autocomplete="off" type="number" class="w-6/12" v-validate="'required'" name="form.comm_value" v-model="form.comm_value" style="width:104% !important" @input="commission_value()"/>
            </div>
            <div class="vx-col sm:w-1/3 w-full">
                <span v-if="form.fixed_comm_type === 'Percent'">%</span>
                <span v-if="form.fixed_comm_type === 'Actual'">Rs</span>
            </div>
        </div>
        <div class="vx-row mb-6" v-if="form.comm_type !== 'Fixed'">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Special Commission</span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <ul class="centerx">
                    <li>
                        <vs-checkbox v-model="form.special_comm" :vs-value="form.special_comm">Special Commission</vs-checkbox>
                        <span class="text-danger text-sm" v-show="errors.has('special_comm')">{{ errors.first('special_comm') }}</span>
                    </li>
                </ul>
            </div>
        </div>
    </template>

        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Area</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select  v-validate="'required'" name="area_id" v-model="form.area_id" autocomplete placeholder="" width="50%">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="area.id" :text="area.name" v-for="(area,index) in allAreas" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('area_id')">{{ errors.first('area_id') }}</span>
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
                <vs-select v-validate="'required'" name="status" v-model="form.status" placeholder="Select Status" width="50%">
                    <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
            </div>
        </div>
        
        <div v-for="(item, index) in VendorTypes" :key="index">

            <div class="vx-row mb-6" v-if="item.name == 'Category of Products'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-select multiple autocomplete
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')" 
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" 
                                placeholder="Select Product Category" width="50%" @change="multipleCategory($event)">
                        <vs-select-item :key="pos" :value="cat.id" :text="cat.category_name" v-for="(cat,pos) in allCategoryProducts" />
                    </vs-select>
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Contract Date'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <flat-pickr :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')" 
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]"
                                :config="configdatePicker" />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Vendor Address'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <input id="map" type="text" ref="address"  style="width: 50%;height: 40px;border: 1px solid rgba(0, 0, 0, 0.2);padding: 10px;border-radius: 5px;">
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Address google coordinates'" style="display:none">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <input type="hidden" id="lat" name="lat"  />
                    <input type="hidden" id="lng" name="lng"  />
                    <input type="hidden" id="address_coordinates" name="address_coordinates" :value="form.fetched_fields[item.name.replace(/ /g, '_')]" :model="form.fetched_fields[item.name.replace(/ /g, '_')]" >
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Advance Deposit Date'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <flat-pickr v-model="form.fetched_fields[item.name.replace(/ /g, '_')]"  
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                :config="configdatePicker" />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Contract No'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Vendor Contact'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Balance Amount'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" class="w-6/12"
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" disabled />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Advance Deposit'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" class="w-6/12"
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" disabled />
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Bank Details'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-textarea cols="5" rows="7" :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]">
                    </vs-textarea>
                </div>
            </div>
            <div class="vx-row mb-6" v-else>
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }} </span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-input class="w-6/12" 
                            :value="item.value" 
                            :name="item.name.replace(/ /g, '_')"
                            v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" 
                            :data-name="item.name.replace(/ /g, '_')"/>
                </div>
            </div>
        </div>

        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Product</span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-button color="warning" class="mb-2" @click="popupActivo=true">Add Product+</vs-button>
                <!-- <span class="text-danger text-sm" v-if="products.length === 0">{{ products_required_error }}</span> -->
            </div>
        </div>
        <div class="vx-row">
            <div class="vx-col sm:w-2/3 w-full ml-auto">
                <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
            </div>
        </div>

        <vs-popup class="holamundo"  title="Select Product" :active.sync="popupActivo">
            <vs-table search :data="allProductsByCategory">
                <template slot="thead">
                    <!-- <vs-th><input type="checkbox" v-model="checked_all" @click="checked_value()"></vs-th> -->
                    <vs-th>
                        <vs-checkbox v-model="checked_all" :vs-value="checked_all" @change="checked_value()"></vs-checkbox>
                    </vs-th>
                    <vs-th sort-key="name">Name</vs-th>
                    <template v-if="form.in_house == true">
                        <vs-th>Purchase Price</vs-th>
                        <vs-th>Sales Price</vs-th>
                        <!-- <vs-th>Qty</vs-th> -->
                    </template>
                    <template v-else>
                        <vs-th>Commission</vs-th>
                    </template>
                </template>
                <template slot-scope="{data}">
                    <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                        <vs-td :data="data[indextr].checked">
                            <vs-checkbox v-model="data[indextr].checked" :vs-value="data[indextr].checked"></vs-checkbox>
                        </vs-td>
                        <vs-td :data="data[indextr].name">
                            {{data[indextr].name}}
                        </vs-td>
                        <template v-if="form.in_house == true">
                            <vs-td :data="data[indextr].purchase_price">
                                <vs-input autocomplete="off" name="purchase_price" v-model="data[indextr].purchase_price" @keyup="checkQuantity(data[indextr].id)"/>
                            </vs-td>
                            <vs-td :data="data[indextr].sales_price">
                                <vs-input autocomplete="off" name="sales_price" v-model="data[indextr].sales_price" @keyup="checkQuantity(data[indextr].id)"/>
                            </vs-td>
                            <!-- <vs-td :data="data[indextr].qty">
                                <vs-input autocomplete="off" name="qty" v-model="data[indextr].qty" @keyup="checkQuantity(data[indextr].id)"/>
                            </vs-td> -->
                        </template>
                        <template v-else>
                            <vs-td :data="data[indextr].commission">
                                <vs-input autocomplete="off" name="commission" v-model="data[indextr].commission" @keyup="checkQuantity(data[indextr].id)"/>
                            </vs-td>
                        </template>
                    </vs-tr>
                </template>
            </vs-table>
            <div class="vx-row mb-2 mt-1">
                <div class="vx-col sm:w-2/3 w-full ml-auto">
                    <vs-button color="warning" @click="AddProduct">Add Product</vs-button>
                </div>
            </div>
        </vs-popup>
    </form>
</vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import $ from 'jquery'
import config from './../../../config.js'
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment'

export default {
    data() {
        return {
            // fields: [],
            address: "",
            form: {
                name: "",
                vendor_type_id: "",
                comm_type: "",
                fixed_comm_type: "",
                comm_value: "",
                special_comm: false,
                in_house: false,
                area_id: "",
                status: "",
                fetched_fields: "",
            },
            Address_lat_lng: "",
            json_arr : [],
            filedsDrawed:{},
            allCategoryProducts:{},
            allAreas:{},
            allVendorTypes: {},
            allProducts: {},
            VendorTypes: [],
            popupActivo:false,
            allProductsByCategory: [],
            checked_all: true,
            checked_val: false,
            checked: true,
            matched_products: [],
            products:[{
                product_id: "",
                commission:"",
                sales_price:"",
                purchase_price:"",
                qty:"",
            }],
            serv_ids_exist: [],
            // products_required_error: '',
            fixed_commissions: [{
                    value: "Actual",
                    label: 'Actual'
                },
                {
                    value: "Percent",
                    label: 'Percent'
                },
            ],
            commissions: [{
                    value: "Fixed",
                    label: 'Fixed'
                },
                {
                    value: "Variable",
                    label: 'Variable'
                },
            ],
            options: [{
                    id: "1",
                    label: 'Active'
                },
                {
                    id: "0",
                    label: 'In-Active'
                },
            ],
            configdatePicker: {
                dateFormat: 'Y-m-d',
            //   minDate: new Date()
            },
        }
    },
    components: {
      flatPickr,
    },

    updated() {
        this.initLocationSearch();
    },
    created() {
        setTimeout(this.getNow, 6000);
    },
    mounted() {
        window.checkAndAttachMapScript(this.initLocationSearch);
        this.getVendorById()
        this.getAllVendorTypes();
        this.getCategoryProducts();
        this.getProducts();
        this.getAllAreasData();
    },
    methods: {
        initLocationSearch() {
            if(document.getElementById('map')){
                let self = this,
                autocomplete = new window.google.maps.places.Autocomplete(
                document.getElementById('map'),
                {
                    componentRestrictions: {country: "pk"},
                    fields: ["geometry"] // Reduce API costs by specifying fields
                }
                );
                autocomplete.addListener("place_changed", function(event) {
                    let place = autocomplete.getPlace();
                    let lat  =place.geometry.location.lat();
                    let lng =place.geometry.location.lng();
                    // console.log(place.geometry.location.lat(),place.geometry.location.lng())
                    if(lat && lng){
                        document.getElementById('lat').value =lat
                        document.getElementById('lng').value =lng
                    } 
                });
            }
        },
        getProducts(){
            axios.get('/api/get_all_product?status=1', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization' : "Bearer "+store.state.authToken
                }
            })
            .then((result) => { this.allProducts = result.data.data })
        },
        getAllVendorTypes() {
            axios.get('/api/get_all_vendor_type?status=1', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
            .then((result) => { this.allVendorTypes = result.data.data  })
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
        getCategoryProducts(){
          axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {  this.allCategoryProducts = result.data.data })
        },
        checked_value(){
            if(this.checked_all == true){
                for (let index = 0; index < this.allProductsByCategory.length; index++) {
                this.allProductsByCategory[index]['checked'] = true;
                }
            }
            else{
                for (let index = 0; index < this.allProductsByCategory.length; index++) {
                this.allProductsByCategory[index]['checked'] = false;
                }
            }
        },
        getVendorById() {
            this.$vs.loading()
            axios.get('/api/get_vendor_by_id?id=' + this.$route.params.id, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    this.$vs.loading.close()
                    this.form.name = result.data.data.name
                    this.form.vendor_type_id = result.data.data.vendor_type_id
                    this.form.comm_type = result.data.data.comm_type
                    this.form.fixed_comm_type = result.data.data.fixed_comm_type
                    this.form.comm_value = result.data.data.comm_value
                    this.form.special_comm = result.data.data.special_comm
                    this.form.in_house = result.data.data.in_house
                    this.form.area_id = result.data.data.area_id
                    this.form.status = result.data.data.status
                    this.form.fetched_fields = JSON.parse(result.data.data.fields)

                    this.matched_products = result.data.data.products
                    this.multipleCategory(this.form.fetched_fields.Category_of_Products)
                    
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
        checkQuantity(id){
            for (let index = 0; index < this.allProductsByCategory.length; index++) {
                if(this.allProductsByCategory[index].id ==  id){
                    if(this.allProductsByCategory[index].qty > 0 || this.allProductsByCategory[index].sales_price > 0 || this.allProductsByCategory[index].purchase_price > 0 || this.allProductsByCategory[index].commission > 0)
                    {
                        this.allProductsByCategory[index]['checked'] = true;
                    }
                }
            }
        },
        getAllVendorTypeFields(e) {
            axios.get('/api/get_vendor_type_by_id?id=' + e, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    // Vendor Type Fields 
                    let fields_typ_arr = result.data.data.fields;
                    fields_typ_arr = fields_typ_arr.toString().split(",");

                    // Fteching data from vendor details 
                    let vendor_fields = this.form.fetched_fields;

                    // Creating a customized array
                    let VendorTypesArr = [];
                    fields_typ_arr.forEach(function (item) {
                      let flag = false;
                      $.each(vendor_fields, function (key, val) {
                          if(item == key.replace(/_/g, ' ')){
                            VendorTypesArr.push({
                              name : item,
                              value : val
                            });
                            flag = true;
                          }
                      });
                      if(flag === false){
                        VendorTypesArr.push({
                          name : item,
                          value : ''
                        });
                      }
                    });
                    // Passing the customized arr to the data()
                    this.VendorTypes = VendorTypesArr;
                    // document.getElementById('map').value = this.form.fetched_fields.Vendor_Address
                })
        },
        getNow: function () {
            if(document.getElementById('map')){
                document.getElementById('map').value = this.form.fetched_fields.Vendor_Address
            }
        },
        fixed_commission_type(value){
            this.productsByCategory_ID()
        },
        commission_type(value){
            this.productsByCategory_ID()
        },
        commission_value(value){
            this.productsByCategory_ID()
        },
        multipleCategory(id){
            this.allProductsByCategory = []
            this.serv_ids_exist = id
            this.productsByCategory_ID()
            console.log(this.serv_ids_exist)
        },
        productsByCategory_ID(){
            // if(this.serv_ids_exist){
                for (let index = 0; index < this.serv_ids_exist.length; index++) {
                    axios.get('/api/get_all_products_by_category_id?category_id='+this.serv_ids_exist[index], {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization' : "Bearer "+store.state.authToken
                    }
                    })
                    .then((result) => {  
                        let product = result.data.data

                        for (let index = 0; index < product.length; index++) {

                            if(this.form.comm_type == 'Variable' && this.form.fixed_comm_type == 'Percent'){
                                product[index]['commission'] = this.form.comm_value == '' ? 0: this.form.comm_value;
                            }else{
                                product[index]['commission'] = '0';
                            }
                            product[index]['sales_price'] = '0';
                            product[index]['purchase_price'] = '0';
                            product[index]['qty'] = '0';
                            product[index]['checked'] = this.checked_val;

                            Array.prototype.push.apply(this.allProductsByCategory,product)

                            for (let i = 0; i < this.matched_products.length; i++) {
                                if (product[index].id == this.matched_products[i].product_id) {
                                    product[index]['checked'] = this.checked;
                                    product[index]['commission'] = this.matched_products[i]['commission'];
                                    product[index]['sales_price'] = this.matched_products[i]['sales_price'];
                                    product[index]['purchase_price'] = this.matched_products[i]['purchase_price'];
                                    product[index]['qty'] = this.matched_products[i]['qty'];
                                }
                            }
                        }
                        const ids = this.allProductsByCategory.map(o => o.id)
                        const filtered = this.allProductsByCategory.filter(({id}, index) => !ids.includes(id, index + 1))
                        this.allProductsByCategory = filtered
                        this.AddProduct()


                        // var filtered_array_intersection = [...new Set(this.allProductsByCategory)]
                        // this.allProductsByCategory = filtered_array_intersection
                        // this.AddProduct()
                        // console.log(this.allProductsByCategory, 'all Products')
                    })
                }
            // }
        },
        AddProduct(){
            this.products = []
            this.$data.json_arr = []

            let product_cat = this.allProductsByCategory
            if(product_cat.length > 0){
                for (let i = 0; i < product_cat.length; i++) {

                    if(product_cat[i].checked == true){
                        let product_value = { 
                            product_id : product_cat[i].id,
                            commission : product_cat[i].commission == "" ? 0 : product_cat[i].commission,
                            sales_price : product_cat[i].sales_price == "" ? 0 : product_cat[i].sales_price, 
                            purchase_price : product_cat[i].purchase_price == "" ? 0 : product_cat[i].purchase_price, 
                            qty : product_cat[i].qty == "" ? 0 : product_cat[i].qty, 
                        }
                        this.$data.json_arr.push(product_value)
                        this.products = this.$data.json_arr
                        // console.log(this.products)
                    }
                }
            }
            this.popupActivo = false
        },
        
        onSubmit() {
            this.$validator.validateAll().then(result => {
                // if (result) {
                    let inputs = $(".vendor_values input");
                    let obj = {};
                    for(let i = 0; i < inputs.length; i++){
                        delete this.form.fetched_fields[i];
                    }
                    // this.form.fetched_fields.Vendor_Address = document.getElementById("map").value
                    // if(document.getElementById('lat').value == '' || document.getElementById('lng').value == ''){

                    //     this.form.fetched_fields.Address_google_coordinates = document.getElementById('address_coordinates').value
                    // }else{

                    //     this.form.fetched_fields.Address_google_coordinates = document.getElementById('lat').value+','+document.getElementById('lng').value
                    // }
                    if(this.form.fetched_fields.hasOwnProperty("Vendor_Address")){
                        
                        if(document.getElementById('lat').value == '' || document.getElementById('lng').value == ''){
                            this.form.fetched_fields.Address_google_coordinates = document.getElementById('address_coordinates').value
                        }else{
                            this.form.fetched_fields.Vendor_Address = document.getElementById("map").value
                            this.form.fetched_fields.Address_google_coordinates = document.getElementById('lat').value+','+document.getElementById('lng').value
                        }

                    }

                    obj = this.form.fetched_fields
                    let formData = new FormData();

                    formData.append("name", this.form.name);
                    formData.append("vendor_type_id", this.form.vendor_type_id);
                    formData.append("in_house",this.form.in_house == false ? 0 : 1);
                    formData.append("area_id",this.form.area_id);
                    formData.append("status",this.form.status);

                    if(this.form.in_house == 1){
                        formData.append("comm_type", 'NA');
                        formData.append("fixed_comm_type",  'Actual');
                        formData.append("comm_value", 0);
                        formData.append("special_comm",0);
                    }
                    else{
                        formData.append("comm_type",this.form.comm_type);
                        formData.append("fixed_comm_type",this.form.fixed_comm_type ? this.form.fixed_comm_type : 'Actual');
                        formData.append("comm_value",this.form.comm_value == '' ? 0 : this.form.comm_value);
                        formData.append("special_comm",this.form.special_comm == false ? 0 : 1);
                    }

                    if(this.form.comm_type == 'Fixed'){
                        formData.append("special_comm",0);
                    }
                    else{
                        formData.append("special_comm",this.form.special_comm == false ? 0 : 1);
                    }
                    let emptyProducts = []
                    formData.append("products",this.allProductsByCategory.length>0 ? JSON.stringify(this.products): JSON.stringify(emptyProducts));
                    formData.append("fields",JSON.stringify(obj));
                    formData.append("id", this.$route.params.id);

                    axios.post('/api/update_vendor', formData, {
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'Authorization': "Bearer " + store.state.authToken
                            }
                        })
                        .then((result) => {
                            // this.clearForm()
                            this.$router.push({ name: 'vendors' })
                            this.$vs.notify({
                                time: 2500,
                                title: 'Vendor updated Successfully',
                                text: result.data.message,
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'success'
                            })

                        }, (err) => {
                            this.$vs.notify({
                                time: 2500,
                                title: 'Error',
                                text: 'Vendor Not Updated',
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'danger'
                            })
                        })
                // }
            })
        },
    },
}
</script>
<style>
.vs-table--search {
    margin-left: 0;
    padding: 0 !important;
}
.vs-table--not-data {
    display: none !important;
}
.con-vs-popup .vs-popup{
  width: 800px !important;
}
.con-vs-popup .vs-popup .vs-con-input-label{
  width: 70px !important;
}
.vs-con-table .vs-con-tbody .con-vs-checkbox {
  justify-content: flex-start !important;
}
</style>
