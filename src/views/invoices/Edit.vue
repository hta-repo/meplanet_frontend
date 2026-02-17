<!-- =========================================================================================
    File Name: Invoice.vue
    Description: Invoice Page
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
      Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->


<template>
    <div id="invoice-page" style="">

        <div class="flex flex-wrap items-center justify-between">
          <!-- <vx-input-group class="mb-base mr-3">
            <vs-input autocomplete="off" v-model="mailTo" placeholder="Email" />

            <template slot="append">
              <div class="append-text btn-addon">
                <vs-button type="border" @click="mailTo = ''" class="whitespace-no-wrap">Send Invoice</vs-button>
              </div>
            </template>
          </vx-input-group> -->
          <div class="flex items-center">
            <!-- <vs-button class="mb-base mr-3" type="border" icon-pack="feather" icon="icon icon-download">Download</vs-button> -->
            <router-link :to="'/invoices/view/' + $route.params.id +'?print=invoice'"><vs-button class="mb-base mr-3" icon-pack="feather" icon="icon icon-file" >Print</vs-button></router-link>
          </div>
        </div>

        <vx-card id="invoice-container" style="">

            <!-- INVOICE METADATA -->
            <div class="vx-row leading-loose p-base">
                <div class="vx-col w-1/2 mt-base">
                    <img width="200px" src="@/assets/images/logo/logo.png" alt="vuexy-logo">
                </div>
                <div class="vx-col w-1/2 mt-rigth">
                    <img width="200px" src="@/assets/images/logo/ARAR-Innovations.png" alt="vuexy-logo" style="float: right; margin-top: 2.2rem !important;">
                </div>
                <div class="vx-col w-1/2 mt-12">
                    <h5>CUSTOMER DETAILS</h5>
                    <div class="invoice__recipient-contact mt-6">
                        <h6 class="display-inline-block">Name : </h6>
                        <p class="underline display-inline-block"> {{ booking.user ? booking.user.full_name : "" }}</p> <br>
                        <h6 class="display-inline-block">Phone : </h6>
                        <p class="underline display-inline-block"> {{ booking.phone ? booking.phone : booking.user.phone }}</p> <br>
                        <h6 class="mt-4 display-inline-block">Address : </h6>
                        <p class="underline display-inline-block">{{ booking.location }}, {{booking.country}}</p> <br>
                        <h6 class="mt-4 display-inline-block">CNIC/NTN : </h6>
                        <p class="underline display-inline-block"> </p> <br>
                    </div>
                </div>
                <div class="vx-col w-1/2 mt-base text-right mt-12">
                    <h5>Invoice DETAILS</h5>
                    <div class="invoice__invoice-detail mt-6 text-right">
                        <h6 class="display-inline-block">JOB ID: </h6>
                        <p class="underline display-inline-block"> {{ booking.orders.order_id }}</p> <br>
                        <h6 class="display-inline-block">INVOICE# : </h6>
                        <p class="underline display-inline-block"> {{ booking.orders.order_id }}</p> <br>
                        <h6 class="mt-4 display-inline-block">INVOICE DATE : </h6>
                        <p class="underline display-inline-block">{{dateFormat(booking.orders.created_at)}}</p> <br>
                        <h6 class="mt-4 display-inline-block">PNTN : </h6>
                        <p class="underline display-inline-block"> 7308759-3</p> <br>
                        <h6 class="mt-4 display-inline-block">NTN : </h6>
                        <p class="underline display-inline-block"> 7308759-3</p> <br>
                    </div>

                </div>
            </div>

            <!-- INVOICE CONTENT -->
            <div class="p-base">
                <!-- INVOICE TASKS TABLE -->
                <vs-table hoverFlat >
                    <!-- HEADER -->
                    <template >
                        <vs-th class="pointer-events-none">Service Name</vs-th>
                        <vs-th class="pointer-events-none">Quantity</vs-th>
                        <vs-th class="pointer-events-none">Rate per unit</vs-th>
                        <vs-th class="pointer-events-none">AMOUNT</vs-th>
                    </template>

                    <!-- DATA -->
                    <template v-if="booking.bookingservices && booking.bookingservices.length">
                        <vs-tr v-for="(item, index) in booking.bookingservices">
                            <vs-td >{{ item.service.name }}</vs-td>
                            <vs-td >{{ item.quantity }}</vs-td>
                            <vs-td >{{ item.service.charges }} / {{ item.service.uom ? item.service.uom.unit : 'unit' }}</vs-td>
                            <vs-td >{{ item.quantity*item.service.charges }} Rs</vs-td>
                        </vs-tr>
                    </template>
                </vs-table>

                <!-- INVOICE SUMMARY TABLE -->
                <vs-table hoverFlat   noDataText="" class="w-1/2 ml-auto mt-4">
                    <vs-tr>
                        <vs-th class="pointer-events-none">SUBTOTAL</vs-th>
                        <vs-td>{{ subtotal }} Rs</vs-td>
                        <vs-td></vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-th class="pointer-events-none">Visit Charges</vs-th>
                        <vs-td>{{ booking.area.charges }} Rs</vs-td>
                        <vs-td></vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-td class="">
                            <vs-select  v-model="discount_id" placeholder="Select Discount" @change="changeDiscount($event)">
                              <vs-select-item key="none" value="none"  text="None"/>
                              <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="item,index in discountList" />
                            </vs-select>
                        </vs-td>
                        <vs-td class="">
                            <vs-input autocomplete="off" class="" v-model="discount_value" readonly/>
                        </vs-td>
                        <vs-td>
                            <vs-button   @click="updateInvoiceDiscount">Add Discount</vs-button>   
                        </vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-td class="">
                            <vs-select  v-model="tax_id" placeholder="Select Tax" @change="changeTax($event)">
                              <vs-select-item key="none" value="none"  text="None"/>
                              <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="item,index in taxList" />
                            </vs-select>
                        </vs-td>
                        <vs-td class="">
                            <vs-input autocomplete="off" class="" v-model="tax_value" readonly/>
                        </vs-td>
                        <vs-td>
                            <vs-button   @click="updateInvoice">Add Tax</vs-button>   
                        </vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-th class="pointer-events-none">TOTAL</vs-th>
                        <vs-td>{{ total }} Rs</vs-td>
                        <vs-td></vs-td>
                    </vs-tr>
                </vs-table>
            </div>

            <!-- <div class="vx-row leading-loose p-base">
                <div class="vx-col w-1/2 mt-base text-right mt-12">
                    <vs-button class="mb-base mr-3" icon-pack="feather" icon="icon icon-file" @click="updateInvoice">Update</vs-button>
                </div>
            </div> -->
        </vx-card>
    </div>
