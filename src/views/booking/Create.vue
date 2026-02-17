<template>
  <vx-card title="Booking Create">
    <div class="vx-row">
      <div class="vx-col sm:w-1/3 w-full"></div>
      <div class="vx-col sm:w-2/3 w-full" style="width: 41% !important">
        <vx-input-group class="mb-base">
          <vs-input autocomplete="off" placeholder="Search Booking" name="name" v-model="search_booking" />
          <template slot="append">
            <div class="append-text btn-addon">
              <vs-button color="primary" @click="BookingSearch">Search</vs-button>
            </div>
          </template>
        </vx-input-group>
      </div>
    </div>
    <div class="mb-10">
      <vs-button color="primary" type="border" style="float:right" @click="$router.push('/booking')">Back
      </vs-button>
    </div>
    <template id="booking-modal-template">
      <div class="modal-mask" v-show="view" transition="modal">
        <div class="modal-contain">
          <div class="modal-header">
            <slot name="header">
              <div class="vx-row mb-6">
                <div class="vx-col sm:w-2/3 w-full">
                  <div class="w-10/12">
                    <h1>Booking</h1>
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
                <vs-table :data="allSearchBooking">
                  <template>
                    <vs-th>Booking No</vs-th>
                    <vs-th>Customer Name</vs-th>
                    <vs-th>Phone</vs-th>
                    <vs-th>Address</vs-th>
                    <vs-th>Date</vs-th>
                    <vs-th>No. of Appliances</vs-th>
                    <vs-th>Action</vs-th>
                  </template>
                  <template>
                    <vs-tr :key="indextr" v-for="(tr, indextr) in allSearchBooking">
                      <vs-td>
                        {{ allSearchBooking[indextr].booking_id }}
                      </vs-td>
                      <vs-td>
                        {{
                          allSearchBooking[indextr].user == undefined ? ' ' : allSearchBooking[indextr].user.full_name
                        }}
                      </vs-td>
                      <vs-td>
                        {{ allSearchBooking[indextr].phone }}
                      </vs-td>
                      <vs-td>
                        {{ allSearchBooking[indextr].location }}
                      </vs-td>
                      <vs-td>
                        {{ dateFormat(allSearchBooking[indextr].booking_date) }}--{{
                          timeFormat(allSearchBooking[indextr].booking_time)
                        }}
                      </vs-td>
                      <vs-td>
                        {{ allSearchBooking[indextr].appliance_quantity }}
                      </vs-td>
                      <vs-td>
                        <template v-if="allSearchBooking[indextr].status_id == 3">
                          <vs-button color="warning" type="border"
                            @click="getBookingthroughSearch(allSearchBooking[indextr].id)">Select</vs-button>
                        </template>
                      </vs-td>
                    </vs-tr>
                  </template>
                </vs-table>
              </slot>
            </div>
          </component>
          <div class="modal-footer">
            <slot name="footer">
              <vs-button color="primary" @click="close()">Close</vs-button>
            </slot>
          </div>
        </div>
      </div>
    </template>
    <template id="phone-modal-template">
      <div class="modal-mask" v-show="show" transition="modal">
        <div class="modal-container">
          <div class="modal-header">
            <slot name="header">
              <div class="vx-row mb-6">
                <div class="vx-col sm:w-2/3 w-full">
                  <div class="w-10/12">
                    <h1>Add User</h1>
                  </div>
                </div>
                <div class="vx-col sm:w-1/3 w-full">
                  <vs-button color="success" style="float:right;" @click="close()">X</vs-button>
                </div>
              </div>
            </slot>
          </div>
          <div class="modal-body">
            <slot name="body">
              <form>
                <div class="vx-row mb-6">
                  <div class="vx-col sm:w-1/3 w-full">
                    <span>User Name</span>
                    <span class="pl-1">
                      <vs-icon color="red">*</vs-icon>
                    </span>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <vs-input class="w-10/12" name="user_name" v-model="form.user_name" v-validate="'required'" />
                    <span class="text-danger text-sm" v-show="errors.has('user_name')">{{
                      errors.first('user_name')
                    }}</span>
                  </div>
                </div>
                <div class="vx-row mb-6">
                  <div class="vx-col sm:w-1/3 w-full">
                    <span>Phone #</span>
                    <span class="pl-1">
                      <vs-icon color="red">*</vs-icon>
                    </span>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <vs-input @keypress="validate($event)" maxlength="11" class="w-10/12" name="phone"
                      v-model="form.phone" v-validate="'required|length:11'" />
                    <span class="text-danger text-sm" v-show="errors.has('phone')">{{ errors.first('phone') }}</span>
                  </div>
                </div>
                <div class="vx-row mb-6">
                  <div class="vx-col sm:w-1/3 w-full">
                    <span>Email</span>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <vs-input type="email" class="w-10/12" name="email" v-model="email" />
                  </div>
                </div>
              </form>
            </slot>
          </div>
          <div class="modal-footer">
            <slot name="footer">
              <vs-button @click="AddnewUser">Add User</vs-button>
            </slot>
          </div>
        </div>
      </div>
    </template>
    <form class="mt-20" id="booking_form">
      <template>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Customer Phone</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
          </div>
          <div class="vx-col sm:w-2/3 w-full" style="width: 42% !important">
            <vx-input-group>
              <!-- <vs-input autocomplete="off" @keypress="validate($event)" maxlength="11" placeholder="Search Phone"
                name="phone" v-model="form.phone" @keyup="getAllUsersData" /> -->
                <vs-input autocomplete="off" @keypress="validate($event)" maxlength="11" placeholder="Search Phone"
                name="phone" v-model="form.phone" @keyup.enter="getAllUsersData" />
              <template slot="append">
                <div class="append-text btn-addon">
                  <vs-button color="warning" @click="addNewUser">Add User</vs-button>
                </div>
              </template>
            </vx-input-group>
            <div class="vx-col w-full phone">
              <template v-if="allUsers.length > 0">
                <div class="phone_dropdown" v-for="(user, index) in allUsers" :key="index">
                  <p @click="getUserByPhoneNo(user.phone)">{{ user.phone }}</p>
                </div>
              </template>
              <template v-else>
                <div class="phone_dropdown">
                  <p>Data Not Available ..</p>
                </div>
              </template>
            </div>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Customer Name</span>
            <span class="pl-1">
              <vs-icon color="red">*</vs-icon>
            </span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input autocomplete="off" v-validate="'required'" name="user_name" class="w-6/12"
              v-model="form.user_name" />
            <span class="text-danger text-sm" v-show="errors.has('user_name')">{{ errors.first('user_name') }}</span>
          </div>
        </div>
      </template>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Category</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="category_id" v-model="form.category_id"
            @change="changeCategory($event)" placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.category_name"
              v-for="(item, index) in allCategories" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('category_id')">{{ errors.first('category_id') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Sub Category</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select multiple v-validate="'required'" autocomplete name="sub_category" v-model="form.sub_category_id"
            placeholder="Please Select One" width="50%" @change="SelectServices_from_subCat($event)">
            <vs-select-item :key="index" :value="item.id" :text="item.sub_category_name"
              v-for="(item, index) in allSubCategories" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('sub_category')">{{
            errors.first('sub_category')
          }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Customer Address</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input name="UsernearByAddress" class="w-6/12" v-model="UsernearByAddress" @keydown.13.prevent />
        </div>
      </div>
      <!-- <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Near By Address</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <span class="text-danger text-sm" v-show="errors.has('location')">{{ errors.first('location') }}</span>
          <input id="map" type="text" ref="address" @keydown.13.prevent
            style="width: 50%;height: 40px;border: 1px solid rgba(0, 0, 0, 0.2);padding: 10px;border-radius: 5px;">
          <input type="hidden" id="lat" name="lat" />
          <input type="hidden" id="lng" name="lng" />
          <vs-input v-validate="'required'" name="address" class="w-6/12" v-model="address" @keydown.13.prevent />
          <span class="text-danger text-sm" v-show="errors.has('address')">{{ errors.first('address') }}</span>
        </div>
      </div> -->
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Area</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="area" v-model="form.area_id" placeholder="" width="50%"
            @change="SelectAreaID($event)">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allAreas" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('area')">{{ errors.first('area') }}</span>
        </div>
      </div>
      <vs-input type="hidden" autocomplete="off" class="w-6/12" v-validate="'required'" name="appliance_quantity"
        v-model="form.appliance_quantity" disabled style="background-color: #EEE;" />
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Booking Date</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <flat-pickr v-model="form.booking_date" v-validate="'required'" @on-change="dateChange($event)"
            name="booking_date" :config="configdatePicker" />
          <span class="text-danger text-sm" v-if="booking_date_required_error !== ''">{{
            booking_date_required_error
          }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Booking Time</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="booking_time" v-model="form.booking_time"
            @change="SelectBookingTime($event)" placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="t_index" :value="t_slots.slots + ':00'" :text="t_slots.time"
              v-for="(t_slots, t_index) in time_slots" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('booking_time')">{{
            errors.first('booking_time')
          }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Client Comments</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full vendor_values">
          <vs-textarea cols="5" rows="5" name="client_comments" v-model="form.comments">
          </vs-textarea>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Booking Size/Duration</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="booking_hours" v-model="form.booking_hours"
            placeholder="" width="50%" @change="SelectBookingHours($event)">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.value" :text="item.name"
              v-for="(item, index) in allBookingDuration" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('booking_hours')">{{
            errors.first('booking_hours')
          }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Source</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="source" v-model="form.source" placeholder=""
            width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.name" :text="item.label" v-for="(item, index) in source_value" />
          </vs-select>
          <span class="text-danger text-sm" v-show="errors.has('source')">{{ errors.first('source') }}</span>
        </div>
      </div>
      <div class="vx-row mb-6" v-if="form.source == 'TP'">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Tech Partner</span>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-select v-validate="'required'" autocomplete name="tech_partner_id" v-model="form.tech_partner_id"
            placeholder="" width="50%">
            <vs-select-item value="" text="Please Select One" />
            <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in allTechPartner" />
          </vs-select>
          <span class="text-danger text-sm" v-if="Techpartner_error">{{ Techpartner_error }}</span>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Assign to Technician(s)</span>
        </div>
        <div class="vx-col sm:w-1/3 w-full">
          <multiselect name="booking_to_user" v-model="form.booking_to_user" :multiple="true" label="name_desg"
            track-by="user_id" :options="bookingToUser" :taggable="true" @tag="addTag" tag-position="bottom">
          </multiselect>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
          <span>Staff Note</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
          <vs-textarea name="staff_note" class="w-6/12" v-model="form.staff_note" />
          <span class="text-danger text-sm" v-show="errors.has('staff_note')">{{ errors.first('staff_note') }}</span>
        </div>
      </div>

      <vs-divider v-if="service_count > 0"> Add Services </vs-divider>
      <div class="vx-row" v-if="service_count > 0">
        <div class="vx-card">
          <div class="vx-card__body">
            <template v-if="warrenty_user == 1">
              <div class="vx-row" v-for="(item, index) in service_items" :key="index">
                <div class="vx-col sm:w-4/12 w-full">
                  <vs-select autocomplete class="sm:w-full" v-validate="'required'" label="Service"
                    v-model="item.service_id" placeholder="" @change="SelectServiceID($event, index)">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="index" :value="item.id" :text="item.name"
                      v-for="(item, index) in allServices" />
                  </vs-select>
                </div>
                <template>
                  <div class="vx-col sm:w-2/12 w-full">
                    <vs-input autocomplete label="Service Charges" min="0" type="number" class="w-full"
                      name="service_charges" v-model="item.charges" width="50%" disabled />
                    <vs-input type="hidden" autocomplete="off" min="0" class="w-full" name="services_uom_id"
                      v-model="item.uom_id" width="50%" />
                  </div>
                  <template v-if="item.survey_based == 0">
                    <div class="vx-col sm:w-2/12 w-full">
                      <vs-input autocomplete="off" label="Appliances" min="1" type="number" @keyup="qChange()"
                        class="w-full" name="item.quantity" v-model="item.quantity" width="50%" />
                    </div>
                    <div class="vx-col sm:w-2/12 w-full">
                      <vs-input autocomplete="off" label="Service Total Amount" min="0" type="number" class="w-full"
                        name="item.total_amount" v-model="item.total_amount" width="50%" disabled />
                    </div>
                  </template>
                  <template v-else>
                    <div class="vx-col sm:w-2/12 w-full">
                      <vs-input autocomplete="off" label="UOM" class="w-full" name="item.uom_object"
                        v-model="item.uom_object.unit" width="50%" disabled />
                    </div>
                    <div class="vx-col sm:w-2/12 w-full pt-8">
                      <h5>Survey Based</h5>
                    </div>
                  </template>
                  <div class="vx-col sm:w-2/12 w-full">
                    <vs-button
                      v-show="$store.state.AppUserRole.booking_add_services || $store.state.AppActiveUser.role_id == 1"
                      type="border" class="mr-3 mb-2 mt-6" color="warning"
                      @click="deleteService(index, item.booking_service_id)">Delete</vs-button>
                  </div>
                </template>
              </div>
            </template>
            <template v-if="warrenty_user == 0">
              <div class="vx-row" v-for="(item, index) in form.services" :key="index">
                <div class="vx-col sm:w-4/12 w-full">
                  <vs-select v-validate="'required'" autocomplete class="sm:w-full" label="Service" v-model="item.service_id" placeholder="" @change="SelectServiceID($event, index)">
                    <vs-select-item value="" text="Please Select One" />
                    <vs-select-item :key="ind" :value="item.id" :text="item.name" v-for="(item, ind) in allServices" />
                  </vs-select>
                  <span class="text-danger text-sm" v-show="errors.has('service')">{{ errors.first('service') }}</span>
                </div>
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-input autocomplete="off" label="Service Charges" min="0" type="number" class="w-full"
                    name="service_charges" v-model="item.charges" width="50%" disabled />
                  <vs-input type="hidden" autocomplete="off" min="0" class="w-full" name="services_uom_id"
                    v-model="item.uom_id" width="50%" />
                </div>
                <template v-if="item.survey_based == 0">
                  <div class="vx-col sm:w-2/12 w-full">
                    <vs-input v-validate="'required'" autocomplete="off" label="Appliances" min="1" type="number"
                      @keyup="qChange()" class="w-full" name="item.quantity" v-model="item.quantity" width="50%" />
                    <span class="text-danger text-sm" v-show="errors.has('quantity')">{{
                      errors.first('quantity')
                    }}</span>
                  </div>
                  <div class="vx-col sm:w-2/12 w-full">
                    <vs-input autocomplete="off" label="Service Total Amount" min="0" type="number" class="w-full"
                      name="item.total_amount" v-model="item.total_amount" width="50%" disabled />
                  </div>
                </template>
                <template v-else>
                  <div class="vx-col sm:w-2/12 w-full">
                    <vs-input autocomplete="off" label="UOM" class="w-full" name="item.uom_object"
                      v-model="item.uom_object.unit" width="50%" disabled />
                  </div>
                  <div class="vx-col sm:w-2/12 w-full pt-8">
                    <h5>Survey Based</h5>
                  </div>
                </template>
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-button
                    v-show="$store.state.AppUserRole.booking_add_services || $store.state.AppActiveUser.role_id == 1"
                    type="border" class="mr-3 mb-2 mt-6" color="warning"
                    @click="deleteService(index, item.booking_service_id)">Delete</vs-button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>

      <div class="vx-row mt-10" v-if="warrenty_user == 0">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button v-show="$store.state.AppUserRole.booking_add_services || $store.state.AppActiveUser.role_id == 1"
            class="mr-3 mb-2" color="rgb(11, 189, 135)" @click="addMoreService">Add Service</vs-button>
          <span class="pl-1">
            <vs-icon color="red">*</vs-icon>
          </span>
          <span class="text-danger text-sm" v-if="service_count < 1">{{ services_required_error }}</span>
        </div>
      </div>

      <div class="vx-row mt-8 mb-10 ">
        <div class="vx-col sm:w-2/12 w-full"></div>
        <div class="vx-col sm:w-5/12 w-full">
          <vs-select class="sm:w-full" label="Discount" v-model="form.discount_id" autocomplete
            placeholder="Select Discount" @change="SelectDiscountID($event)">
            <vs-select-item value="0" text="No Discount" />
            <vs-select-item :key="index + 1" :value="item.id" :text="item.name"
              v-for="(item, index) in allBookingDiscount" />
          </vs-select>
        </div>
        <div class="vx-col sm:w-5/12 w-full">
          <div class="tax_box">
            <div class="vx-row">
              <div class="vx-col sm:w-8/12 w-full">
                <p>Services Total</p>
                <p>Visit Charges</p>
                <vs-divider></vs-divider>
                <p>Sub Total</p>
                <p>PST</p>
                <template v-if="is_percentage == 0">
                  <p>Discount @ {{ discount_value }}Rs <span class="discount_value">( {{ discount_name }} )</span></p>
                </template>
                <template v-else>
                  <p>Discount @ {{ discount_value }}% <span class="discount_value">( {{ discount_name }} )</span></p>
                </template>
              </div>
              <div class="vx-col sm:w-4/12 w-full text-right">
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{ Number(total_bill_sum).toFixed(2) }}
                </p>
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{
                  Number(area_visit_charges).toFixed(2)
                }}
                </p>
                <vs-divider></vs-divider>
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{ Number(sub_total).toFixed(2) }}</p>
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{ Number(gst_value).toFixed(2) }}</p>
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{ Number(total_discount).toFixed(2) }}
                </p>
              </div>
            </div>
            <vs-divider></vs-divider>
            <div class="vx-row">
              <div class="vx-col sm:w-6/12 w-full">
                <p class="net_worth">Job Total</p>
              </div>
              <div class="vx-col sm:w-6/12 w-full text-right">
                <p><span style="font-size: 10px;padding-right:10px;">PKR</span>{{ Number(net_value).toFixed(2) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
          <vs-button class="mr-3 mb-2" @click="onSubmit">Submit</vs-button>
          <vs-button color="warning" type="border" class="mb-2" @click="clearForm">Reset</vs-button>
        </div>
      </div>
    </form>
  </vx-card>
</template>

<script>
import Multiselect from 'vue-multiselect'
import axios from './../../axios.js'
import store from './../../store/store.js'
import config from './../../../config.js'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import $ from 'jquery'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'

$(function () {
  // $(":not(.phone_dropdown)").click(function () {
  //   $(".phone_dropdown").hide();
  // });
  $('#booking_form').on('keyup keypress', function (e) {
    var keyCode = e.keyCode || e.which;
    if (keyCode === 13) {
      e.preventDefault();
      return false;
    }
  });
});

export default {

  data() {
    return {
      address: "Labore",
      settings: {
        maxScrollbarLength: 60,
        suppressScrollX: true,
        wheelSpeed: .60,
      },
      form: {
        category_id: "",
        sub_category_id: "",
        user_id: "",
        location: "",
        lat: 31.533279137088535,
        lng: 74.33608465398012,
        country: "",
        staff_note: "",
        comments: "",
        booking_phone: "",
        booking_date: "",
        booking_time: "",
        phone: "",
        booking_hours: "",
        area_id: "",
        appliance_quantity: "1",
        rec_created_by_id: this.$store.state.AppActiveUser.id,
        user_name: "",
        source: "",
        tech_partner_id: 0,
        brand_id: 0,
        status_id: 1,
        total_bill: 0,
        query_id: 0,
        booking_to_user: [],
        parent_id: "",
        services: {
          service_id: "",
          charges: "",
          uom_id: "",
          quantity: "",
          total_amount: "",
        },
        discount_id: 0,
      },
      source_value: [
        { name: 'TP', label: 'Tech Partner' },
        { name: 'ARAR', label: 'ARAR' }
      ],
      time_slots: [],
      sample_Arr: [],
      multipleSelect: "",
      email: "",
      allSearchBooking: [],
      booking_date_required_error: '',
      is_new_user: 0,
      warrenty_user: 0,
      show: false,
      view: false,
      total_bill_sum: 0,
      total_quantity_sum: 0,
      allBookings: {},
      json_arr: [],
      service_items: [],
      service_count: 0,
      allUsers: [],
      allServices: [],
      allTechPartner: {},
      area_visit_charges: "0",
      sub_total: "0",
      discount_value: "0",
      discount_name: "",
      total_discount: "0",
      gst_value: "0",
      net_value: "0",
      allCategories: {},
      bookingToUser: [],
      bookingUser_object: [],
      allSubCategories: [],
      allBookingDuration: [
        { name: '1 Hour', value: '1' },
        { name: '2 Hour', value: '2' },
        { name: '3 Hour', value: '3' },
        { name: '4 Hour', value: '4' },
        { name: '5 Hour', value: '5' },
        { name: '6 Hour', value: '6' },
        { name: '7 Hour', value: '7' },
        { name: '8 Hour', value: '8' },
        { name: '9 Hour', value: '9' },
        { name: '10 Hour', value: '10' },
        { name: '11 Hour', value: '11' },
        { name: '12 Hour', value: '12' },
        { name: '13 Hour', value: '13' },
        { name: '14 Hour', value: '14' },
        { name: '15 Hour', value: '15' },
        { name: '16 Hour', value: '16' },
        { name: '17 Hour', value: '17' },
        { name: '18 Hour', value: '18' },
        { name: '19 Hour', value: '19' },
        { name: '20 Hour', value: '20' },
        { name: '21 Hour', value: '21' },
        { name: '22 Hour', value: '22' },
        { name: '23 Hour', value: '23' },
        { name: '24 Hour', value: '24' },
      ],
      allBookingDiscount: {},
      allAreas: {},
      allTeamLeads: [],
      search_booking: "",
      serv_ids_exist: [],
      services_required_error: '',
      UsernearByAddress: '',
      Techpartner_error: '',
      getUser_data_byID: [],
      pst_tax: '',
      is_percentage: 0,
      configdatePicker: {
        minDate: new Date(),
        dateFormat: 'Y-m-d',
      }
    }
  },
  components: {
    flatPickr,
    VuePerfectScrollbar,
    Multiselect
  },
  watch: {
    'form.phone'(val) {
      this.form.phone = val
    }
  },
  // updated() {
  //   this.initLocationSearch();
  // },
  computed: {
    scrollbarTag() { return this.$store.getters.scrollbarTag },
  },
  mounted() {
    // window.checkAndAttachMapScript(this.initLocationSearch);
    this.getAllCategoriesData();
    this.getAllAreasData();
    this.getAllTechPartner();
    this.getAllBookingData();
    this.getAllBookingDiscountData();
    this.time_slotsFunc();
    this.CreateBooking_By_CustomQuery();
    this.getAllBookingTAXData();
  },

  methods: {
    validate(evt) {
      var theEvent = evt || window.event;
      // Handle paste
      if (theEvent.type === 'paste') {
        key = event.clipboardData.getData('text/plain');
      } else {
        // Handle key press
        var key = theEvent.keyCode || theEvent.which;
        key = String.fromCharCode(key);
      }
      var regex = /[0-9]|\./;
      if (!regex.test(key)) {
        theEvent.returnValue = false;
        if (theEvent.preventDefault) theEvent.preventDefault();
      }
    },
    dateChange(event) {
      this.time_slots = []
      const default_time_slots = [
        { slots: '00', time: '12:00am' },
        { slots: '01', time: '01:00am' },
        { slots: '02', time: '02:00am' },
        { slots: '03', time: '03:00am' },
        { slots: '04', time: '04:00am' },
        { slots: '05', time: '05:00am' },
        { slots: '06', time: '06:00am' },
        { slots: '07', time: '07:00am' },
        { slots: '08', time: '08:00am' },
        { slots: '09', time: '09:00am' },
        { slots: '10', time: '10:00am' },
        { slots: '11', time: '11:00am' },
        { slots: '12', time: '12:00pm' },
        { slots: '13', time: '01:00pm' },
        { slots: '14', time: '02:00pm' },
        { slots: '15', time: '03:00pm' },
        { slots: '16', time: '04:00pm' },
        { slots: '17', time: '05:00pm' },
        { slots: '18', time: '06:00pm' },
        { slots: '19', time: '07:00pm' },
        { slots: '20', time: '08:00pm' },
        { slots: '21', time: '09:00pm' },
        { slots: '22', time: '10:00pm' },
        { slots: '23', time: '11:00pm' },
      ];
      if (this.form.booking_date == moment().format('YYYY-MM-DD')) {
        this.time_slotsFunc()
        this.changeFunc()
      } else {
        let temp = default_time_slots
        this.time_slots = temp;
        this.changeFunc()
      }
    },
    // initLocationSearch() {
    //   let self = this,
    //     autocomplete = new window.google.maps.places.Autocomplete(
    //       this.$refs.address,
    //       {
    //         componentRestrictions: { country: "pk" },
    //         fields: ["geometry"] // Reduce API costs by specifying fields
    //       }
    //     );

    //   autocomplete.addListener("place_changed", function (event) {
    //     let place = autocomplete.getPlace();
    //     let lat = place.geometry.location.lat();
    //     let lng = place.geometry.location.lng();
    //     if (lat && lng) {
    //       document.getElementById('lat').value = lat
    //       document.getElementById('lng').value = lng
    //     }

    //   });
    // },
    time_slotsFunc() {
      let currentHour = moment().format('HH')
      this.time_slots = []
      const default_time_slots = [
        { slots: '00', time: '12:00am' },
        { slots: '01', time: '01:00am' },
        { slots: '02', time: '02:00am' },
        { slots: '03', time: '03:00am' },
        { slots: '04', time: '04:00am' },
        { slots: '05', time: '05:00am' },
        { slots: '06', time: '06:00am' },
        { slots: '07', time: '07:00am' },
        { slots: '08', time: '08:00am' },
        { slots: '09', time: '09:00am' },
        { slots: '10', time: '10:00am' },
        { slots: '11', time: '11:00am' },
        { slots: '12', time: '12:00pm' },
        { slots: '13', time: '01:00pm' },
        { slots: '14', time: '02:00pm' },
        { slots: '15', time: '03:00pm' },
        { slots: '16', time: '04:00pm' },
        { slots: '17', time: '05:00pm' },
        { slots: '18', time: '06:00pm' },
        { slots: '19', time: '07:00pm' },
        { slots: '20', time: '08:00pm' },
        { slots: '21', time: '09:00pm' },
        { slots: '22', time: '10:00pm' },
        { slots: '23', time: '11:00pm' },
      ];
      let temp = default_time_slots
      let temp2 = temp;
      for (let i = 0; i < temp.length; i++) {
        if (parseInt(currentHour) < parseInt(temp[i].slots)) {
          temp2.splice(0, i)
          break;
        }
      }
      this.time_slots = temp2
    },
    addTag(newTag) {
      const tag = {
        name_desg: newTag,
        user_id: newTag.substring(0, 2) + Math.floor((Math.random() * 10000000))
      }
      this.bookingToUser.push(tag)
    },
    dateFormat(value) {
      return moment(String(value)).format('MMMM-DD-YYYY')
    },
    timeFormat(value) {
      return moment(String(value)).format('hh:mm a')
    },
    addNewUser() {
      this.show = true;
    },
    BookingSearch() {
      this.view = true;
      this.$vs.loading()
      axios.get('/api/get_all_bookings?search=' + this.search_booking, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allSearchBooking = result.data.data
          this.$vs.loading.close()
        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'Booking Not Found',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })
    },
    close() {
      if (this.show) {
        this.show = false;
      }
      if (this.view) {
        this.view = false;
      }
    },
    AddnewUser() {
      this.$vs.loading()
      let formData = new FormData();
      formData.append("user_name", this.form.user_name);
      formData.append("phone", this.form.phone);
      formData.append("email_id", this.email);
      // formData.append("city", "--------");
      // formData.append("address", '--------');
      formData.append("password", "123456789");
      formData.append("confirm_password", "123456789");
      formData.append("country", 'Lahore');
      formData.append("is_active", "1");
      formData.append("role_id", "2");
      formData.append("team_id", "0");
      formData.append("is_lead", "0");
      formData.append("booking_create", "1");
      axios.post('/api/signup', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.form.user_id = result.data.data.id
          this.show = false;
          document.getElementsByClassName('phone')[0].style.display = "none"
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Success',
            text: 'New User Created',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'success'
          })


        }, (err) => {
          this.$vs.loading.close()
          this.$vs.notify({
            time: 2500,
            title: 'Error',
            text: 'User Not Created',
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'danger'
          })
        })

    },
    CreateBooking_By_CustomQuery() {
      if (this.$route.params.id) {
        axios.get('/api/get_query_by_id?id=' + this.$route.params.id, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            this.updateIsBookingStatus(result.data.data.id)
            this.form.user_name = result.data.data.user.full_name
            this.form.phone = result.data.data.user.phone
            this.form.comments = result.data.data.comments == null ? ' ' : result.data.data.comments
            this.form.user_id = result.data.data.user.id
            this.form.query_id = result.data.data.id
            this.UsernearByAddress = result.data.data.user.description
            this.getUserDataByID(result.data.data.user.id)
          })
      }
    },
    updateIsBookingStatus(id) {
      let formData = new FormData();
      formData.append("id", id);
      formData.append("booking_status", 1);
      axios.post('/api/update_booking_status_flag', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          console.log(result.data)
        })
    },
    getBookingthroughSearch(id) {
      this.warrenty_user = 1
      this.view = false;
      axios.get('/api/get_booking_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          // console.log(result.data.data.bookingtouser)
          this.form.parent_id = result.data.data.id
          this.form.booking_id = result.data.data.booking_id
          this.form.user_name = result.data.data.user.full_name
          this.UsernearByAddress = result.data.data.user.description
          this.getUserDataByID(result.data.data.user.id)
          this.form.user_id = result.data.data.user.id
          this.form.phone = result.data.data.user.phone
          this.form.category_id = result.data.data.category_id
          this.form.country = result.data.data.country
          this.form.sub_category_id = result.data.data.sub_category_id
          let list = result.data.data.sub_category_id.split(',').map(element => { return Number(element) })
          this.form.sub_category_id = list
          this.form.staff_note = result.data.data.staff_note == "null" || result.data.data.staff_note === "" || result.data.data.staff_note == null ? '' : result.data.data.staff_note
          this.form.area_id = result.data.data.area_id
          // document.getElementById('map').value = result.data.data.location
          // document.getElementById('lat').value = result.data.data.lat
          // document.getElementById('lng').value = result.data.data.lng
          this.address = result.data.data.location
          this.form.lat = result.data.data.lat
          this.form.lng = result.data.data.lng
          this.form.appliance_quantity = result.data.data.appliance_quantity
          this.form.booking_phone = result.data.data.phone
          this.form.booking_date = new Date()
          this.form.comments = result.data.data.comments == "null" || result.data.data.comments === "" || result.data.data.comments == null ? '' : result.data.data.comments
          this.form.status_id = result.data.data.status_id
          this.form.booking_hours = result.data.data.booking_hours
          this.form.total_bill = result.data.data.total_bill
          this.form.source = result.data.data.source
          this.form.tech_partner_id = result.data.data.tech_partner_id
          this.form.brand_id = result.data.data.brand_id
          this.form.discount_id = result.data.data.discount_id

          // this.getUserById(this.form.user_id);
          this.getAllSubCategoriesByCatId(this.form.category_id, result.data.data.subcategorybookings);
          if (result.data.data.bookingservices.length > 0) {
            result.data.data.bookingservices.forEach((value, i) => {
              this.service_count += 1;

              axios.get('/api/get_service_by_id?id=' + value.service_id, {
                headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
                  'Authorization': "Bearer " + store.state.authToken
                }
              })
                .then((result) => {

                  this.service_items.push({
                    booking_id: value.booking_id,
                    service_id: value.service_id,
                    quantity: value.quantity,
                    uom: value.uom.id,
                    uom_object: result.data.data.uom,
                    charges: result.data.data.charges,
                    survey_based: result.data.data.survey_based,
                    total_amount: value.total_amount,
                  })
                })
            })
          }
          if (result.data.data.subcategorybookings.length > 0) {
            result.data.data.subcategorybookings.forEach((value, i) => {
              this.form.sub_category_id[i] = value.subcategory_id
            })
          }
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
    getAllBookingData() {
      axios.get('/api/get_all_bookings', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allBookings = result.data.data
        })
    },
    deleteService(index, booking_service_id = null) {
      this.service_items.splice(index, 1)
      this.service_count -= 1
      this.qChange()
    },
    qChange() {
      let list = this.service_items
      let total_amount = 0;
      let quantity_amount = 0;
      list.filter(function (elem) {

        if (parseFloat(elem.quantity) % 1 === 0) {
          elem.total_amount = parseFloat(elem.quantity) * parseFloat(elem.charges);
          total_amount += elem.total_amount;
          quantity_amount += parseFloat(elem.quantity);
        }

      });
      //  total Quantity
      this.total_quantity_sum = quantity_amount
      this.form.appliance_quantity = this.total_quantity_sum;

      //  total bill
      this.total_bill_sum = total_amount
      this.form.total_bill = this.total_bill_sum;

      //  Calculator
      this.calculations()
    },
    calculations(charges) {
      if (charges) {
        this.sub_total = parseFloat(this.total_bill_sum) + parseFloat(charges);
        this.gst_value = (parseFloat(this.sub_total) * this.pst_tax) / 100
        if (this.is_percentage == 1) {
          this.total_discount = (parseFloat(this.sub_total) * parseFloat(this.discount_value)) / 100
          this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
        }
        else {
          this.total_discount = parseFloat(this.discount_value)
          this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
        }
      } else {
        this.sub_total = parseFloat(this.total_bill_sum) + parseFloat(this.area_visit_charges);
        this.gst_value = (parseFloat(this.sub_total) * this.pst_tax) / 100
        if (this.is_percentage == 1) {
          this.total_discount = (parseFloat(this.sub_total) * parseFloat(this.discount_value)) / 100
          this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
        }
        else {
          this.total_discount = parseFloat(this.discount_value)
          this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
        }
      }
    },
    SelectServiceID(id, index) {
      // this.serv_ids_exist = []
      axios.get('/api/get_service_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          // Check Services Validattion 
          if (this.service_count > 1 && this.serv_ids_exist.includes(id)) {
            let len = this.service_items.length;
            this.service_items[index].service_id = "";
            this.service_items[index].quantity = "0";
            this.service_items[index].total_amount = "0";
            this.service_items[index].charges = "";
            this.service_items[index].uom = "";
            this.service_items[index].uom_object = "";
            this.service_items[index].survey_based = 0;
            this.form.services = this.service_items;
            return false;
          }

          // -----------------------------
          //  Adding Service Id to global Array for later comparison
          this.serv_ids_exist.push(id)
          // -------------------------------------

          let list = this.service_items
          let check = false;

          let valObj = list.filter(function (elem) {

            if (elem.service_id == id) {
              elem.service_id = result.data.data.id;
              elem.quantity = "0";
              elem.total_amount = "0";
              elem.charges = result.data.data.charges;
              elem.uom_object = result.data.data.uom;
              elem.uom = result.data.data.uom_id;
              elem.survey_based = result.data.data.survey_based
              check = true;
            }

          });
          this.form.services = list;
          this.service_items = this.form.services;
        })
    },
    addMoreService() {
      this.service_items.push({
        service_id: "",
        quantity: "0",
        total_amount: "0",
        charges: "",
        uom: "",
        uom_object: "",
        survey_based: 0,
      })


      this.form.services = this.service_items;
      this.service_count += 1
    },

    // Category Select
    changeCategory(event) {
      this.allServices = []
      if (this.warrenty_user == 0) {
        this.form.sub_category_id = ''
        this.service_count = 0
        this.service_items = []
        this.form.services = {}
      }
      this.getAllSubCategoriesByCatId(event)
      this.changeFunc()
    },

    // Area Select
    SelectAreaID(id) {
      axios.get('/api/get_area_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {

          this.area_visit_charges = result.data.data[0].charges
          this.calculations(this.area_visit_charges)
          let country_id = result.data.data[0].country_id

          axios.get('/api/get_country_by_id?id=' + country_id, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              this.form.country = result.data.data.country_name
            })
        })

      this.changeFunc()
    },

    // Booking Time Select
    SelectBookingTime(value) {
      this.changeFunc()
    },

    //  Booking Hours Select
    SelectBookingHours(value) {
      this.changeFunc()
    },

    changeFunc() {
      this.form.booking_to_user = []
      if (this.form.area_id && this.form.category_id && this.form.booking_hours && this.form.booking_time) {

        let date_booking = moment(String(this.form.booking_date)).format('YYYY-MM-DD')
        let TimeBooking = date_booking + " " + this.form.booking_time

        axios.get('/api/get_free_tech_areawise?area_id=' + this.form.area_id + '&category_id=' + this.form.category_id + '&booking_time=' + TimeBooking + '&booking_hours=' + this.form.booking_hours, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            let data = result.data.data
            this.GetTechnicianData(data)
          })
      }
    },

    GetTechnicianData(data) {
      let b_user_data = data
      b_user_data.forEach(function (item) {
        item.name_desg = item.full_name + " (" + item.designation + ")";
      });
      this.bookingToUser = b_user_data;
    },
    SelectDiscountID(id) {
      if (id == 0) {
        this.discount_name = ''
        this.discount_value = 0

        this.total_discount = (parseFloat(this.sub_total) * parseFloat(this.discount_value)) / 100
        this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
      }
      else {
        axios.get('/api/get_system_configuration_by_id?id=' + id, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            this.discount_name = result.data.data.name
            this.discount_value = result.data.data.value
            this.is_percentage = result.data.data.is_percentage
            if (this.is_percentage == 1) {
              this.total_discount = (parseFloat(this.sub_total) * parseFloat(this.discount_value)) / 100
              this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
            }
            else {
              this.total_discount = parseFloat(this.discount_value)
              this.net_value = (parseFloat(this.gst_value) + parseFloat(this.sub_total)) - parseFloat(this.total_discount)
            }
          })
      }
    },
    getAllBookingDiscountData() {
      axios.get('/api/get_system_configuration_by_unique_name?unique_name=discount&is_active=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allBookingDiscount = result.data.data
        })
    },
    getAllBookingTAXData() {
      axios.get('/api/get_system_configuration_by_unique_name?unique_name=tax&is_active=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          for (let index = 0; index < result.data.data.length; index++) {
            if (result.data.data[index].name == 'PST') {
              this.pst_tax = result.data.data[index].value
            }
          }
        })
    },
    getAllTechPartner() {
      axios.get('/api/get_all_tech_partner?status=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allTechPartner = result.data.data
        })
    },
    getAllAreasData() {
      axios.get('/api/get_all_areas?is_deleted=0&is_active=1', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allAreas = result.data.data })
    },
    SelectServices_from_subCat(id) {
      this.allServices = []
      for (let index = 0; index < id.length; index++) {
        axios.get('/api/get_all_services_by_subcategory_id?subcategory_id=' + id[index], {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            Array.prototype.push.apply(this.allServices, result.data.data)
          })
      }
    },
    getAllUsersData() {
      // if (this.form.phone.length > 3) {
        this.$vs.loading()
        axios.get('/api/all_users?search=' + this.form.phone, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': "Bearer " + store.state.authToken
          }
        })
          .then((result) => {
            this.allUsers = result.data.data
            document.getElementsByClassName('phone')[0].style.display = "block"
            this.$vs.loading.close()
          })
      // }
    },
    getAllCategoriesData() {
      axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => { this.allCategories = result.data.data })
    },
    getAllSubCategoriesByCatId(id) {
      axios.get('/api/get_category_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.allSubCategories = result.data.data.sub_category
        })
    },
    getUserByPhoneNo(phone) {
      this.$vs.loading()
      axios.get('/api/get_user_by_phone?phone=' + phone, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {

          if (result.data.data.phone) {
            this.$vs.loading.close()
            document.getElementsByClassName('phone')[0].style.display = "none"
            this.form.user_name = result.data.data.full_name
            this.form.phone = result.data.data.phone
            this.UsernearByAddress = result.data.data.description
            this.form.user_id = result.data.data.id
            this.getUserDataByID(result.data.data.id)

          }
          this.$vs.notify({
            time: 2500,
            title: 'Success',
            text: "User Found against Phone# : " + result.data.data.phone,
            iconPack: 'feather',
            icon: 'icon-alert-circle',
            color: 'success'
          })
        })
    },
    getUserDataByID(id) {
      axios.get('/api/get_user_by_id?id=' + id, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then((result) => {
          this.getUser_data_byID = result.data.data
        })
    },
    clearForm() {
      this.form.category_id = ""
      this.form.sub_category_id = ""
      this.form.user_id = "0"
      this.form.location = ""
      this.form.country = ""
      this.form.comments = ""
      this.form.booking = ""
      this.form.booking_date = ""
      this.form.booking_time = ""
      this.form.phone = ""
      this.form.area_id = ""
      this.form.staff_note = ""
      this.form.tech_partner_id = ""
      this.form.source = ""
      this.form.booking_hours = ""
      this.form.appliance_quantity = ""
      this.form.user_name = ""
      this.service_count = 0
      setTimeout(() => {
        this.errors.clear()
      });
    },
    onSubmit() {
      this.$validator.validateAll().then(result => {
        if (this.service_count < 1) {
          this.services_required_error = 'The Services field is required'
          return false
        }
        if (!this.form.booking_date) {
          this.booking_date_required_error = 'The Booking Date field is required'
          return false
        }
        if (this.form.source == 'TP' && this.form.tech_partner_id == 0) {
            this.Techpartner_error = 'Tech Partner Name Is Required'
            return false
        }

        if (result) {
          this.$vs.loading()
          let formData = new FormData();

          formData.append("category_id", this.form.category_id);
          formData.append("sub_category_id", this.form.sub_category_id);
          // formData.append("location", document.getElementById("map").value);
          formData.append("location", this.address);
          formData.append("country", this.form.country);
          formData.append("comments", this.form.comments == "null" || this.form.comments === "" || this.form.comments == null ? '' : this.form.comments);
          formData.append("staff_note", this.form.staff_note == "null" || this.form.staff_note === "" || this.form.staff_note == null ? '' : this.form.staff_note);
          formData.append("phone", this.form.phone);
          formData.append("booking_date", moment(String(this.form.booking_date)).format('YYYY-MM-DD'));
          formData.append("booking_time", this.form.booking_date + " " + this.form.booking_time);
          formData.append("area_id", this.form.area_id);
          formData.append("booking_hours", this.form.booking_hours);
          formData.append("total_bill", this.form.total_bill);
          formData.append("source", this.form.source);
          formData.append("tech_partner_id", this.form.tech_partner_id == null ? 0 : this.form.tech_partner_id);
          formData.append("brand_id", this.form.brand_id == null ? 0 : this.form.brand_id);
          formData.append("discount_id", this.form.discount_id == null ? 0 : this.form.discount_id);
          // formData.append("lat", document.getElementById('lat').value);
          // formData.append("lng", document.getElementById('lng').value);
          formData.append("lat", this.form.lat);
          formData.append("lng", this.form.lng);
          formData.append("booking_to_user", JSON.stringify([...new Set(this.form.booking_to_user.map(({ user_id }) => user_id))]));
          formData.append("service_booking", JSON.stringify(this.service_items));
          formData.append("appliance_quantity", this.form.appliance_quantity == 0 ? 1 : this.form.appliance_quantity);
          formData.append("rec_created_by_id", this.form.rec_created_by_id);
          formData.append("status_id", 1);
          formData.append("user_id", this.form.user_id);
          formData.append("query_id", this.form.query_id);
          formData.append("platform", "Web");
          if (this.warrenty_user == 1) {
            if (this.form.status_id == 3) {
              formData.append("type", "Warranty");
              formData.append("parent_id", this.form.parent_id);
            } else {
              formData.append("type", "Booking");
              formData.append("parent_id", this.form.parent_id);
            }
          }
          else {
            formData.append("type", "Booking");
          }
          axios.post('/api/create_booking', formData, {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization': "Bearer " + store.state.authToken
            }
          })
            .then((result) => {
              this.$vs.loading.close()
              this.updateUserByID()
              if (this.form.query_id != 0) {
                this.updateQuery(this.form.query_id)
              }
              this.$router.push({ name: 'booking' })
              this.$vs.notify({
                time: 2500,
                title: 'Success',
                text: result.data.message,
                iconPack: 'feather',
                icon: 'icon-alert-circle',
                color: 'success'
              })
            }, (err) => {
              this.$vs.loading.close()
              let text
              if (err.response.status == 403)
                text = err.response.data.data.message
                if(text == "The lat field is required.")
                text = "The Near By Address Field is incorrect"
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
    updateQuery(id) {
      let formData = new FormData();
      formData.append("id", id);
      formData.append("user_id", this.form.user_id);
      formData.append("booking_phone", this.form.phone);
      formData.append("country", this.form.country);
      formData.append("comments", this.form.comments);
      formData.append("booking_date", moment(String(this.form.booking_date)).format('YYYY-MM-DD'));
      formData.append("booking_time", this.form.booking_date + " " + this.form.booking_time);
      formData.append("booking_status", 1);
      axios.post('/api/update_querie', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then(() => {
          this.$vs.loading.close()
        })
    },
    updateUserByID() {
      let formData = new FormData();
      formData.append("id", this.getUser_data_byID.id);
      formData.append("full_name", this.getUser_data_byID.full_name);
      formData.append("user_name", this.getUser_data_byID.user_name);
      formData.append("phone", this.getUser_data_byID.phone);
      formData.append("city", this.getUser_data_byID.city);
      formData.append("email", this.getUser_data_byID.email);
      formData.append("description", this.UsernearByAddress);
      formData.append("is_active", this.getUser_data_byID.is_active);
      formData.append("is_blocked", this.getUser_data_byID.is_blocked);
      formData.append("is_deleted", this.getUser_data_byID.is_deleted);
      formData.append("role_id", this.getUser_data_byID.role_id);
      formData.append("team_id", this.getUser_data_byID.team_id);

      axios.post('/api/update_user_by_id', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': "Bearer " + store.state.authToken
        }
      })
        .then(() => {
          this.$vs.loading.close()
        })
    }
  },
}
</script>
<style src="vue-multiselect/dist/vue-multiselect.min.css">

</style>
<style>
.pac-container {
  box-shadow: 0 3px 5px rgb(0 0 0 / 30%);
}

.modal-mask {
  position: fixed;
  z-index: 99999;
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

.modal-contain {
  width: 70%;
  margin: 5% auto;
  padding: 20px 20px 30px;
  background-color: #fff;
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  font-family: Helvetica, Arial, sans-serif;
}

.modal-header h1 {
  font-size: 30px;
  margin: 10px 0px 50px 10px;
}

.modal-body {
  margin: 20px 0;
}

.phone {
  display: none;
  height: 170px;
  overflow-y: auto;
  width: 33% !important;
  position: absolute;
  z-index: 10;
}

.phone .phone_dropdown {
  width: 100%;
  background: #fff;
  box-shadow: 0 1px 3px -2px #9098A9;
}

.phone_dropdown p {
  cursor: pointer;
  padding: 6px;
  margin: 0;
  font-size: 1rem;
  color: rgba(0, 0, 0, .8);
}

.phone_dropdown p:hover {
  background: #f5f5f5;
  font-weight: bold;
}

.tax_box {
  width: 100%;
  padding: 20px;
  background: #fff;
  border-radius: 0.5rem;
  box-shadow: 0px 4px 25px 0px rgb(0 0 0 / 10%);
  margin-top: -10px;
}

.tax_box p {
  font-size: 12px;
  font-weight: 500;
  padding: 3px 0px;
}

.discount_value {
  font-size: 10px;
  color: #0000004D;
}

.net_worth {
  color: #F37C22;
}

.multiselect {
  width: 104% !important;
}

.vs-select--icon-clear i {
  display: none !important;
}
</style>
