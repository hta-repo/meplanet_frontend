<template>
    <div class="container-fluid pl-0 pr-0">
        <div class="row">
            <div class="col-8">
                <div class="row g-2">
                    <div class="col-3">
                      <div class="userBackGround small_box"
                      style="background: transparent linear-gradient(122deg, #1EAAE7 0%, #1EAAE7 0%, #0F5574 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ allUsersCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    All Users
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(115deg, #6418C3 0%, #4C1691 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ activeUsersCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Active Users
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(119deg, #008ADA 0%, #0577B8 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ blockUsersCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Block Users
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(119deg, #F37C22 0%, #B35813 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ deletedUsersCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Deleted Users
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(292deg, #9D1FFF 0%, #564CFB 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ allBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    All Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(292deg, #F86BA0 0%, #F88A64 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ pendingBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Pending Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(292deg, #119ED3 0%, #32CEB7 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ processingBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Process Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(292deg, #F9829E 0%, #FDAE36 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ completedBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Completed Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(122deg, #1EAAE7 0%, #1EAAE7 0%, #0F5574 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ cancelledBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Cancelled Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(115deg, #6418C3 0%, #4C1691 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ resolvedBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Resolved Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(119deg, #008ADA 0%, #0577B8 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ TPBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    TP Bookings
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="userBackGround small_box"
                            style="background: transparent linear-gradient(119deg, #F37C22 0%, #B35813 100%) 0% 0% no-repeat padding-box;">
                            <div class="stat">
                                <div class="pt-1 ml-4">
                                    {{ WarrantyClaimsBookingCount }}
                                </div>
                                <div class="pt-2 ml-4">
                                    Warranty Claims
                                </div>
                            </div>
                            <div class="mt-3 mr-4 float-right">
                                <img src="./../../public/teams.png" width="25" height="20" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-4 userBackGround" style="background-color: #fff;padding-right:0 !important;">
                <h6>Current Jobs</h6>
                <component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown"
                    :settings="settings" :key="$vs.rtl">
                    <div class="currentsJobs" :key="b_index" v-for="(booking, b_index) in filteredItems">
                        <p class="time">{{ dateFormat(booking.booking_time) }}</p>
                        <div class="row" style="border-bottom: 0.5px solid rgba(236,236,236,1);">
                            <div class="col-5">
                                <div :key="s_index" v-for="(services, s_index) in booking.bookingservices">
                                    <vs-tooltip :text="services.service ? services.service.name : ''">
                                        <p>{{ services.service ? services.service.name : '' }}</p>
                                    </vs-tooltip>
                                </div>
                            </div>
                            <div class="col-5 pr-8">
                                <vs-tooltip :text="booking.location">
                                    <p>{{ booking.location }}</p>
                                </vs-tooltip>
                            </div>
                            <div class="col-2 pr-0 pl-0">
                                <vs-tooltip :text="getStatus(booking.status_id)">
                                    <p>{{ getStatus(booking.status_id) }}</p>
                                </vs-tooltip>
                            </div>
                        </div>
                    </div>
                </component>
            </div>
        </div>
        <div class="row g-3 pt-3">
            <div class="col-6">
                <div class="userBackGround" style="background-color: #fff;">
                    <vx-card title="Job's Weekly Status" maxHeight="250px">
                        <div id="Jobschart">
                            <VueApexCharts v-if="jobsSeries" type="bar" height="250px" :options="jobsChartOptions"
                                :series="jobsSeries" key="Jobscharts">
                            </VueApexCharts>
                        </div>
                    </vx-card>
                </div>
            </div>
            <div class="col-6 pr-0">
                <div class="userBackGround" style="background-color: #fff;">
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
</template>

<script>
import StatisticsCardLine from '@/components/statistics-cards/StatisticsCardLine.vue'
import axios from '../axios.js'
import './../assets/css/home2.css'
import './../assets/css/charts.css'
import VueApexCharts from 'vue-apexcharts'
import moment from 'moment'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import VuePerfectScrollbar from 'vue-perfect-scrollbar'

export default {
    components: {
        StatisticsCardLine,
        VuePerfectScrollbar,
        VueApexCharts,
    },
    data() {
        return {
            allUsers: {},
            allBooking: [],
            allUsersCount: "",
            activeUsersCount: "",
            blockUsersCount: "",
            deletedUsersCount: "",
            pendingBookingCount: "",
            processingBookingCount: "",
            completedBookingCount: "",
            cancelledBookingCount: "",
            resolvedBookingCount: "",
            TPBookingCount: "",
            WarrantyClaimsBookingCount: "",
            allBookingCount: "",
            
            data: {
                labels: ['Africa', 'Asia', 'Europe', 'Latin America', 'North America'],
                datasets: [{
                    label: 'Population (millions)',
                    // backgroundColor: ["#3e95cd", "#8e5ea2", "#3cba9f", "#e8c3b9", "#c45850"],
                    backgroundColor: ['#7367F0', '#28C76F', '#EA5455', '#FF9F43', '#1E1E1E'],
                    data: [2478, 5267, 734, 784, 433]
                }]
            },
            options: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Predicted world population (millions) in 2050'
                }
            },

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
            jobsSeries: [],
            jobsChartOptions: {},
            serviceSeries: [],
            serviceChartOptions: {},
            filteredItems: [],
        }
    },
    created() {
        setInterval(this.getNow, 1000);
        this.getAllBookingData()
    },
    computed: {
        currentRouteName() {
            return this.$route.name;
        },
        scrollbarTag() { return this.$store.getters.scrollbarTag },
    },
    mounted() {
        this.getData(),
            this.$nextTick(() => {
                window.dispatchEvent(new Event('resize'));
            })
    },
    methods: {
        dateFormat(value) {
            return moment(String(value)).format('DD MMMM YYYY')
        },
        getStatus(status_id) {
            if (status_id == 1) {
                return "Pending"
            } else if (status_id == 2) {
                return "Processing"
            }
            else if (status_id == 3) {
                return "Completed"
            }
            else if (status_id == 4) {
                return "Cancelled"
            }
            else if (status_id == 5) {
                return "Partial Completed"
            }
            else if (status_id == 6) {
                return "Carried Forward"
            }
            else if (status_id == 7) {
                return "Resolved"
            }
        },
        getAllBookingData() {
            axios.get('/api/get_dashboard_data_count', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + this.$store.state.authToken
                }
            })
                .then((result) => {
                    this.allBookingCount = result.data.data.allBooking
                    this.pendingBookingCount = result.data.data.pendingBooking
                    this.processingBookingCount = result.data.data.processingBooking
                    this.completedBookingCount = result.data.data.completeBooking
                    this.completedBookingCount = result.data.data.completeBooking
                    this.cancelledBookingCount = result.data.data.cancelBooking
                    this.resolvedBookingCount = result.data.data.resolvedBooking
                    this.TPBookingCount = result.data.data.TPBooking
                    this.WarrantyClaimsBookingCount = result.data.data.warrantyBooking
                    this.filteredItems = result.data.data.BookingRecords
                    this.allUsersCount = result.data.data.allUsers
                    this.activeUsersCount = result.data.data.activeUsers
                    this.blockUsersCount = result.data.data.blockedUsers
                    this.deletedUsersCount = result.data.data.deletedUsers
                })
        },
        getData() {
            const val = localStorage.getItem("theme")
            if (this.currentRouteName == 'stat') {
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

                    this.team_count_today = dashboardData.team_count_today;
                    this.query_count_today = dashboardData.query_count_today;
                    this.jobs_completed_count_today = dashboardData.jobs_completed_count_today;
                    this.cash_collected_today = dashboardData.cash_collected_today;
                    let days = dashboardData.jobs_counts_two_week.days;
                    let days_job_counts = dashboardData.jobs_counts_two_week.daysJobs;
                    let services = dashboardData.weekly_jobs_count_serviceWise.services;
                    let serviceCounts = dashboardData.weekly_jobs_count_serviceWise.serviceCounts;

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
                    // console.log(serviceCounts)
                    this.serviceSeries = serviceCounts;

                    this.serviceChartOptions = {
                        labels: services,
                        services_colors: ['#323177', '#4847A8', '#6260DA', '#807EFF', '#F37C22', '#FF9749', '#FFB67E', '#FFD7B8', '#FDAD9B', '#EE8973', '#D26E58', '#A7513D'],
                        chart: {
                            width: 600,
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
                            position: 'right',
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
                                    width: 600
                                },
                                legend: {
                                    position: 'bottom',
                                    horizontalAlign: 'center',
                                }
                            }
                        }]
                    };

                })
        },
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

.scroll-area--nofications-dropdown,
.scroll-area--cart-items-dropdowm {
    max-height: 45vh !important;
    min-height: 45vh !important;
}
</style>
