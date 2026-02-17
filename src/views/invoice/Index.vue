<template>
    <vx-card title="All Invoices">

        <div class="vx-row mt-2">
            <div class="vx-col sm:w-1/1 w-full pr-10 pt-8">
                <div style="display: inline-flex;float:right;">
                    <h5 class="pr-0">Receivable Amount :&nbsp;</h5> PKR &nbsp;<span class="pl-2 pr-2" id="total_amount"> {{
                        totalAmount }} </span>
                </div>
            </div>
        </div>
        <div class="vx-row mt-2">
            <div class="vx-col sm:w-3/12 pt-6">
                <vx-input-group>
                    <vs-input type="text" class="w-full" placeholder="Booking ID" name="booking_id" v-model="booking_id" />
                    <template slot="append">
                        <div class="append-text btn-addon">
                            <vs-button color="warning" @click="getAllInvoices">Search</vs-button>
                        </div>
                    </template>
                </vx-input-group>
            </div>
            <div class="vx-col sm:w-2/12">
                <vs-select name="status" v-model="status" label="Payment Status" id="status" @change="getAllInvoices"
                    style="width:100% !important">
                    <vs-select-item key="All" value="" text="All" />
                    <vs-select-item key="1Pending" value="Pending" text="Uncollected" />
                    <vs-select-item key="2Partial" value="Partial" text="Partial Recevied" />
                    <vs-select-item key="3Recevied" value="Recevied" text="Recevied" />
                    <vs-select-item key="4Collected" value="Collected" text="Collected" />
                </vs-select>
            </div>
            <div class="vx-col sm:w-2/12">
                <vs-select name="user_id" v-model="user_id" label="Technician" id="user_id" @change="getAllInvoices"
                    style="width:100% !important">
                    <vs-select-item key="All" value="" text="All" />
                    <vs-select-item :key="index" :value="users.id" :text="users.full_name"
                        v-for="(users, index) in allUsers" />
                </vs-select>
            </div>
            <div class="vx-col sm:w-2/12 pt-6">
                <flat-pickr v-model="date" name="booking_date" :config="configdatePicker" id="date" />
            </div>
        </div>

        <vs-alert v-if="alert_message" :color="alert_type" icon="new_releases" active="true" class="my-3">
            <p>{{ alert_message }}</p>
        </vs-alert><br>

        <vs-table multiple v-model="selected" :data="invoices" :max-items="limit" pagination :sst="true"
            @change-page="handleChangePage" :total="totalItems" noDataText="">

            <template slot="thead">
                <vs-th sort-key="booking_id">Job Id</vs-th>
                <vs-th>Customer name</vs-th>
                <vs-th sort-key="total_bill">Amount Due (PKR)</vs-th>
                <vs-th sort-key="paid">Amount Collected</vs-th>
                <vs-th>TP Amount Due (PKR)</vs-th>
                <vs-th>TP Name</vs-th>
                <vs-th>Invoices</vs-th>
                <vs-th>Technician Share (PKR)</vs-th>
                <vs-th>Company Share (PKR)</vs-th>
                <vs-th>Customer Address</vs-th>
                <vs-th>Status</vs-th>
                <vs-th>Action</vs-th>
            </template>
            <template>
                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in invoices">
                    <vs-td :data="invoices[indextr].booking_id">
                        {{ invoices[indextr].booking_id }}
                    </vs-td>
                    <vs-td :data="invoices[indextr].user.full_name">
                        {{ capitalizeWord(invoices[indextr].user.full_name) }}
                    </vs-td>
                    <vs-td :data="invoices[indextr].total_bill">
                        {{ invoices[indextr].total_bill }}
                    </vs-td>
                    <vs-td :data="invoices[indextr].paid">
                        <template v-if="invoices[indextr].payment_status == 'Pending'">
                            <span class="font-semibold" style="color:#F37C22">
                                PKR {{ invoices[indextr].paid ? invoices[indextr].paid : 0 }}
                            </span>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Partial'">
                            <span class="font-semibold" style="color:#323177">
                                PKR {{ invoices[indextr].paid ? invoices[indextr].paid : 0 }}
                            </span>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Recevied'">
                            <span class="font-semibold" style="color:#9a0307">
                                PKR {{ invoices[indextr].paid ? invoices[indextr].paid : 0 }}
                            </span>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Collected'">
                            <span class="font-semibold" style="color:#24aa38">
                                PKR {{ invoices[indextr].paid ? invoices[indextr].paid : 0 }}
                            </span>
                        </template>

                    </vs-td>
                    <vs-td :data="invoices[indextr].balance_by_TP">
                        {{ invoices[indextr].balance_by_TP }}
                    </vs-td>
                    <vs-td>
                        {{ invoices[indextr].tech_partner ? invoices[indextr].tech_partner.name : '' }}
                    </vs-td>
                    <vs-td>
                        <template v-for="(invoice, indexin) in invoices[indextr].invoices">
                            <vs-button v-if="invoice.type == 'Product'" class="font-large" size="small" target
                                :href="image_url + invoice.invoice" color="#323177" type="filled">P</vs-button>
                            <vs-button v-else class="font-large" size="small" target :href="image_url + invoice.invoice"
                                color="#F37C22" type="filled">S</vs-button>
                        </template>
                    </vs-td>
                    <vs-td>
                        <template v-for="(b_User, b_index) in invoices[indextr].bookingtouser">
                            {{ ((b_User.user.profile.commission * invoices[indextr].paid) / 100).toFixed(2) }}
                            <sup style="font-weight: bold;">{{ b_User.user.profile.commission + "%" }}</sup>
                        </template>
                    </vs-td>
                    <vs-td>
                        <template v-for="(b_User, b_index) in invoices[indextr].bookingtouser">
                            {{ (((100 - b_User.user.profile.commission) * invoices[indextr].paid) / 100).toFixed(2)
                            }}
                            <sup style="font-weight: bold;">{{ (100 - b_User.user.profile.commission) + "%" }}</sup>
                        </template>
                    </vs-td>
                    <vs-td>
                        {{ capitalizeWord(invoices[indextr].user.description) }}
                    </vs-td>
                    <vs-td :data="invoices[indextr].payment_status">
                        <template v-if="invoices[indextr].payment_status == 'Pending'">
                            <vs-chip class="font-medium" size="medium" type="filled" color="#F37C22">Pending</vs-chip>
                            <vs-tooltip class="pt-1" v-if="invoices[indextr].closure_note" delay=".5s" color="#F37C22"
                                :text="invoices[indextr].closure_note">
                                <vs-icon icon="comment" size="small" round></vs-icon>
                            </vs-tooltip>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Partial'">
                            <vs-chip class="font-medium" size="medium" type="filled" color="#323177">Partially
                                Rcvd</vs-chip>
                            <vs-tooltip class="pt-1" v-if="invoices[indextr].closure_note" delay=".5s" color="#323177"
                                :text="invoices[indextr].closure_note">
                                <vs-icon icon="comment" size="small" round></vs-icon>
                            </vs-tooltip>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Recevied'">
                            <vs-chip class="font-medium" size="medium" type="filled" color="#9a0307">Received</vs-chip>
                            <vs-tooltip class="pt-1" v-if="invoices[indextr].closure_note" delay=".5s" color="#9a0307"
                                :text="invoices[indextr].closure_note">
                                <vs-icon icon="comment" size="small" round></vs-icon>
                            </vs-tooltip>
                        </template>
                        <template v-if="invoices[indextr].payment_status == 'Collected'">
                            <vs-chip class="font-medium" size="medium" type="filled" color="#24aa38">Collected</vs-chip>
                            <vs-tooltip class="pt-1" v-if="invoices[indextr].closure_note" delay=".5s" color="#24aa38"
                                :text="invoices[indextr].closure_note">
                                <vs-icon icon="comment" size="small" round></vs-icon>
                            </vs-tooltip>
                        </template>
                    </vs-td>
                    <vs-td>
                        <img v-show="$store.state.AppUserRole.invoice_dashboard_edit || $store.state.AppActiveUser.role_id == 1"
                            src="./../../../public/booking_search.png"
                            @click="Search_Booking(invoices[indextr].booking_id)" />
                    </vs-td>
                </vs-tr>
            </template>
        </vs-table>
        <div class="vx-row mt-2">
            <div class="vx-col sm:w-8/12"></div>
            <div class="vx-col sm:w-4/12 ">
                <vs-button class="font-medium"
                    v-show="$store.state.AppUserRole.invoice_dashboard_edit || $store.state.AppActiveUser.role_id == 1"
                    style="float:right" size="medium" color="#F37C22" @click="paymentCollection" type="filled">Payment
                    Collected</vs-button>
            </div>
        </div>

        <!-- Search Booking -->
        <template id="Search_Booking">
            <div class="modal-mask" v-show="view" transition="modal">
                <div class="modal-contain">
                    <div class="modal-header">
                        <slot name="header">
                            <div class="vx-row">
                                <div class="vx-col sm:w-4/12 w-full">
                                    <div class="w-10/12">
                                        <h1>Booking</h1>
                                    </div>
                                </div>
                                <div class="vx-col sm:w-6/12 w-full pt-5">
                                    <template v-if="Array.isArray(related_bookings) && related_bookings.length">
                                        <span class="vendors_name" style="font-size: 18px">Job Chain:</span>
                                        <span class="vendor" v-for="(relat, r_index) in related_bookings" :key="r_index">
                                            <a style="padding: 0 10px;cursor:pointer;text-decoration: underline"
                                                @click="Search_Booking(relat.booking_id)">
                                                {{ relat.booking_id }}
                                            </a>
                                        </span>
                                    </template>
                                </div>
                                <div class="vx-col sm:w-2/12 w-full">
                                    <vs-button color="success" style="float:right;" @click="close()">X</vs-button>
                                </div>
                            </div>
                        </slot>
                    </div>
                    <component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown"
                        :settings="settings" :key="$vs.rtl">
                        <div class="modal-body">
                            <div class="vx-row" style="margin:0 !important">
                                <div class="vx-col sm:w-7/12 pr-0 pl-0">
                                    <div class="searched_job_detail">
                                        <h4 style="background: #323177">Job Detail</h4>
                                        <div class="vx-row pt-3">
                                            <div class="vx-col sm:w-2/12 main_info"
                                                style="border-right: 2px solid #dee2e6;">
                                                {{ allSearchBooking_result.booking_id }}
                                            </div>
                                            <div class="vx-col sm:w-2/12 main_info"
                                                style="border-right: 2px solid #dee2e6;">
                                                <vs-chip color="primary">
                                                    {{ allSearchBooking_result.type }}
                                                </vs-chip>
                                            </div>
                                            <div class="vx-col sm:w-3/12 main_info"
                                                style="border-right: 2px solid #dee2e6;">
                                                <template v-if="allSearchBooking_result.status_id == 1">
                                                    <span class="colors" style="background:#B3CDE1"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                                <template v-if="allSearchBooking_result.status_id == 2">
                                                    <span class="colors" style="background:#F5C9E5"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                                <template v-if="allSearchBooking_result.status_id == 4">
                                                    <span class="colors" style="background:#CDCBCC"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                                <template v-if="allSearchBooking_result.status_id == 6">
                                                    <span class="colors" style="background:#EEE3CD"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                                <template v-if="allSearchBooking_result.status_id == 7">
                                                    <span class="colors" style="background:#D6D3FF"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                                <template v-if="allSearchBooking_result.status_id == 3">
                                                    <span class="colors" style="background:#A8CF9B"></span>
                                                    <template v-for="status in booking_statuses">
                                                        {{ allSearchBooking_result.status_id == status.id ? status.label :
                                                            '' }}
                                                    </template>
                                                </template>
                                            </div>
                                            <template v-if="allSearchBooking_result.status_id == 3">
                                                <div class="vx-col sm:w-2/12 main_info"
                                                    style="border-right: 2px solid #dee2e6;"
                                                    v-for="(inv, fu) in invoice_attachments" :key="fu">
                                                    <a :href="inv.url" target="_blank" style="font-weight: 600;">
                                                        {{ inv.name }}
                                                    </a>
                                                </div>
                                            </template>
                                        </div>
                                        <div class="vx-row pt-5" style="margin:0 !important">
                                            <vs-tabs class="pt-2">
                                                <vs-tab label="Detail">
                                                    <div class="con-tab-ejemplo">
                                                        <div class="vx-row pt-4">
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Customer Name</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p style="color: #F37C22;">
                                                                    {{ allSearchBooking_result.user == undefined ? ' ' :
                                                                        allSearchBooking_result.user.full_name }}
                                                                </p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Phone Number</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p>{{ allSearchBooking_result.phone }}</p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Requested Services</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <ul v-for="(b_services, b_index) in booking_search_services_name"
                                                                    :key="b_index">
                                                                    <li>{{ b_services.name }}</li>
                                                                </ul>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Team</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <span v-for="(b_team, team_index) in bookingSearch_Team"
                                                                    :key="team_index">
                                                                    {{ b_team.name_desg }}
                                                                </span>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Location</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p>{{ allSearchBooking_result.location }}</p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Zone</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <template v-for="(zone, z_index) in allZone">
                                                                    <span :key="z_index"
                                                                        v-if="zone.id == (allSearchBooking_result.area == undefined ? ' ' : allSearchBooking_result.area.zone_id)">
                                                                        {{ zone.zone_name }} ( {{
                                                                            allSearchBooking_result.area
                                                                            == undefined ? ' ' :
                                                                            allSearchBooking_result.area.name }} )
                                                                    </span>
                                                                </template>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>No. of Appliances</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p v-if="survey_based_services">Mutiple UOMs</p>
                                                                <p v-else>{{ allSearchBooking_result.appliance_quantity }}
                                                                </p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Address</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p>{{ allSearchBooking_result.location }}</p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Date & Time</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p>
                                                                    {{ dateFormat(allSearchBooking_result.booking_date) }}
                                                                    {{ timeFormat(allSearchBooking_result.booking_time) }}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </vs-tab>
                                                <vs-tab label="Attachments">
                                                    <div class="con-tab-ejemplo">
                                                        <div class="vx-row pt-4">
                                                            <div class="vx-col sm:w-1/1">
                                                                <div class="search_booking_attachments">
                                                                    <h6>Invoice Attached</h6>
                                                                    <div class="vx-row">
                                                                        <div class="vx-col sm:w-4/12"
                                                                            style="padding-right: 0;padding-bottom: 10px;"
                                                                            v-for="(attachments, att_index) in booking_attachments"
                                                                            :key="att_index">
                                                                            <img :src="attachments.url" width="100%"
                                                                                height="110px" @click="imageView(att_index)"
                                                                                style="border:2px solid #F37C22" />
                                                                        </div>
                                                                        <div class="vx-col"
                                                                            v-if="booking_attachments.length == 0">
                                                                            <p>No Attachments</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <br />
                                                                <div class="search_booking_attachments">
                                                                    <h6>Appliances Attached</h6>
                                                                    <div class="vx-row">
                                                                        <div class="vx-col sm:w-4/12"
                                                                            style="padding-right: 0;padding-bottom: 10px;"
                                                                            v-for="(appl_attachments, appl_index) in appl_booking_attachments"
                                                                            :key="appl_index">
                                                                            <img :src="appl_attachments.url" width="100%"
                                                                                height="110px"
                                                                                @click="imageView(appl_index)"
                                                                                style="border:2px solid #F37C22" />
                                                                        </div>
                                                                        <div class="vx-col"
                                                                            v-if="appl_booking_attachments.length == 0">
                                                                            <p>No Attachments</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </vs-tab>
                                                <vs-tab label="Payments">
                                                    <div class="con-tab-ejemplo">
                                                        <div class="vx-row pt-4">
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Total Amount Due</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p style="color: #F37C22;">
                                                                    {{ allSearchBooking_result.total_bill }}
                                                                </p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Amount Received</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p style="color: #F37C22;">
                                                                    {{ allSearchBooking_result.paid == null ? 0 :
                                                                        allSearchBooking_result.paid }}
                                                                </p>
                                                            </div>
                                                            <div class="vx-col sm:w-4/12 pt-2 pb-2 questions">
                                                                <h6>Amount Difference</h6>
                                                            </div>
                                                            <div class="vx-col sm:w-8/12 pt-2 pb-2 answers">
                                                                <p style="color: #F37C22;"
                                                                    :set="TotalAmount =
                                                                        ((parseFloat(allSearchBooking_result.total_bill) - parseFloat(allSearchBooking_result.paid == null ? 0 : allSearchBooking_result.paid)))">
                                                                    {{ ((parseFloat(allSearchBooking_result.total_bill) -
                                                                        parseFloat(allSearchBooking_result.paid == null ? 0 :
                                                                            allSearchBooking_result.paid))).toFixed(2) }}
                                                                </p>
                                                            </div>
                                                            <template v-if="TotalAmount > 0">
                                                                <template
                                                                    v-if="allSearchBooking_result.payment_status == 'Collected'">

                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        <h6>Technician Share</h6>
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <template
                                                                            v-for="(search_User, b_index) in allSearchBooking_result.bookingtouser">
                                                                            {{ ((search_User.user.profile.commission *
                                                                                allSearchBooking_result.paid) / 100).toFixed(2)
                                                                            }}
                                                                            <span style="font-weight: bold;">({{
                                                                                search_User.user.profile.commission + "%"
                                                                            }})</span>
                                                                        </template>
                                                                    </div>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        <h6>Company Share</h6>
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <template
                                                                            v-for="(search_User, b_index) in allSearchBooking_result.bookingtouser">
                                                                            {{ (((100 - search_User.user.profile.commission)
                                                                                * allSearchBooking_result.paid) /
                                                                                100).toFixed(2)
                                                                            }}
                                                                            <span style="font-weight: bold;">({{ (100 -
                                                                                search_User.user.profile.commission) + "%"
                                                                            }})</span>
                                                                        </template>
                                                                    </div>

                                                                    <template
                                                                        v-if="allSearchBooking_result.balance_ref_by !== 0">
                                                                        <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                            <h6>Balance Ref by</h6>
                                                                        </div>
                                                                        <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                            <template v-for="ref_user in allRef_Users">
                                                                                <p
                                                                                    v-if="ref_user.id == allSearchBooking_result.balance_ref_by">
                                                                                    {{ ref_user.full_name }}</p>
                                                                            </template>
                                                                        </div>
                                                                    </template>
                                                                    <template
                                                                        v-if="allSearchBooking_result.bad_debts !== 0">
                                                                        <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        </div>
                                                                        <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                            <vs-checkbox disabled="true"
                                                                                v-model="bad_debts_true"
                                                                                :vs-value="bad_debts_true">Bad
                                                                                Debts</vs-checkbox>
                                                                        </div>
                                                                    </template>
                                                                </template>
                                                                <template v-else>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        <h6>Technician Share</h6>
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <template
                                                                            v-for="(search_User, b_index) in allSearchBooking_result.bookingtouser">
                                                                            {{ ((search_User.user.profile.commission *
                                                                                allSearchBooking_result.paid) / 100).toFixed(2)
                                                                            }}
                                                                            <span style="font-weight: bold;">({{
                                                                                search_User.user.profile.commission + "%"
                                                                            }})</span>
                                                                        </template>
                                                                    </div>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        <h6>Company Share</h6>
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <template
                                                                            v-for="(search_User, b_index) in allSearchBooking_result.bookingtouser">
                                                                            {{ (((100 - search_User.user.profile.commission)
                                                                                * allSearchBooking_result.paid) /
                                                                                100).toFixed(2)
                                                                            }}
                                                                            <span style="font-weight: bold;">({{ (100 -
                                                                                search_User.user.profile.commission) + "%"
                                                                            }})</span>
                                                                        </template>
                                                                    </div>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                        <h6>Balance Ref by</h6>
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <vs-select name="ref_user_id" autocomplete
                                                                            v-model="ref_user_id" placeholder=""
                                                                            style="width: 90% !important">
                                                                            <vs-select-item value=""
                                                                                text="Please Select One" />
                                                                            <vs-select-item :key="u_index"
                                                                                :value="ref_user.id"
                                                                                :text="ref_user.full_name"
                                                                                v-for="(ref_user, u_index) in allRef_Users" />
                                                                        </vs-select>
                                                                    </div>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2 questions">
                                                                    </div>
                                                                    <div class="vx-col sm:w-8/12 pt-3 pb-2">
                                                                        <vs-checkbox v-model="bad_debts"
                                                                            :vs-value="bad_debts">Bad Debts</vs-checkbox>
                                                                    </div>
                                                                    <div class="vx-col sm:w-4/12 pt-3 pb-2">
                                                                        <vs-button type="button"
                                                                            :disabled="(ref_user_id == '') && (bad_debts == false)"
                                                                            class="btn Collect_btn"
                                                                            @click="updateBooking_byReference()">Collected</vs-button>
                                                                    </div>
                                                                </template>
                                                            </template>
                                                        </div>
                                                    </div>
                                                </vs-tab>
                                            </vs-tabs>
                                        </div>
                                    </div>
                                </div>
                                <div class="vx-col sm:w-5/12 pl-0 pr-0">
                                    <div class="searched_logs">
                                        <h4 style="background: #F37C22">Logs</h4>
                                        <div class="all_logs">
                                            <ul class="pl-8" v-for="(logs, logs_index) in allBookingLogs" :key="logs_index">
                                                <!-- <li>{{ logs.action_text }}</li> -->
                                                <li v-html="logs.action_text"></li>
                                                <br />
                                                <p
                                                    style="font-size: x-small;color: gray;margin-top: 4px;margin-bottom: 5px;">
                                                    {{ dateFormat(logs.created_at) }} {{ timeFormat(logs.created_at) }}
                                                </p>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </component>
                </div>
            </div>
        </template>

    </vx-card>
