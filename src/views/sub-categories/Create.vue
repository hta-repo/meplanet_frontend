<template>
  <vx-card title="Sub Category Create">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/sub-categories')">Back
      </vs-button>
    </div>

  <form class="mt-20">
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Image</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-avatar v-if="previewImage" size="75px" :src="previewImage"/>
          <vs-input autocomplete="off" ref="sub_cat_file" type="file" class="w-full" @change="getFile" />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Name</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" v-validate="'required'" name="name" class="w-full" type="email" v-model="name" />
          <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Description</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" v-validate="'required'" name="desccription" class="w-full" v-model="description" />
          <span class="text-danger text-sm" v-show="errors.has('desccription')">{{ errors.first('desccription') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Category</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select autocomplete class="w-6/12" v-validate="'required'" name="category"  v-model="cat_id">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="item,index in categories" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('category')">{{ errors.first('category') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>City</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select autocomplete multiple class="w-6/12" v-validate="'required'" name="city_id"  v-model="city_id" placeholder="Please Select Multiple">
            <vs-select-item :key="index" :value="item.id" :text="item.city_name" v-for="item,index in cities" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('city_id')">{{ errors.first('city_id') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Status</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select  v-model="status" class="w-6/12">
            <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        </div>
      </div>
    </form>
  </vx-card>
</template>
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
  data() {
    return {
      sub_cat_file:null,
      name:"",
      description:"",
      status:"1",
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      categories:{},
      cities:[],
      cat_id:"",
      city_id:"",
      previewImage:null
    }
  },
  mounted(){
  	this.getAllCategoriesData();
  	this.getAllCitiesData();
  },
  methods: {
    getFile(e){
      let file = event.target.files[0];
      this.sub_cat_file = file
      this.previewImage = URL.createObjectURL(file)
    },
    getAllCategoriesData(){
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.categories = result.data.data        
      }, (err) => {})
    },
    getAllCitiesData(){
      axios.get('/api/get_all_city?status=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {
        this.cities = result.data.data
      }, (err) => {})
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("image", this.sub_cat_file);
          formData.append("sub_category_name", this.name);
          formData.append("description", this.description);
          formData.append("is_active",this.status);
          formData.append("cat_id",this.cat_id);
          formData.append("city_id",this.city_id);

          axios.post('/api/create_sub_category', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            //console.log(result.data)
            // this.clearForm()
            this.$router.push({ name: 'sub-categories' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Sub category successfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            let text = "Server Error"
            if(err.response.status == 403)
               text =  err.response.data.data.message
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: text,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'danger'
            })
          })
        }
      })
    },
    clearForm(){
      this.sub_cat_file = null
      this.previewImage = null
      this.name = ''
      this.cat_id = ''
      this.description = ''
      setTimeout(()=>{
        this.errors.clear()
      });
    }
  },
}
</script>
        