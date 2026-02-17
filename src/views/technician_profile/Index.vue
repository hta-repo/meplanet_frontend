<template>
  <vx-card title="All Technician Profile">

    <div class="mb-10">
      <vs-button color="success" style="float:right"
        v-show="$store.state.AppUserRole.technician_profile_create || $store.state.AppActiveUser.role_id == 1"
        @click="$router.push('/technician_profile/create')">Create
      </vs-button>
    </div>

    <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
      <p>{{ alert_message }}</p>
    </vs-alert><br>

    <vs-table search @keyup.enter.native="handleSearch" :max-items="limit" pagination :sst="true"
      @change-page="handleChangePage" :total="totalItems" noDataText="" :data="user_Profile">
      <template slot="header" class="header-custom-style">
        <ul class="demo-alignment mb-5" style="justify-content:right">

          <li> <img src="./../../../public/csv.png" style="float:right;cursor: pointer;" @click="DownloadFile()"
              width="40" height="50"></li>

        </ul>
      </template>
      <template slot="thead">
        <vs-th>Sr#</vs-th>
        <vs-th>Name</vs-th>
        <vs-th>Designation</vs-th>
        <vs-th>Personal Phone #</vs-th>
        <vs-th>Official Phone #</vs-th>
        <vs-th>CNIC</vs-th>
        <vs-th>Action</vs-th>
      </template>
      <vs-tr :key="indextr" v-for="(tr, indextr) in user_Profile" v-if="user_Profile[indextr].user">
        <vs-td>
          {{ user_Profile[indextr].sr }}
        </vs-td>
        <vs-td>
          {{ user_Profile[indextr].user.full_name }}
        </vs-td>
        <template v-for="designation in allDesignations">
          <vs-td v-if="designation.id == user_Profile[indextr].designation_id" :key='designation.id'>
            {{ designation.name }}
          </vs-td>
        </template>
        <vs-td :data="user_Profile[indextr].p_phone">
          {{ user_Profile[indextr].p_phone }}
        </vs-td>
        <vs-td :data="user_Profile[indextr].o_phone">
          {{ user_Profile[indextr].o_phone }}
        </vs-td>
        <vs-td :data="user_Profile[indextr].cnc">
          {{ user_Profile[indextr].cnc }}
        </vs-td>
        <vs-td>
          <router-link
            v-show="$store.state.AppUserRole.technician_profile_edit || $store.state.AppActiveUser.role_id == 1"
            :to="'/technician_profile/edit/' + user_Profile[indextr].id"><feather-icon icon="EditIcon"
              svgClasses="w-5 h-5 hover:text-primary stroke-current" /></router-link>
          <feather-icon
            v-show="$store.state.AppUserRole.technician_profile_view || $store.state.AppActiveUser.role_id == 1"
            @click="open(user_Profile[indextr].id)" icon="EyeIcon"
            svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" />
          <feather-icon
            v-show="$store.state.AppUserRole.technician_profile_delete || $store.state.AppActiveUser.role_id == 1"
            icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2"
            @click.stop="openConfirm(user_Profile[indextr].id)" />
        </vs-td>
      </vs-tr>
    </vs-table>

    <template id="modal-template">
      <div class="modal-mask" v-show="show" transition="modal">
        <div class="modal-container">
          <div class="modal-header">
            <slot name="header">
              <div class="vx-row mb-6">
                <div class="vx-col sm:w-2/3 w-full">
                  <div class="w-10/12">
                    <h1>View Profile</h1>
                  </div>
                </div>
                <div class="vx-col sm:w-1/3 w-full">
                  <vs-button color="success" style="float:right;" @click="close()">X</vs-button>
                </div>
              </div>
            </slot>
          </div>
          <component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown p-0 mb-10"
            :settings="settings" :key="$vs.rtl">
            <div class="modal-body">
              <slot name="body">
                <form>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Technician Name</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <vs-input class="w-10/12" name="user_id" v-model="users.full_name" :readonly="form.user_id"
                        v-for="(users, index) in allUsers" :key="index" v-if="users.id == form.user_id" />
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Designation</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <vs-input class="w-10/12" name="designation_id" v-model="designation.name"
                        :readonly="form.designation_id" v-for="(designation, index) in allDesignations" :key="index"
                        v-if="designation.id == form.designation_id" />
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Personal Phone No</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <vs-input class="w-10/12" name="p_phone" v-model="form.p_phone" :readonly="form.p_phone" />
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Official Phone No</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <vs-input class="w-10/12" name="o_phone" v-model="form.o_phone" :readonly="form.o_phone" />
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>CNIC</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <vs-input class="w-10/12" name="cnc" v-model="form.cnc" :readonly="form.cnc" />
                    </div>
                  </div>

                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Assign Vehicle</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <table style="border: 1px solid lightgray;width: 83.5%;border-radius: 6px;">
                        <tr v-for="(veh, index) in vehicles" :key="index">
                          <td style="padding: 4px;">{{ veh }}</td>
                        </tr>
                      </table>
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Assign Toolkit</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <table style="border: 1px solid lightgray;width: 83.5%;border-radius: 6px;">
                        <tr v-for="(toolkit, index) in toolkits" :key="index">
                          <td style="padding: 4px;">{{ toolkit }}</td>
                        </tr>
                      </table>
                    </div>
                  </div>
                  <div class="vx-row mb-6">
                    <div class="vx-col sm:w-1/3 w-full">
                      <span>Assign Assets</span>
                    </div>
                    <div class="vx-col sm:w-2/3 w-full">
                      <table style="border: 1px solid lightgray;width: 83.5%;border-radius: 6px;">
                        <tr v-for="(asset, index) in assets" :key="index">
                          <td style="padding: 4px;">{{ asset }}</td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </form>
              </slot>
            </div>
          </component>
          <div class="modal-footer">
            <slot name="footer">
              <vs-button @click="close()">Close</vs-button>
            </slot>
          </div>
        </div>
      </div>
    </template>
  </vx-card>

