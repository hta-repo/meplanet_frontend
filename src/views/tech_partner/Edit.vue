<template>
  <vx-card title="Edit Tech Partner">
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/tech_partner')">Back
      </vs-button>
    </div>

    <form class="mt-20">
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Tech Partner Name</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="form.name" />
          <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>POC Name</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="poc_name" v-model="form.poc_name" />
          <span class="text-danger text-sm" v-show="errors.has('poc_name')">{{ errors.first('poc_name') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>POC Contact</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" maxlength="11" pattern="\d{11}" v-validate="'required'"
            name="poc_contact" v-model="form.poc_contact" />
          <span class="text-danger text-sm" v-show="errors.has('poc_contact')">{{ errors.first('poc_contact') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Address</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="address" v-model="form.address" />
          <span class="text-danger text-sm" v-show="errors.has('address')">{{ errors.first('address') }}</span>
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
          <vs-select v-validate="'required'" name="status" v-model="form.status" placeholder="Select Status"
            width="50%">
            <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="(item, index) in options" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
          <vs-button color="warning" type="border" class="mb-2" @click="clearForm()">Reset</vs-button>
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
      form: {
        name: "",
        poc_name: "",
        poc_contact: "",
        address: "",
        status: "",
      },
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ]
    }
  },
  mounted() {
    this.getTechPartnerData();
  },
  methods: {
    getTechPartnerData() {
      axios.get('/api/get_tech_partner_by_id?id=' + this.$route.params.id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.form.name = result.data.data.name
          this.form.poc_name = result.data.data.poc_name
          this.form.poc_contact = result.data.data.poc_contact
          this.form.address = result.data.data.address
          this.form.status = result.data.data.status
          this.form.advance_amount = result.data.data.advance_amount

          this.$vs.notify({
            time: 2500,
            title: 'Success',
            text: result.data.message,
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
    onSubmit() {
      this.$validator.validateAll().then(result => {
        if (result) {
          let formData = new FormData();
          formData.append("name", this.form.name);
          formData.append("poc_name", this.form.poc_name);
          formData.append("poc_contact", this.form.poc_contact);
          formData.append("address", this.form.address);
          formData.append("status", this.form.status);
          formData.append("advance_amount", this.form.advance_amount);
          formData.append("id", this.$route.params.id);

          axios.post('/api/update_tech_partner', formData, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              // this.clearForm()
              this.$router.push({ name: 'tech_partner' })
              this.$vs.notify({
                time: 3000,
                title: 'Tech Partner updated Successfully',
                text: result.data.message,
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'success'
              })


            }, (err) => {
              this.$vs.notify({
                time: 3000,
                title: 'Error',
                text: 'Server Error',
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'danger'
              })
            })
        }
      })
    },
    clearForm() {
      this.form.name = "";
      this.form.poc_name = "";
      this.form.poc_contact = "";
      this.form.address = "";
      this.form.status = "";
      setTimeout(() => {
        this.errors.clear()
      });
    }
  },
}
</script>
