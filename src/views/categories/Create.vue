<template>
  <vx-card title="Category Create">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/categories')">Back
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
        <vs-input autocomplete="off"  ref="cat_file"  type="file" class="w-full" @change="getFile"/>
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
        <vs-input autocomplete="off" v-validate="'required'" class="w-full" type="email" name="name" v-model="name"/>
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
        <span>Status</span>
        <span class="pl-1">
          <vs-icon color="red">*</vs-icon>
        </span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <!-- <v-select v-model="selected" :options="options" :dir="$vs.rtl ? 'rtl' : 'ltr'" /><br> -->
        <vs-select  v-model="status" >
          <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button type="filled" class="mr-3 mb-2" @click.prevent="onSubmit">Submit</vs-button>
        <!-- <vs-button color="warning" type="border" class="mb-2" @click="input1 = input2 = input3 = input4 = input4 = ''; check1 = false;">Reset</vs-button> -->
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
      cat_file:null,
      name:"",
      description:"",
      status:"1",
      data_copy:{},
      options:[
        {id: "1", label: 'Active'},
        {id: "0", label: 'In-Active'},
      ],
      previewImage:null
    }
  },
  methods: {
    getFile(e){
      let file = e.target.files[0];
      this.cat_file = file
      this.previewImage = URL.createObjectURL(file)
    },
    onSubmit(){
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("image", this.cat_file);
          formData.append("category_name", this.name);
          formData.append("description", this.description);
          formData.append("is_active",1);

          axios.post('/api/create_category', formData ,{
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            // this.clearForm()
            this.$router.push({ name: 'categories' })
            this.$vs.notify({
              time: 2500,
              title: 'Success',
              //text: result.data.message,
              text: "Category succesfully created",
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
            
            
          }, (err) => {
            console.log(err.response)
            let text = "Category Not created"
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
      this.cat_file = null
      this.previewImage = null
      this.name = ''
      this.description = ''
      setTimeout(()=>{
        this.errors.clear()
      });

    }
  },
}
</script>
        