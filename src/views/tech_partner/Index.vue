<template>
  <vx-card title="All Tech Partners">

    <div class="mb-10">
      <vs-button color="success" style="float:right"
        v-show="$store.state.AppUserRole.tech_partner_create || $store.state.AppActiveUser.role_id == 1"
        @click="$router.push('/tech_partner/create')">Create
      </vs-button>
    </div>

    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
      <p>{{ alert_message }}</p>
    </vs-alert><br>

    <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true"
      @change-page="handleChangePage" :total="totalItems" noDataText="" :data="tech_partners">
      <template slot="header" class="header-custom-style">
        <ul class="demo-alignment mb-5" style="justify-content:left">
          <li>
            <vs-select v-model="status">
              <vs-select-item :key="index" :value="item.id" :text="item.label" v-for="item, index in options" />
            </vs-select>
          </li>
          <li> <vs-button class="ml-2" color="warning" @click="getAllTechPartnersData">Search</vs-button></li>
        </ul>
      </template>

      <template slot="thead">
        <vs-th>Sr#</vs-th>
        <vs-th>Tech Partner Name</vs-th>
        <vs-th>POC Name</vs-th>
        <vs-th>POC Contact</vs-th>
        <vs-th>Address</vs-th>
        <vs-th>Balance</vs-th>
        <vs-th>Status</vs-th>
        <vs-th>Balance</vs-th>
        <vs-th>Action</vs-th>
      </template>
      <!-- <template slot-scope="{data}"> -->
      <template slot-scope="">
        <vs-tr :key="indextr" v-for="(tr, indextr) in tech_partners">
          <vs-td>
            {{ tech_partners[indextr].sr }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].name">
            {{ tech_partners[indextr].name }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].poc_name">
            {{ tech_partners[indextr].poc_name }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].poc_contact">
            {{ tech_partners[indextr].poc_contact }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].address">
            {{ tech_partners[indextr].address }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].advance_amount">
            {{ tech_partners[indextr].advance_amount }}
          </vs-td>
          <vs-td :data="tech_partners[indextr].status">
            <vs-chip v-if="tech_partners[indextr].status == 1" color="success">Active</vs-chip>
            <vs-chip v-else color="danger">In-Active</vs-chip>
          </vs-td>
          <vs-td>
            <vs-button size="small" class="p-2" color="warning" @click="modalOpen(tech_partners[indextr].id)">Add Balance</vs-button>
          </vs-td>
          <vs-td>
            <router-link v-show="$store.state.AppUserRole.tech_partner_edit || $store.state.AppActiveUser.role_id == 1"
              :to="'/tech_partner/edit/' + tech_partners[indextr].id"><feather-icon icon="EditIcon"
                svgClasses="w-5 h-5 hover:text-primary stroke-current" /></router-link>
            <feather-icon
              v-show="$store.state.AppUserRole.tech_partner_delete || $store.state.AppActiveUser.role_id == 1"
              icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2"
              @click.stop="openConfirm(tech_partners[indextr].id)" />
          </vs-td>
        </vs-tr>
      </template>
    </vs-table>
    <vs-popup class="holamundo" title="Advance Deposit" :active.sync="popupActivo">
      <div style="width: 80%; margin: 0 auto;">
        <vs-input autocomplete="off" class="mb-3" placeholder="Advance Balance" name="advance_amount"
          v-model="advance_amount" style="width: 100%" />
        <vs-textarea rows="5" class="mt-4 mb-3" placeholder="Description" name="advance_amount_description"
          v-model="advance_amount_description" style="width: 100%">
        </vs-textarea>
        <vs-button @click="updateTechnicianAmount()">Submit</vs-button>
      </div>
    </vs-popup>
  </vx-card>
</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'

export default {
  data() {
    return {
      'alert_message': '',
      'alert_type': '',
      'tech_partners': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems: [2],
      limit: 10,
      page: 1,
      totalItems: null,
      popupActivo: false,
      advance_amount: '',
      advance_amount_description: '',
      tech_partner_field: {},
      options: [
        { id: "1", label: 'Active' },
        { id: "0", label: 'In-Active' },
      ],
      status: 1,
      search: null
    }
  },
  mounted() {
    this.getAllTechPartnersData();
  },
  methods: {
    handleChangePage(page) {
      this.page = page;
      this.getAllTechPartnersData();
    },
    handleSearch(e) {
      this.search = e.target.value;
      this.getAllTechPartnersData();
    },
    modalOpen(id) {
      this.popupActivo = true
      axios.get('/api/get_tech_partner_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.tech_partner_field = result.data.data
        })
    },
    updateTechnicianAmount() {

      if (this.advance_amount) {
        let amount = (parseFloat(this.advance_amount) + parseFloat(this.tech_partner_field.advance_amount)).toFixed(2)

        this.$vs.loading()
        let formData = new FormData();
        formData.append("name", this.tech_partner_field.name);
        formData.append("poc_name", this.tech_partner_field.poc_name);
        formData.append("poc_contact", this.tech_partner_field.poc_contact);
        formData.append("address", this.tech_partner_field.address);
        formData.append("status", this.tech_partner_field.status);
        formData.append("advance_amount", amount);
        formData.append("advance_amount_description", this.advance_amount_description);
        formData.append("id", this.tech_partner_field.id);

        axios.post('/api/update_tech_partner', formData, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            this.popupActivo = false
            this.getAllTechPartnersData()
            this.$vs.loading.close()
            this.$vs.notify({
              time: 2000,
              title: 'Advance Deposite updated Successfully',
              text: result.data.message,
              iconPack: 'feather',
              icon: 'icon-alert-circle',
              color: 'success'
            })
          })
      }
      else {
        this.popupActivo = false
        this.$vs.notify({
          time: 2000,
          title: 'Advance Deposite not updated Successfully',
          text: '',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'danger'
        })
      }
    },
    getAllTechPartnersData() {
      this.$vs.loading()
      var url = '/api/get_all_tech_partner?status=' + this.status + '&is_deleted=0&page=' + this.page + '&limit=' + this.limit;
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
          this.tech_partners = result.data.data.data
          this.totalItems = result.data.data.total
          let sr = result.data.data.from - 1;
          this.bookings = result.data.data.data.map((obj) => {
            obj.sr = sr = sr + 1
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
    deleteTechPartner(id) {
      let formData = new FormData();
      formData.append("id", id);
      axios.post('/api/delete_tech_partner', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.getAllTechPartnersData();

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
      this.del_category_id = id;
      this.$vs.dialog({
        type: 'alert',
        color: 'danger',
        title: `Deleting Confirmation`,
        text: 'Are You sure to delete the Tech Partner',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if (this.del_category_id) {
        this.deleteTechPartner(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Tech Partner',
        text: 'Tech Partner was successfully deleted'
      })
    }
  }
}
</script>