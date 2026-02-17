<template>
<vx-card title="Edit Product">
    <div class="mb-10">
        <vs-button color="primary" type="border" style="float:right" @click="$router.push('/product-inventory')">Back
        </vs-button>
    </div>

  <form class="mt-20">
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Product Type</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select v-validate="'required'" name="product_type_id" v-model="form.product_type_id" autocomplete placeholder="" @change="ProductTypeID($event)" width="50%">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="product_name.id" :text="product_name.name" v-for="(product_name,index) in ProductType" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('product_type_id')">{{ errors.first('product_type_id') }}</span>
            </div>
        </div>
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Product Code</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input autocomplete="off" class="w-6/12" name="product_code" v-model="form.product_code" readonly/>
            </div>
        </div>
        <div class="vx-row mb-6">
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
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Product Category</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-select v-validate="'required'" name="product_category_id" v-model="form.product_category_id" autocomplete placeholder="" width="50%">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="product_category.id" :text="product_category.category_name" v-for="(product_category,index) in ProductCategory" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('product_category_id')">{{ errors.first('product_category_id') }}</span>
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
                    <vs-select-item v-for="(item,index) in options" :key="index" :value="item.id" :text="item.label" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
            </div>
        </div>
        
        <div v-for="(item, index) in Product_Types" :key="index">
            <div class="vx-row mb-6" v-if="item.name == 'UOM'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-select v-validate="'required'" 
                        :data-name="item.name.replace(/ /g, '_')" 
                        :name="item.name.replace(/ /g, '_')" 
                        v-model="form.fetched_fields[item.name]" 
                        placeholder="Select UOM" 
                        width="50%">
                    <vs-select-item :key="ind" :value="uom.id" :text="uom.unit" v-for="(uom,ind) in allUOM" />
                    </vs-select>
                    <span class="text-danger text-sm" v-show="errors.has('item.name')">{{ errors.first('item.name') }}</span>
                </div>
            </div>
            <div class="vx-row mb-3" v-else-if="item.name == 'Purchase Date'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <flat-pickr v-validate="'required'" 
                                :value="item.value" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')" 
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" 
                                :config="configdatePicker" />
                    <span class="text-danger text-sm" v-show="errors.has('item.name')">{{ errors.first('item.name') }}</span>
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Purchase Price'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'QTY'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Total Value'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>
            <div class="vx-row mb-6" v-else-if="item.name == 'Available QTY'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                                :name="item.name.replace(/ /g, '_')" 
                                :data-name="item.name.replace(/ /g, '_')"
                                v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>
            <div class="vx-row mb-6" v-else>
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{ item.name }}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-input class="w-6/12"
                            :value="item.value" 
                            v-validate="'required'"
                            :name="item.name.replace(/ /g, '_')" 
                            v-model="form.fetched_fields[item.name.replace(/ /g, '_')]" 
                            :data-name="item.name.replace(/ /g, '_')"/>
                           
                  <span class="text-danger text-sm" v-show="errors.has('item.name')">{{ errors.first('item.name') }}</span>
                </div>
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
import $ from 'jquery'
import config from './../../../config.js'
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment'

export default {
    data() {
        return {
            form:{
                product_code: '',
                name:"",
                product_type_id:"",
                product_category_id:"",
                // vendors:[],
                fields: [],
                status:"",
                fetched_fields: "",
            },
            filedsDrawed:{},
            customFieldds: {},
            ProductType: {},
            // allVendors: {},
            ProductCategory: {},
            table_view: false,
            json_arr : [],
            Product_Types : [],
            ven: {},
            ProductTypesByID: {},
            allUOM: {},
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
                // minDate: new Date()
            },
        }
    },
    components: {
        flatPickr
    },
    mounted() {
        this.getProductByID();
        this.getCustomFields();
        this.getAllproductTypeData()
        this.getAllproductCategoryData()
        // this.getAllVendorsData()
        this.getAllUOMData()
    },
    methods: {
        getCustomFields() {
            axios.get('/api/get_custom_field_by_type?type=ProductType', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                        let fields = result.data.data.fields
                        this.customFieldds = fields.toString().split(",");
                    })
        },
        getProductByID() {
            axios.get('/api/get_product_by_id?id=' + this.$route.params.id, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.form.product_code = result.data.data.product_code
                    this.form.name = result.data.data.name
                    this.form.product_type_id = result.data.data.product_type_id
                    this.form.product_category_id = result.data.data.product_category_id
                    this.form.fetched_fields = JSON.parse(result.data.data.fields)
                    this.form.status = result.data.data.status
                    let list = result.data.data.vendors.split(',').map(element => {return Number(element)})                    
                    this.form.vendors = list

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

        ProductTypeID(e){
            axios.get('/api/get_product_type_by_id?id='+e, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
            })
            .then((result) => { 

                // Vendor Type Fields 
                    let fields_typ_arr = result.data.data.fields;
                    fields_typ_arr = fields_typ_arr.toString().split(",");

                    // Fteching data from vendor details 
                    let product_type_fields = this.form.fetched_fields;

                    // Creating a customized array
                    let ProductTypesArr = [];
                    fields_typ_arr.forEach(function (item) {
                      let flag = false;
                      $.each(product_type_fields, function (key, val) {
                          if(item == key.replace(/_/g, ' ')){
                            ProductTypesArr.push({
                              name : item,
                              value : val
                            });
                            flag = true;
                          }
                      });
                      if(flag === false){
                        ProductTypesArr.push({
                          name : item,
                          value : ''
                        });
                      }
                    });

                    // Passing the customized arr to the data()
                    this.Product_Types = ProductTypesArr;
            })
        },
        getAllUOMData() {
            axios.get('/api/get_uom?is_active=1&is_deleted=0', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
            .then((result) => { 
                this.allUOM = result.data.data
            })
        },
        getAllproductTypeData() {
            axios.get('/api/get_all_product_type?status=1', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => { 
                    this.ProductType = result.data.data
                })
        },
        getAllproductCategoryData() {
            axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
            .then((result) => { 
                this.ProductCategory = result.data.data
            })
        },
        // getAllVendorsData() {
        //     axios.get('/api/get_all_vendor?status=1', {
        //             headers: {
        //                 'Content-Type': 'application/json',
        //                 'Accept': 'application/json',
        //                 'Authorization': "Bearer " + store.state.authToken
        //             }
        //         })
        //         .then((result) => { 
        //             this.allVendors = result.data.data
        //         })
        // },
        onSubmit() {
            this.$validator.validateAll().then(result => {
                // if (result) {

                    let inputs = $(".vendor_values input");
                    let obj = {};
                    for(let i = 0; i < inputs.length; i++){
                        delete this.form.fetched_fields[i];
                    }
                    obj = this.form.fetched_fields

                    let formData = new FormData();
                    formData.append("name", this.form.name);
                    formData.append("product_type_id", this.form.product_type_id);
                    formData.append("product_category_id", this.form.product_category_id);
                    // formData.append("vendors", this.form.vendors);
                    formData.append("fields", JSON.stringify(obj));
                    formData.append("status", this.form.status);
                    formData.append("id", this.$route.params.id);

                    axios.post('/api/update_product', formData, {
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'Authorization': "Bearer " + store.state.authToken
                            }
                        })
                        .then((result) => {
                            // this.clearForm()
                            this.$router.push({ name: 'product-inventory' })
                            this.$vs.notify({
                                time: 2500,
                                title: 'Product updated successfully.',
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
                // }
            })
        }
    },
}
</script>