</template>

<script>

import axios from './../../axios.js'
import store from './../../store/store.js'
import moment from 'moment'

export default{
  data () {
    return {
      booking:{
        user : {},
        area : {},
        orders : {}
      },
      tax_value:"",
      discount_value:"",
      subtotal:0,
      total:0,
      taxList:[],
      discountList:[],
      discount_id:"",
      tax_id:""
    }
  },
  mounted () {
    this.getBookingById()
    this.getAllTax()
    this.getAllDiscount()
    this.$emit('setAppClasses', 'invoice-page')
  },
  methods: {
    dateFormat(value){
      return moment(String(value)).format('MMMM-DD-YYYY')
    },
    printInvoice () {
      window.print()
    },
    changeTax(id){
      console.log(id)
        this.taxList.forEach((value,index)=>{
            if(value.id == id){
                this.tax_value = value.value+" %"
            }
        });
        if(id == "none"){
          this.tax_value = 0;
        }
        console.log(this.tax_value);
        this.total = parseFloat(this.subtotal) + parseFloat(this.booking.area.charges);
        console.log(this.total);
        if(this.discount_id && this.discount_id != "none"){
            let selected_dis = {}
            this.discountList.forEach((value_d,index)=>{
                if(value_d.id == this.discount_id && this.discount_id != "none"){
                  selected_dis = value_d;
                  if(value_d.is_percentage == 1)
                    this.discount_value = value_d.value+" %"
                  else
                    this.discount_value = value_d.value
                    
                }else if(this.discount_id == "none"){
                  this.discount_value = 0;
                }
            });
            let discount = 0;
            if(selected_dis.is_percentage == 1){
              discount = (parseFloat(this.discount_value) / parseFloat(100)) * parseFloat(this.total);
              this.total =this.total - discount;
            }else{
              discount = parseFloat(this.discount_value);
              this.total =this.total - discount;
            }
            // let discount = (parseFloat(this.discount_value) / parseFloat(100)) * parseFloat(this.total);
            // this.total =this.total - discount;
        }
        console.log(this.total);
        if(this.tax_id && id != "none"){
            let tax = (parseFloat(this.tax_value) / parseFloat(100)) * parseFloat(this.total);
            console.log(parseFloat(this.tax_value));
            console.log(tax);
            this.total = tax + this.total;
        }
        console.log(this.total);
        this.total = Number((this.total).toFixed(2)); 
    },
    changeDiscount(id){
      console.log(id)
        let selected_dis = {}
        this.discountList.forEach((value,index)=>{
            if(value.id == id && id != "none"){
              selected_dis = value;
              if(value.is_percentage == 1)
                this.discount_value = value.value+" %"
              else
                this.discount_value = value.value
                
            }else if(id == "none"){
              this.discount_value = 0;
            }
        });
        this.total = parseFloat(this.subtotal) + parseFloat(this.booking.area.charges);
        if(this.discount_id && id != "none"){
            let discount = 0;
            if(selected_dis.is_percentage == 1){
              discount = (parseFloat(this.discount_value) / parseFloat(100)) * parseFloat(this.total);
              this.total =this.total - discount;
            }else{
              discount = parseFloat(this.discount_value);
              this.total =this.total - discount;
            }
            
        }  
        if(this.tax_id  && this.tax_id != "none"){
            let tax = (parseFloat(this.tax_value) / parseFloat(100)) * parseFloat(this.total);
            this.total = tax + this.total;
        }
              
        this.total = Number((this.total).toFixed(2));
    },
    getAllTax(){
        axios.get('/api/get_system_configuration_by_unique_name?unique_name=tax&is_active=1'  ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {        
        this.taxList = result.data.data
      }, (err) => {})
    },
    getAllDiscount(){
        axios.get('/api/get_system_configuration_by_unique_name?unique_name=discount&is_active=1'  ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {        
        this.discountList = result.data.data
      }, (err) => {})
    },
    getBookingById(){
      axios.get('/api/get_booking_by_id?id='+this.$route.params.id ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {        
        this.booking = result.data.data
        this.invoiceCal()
        this.total = parseFloat(this.subtotal) + parseFloat(this.booking.area.charges)
        if(this.booking.orders.configs){
            this.tax_id = this.booking.orders.configs.id;
            this.tax_value = this.booking.orders.configs.value+"%";
            let tax = (parseFloat(this.tax_value) / parseFloat(100)) * parseFloat(this.total);
            this.total = tax + this.total;
        }
        if(this.booking.orders.discount){
            let discount = 0;
            this.discount_id = this.booking.orders.discount.id;
            
            if(this.booking.orders.discount.is_percentage == 1){
              this.discount_value = this.booking.orders.discount.value+"%";
               discount = (parseFloat(this.discount_value) / parseFloat(100)) * parseFloat(this.total);
            }else{
              this.discount_value = this.booking.orders.discount.value;
               discount = parseFloat(this.discount_value);
            }
            
            this.total = this.total - discount;
            
        }
        this.total = Number((this.total).toFixed(2));
      }, (err) => {})
    },
    invoiceCal(){
        this.booking.bookingservices.forEach( (value) => {
            this.subtotal += value.quantity*value.service.charges
        })
    },
    updateInvoice(){
        let formData = new FormData();
        formData.append("id", this.booking.orders.id);
        if(this.tax_id != "none"){
          formData.append("config_id", this.tax_id);
          formData.append("config_value", this.tax_value);
        }else{
          formData.append("config_id", 0);
          formData.append("config_value", 0);
        }
        

        axios.post('/api/update_order_configs', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
        })
        .then((result) => {
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Tax succesfully Added",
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
    updateInvoiceDiscount(){
        let formData = new FormData();
        formData.append("id", this.booking.orders.id);
        if(this.discount_id != "none")
          formData.append("discount_id", this.discount_id);
        else
          formData.append("discount_id", 0);

        axios.post('/api/update_order_configs', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
        })
        .then((result) => {
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Discount succesfully Added",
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
    }
  }
}
</script>

<style lang="scss">
@media print {
  .invoice-page {
    * {
      visibility: hidden;
    }

    #content-area {
      margin: 0 !important;
    }

    .vs-con-table {
      .vs-con-tbody {
        overflow: hidden !important;
      }
    }

    #invoice-container,
    #invoice-container * {
      visibility: visible;
    }
    #invoice-container {
      position: absolute;
      left: 0;
      top: 0;
      box-shadow: none;
      size: 12pt;
    }
  }
}

@page {
  size: auto;
}
.display-inline-block{
    display : inline-block;
}
</style>
