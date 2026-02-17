<template>
  <vx-card title="Sub Category Edit">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/sub-categories')">Back
      </vs-button>
    </div>

    <div class="vx-row mb-6 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Image</span>
        <span class="pl-1">
          <vs-icon color="red">*</vs-icon>
        </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-avatar v-if="previewImage" size="75px" :src="previewImage" />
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
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="name" type="email" v-model="name" />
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
        <vs-input autocomplete="off" class="w-full" v-validate="'required'" name="desccription" v-model="description" />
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
        <vs-select autocomplete class="w-6/12" v-validate="'required'" name="category" v-model="cat_id">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="(item, index) in categories" />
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
        <vs-select autocomplete multiple class="w-6/12" v-validate="'required'" name="city_id" v-model="city_id"
          placeholder="Please Select Multiple">
          <vs-select-item :key="index" :value="item.id" :text="item.city_name" v-for="item, index in cities" />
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
        <vs-select v-model="status" class="w-6/12">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in options" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
      </div>
    </div>
  </vx-card>
</template>
        

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'

export default {
  data() {
    return {
      sub_cat_file: null,
      name: "",
      description: "",
      status: "",
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ],
      categories: {},
      cities: [],
      cat_id: null,
      city_id: "",
      previewImage: null
    }
  },
  mounted() {
    this.getAllCategoriesData();
    this.getSubCategoryData();
    this.getAllCitiesData();
  },
  methods: {
    getUrl(path) {
      return this.configs.$IMG_BASE_URL + "subcategory/" + path;
    },
    getAllCategoriesData() {
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.categories = result.data.data
        })
    },
    getAllCitiesData() {
      axios.get('/api/get_all_city?status=1&is_deleted=0', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.cities = result.data.data
        }, (err) => {})
    },
    getSubCategoryData() {
      axios.get('/api/get_sub_category_by_id?id=' + this.$route.params.id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          if (result.data.data.city_id) {
            let list = result.data.data.city_id.split(',').map(element => { return Number(element) })
            this.city_id = list
          }
          this.name = result.data.data.sub_category_name
          this.description = result.data.data.description
          this.status = result.data.data.is_active
          this.cat_id = JSON.stringify(result.data.data.cat_id)
          this.previewImage = this.getUrl(result.data.data.image)
          this.$vs.notify({
            time: 2500,
            title: 'Success',
            text: result.data.message,
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'success'
          })

        }, (err) => {
          let text = "Server Error"
          if (err.response.status == 403)
            text = err.response.data.data.message
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: text,
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    getFile(e) {
      let file = e.target.files[0];
      this.sub_cat_file = file;
      this.previewImage = URL.createObjectURL(file)
    },
    onSubmit() {
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          if (this.sub_cat_file)
            formData.append("image", this.sub_cat_file);

          formData.append("sub_category_name", this.name);
          formData.append("description", this.description);
          formData.append("is_active", this.status);
          formData.append("cat_id", this.cat_id);
          formData.append("city_id", this.city_id);
          formData.append("id", this.$route.params.id);

          axios.post('/api/update_sub_category', formData, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              this.$router.push({ name: 'sub-categories' })
              this.$vs.notify({
                time: 2500,
                title: 'Success',
                text: 'Sub Category Succesfully Updated',
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'success'
              })


            }, (err) => {
              this.$vs.notify({
                time: 2500,
                title: 'Error',
                text: 'Sub Category Not Updated',
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'danger'
              })
            })
        }
      })
    }
  },
}
</script>
        