<template>
    <div class="layout--main">
        <nav class="navbar navbar-expand-lg" style="padding: 5px !important;">
            <div class="container-fluid">
                <div class="row pl-2 pr-2" style="width:100%;">
                    <div class="col  ">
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

                                <span class="pl-6 pr-2">Light mode on</span>
                            </div>

                            <button type="button" id="light_toggle" class="btn "  @click="setTheme('dark')"
                                style="background-color: transparent;padding:0;border: 0px;float:right">
                                <img src="./../../../public/light-theme.png" width="75" height="35" id="zoom-in" />
                            </button>
                            <button type="button" id="dark_toggle" class="btn " @click="setTheme('light')"
                                style="background-color: transparent;padding:0;display:none;border: 0px;float:right">
                                <img src="./../../../public/dark-theme.png" width="75" height="35" id="zoom-out" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
        <div class="container-fluid pt-3 pb-5">
            <div class="row" style="margin-left: 2px;">
                <div class=" col-8">
                    <div class="row">
                        <div class="col-12">
                            <vx-card title="Today Statistics" class="pt-2 pb-2">
                                <div class="row">
                                    <div class="col todayStats">
                                        <div class="stat">
                                            <span class="h5"> Total teams in action</span>
                                            <div class="mt-4">
                                                <div class="h2"> {{ Number(team_count_today).toFixed(2) }}</div>
                                                <img class="float-right mt-1" src="./../../../public/teams.png" width="40"
                                                    height="40" />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col todayStats">
                                        <div class="stat">
                                            <span class="h5"> Total queries for today</span>
                                            <div class="mt-4">
                                                <div class="h2">{{Number(query_count_today).toFixed(2)}}</div>
                                                <img class="float-right mt-1" src="./../../../public/question.png" width="40"
                                                    height="40" />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col todayStats">
                                        <div class="stat">
                                            <span class="h5"> Job's completed today</span>
                                            <div class="mt-4">
                                                <div class="h2">{{Number(jobs_completed_count_today).toFixed(2)}}</div>
                                                <img class="float-right mt-1" src="./../../../public/completed.png" width="40"
                                                    height="40" />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col todayStats">
                                        <div class="stat">
                                            <span class="h5">Cash collected</span>
                                            <div class="mt-4">
                                                <span class="float-start h2">{{Number(cash_collected_today).toFixed(2)}}</span>
                                                <span class="float-start">PKR</span>
                                                <img class="float-end mt-12" src="./../../../public/cash.png" width="40"
                                                    height="35" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </vx-card>
                        </div>
                        <div class="row" style="padding-top: 15px;padding-right: 0px;">
                            <div class="col-7">
                                <vx-card title="Job's Weekly Status" maxHeight="350px">
                                    <div id="Jobschart">
                                        <VueApexCharts v-if="jobsSeries" type="bar" height="350px"
                                            :options="jobsChartOptions" :series="jobsSeries" key="Jobscharts">
                                        </VueApexCharts>
                                    </div>
                                </vx-card>
                            </div>
                            <div class="col-5" style="padding-right: 0px;">
                                <vx-card title="This Week Services Statistics" maxHeight="300px">
                                    <div id="ServicesChart">
                                        <VueApexCharts type="donut" height="300px" :options="serviceChartOptions"
                                            :series="serviceSeries" key="ServicesCharts"></VueApexCharts>
                                    </div>
                                </vx-card>
                            </div>
                        </div>
                    </div>

                </div>

                <div class="col-4" style="padding-left:5px; padding-right: 15px;">
                    <div class="row">
                        <div class="col-12">
                            <vx-card title="Top Performer Zones (This month)" maxHeight="200px">
                                <div id="Zonechart">
                                    <VueApexCharts v-if="zoneSeries" type="bar" Height="150px"
                                        :options="zonesChartOptions" :series="zoneSeries" key="Zonecharts">
                                    </VueApexCharts>
                                </div>
                            </vx-card>
                        </div>
                        <div class="col-12 customer_detail" style="padding-top: 15px">
                            <vx-card title="Customer Satisfaction This week">
                                <component :is="scrollbarTag" ref="mainSidebarPs"
                                    class="scroll-area--nofications-dropdown" :settings="settings" :key="$vs.rtl">
                                    <div class="row mx-0 mt-2 mb-2" style="border-bottom: 0.5px solid rgba(236,236,236,1);" :key="r_index" v-for="(rate_user,r_index) in rating_users">
                                        <div class="col-1"  v-if="activeUserInfo.profile_picture">
                                            <img v-if="activeUserInfo.full_name" key="onlineImg"
                                                :src="profile_picture(activeUserInfo.profile_picture)" alt="user-img"
                                                height="30" class="rounded-full shadow-md cursor-pointer block" />
                                        </div>
                                        <div class="col-1 pl-0 pr-0" v-else>
                                            <img class="user_img" src="./../../../public/people.png"
                                                height="30" alt="user-img">
                                        </div>
                                        <div class="col-2 pt-2 pb-2">
                                            <span>{{rate_user.booking_id}}</span>
                                        </div>
                                        <div class="col-5 pt-2 pb-2">
                                            <span>{{rate_user.full_name}}</span>
                                        </div>
                                        <div class="col-4 pt-2 pb-2 pl-2">
                                            <template v-for="u_rating in users_rating">
                                                <template v-if="u_rating.booking_id == rate_user.booking_id">
                                                    <template v-if="u_rating.rating == true">
                                                        <img src="./../../../public/checked_star.png" width="20" height="20" style="float: left;" />
                                                    </template>
                                                    <template v-else>
                                                        <img src="./../../../public/unchecked_star.png" width="20" height="20" style="float: left;" />
                                                    </template>
                                                </template>
                                            </template>
                                        </div>
                                    </div>
                                </component>
                            </vx-card>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>

