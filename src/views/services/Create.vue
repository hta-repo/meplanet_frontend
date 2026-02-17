<template>
  <vx-card title="Service Create">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/services')">Back
      </vs-button>
    </div>

    <div class="vx-row mb-3 mt-20">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Name</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name"/>
        <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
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
        <vs-select v-validate="'required'" name="category_id" v-model="form.category_id"  autocomplete @change="changeCategory($event)"  placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.category_name" v-for="(item,index) in allCategories" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('category_id')">{{ errors.first('category_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Sub Category</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select v-validate="'required'" name="subcategory_id" v-model="form.subcategory_id" autocomplete placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.sub_category_name" v-for="(item,index) in allSubCategories" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('subcategory_id')">{{ errors.first('subcategory_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>UoM (unit of measurment)</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="uom_id" v-model="form.uom_id"  autocomplete  placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.unit" v-for="(item,index) in allUoms" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('uom_id')">{{ errors.first('uom_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-3">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Rate of unit</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input autocomplete="off" class="w-6/12" type="number" v-validate="'required'" name="charges" v-model="form.charges"/>
        <span class="text-danger text-sm" v-show="errors.has('charges')">{{ errors.first('charges') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Tax %</span>
        <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select  v-validate="'required'" name="tax_id" v-model="form.tax_id"  autocomplete  placeholder="" width="50%">
          <vs-select-item value="" text="Please Select One" />
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item,index) in allTax" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('tax_id')">{{ errors.first('tax_id') }}</span>
      </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Survey Based</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <ul class="centerx">
                <li>
                    <vs-checkbox v-model="form.survey_based" :vs-value="form.survey_based">Survey Based</vs-checkbox>
                    <span class="text-danger text-sm" v-show="errors.has('survey_based')">{{ errors.first('survey_based') }}</span>
                </li>
            </ul>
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
        <vs-select  v-validate="'required'" name="is_active" v-model="form.is_active" placeholder="Select Status" width="50%">
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item,index) in options" />
        </vs-select>
        <span class="text-danger text-sm" v-show="errors.has('is_active')">{{ errors.first('is_active') }}</span>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
        <vs-button color="warning" type="border" class="mb-2" @click="clearForm">Reset</vs-button>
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
      form: {
        name:"",
        category_id: "",
        subcategory_id:"",
        uom_id:"",
        charges:"",
        is_active:"1",
        is_deleted:"0",
        tax_id:"",
        survey_based: false,
        rec_created_by_id:store.state.AppActiveUser.id
      },
      allUoms:{},
      allCategories:{},
      allSubCategories:{},
      allTax:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ]
    }
  },
  mounted() {
    this.getAllUomData();
    this.getAllCategoriesData();
    this.getAllTaxData();
  },
  methods: {
    changeCategory(event){
      this.getAllSubCategoriesByCatId(event)
    },
    getAllUomData(){
      axios.get('/api/get_uom?is_active=1&is_deleted=0', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allUoms = result.data.data })
    },
    getAllTaxData(){
      axios.get('/api/get_system_configuration_by_unique_name?unique_name=tax&is_active=1'  ,{
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => {  this.allTax = result.data.data  })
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
    getAllSubCategoriesByCatId(id){
      axios.get('/api/get_category_by_id?id='+id, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : "Bearer "+store.state.authToken
        }
      })
      .then((result) => { this.allSubCategories = result.data.data.sub_category })
    },
    clearForm(){
      this.form.name = ""
      this.form.subcategory_id = ""
      this.form.uom_id = ""
      this.form.charges = ""
      this.form.is_active = ""
      this.form.tax_id = ""
      this.form.survey_based = ""
      setTimeout(()=>{
        this.errors.clear()
      });
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          
          formData.append("name", this.form.name);
          formData.append("subcategory_id", this.form.subcategory_id);
          formData.append("uom_id", this.form.uom_id);
          formData.append("charges", this.form.charges);
          formData.append("is_active", this.form.is_active);
          formData.append("is_deleted", this.form.is_deleted);
          formData.append("rec_created_by_id", this.form.rec_created_by_id);
          formData.append("tax_id", this.form.tax_id);
          formData.append("survey_based",this.form.survey_based == false ? 0 : 1);
          axios.post('/api/create_service', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            this.$router.push({ name: 'services' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              text: 'Services Successfully Created',
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            this.$vs.notify({
              time: 2500,
              title: 'Error',
              text: 'Services Not Created',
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
        