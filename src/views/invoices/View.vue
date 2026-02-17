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
        <vs-button
          class="mb-base mr-3"
          icon-pack="feather"
          icon="icon icon-file"
          @click="printInvoice"
          >Print</vs-button
        >
      </div>
    </div>

    <vx-card id="invoice-container" style="">
      <!-- INVOICE METADATA -->
      <div class="vx-row leading-loose p-base">
        <div class="vx-col w-1/2 mt-base">
          <img
            width="200px"
            src="@/assets/images/logo/logo.png"
            alt="vuexy-logo"
          />
        </div>
        <div class="vx-col w-1/2 mt-rigth">
          <img
            id="arar-logo"
            width="200px"
            src="@/assets/images/logo/ARAR-Innovations.png"
            alt="vuexy-logo"
            style="float: right; margin-top: 2.2rem"
          />
        </div>
        <div class="vx-col w-1/2 mt-12">
          <h5>CUSTOMER DETAILS</h5>
          <div class="invoice__recipient-contact mt-6">
            <h6 class="display-inline-block">Name :</h6>
            <p class="underline display-inline-block">
              {{ booking.user.full_name }}
            </p>
            <br />
            <h6 class="display-inline-block">Phone :</h6>
            <p class="underline display-inline-block">
              {{ booking.phone ? booking.phone : booking.user.phone }}
            </p>
            <br />
            <h6 class="mt-4 display-inline-block">Address :</h6>
            <p class="underline display-inline-block">
              {{ booking.location }}, {{ booking.country }}
            </p>
            <br />
            <h6 class="mt-4 display-inline-block">CNIC/NTN :</h6>
            <p class="underline display-inline-block"></p>
            <br />
          </div>
        </div>
        <div class="vx-col w-1/2 mt-base text-right mt-12">
          <h5>Invoice DETAILS</h5>
          <div class="invoice__invoice-detail mt-6 text-right">
            <h6 class="display-inline-block">JOB ID:</h6>
            <p class="underline display-inline-block">
              {{ booking.orders.order_id }}
            </p>
            <br />
            <h6 class="display-inline-block">INVOICE# :</h6>
            <p class="underline display-inline-block">
              {{ booking.orders.order_id }}
            </p>
            <br />
            <h6 class="mt-4 display-inline-block">INVOICE DATE :</h6>
            <p class="underline display-inline-block">
              {{ dateFormat(booking.orders.created_at) }}
            </p>
            <br />
            <h6 class="mt-4 display-inline-block">PNTN :</h6>
            <p class="underline display-inline-block">7308759-3</p>
            <br />
            <h6 class="mt-4 display-inline-block">NTN :</h6>
            <p class="underline display-inline-block">7308759-3</p>
            <br />
          </div>
        </div>
      </div>

      <!-- INVOICE CONTENT -->
      <div class="p-base invoice-table-view">
        <!-- INVOICE TASKS TABLE -->
        <vs-table hoverFlat noDataText="">
          <!-- HEADER -->
          <template>
            <vs-th class="pointer-events-none">Service Name</vs-th>
            <vs-th class="pointer-events-none">Quantity</vs-th>
            <vs-th class="pointer-events-none">Rate per unit</vs-th>
            <vs-th class="pointer-events-none">AMOUNT</vs-th>
          </template>

          <!-- DATA -->
          <template
            v-if="booking.bookingservices && booking.bookingservices.length"
          >
            <vs-tr v-for="(item, index) in booking.bookingservices">
              <vs-td>{{ item.service.name }}</vs-td>
              <vs-td>{{ item.quantity }}</vs-td>
              <vs-td
                >{{ item.service.charges }} /
                {{ item.service.uom ? item.service.uom.unit : "unit" }}</vs-td
              >
              <vs-td>{{ item.quantity * item.service.charges }} Rs</vs-td>
            </vs-tr>
          </template>
        </vs-table>
      </div>
      <div
        style="
          visibility: visible !important;
          page-break-inside: avoid;
          page-break-after: always;
        "
      ></div>
      <div class="nobreaktable">
        <!-- INVOICE SUMMARY TABLE -->
        <vs-table hoverFlat noDataText="" class="w-1/2 ml-auto mt-4">
          <vs-tr
            v-if="booking.bookingservices && booking.bookingservices.length"
          >
            <vs-th class="pointer-events-none">SUBTOTAL</vs-th>
            <vs-td>{{ subtotal }} Rs</vs-td>
          </vs-tr>
          <vs-tr>
            <vs-th class="pointer-events-none">Visit Charges</vs-th>
            <vs-td>{{ booking.area.charges }} Rs</vs-td>
          </vs-tr>
          <vs-tr v-if="booking.orders.discount">
            <vs-th class="pointer-events-none">{{ discount_name }}</vs-th>
            <vs-td>{{ discount_value }}</vs-td>
          </vs-tr>
          <vs-tr v-if="booking.orders.configs">
            <vs-th class="pointer-events-none">{{ tax_name }}</vs-th>
            <vs-td>{{ tax_value }}</vs-td>
          </vs-tr>
          <vs-tr>
            <vs-th class="pointer-events-none">TOTAL</vs-th>
            <vs-td>{{ total }} Rs</vs-td>
          </vs-tr>
        </vs-table>
        <div class="vx-row leading-loose p-base">
          <div class="vx-col w-1/2 mt-12">
            <div class="invoice__recipient-contact mt-6">
              <h6 class="display-inline-block">Phone :</h6>
              <p class="display-inline-block">111-000-637</p>
              <br />
              <h6 class="display-inline-block">Mobile :</h6>
              <p class="display-inline-block">+92-4235970690</p>
              <br />
              <h6 class="mt-4 display-inline-block">Email :</h6>
              <p class="display-inline-block">info@meplanetplus.com</p>
              <br />
              <h6 class="mt-4 display-inline-block">Website :</h6>
              <p class="display-inline-block">www.meplanetplus.com</p>
              <br />
              <h6 class="mt-4 display-inline-block">Address :</h6>
              <p class="display-inline-block">
                140-A, Shadman 2 , Lahore, Punjab
              </p>
            </div>
          </div>
          <div class="vx-col w-1/2 mt-base text-center mt-12">
            <div class="invoice__invoice-detail" style="margin-top: 112px">
              <p class="underline display-inline-block">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </p>
              <br />
              <h6 class="mt-4 display-inline-block">Account</h6>
            </div>
          </div>
        </div>

        <div class="vx-row leading-loose p-base">
          <h4>THANK YOU FOR YOUR BUSINESS !</h4>
        </div>
      </div>
    </vx-card>
  </div>
