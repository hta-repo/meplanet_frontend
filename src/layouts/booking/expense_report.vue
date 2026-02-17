<template>
    <div class="layout--main">
        <nav class="navbar navbar-expand-lg" style="padding: 5px !important;">
            <div class="container-fluid">
                <div class="row pl-2 pr-2" style="width:100%;">
                    <div class="col">
                        <a class="navbar-brand   float-start" href="/">
                            <img src="./../../../public/transparent_logo.png" width="190" height="54" />
                        </a>
                    </div>
                    <div class="col ">
                        <div class="d-flex float-end" style="padding-top: 12px;">
                            <div style="padding-top: 5px;">
                                <span class="pl-2  ">
                                    <img class="pb-1" src="./../../../public/calender.png" width="16" height="16" id="zoom-in" />
                                </span>
                                <span class="pl-2 pr-2"> {{date}}</span> |
                                <span class="pl-2 pb-2 ">
                                    <img class="pb-1" src="./../../../public/clock-light.png" width="16" height="16" id="zoom-in" />
                                </span>
                                <span class="pl-2  pr-10"> {{time}}</span>
                                <!-- <span class="pl-6 pr-2">Light mode on</span> -->
                            </div>
                            <!-- <button type="button" id="light_toggle" class="btn "  @click="setTheme('dark')"
                                style="background-color: transparent;padding:0;border: 0px;float:right">
                                <img src="./../../../public/light-theme.png" width="75" height="35" id="zoom-in" />
                            </button>
                            <button type="button" id="dark_toggle" class="btn " @click="setTheme('light')"
                                style="background-color: transparent;padding:0;display:none;border: 0px;float:right">
                                <img src="./../../../public/dark-theme.png" width="75" height="35" id="zoom-out" />
                            </button> -->
                        </div>
                    </div>
                </div>
            </div>
        </nav>
        <div class="container-fluid mt-2">
            <div class="row">
                <div class="col-md-12">
                    <vx-card>
                        <div class="row pb-4">
                            <div class="col-md-12">
                                <h3 class="exp_report">Jobs Summary Report</h3>
                            </div>
                        </div>
                        <div class="row report_box">
                            <div class="col-md-12" style="padding: 10px 0;background-color: #f37c22;">
                                <div class="row">
                                    <div class="col-md-5">
                                        <h3 class="b_report">Jobs Report</h3>
                                    </div>
                                    <div class="col-md-3">
                                        <label for=""> Date</label>
                                        <!-- <flat-pickr
                                            v-model="date"
                                            placeholder="Select start date"
                                            name="start_date"
                                            :config="configStartDate"
                                            id="start_date"
                                            /> -->
                                            <vx-input-group class="mb-base">
                                                <flat-pickr v-model="start_date" name="booking_date" :config="configdatePicker" id="date" style="float: right;width: 300px;"/>
                                                <template slot="append">
                                                    <div class="append-text btn-addon">
                                                    <vs-button color="warning" @click="getExpenseReport()">Search</vs-button>
                                                    </div>
                                                </template>
                                                </vx-input-group>
                                    </div>
                                    <!-- <div class="col-md-3">
                                        <label for="">End Date</label>
                                        <flat-pickr
                                            v-model="end_date"
                                            placeholder="Select end date"
                                            name="end_date"
                                            :config="configEndDate"
                                            id="end_date"
                                            />
                                    </div> -->
                                </div>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Require Invoicing</h6>
                                <h5>{{req_inv}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Invoiced</h6>
                                <h5>{{invoiced}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Total jobs to date</h6>
                                <h5>{{total_jobs_to_date}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Jobs Logged</h6>
                                <h5>{{total_outstanding_jobs}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Jobs Completed</h6>
                                <h5>{{jobs_completed}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Outstanding Jobs vs Completed Jobs</h6>
                                <h5>{{total_outstanding_jobs}}/{{jobs_completed}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Admin Panel - Customers</h6>
                                <h5>{{customer_count}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Suspended</h6>
                                <h5>{{jobs_suspended}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Admin Panel - Assets</h6>
                                <h5>{{asset_count}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>One Time Jobs</h6>
                                <h5>{{one_time_job}}</h5>
                            </div>
                            <div class="col-md-3 widget">
                                <h6>Recurring Jobs</h6>
                                <h5>{{recurring_jobs}}</h5>
                            </div>
                        </div>
                    </vx-card>
                </div>
            </div>
        </div>
    </div>

</template>

<script>

import axios from './../../axios.js'
import $ from 'jquery'
import store from "../../store/store.js";
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import moment from 'moment'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import VxCard from '@/components/vx-card/VxCard.vue'
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";

export default {
    components: {
        VxCard,
        flatPickr
    },
    data() {
        return {
            asset_count : 0,
            customer_count : 0,
            invoiced : 0,
            jobs_completed : 0,
            jobs_suspended : 0,
            one_time_job : 0,
            req_inv : 0,
            recurring_jobs : 0,
            total_jobs_to_date : 0,
            total_outstanding_jobs : 0,
            week_start:moment().startOf('week').format('DD-MM-YYYY'),
            week_end:moment().endOf('week').format('DD-MM-YYYY'),
            configdatePicker: {
                // minDate: new Date(),
                mode: "range",
                dateFormat: "d-m-Y",
                defaultDate: [moment().startOf('week').toDate(),moment().endOf('week').toDate()],
                onChange: ([start, end]) => {
                    if (start && end) {
                        this.week_start = moment(start).format('DD-MM-YYYY')
                        this.week_end = moment(end).format('DD-MM-YYYY')
                        
                    }
                }
            },
            date: "",
            time: "",
            start_date: '',
            end_date: '',
        }
    },
    created() {
        setInterval(this.getNow, 1000);
        this.getExpenseReport()
    },
    computed: {
        currentRouteName() {
            return this.$route.name;
        }
    },
    methods: {
        getData() {
            const val =localStorage.getItem("theme")
            if(this.currentRouteName == 'expense'){
                this.setTheme(val);
            }
        },
        setTheme(val) { 
            if(val=='dark'){
                $('#dark_toggle').css('display', 'block')
                $('#light_toggle').css('overflow', 'hidden')
                $('#light_toggle').css('display', 'none')
                $('body').addClass('theme-dark');
            }else{
                $('#light_toggle').css('display', 'block')
                $('#dark_toggle').css('overflow', 'hidden')
                $('#dark_toggle').css('display', 'none')
                $('body').removeClass('theme-dark');
            }
            localStorage.setItem("theme", val || false)
        },
        getNow: function () {
            const today = new Date();
            this.date = moment(today).format('ddd, d MMM YYYY');
            this.time = moment(today).format('hh:mm A');
        },
        getExpenseReport(){
            this.$vs.loading()
            var url = '/api/get_dashboard_report?week_start='+this.week_start+'&week_end='+this.week_end;
            axios.get(url, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization' : "Bearer "+store.state.authToken
                }
            })
            .then((result) => {
                    this.$vs.loading.close()
                    this.asset_count = result.data.data.asset_count
                    this.customer_count = result.data.data.customer_count
                    this.invoiced = result.data.data.invoiced
                    this.jobs_completed = result.data.data.jobs_completed
                    this.jobs_suspended = result.data.data.jobs_suspended
                    this.one_time_job = result.data.data.one_time_job
                    this.recurring_jobs = result.data.data.recurring_jobs
                    this.req_inv = result.data.data.req_inv
                    this.total_jobs_to_date = result.data.data.total_jobs_to_date
                    this.total_outstanding_jobs = result.data.data.total_outstanding_jobs
                }, (err) => {
                    this.$vs.loading.close()
                    this.$vs.notify({
                        time: 2500,
                        title: 'Error',
                        text:  'Error in fetching data.',
                        iconPack: 'feather',
                        icon: 'icon-alert-circle',
                        color: 'danger'
                    })
                })
            },
        }
}
</script>

<style scoped>
    .flatpickr-input{
        width: 100% !important;;
    }
    body,h1,h2,h3,h4,h5,h6,a,p,ul,li,ol,label{
        font-family: "Montserrat", Helvetica, Arial, sans-serif;
    }
    .report_box{
        border: 2px solid #f37c22;
    }
    .exp_report{
        color: #f37c22;
        font-weight: bold;
        text-decoration: underline;
    }
    .b_report{
        color: white;
        font-weight: bold;
        font-size: 30px;
        padding-top: 3%;
        padding-left: 3%;
    }
    .widget{
        background-color: #fff6f6;
        padding-top: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid #c0bcbc;
        border-right: 1px solid #c0bcbc;
        text-align: center;
    }
    .widget h6{
        color: #111827;
        font-weight: bold;
        font-size: 16px;
    }
    .widget h5{
        color: #023985;
        font-weight: bold;
        padding-top: 10px;
        font-size: 32px;
    }
    label{
        color: white;
        font-weight: bold;
    }
    .vx-card .vx-card__collapsible-content .vx-card__body {
        padding: 1rem 1.5rem 1rem 1.5rem;
    }
</style>
