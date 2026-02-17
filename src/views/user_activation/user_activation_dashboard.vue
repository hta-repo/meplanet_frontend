<template>
    <vx-card title="">
        <div class="vx-row">
            <div class="vx-col sm:w-9/12 w-full">
                <vs-select autocomplete label="Zone Group" name="zone_group_id" v-model="zone_group_id" placeholder="" width="25%" @change="allTechSchedule">
                    <vs-select-item value="" text="All" />
                    <vs-select-item :key="index" :value="zone_group.id" :text="zone_group.name" v-for="(zone_group,index) in allZoneGroup" />
                </vs-select>
            </div>
            <div class="vx-col sm:w-3/12 w-full pt-6">
                <flat-pickr
                    :config="configdatePicker"
                    class="form-control datepicker"
                    @on-change="getCurrentMonth_Day()"
                    v-model="Mdate" style="float: right;">
                </flat-pickr>
            </div>
            <div class="vx-col sm:w-2/12 w-full pt-5 pr-0">
                <div class="name_desig pt-5">
                    <h6 style="text-align:center;font-weight: 900;">Name & Designation</h6>
                </div>
                <div class="name_desig pt-3" v-for="(schedule,s_index) in allSchedule" :key="s_index">
                    <h6>{{schedule.full_name}}</h6>
                    <p>{{schedule.designation == null ? ' ' : schedule.designation}}</p>
                </div>
            </div>
            <div class="vx-col sm:w-10/12 w-full pt-5 pl-0">
                <vs-table>
                    <template slot="thead" v-for="(date, d_index) in completeDate">
                        <vs-th style="background-color: #F37C22;color: #fff;" :key="d_index" v-if="dateFormat(new Date()) == date" >{{date}}</vs-th>
                        <vs-th v-else>{{date}}</vs-th>
                    </template>
                    <template>
                        <vs-tr v-for="(schedule_dates, s_index) in allSchedule" :key="s_index">
                            <vs-td v-for="(val, v_index) in schedule_dates.data" :key="v_index">
                                <vx-tooltip :text="dateFormat(val.date)">
                                    <template v-if="val.status == 1">
                                        <div class="checkbox green_checked" @click="changeStatus(val.id,val.status)"></div>
                                    </template>
                                    <template v-else>
                                        <div class="checkbox gray_checked" @click="changeStatus(val.id,val.status)"></div>
                                    </template>
                                </vx-tooltip>
                            </vs-td>
                        </vs-tr>
                    </template>
                </vs-table>
            </div>
        </div>
    </vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
// import config from './../../../config.js'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'

export default {
  data () {
    return {
        Mdate: '',
        zone_group_id: '',
        configdatePicker: {
            wrap: true,
            altInput: true,
            dateFormat: "Y-m-d",
            altFormat: "Y-m-d",
            ariaDateFormat: "Y-m-d",
        },
        completeDate: [],
        allSchedule: [],
        allZoneGroup: [],
    }
  },
  components: {
    flatPickr,
  },
  mounted (){
    this.getCurrentMonth_Day();
    this.allTechSchedule();
    this.GetallZoneGroup();
  },
  methods:{
    dateFormat(value){
      return moment(String(value)).format("DD ddd")
    },
    getAllDaysInMonth(year, month, locale) {
        const date = new Date(year, month, 1);
        const dates = [];
        while (date.getMonth() === month) 
        {
            // dates.push(new Date(date));
            dates.push(date.toLocaleDateString(locale, { weekday: 'short' , day:"numeric"}));
            date.setDate(date.getDate() + 1);
        }
        this.completeDate = dates
        // return dates;
    },
    getCurrentMonth_Day(){
        // const now = new Date('2022-09-24');
        const now = this.Mdate ? new Date(this.Mdate): new Date();
        this.getAllDaysInMonth(now.getFullYear(), now.getMonth(), 'en-US')
        if(this.Mdate){
            this.allTechSchedule()
        }
    },
    GetallZoneGroup(){
        axios.get('/api/get_all_zone_group?status=1', {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
        })
        .then((result) => {
            this.allZoneGroup = result.data.data
        })
    },
    allTechSchedule(){
        this.$vs.loading()
        axios.get('/api/get_tech_scheduler?zone_group_id='+this.zone_group_id+'&date='+this.Mdate, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
        })
        .then((result) => {
            this.$vs.loading.close()
            this.allSchedule = result.data.data
        })
    },
    changeStatus(id,status){
        // this.$vs.loading()
        if(this.$store.state.AppUserRole.user_activation_dashboard_edit || this.$store.state.AppActiveUser.role_id == 1){

            let formData = new FormData();      
            formData.append("id", id);
            formData.append("status", status == 1 ? 0 : status == 0 ? 1 : status);

            axios.post('/api/update_tech_scheduler', formData ,{
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization' : "Bearer "+store.state.authToken
                }
            })
            .then((result) => {
                // this.$vs.loading.close()
                this.allTechSchedule()
                // this.$router.go()
                this.$vs.notify({
                    time: 2500,
                    title: 'User Status Updated Successfully',
                    text: result.data.message,
                    iconPack: 'feather',
                    icon: 'icon-alert-circle',
                    color: 'success'
                })
            })
        }
    }
}
}
</script>
<style>
    @media (min-width: 576px)
    {
        .sm\:w-2\/12 {
            width: 14% !important;
        }
        .sm\:w-10\/12 {
            width: 86% !important;
        }
    }
    .flatpickr-input[type="hidden"] + input {
        float: right;
    }
    .name_desig{
        border: 1px solid #323177;
        padding-left: 10px;
        height: 8vh;
    }
    .name_desig h6{
        color: #323177;
        font-weight: 600;
        font-size: 13px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
    }
    .name_desig p{
        color: #929AAC;
        font-size: 11px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
    }
    .vs-table--not-data {
        display: none !important;
    }
    .vs-table--tbody-table .tr-values:not(.activeEdit):not(.tr-expandedx):not(.hoverFlat):hover {
        -webkit-transform: none;
        transform: none;
    }
    .vs-con-table .vs-con-tbody{
        border: none;
    }
    .vs-table--tbody-table .tr-values td ,.vs-table--thead th{
        width: 6vw;
        height: 8vh;
        border: 1px solid #929AAC;
        border-right: none;
        /* border: 1px solid #F7F8FA; */
    }
    th .vs-table-text{ text-align: center; }
    .gray_checked{
        background-color: #929AAC;
        border-color: #929AAC;
    }
    .green_checked{
        background-color: #34C85A;
        border-color: #34C85A;
    }
    .checkbox{
        width: 21px;
        height: 21px;
        border-radius: 5px;
        margin: 0 auto;
        cursor: pointer;
    }
</style>