</template>

<script>
import Vue from 'vue'
import axios from './../../axios.js'
import config from './../../../config.js'
import store from './../../store/store.js'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'
import imageViewer from "vue-image-viewer";
Vue.use(imageViewer);

export default {
    data() {
        return {
            'alert_message': '',
            'alert_type': '',
            'invoices': [],
            'activeConfirm': false,
            descriptionItems: [2],
            allUsers: [],
            limit: 10,
            selected: [],
            page: 1,
            // date:new moment(new Date()).format('DD-MM-YYYY'),
            date: '',
            user_id: '',
            status: '',
            totalAmount: 0,
            totalItems: null,
            search: '',
            image_url: '',
            ids: [],
            booking_id: '',
            end: moment(new Date()).format('DD-MM-YYYY'),
            start: moment(new Date()).format('DD-MM-YYYY'),
            ref_user_id: '',
            show: false,
            view: false,
            related_bookings: [],
            allSearchBooking_result: [],
            bookingSearch_Team: {},
            booking_search_services_name: {},
            booking_attachments: [],
            attachments: [],
            imageViewAttach: [],
            appl_booking_attachments: [],
            appl_attachments: [],
            allBookingLogs: {},
            invoice_attachments: [],
            in_attachments: [],
            allZone: {},
            allRef_Users: [],
            booking_statuses: config.booking_statuses,
            bad_debts: false,
            bad_debts_true: true,
            survey_based_services: false,
            configdatePicker: {
                // minDate: new Date(),
                mode: "range",
                dateFormat: "d-m-Y",
                defaultDate: new Date(),
                // defaultDate: [moment().startOf('week').toDate(),moment().endOf('week').toDate()],
                onChange: ([start, end]) => {
                    if (start && end) {
                        this.start = moment(start).format('DD-MM-YYYY')
                        this.end = moment(end).format('DD-MM-YYYY')
                        this.getAllInvoices()
                    }
                }
            },
            settings: {
                maxScrollbarLength: 60,
                suppressScrollX: true,
                wheelSpeed: .60,
            },
        }
    },
    watch: {
        selected() {
            this.ItemUpdate();
        }
    },
    created() {
        this.$imageViewer.images(this.attachments);
    },
    mounted() {
        this.getAllInvoices();
        this.getAllUsersData();
        this.getAllZoneData();
        this.getAllRefUsersData();
    },
    components: {
        flatPickr,
        VuePerfectScrollbar,
    },
    computed: {
        scrollbarTag() { return this.$store.getters.scrollbarTag },
    },
    methods: {
        capitalizeWord(str) {
            const arr = str.split(" ");
            for (var i = 0; i < arr.length; i++) {
                arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
            }
            return arr.join(" ");
        },
        close() {
            if (this.show) {
                this.show = false;
            }
            if (this.view) {
                this.view = false;
            }
        },
        timeFormat(value) {
            return moment(String(value)).format('hh:mm a')
        },
        dateFormat(value) {
            return moment(String(value)).format('DD MMMM YYYY')
        },
        imageView(index) {
            this.$imageViewer.index(index);
            this.$imageViewer.show();
        },
        handleChangePage(page) {
            this.page = page;
            this.getAllInvoices();
        },
        handleSearch(e) {
            this.search = e.target.value;
            this.getAllInvoices();
        },
        getAllUsersData() {
            axios.get('/api/all_users?role_id=53', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.allUsers = result.data.data
                })
        },
        getAllInvoices() {
            this.$vs.loading()

            var url = '/api/get_invoices_by_filter?dateTo=' + this.start + '&dateFrom=' + this.end + '&booking_id=' + this.booking_id + '&user_id=' + this.user_id + '&status=' + this.status + '&page=' + this.page + '&limit=' + this.limit;

            axios.get(url, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.$vs.loading.close()
                    this.invoices = result.data.data.data
                    this.totalItems = result.data.data.total
                    let image_base = this.configs.$IMG_BASE_URL;
                    this.image_url = image_base;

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
        },
        paymentCollection(b_id = null) {

            let selectedinvoices = this.selected
            let totalAmount = 0;
            let data = [];
            if (b_id = null) {
                data.push({
                    booking_id: b_id,
                })
            } else {
                if (selectedinvoices.length > 0) {

                    for (let index = 0; index < selectedinvoices.length; index++) {

                        const status = selectedinvoices[index].payment_status;
                        if (status != 'Pending' && status != 'Collected') {
                            totalAmount = parseInt(totalAmount) + parseInt(selectedinvoices[index].paid);
                            data.push({
                                booking_id: selectedinvoices[index].id,
                            })
                        }

                    }

                } else {
                    this.$vs.dialog({
                        type: 'alert',
                        color: 'warning',
                        title: `No selection available`,
                        text: 'Only partial or recevied payments will be collected',
                        accept: this.acceptAlert
                    })
                }
            }
            this.ids = data;
            if (data.length == 0) {
                this.$vs.dialog({
                    type: 'alert',
                    color: 'warning',
                    title: `No selection available`,
                    text: 'Only partial or recevied payments will be collected',
                    accept: this.acceptAlert
                })
            } else {
                this.$vs.loading()
                let formData = new FormData();

                formData.append("ids", JSON.stringify(this.ids));

                axios.post('/api/update_invoices', formData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': "Bearer " + store.state.authToken
                    }
                })
                    .then((result) => {
                        this.show = false;
                        this.getAllInvoices();

                    }, (err) => {
                        this.$vs.loading.close()
                    })
            }

            // console.log(this.selected);
        },
        getAllZoneData() {
            axios.get('/api/get_all_zone?status=1', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => { this.allZone = result.data.data })
        },
        ItemUpdate() {
            let selectedinvoices = this.selected
            let totalAmount = 0;
            this.totalAmount = totalAmount;
            if (selectedinvoices.length > 0) {

                for (let index = 0; index < selectedinvoices.length; index++) {

                    const status = selectedinvoices[index].payment_status;
                    if (status != 'Pending' && status != 'Collected') {
                        totalAmount = parseInt(totalAmount) + parseInt(selectedinvoices[index].paid);

                    }

                }
                this.totalAmount = totalAmount;
                // console.log(totalAmount)
            }
        },
        getBookingLogsBy_BookingID(id) {
            axios.get('/api/get_logs_by_booking_id?id=' + id, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.allBookingLogs = result.data.data
                }, (err) => {
                    this.$vs.loading.close()
                    // let text = "Server Error"
                    // if(err.response.status == 403)
                    // text =  err.response.data.data.message
                    // this.$vs.notify({
                    // 	time: 2500,
                    // 	title: 'Error',
                    // 	text: text,
                    // 	iconPack: 'feather',
                    // 	icon: 'icon-alert-circle',
                    // 	color: 'danger'
                    // })
                })
        },
        getInvoices(id) {
            axios.get('/api/get_booking_invoices?id=' + id, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    let invoice_attachment = result.data.data
                    this.invoice_attachments = [];
                    this.in_attachments = [];

                    for (let i = 0; i < invoice_attachment.length; i++) {
                        let attachment = {
                            name: invoice_attachment[i].type,
                            url: this.image_url + invoice_attachment[i].invoice,
                        };
                        this.in_attachments.push(attachment);
                        this.invoice_attachments.push(attachment);
                    }
                })
        },
        Search_Booking(booking_id) {
            this.view = true;
            this.$vs.loading()
            axios.get('/api/get_booking_by_search_bookingID?booking_id=' + booking_id, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {

                    console.log(result.data.data, 'result.data.data')

                    this.relatedJobs(result.data.data.id)
                    this.allSearchBooking_result = result.data.data
                    let user_object = Object.entries(result.data.data.bookingtouser).map(([key, value]) => value.user)
                    let user_profile_object = Object.entries(user_object).map(([key, value]) => value.profile)
                    let profile_designation_object = Object.entries(user_profile_object).map(([key, value]) => value.designation)
                    let profile_designation_name = Object.entries(profile_designation_object).map(([key, value]) => value.name)

                    user_object.forEach(function (item) {
                        item.name_desg = item.full_name + " (" + profile_designation_name + ")";
                        item.user_id = item.id;
                    });
                    this.bookingSearch_Team = user_object
                    const newServices = result.data.data.bookingservices;
                    this.survey_based_services = newServices.every(code => code.quantity == 0);

                    this.booking_search_services_name = Object.entries(newServices).map(([key, value]) => value.service)
                    this.getBookingLogsBy_BookingID(result.data.data.id)
                    this.getInvoices(result.data.data.id)

                    let image_attachment = result.data.data.attachments
                    this.booking_attachments = [];
                    this.attachments = [];
                    this.imageViewAttach = [];

                    for (let i = 0; i < image_attachment.length; i++) {
                        let pp = image_attachment[i].action;
                        if (pp.indexOf('Invoice') >= 0) {
                            let attachment = {
                                name: image_attachment[i].action,
                                url: this.image_url + image_attachment[i].name,
                            };
                            this.attachments.push(attachment);
                            this.booking_attachments.push(attachment);

                        }
                        let imageViewAttache = {
                            name: image_attachment[i].action,
                            url: this.image_url + image_attachment[i].name,
                        };
                        this.imageViewAttach.push(imageViewAttache);
                    }
                    this.$imageViewer.images(this.imageViewAttach);

                    let appliance_attachment = result.data.data.attachments
                    this.appl_booking_attachments = [];
                    this.appl_attachments = [];
                    for (let j = 0; j < appliance_attachment.length; j++) {
                        let appl = appliance_attachment[j].action;
                        if (appl.indexOf('Applience') >= 0) {
                            let appl_attachment = {
                                name: appliance_attachment[j].action,
                                url: this.image_url + appliance_attachment[j].name,
                            };
                            this.appl_attachments.push(appl_attachment);
                            this.appl_booking_attachments.push(appl_attachment);

                        }
                    }
                    // this.getAllUsersData()
                    this.getAllRefUsersData()
                    // this.updateBooking_byReference()

                    this.$vs.loading.close()
                }, (err) => {
                    this.$vs.loading.close()
                })
        },
        relatedJobs(id) {
            axios.get('/api/get_booking_all_data?id=' + id, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.related_bookings = []
                    if (result.data.data.related_bookings) {
                        if (result.data.data.related_bookings.length > 0) {
                            this.related_bookings = result.data.data.related_bookings
                        }
                    }
                })
        },
        getAllRefUsersData() {
            axios.get('/api/all_users', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.allRef_Users = result.data.data
                })
        },
        updateBooking_byReference() {
            // if (this.ref_user_id) {
            this.$vs.loading()
            let formData = new FormData();

            formData.append("id", this.allSearchBooking_result.id);
            formData.append("category_id", this.allSearchBooking_result.category_id);
            formData.append("sub_category_id", this.allSearchBooking_result.sub_category_id);
            formData.append("user_id", this.allSearchBooking_result.user_id);
            formData.append("location", this.allSearchBooking_result.location);
            formData.append("lat", this.allSearchBooking_result.lat);
            formData.append("lng", this.allSearchBooking_result.lng);
            formData.append("country", this.allSearchBooking_result.country);
            formData.append("phone", this.allSearchBooking_result.phone);
            formData.append("booking_date", this.allSearchBooking_result.booking_date);
            formData.append("booking_time", this.allSearchBooking_result.booking_time);
            formData.append("status_id", this.allSearchBooking_result.status_id);
            formData.append("booking_entry_date", this.allSearchBooking_result.booking_entry_date);
            formData.append("type", this.allSearchBooking_result.type);
            formData.append("area_id", this.allSearchBooking_result.area_id);
            formData.append("booking_hours", this.allSearchBooking_result.booking_hours);
            formData.append("appliance_quantity", this.allSearchBooking_result.appliance_quantity);
            formData.append("total_bill", this.allSearchBooking_result.total_bill);
            formData.append("source", this.allSearchBooking_result.source);
            formData.append("tech_partner_id", this.allSearchBooking_result.tech_partner_id);
            formData.append("brand_id", this.allSearchBooking_result.brand_id);
            formData.append("is_cancelled", this.allSearchBooking_result.is_cancelled == null ? 0 : this.allSearchBooking_result.is_cancelled);
            formData.append("balance_ref_by", this.ref_user_id == "null" || this.ref_user_id === "" || this.ref_user_id == null ? 0 : this.ref_user_id);
            formData.append("bad_debts", this.bad_debts == false ? 0 : 1);

            this.paymentCollection(this.allSearchBooking_result.id)
            this.booking_transaction(this.allSearchBooking_result.id, this.ref_user_id, this.bad_debts == false ? 0 : 1)
            axios.post('/api/update_booking', formData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.view = false;
                    this.$vs.loading.close()
                })
            // }
        },
        booking_transaction(id, ref_id, bad_debts) {
            let formData = new FormData();
            formData.append("booking_id", id);
            if (ref_id !== '') {
                formData.append("ref_id", ref_id);
            }
            else {
                formData.append("ref_id", '');
                formData.append("bad_debts", bad_debts);
            }

            axios.post('/api/booking_transactions', formData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': "Bearer " + store.state.authToken
                }
            })
                .then((result) => {
                    this.$vs.loading.close()
                })
        },
    }
}
</script>

