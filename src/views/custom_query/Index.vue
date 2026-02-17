<template>
    <vx-card title="All Queries">

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table class="responsive" search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="queries">

          <template slot="thead">
              <vs-th>Sr#</vs-th>
              <vs-th>Client Name</vs-th>
              <vs-th>Client Phone</vs-th>
              <vs-th>Date / Time</vs-th>
              <vs-th>Address</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :state="queries[indextr].booking_status == '0' ? 'danger' : ''" :key="indextr" v-for="(tr, indextr) in queries">
                  <vs-td >
                      {{queries[indextr].sr}}
                  </vs-td>
                  <vs-td >
                      {{queries[indextr].user.full_name}}
                  </vs-td>
                  <vs-td >
                      {{queries[indextr].booking_phone}}
                  </vs-td>
                  <vs-td >
                      {{dateFormat(queries[indextr].booking_date)}}--{{timeFormat(queries[indextr].booking_time)}}
                  </vs-td>
                  <vs-td >
                      {{queries[indextr].location}}, {{queries[indextr].country}}
                  </vs-td>

                  <vs-td >
                    <router-link  v-show="$store.state.AppUserRole.query_view || $store.state.AppActiveUser.role_id == 1"  :to="'/queries/view/' + queries[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <!-- <feather-icon v-show="$store.state.AppUserRole.query_delete || $store.state.AppActiveUser.role_id == 1"  icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="deleteQuery(queries[indextr].id)" /> -->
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
      'queries': [],
      limit:10,
      page:1, 
      totalItems:'',
      search:"" 
    }
  },
  mounted (){
    this.getAllQueriesData();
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
    handleChangePage(page){
			this.page = page;
			this.getAllQueriesData();
		},
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllQueriesData();
    },
    getAllQueriesData(){
      this.$vs.loading()
      var url = '/api/get_all_queries?page='+this.page+'&limit='+this.limit;
      if(this.search)
        url += '&search='+this.search
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        //this.queries = result.data.data
        let sr = result.data.data.from -1;
        this.queries = result.data.data.data.map((obj)=> {
          obj.sr = sr =sr+1
          return obj 
        })
        this.totalItems= result.data.data.total;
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
    deleteQuery(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_deleted","1");
      axios.post('/api/set_delete_flag_query',formData,{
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
        this.getAllQueriesData();
        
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