<template>
<vx-card title="All Zones">

    <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.zone_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/zone/create')">Create
        </vs-button>
    </div>

    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
        <p>{{alert_message}}</p>
    </vs-alert><br>

    <vs-table search @keyup.enter.native="handleSearch" :data="zones" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="">
        <template slot="header" class="header-custom-style">
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                    <vs-select v-model="status">
                        <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                    </vs-select>
                </li>
                <li>
                    <vs-button class="ml-2" color="warning" @click="getAllZones">Search</vs-button>
                </li>
            </ul>
        </template>
        <template slot="thead">
            <vs-th>Name</vs-th>
            <vs-th>Code</vs-th>
            <vs-th>Zone Type</vs-th>
            <vs-th>Status</vs-th>
            <vs-th>Action</vs-th>
        </template>

        <template>
            <vs-tr :key="indextr" v-for="(tr, indextr) in zones">
                <vs-td :data="zones[indextr].zone_name">
                    {{zones[indextr].zone_name}}
                </vs-td>
                <vs-td :data="zones[indextr].zone_code">
                    {{zones[indextr].zone_code}}
                </vs-td>
                <template v-for="zone_type in allZoneTypes">
                    <vs-td v-if="zone_type.id == zones[indextr].zone_typ_id" :key='zone_type.id'>
                        {{ zone_type.zone_typ_name }}
                    </vs-td>
                  </template>
                <vs-td :data="zones[indextr].status">
                    <vs-chip v-if="zones[indextr].status == 1" color="success">Active</vs-chip>
                    <vs-chip v-else color="danger">In-Active</vs-chip>
                </vs-td>
                <vs-td>
                    <router-link v-show="$store.state.AppUserRole.zone_edit || $store.state.AppActiveUser.role_id == 1" :to="'/zone/edit/' + zones[indextr].id">
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" />
                    </router-link>
                    <feather-icon v-show="$store.state.AppUserRole.zone_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(zones[indextr].id)" />
                </vs-td>
            </vs-tr>
        </template>
    </vs-table>
</vx-card>
</template>

<script>

import axios from './../../axios.js'
import store from './../../store/store.js'

export default {
    data() {
        return {
            'alert_message': '',
            'alert_type': '',
            'zones': [],
            'activeConfirm': false,
            'del_zone_id': '',
            limit: 10,
            page: 1,
            totalItems: null,
            options: [{
                    id: "1",
                    label: 'Active'
                },
                {
                    id: "0",
                    label: 'In-Active'
                },
            ],
            status: 1,
            search: null,
            allZoneTypes:{},
        }
    },
    mounted() {
        this.getAllZones();
        this.getAllZoneTypes();
    },
    methods: {
        handleChangePage(page) {
            this.page = page;
            this.getAllZones();
        },
        handleSearch(e) {
            this.search = e.target.value;
            this.getAllZones();
        },
        getAllZones() {
            this.$vs.loading()
            var url = '/api/get_all_zone?status=' + this.status + '&page=' + this.page + '&limit=' + this.limit;
            if (this.search){
                url += '&search=' + this.search;
            }
            axios.get(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.$vs.loading.close()
                    this.zones = result.data.data.data
                    this.totalItems = result.data.data.total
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
        getAllZoneTypes(){
            axios.get('/api/get_all_zone_type?status=1', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization' : "Bearer "+store.state.authToken
                }
            })
            .then((result) => { this.allZoneTypes = result.data.data }, (err) => {})
        },
        deleteZone(id) {
            let formData = new FormData();
            formData.append("id", id);
            axios.post('/api/delete_zone', formData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {

                    this.$vs.notify({
                      time: 2500,
                      title: 'Success',
                      text: "Zone successfully deleted.",
                      // text: result.data.message,
                      iconPack: 'feather',
                      icon: 'icon-alert-circle',
                      color: 'success'
                    })
                    this.getAllZones();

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
            this.del_zone_id = id;
            this.$vs.dialog({
                type: 'alert',
                color: 'danger',
                title: `Deleting Confirmation`,
                text: 'Are you sure to delete the zone?',
                accept: this.acceptAlert
            })
        },
        acceptAlert() {
            if (this.del_zone_id) {
                this.deleteZone(this.del_zone_id)
            }
        }
    }
}
</script>
