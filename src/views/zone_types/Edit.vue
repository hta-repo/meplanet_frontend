<template>
<vx-card title="Edit Zone Type">
    <div class="mb-10">
        <vs-button color="primary" type="border" style="float:right" @click="$router.push('/zone-types')">Back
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
                <vs-input autocomplete="off" v-validate="'required'" class="w-full" type="text" name="name" v-model="form.name" />
                <span class="text-danger text-sm" v-show="errors.has('name')">{{ errors.first('name') }}</span>
            </div>
        </div>
        <div class="vx-row mb-6">
            <div class="vx-col sm:w-1/3 w-full">
                <span>Type</span>
                <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
            </div>
            <div class="vx-col sm:w-2/3 w-full">
                <ul class="centerx">
                    <li>
                        <vs-checkbox v-model="form.type" :vs-value="form.types[0]">Province</vs-checkbox>
                        <vs-checkbox v-model="form.type" :vs-value="form.types[1]">City</vs-checkbox>
                        <vs-checkbox v-model="form.type" :vs-value="form.types[2]">Area</vs-checkbox>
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
                <vs-select name="status" v-model="form.selected_status">
                    <vs-select-item :key="index" :value="item.value" :text="item.text" v-for="(item,index) in form.status_options" />
                    <span class="text-danger text-sm" v-show="errors.has('status')">{{ errors.first('status') }}</span>
                </vs-select>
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
            form: {
                name: "",
                type: [],
                types: ['Province', 'City', 'Area'],
                status_options: [{
                        value: "1",
                        text: 'Active'
                    },
                    {
                        value: "0",
                        text: 'In-Active'
                    },
                ],
                selected_status: "1"
            }
        }
    },
    mounted() {
        this.getZoneTypeById()
    },
    methods: {
        getZoneTypeById() {
            axios.get('/api/get_zone_type_by_id?id=' + this.$route.params.id, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    this.form.name = result.data.data.zone_typ_name
                    this.form.selected_status = result.data.data.status

                    let fetch_xone_types = result.data.data.zone_typ;
                    this.form.type = fetch_xone_types.split(",");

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
                    formData.append("zone_typ_name", this.form.name);
                    formData.append("zone_typ", this.form.type);
                    formData.append("status", this.form.selected_status);
                    formData.append("id", this.$route.params.id);


                    axios.post('/api/update_zone_type', formData, {
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'Authorization': "Bearer " + store.state.authToken
                            }
                        })
                        .then((result) => {
                            // this.clearForm()
                            this.$router.push({ name: 'zone-types' })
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
        }
    },
}
</script>
