<template>
<vx-card title="All Product Types">

    <div class="mb-10">
        <vs-button color="success" style="float:right" v-show="$store.state.AppUserRole.product_type_create || $store.state.AppActiveUser.role_id == 1" @click="$router.push('/product-type/create')">Create
        </vs-button>
    </div>

    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
        <p>{{alert_message}}</p>
    </vs-alert><br>

    <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true" @change-page="handleChangePage" :total="totalItems" noDataText="" :data="product_types">
        <template slot="header" class="header-custom-style">
            <ul class="demo-alignment mb-5" style="justify-content:left">
                <li>
                    <vs-select v-model="status">
                        <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item,index in options" />
                    </vs-select>
                </li>
                <li>
                    <vs-button class="ml-2" color="warning" @click="getAllProductTypes">Search</vs-button>
                </li>
            </ul>
        </template>

        <template slot="thead">
            <vs-th>Sr#</vs-th>
            <vs-th>Name</vs-th>
            <!-- <vs-th>Code</vs-th> -->
            <vs-th>Fields</vs-th>
            <vs-th>Status</vs-th>
            <vs-th>Action</vs-th>
        </template>

        <template slot-scope="">
            <vs-tr :key="indextr" v-for="(tr, indextr) in product_types">
                <vs-td>
                    {{product_types[indextr].sr}}
                </vs-td>
                <vs-td :data="product_types[indextr].name">
                    {{product_types[indextr].name}}
                </vs-td>
                <!-- <vs-td :data="product_types[indextr].code">
                    {{product_types[indextr].code}}
                </vs-td> -->
                <vs-td :data="product_types[indextr].fields">
                    {{product_types[indextr].fields}}
                </vs-td>
                <vs-td :data="product_types[indextr].status">
                    <vs-chip v-if="product_types[indextr].status == 1" color="success">Active</vs-chip>
                    <vs-chip v-else color="danger">In-Active</vs-chip>
                </vs-td>
                <vs-td>
                    <router-link v-show="$store.state.AppUserRole.product_type_edit || $store.state.AppActiveUser.role_id == 1" :to="'/product-type/edit/' + product_types[indextr].id">
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" />
                    </router-link>
                    <feather-icon v-show="$store.state.AppUserRole.product_type_delete || $store.state.AppActiveUser.role_id == 1" icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="openConfirm(product_types[indextr].id)" />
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
            'product_types': [],
            'activeConfirm': false,
            'del_product_type_id': '',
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
            search: null
        }
    },
    mounted() {
        this.getAllProductTypes();
    },
    methods: {
        handleChangePage(page) {
            this.page = page;
            this.getAllProductTypes();
        },
        handleSearch(e) {
            this.search = e.target.value;
            this.getAllProductTypes();
        },
        getAllProductTypes() {
            this.$vs.loading()
            var url = '/api/get_all_product_type?status=' + this.status + '&is_deleted=0&page=' + this.page + '&limit=' + this.limit;
            if (this.search)
                url += '&search=' + this.search
            axios.get(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.$vs.loading.close()
                    this.product_types = result.data.data.data
                    this.totalItems = result.data.data.total
                    let sr = result.data.data.from - 1;
                    this.bookings = result.data.data.data.map((obj)=> {
                        obj.sr = sr =sr+1
                        return obj 
                    })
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
        deleteProductType(id) {
            let formData = new FormData();
            formData.append("id", id);
            axios.post('/api/delete_product_type', formData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                .then((result) => {
                    this.getAllProductTypes();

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
            this.del_product_type_id = id;
            this.$vs.dialog({
                type: 'alert',
                color: 'danger',
                title: `Deleting Confirmation`,
                text: 'Are you sure to delete the Product Type ?',
                accept: this.acceptAlert
            })
        },
        acceptAlert() {
            if (this.del_product_type_id) {
                this.deleteProductType(this.del_product_type_id)
            }
            this.$vs.notify({
                color: 'success',
                title: 'Deleted Product Type',
                text: 'Product Type was successfully deleted.'
            })
        }
    }
}
</script>
