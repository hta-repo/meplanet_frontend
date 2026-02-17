<template>
<vx-card title="Create Product Type">
    <div class="mb-10">
        <vs-button color="primary" type="border" style="float:right" @click="$router.push('/product-type')">Back
        </vs-button>
    </div>

  <form class="mt-20">
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Product Type Name</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="name" v-model="name" />
                <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
            </div>
        </div>
        <!-- <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Product Code</span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input autocomplete="off" class="w-6/12" v-validate="'required'" name="code" v-model="code" />
                <span class="text-danger text-sm" v-show="errors.has('code')">{{ errors.first('code') }}</span>
            </div>
        </div> -->
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Select Custom Fields</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
              <div class="vx-row mb-6" v-for="(value, key) in vendorTypes" :key="key">
                  <div class="vx-col sm:w-2/3 w-full">
                      <ul class="centerx">
                          <li>
                              <vs-checkbox v-model="fields" :vs-value="value">{{ value }}</vs-checkbox>
                          </li>
                      </ul>
                  </div>
              </div>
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
                <vs-select v-validate="'required'" name="status" v-model="status" placeholder="Select Status" width="50%">
                    <vs-select-item v-for="item,index in options" :key="index" :value="item.id" :text="item.label"/>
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
            name: "",
            code: "",
            fields: [],
            status: "1",
            vendorTypes: {},
            options: [{
                    id: "1",
                    label: 'Active'
                },
                {
                    id: "0",
                    label: 'In-Active'
                },
            ]
        }
    },
    mounted() {
        this.getproductTypeFields()
    },
    methods: {

        getproductTypeFields() {
            axios.get('/api/get_custom_field_by_type?type=ProductType', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    let data = result.data.data.fields;
                    this.vendorTypes = data.toString().split(",");
                })
        },

        onSubmit() {
            this.$validator.validateAll().then(result => {
                if (result) {

                    let formData = new FormData();
                    formData.append("name", this.name);
                    formData.append("code", this.code);
                    formData.append("fields", this.fields);
                    formData.append("status", this.status);

                    axios.post('/api/create_product_type', formData, {
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'Authorization': "Bearer " + store.state.authToken
                            }
                        })
                        .then((result) => {
                            // this.clearForm()
                            this.$router.push({ name: 'product-type' })
                            this.$vs.notify({
                                time: 2500,
                                title: 'Success',
                                text: "Product Type successfully created.",
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'success'
                            })
                        }, (err) => {
                            this.$vs.notify({
                                time: 2500,
                                title: 'Error',
                                text: 'Product Type Not Created.',
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'danger'
                            })
                        })
                }
            })
        },
        clearForm() {
            this.name = "";
            this.code = "";
            this.fields = "";
            this.status = "1";
            setTimeout(() => {
                this.errors.clear()
            });
        }
    },
}
</script>
