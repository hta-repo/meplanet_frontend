<!-- =========================================================================================
    File Name: Invoice.vue
    Description: Invoice Page
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
      Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->


<template>
    <div id="invoice-page">

        <div class="flex flex-wrap items-center justify-between">
          <vx-input-group class="mb-base mr-3">
            <vs-input autocomplete="off" v-model="mailTo" placeholder="Email" />

            <template slot="append">
              <div class="append-text btn-addon">
                <vs-button type="border" @click="mailTo = ''" class="whitespace-no-wrap">Send Invoice</vs-button>
              </div>
            </template>
          </vx-input-group>
          <div class="flex items-center">
            <!-- <vs-button class="mb-base mr-3" type="border" icon-pack="feather" icon="icon icon-download">Download</vs-button> -->
            <vs-button class="mb-base mr-3" icon-pack="feather" icon="icon icon-file" @click="printInvoice">Print</vs-button>
          </div>
        </div>

        <vx-card id="invoice-container">

            <!-- INVOICE METADATA -->
            <div class="vx-row leading-loose p-base">
                <div class="vx-col w-1/2 mt-base">
                    <img width="200px" src="@/assets/images/logo/logo.png" alt="vuexy-logo">
                </div>
                <div class="vx-col w-1/2 text-right">
                    <h1>Invoice</h1>
                    <div class="invoice__invoice-detail mt-6">
                        <h6 class="display-inline-block">JOB ID: </h6>
                        <p class="underline display-inline-block"> {{ booking.orders.order_id }}</p> <br>
                        <h6 class="display-inline-block">INVOICE# : </h6>
                        <p class="underline display-inline-block"> {{ booking.orders.order_id }}</p> <br>
                        <h6 class="mt-4 display-inline-block">INVOICE DATE : </h6>
                        <p class="underline display-inline-block">{{ booking.orders.created_at | date(true) }}</p> <br>
                        <h6 class="mt-4 display-inline-block">PNTN : </h6>
                        <p class="underline display-inline-block"> 7308759-3</p> <br>
                        <h6 class="mt-4 display-inline-block">NTN : </h6>
                        <p class="underline display-inline-block"> 7308759-3</p> <br>
                    </div>
                </div>
                <div class="vx-col w-1/2 mt-12">
                    <h5>CUSTOMER DETAILS</h5>
                    <div class="invoice__recipient-info my-4">
                        <p>{{ booking.user.full_name }}</p>
                        <p>{{ booking.location }}, {{booking.country}}</p>
                    </div>
                    <div class="invoice__recipient-contact ">
                        <p class="flex items-center">
                            <feather-icon icon="MailIcon" svgClasses="h-4 w-4"></feather-icon>
                            <span class="ml-2">{{ booking.user.email }}</span>
                        </p>
                        <p class="flex items-center">
                            <feather-icon icon="PhoneIcon" svgClasses="h-4 w-4"></feather-icon>
                            <span class="ml-2">{{ booking.phone ? booking.phone : booking.user.phone }}</span>
                        </p>
                    </div>
                </div>
                <div class="vx-col w-1/2 mt-base text-right mt-12">
                    <h5>MEPLANET</h5>
                    <div class="invoice__company-info my-4">
                        <p>Shadman</p>
                        <p>Lahore, Pakistan</p>
                        <p>54000</p>
                    </div>
                    <div class="invoice__company-contact">
                        <p class="flex items-center justify-end">
                            <feather-icon icon="MailIcon" svgClasses="h-4 w-4"></feather-icon>
                            <span class="ml-2">mail@meplanet.com</span>
                        </p>
                        <p class="flex items-center justify-end">
                            <feather-icon icon="PhoneIcon" svgClasses="h-4 w-4"></feather-icon>
                            <span class="ml-2">+92 333 741 8552</span>
                        </p>
                    </div>

                </div>
            </div>

            <!-- INVOICE CONTENT -->
            <div class="p-base">
                <!-- INVOICE TASKS TABLE -->
                <vs-table hoverFlat :data="booking.bookingservices">
                    <!-- HEADER -->
                    <template >
                        <vs-th class="pointer-events-none">Service Name</vs-th>
                        <vs-th class="pointer-events-none">Quantity</vs-th>
                        <vs-th class="pointer-events-none">Rate per unit</vs-th>
                        <vs-th class="pointer-events-none">AMOUNT</vs-th>
                    </template>

                    <!-- DATA -->
                    <template >
                        <vs-tr v-for="(item, index) in booking.bookingservices">
                            <vs-td >{{ item.service.name }}</vs-td>
                            <vs-td >{{ item.quantity }}</vs-td>
                            <vs-td >{{ item.service.charges }}</vs-td>
                            <vs-td >{{ item.quantity*item.service.charges }} Rs</vs-td>
                        </vs-tr>
                    </template>
                </vs-table>

                <!-- INVOICE SUMMARY TABLE -->
                <vs-table hoverFlat class="w-1/2 ml-auto mt-4" :data="booking.bookingservices">
                    <vs-tr>
                        <vs-th class="pointer-events-none">SUBTOTAL</vs-th>
                        <vs-td>{{ subtotal }} Rs</vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-th class="pointer-events-none">Visit Charges</vs-th>
                        <vs-td>{{ booking.area.charges }} Rs</vs-td>
                    </vs-tr>
                    <vs-tr>
                        <vs-th class="pointer-events-none">TOTAL</vs-th>
                        <vs-td>{{ total }} Rs</vs-td>
                    </vs-tr>
                </vs-table>
            </div>
        </vx-card>
    </div>
</template>

<script>

import axios from './../../axios.js'
import store from './../../store/store.js'

export default{
  data () {
    return {
      booking:{},
      subtotal:0,
      total:0,
    }
  },
  computed: {

  },
  methods: {
    printInvoice () {
      window.print()
    },
    getBookingById(){
      axios.get('/api/get_booking_by_id?id='+this.$route.params.id  ,{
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
      }, (err) => {
      })
    },
    invoiceCal(){
        this.booking.bookingservices.forEach( (value) => {
            this.subtotal += value.quantity*value.service.charges
        })
    }
  },
  mounted () {
    this.getBookingById()
    this.$emit('setAppClasses', 'invoice-page')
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