<style lang="scss">
.image-viewer {
    z-index: 999999 !important;
}

.con-select {
    width: 142px !important;
    clear: both;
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
    margin: 3% auto;
    padding: 20px 20px 30px;
    background-color: #fff;
    border-radius: 2px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
    transition: all .3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.modal-contain {
    width: 70%;
    margin: 3% auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 2px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
    transition: all .3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.modal-header h1 {
    font-size: 30px;
    margin: 10px 0px 25px 10px;
}

.searched_job_detail .main_info {
    text-align: center;
    font-size: 15px;
    font-weight: 600;
}

.colors {
    background: black;
    padding: 0px 9px;
    margin-right: 5px;
}

#Search_Booking .nav-tabs .nav-link.active {
    background-color: #323177;
    color: #fff;
    border-color: #323177;
}

.questions {
    padding-left: 35px;
    font-size: 17px;
}

.questions h6 {
    color: #8B94A9;
}

.answers {
    font-weight: 600;
}

.answers ul {
    padding-left: 10px !important;
}

.answers ul li {
    margin: 0px 15px;
    font-size: 600;
    font-size: 13px;
}

.answers ul,
.searched_logs ul {
    padding: left;
    font-size: 12px;
    margin-bottom: 5px;
    display: flex;
    flex-wrap: wrap;
}

.answers ul li,
.searched_logs ul li {
    list-style-type: disc;
    color: #323177;
    font-weight: bold;
}

.scroll-area--nofications-dropdown,
.scroll-area--cart-items-dropdowm {
    max-height: 65vh;
    min-height: 65vh;
}

.searched_job_detail h4,
.searched_logs h4 {
    padding: 10px;
    color: #fff;
}

.searched_logs {
    background-color: #F7F8FA;
}

.search_booking_attachments h6 {
    font-size: 14px;
    margin-bottom: 10px;
    font-weight: 700;
}

.Collect_btn {
    cursor: pointer;
    border: 1px solid #F37C22;
    padding: 10px 35px;
    border-radius: 5px;
    background: #F37C22;
    color: #fff;
}
</style>
