<template>
<vx-card title="Create Product">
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
                <span>Product Name</span>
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
                    <vs-select-item v-for="(item,index) in options" :key="index" :value="item.id" :text="item.label"/>
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
            </div>
        </div>

        <template v-for="(value, key) in ProductTypesByID">
            <div class="vx-row mb-6" :key="key" v-if="value === 'UOM'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>UOM</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <vs-select v-validate="'required'" :data-name="value.toString().replace(/ /g, '_')" :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed.UOM" autocomplete placeholder="Select UOM" width="50%">
                    <vs-select-item :key="index" :value="item.id" :text="item.unit" v-for="(item,index) in allUOM" />
                    </vs-select>
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-3" :key="key" v-if="value === 'Purchase Date'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>Purchase Date</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                    <flat-pickr v-model="filedsDrawed.Purchase_Date" v-validate="'required'" :data-name="value.toString().replace(/ /g, '_')" :name="value.toString().replace(/ /g, '_')" :config="configdatePicker" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-6" :key="key" v-if="value === 'Purchase Price'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>Purchase Price</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                            :data-name="value.toString().replace(/ /g, '_')" 
                            :name="value.toString().replace(/ /g, '_')" 
                            v-model="filedsDrawed.Purchase_Price" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-6" :key="key" v-if="value === 'QTY'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>QTY</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                            :data-name="value.toString().replace(/ /g, '_')" 
                            :name="value.toString().replace(/ /g, '_')" 
                            v-model="filedsDrawed.QTY" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-6" :key="key" v-if="value === 'Total Value'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>Total Value</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                            :data-name="value.toString().replace(/ /g, '_')" 
                            :name="value.toString().replace(/ /g, '_')" 
                            v-model="filedsDrawed.Total_Value" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-6" :key="key" v-if="value === 'Available QTY'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>Available QTY</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
                <vs-input autocomplete="off" type="number" v-validate="'required'" class="w-6/12" 
                            :data-name="value.toString().replace(/ /g, '_')" 
                            :name="value.toString().replace(/ /g, '_')" 
                            v-model="filedsDrawed.Available_QTY" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>

            <div class="vx-row mb-6" :key="key" v-if="value != 'UOM' && value != 'Purchase Date' && value != 'Purchase Price' && value != 'QTY' && value != 'Total Value' && value != 'Available QTY'">
                <div class="vx-col sm:w-1/3 w-full">
                    <span>{{value}}</span>
                </div>
                <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-input autocomplete="off" class="w-6/12" :data-name="value.toString().replace(/ /g, '_')" v-validate="'required'" :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed[value.toString().replace(/ /g, '_')]" />
                    <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
                </div>
            </div>
        </template>

        <div class="vx-row">
            <div class="vx-col sm:w-2/3 w-full ml-auto">
                <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
                <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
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

export default {
    data() {
        return {
            form:{
                name: "",
                product_type_id: "",
                product_category_id: "",
                // vendors: [],
                status: "1",
            },
            filedsDrawed:{},
            json_arr : [],
            vendorTypes: {},
            // allVendors: {},
            ProductType: {},
            ProductCategory: {},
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
        this.getAllproductTypeData()
        this.getAllproductCategoryData()
        this.getAllUOMData()
    },
    methods: {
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
        ProductTypeID(e){
            this.$vs.loading()
            axios.get('/api/get_product_type_by_id?id='+e, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
            })
            .then((result) => {
                this.$vs.loading.close()
                let product_type = result.data.data.fields;
                this.ProductTypesByID = product_type.toString().split(",");
                let d ={}
                $.each( this.ProductTypesByID, function( index, value ){
                    d[value.toString().replace(/ /g, '_')]='';
                });
                this.filedsDrawed=d;
                console.log(this.filedsDrawed)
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

        onSubmit() {
            this.$validator.validateAll().then(result => {
                // if (result) {
                    let inputs = $(".vendor_values input");
                    let obj = {};
                    for(let i = 0; i < inputs.length; i++){
                        delete this.filedsDrawed[i];
                    }
                    obj =this.filedsDrawed;

                    let formData = new FormData();
                    formData.append("name", this.form.name);
                    formData.append("product_type_id", this.form.product_type_id);
                    formData.append("product_category_id", this.form.product_category_id);
                    // formData.append("vendors", this.form.vendors)
                    formData.append("status", this.form.status);
                    formData.append("fields",JSON.stringify(obj));

                    axios.post('/api/create_product', formData, {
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
                                title: 'Success',
                                //text: result.data.message,
                                text: "Product successfully created.",
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'success'
                            })
                        }, (err) => {
                            this.$vs.notify({
                                time: 2500,
                                title: 'Error',
                                // text: 'Server Error',
                                text: 'Product Not Created.',
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'danger'
                            })
                        })
                // }
            })
        },
        clearForm() {
            this.form.name = "";
            this.form.product_type_id = "";
            this.form.product_category_id = "";
            this.form.vendors = "";
            // this.form.fields = "";
            this.form.status = "1";
            setTimeout(() => {
                this.errors.clear()
            });
        }
    },
}
</script>