</template>

<script>
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'

export default {
  components: {
    VuePerfectScrollbar
  },
  data() {
    return {
      settings: {
        maxScrollbarLength: 60,
        suppressScrollX: true,
        wheelSpeed: .60,
      },
      form: {
        user_id: "",
        designation_id: "",
        p_phone: "",
        o_phone: "",
        cnc: "",
      },
      'alert_message': '',
      'alert_type': '',
      'user_Profile': [],
      'activeConfirm': false,
      'del_category_id': '',
      descriptionItems: [2],
      allUsers: {},
      allDesignations: {},
      limit: 10,
      page: 1,
      totalItems: null,
      search: null,
      status: 1,
      isModalVisible: false,
      show: false,
      assets: [],
      toolkits: [],
      vehicles: [],
    }
  },
  computed: {
    scrollbarTag() { return this.$store.getters.scrollbarTag },
  },
  mounted() {
    this.getAllUserProfilesData();
    this.getAllUsersData();
    this.getAllDesignationsData();
  },
  methods: {
    handleChangePage(page) {
      this.page = page;
      this.getAllUserProfilesData();
    },
    handleSearch(e) {
      this.search = e.target.value;
      this.getAllUserProfilesData();
    },
    DownloadFile() {
      this.$vs.loading()
      var url = '/api/download_all_tech?page=' + this.page + '&limit=' + this.limit;
      if (this.search)
        url += '&search=' + this.search;
      axios.get(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.$vs.loading.close()
          // let file = result.data.data
          console.log(result)
          let blob = new Blob([result.data.data], {
            type: 'text/csv'
          })
          let link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          link.download = 'TechnicianList.csv'
          link.click()
        }, (err) => {
          this.$vs.loading.close()
          let text = "Server Error"
          // if(err.response.status == 403)
          // text =  err.response.data.data.message
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Error',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    getAllUserProfilesData() {
      this.$vs.loading()
      var url = '/api/get_all_user_profile?role_id=53&is_active=' + this.status + '&is_deleted=0&page=' + this.page + '&limit=' + this.limit;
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
          console.log(result.data.data.data)
          this.user_Profile = result.data.data.data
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

    open(id) {
      this.show = true;
      axios.get('/api/get_user_profile_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.form.user_id = result.data.data.user_id
          this.form.designation_id = result.data.data.designation_id
          this.form.p_phone = result.data.data.p_phone
          this.form.o_phone = result.data.data.o_phone
          this.form.cnc = result.data.data.cnc

          this.form.vehicle_id = result.data.data.vehicle_id
          this.GetVehicleData = result.data.data.assignment
          let list = result.data.data.assignment

          let res = list.filter(val => val.vehicle !== null);
          let vehicle_object = Object.entries(res).map(([key, value]) => value.vehicle)
          this.vehicles = Object.entries(vehicle_object).map(([key, value]) => value.reg_no)

          // for (let index = 0; index < vehicle_value.length; index++) {
          //     this.vehicles[index] = vehicle_value[index];
          //     console.log(this.vehicles, 'vehicle')
          // }

          let asset = list.filter(val => val.asset !== null);
          let asset_object = Object.entries(asset).map(([key, value]) => value.asset)
          this.assets = Object.entries(asset_object).map(([key, value]) => value.mobile_no)

          // for (let index = 0; index < asset_value.length; index++) {
          //     this.assets[index] = asset_value[index];
          //     console.log(this.assets, 'assets')
          // }

          let toolkit = list.filter(val => val.toolkit !== null);
          let toolkit_object = Object.entries(toolkit).map(([key, value]) => value.toolkit)
          this.toolkits = Object.entries(toolkit_object).map(([key, value]) => value.name)
          // console.log(toolkit_value)
          // for (let index = 0; index < toolkit_value.length; index++) {
          //     this.toolkits[index] = toolkit_value[index];
          //     console.log(this.toolkits, 'toolkits')
          // }

          this.$vs.notify({
            time: 2500,
            title: 'Success',
            text: result.data.message,
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'success'
          })
        })
    },

    close() {
      this.show = false;
    },

    getAllUsersData() {
      axios.get('/api/all_users?role_id=53', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allUsers = result.data.data })
    },
    getAllDesignationsData() {
      axios.get('/api/get_all_designation?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allDesignations = result.data.data })
    },

    deleteTechProfile(id) {
      let formData = new FormData();
      formData.append("id", id);
      formData.append("status", "0");
      axios.post('/api/delete_user_profile', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.getAllUserProfilesData();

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
        text: 'Are You sure to delete the Technician Profile',
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      if (this.del_category_id) {
        this.deleteTechProfile(this.del_category_id)
      }
      this.$vs.notify({
        color: 'danger',
        title: 'Deleted Technician Profile',
        text: 'The Technician Profile was successfully deleted'
      })
    }
  }
}
</script>
<style  lang="scss" scoped>
.modal-mask {
  position: fixed;
  z-index: 1000000;
  top: 0;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, .5);
  display: table;
  transition: opacity .3s ease;
}

.modal-container {
  width: 50%;
  margin: 5% auto;
  padding: 20px 20px 30px;
  background-color: #fff;
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  font-family: Helvetica, Arial, sans-serif;
}

.modal-header {

  h1 {
    font-size: 30px;
    margin: 10px 0px 50px 10px;
  }
}

.modal-body {

  margin: 20px 0;
}
</style>