</template>

<script>
import axios from "./../../axios.js";
import store from "./../../store/store.js";
import moment from "moment";

export default {
  data() {
    return {
      booking: {
        user: {},
        area: {},
        orders: {},
      },
      subtotal: 0,
      total: 0,
      tax_id: "",
      tax_value: "",
      tax_name: "",
      discount_id: "",
      discount_value: "",
      discount_name: "",
    };
  },
  computed: {},
  methods: {
    dateFormat(value) {
      return moment(String(value)).format("MMMM-DD-YYYY");
    },
    printInvoice() {
      window.print();
    },
    printFromUrl() {
      if (this.$route.query.print == "invoice") this.printInvoice();
    },
   async getBookingById() {
     await axios
        .get("/api/get_booking_by_id?id=" + this.$route.params.id, {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + store.state.authToken,
          },
        })
        .then(
          (result) => {
            this.booking = result.data.data;
            this.invoiceCal();
            this.total =
              parseFloat(this.subtotal) + parseFloat(this.booking.area.charges);
            if (this.booking.orders.discount) {
              this.discount_id = this.booking.orders.discount.id;
              this.discount_name = this.booking.orders.discount.name;
              if (this.booking.orders.discount.is_percentage == 1) {
                this.discount_value = this.booking.orders.discount.value + "%";
                let discount =
                  (parseFloat(this.discount_value) / parseFloat(100)) *
                  parseFloat(this.total);
                this.total = this.total - discount;
              } else {
                this.discount_value = this.booking.orders.discount.value;
                let discount =
                  (parseFloat(this.discount_value) / parseFloat(100)) *
                  parseFloat(this.total);
                this.total = this.total - parseFloat(this.discount_value);
              }
            }
            if (this.booking.orders.configs) {
              this.tax_id = this.booking.orders.configs.id;
              this.tax_name = this.booking.orders.configs.name;
              this.tax_value = this.booking.orders.configs.value + "%";
              let tax =
                (parseFloat(this.tax_value) / parseFloat(100)) *
                parseFloat(this.total);
              this.total = tax + this.total;
            }
          },
          (err) => {}
        );
        this.printFromUrl();
    },
    invoiceCal() {
      this.booking.bookingservices.forEach((value) => {
        this.subtotal += value.quantity * value.service.charges;
      });
    },
  },
 mounted() {
     this.getBookingById();
    
    this.$emit("setAppClasses", "invoice-page");
  },
};
</script>

<style lang="scss">
@media print {
  .nobreaktable {
    page-break-inside: avoid;
  }
  .pagebreak {
    break-after: page;
  }
  html,
  body {
    height: 100%;
  }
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
    #invoice-container {
      border: 1px solid black !important;
    }
    #invoice-container,
    #invoice-container * {
      visibility: visible;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
    }
    #arar-logo {
      margin-top: 0rem !important;
    }
    #invoice-container {
      position: absolute;
      left: 0;
      top: 0;
      box-shadow: none;
      font-size: 12px;
      .p-base {
        padding: 1.25rem 1.2rem !important;
      }
      .vx-card__body {
        padding-top: 0;
        padding-bottom: 0;
      }
    }
  }
}

@page {
  size: a4;
}
.display-inline-block {
  display: inline-block;
}
</style>
