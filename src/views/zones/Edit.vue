<template>
<vx-card title="Zone Edit">
    <div class="mb-10">
        <vs-button color="primary" type="border" style="float:right" @click="$router.push('/zones')">Back
        </vs-button>
    </div>

  <form class="mt-20">
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Name</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input autocomplete="off" v-validate="'required'" class="w-6/12" type="text" name="name" v-model="form.name" />
                <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
            </div>
        </div>
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Zone Code</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <vs-input readonly autocomplete="off" v-validate="'required'" class="w-6/12" type="text" name="code" v-model="form.code" />
                <span class="text-danger text-sm" v-show="errors.has('code')">{{ errors.first('code') }}</span>
            </div>
        </div>
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Type</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div name="type" class="vx-col sm:w-2/3 w-full">
                <vs-select v-model="form.type" v-validate="'required'" name="type" autocomplete placeholder="" width="50%">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="item.id" :text="item.zone_typ_name" v-for="(item,index) in zone_types_options" />
                </vs-select>
                <span class="text-danger text-sm" v-show="errors.has('type')">{{ errors.first('type') }}</span>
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
                <vs-select name="status" v-validate="'required'" v-model="form.status" width="50%">
                    <vs-select-item :key="index" :value="item.value" :text="item.text" v-for="(item,index) in form.status_options" />
                    <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
                </vs-select>
            </div>
        </div>
        <div class="vx-row">
            <div class="vx-col sm:w-2/3 w-full ml-auto">
                <vs-button type="filled" class="mr-3 mb-2" @click.prevent="onSubmit">Update</vs-button>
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
                code: "",
                name: "",
                type: '',
                status_options: [{
                        value: "1",
                        text: 'Active'
                    },
                    {
                        value: "0",
                        text: 'In-Active'
                    },
                ],
                status: "1"
            },
            zone_types_options: [],
        }
    },
    mounted() {
        this.getZoneById()
        this.getAllZoneTypes()
    },
    methods: {
        getZoneById() {
            axios.get('/api/get_zone_by_id?id=' + this.$route.params.id, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    this.form.code = result.data.data.zone_code
                    this.form.name = result.data.data.zone_name
                    this.form.status = result.data.data.status
                    this.form.type = result.data.data.zone_typ_id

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
                    formData.append("zone_code", this.form.code);
                    formData.append("zone_name", this.form.name);
                    formData.append("status", this.form.status);
                    formData.append("zone_typ_id", this.form.type);
                    formData.append("id", this.$route.params.id);

                    axios.post('/api/update_zone', formData, {
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'Authorization': "Bearer " + store.state.authToken
                            }
                        })
                        .then((result) => {
                            // this.clearForm()
                            this.$router.push({ name: 'zones' })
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
                }
            })
        },
        getAllZoneTypes() {
            axios.get('/api/get_all_zone_type?status='+1, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    if(result){
                        this.zone_types_options = result.data.data;
                    }
                })
        },
    },
}
</script>
