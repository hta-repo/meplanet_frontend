<template>
<vx-card title="Edit Product Type">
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
                <div class="vx-row mb-6" v-for="(value, key) in customFieldds" :key="key">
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
                    <vs-select-item v-for="item,index in options" :key="index" :value="item.id" :text="item.label" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
            </div>
        </div>
        <div class="vx-row">
            <div class="vx-col sm:w-2/3 w-full ml-auto">
                <vs-button class="mr-3 mb-2" @click="onSubmit">Update</vs-button>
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
            status: "",
            customFieldds: {},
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
        this.getProductTypeByID();
        this.getCustomFields();
    },
    methods: {
        getCustomFields() {
            axios.get('/api/get_custom_field_by_type?type=ProductType', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                        let fields = result.data.data.fields
                        this.customFieldds = fields.toString().split(",");
                    })
        },
        getProductTypeByID() {
            axios.get('/api/get_product_type_by_id?id=' + this.$route.params.id, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    this.name = result.data.data.name
                    this.code = result.data.data.code
                    this.status = result.data.data.status

                    let fields = result.data.data.fields
                    this.fields = fields.toString().split(",");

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
                    formData.append("name", this.name);
                    formData.append("code", this.code);
                    formData.append("fields", this.fields);
                    formData.append("status", this.status);
                    formData.append("id", this.$route.params.id);

                    axios.post('/api/update_product_type', formData, {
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
                                title: 'Product Type updated successfully.',
                                text: result.data.message,
                                iconPack: 'feather',
                                icon: 'icon-alert-circle',
                                color: 'success'
                            })

                        }, (err) => {
                            this.$vs.notify({
                                time: 2500,
                                title: 'Error',
                                text: 'Product Type Not Update',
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
