<template>
<vx-card title="All Products">

    <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.product_inventory_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/product-inventory/create')">Create
        </vs-button>
    </div>


    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
        <p>{{alert_message}}</p>
    </vs-alert><br>

    <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="products">
        <template slot="header" class="header-custom-style">
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                    <vs-select v-model="status">
                        <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                    </vs-select>
                </li>
                <li>
                    <vs-button class="ml-2" color="warning" @click="getAllProducts">Search</vs-button>
                </li>
            </ul>
        </template>

        <template slot="thead">
            <vs-th>Sr#</vs-th>
            <vs-th>Product Code</vs-th>
            <vs-th>Name</vs-th>
            <vs-th>Product Type</vs-th>
            <vs-th>Product Category</vs-th>
            <!-- <vs-th>Quantity</vs-th> -->
            <vs-th>Status</vs-th>
            <vs-th>Action</vs-th>
        </template>
        <template>
            <vs-tr :key="indextr" v-for="(tr, indextr) in products">
                <vs-td>
                    {{products[indextr].sr}}
                </vs-td>
                <vs-td :data="products[indextr].product_code">
                    {{products[indextr].product_code}}
                </vs-td>
                <vs-td :data="products[indextr].name">
                    {{products[indextr].name}}
                </vs-td>
                <template v-for="product_type in ProductType">
                    <vs-td v-if="product_type.id == products[indextr].product_type_id" :key='product_type.id'>
                        {{ product_type.name }}
                    </vs-td>
                </template>
                <template v-for="product_category in ProductCategory">
                    <vs-td v-if="product_category.id == products[indextr].product_category_id" :key='product_category.id'>
                        {{ product_category.category_name }}
                    </vs-td>
                </template>   
                <!-- <vs-td v-if="(JSON.parse(products[indextr].fields)).QTY">
                    {{ (JSON.parse(products[indextr].fields)).QTY }}
                </vs-td>
                <vs-td v-else></vs-td> -->
                <vs-td :data="products[indextr].status">
                    <vs-chip v-if="products[indextr].status == 1" color="success">Active</vs-chip>
                    <vs-chip v-else color="danger">In-Active</vs-chip>
                </vs-td>
                <vs-td>
                    <router-link v-show="$store.state.AppUserRole.product_inventory_edit || $store.state.AppActiveUser.role_id == 1" :to="'/product-inventory/edit/' + products[indextr].id">
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" />
                    </router-link>
                    <feather-icon v-show="$store.state.AppUserRole.product_inventory_view || $store.state.AppActiveUser.role_id == 1" @click="open(products[indextr].id)" icon="EyeIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" />
                    <feather-icon v-show="$store.state.AppUserRole.product_inventory_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(products[indextr].id)" />
                </vs-td>
            </vs-tr>
        </template>
    </vs-table>


    <template id="modal-template">
        <div class="modal-mask" v-show="show" transition="modal">
            <div class="modal-container">
                <div class="modal-header">
                  <slot name="header">
                    <div class="vx-row mb-6">
                        <div class="vx-col sm:w-2/3 w-full">
                          <div class="w-10/12">
                            <h1>View Product</h1>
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
                                <span>Product Name</span>
                            </div>
                            <div class="vx-col sm:w-2/3 w-full">
                                <vs-input class="w-10/12" v-model="form.name" :readonly="form.name"/>
                            </div>
                        </div>
                        <div class="vx-row mb-6">
                            <div class="vx-col sm:w-1/3 w-full">
                            <span>Product Category</span>
                            </div>
                            <div class="vx-col sm:w-2/3 w-full">
                            <vs-input class="w-10/12" name="user_id" 
                                v-model="product_category.category_name" 
                                :readonly="form.product_category_id" 
                                v-for="product_category,index in ProductCategory" :key="index" 
                                v-if="product_category.id == form.product_category_id" />
                            </div>
                        </div>
                        <!-- <div class="vx-row mb-6">
                            <div class="vx-col sm:w-1/3 w-full">
                                <span>Vendors</span>
                            </div>
                            <div class="vx-col sm:w-2/3 w-full">
                                <vs-table>
                                    <vs-tr v-for="vendor_ids in vendorsIDs" :key="vendor_ids">
                                    <vs-td v-for="vendor in allVendors" :key="vendor" v-if="vendor.id == vendor_ids">
                                            {{vendor.name}}
                                    </vs-td>
                                    </vs-tr>
                                </vs-table>
                            </div>
                        </div> -->
                        <div class="vx-row mb-6">
                            <div class="vx-col sm:w-1/3 w-full">
                            <span>Product Type</span>
                            </div>
                            <div class="vx-col sm:w-2/3 w-full">
                            <vs-input class="w-10/12" 
                                v-model="product_type.name" 
                                :readonly="form.product_category_id" 
                                v-for="product_type,index in ProductType" :key="index" 
                                v-if="product_type.id == form.product_type_id" />
                            </div>
                        </div>
                        <template v-for="(value, name, index) in ProductType_value">
                            <div class="vx-row mb-6" :key="index" v-if="name === 'UOM'">
                                <div class="vx-col sm:w-1/3 w-full">
                                    <span>{{name.replace(/_/g, ' ')}}</span>
                                </div>
                                <div class="vx-col sm:w-2/3 w-full">
                                    <vs-input class="w-10/12" 
                                        v-model="uom.unit" 
                                        :readonly="uom.unit" 
                                        v-for="uom,index in allUOM" :key="index" 
                                        v-if="uom.id == value" />
                                </div>
                            </div>
                            <div class="vx-row mb-6" :key="index" v-if="name != 'UOM'">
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
    data() {
        return {
            settings: {
                maxScrollbarLength: 60,
                suppressScrollX: true,
                wheelSpeed: .60,
            },
            form:{
                name:"",
                product_type_id:"",
                product_category_id:"",
                vendors:[],
                status:"",
                fetched_fields: "",
            },
            'alert_message': '',
            'alert_type': '',
            'products': [],
            'activeConfirm': false,
            'del_product_type_id': '',
            vendorsIDs: {},
            allVendors: {},
            limit: 10,
            page: 1,
            totalItems: null,
            ProductType: {},
            ProductType_value: {},
            allUOM: {},
            ProductCategory: {},
            options: [{
                    id: "1",
                    label: 'Active'
                },
                {
                    id: "0",
                    label: 'In-Active'
                },
            ],
            status: 1,
            search: null,
            show: false,
        }
    },
    computed: {
        scrollbarTag() { return this.$store.getters.scrollbarTag },
        Fields_quantity() {
            return this.field_object.map(dataSet => dataSet[0].QTY)
        }
    },
    mounted() {
        this.getAllProducts();
        this.getAllproductTypeData()
        this.getAllproductCategoryData()
        this.getAllVendorsData()
        this.getAllUOMData()
    },
    methods: {
        handleChangePage(page) {
            this.page = page;
            this.getAllProducts();
        },
        handleSearch(e) {
            this.search = e.target.value;
            this.getAllProducts();
        },
        getAllProducts() {
            this.$vs.loading()
            var url = '/api/get_all_product?status=' + this.status + '&is_deleted=0&page=' + this.page + '&limit=' + this.limit;
            if (this.search)
                url += '&search=' + this.search
            axios.get(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.$vs.loading.close()
                    this.products = result.data.data.data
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


    open(id) {
      this.show = true;
  		axios.get('/api/get_product_by_id?id='+id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.form.name = result.data.data.name
        this.form.product_type_id = result.data.data.product_type_id
        this.form.product_category_id = result.data.data.product_category_id
        let fields = JSON.parse(result.data.data.fields)
        this.ProductType_value = fields

        let list = result.data.data.vendors.split(',').map(element => {return Number(element)})                    
        this.vendorsIDs = list
            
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
        getAllVendorsData() {
            axios.get('/api/get_all_vendor?status=1', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => { 
                    this.allVendors = result.data.data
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
        deleteProduct(id) {
            let formData = new FormData();
            formData.append("id", id);
            axios.post('/api/delete_product', formData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.getAllProducts();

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
            this.del_product_type_id = id;
            this.$vs.dialog({
                type: 'alert',
                color: 'danger',
                title: `Deleting Confirmation`,
                text: 'Are you sure to delete the Product ?',
                accept: this.acceptAlert
            })
        },
        acceptAlert() {
            if (this.del_product_type_id) {
                this.deleteProduct(this.del_product_type_id)
            }
            this.$vs.notify({
                color: 'success',
                title: 'Deleted Product',
                text: 'Product was successfully deleted.'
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
  border-radius: 2px;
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
