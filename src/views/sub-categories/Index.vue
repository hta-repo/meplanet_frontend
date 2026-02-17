<template>
    <vx-card title="All Sub Categories">
      <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.sub_category_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/sub-categories/create')">Create
        </vs-button>
      </div>

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="users" >
          <template  slot="header" class="header-custom-style">    
          <ul class="demo-alignment mb-5" style="justify-content:left">
            <li>
              <vs-select  v-model="status" >
                <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
              </vs-select>
            </li>
            <li> <vs-button class="ml-2" color="warning" @click="getAllSubCategoriesData">Search</vs-button></li>
          </ul>
          </template>

          <template slot="thead">            
              <vs-th>Images</vs-th>
              <vs-th>Name</vs-th>
              <vs-th>Category Name</vs-th>
              <vs-th>Description</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in users">
                  <vs-td >
                      <vs-avatar size="50px" :src="getUrl(users[indextr].image)"/>
                  </vs-td>
                  <vs-td >
                      {{users[indextr].sub_category_name}}
                  </vs-td>
                  <vs-td >
                      {{users[indextr].category.category_name}}
                  </vs-td>
                  <vs-td >
                      {{users[indextr].description}}
                  </vs-td>
                  <vs-td >
                      <vs-chip v-if="users[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.sub_category_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/sub-categories/edit/' + users[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.sub_category_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(users[indextr].id)" />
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
      'del_sub_category_id': '',
      limit:10,
      page:1,
      totalItems:'',
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      status:1,
      search:""
    }
  },
  mounted (){
    this.getAllSubCategoriesData();
  },
  methods:{
    getUrl(path){
      return this.configs.$IMG_BASE_URL+"subcategory/"+path;
    },
    handleChangePage(page){
      this.page = page;
      this.getAllSubCategoriesData();
    },
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllSubCategoriesData();
    },
    getAllSubCategoriesData(){
      this.$vs.loading()
      var url = '/api/get_all_sub_categories?is_active='+this.status+'&is_deleted=0&page='+this.page+'&limit='+this.limit;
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
        

        //console.log(mapData)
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
    deleteSubCategory(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_deleted","1");
      axios.post('/api/set_delete_sub_cat_flag',formData,{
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
        this.getAllSubCategoriesData();
        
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
      this.del_sub_category_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the sub category',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_sub_category_id){
        this.deleteSubCategory(this.del_sub_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted category',
        text: 'The sub category was successfully deleted'
      })
    }
  }
}
</script>