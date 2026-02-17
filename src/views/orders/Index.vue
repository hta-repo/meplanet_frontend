<template>
    <vx-card title="All Orders">

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="orders">

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Booking No</vs-th>
              <vs-th>Category </vs-th>
              <!-- <vs-th>Sub Category </vs-th> -->
              <vs-th>Client Name</vs-th>
              <vs-th>Date / Time</vs-th>
              <vs-th>Address</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr  :key="indextr" v-for="(tr, indextr) in orders">
                  <vs-td >
                      {{orders[indextr].sr}}
                  </vs-td>

                  <vs-td v-if="orders[indextr].orders">
                      {{orders[indextr].orders.order_id}}
                  </vs-td>
                  <vs-td v-else>
                      --
                  </vs-td>
                  <vs-td >
                      {{orders[indextr].category.category_name}}
                  </vs-td>
                  <!-- <vs-td >
                      {{orders[indextr].subcategory.sub_category_name}}
                  </vs-td> -->
                  <vs-td >
                      {{orders[indextr].user.full_name}}
                  </vs-td>
                  <vs-td >
                      {{dateFormat(orders[indextr].booking_date)}}--{{timeFormat(orders[indextr].booking_time)}}
                  </vs-td>
                  <vs-td >
                      {{orders[indextr].location}}, {{orders[indextr].country}}
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.order_edit || $store.state.AppActiveUser.role_id == 1" v-if="orders[indextr].orders"  :to="'/orders/edit/' + orders[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <router-link v-show="$store.state.AppUserRole.order_view || $store.state.AppActiveUser.role_id == 1" v-if="orders[indextr].orders"  :to="'/orders/view/' + orders[indextr].id"><feather-icon icon="EyeIcon" svgClasses=" ml-3 w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <!-- <feather-icon v-show="$store.state.AppUserRole.order_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="deleteBooking(orders[indextr].id)" /> -->
                  </vs-td>
              </vs-tr>
          </template>
      </vs-table>
    </vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import moment from 'moment'

export default {
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'orders': [],
      limit:10,
      page:1, 
      totalItems:'',
      search:'' 
    }
  },
  mounted (){
    this.getAllBookingData();
  },
  methods:{
    getSrNumber(i){
      return i + 1;
    },
    dateFormat(value){
      return moment(String(value)).format('MMMM-DD-YYYY')
    },
    timeFormat(value){
      return moment(String(value)).format('hh:mm a')
    },
    getUrl(path){
      return config.BASE_URL+"/storage/category/"+path;
    },
    handleChangePage(page){
			this.page = page;
			this.getAllBookingData();
		},
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllBookingData();
    },
    getAllBookingData(){
      this.$vs.loading()
      let formData = new FormData();      
      formData.append("order_status[0]", 2);
      var url = '/api/get_reporting_details?page='+this.page+'&limit='+this.limit
      if(this.search)
        url += '&search='+this.search
      axios.post(url, formData , {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.orders = result.data.data
        let sr = result.data.data.from -1;
        this.orders = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
        this.totalItems= result.data.data.total
        // this.$vs.notify({
        //   time: 2500,
        //   title: 'Success',
        //   text: result.data.message,
        //   iconPack: 'feather',
        //   icon: 'icon-alert-circle',
        //   color: 'success'
        // })
        
        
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
    deleteBooking(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_deleted","1");
      axios.post('/api/set_delete_flag_category',formData,{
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
          text: result.data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        this.getAllBookingData();
        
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
    }
  }
}
</script>