<template>
  <vx-card title="Create Vendor">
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
          <vs-select v-validate="'required'" name="vendor_type_id" v-model="vendor_type_id" autocomplete
            placeholder="Select Vendor Type" @change="VendorTypeID($event)" width="50%">
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allVendorTypes" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('vendor_type_id')">{{
            errors.first('vendor_type_id')
          }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>In House</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <ul class="centerx">
            <li>
              <vs-checkbox v-model="in_house" :vs-value="in_house" @change="checked_value()">In House</vs-checkbox>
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
          <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="name" />
          <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
        </div>
      </div>

      <template v-if="in_house == 0">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Select Commission Type</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select v-validate="'required'" name="comm_type" v-model="comm_type" autocomplete placeholder=""
              width="50%" @change="commission_type($event)">
              <vs-select-item value="" text="Please Select One" />
              <vs-select-item :key="index" :value="comm.value" :text="comm.label"
                v-for="(comm, index) in commissions" />
            </vs-select>
            <span class="text-danger text-sm" v-show="errors.has('comm_type')">{{ errors.first('comm_type') }}</span>
          </div>
        </div>

        <div class="vx-row mb-6" v-if="comm_type === 'Fixed' || comm_type === 'Variable'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Select Type</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select name="comm_type" v-model="fixed_comm_type" autocomplete placeholder="" width="50%"
              @change="fixed_commission_type($event)">
              <vs-select-item value="" text="Please Select One" />
              <vs-select-item :key="index" :value="comm.value" :text="comm.label"
                v-for="(comm, index) in fixed_commissions" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-3" v-if="fixed_comm_type === 'Percent' || fixed_comm_type === 'Actual'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Commission Value</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-input autocomplete="off" type="number" class="w-6/12" v-validate="'required'" name="comm_value"
              v-model="comm_value" style="width:104% !important" @input="commission_value()" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <span v-if="fixed_comm_type === 'Percent'">%</span>
            <span v-if="fixed_comm_type === 'Actual'">Rs</span>
          </div>
        </div>
        <div class="vx-row mb-6" v-if="comm_type !== 'Fixed'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Special Commission</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <ul class="centerx">
              <li>
                <vs-checkbox v-model="special_comm" :vs-value="special_comm">Special Commission</vs-checkbox>
                <span class="text-danger text-sm" v-show="errors.has('special_comm')">{{
                  errors.first('special_comm')
                }}</span>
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
          <vs-select v-validate="'required'" name="area_id" v-model="area_id" autocomplete placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="area.id" :text="area.name" v-for="(area, index) in allAreas" />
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
          <vs-select v-validate="'required'" name="status" v-model="status" placeholder="Select Status" width="50%">
            <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in options" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
        </div>
      </div>

      <template v-for="(value, key) in VendorTypes">

        <div class="vx-row mb-6" :key="key" v-if="value === 'Category of Products'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Select Category of Products</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-select multiple autocomplete :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed.Category_of_Products"
              placeholder="Select Category of Products" width="50%" @change="multipleCategory($event)">
              <vs-select-item :key="index" :value="item.id" :text="item.category_name"
                v-for="(item, index) in CategoryProducts" />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Vendor Address'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Vendor Address</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <input id="map" type="text" ref="address"
              style="width: 50%;height: 40px;border: 1px solid rgba(0, 0, 0, 0.2);padding: 10px;border-radius: 5px;">
            <input type="hidden" id="lat" name="lat" />
            <input type="hidden" id="lng" name="lng" />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Contract Date'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Contract Date</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <flat-pickr v-model="filedsDrawed.Contract_Date" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" :config="configdatePicker" />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Advance Deposit Date'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Advance Deposit Date</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <flat-pickr v-model="filedsDrawed.Advance_Deposit_Date" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" :config="configdatePicker" />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Contract No'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Contract No</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-input autocomplete="off" class="w-6/12" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed.Contract_No" />
            <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Vendor Contact'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Vendor Contact</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-input autocomplete="off" type="number" class="w-6/12" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed.Vendor_Contact" />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Advance Deposit'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Advance Deposit</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <input autocomplete="off" type="number" id="advance_deposit" class="w-6/12" @keyup="AdvanceDeposit()"
              style="width: 50%;height: 40px;border: 1px solid rgba(0, 0, 0, 0.2);padding: 10px;border-radius: 5px;" />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Balance Amount'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Balance Amount</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <input autocomplete="off" type="number" id="balance_amount" class="w-6/12"
              style="width: 50%;height: 40px;border: 1px solid rgba(0, 0, 0, 0.2);padding: 10px;border-radius: 5px;"
              readonly />
          </div>
        </div>

        <div class="vx-row mb-6" :key="key" v-if="value === 'Bank Details'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Bank Details</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-textarea cols="5" rows="7" v-validate="'required'" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed.Bank_Details">
            </vs-textarea>
            <span class="text-danger text-sm" v-show="errors.has('value')">{{ errors.first('value') }}</span>
          </div>
        </div>

        <div class="vx-row mb-6" :key="key"
          v-if="value != 'Category of Products' && value != 'Contract Date' && value != 'Advance Deposit Date' && value != 'Contract No' && value != 'Balance Amount' && value != 'Bank Details' && value != 'Address google coordinates' && value != 'Vendor Address' && value != 'Vendor Contact' && value != 'Advance Deposit'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>{{ value }}</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full vendor_values">
            <vs-input autocomplete="off" class="w-6/12" :data-name="value.toString().replace(/ /g, '_')"
              :name="value.toString().replace(/ /g, '_')" v-model="filedsDrawed[value.toString().replace(/ /g, '_')]" />
          </div>
        </div>
      </template>

      <!-- <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
<span>Product</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
<vs-button color="warning" class="mb-2" @click="popupActivo=true">Add Product+</vs-button>
      </div>
    </div> -->
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
          <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
        </div>
      </div>

      <vs-popup class="holamundo" title="Select Product" :active.sync="popupActivo">
        <vs-table search :data="allProductsByCategory">
          <template slot="thead">
            <!-- <vs-th><input type="checkbox" v-model="checked_all" @change="checked_value()"></vs-th> -->
            <vs-th><vs-checkbox v-model="checked_all" :vs-value="checked_all"
                @change="checked_value()"></vs-checkbox></vs-th>
            <vs-th>Name</vs-th>
            <template v-if="in_house == true">
              <vs-th>Purchase Price</vs-th>
              <vs-th>Sales Price</vs-th>
              <!-- <vs-th>Qty</vs-th> -->
            </template>
            <template v-else>
              <vs-th>Commission</vs-th>
            </template>
          </template>
          <template>
            <vs-tr :key="index" v-for="(products, index) in allProductsByCategory">
              <vs-td>
                <vs-checkbox v-model="products.checked" :vs-value="products.checked"></vs-checkbox>
                <!-- <input type="checkbox" v-model="products.checked"> -->
              </vs-td>
              <vs-td>
                {{ products.name }}
              </vs-td>
              <template v-if="in_house == true">
                <vs-td>
                  <vs-input autocomplete="off" name="purchase_price" v-model="products.purchase_price" />
                </vs-td>
                <vs-td>
                  <vs-input autocomplete="off" name="sales_price" v-model="products.sales_price" />
                </vs-td>
                <!-- <vs-td>
          <vs-input autocomplete="off" name="qty" v-model="products.qty" />
        </vs-td> -->
              </template>
              <template v-else>
                <vs-td>
                  <vs-input autocomplete="off" name="commission" v-model="products.commission" />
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
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  data() {
    return {
      address: "",
      name: "",
      vendor_type_id: "",
      area_id: "",
      comm_type: "",
      status: "1",
      fixed_comm_type: '',
      filedsDrawed: {},
      Address_lat_lng: "",
      comm_value: "",
      special_comm: false,
      in_house: false,
      products: [{
        product_id: "",
        commission: "",
        sales_price: "",
        purchase_price: "",
        qty: "",
      }],
      popupActivo: false,
      json_arr: [],
      allAreas: {},
      allVendorTypes: {},
      VendorTypes: {},
      CategoryProducts: {},
      allProducts: {},
      allProductsByCategory: [],
      checked_all: false,
      checked_val: false,
      serv_ids_exist: [],
      // products_required_error: '',
      fixed_commissions: [
        { value: "Actual", label: 'Actual' },
        { value: "Percent", label: 'Percent' },
      ],
      commissions: [
        { value: "Fixed", label: 'Fixed' },
        { value: "Variable", label: 'Variable' },
      ],
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ],
      configdatePicker: {
        dateFormat: 'Y-m-d',
        // minDate: new Date()
      },

    }
  },
  components: {
    flatPickr,
  },
  updated() {
    this.initLocationSearch();
  },
  mounted() {
    window.checkAndAttachMapScript(this.initLocationSearch);
    this.getVendorType();
    this.getAllAreasData();
    this.getCategoryProducts();
    this.getProducts();
  },
  methods: {
    AdvanceDeposit() {
      let advance_deposit = document.getElementById('advance_deposit').value
      document.getElementById('balance_amount').value = advance_deposit
    },
    initLocationSearch() {

      if (document.getElementById('map')) {
        let self = this,
          autocomplete = new window.google.maps.places.Autocomplete(
            document.getElementById('map'),
            {
              componentRestrictions: { country: "pk" },
              fields: ["geometry"] // Reduce API costs by specifying fields
            }
          );
        // console.log(this.filedsDrawed);
        autocomplete.addListener("place_changed", function (event) {
          let place = autocomplete.getPlace();
          let lat = place.geometry.location.lat();
          let lng = place.geometry.location.lng();
          // console.log(place.geometry.location.lat(),place.geometry.location.lng())
          if (lat && lng) {
            document.getElementById('lat').value = lat
            document.getElementById('lng').value = lng
          }
        }, false);
      }

    },
    getVendorType() {
      axios.get('/api/get_all_vendor_type?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allVendorTypes = result.data.data
        })
    },
    getProducts() {
      axios.get('/api/get_all_product?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allProducts = result.data.data
        })
    },
    getAllAreasData() {
      axios.get('/api/get_all_areas?is_deleted=0&is_active=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allAreas = result.data.data })
    },
    getCategoryProducts() {
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.CategoryProducts = result.data.data
        })
    },
    VendorTypeID(e) {
      axios.get('/api/get_vendor_type_by_id?id=' + e, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          let vendor_type = result.data.data.fields;
          this.VendorTypes = vendor_type.toString().split(",");

          let product_type = result.data.data.fields;
          this.ProductTypesByID = product_type.toString().split(",");
          let d = {}
          $.each(this.ProductTypesByID, function (index, value) {
            d[value.toString().replace(/ /g, '_')] = '';
          });
          this.filedsDrawed = d;
        })
    },
    checked_value() {
      if (this.checked_all == true) {
        for (let index = 0; index < this.allProductsByCategory.length; index++) {
          this.allProductsByCategory[index]['checked'] = true;
        }
      }
      else {
        for (let index = 0; index < this.allProductsByCategory.length; index++) {
          this.allProductsByCategory[index]['checked'] = false;
        }
      }
    },
    fixed_commission_type(value) {
      this.productsByCategory_ID()
    },
    commission_type(value) {
      this.productsByCategory_ID()
    },
    commission_value(value) {
      this.productsByCategory_ID()
    },
    multipleCategory(id) {
      this.allProductsByCategory = []
      this.serv_ids_exist = id
      this.productsByCategory_ID()
    },
    productsByCategory_ID() {
      if (this.serv_ids_exist) {
        for (let index = 0; index < this.serv_ids_exist.length; index++) {
          axios.get('/api/get_all_products_by_category_id?category_id=' + this.serv_ids_exist[index], {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              let product = result.data.data
              // if(this.comm_type !== 'Fixed'){
              for (let index = 0; index < product.length; index++) {
                if (this.comm_type == 'Variable' && this.fixed_comm_type == 'Percent') {
                  product[index]['commission'] = this.comm_value == '' ? 0 : this.comm_value;
                } else {
                  product[index]['commission'] = '0';
                }
                product[index]['sales_price'] = '0';
                product[index]['purchase_price'] = '0';
                product[index]['qty'] = '0';
                if (this.in_house == false) {
                  product[index]['checked'] = true;
                  this.checked_all = true;
                } else {
                  product[index]['checked'] = false;
                  this.checked_all = false;
                }
                Array.prototype.push.apply(this.allProductsByCategory, product)
              }
              const ids = this.allProductsByCategory.map(o => o.id)
              const filtered = this.allProductsByCategory.filter(({ id }, index) => !ids.includes(id, index + 1))
              this.allProductsByCategory = filtered
              this.AddProduct()
              // console.log(this.allProductsByCategory)
              // var filtered_array_intersection = [...new Set(this.allProductsByCategory)]
              // this.allProductsByCategory = filtered_array_intersection
              // }
            })
        }
      }
    },
    AddProduct() {
      this.products = []
      this.$data.json_arr = []

      let product_cat = this.allProductsByCategory
      if (product_cat.length > 0) {
        for (let i = 0; i < product_cat.length; i++) {

          // if(product_cat[i].checked == true){
          let product_value = {
            product_id: product_cat[i].id,
            commission: product_cat[i].commission == "" ? 0 : product_cat[i].commission,
            sales_price: product_cat[i].sales_price == "" ? 0 : product_cat[i].sales_price,
            purchase_price: product_cat[i].purchase_price == "" ? 0 : product_cat[i].purchase_price,
            qty: product_cat[i].qty == "" ? 0 : product_cat[i].qty,
          }

          this.$data.json_arr.push(product_value)
          this.products = this.$data.json_arr
          // console.log(this.products)
          // }
        }
      }
      // this.popupActivo = false
    },
    onSubmit() {
      this.$validator.validateAll().then(result => {
        // if (result) {
        let inputs = $(".vendor_values input");
        let obj = {};
        for (let i = 0; i < inputs.length; i++) {
          delete this.filedsDrawed[i];
        }
        if (this.filedsDrawed.hasOwnProperty("Vendor_Address")) {
          this.filedsDrawed.Vendor_Address = document.getElementById("map").value
          this.filedsDrawed.Address_google_coordinates = document.getElementById('lat').value + ',' + document.getElementById('lng').value
        }
        if (this.filedsDrawed.hasOwnProperty("Advance_Deposit")) {
          this.filedsDrawed.Advance_Deposit = document.getElementById("advance_deposit").value
          this.filedsDrawed.Balance_Amount = document.getElementById('balance_amount').value
        }
        obj = this.filedsDrawed;

        let formData = new FormData();
        formData.append("name", this.name);
        formData.append("vendor_type_id", this.vendor_type_id);
        formData.append("in_house", this.in_house == false ? 0 : 1);
        formData.append("area_id", this.area_id);
        formData.append("status", this.status);

        if (this.in_house == 1) {
          formData.append("comm_type", 'NA');
          formData.append("fixed_comm_type", 'Actual');
          formData.append("comm_value", 0);
          formData.append("special_comm", 0);
        }
        else {
          formData.append("comm_type", this.comm_type);
          formData.append("fixed_comm_type", this.fixed_comm_type ? this.fixed_comm_type : 'Actual');
          formData.append("comm_value", this.comm_value == '' ? 0 : this.comm_value);
          formData.append("special_comm", this.special_comm == false ? 0 : 1);
        }
        if (this.comm_type == 'Fixed') {
          formData.append("special_comm", 0);
        }
        else {
          formData.append("special_comm", this.special_comm == false ? 0 : 1);
        }
        let emptyProducts = []
        formData.append("products", this.allProductsByCategory.length > 0 ? JSON.stringify(this.products) : JSON.stringify(emptyProducts));
        formData.append("fields", JSON.stringify(obj));

        axios.post('/api/create_vendor', formData, {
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
              title: 'Success',
              //text: result.data.message,
              text: "Vendor succesfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
          }, (err) => {
            this.$vs.loading.close()
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Vendor Not Created',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        // }
      })
    },
    clearForm() {
      this.name = "";
      this.vendor_type_id = "";
      this.comm_type = "";
      this.fixed_comm_type = "";
      this.comm_value = "";
      this.special_comm = "";
      this.fields = "";
      this.status = "";
      setTimeout(() => {
        this.errors.clear()
      });
    }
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

.con-vs-popup .vs-popup {
  width: 800px !important;
}

.con-vs-popup .vs-popup .vs-con-input-label {
  width: 70px !important;
}

.vs-con-table .vs-con-tbody .con-vs-checkbox {
  justify-content: flex-start !important;
}
</style>
