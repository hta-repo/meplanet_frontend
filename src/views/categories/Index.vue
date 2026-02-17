<template>
    <vx-card title="All Categories">

      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.category_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/categories/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch"  :data="users" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="">
          <template  slot="header" class="header-custom-style">    
          <ul class="demo-alignment mb-5" style="justify-content:left">
            <li>
              <vs-select  v-model="status" >
                <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
              </vs-select>
            </li>
            <li> <vs-button class="ml-2" color="warning" @click="getAllCategoriesData">Search</vs-button></li>
          </ul>
          </template>
          <template slot="thead">
              <vs-th>Images</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Description</vs-th>
              <vs-th>No. of Sub category</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in users">
                  <vs-td :data="users[indextr].image">
                      <vs-avatar size="50px" :src="getUrl(users[indextr].image)"/>
                  </vs-td>
                  <vs-td :data="users[indextr].category_name">
                      {{users[indextr].category_name}}
                  </vs-td>
                  <vs-td :data="users[indextr].description">
                      {{users[indextr].description}}
                  </vs-td>
                  <vs-td v-if="users[indextr].sub_category.length > 0">
                      {{users[indextr].sub_category.length}}
                  </vs-td>
                  <vs-td v-else>
                      Sub category require to display services
                  </vs-td>
                  <vs-td :data="users[indextr].is_active">
                      <vs-chip v-if="users[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.category_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/categories/edit/' + users[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.category_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(users[indextr].id)" />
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

export default {
  data () {
    return {
      'alert_message':'',
      'alert_type':'',
      'users': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems:[2],
      limit:10,
      page:1,
      totalItems:null,
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      status:1,
      search:null
    }
  },
  mounted (){
    this.getAllCategoriesData(1);
  },
  methods:{
    getUrl(path){
      return this.configs.$IMG_BASE_URL+"category/"+path;
    },
    handleChangePage(page){
      this.page = page;
      this.getAllCategoriesData();
    },
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllCategoriesData();
    },
    getAllCategoriesData(page){
      this.$vs.loading()
      var url = '/api/get_all_categories?is_active='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
      if(this.search)
        url += '&search='+this.search;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        this.users = result.data.data.data
        this.totalItems = result.data.data.total        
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
    deleteCategory(id){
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
        
        // this.$vs.notify({
        //   time: 2500,
        //   title: 'Success',
        //   text: result.data.message,
        //   iconPack: 'feather',
        //   icon: 'icon-alert-circle',
        //   color: 'success'
        // })
        this.getAllCategoriesData();
        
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
    openConfirm(id) {
      this.del_category_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the category',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteCategory(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted category',
        text: 'The category was successfully deleted'
      })
    }
  }
}
</script>