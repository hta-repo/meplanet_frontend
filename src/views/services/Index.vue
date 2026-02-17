<template>
    <vx-card title="All Services">

    <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.service_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/services/create')">Create
        </vs-button>
    </div> 
    
    <div class="vx-row mt-2">
      <div class="vx-col sm:w-3/12 pt-6 w-full">
          <vs-select v-validate="'required'" label="Category" name="category_id" v-model="cat_id" @change="changeCategory($event)"  placeholder="Select Category" width="100%">
            <vs-select-item key="All" value="" text="Select"  />
            <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="(item,index) in allCategories" />
          </vs-select>
        </div>
 
        <div class="vx-col sm:w-3/12 pt-6 w-full">
          <vs-select multiple  v-validate="'required'" label="Sub Category" name="sub_category" @change="getAllServicesData()" v-model="subcat" placeholder="Select Sub Category"  width="100%">
            <vs-select-item key="All" value="" text="Select"  />
            <vs-select-item :key="index" :value="item.id" :text="item.sub_category_name" v-for="(item,index) in allSubCategories" />
        </vs-select>
      </div>
      <div class="vx-col sm:w-1/12 pt-12 w-full  mr-2">
        <img src="./../../../public/csv.png" style="float:right;cursor: pointer;"  @click="DownloadFile()" width="40" height="50">
      </div>  

    </div> 
    

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>

      <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="users">

          <template slot="thead">
              <vs-th>Service Name</vs-th>
              <vs-th>Catgory</vs-th>
              <vs-th>Sub Category</vs-th>
              <vs-th>Rate per Unit</vs-th>
              <vs-th>Rate with tax</vs-th>
              <vs-th>Status</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in users">
                  <vs-td :data="users[indextr].name">
                      {{users[indextr].name}}
                  </vs-td>
                  <vs-td :data="users[indextr].subcategory.category.category_name">
                      {{users[indextr].subcategory.category.category_name}}
                  </vs-td>
                  <vs-td :data="users[indextr].subcategory.sub_category_name">
                      {{users[indextr].subcategory.sub_category_name}}
                  </vs-td>
                  <vs-td >
                      {{users[indextr].charges}} / {{users[indextr].uom.unit}}
                  </vs-td>
                  <vs-td >
                      {{calWithTax(users[indextr])}} / {{users[indextr].uom.unit}}
                  </vs-td>
                  <vs-td :data="users[indextr].is_active">
                      <vs-chip v-if="users[indextr].is_active == 1" color="success">Active</vs-chip>
                      <vs-chip v-else color="danger">In-Active</vs-chip>
                  </vs-td>

                  <vs-td >
                    <router-link v-show="$store.state.AppUserRole.service_edit || $store.state.AppActiveUser.role_id == 1"  :to="'/services/edit/' + users[indextr].id"><feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current"/></router-link>
                    <feather-icon v-show="$store.state.AppUserRole.service_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(users[indextr].id)" />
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
      limit:10,
      cat_id:'',
      subcat:'',
      allSubCategories:[],
      allCategories:[],

      page:1,
      totalItems:'',
      search:""
    }
  },
  mounted (){
    this.getAllCategoriesData();
    this.getAllServicesData();
  },
  methods:{
    calWithTax(service){
      //console.log(service)
      if(service.tax !== null){
       let per = (service.charges * service.tax.value) / 100;
       return (parseFloat(service.charges) + parseFloat(per)).toFixed();
      }
      return service.charges
    },
    getUrl(path){
      return config.BASE_URL+"/storage/category/"+path;
    },
    handleChangePage(page){
      this.page = page;
      this.getAllServicesData();
    },
    handleSearch(e){
      this.search = e.target.value;
      //if(this.search.length >= 3)
        this.getAllServicesData();
    },
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allCategories = result.data.data })
    },
    changeCategory(event){
      // this.changeCategory_id = event
      this.cat_id = event
      this.subcat = ''
      this.getAllSubCategoriesByCatId(event)
      this.getAllServicesData()
    }, 
    getAllSubCategoriesByCatId(id){
      axios.get('/api/get_category_by_id?id='+id, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { 
          this.allSubCategories = result.data.data.sub_category 
      })
    },
    DownloadFile(){
      this.$vs.loading()
      var url = '/api/download_all_services?cat_id='+this.cat_id+'&subcat='+this.subcat+'&page='+this.page+'&limit='+this.limit;
      axios.get(url, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.$vs.loading.close()
        // let file = result.data.data
        console.log(result)
        let blob = new Blob([result.data.data], {
                            type: 'text/csv'
                        })
        let link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        link.download = 'ServicesList.csv'
        link.click()
      }, (err) => {
        this.$vs.loading.close()
        let text = "Server Error"
        // if(err.response.status == 403)
        // text =  err.response.data.data.message
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text:  'Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    getAllServicesData(){
      this.$vs.loading()
      // var url = '/api/get_all_services?is_active=1&cat_id='+this.cat_id+'&subcat='+this.subcat+'&is_deleted=0&page='+this.page+'&limit='+this.limit
      var url = '/api/get_all_services?cat_id='+this.cat_id+'&subcat='+this.subcat+'&page='+this.page+'&limit='+this.limit
      if(this.search)
        url += "&search="+this.search;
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
    deleteService(id){
      let formData = new FormData();
      formData.append("id",id);
      formData.append("is_active","0");
      formData.append("is_deleted","1");
      axios.post('/api/update_services_flag',formData,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllServicesData();
        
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
        text: 'Are You sure to delete the service',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_category_id){
        this.deleteService(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted service',
        text: 'The service was successfully deleted'
      })
    }
  }
}
</script>