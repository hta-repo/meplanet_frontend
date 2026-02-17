<template>
    <vx-card title="All Slider Images">

      <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
          <p>{{alert_message}}</p>
      </vs-alert><br>
      <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Image</span>
      </div>
      <div class="vx-col sm:w-2/12 w-full">
        <vs-avatar v-if="previewImage" size="75px" :src="previewImage"/>
      </div>
      <template v-if="$store.state.AppUserRole.slider_image_create || $store.state.AppActiveUser.role_id == 1">
        <div class="vx-col sm:w-2/12 w-full">
          <vs-input autocomplete="off" ref="slider_file" type="file" class="w-full" @change="getFile" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Upload Slider Image</vs-button>
        </div>
      </template>
    </div>
      <vs-table  :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="users">

          <template slot="thead">
              <vs-th>Images</vs-th>
              <vs-th>Action</vs-th>
          </template>

          <template slot-scope="{data}">
              <vs-tr :key="indextr" v-for="(tr, indextr) in users">
                  <vs-td :data="users[indextr].image">
                      <vs-avatar size="50px" :src="getUrl(users[indextr].image)"/>
                  </vs-td>
                  <vs-td>
                    <feather-icon v-show="$store.state.AppUserRole.slider_image_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(users[indextr].id)" />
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
      alert_message:'',
      alert_type:'',
      users: [],
      activeConfirm: false,
      del_slider_image_id: '',
      slider_file:null,
      previewImage:null,
      limit:10,
      page:1,
      totalItems:''
    }
  },
  mounted (){
    this.getAllSliderImagesData();
  },
  methods:{
    getUrl(path){
      return this.configs.$IMG_BASE_URL+"slider/"+path;
    },
    getFile(e){
      let file = event.target.files[0];
      this.slider_file = file;
      this.previewImage = URL.createObjectURL(file)
    },
    onSubmit(){
      let formData = new FormData();
      formData.append("image", this.slider_file);

      axios.post('/api/create_slider_image', formData ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.clearForm()
        this.getAllSliderImagesData()
        this.$vs.notify({
          time: 2500,
          title: 'Success',
          //text: result.data.message,
          text: "Slider Image succesfully created",
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'success'
        })
        
        
      }, (err) => {
        this.$vs.notify({
          time: 2500,
          title: 'Error',
          text: 'Server Error',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      })
    },
    clearForm(){
      this.slider_file = null
      this.previewImage = null
    },
    handleChangePage(page){
      this.page = page;
      this.getAllSliderImagesData();
    },

    getAllSliderImagesData(){
      this.$vs.loading()
      axios.get('/api/get_all_slider_images?page='+this.page+"&limit="+this.limit, {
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
    deleteCategory(id){
      let formData = new FormData();
      axios.delete('/api/delete_slider_image?id='+id,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.getAllSliderImagesData();        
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
      this.del_slider_image_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the slider image',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if(this.del_slider_image_id){
        this.deleteCategory(this.del_slider_image_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted slider image',
        text: 'The slider image was successfully deleted'
      })
    }
  }
}
</script>