</template>

<script>


import Vue from 'vue'
import Vuex from 'vuex'
import axios from './../../axios.js'
import store from './../../store/store.js'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'
import StatisticsCardLine from '@/components/statistics-cards/StatisticsCardLine.vue'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import moment from 'moment'
import config from './../../../config.js'
import $ from 'jquery'
import './../../assets/css/booking1.css'
import './../../assets/css/booking2.css'
import Multiselect from 'vue-multiselect'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import './../../assets/css/charts.css'
import VueApexCharts from 'vue-apexcharts'
import VxCard from '@/components/vx-card/VxCard.vue'




export default {
    components: {
        StatisticsCardLine,
        VxCard,
        VueApexCharts,
        VuePerfectScrollbar,
    },
    data() {
        return {

            team_count_today: "",
            query_count_today: "",
            jobs_completed_count_today: "",
            cash_collected_today: "",
            date: "",
            time: "",
            settings: {
                maxScrollbarLength: 60,
                suppressScrollX: true,
                wheelSpeed: .60,
            },
            zoneSeries: [],
            zonesChartOptions: {},
            jobsSeries: [],
            jobsChartOptions: {},
            serviceSeries: [],
            serviceChartOptions: {},
            rating_users: [],
            users_rating: [],
        }
    },
    created() {
        setInterval(this.getNow, 1000);
    },
    computed: {
        scrollbarTag() {
            return this.$store.getters.scrollbarTag
        },
        currentRouteName() {
            return this.$route.name;
        },
        activeUserInfo() {
			return this.$store.state.AppActiveUser
		},
    },
    mounted() {
        this.getData(),
        this.$nextTick(() => {
            window.dispatchEvent(new Event('resize'));
        })
    },
    methods: {
        profile_picture(url) {
			return "http://157.245.109.159/backend/storage/users/" + url;
		},
        getData() {
            this.users_rating = []
            const val =localStorage.getItem("theme")
            console.log(this.currentRouteName) ;
            if(this.currentRouteName =='stat'){
                this.setTheme(val);
            }
          
            axios.get('/api/get_dashboard_data', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + this.$store.state.authToken
                }
            })
                .then((result) => {
                    let dashboardData = result.data.data
                    this.rating_users = result.data.data.weekly_rating_count
                    let rating_arr = []
                    for (let index = 0; index < this.rating_users.length; index++) {                        
                        for(let i=0; i< 5; i++){
                            if(i >= this.rating_users[index].rating){
                                rating_arr.push(
                                    {
                                        rating: false,
                                        booking_id: this.rating_users[index].booking_id,
                                    }
                                    )
                            }
                            else{
                                rating_arr.push(
                                    {
                                        rating: true,
                                        booking_id: this.rating_users[index].booking_id,
                                    }
                                    )
                            }
                        }
                    }
                    this.users_rating = rating_arr
                    console.log(this.users_rating)

                    console.log('dashboard data', result.data.data)

                    this.team_count_today = dashboardData.team_count_today;
                    this.query_count_today = dashboardData.query_count_today;
                    this.jobs_completed_count_today = dashboardData.jobs_completed_count_today;
                    this.cash_collected_today = dashboardData.cash_collected_today;
                    let zones = dashboardData.monthly_zone_wise_count.zones;
                    let zone_counts = dashboardData.monthly_zone_wise_count.zone_counts;
                    let days = dashboardData.jobs_counts_two_week.days;
                    let days_job_counts = dashboardData.jobs_counts_two_week.daysJobs;
                    let services = dashboardData.weekly_jobs_count_serviceWise.services;
                    let serviceCounts = dashboardData.weekly_jobs_count_serviceWise.serviceCounts;
                    this.zoneSeries = [{
                        name: "Bookings",
                        color: '#F37C22',
                        data: zone_counts
                    }];
                    this.zonesChartOptions = {
                        chart: {
                            type: 'bar',
                            height: 250
                        },
                        plotOptions: {
                            bar: {
                                borderRadius: 4,
                                horizontal: true,
                            }
                        },
                        dataLabels: {
                            enabled: false
                        },
                        xaxis: {
                            categories: zones,

                        },

                    };

                    this.jobsSeries = [{
                        name: "Week 1",
                        color: '#323177',
                        data: days_job_counts[0]
                    },
                    {
                        name: "Week 2",
                        color: '#F37C22',
                        data: days_job_counts[1]
                    }
                    ];
                    this.jobsChartOptions = {
                        chart: {
                            type: 'bar',
                            height: 250
                        },
                        plotOptions: {
                            bar: {
                                borderRadius: 4,
                                vertical: true,
                            }
                        },
                        dataLabels: {
                            enabled: false
                        },
                        xaxis: {
                            categories: days,

                        },

                    };
                    console.log(serviceCounts)
                    this.serviceSeries = serviceCounts;

                    this.serviceChartOptions = {
                        labels: services,
                        colors: ['#323177', '#4847A8', '#6260DA', '#807EFF', '#F37C22', '#FF9749', '#FFB67E', '#FFD7B8', '#FDAD9B', '#EE8973', '#D26E58', '#A7513D'],
                        chart: {
                            width: 300,
                            type: 'donut',
                        },
                        plotOptions: {
                            pie: {
                                startAngle: -90,
                                endAngle: 270
                            }
                        },
                        dataLabels: {
                            enabled: false
                        },
                        fill: {

                            type: 'gradient',
                            horizontalAlign: 'center',
                        },
                        legend: {
                            position: 'bottom',
                            labels: {

                                useSeriesColors: true
                            },
                            formatter: function (val, opts) {
                                return val + " - " + opts.w.globals.series[opts.seriesIndex]
                            }
                        },
                        pie: {
                            donut: {
                                size: "15%"
                            }
                        },

                        responsive: [{
                            // breakpoint: 480,
                            options: {
                                chart: {
                                    width: 300
                                },
                                legend: {
                                    position: 'bottom',
                                    horizontalAlign: 'center',
                                }
                            }
                        }]
                    };

                },
                    (err) => { })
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
            // this.$store.dispatch('updateTheme', val)
        },
        getNow: function () {
            const today = new Date();
            this.date = moment(today).format('ddd, d MMM YYYY');
            this.time = moment(today).format('hh:mm A');
        }
    }
}
</script>

<style lang="scss">
.chat-card-log {
    height: 400px;

    .chat-sent-msg {
        background-color: #f2f4f7 !important;
    }
}
</style>
