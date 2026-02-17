<!-- =========================================================================================
    File Name: Main.vue
    Description: Main layout
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->
<template>
	<div class="layout--main">
		<nav class="navbar navbar-expand-lg navbar-light bg-light">
			<div class="container-fluid">
				<a class="navbar-brand" href="/">
					<img src="./../../../public/transparent_logo.png" width="190" height="54" />
				</a>
				<button class="navbar-toggler" type="button" data-bs-toggle="collapse"
					data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
					aria-expanded="false" aria-label="Toggle navigation">
					<span class="navbar-toggler-icon"></span>
				</button>
				<div class="collapse navbar-collapse" id="navbarSupportedContent">
					<ul class="navbar-nav me-auto mb-2 mb-lg-0">
						<li class="nav-item"></li>
					</ul>
					<vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer"
						v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1">
						<feather-icon icon="UserIcon" class="cursor-pointer mt-1 sm:mr-6 mr-2"
							:badge="allQueries.length" />
						<vs-dropdown-menu
							class="notification-dropdown dropdown-custom vx-navbar-dropdown unassigned_dropdown">
							<div class="d-flex justify-content-between">
								<h5 class="notification_Booking">Customer Queries</h5>
								<feather-icon class="pr-5" icon="RefreshCcwIcon" svgClasses="w-7 h-7" style="cursor:pointer;color: #000" @click="getCustomQueries()" />
							</div>
							<component :is="scrollbarTag" ref="mainSidebarPs"
								class="scroll-area--nofications-dropdown p-0 mb-10" :settings="settings" :key="$vs.rtl">
								<ul class="bordered-items" style="padding-left:0;"
									v-for="(queries, q_ind) in allQueries" :key="q_ind">
									<li class="flex justify-between notification_items notification cursor-pointer"
										:style="queries.booking_status == 0 ? { background: '#f7e8e8' } : { background: 'none' }">
										<a :href="queries.booking_id ? null : '/booking/create/' + queries.id"
										    :class="{ 'disabled-link': queries.booking_id }"
											style="color: #000;text-decoration: none;">
											<div class="flex items-start">
												<div class="notification_name">
													<img src="./../../../public/people.png" width="15" />
													<span class="pl-3">
														{{ queries.user.full_name }}
													</span>
													<span v-if="queries.booking_id" style="color:#323177">
														({{ queries.booking_id }})
													</span>
													<p class="pl-8 mb-2" style="font-size: 12px;color:#323177">
														{{ queries.comments }}
													</p>
													<p class="pl-8 mb-0"
														style="font-size:11px;color:#8B94A9;font-weight: bold;">
														{{ dateFormat(queries.created_at) }}
														{{ timeFormat(queries.created_at) }}
													</p>
												</div>
											</div>
										</a>
									</li>
								</ul>
							</component>
						</vs-dropdown-menu>
					</vs-dropdown>
					<vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer"
						v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1">
						<feather-icon icon="BellIcon" class="cursor-pointer mt-1 sm:mr-6 mr-2"
							:badge="allUnAssigned_Jobs.length" />
						<vs-dropdown-menu
							class="notification-dropdown dropdown-custom vx-navbar-dropdown unassigned_dropdown">
							<div class="d-flex justify-content-between">
								<h5 class="notification_Booking">Unassigned Booking</h5>
								<feather-icon class="pr-5" icon="RefreshCcwIcon" svgClasses="w-7 h-7" style="cursor:pointer;color: #000" @click="UnAssigned_Jobs()" />
							</div>
							<vx-input-group class="unAssignedBooking_search">
								<vs-input autocomplete="off" @keypress="validate($event)" placeholder="Search Booking with Enter" v-model="unassigned_booking_search" @keyup.enter="UnAssigned_Jobs" name="unassigned_booking_search" />
								<template slot="append">
									<div class="append-text btn-addon">
										<vs-button color="warning" @click="UnAssigned_Jobs">Enter</vs-button>
									</div>
								</template>
							</vx-input-group>
							<component :is="scrollbarTag" ref="mainSidebarPs"
								class="scroll-area--nofications-dropdown p-0 mb-10" :settings="settings" :key="$vs.rtl">
								<ul class="bordered-items" style="padding-left:0;">
									<li class="flex justify-between notification_items notification cursor-pointer assign_job_click" v-for="(jobs, ind) in allUnAssigned_Jobs" :key="ind">
										<div class="flex items-start" data-bs-toggle="modal" 
										:data-bs-target="jobs.verify_booking_cancel_request !== 1 ? '#unassigned_booking_notifi' : ''" 
										@click="jobs.verify_booking_cancel_request !== 1 ? AssignJob(jobs.id) : null"
										>
											<div class="mx-2">
												<div class="notification_jobID">Job ID: {{ jobs.booking_id }}</div>
												<div class="notification_service"
													v-for="(job_service, index) in jobs.bookingservices" :key="index">
													{{
														job_service.service == undefined ? ' ' : job_service.service.name
													}}
												</div>
												<div class="notification_name mt-2" style="display: flex">
													<img v-if="jobs.platform == 'Web'" src="./../../../public/people.png" width="20" class="mr-4"/>
													<feather-icon v-if="jobs.platform == 'Mobile'" class="pr-3" icon="SmartphoneIcon" svgClasses="w-6 h-6" style="cursor:pointer;color: #323177" />
													<p class="mb-0">
														{{ jobs.user == undefined ? ' ' : jobs.user.full_name }}
													</p>
												</div>
											</div>
										</div>
										<div style="margin-top: 5%;" v-if="jobs.platform == 'Mobile' && jobs.booking_cancel_request == 1 && jobs.verify_booking_cancel_request == 0">
											<vx-tooltip delay=".5s" text="Cancel Request">
												<feather-icon class="pr-1" icon="XCircleIcon" svgClasses="w-6 h-6" style="cursor:pointer;color: #323177" @click="openConfirm(jobs.booking_id)" />
											</vx-tooltip>
										</div>
										<div style="margin-top: 5%;" v-if="jobs.platform == 'Mobile' && jobs.booking_cancel_request == 1 && jobs.verify_booking_cancel_request == 1">
											<p class="mb-0">Cancelled</p>
										</div>
									</li>
								</ul>
							</component>
						</vs-dropdown-menu>
					</vs-dropdown>
					<div class="d-flex">
						<div class="the-navbar__user-meta flex items-center" v-if="activeUserInfo.full_name">
							<div class="text-right leading-tight hidden sm:block">
								<p class="font-semibold" style="margin-bottom: 0 !important">{{
									activeUserInfo.full_name
								}}</p>
								<small>Available</small>
							</div>
							<vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
								<div class="con-img ml-3" v-if="activeUserInfo.profile_picture">
									<img v-if="activeUserInfo.full_name" key="onlineImg"
										:src="profile_picture(activeUserInfo.profile_picture)" alt="user-img" width="40"
										height="40" class="rounded-full shadow-md cursor-pointer block" />
								</div>
								<div class="con-img ml-3" v-else>
									<img v-if="activeUserInfo.full_name" key="onlineImg"
										src="./../../../public/profile.png" width="40" height="40" alt="user-img"
										class="rounded-full shadow-md cursor-pointer block" />
								</div>
								<vs-dropdown-menu class="vx-navbar-dropdown">
									<ul style="min-width: 9rem; padding-left: 0 !important;margin-bottom: 0 !important">
										<li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
											@click="logout">
											<feather-icon icon="LogOutIcon" svgClasses="w-4 h-4" />
											<span class="ml-2">Logout</span>
										</li>
									</ul>
								</vs-dropdown-menu>
							</vs-dropdown>
						</div>
					</div>
				</div>
			</div>
		</nav>
		<div class="wrapper">
			<div class="router-view">
				<div class="container-fluid">
					<div class="row g-3">
						<div class="col-9" style="width:82%">
							<div class="row">
								<div class="col-2 nav_stretch">
									<nav id="sidebar">
										<div class="booking_container"
											style="border-bottom-right-radius: 0;border-bottom-left-radius: 0;">
											<div class="zone_find">
												<div class="row pt-2 pb-1 justify-content-center">
													<vs-select v-validate="'required'" name="zone_group_id"
														v-model="form.zone_group_id" placeholder="Select Zone"
														@change="getZoneGroupId($event)" width="90%">
														<vs-select-item value="" text="All" />
														<vs-select-item :key="index" :value="zone_group.id"
															:text="zone_group.name"
															v-for="(zone_group, index) in allZoneGroup" />
													</vs-select>
												</div>
												<div class="row pt-1 pb-1 justify-content-center">
													<vs-select v-validate="'required'" name="category"
														v-model="form.category_id" placeholder="Select Category"
														@change="getCategoryId($event)" width="90%">
														<vs-select-item value="" text="All" />
														<vs-select-item :key="index" :value="category.id"
															:text="category.category_name"
															v-for="(category, index) in allCategories" />
													</vs-select>
												</div>
											</div>
										</div>
									</nav>
								</div>
								<div class="col-10">
									<div class="content-area__content">
										<div class="booking_time">
											<div class="vx-row">
												<div class="vx-col sm:w-1/12 w-full">
													<button type="button" id="sidebarCollapse" class="btn"
														style="background-color: transparent;padding:0">
														<img src="./../../../public/zoom-in.png" width="25" height="25"
															id="zoom-in" />
													</button>
													<button type="button" id="left_sidebarCollapse" class="btn"
														style="background-color: transparent;padding:0;display:none">
														<img src="./../../../public/zoom-out.png" width="25" height="25"
															id="zoom-out" />
													</button>
												</div>
												<div class="vx-col sm:w-9/12 w-full text-center">
													<h3 style="margin-bottom: 0">
														<flat-pickr v-model="change_dash_date" v-validate="'required'" @on-change="dateChange($event)" :config="configdatePicker" 
															style="padding: 0;
																font-size: 22px;
																font-weight: 700;
																color: #323177;
																border: none;
																text-align: center" 
														/>
													</h3>
												</div>
												<div class="vx-col sm:w-1/12 w-full">
													<feather-icon class="pr-2" icon="RefreshCcwIcon" svgClasses="w-7 h-7" style="cursor:pointer;color: #000" @click="dateChange()" />
												</div>
												<div class="vx-col sm:w-1/12 w-full">
													<feather-icon class="pr-2" icon="SearchIcon" svgClasses="w-7 h-7"
														style="cursor:pointer;" data-bs-toggle="modal"
														data-bs-target="#Search_Booking" />
												</div>
											</div>
										</div>
										<div class="booking-colors">
											<div class="row">
												<template v-for="(status, index) in allStatusWiseData">
													<div class="col text-center cursor-pointer" v-if="status.flags == 'Pending'"
														:key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#B3CDE1"></span>
														<span>Pending ({{ status.count }})</span>
													</div>
													<div class="col text-center cursor-pointer" v-if="status.flags == 'Processing'"
														:key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#F5C9E5"></span>
														<span>Processing ({{ status.count }})</span>
													</div>
													<div class="col text-center cursor-pointer"
														v-if="status.flags == 'Carried Forward'" :key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#EEE3CD"></span>
														<span>CF ({{ status.count }})</span>
													</div>
													<div class="col text-center cursor-pointer" v-if="status.flags == 'Cancelled'"
														:key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#CDCBCC"></span>
														<span>Cancelled ({{ status.count }})</span>
													</div>
													<div class="col text-center cursor-pointer" v-if="status.flags == 'Resolved'"
														:key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#D6D3FF"></span>
														<span>Resolved ({{ status.count }})</span>
													</div>
													<div class="col text-center cursor-pointer" v-if="status.flags == 'Completed'"
														:key="index" @click="StatusWiseBooking(status.id)">
														<span class="colors" style="background:#A8CF9B"></span>
														<span>Completed ({{ status.count }})</span>
													</div>
												</template>
											</div>
										</div>
									</div>
								</div>
							</div>
							<component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown"
								:settings="settings" :key="$vs.rtl">
								<div class="row">
									<div class="col-2 pr-0 nav_stretch">
										<div class="scroll_technicians">
											<div class="booking_users mt-3">
												<div class="booking_time_frame">
													<p>
														Technicians &nbsp;<span style="color:#F37C22;">( Ind )</span>
													</p>
												</div>
												<template v-for="(tech, t_indexs) in allTechniciansData">
													<p v-if="tech.commission == 0.00" :key="t_indexs">{{
														tech.full_name
													}}</p>
													<p v-else style="color:#F37C22;" :key="t_indexs">{{
														tech.full_name
													}}</p>
												</template>
											</div>
										</div>
									</div>
									<div class="col-10">
										<div class="scroll_content">
											<component :is="scrollbarTag" ref="mainSidebarPs"
												class="scroll-area--nofications-dropdown" :settings="settingsMain"
												:key="$vs.rtl">
												<div class="booking-time">
													<div class="vx-row">
														<div :style="'width: ' + column_width + '%'">
															<p>9AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>10AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>11AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>12PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>1PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>2PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>3PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>4PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>5PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>6PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>7PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>8PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>9PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>10PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>11PM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>12AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>1AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>2AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>3AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>4AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>5AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>6AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>7AM</p>
														</div>
														<div :style="'width: ' + column_width + '%'">
															<p>8AM</p>
														</div>
													</div>
												</div>
												<div class="booking_status">
													<template v-for="(tech1, index) in allTechniciansData">
														<div :key="index" class="vx-row"
															v-if="tech1.bookings.length === 0">
															<div :style="'width: ' + column_width * 24 + '%'">
																<div class="booking_content"></div>
															</div>
														</div>
														<div class="vx-row" :set='index_no = 0'>
															<template v-for="(i, j) in tech1.bookings">
																<template v-if="i">
																	<div :class="'booking_box bookingID-'+i.id" :key="j"
																		@click="GetBookingId(i.id)"
																		:style="'width: ' + column_width * i.booking_hours + '%'">
																		<vx-tooltip delay=".5s"
																			:text="i.area ? i.area.name+'    ('+i.booking_duration_string +')' : 'No Area Found'">
																			<template v-if="i.type == 'Warranty'">
																				<div class="booking_content warranty"
																					v-if="i.status_id == 1 || i.status_id == 5">
																					<p>{{ i.booking_id }}</p>
																					<img style="float: left" class="image2 mr-2" :src="i.req_status" width="15" height="15"/>
																					<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"/>
																					<img :src="i.complete_on_time_status"
																					width="14" height="14"
																					class="mr-2 image3 display_none" />
																				</div>
																			</template>
																			<template v-if="i.type == 'Booking'">
																				<div class="booking_content pending"
																					v-if="i.status_id == 1 || i.status_id == 5">
																					<p>{{ i.booking_id }}</p>
																					<img style="float: left" class="image2 mr-2" :src="i.req_status" width="15" height="15"/>
																					<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1" />
																					<img :src="i.complete_on_time_status"
																					width="14" height="14"
																					class="mr-2 image3 display_none" />
																				</div>
																			</template>
																			<div class="booking_content processing"
																				v-if="i.status_id == 2">
																				<p>{{ i.booking_id }}</p>
																				<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"/>
																				<img style="float: left" :src="i.complete_on_time_status"
																						width="14" height="14"
																						class="mr-2 image3"/>
																				<img class="image2" :src="i.req_status" width="15" height="15"/>
																			</div>
																			<div class="booking_content carried_forward"
																				v-if="i.status_id == 6">
																				<p>{{ i.booking_id }}</p>
																				<img style="float: left" class="image2 mr-2" :src="i.req_status" width="15" height="15" />
																				<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"/>
																				<img :src="i.complete_on_time_status"
																						width="14" height="14"
																						class="mr-2 image3 display_none" />
																			</div>
																			<div class="booking_content cancelled"
																				v-if="i.status_id == 4">
																				<p>{{ i.booking_id }}</p>
																				<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"/>
																				<img style="float: left" class="image2 mr-2 display_none" :src="i.req_status" width="15" height="15" />
																				<img :src="i.complete_on_time_status"
																					width="14" height="14"
																					class="mr-2 image3 display_none" />
																			</div>
																			<div class="booking_content completed"
																				v-if="i.status_id == 3">
																				<p>{{ i.booking_id }}</p>
																				<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1 display_none"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"/>
																				<img style="float: left" class="image2 mr-2 display_none" :src="i.req_status" width="15" height="15" />
																				<img :src="i.complete_on_time_status"
																					width="14" height="14"
																					class="mr-2 image3 display_none" />
																			</div>
																			<div class="booking_content resolved"
																				v-if="i.status_id == 7">
																				<p>{{ i.booking_id }}</p>
																				<img src="./../../../public/envelop.gif"
																					width="22" height="18"
																					@click="Billing_panel(i.id)"
																					data-bs-toggle="modal"
																					data-bs-target="#invoice_detail"
																					class="image1"
																					v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1" />
																				<img style="float: left" class="image2 mr-2 display_none" :src="i.req_status" width="15" height="15" />
																				<img :src="i.complete_on_time_status"
																					width="14" height="14"
																					class="mr-2 image3 display_none" />
																			</div>
																		</vx-tooltip>
																	</div>
																</template>
																<template v-else>
																	<div :style="'width: ' + column_width * 1 + '%'"
																		:key="i">
																		<div class="booking_content empty_booking">
																		</div>
																	</div>
																</template>
															</template>
														</div>
													</template>
												</div>
											</component>
										</div>
									</div>
								</div>
							</component>
						</div>
						<div class="col-2 nav_stretch" style="width:18%">
							<div class="booking-area__booking">
								<!-- <div class="booking_detail" style="display:none"> -->
								<div class="booking_detail" v-if="isBookingDetailVisible">
									<div class="vx-row">
										<div class="vx-col sm:w-10/12 mt-2 w-full left_side_padding">
											<template v-if="booking_byID">
												<h4>{{ booking_byID.booking_id }}</h4>
											</template>
											<template v-else>
												<h4>0000</h4>
											</template>
										</div>
										<div class="vx-col sm:w-2/12 w-full"
											style="padding:0 1rem 0 0; margin-top:10px">
											<vs-dropdown vs-custom-content vs-trigger-click>
												<a class="a-icon" href.prevent>
													<span class="material-icons"
														style="color:#323177;font-size: 30px;">more_vert</span>
												</a>
												<vs-dropdown-menu class="loginx" style="width: 130px">
													<p v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
														data-bs-toggle="modal" data-bs-target="#re_Assign"
														@click="showRe_AssignModal(booking_byID.id)">Reassign</p>
													<p @click="booking_refresh(booking_byID.id)">Refresh</p>
													<template v-if="booking_byID.status_id !== 3">
														<a v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
															:href="'/booking/edit/' + booking_byID.id"
															style="color: #000;text-decoration: none">
															Edit
														</a>
													</template>
													<template v-if="booking_byID.status_id !== 3">
														<p data-bs-toggle="modal" data-bs-target="#cancel_booking" v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
															style="color: #000;text-decoration: none">
															Cancel Booking
														</p>
													</template>
												</vs-dropdown-menu>
											</vs-dropdown>
										</div>

										<ul class="nav nav-tabs" id="myTab" role="tablist"
											style="margin: 0 auto !important;">
											<li class="nav-item" role="presentation">
												<button class="nav-link active" id="home-tab" data-bs-toggle="tab"
													data-bs-target="#home" type="button" role="tab" aria-controls="home"
													aria-selected="true">Job Detail</button>
											</li>
											<li class="nav-item" role="presentation">
												<button class="nav-link" id="profile-tab" data-bs-toggle="tab"
													data-bs-target="#profile" type="button" role="tab"
													aria-controls="profile" aria-selected="false">Request</button>
											</li>
											<li class="nav-item" role="presentation">
												<button class="nav-link" id="logs-tab" data-bs-toggle="tab"
													data-bs-target="#logs" type="button" role="tab" aria-controls="logs"
													aria-selected="true">Logs</button>
											</li>
										</ul>
										<div class="tab-content" id="myTabContent" style="width: 17vw !important">
											<div class="tab-pane fade show active" id="home" role="tabpanel"
												aria-labelledby="home-tab">
												<component :is="scrollbarTag" ref="mainSidebarPs"
													class="scroll-area--nofications-dropdown" :settings="settings"
													:key="$vs.rtl">
													<div class="customer_detail pl-4 pr-3">
														<div class="vx-row">
															<div class="vx-col sm:w-2/12 w-full"></div>
															<div class="vx-col sm:w-10/12 w-full"
																style="padding:0 1rem 0 0; margin-top:10px">
																<p>Customer Name</p>
															</div>
															<div class="vx-col sm:w-2/12 w-full ">
																<img src="./../../../public/people.png" width="20"
																	height="20" />
															</div>
															<div class="vx-col sm:w-10/12 w-full"
																style="padding:0 1rem 0 0">
																<h6>{{
																	booking_byID.user == undefined ? ' ' :
																		booking_byID.user.full_name
																}}</h6>
															</div>
															<div class="vx-col sm:w-2/12 w-full "></div>
															<div class="vx-col sm:w-10/12 w-full"
																style="padding:0 1rem 0 0">
																<p>Requested Services</p>
															</div>
															<div class="vx-col sm:w-1/1 w-full"
																style="padding-left:35px">
																<ul v-for="(service, index) in services_name"
																	:key="index">
																	<li>{{ service.name }}</li>
																</ul>
															</div>
															<div class="vx-col sm:w-2/12 w-full pt-1 pb-1">
																<img src="./../../../public/location.png" width="20"
																	height="20" />
															</div>
															<div class="vx-col sm:w-3/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p style="text-align:right;">Location</p>
															</div>
															<div class="vx-col sm:w-7/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p class="location_detail" style="color: #323177;">{{
																	booking_byID.location
																}}
																</p>
															</div>
															<div class="vx-col sm:w-2/12 w-full pt-1 pb-1">
																<img src="./../../../public/area.png" width="17"
																	height="17" />
															</div>
															<div class="vx-col sm:w-3/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p style="text-align:right;">Area</p>
															</div>
															<div class="vx-col sm:w-7/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p class="location_detail" style="color: #323177;">
																	{{
																		booking_byID.area == undefined ? '' :
																			booking_byID.area.name
																	}}
																</p>
															</div>
															<div
																class="vx-col sm:w-2/12 w-full left_side_padding pt-1 pb-1">
																<img src="./../../../public/appliances.png" width="17"
																	height="17" />
															</div>
															<div class="vx-col sm:w-3/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p style="text-align:right;">Appliances</p>
															</div>
															<div class="vx-col sm:w-7/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p class="location_detail" style="color: #323177;">
																	{{ booking_byID.appliance_quantity }}</p>
															</div>
															<div
																class="vx-col sm:w-2/12 w-full left_side_padding pt-1 pb-1">
																<img src="./../../../public/team.png" width="17"
																	height="17" />
															</div>
															<div class="vx-col sm:w-10/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p>Teams</p>
															</div>
															<div class="vx-col sm:w-1/1 w-full pt-1 pb-1"
																style="padding-left:40px">
																<p class="location_detail" style="color: #323177;"
																	v-for="(team, team_index) in Team"
																	:key="team_index">
																	{{ team.name_desg }}
																</p>
															</div>
															<div
																class="vx-col sm:w-2/12 w-full left_side_padding pt-1 pb-1">
																<img src="./../../../public/text.png" width="20"
																	height="20" />
															</div>
															<div class="vx-col sm:w-10/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p>Staff Notes</p>
															</div>
															<div class="vx-col sm:w-2/12 w-full left_side_padding">
															</div>
															<div class="vx-col sm:w-10/12 w-full"
																style="padding:0 1rem 0 0">
																<p class="location_detail" style="color: #323177;">
																	{{
																		booking_byID.staff_note == null ? 'N/A' :
																			booking_byID.staff_note
																	}}
																</p>
															</div>
															<div
																class="vx-col sm:w-2/12 w-full left_side_padding pt-1 pb-1">
																<img src="./../../../public/text.png" width="20"
																	height="20" />
															</div>
															<div class="vx-col sm:w-10/12 w-full pt-1 pb-1"
																style="padding:0 1rem 0 0">
																<p>Customer Comments</p>
															</div>
															<div class="vx-col sm:w-2/12 w-full left_side_padding">
															</div>
															<div class="vx-col sm:w-10/12 w-full"
																style="padding:0 1rem 0 0">
																<p class="location_detail" style="color: #323177;">
																	{{
																		booking_byID.comments == null ? 'N/A' :
																			booking_byID.comments
																	}}
																</p>
															</div>
															<template v-if="booking_byID.status_id == 5">
																<div class="vx-col sm:w-2/12 w-full left_side_padding">
																</div>
																<div class="vx-col sm:w-10/12 w-full"
																	style="padding:0 1rem 0 0">
																	<a href="javascript://">Reason</a>
																</div>
																<div class="vx-col sm:w-2/12 w-full left_side_padding">
																</div>
																<div class="vx-col sm:w-10/12 w-full"
																	style="padding:0 1rem 0 0">
																	<p>{{ dateFormat(booking_byID.booking_date) }}</p>
																</div>
																<div class="vx-col sm:w-2/12 w-full left_side_padding">
																</div>
																<div class="vx-col sm:w-10/12 w-full"
																	style="padding:0 1rem 0 0">
																	<p class="location_detail">{{
																		booking_byID.comments
																	}}
																	</p>
																</div>
															</template>
															<div class="vx-col sm:w-1/1 w-full" style="margin-top:20px">
																<p style="font-weight:700;color: #323177">Add Comment
																</p>
																<vs-textarea cols="2" rows="2" name="add_comment"
																	v-model="add_comment">
																</vs-textarea>
																<button
																	v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
																	class="btn"
																	style="background-color:#F37C22; color: #fff;width: 100%"
																	type="button"
																	@click="Add_Comment(booking_byID.id)">Add
																	Comment</button>
															</div>
														</div>
														<vs-divider></vs-divider>
														<div class="invoice_detail pl-4 pr-3">
															<div class="vx-row">
																<div class="vx-col sm:w-1/1 w-full left_side_padding">
																	<h6>Attachements</h6>
																</div>
																<div class="vx-col sm:w-1/1 w-full left_side_padding">
																	<template v-if="booking_attachments.length > 0">
																		<div v-for="(attachments, feast) in booking_attachments"
																		:key="feast" v-if="attachments.url">
																			<img :src="attachments.url" width="50"
																				height="50" @click="imageView(feast)"
																				style="margin-right: 10px;float:left" />
																		</div>
																	</template>
																	<template v-else>
																		<p>No Attachments</p>
																	</template>
																</div>
																<div class="vx-col sm:w-1/1 w-full left_side_padding"
																	v-if="booking_byID.status_id == 3">
																	<h6>Invoices</h6>
																</div>
																<template v-if="booking_byID.status_id == 3">
																	<div class="vx-col sm:w-1/1 w-full left_side_padding"
																		v-for="(inv, fu) in invoice_attachments"
																		:key="fu">
																		<a :href="inv.url" target="_blank"
																			style="font-weight: 600;">
																			{{ inv.name }}</a>
																	</div>
																</template>
																<div class="vx-col sm:w-1/1 w-full pt-2 pb-2 left_side_padding"
																	v-if="booking_byID.status_id !== 7">
																	<h6>Calculated Amount</h6>
																</div>
																<template v-if="booking_byID.status_id == 7">
																	<button class="btn"
																		v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
																		style="background-color:#F37C22; color: #fff; width:100%;margin-top:20px;"
																		type="button"
																		@click="Billing_panel(booking_byID.id)"
																		data-bs-toggle="modal"
																		data-bs-target="#invoice_detail">Ready to
																		Close</button>
																</template>
																<template v-else>
																	<div
																		class="vx-col sm:w-1/1 w-full pb-2 left_side_padding">
																		<button class="btn btn-primary">Rs.
																			{{ Number(booking_byID.total_bill).toFixed(2) }}</button>
																	</div>
																	<template v-if="booking_byID.status_id == 3">
																		<template v-if="rating_check == 1">
																			<div class="vx-col sm:w-1/1 w-full pt-2 pb-2 left_side_padding"
																				style="text-align:center">
																				<a href="javascript://"
																					data-bs-toggle="modal"
																					data-bs-target="#feedback_form">
																					View Feedback Form
																				</a>
																			</div>
																		</template>
																	</template>
																</template>
															</div>
														</div>
													</div>
												</component>
											</div>
											<div class="tab-pane fade" id="profile" role="tabpanel"
												aria-labelledby="profile-tab">
												<a class="addRequest" @click="createProductRequest(booking_byID.id)">Add + </a>
												<component :is="scrollbarTag" ref="mainSidebarPs"
													class="scroll-area--nofications-dropdown" :settings="settings"
													:key="$vs.rtl">
													<div class="request_details">
														<div class="accordion" id="accordionExample"
															v-for="(product, index) in productwise_vendor_suggestion"
															:key="index">
															<div class="accordion-item">
																<input type="hidden" :value="product.booking_id"
																	id="booking_id">
																<input type="hidden" :value="product.id"
																	:id="'booking_product_id' + index">
																<h2 class="accordion-header" id="headingOne">
																	<button class="accordion-button" type="button"
																		data-bs-toggle="collapse"
																		:data-bs-target="'#collapse' + product.id"
																		aria-expanded="true"
																		aria-controls="collapseOne">
																		<template v-if="product.product_id == null">
																			Request Product
																		</template>
																		<template v-else>
																			{{ product.product.name }}
																		</template>
																	</button>
																</h2>
																<div :id="'collapse' + product.id"
																	class="accordion-collapse collapse show"
																	aria-labelledby="headingOne"
																	data-bs-parent="#accordionExample">
																	<vs-avatar size="18px" @click="deleteProductRequest(product.id,product.booking_id)" color="#f37c22" icon="close" />
																	<div class="accordion-body">
																		<div class="product_image" v-if="booking_attachments[index].url">
																			<img :src="booking_attachments[index].url"
																				@click="imageView(index)" />
																		</div>
																		<div class="mb-3">
																			<label class="form-label">Locate
																				vendors</label>
																			<vs-input autocomplete="off"
																				placeholder="Search Product"
																				:id="'product_id' + index"
																				@keyup="SearchProductData(index)"
																				v-model="product_name[index]"
																				style="width: 100% !important" />
																			<div class="vx-col w-full"
																				:id="'phone' + index">
																				<div id="phone_dropdown"
																					v-for="(item, indexs) in allProducts[index]"
																					:key="indexs">
																					<p
																						@click="getProductId(item.id, item.name, index)">
																						{{ item.name }}</p>
																				</div>
																			</div>
																		</div>
																		<div class="mb-3">
																			<vs-select v-validate="'required'"
																				name="area_id" autocomplete
																				v-model="area_id[index]"
																				placeholder="Select Area" width="100%">
																				<vs-select-item value="" text="All" />
																				<vs-select-item :key="indexsr"
																					:value="item.id" :text="item.name"
																					v-for="(item, indexsr) in allAreas" />
																			</vs-select>
																		</div>
																		<div class="d-grid gap-2 mb-2">
																			<button class="btn"
																				v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
																				style="background-color:#323177; color: #fff"
																				type="button"
																				@click="searchVendor(index)">Search
																				Vendors</button>
																		</div>
																		<div class="mb-2 form-check vendor_checked_label"
																			v-for="(vendor_name, indexh) in webSuggest_product_Vendor[index]"
																			:key="indexh">
																			<input type="checkbox"
																				class="form-check-input"
																				:id="vendor_name.id + '-' + index"
																				:value="vendor_name.id + '-' + index"
																				v-model="vendor_id">
																			<vs-tooltip :text="vendor_name.name">
																				<label class="form-check-label"
																					:for="vendor_name.id + '-' + index">{{
																						vendor_name.name
																					}}</label>
																				<span class="vendor_location">
																					{{
																						vendor_name.distancematrix ==
																							undefined ? '' :
																							vendor_name.distancematrix.distance.replace(/,/g, '.')
																					}}
																				</span>
																			</vs-tooltip>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</component>
												<div class="d-grid gap-2 pl-3 pr-3">
													<button
														v-show="$store.state.AppUserRole.booking_edit || $store.state.AppActiveUser.role_id == 1"
														class="btn" style="background-color:#F37C22; color: #fff"
														type="button" @click="ResponseProduct_vendors()">
														<feather-icon class="pr-2" icon="Share2Icon"
															svgClasses="w-5 h-5" />
														Share Vendors
													</button>
												</div>
											</div>
											<div class="tab-pane fade" id="logs" role="tabpanel"
												aria-labelledby="logs-tab">
												<component :is="scrollbarTag" ref="mainSidebarPs"
													class="scroll-area--nofications-dropdown" :settings="settings"
													:key="$vs.rtl">
													<div class="logs pl-4 pr-2 pt-3">
														<div class="vx-row">
															<div class="vx-col sm:w-1/1 w-full">
																<ul v-for="(logs, logs_index) in allBookingLogs"
																	:key="logs_index">
																	<!-- <li>{{ logs.action_text }}</li> -->
																	<li v-html="logs.action_text"></li>
																	<p style="
																		font-size: x-small;
																		color: gray;
																		margin-top: 4px;
																		margin-bottom: 5px;
																	">{{ dateFormat(logs.created_at) }} {{ timeFormat(logs.created_at) }}</p>
																</ul>
															</div>
														</div>
													</div>
												</component>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Cancel Booking Modal  -->
		<div class="modal fade" id="cancel_booking" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Cancel Booking</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="container-fluid un_assigned">
							<div class="row">
								<h5 class="modal-title my-2">Reason:<span style="font-size: 14px; padding-left: 15px; color: red;">(Required)</span></h5>
								<div class="col-md-12">
									<vs-textarea cols="5" rows="5" name="cancel_booking_comments" v-model="cancel_booking_comments">
          							</vs-textarea>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer pl-10">
						<button type="button" class="btn assign_job mr-auto" @click="booking_cancel()">Cancel Booking</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Un_Assigned Modal  -->
		<div class="modal fade" id="re_Assign" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Reassigned</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="container-fluid un_assigned">
							<div class="row">
								<div class="col-md-1">
									<img src="./../../../public/people.png" width="15" />
								</div>
								<div class="col-md-11">
									<p>
										<span class="name">{{
											booking_byID.user == undefined ? ' ' :
												booking_byID.user.full_name
										}}</span>
										<span class="job_id">Job ID: {{ booking_byID.booking_id }}</span>
										<span class="service" v-for="(service, index) in services_name" :key="index">
											{{ service.name }}
										</span>
									</p>
								</div>
							</div>
							<div class="row">
								<div class="col-md-1"></div>
								<div class="col-md-11">
									<p>
										<span class="job_id">Job Assigned to:</span>
										<!-- <template> -->
										<span class="assigned_name" v-for="(user, index) in bookingtoUser_object"
											:key="index">
											{{ user.full_name }}
										</span>
										<!-- </template> -->
									</p>
								</div>
							</div>
							<div class="row pt-8">
								<div class="col-md-4">
									<p class="service">Reassign this job</p>
								</div>
								<div class="col-md-4">
									<vs-checkbox v-model="show_all" :vs-value="show_all" @change="show_allUsers">Show
										All Categories
									</vs-checkbox>
								</div>
								<div class="col-md-4">
									<vs-checkbox v-model="independent_tech" :vs-value="independent_tech"
										@change="show_allUsers">
										Independent Technicians</vs-checkbox>
								</div>
							</div>
							<div class="row pt-3">
								<div class="col-md-4 pt-3">
									<p class="job_id" style="color:#323177">Select Employee</p>
								</div>
								<div class="col-md-8">
									<multiselect name="booking_to_user" v-model="booking_to_user" :multiple="true"
										label="name_desg" track-by="user_id" :options="bookingToUser" :taggable="true"
										@tag="addTag" tag-position="bottom">
									</multiselect>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer pl-10">
						<button type="button" class="btn assign_job mr-auto" data-bs-toggle="modal"
							data-bs-target="#Confirm_reAssign">Assign Job</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Confirm_Assigned Modal  -->
		<div class="modal fade" id="Confirm_reAssign" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Reassigned</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="container-fluid un_assigned">
							<div class="row">
								<div class="col-md-1">
									<img src="./../../../public/people.png" width="15" />
								</div>
								<div class="col-md-11">
									<p>
										<span class="name">{{
											booking_byID.user == undefined ? ' ' :
												booking_byID.user.full_name
										}}</span>
										<span class="job_id">Job ID: {{ booking_byID.booking_id }}</span>
										<span class="service" v-for="(service, index) in services_name" :key="index">
											{{ service.name }}
										</span>
									</p>
								</div>
							</div>
							<div class="row">
								<div class="col-md-1"></div>
								<div class="col-md-11">
									<p>
										<span class="job_id">Previously Assigned:</span>
										<!-- <template> -->
										<span class="assigned_name" v-for="(user, index) in bookingtoUser_object"
											:key="index">
											{{ user.full_name }}
										</span>
										<!-- </template> -->
									</p>
								</div>
							</div>
							<div class="row pt-10">
								<div class="col-md-12 text-center">
									<p class="job_id">Are you sure you want to assign this job to</p>
									<p v-for="(name, index) in booking_to_user" :key="index">
										<span class="service">{{ name.name_desg }}</span>
									</p>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer pt-8 justify-content-center">
						<button type="button" class="btn confirm_job" style="background: #F37C22;color:#fff"
							@click="ConfirmJob_Assign(booking_byID.id)">Yes</button>
						<button type="button" class="btn confirm_job" data-bs-dismiss="modal"
							aria-label="Close">NO</button>
					</div>
					<div class="row">
						<div class="col-md-12 pb-10 text-center">
							<a data-bs-toggle="modal" data-bs-target="#re_Assign" class="job_id"
								style="text-decoration: underline;cursor: pointer">Go Back</a>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Assigned Booking Modal  -->
		<div class="modal fade" id="unassigned_booking_notifi" data-bs-backdrop="static" data-bs-keyboard="false"
			tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Assign Job</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="container-fluid un_assigned">
							<div class="row">
								<div class="col-md-1">
									<img src="./../../../public/people.png" width="15" />
								</div>
								<div class="col-md-11">
									<p>
										<span class="name">{{
											booking_byID.user == undefined ? ' ' :
												booking_byID.user.full_name
										}}</span>
										<span class="job_id">Job ID: {{ booking_byID.booking_id }}</span>
										<span class="service" v-for="(service, index) in services_name" :key="index">
											{{ service.name }}
										</span>
									</p>
								</div>
							</div>
							<div class="row pt-8">
								<div class="col-md-4">
									<p class="service">Assign this job</p>
								</div>
								<div class="col-md-4">
									<vs-checkbox v-model="show_all" :vs-value="show_all" @change="show_allUsers">Show
										All Categories
									</vs-checkbox>
								</div>
								<div class="col-md-4">
									<vs-checkbox v-model="independent_tech" :vs-value="independent_tech"
										@change="show_allUsers">
										Independent Technicians</vs-checkbox>
								</div>
							</div>
							<div class="row pt-3">
								<div class="col-md-4 pt-3">
									<p class="job_id" style="color:#323177">Select Employee</p>
								</div>
								<div class="col-md-8">
									<multiselect v-validate="'required'" name="booking_to_user"
										v-model="booking_to_user" :multiple="true" label="name_desg" track-by="user_id"
										:options="bookingToUser" :taggable="true" @tag="addTag" tag-position="bottom">
									</multiselect>
								</div>
							</div>
							<div class="row pt-2">
								<div class="col-md-12">
									<p class="job_id" style="color:#323177">Add Notes</p>
								</div>
								<div class="col-md-12">
									<textarea class="form-control" name="add_staff_note" v-model="add_staff_note"
										rows="3"></textarea>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer pl-10">
						<button type="button" class="btn assign_job mr-auto" data-bs-toggle="modal"
							data-bs-target="#Confirm_reAssign">Assign Job</button>
					</div>
				</div>
			</div>
		</div>

		<!-- new Invoice Detail -->
		<div class="modal fade" id="invoice_detail" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-xl">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Billing Panel</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown"
						:settings="settings" :key="$vs.rtl">
						<div class="modal-body">
							<div class="container-fluid">
								<div class="row">
									<div class="col">
										<p>
											<span class="vendors_name">Client Name:</span><span class="vendors">
												{{
													billing_panel.user == undefined ? ' ' : billing_panel.user.full_name
												}}
											</span>
											<span class="vendors_name">Phone Number:</span><span class="vendors">{{
												billing_panel.phone
											}}</span>
											<span class="vendors_name">Job Type:</span><span class="vendors">{{
												billing_panel.type
											}}</span>
											<span class="vendors_name">Source:</span>
											<span class="vendors">
												{{ billing_panel.source }}
											</span>
										</p>
										<p>
											<span class="vendors_name">Team:</span>
											<span class="vendors" v-for="(team, team_index) in billing_panelTeam"
												:key="team_index">
												{{ team.name_desg }}
											</span>
											<span class="vendors_name">Booking ID:</span><span class="vendors">{{
												billing_panel.booking_id
											}}</span>
											<span class="vendors_name">Job Chain:</span>
											<span class="vendors">
												{{ related_bookings }}
											</span>
											<template v-if="billing_panel.type == 'Warranty'">
												<span class="vendors_name">Parent Booking ID:</span>
												<span class="vendors">{{ billing_panel.parent_id }}</span>
											</template>
										</p>
										<p>
											<span class="vendors_name">Area:</span><span class="vendors">{{
												billing_panel.location
											}}</span>
											<span class="vendors_name">Zone Group:</span>
											<template v-if="billing_panel.area">
												<template v-for="(zone, zone_index) in allZone">
													<span class="vendors" :key="zone_index"
														v-if="zone.id == billing_panel.area.zone_id">
														{{ zone.zone_name }} ( {{  billing_panel.area.name  }})
													</span>
												</template>
											</template>
										</p>
									</div>
								</div>
								<ul class="nav nav-tabs" id="myTab" role="tablist">
									<li class="nav-item" role="presentation">
										<button class="nav-link active" id="service-tab" data-bs-toggle="tab"
											data-bs-target="#service" type="button" role="tab" aria-controls="service"
											aria-selected="true">Services</button>
									</li>
									<li class="nav-item" role="presentation"
										v-if="billing_panel.booking_products && billing_panel.booking_products.length">
										<button class="nav-link" id="products-tab" data-bs-toggle="tab"
											data-bs-target="#products" type="button" role="tab" aria-controls="products"
											aria-selected="false">Products</button>
									</li>
									<li class="nav-item" role="presentation">
										<button class="nav-link" id="invoices-tab" data-bs-toggle="tab"
											data-bs-target="#invoices" type="button" role="tab" aria-controls="invoices"
											aria-selected="false">Invoices</button>
									</li>
								</ul>
								<div class="tab-content services" id="myTabContent">
									<div class="tab-pane fade show active" id="service" role="tabpanel"
										aria-labelledby="service-tab">
										<table class="table table-bordered">
											<thead>
												<tr class="table-active">
													<th class="text-center" style="padding-bottom:15px;" v-if="billing_panel.source == 'TP'">
														<vx-tooltip delay=".4s" text="Charge to Technician">
															TP
														</vx-tooltip>			
													</th>
													<th class="items">Item Description</th>
													<th class="text-center" style="padding-bottom:15px;">Appliances /
														QTY</th>
													<th class="text-center" style="padding-bottom:15px;">UOM</th>
													<th class="text-center" style="padding-bottom:15px;">Unit R</th>
													<th class="text-center" style="padding-bottom:15px;">Total</th>
												</tr>
											</thead>
											<tbody>
												<tr v-for="(item, item_index) in service_items" :key="item_index">
													<td class="text-center" v-if="billing_panel.source == 'TP'">
														<vs-checkbox v-model="item.service_tp_id"
															:value="item.service_tp_id" :id="item.service_tp_id"
															class="checkboxes_select" @change="services_Change()">
														</vs-checkbox>
													</td>
													<td class="items">{{ item.name == undefined || item.name == null || item.name == "" ? '' : item.name }}</td>
													<td class="text-center" v-if="item.survey_based == 0">
														<input name="appliances" autocomplete="off"
															v-model="item.appliances"
															@keyup="services_Change()" style="width: 60px !important"/>&nbsp;
														<span class="vendors_name">Appl</span>
													</td>
													<td class="text-center" v-if="item.survey_based == 1">
														<input name="survey_based_appliances"
															v-model="item.survey_based_appliances"
															style="margin-right: 5px; width: 60px !important"
															@keyup="services_Change()" />&nbsp;
														<span class="vendors_name">QTY</span>
													</td>
													<td class="text-center" style="padding-top: 15px !important;">
														<span class="vendors_name">{{ item.uom_id.unit }}</span>
													</td>
													<td class="text-center" v-if="item.survey_based == 1">
														<input name="unit_R" v-model="item.unit_R"
															style="width: 50px !important" @keyup="services_Change()" />
														/<span class="vendors_name">PKR</span>
													</td>
													<td class="text-center" v-else>
														<input name="unit_R" v-model="item.unit_R"
															style="width: 70px !important" @keyup="services_Change()"
															disabled />
														/<span class="vendors_name">PKR</span>
													</td>
													<td class="item_total_value" style="width: 130px !important">
														<input name="total_amount" v-model="item.total_amount"
															style="border:none; color: #323177;width: 100% !important; text-align: center;"
															readonly />
													</td>
												</tr>
											</tbody>
										</table>
									</div>
									<div class="tab-pane fade" id="products" role="tabpanel"
										aria-labelledby="products-tab"
										v-if="billing_panel.booking_products && billing_panel.booking_products.length">
										<table class="table table-bordered">
											<thead>
												<tr class="table-active">
													<th class="text-center" style="padding-bottom:15px;" v-if="billing_panel.source == 'TP'">
														<vx-tooltip delay=".4s" text="Charge to Technician">
															TP
														</vx-tooltip>
													</th>
													<th class="items">Item Description</th>
													<th class="text-center" style="padding-bottom:15px;">
														<vx-tooltip delay=".4s" text="Charge to Customer">
															CC
														</vx-tooltip>
													</th>
													<th class="text-center" style="padding-bottom:15px;">Vendors</th>
													<th class="text-center" style="padding-bottom:15px;">QTY</th>
													<th class="text-center" style="padding-bottom:15px;">Unit R</th>
													<th class="text-center" style="padding-bottom:15px;">Total</th>
												</tr>
											</thead>
											<tbody>
												<tr v-for="(pro, pro_index) in product_items" :key="pro_index" v-if="pro.product_id">
													<td class="text-center" style="width: 20px" v-if="billing_panel.source == 'TP'">
														<vs-checkbox v-model="pro.product_tp_id" :value="pro.product_tp_id" :id="pro.product_tp_id" @change="products_Change()">
														</vs-checkbox>
													</td>
													<td class="items">
														{{ pro.product.name == undefined || pro.product.name == null || pro.product.name == "" ? '' : pro.product.name }}
													</td>
													<td class="text-center" style="width: 20px">
														<vs-checkbox v-model="pro.product_id"
															:value="pro.product_id" :id="pro.product_id" @change="products_Change()">
														</vs-checkbox>
													</td>
													<td class="text-center vendors_select">
														<vs-select name="name" v-model="pro.vendor_id"
															@change="VendorSelect(pro.product_id, pro.booking_id, pro.vendor_id, pro.id)"
															placeholder="Select Vendor">
															<vs-select-item :key="index" :value="vendor.id"
																:text="vendor.name"
																v-for="(vendor, index) in allVendors" />
														</vs-select>
													</td>
													<td class="text-center" style="width: 70px !important">
														<input name="qty" autocomplete="off" v-model="pro.qty"
															@keyup="products_Change()" style="margin-right: 5px; width: 100% !important" />
													</td>
													<td class="text-center" style="width: 70px !important">
														<input name="unit_R" autocomplete="off"
															v-model="pro.product_unit_R" @keyup="products_Change()"
															style="width: 100% !important" />
													</td>
													<td class="item_total_value" style="width: 130px !important">
														<input name="total_amount" v-model="pro.Totalamount"
															style="border:none; color: #323177;width: 100% !important; text-align: center;"
															readonly />
													</td>
												</tr>
												<tr v-else>
													<p class="items">Not Selected Product and Vendor in <b>Product Request</b></p>
												</tr>
											</tbody>
										</table>
									</div>
									<div class="tab-pane fade" id="invoices" role="tabpanel"
										aria-labelledby="invoices-tab">
										<table class="table table-bordered">
											<thead>
												<tr class="table-active">
													<th class="items">
														All Invoices Uploaded from {{
															billing_panel.user == undefined ?
																'' : billing_panel.user.full_name
														}}
													</th>
												</tr>
											</thead>
											<tbody>
												<tr>
													<td>
														<div class="uploaded_invoices"
															v-for="(attachments, feast) in booking_attachments"
															:key="feast" v-if="attachments.url">
															<img :src="attachments.url" @click="imageView(feast)" />
														</div>
														<div v-if="booking_attachments.length === 0">
															<p class="items">No invoice Attachments Found</p>
														</div>
													</td>
												</tr>
											</tbody>
										</table>
									</div>
									<div class="row">
										<div class="col-6">
											<template v-if="billing_panel.type == 'Warranty'">
												<div class="mt-5 ml-10">
													<vs-checkbox v-model="genuine_waranty" @change="g_waranty()">This is
														Genuine Warranty
													</vs-checkbox>
												</div>
											</template>
										</div>
										<div class="col-6 Total_bill">
											<div class="row">
												<div class="col-7">Sub-Total</div>
												<div class="col-5 color" v-if="billing_panel.booking_products && billing_panel.booking_products.length"
													:set="SubTotal =
(bothCheckedValues == 0 ? (parseFloat(total_quantity_sum) + parseFloat(product_totalAmount)) - parseFloat(product_checked == '' ? 0 : product_checked)-(parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount) + parseFloat(productTp_amount == 0 ? 0 : productTp_amount)) : (parseFloat(total_quantity_sum) + parseFloat(product_totalAmount)) - parseFloat(productTp_amount == 0 ? 0 : productTp_amount)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount))">
													<span class="currency">PKR</span>
													{{ (bothCheckedValues == 0 ? (parseFloat(total_quantity_sum) + parseFloat(product_totalAmount)) - parseFloat(product_checked == '' ? 0 : product_checked)-(parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount) + parseFloat(productTp_amount == 0 ? 0 : productTp_amount)) : (parseFloat(total_quantity_sum) + parseFloat(product_totalAmount)) - parseFloat(productTp_amount == 0 ? 0 : productTp_amount)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)).toFixed(2)
													}}
												</div>
												<div class="col-5 color" v-else
													:set="SubTotal =
(bothCheckedValues == 0 ? parseFloat(total_quantity_sum) - (parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) : (parseFloat(total_quantity_sum)) -parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount))">
													<span class="currency">PKR</span>
													{{ (bothCheckedValues == 0 ? parseFloat(total_quantity_sum) - (parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) : (parseFloat(total_quantity_sum)) -parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)).toFixed(2)
													}}
												</div>
												<div class="col-7">Visit Charges</div>
												<div class="col-5 color"><span class="currency">PKR</span>{{
													Number(area_visit_charges).toFixed(2)
												}}
												</div>
												<vs-divider></vs-divider>
												<div class="col-7" style="color:#323177">Total</div>
												<div class="col-5 color"><span class="currency">PKR</span>{{
													(parseFloat(SubTotal) + Number(area_visit_charges)).toFixed(2)
												}}
												</div>
												<vs-divider></vs-divider>
												<div class="col-4" style="font-size: 16px;">
													PST @ {{ pst_tax }}%
												</div>
												<div class="col-4">
													<vs-checkbox v-model="pst_value" id="pstValue" @change="pstVal()"
														style="margin-left: 15px">
													</vs-checkbox>
												</div>
												<template v-if="percent_pstVal == 0">
													<div class="col-4" style="text-align:right">
														<span class="currency">PKR</span>
														0.00
													</div>
												</template>
												<template v-else>
													<div class="col-4" style="text-align:right">
														<span class="currency"
															:set="pstValue_with_percent = ((parseFloat(total_quantity_sum)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) * parseFloat(percent_pstVal)) / 100">PKR</span>
													{{(((parseFloat(total_quantity_sum)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) *parseFloat(percent_pstVal))/100).toFixed(2)
													}}
													</div>
												</template>
												<template
													v-if="billing_panel.booking_products && billing_panel.booking_products.length">
													<div class="col-4" style="font-size: 16px;">
														GST @ {{ gst_tax }}%
													</div>
													<div class="col-4">
														<vs-checkbox v-model="gst_value" id="gstValue"
															@change="gstVal()" style="margin-left: 15px">
														</vs-checkbox>
													</div>
													<template v-if="percent_gstVal == 0">
														<div class="col-4" style="text-align:right">
															<span class="currency">PKR</span>
															0.00
														</div>
													</template>
													<template v-else>
														<div class="col-4" style="text-align:right">
															<span class="currency"
																:set="gstValue_with_percent =

(bothCheckedValues == 0 ? ((parseFloat(product_totalAmount == '' ? 0 : product_totalAmount) - parseFloat(product_checked == '' ? parseFloat(productTp_amount == 0 ? 0 : productTp_amount) : product_checked)) * parseFloat(percent_gstVal)) / 100 : ((parseFloat(product_totalAmount == '' ? 0 : product_totalAmount) - parseFloat(productTp_amount == 0 ? 0 : productTp_amount)) * parseFloat(percent_gstVal)) / 100 )">

																PKR
															</span>
															{{ (
(bothCheckedValues == 0 ? ((parseFloat(product_totalAmount == '' ? 0 : product_totalAmount) - parseFloat(product_checked == '' ? parseFloat(productTp_amount == 0 ? 0 : productTp_amount) : product_checked)) * parseFloat(percent_gstVal)) / 100 : ((parseFloat(product_totalAmount == '' ? 0 : product_totalAmount) - parseFloat(productTp_amount == 0 ? 0 : productTp_amount)) * parseFloat(percent_gstVal)) / 100 )).toFixed(2)
															}}
														</div>
													</template>
												</template>
												<template v-if="!billing_panel.discount_id">
													<div class="col-7">Discount (0%)</div>
													<div class="col-5 color"><span class="currency">PKR</span>0.00
													</div>
												</template>
												<template v-else>
													<div class="row p-0" v-for="(discount, disc_index) in allBookingDiscount" :key="disc_index">
														<div class="col-7"
															v-if="discount.id == billing_panel.discount_id">
															<template v-if="discount.is_percentage == 1 ">
																Discount ({{ discount.value }} %)
															</template>
															<template v-else>
																Discount ({{ discount.value }} RS)
															</template>
														</div>
														<template v-if="discount.id == billing_panel.discount_id">
															<div class="col-5 color" v-if="discount.is_percentage == 1" :set="discountedVal =
																((parseFloat(total_quantity_sum)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) * parseFloat(discount.value)) / 100">
																<span class="currency">PKR</span>
																{{ (((parseFloat(total_quantity_sum)-parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)) * parseFloat(discount.value)) / 100).toFixed(2)
																}}
															</div>
															<div class="col-5 color" v-else :set="discountedVal =
																(parseFloat(discount.value))">
																<span class="currency">PKR</span>
																{{ (parseFloat(discount.value)).toFixed(2) }}
															</div>
														</template>
													</div>
												</template>
												<template v-if="billing_panel.source == 'TP'">
													<template v-for="tech_partner in allTechPartner">
														<div class="col-7" v-if="tech_partner.id == billing_panel.tech_partner_id"><span class="currency" 
															:set="tech_partner_id = billing_panel.tech_partner_id"
															>Charged to </span>{{ tech_partner.name }}</div>
													</template>
													<div class="col-5 color"><span class="currency"
														:set="ChargedFromTech_partner =parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount) + parseFloat(productTp_amount == 0 ? 0 : productTp_amount)"
														>PKR</span>
													{{
														(parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount) + parseFloat(productTp_amount == 0 ? 0 : productTp_amount)).toFixed(2)
													}}
													</div>
												</template>
												<vs-divider></vs-divider>
												<div class="col-7" style="color:#f37c22">Grand Total</div>
												<div class="col-5 color" style="color:#f37c22">
													<template v-if="genuine_waranty == false">
														<span class="currency" :set="GrandTotal =
															((parseFloat(SubTotal) - parseFloat(!billing_panel.discount_id ? 0.00 : discountedVal))
																+
																(parseFloat(percent_pstVal == 0 ? 0 : pstValue_with_percent) +
																	parseFloat(billing_panel.booking_products && billing_panel.booking_products.length ? percent_gstVal == 0 ? 0 : gstValue_with_percent : 0) +
																	parseFloat(area_visit_charges)
																)).toFixed(2)
														">
															PKR
														</span>
														{{ (
	((parseFloat(SubTotal) - parseFloat(!billing_panel.discount_id ?
		0.00 : discountedVal))
		+
		(parseFloat(percent_pstVal == 0 ? 0 : pstValue_with_percent) +
			parseFloat(billing_panel.booking_products &&
				billing_panel.booking_products.length ?
				percent_gstVal == 0 ? 0 : gstValue_with_percent : 0) +
			parseFloat(area_visit_charges)
		))
).toFixed(2)
														}}
													</template>
													<template v-else>
														<span class="currency" :set="GrandTotal = 0">PKR</span>
														0.00
													</template>
												</div>
												<vs-divider></vs-divider>
											</div>
										</div>
									</div>
									<div class="modal-footer pt-8">
										<button type="button" id="generate_Bill" class="btn assign_job ml-auto"
											@click="generate_Bill()" style="padding: 5px 25px;">Generate Bill</button>
									</div>
								</div>
							</div>
						</div>
					</component>
				</div>
			</div>
		</div>

		<!-- Service Invoice Detail Modal  -->
		<div class="modal fade" id="service_detail" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Service Details</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>

					<body
						style="background-color: #f6f6f6; font-family: sans-serif; -webkit-font-smoothing: antialiased; font-size: 14px; line-height: 1.4; margin: 0; padding: 0; -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%;"
						class="service_pdf">
						<table role="presentation" border="0" cellpadding="0" cellspacing="0" class="body"
							style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: #f6f6f6; width: 100%;"
							width="100%" bgcolor="#f6f6f6">
							<tr>
								<td class="container"
									style="font-family: sans-serif; font-size: 14px; vertical-align: top; display: block; max-width: 850px; padding: 10px; width: 850px; margin: 0 auto;">
									<div class="content"
										style="box-sizing: border-box; display: block; margin: 0 auto; max-width: 850px; padding: 10px;">
										<!-- START CENTERED WHITE CONTAINER -->
										<table role="presentation" class="main"
											style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background: #ffffff; border-radius: 3px; width: 100%;"
											width="100%">
											<!-- START MAIN CONTENT AREA -->
											<tr>
												<td class="wrapper"
													style="font-family: sans-serif; font-size: 14px; vertical-align: top; box-sizing: border-box; padding: 20px;"
													valign="top">
													<table role="presentation" border="0" cellpadding="0"
														cellspacing="0"
														style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: 100%;"
														width="100%">
														<tr>
															<td style="font-family: sans-serif; font-size: 14px; vertical-align: top;"
																valign="top">
																<table>
																	<tbody>
																		<tr>
																			<td style="padding: 20px">
																				<img :src="image_url + 'invoice_image/ARAR-Innovations.png'"
																					width="130" height="50" />
																			</td>
																			<td
																				style="padding: 40px 40px 20px 40px;width: 300px;text-align:center">
																				<p
																					style="font-size: 24px;font-weight:600">
																					</p>
																			</td>
																			<td style="padding: 20px">
																				<img :src="image_url + 'invoice_image/logo.png'"
																					width="130" height="50" />
																			</td>
																		</tr>
																	</tbody>
																</table>
																<table>
																	<tbody>
																		<tr>
																			<td style="padding: 10px 0 10px 15px;">
																				<table>
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Bill From
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;width: 100px">
																							Company Name:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							ARAR Innovations Pvt Limited
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Address:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							140 A Shadman Lahore
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Phone No:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							+92 236448 3695-5
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							NTN:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							7326597-3695
																						</td>
																					</tr>
																				</table>
																			</td>
																			<td
																				style="padding: 10px 0 10px 15px;width: 315px">
																				<table>
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Bill To
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;width:100px">
																							Customer Name:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{
																								billing_panel.user ==
																									undefined ? ' ' :
																									billing_panel.user.full_name
																							}}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Address:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{ billing_panel.location }}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Phone No:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{ billing_panel.phone }}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							NTN:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																						</td>
																					</tr>
																				</table>
																			</td>
																			<td style="padding: 10px 0 10px 15px;">
																				<table style="margin-top: -20px;">
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Invoice
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Invoice #:
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177">
																							inv_id
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Invoice Date:
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177">
																							{{ newTodayDate }}
																						</td>
																					</tr>
																				</table>
																			</td>
																		</tr>
																	</tbody>
																</table>
																<table style="margin-top: 20px;width: 100%">
																	<thead style="background: #000;color: #fff;">
																		<tr>
																			<th style="padding: 10px 20px;">ID</th>
																			<th style="padding: 10px 20px;width: 75%;">
																				Item Description</th>
																			<th style="padding: 10px 30px;">Appliances
																			</th>
																			<th style="padding: 10px 30px;">UOM</th>
																			<th style="padding: 10px 30px;">Unit</th>
																			<th style="padding: 10px 30px;">Total</th>
																		</tr>
																	</thead>
																	<tbody :set="increment = 1">
																		<tr v-for="(item, item_index) in service_items"
																			:key="item_index">
																			<td style="padding-left: 20px">
																				{{ increment++ }}
																			</td>
																			<td style="padding: 10px 20px;width: 75%;">
																				{{ item.name }}
																			</td>
																			<td style="text-align: right;"
																				v-if="item.survey_based == 0">
																				{{ item.appliances }}
																			</td>
																			<td v-if="item.survey_based == 1"
																				style="text-align: right;">
																				{{ item.survey_based_appliances }}
																			</td>
																			<td style="text-align: right;">
																				{{ item.uom_id.unit }}
																			</td>
																			<td style="text-align: right;">
																				{{ item.unit_R }}
																			</td>
																			<td style="text-align: right;color:#323177; font-weight:600"
																				v-if="item.service_tp_id == false">
																				0
																			</td>
																			<td style="text-align: right;color:#323177; font-weight:600"
																				v-else>
																				{{ item.total_amount }}
																			</td>
																		</tr>
																	</tbody>
																</table>
																<table
																	style="margin: 30px 15px 20px 20px;border-top: 1px solid #000;">
																	<tbody>
																		<tr>
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Sub-Total</td>
																			<td>
																				<span
																				:set="total_service_quantity = parseFloat(total_quantity_sum) - parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)" style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{
																					(parseFloat(total_quantity_sum) - parseFloat(serviceTp_amount == 0 ? 0 : serviceTp_amount)).toFixed(2)
																				}}
																			</td>
																		</tr>
																		<tr>
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Visit Charges</td>
																			<td>
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{
																					parseFloat(area_visit_charges).toFixed(2)
																				}}
																			</td>
																		</tr>
																		<tr>
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Total
																			</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{ (parseFloat(total_service_quantity) + parseFloat(area_visit_charges)).toFixed(2)
																				}}
																			</td>
																		</tr>
																		<tr v-if="percent_pstVal == 0">
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				PST</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				0.00
																			</td>
																		</tr>
																		<tr v-else>
																			<td style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;"
																				:set="pst_percent = (parseFloat(total_service_quantity) * parseFloat(percent_pstVal)) / 100">
																				PST</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{ ((parseFloat(total_service_quantity) *
	parseFloat(percent_pstVal))
	/ 100).toFixed(2)
																				}}
																			</td>
																		</tr>

																		<tr v-if="!billing_panel.discount_id">
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Discount</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				0.00
																			</td>
																		</tr>
																		<tr v-else
																			v-for="(discount, d_index) in allBookingDiscount"
																			:key="d_index">
																			<td style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;"
																				v-if="discount.id == billing_panel.discount_id">
																				Discount
																			</td>
																			<span v-if="discount.id == billing_panel.discount_id">
																			<td style="color: #323177;"
																				v-if="discount.is_percentage == 1"
																				:set="discountedVal_service = ((parseFloat(total_service_quantity)) * parseFloat(discount.value)) / 100">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				({{ (((parseFloat(total_service_quantity))
	* parseFloat(discount.value)) /
	100).toFixed(2)
																				}})
																			</td>
																			<td style="color: #323177;" v-else
																				:set="discountedVal_service = (parseFloat(discount.value))">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				({{ (parseFloat(discount.value)).toFixed(2)
																				}})
																			</td>
																			</span>
																		</tr>
																		<tr>
																			<td
																				style="color: #323177; font-weight: bold;padding-top: 25px;width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Total:
																			</td>
																			<td
																				style="color: #323177; font-weight: bold;">
																				<span
																					style="font-size: 10px; color: gray"
																					:set="service_total_amount =
																						((parseFloat(total_service_quantity) +
																							parseFloat(percent_pstVal == 0 ? 0 : pst_percent) +
																							parseFloat(area_visit_charges)) -
																							parseFloat(!billing_panel.discount_id ? 0.00 : discountedVal_service)).toFixed(2)
																					">
																					PKR
																				</span>
																				{{ ((parseFloat(total_service_quantity)
	+
	parseFloat(percent_pstVal == 0 ? 0 :
		pst_percent) +
	parseFloat(area_visit_charges)) -
	parseFloat(!billing_panel.discount_id ?
		0.00 : discountedVal_service)
).toFixed(2)
																				}}
																			</td>
																		</tr>
																	</tbody>
																</table>
															</td>
														</tr>
													</table>
												</td>
											</tr>
										</table>
									</div>
								</td>
							</tr>
						</table>
					</body>
				</div>
			</div>
		</div>

		<!-- Product Invoice Detail Modal  -->
		<div class="modal fade" id="Product_detail" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Service Details</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>

					<body
						style="background-color: #f6f6f6; font-family: sans-serif; -webkit-font-smoothing: antialiased; font-size: 14px; line-height: 1.4; margin: 0; padding: 0; -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%;"
						class="product_pdf">
						<table role="presentation" border="0" cellpadding="0" cellspacing="0" class="body"
							style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: #f6f6f6; width: 100%;"
							width="100%" bgcolor="#f6f6f6">
							<tr>
								<td class="container"
									style="font-family: sans-serif; font-size: 14px; vertical-align: top; display: block; max-width: 850px; padding: 10px; width: 850px; margin: 0 auto;">
									<div class="content"
										style="box-sizing: border-box; display: block; margin: 0 auto; max-width: 850px; padding: 10px;">
										<!-- START CENTERED WHITE CONTAINER -->
										<table role="presentation" class="main"
											style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background: #ffffff; border-radius: 3px; width: 100%;"
											width="100%">
											<!-- START MAIN CONTENT AREA -->
											<tr>
												<td class="wrapper"
													style="font-family: sans-serif; font-size: 14px; vertical-align: top; box-sizing: border-box; padding: 20px;"
													valign="top">
													<table role="presentation" border="0" cellpadding="0"
														cellspacing="0"
														style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: 100%;"
														width="100%">
														<tr>
															<td style="font-family: sans-serif; font-size: 14px; vertical-align: top;"
																valign="top">
																<table>
																	<tbody>
																		<tr>
																			<td style="padding: 20px">
																				<img :src="image_url + 'invoice_image/ARAR-Innovations.png'"
																					width="130" height="50" />
																			</td>
																			<td
																				style="padding: 40px 40px 20px 40px;width: 300px;text-align:center">
																				<p
																					style="font-size: 24px;font-weight:600">
																					</p>
																			</td>
																			<td style="padding: 20px">
																				<img :src="image_url + 'invoice_image/logo.png'"
																					width="130" height="50" />
																			</td>
																		</tr>
																	</tbody>
																</table>
																<table>
																	<tbody>
																		<tr>
																			<td style="padding: 10px 0 10px 15px;">
																				<table>
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Bill From
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;width: 100px">
																							Company Name:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							ARAR Innovations Pvt Limited
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Address:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							140 A Shadman Lahore
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Phone No:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							+92 236448 3695-5
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							NTN:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							7326597-3695
																						</td>
																					</tr>
																				</table>
																			</td>
																			<td
																				style="padding: 10px 0 10px 15px;width: 315px">
																				<table>
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Bill To
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;width:100px">
																							Customer Name:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{
																								billing_panel.user ==
																									undefined ? ' ' :
																									billing_panel.user.full_name
																							}}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Address:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{ billing_panel.location }}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Phone No:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																							{{ billing_panel.phone }}
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							NTN:
																						</td>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177;padding-left: 3px;">
																						</td>
																					</tr>
																				</table>
																			</td>
																			<td style="padding: 10px 0 10px 15px;">
																				<table style="margin-top: -20px;">
																					<tr>
																						<td
																							style="font-size: 14px;font-weight: 600;">
																							Invoice
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Invoice #:
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177">
																							inv_id
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 12px;color: #8B94A9;padding: 5px 0px;">
																							Invoice Date:
																						</td>
																					</tr>
																					<tr>
																						<td
																							style="font-size: 13px;font-weight: 700;color: #323177">
																							{{ newTodayDate }}
																						</td>
																					</tr>
																				</table>
																			</td>
																		</tr>
																	</tbody>
																</table>
																<table style="margin-top: 20px;width: 100%">
																	<thead style="background: #000;color: #fff;">
																		<tr>
																			<th style="padding: 10px 20px;">ID</th>
																			<th style="padding: 10px 20px;">Item
																				Description</th>
																			<th style="padding: 10px 30px;">Vendors</th>
																			<th style="padding: 10px 30px;">QTY</th>
																			<th style="padding: 10px 30px;">Unit R</th>
																			<th style="padding: 10px 30px;">Total</th>
																		</tr>
																	</thead>
																	<tbody :set="increment = 1">
																		<tr v-for="(pro, pro_index) in product_items"
																			:key="pro_index">
																			<template v-if="pro.vendor">
																				<template
																					v-if="pro.vendor.in_house == 1">
																					<td style="padding-left: 20px">
																						{{ increment++ }}
																					</td>
																					<td style="padding: 10px 20px;">
																						{{
																							pro.product == undefined ?
																								'' : pro.product.name
																						}}
																					</td>
																					<td style="text-align: center;">
																						<div v-for="(ven, v_index) in allVendors"
																							:key="v_index">
																							<p
																								v-if="ven.id == pro.vendor_id">
																								{{ ven.name }}
																							</p>
																						</div>
																					</td>
																					<td style="text-align: right;">
																						{{ pro.qty }}
																					</td>
																					<td style="text-align: right;">
																						{{ pro.product_unit_R }}
																					</td>
																					<td style="text-align: right;color:#323177; font-weight:600"
																						v-if="pro.product_id == false || pro.product_tp_id == false">
																						0
																					</td>
																					<td style="text-align: right;color:#323177; font-weight:600"
																						v-else>
																						{{ pro.Totalamount }}
																					</td>
																				</template>
																			</template>
																		</tr>
																	</tbody>
																</table>
																<table
																	style="margin: 20px 15px 20px 20px;border-top: 1px solid #000;">
																	<tbody>
																		<tr>
																			<td style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;"
																				:set="product_subTotal = (parseFloat(invoice_product_amount) - parseFloat(product_checked)) > 0 || parseFloat(productTp_amount) > 0 ? parseFloat(invoice_product_amount) - parseFloat(product_checked) - parseFloat(productTp_amount) : 0">
																				Sub-Total</td>
																			<td>
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{ ((parseFloat(invoice_product_amount)
	-
	parseFloat(product_checked)) > 0 || parseFloat(productTp_amount) > 0 ?
	parseFloat(invoice_product_amount) -
	parseFloat(product_checked) - parseFloat(productTp_amount) :
	0).toFixed(2)
																				}}
																			</td>
																		</tr>
																		<tr v-if="percent_gstVal == 0">
																			<td
																				style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				GST</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				0.00
																			</td>
																		</tr>
																		<tr v-else>
																			<td style="width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;"
																				:set="gst_percent = (parseFloat(product_subTotal) * parseFloat(percent_gstVal)) / 100">
																				GST</td>
																			<td style="color: #323177;">
																				<span
																					style="font-size: 10px; color: gray">
																					PKR
																				</span>
																				{{ ((parseFloat(product_subTotal)
	* parseFloat(percent_gstVal))
	/ 100).toFixed(2)
																				}}
																			</td>
																		</tr>
																		<tr>
																			<td
																				style="color: #323177; font-weight: bold;padding-top: 25px;width: 620px;max-width: 620px;text-align: right;padding: 10px 60px 10px 0px;">
																				Total:
																			</td>
																			<td
																				style="color: #323177; font-weight: bold;">
																				<span
																					style="font-size: 10px; color: gray"
																					:set="product_total_amount = ((parseFloat(product_subTotal) +
																					parseFloat(percent_gstVal == 0 ? 0 : gst_percent))).toFixed(2)">
																					PKR
																				</span>
																				{{ ((parseFloat(product_subTotal) +
	parseFloat(percent_gstVal == 0 ? 0 :
		gst_percent))
).toFixed(2)
																				}}
																			</td>
																		</tr>
																	</tbody>
																</table>
															</td>
														</tr>
													</table>
												</td>
											</tr>
										</table>
									</div>
								</td>
							</tr>
						</table>
					</body>
				</div>
			</div>
		</div>

		<!-- Search Booking Modal-->
		<div class="modal fade" id="Search_Booking" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-xl">
				<div class="modal-content">
					<div class="modal-header">
						<h5 class="modal-title w-40" id="staticBackdropLabel">
							Search Booking
						</h5>
						<vx-input-group>
							<vs-input autocomplete="off" placeholder="Search" name="search_booking"
								v-model="search_booking" @keyup.enter.native="Search_Booking()" />
							<template slot="append">
								<div class="append-text btn-addon">
									<vs-button @click="Search_Booking()">
										<feather-icon class="pr-2" icon="SearchIcon" svgClasses="w-7 h-7" />
									</vs-button>
								</div>
							</template>
						</vx-input-group>
						<div class="pl-5" v-if="Array.isArray(related_bookings) && related_bookings.length">
							<span class="vendors_name" style="font-size: 18px">Job Chain:</span>
							<span class="vendor" v-for="(relat, r_index) in related_bookings" :key="r_index">
								<a style="padding: 0 10px;cursor:pointer;text-decoration: underline"
									@click="Search_Booking(relat.booking_id)">
									{{ relat.booking_id }}
								</a>
							</span>
						</div>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown"
						:settings="settings" :key="$vs.rtl">
						<div class="modal-body">
							<div class="container-fluid">
								<div class="row">
									<div class="col-7 pr-0">
										<div class="searched_job_detail">
											<h4 style="background: #323177">Job Detail</h4>
											<div class="row">
												<div class="col main_info" style="border-right: 2px solid #dee2e6;">
													{{ allSearchBooking_result.booking_id }}
												</div>
												<div class="col main_info" style="border-right: 2px solid #dee2e6;">
													<vs-chip color="primary">
														{{ allSearchBooking_result.type }}
													</vs-chip>
												</div>
												<div class="col main_info" style="border-right: 2px solid #dee2e6;">
													<template v-if="allSearchBooking_result.status_id == 1">
														<span class="colors" style="background:#B3CDE1"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
													<template v-if="allSearchBooking_result.status_id == 2">
														<span class="colors" style="background:#F5C9E5"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
													<template v-if="allSearchBooking_result.status_id == 4">
														<span class="colors" style="background:#CDCBCC"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
													<template v-if="allSearchBooking_result.status_id == 6">
														<span class="colors" style="background:#EEE3CD"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
													<template v-if="allSearchBooking_result.status_id == 7">
														<span class="colors" style="background:#D6D3FF"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
													<template v-if="allSearchBooking_result.status_id == 3">
														<span class="colors" style="background:#A8CF9B"></span>
														<template v-for="status in booking_statuses">
															{{
																allSearchBooking_result.status_id == status.id ?
																	status.label : ''
															}}
														</template>
													</template>
												</div>
												<template v-if="allSearchBooking_result.status_id == 3">
													<div class="col main_info" style="border-right: 2px solid #dee2e6;"
														v-for="(inv, fu) in invoice_attachments" :key="fu">
														<a :href="inv.url" target="_blank" style="font-weight: 600;">
															{{ inv.name }}
														</a>
													</div>
												</template>
											</div>
											<ul class="nav nav-tabs pt-4" id="myTab" role="tablist">
												<li class="nav-item" role="presentation">
													<button class="nav-link active" id="detail-tab" data-bs-toggle="tab"
														data-bs-target="#detail" type="button" role="tab"
														aria-controls="detail" aria-selected="true">Details</button>
												</li>
												<li class="nav-item" role="presentation">
													<button class="nav-link" id="attachment-tab" data-bs-toggle="tab"
														data-bs-target="#attachment" type="button" role="tab"
														aria-controls="attachment"
														aria-selected="false">Attachments</button>
												</li>
											</ul>
											<div class="tab-content details" id="myTabContent">
												<div class="tab-pane fade show active" id="detail" role="tabpanel"
													aria-labelledby="detail-tab">
													<div class="row pt-4">
														<div class="col-4 questions">
															<h6>Customer Name</h6>
														</div>
														<div class="col-8 answers">
															<p style="color: #F37C22;">
																{{
																	allSearchBooking_result.user == undefined ? ' ' :
																		allSearchBooking_result.user.full_name
																}}
															</p>
														</div>
														<div class="col-4 questions">
															<h6>Phone Number</h6>
														</div>
														<div class="col-8 answers">
															<p>{{ allSearchBooking_result.phone }}</p>
														</div>
														<div class="col-4 pb-2 questions">
															<h6>Requested Services</h6>
														</div>
														<div class="col-8 pb-2 answers">
															<ul v-for="(b_services, b_index) in booking_search_services_name"
																:key="b_index">
																<li>{{ b_services.name }}</li>
															</ul>
														</div>
														<div class="col-4 pb-2 questions">
															<h6>Team</h6>
														</div>
														<div class="col-8 pb-2 answers">
															<span v-for="(b_team, team_index) in bookingSearch_Team"
																:key="team_index">
																{{ b_team.name_desg }}
															</span>
														</div>
														<div class="col-4 questions">
															<h6>Location</h6>
														</div>
														<div class="col-8 answers">
															<p>{{ allSearchBooking_result.location }}</p>
														</div>
														<div class="col-4 pb-2 questions">
															<h6>Zone</h6>
														</div>
														<div class="col-8 pb-2 answers">
															<template v-for="(zone, z_index) in allZone">
																<span :key="z_index"
																	v-if="zone.id == (allSearchBooking_result.area == undefined ? ' ' : allSearchBooking_result.area.zone_id)">
																	{{ zone.zone_name }} ( {{
																		allSearchBooking_result.area
																			== undefined ? ' ' :
																			allSearchBooking_result.area.name
																	}} )
																</span>
															</template>
														</div>
														<div class="col-4 questions">
															<h6>No. of Appliances</h6>
														</div>
														<div class="col-8 answers">
															<p v-if="survey_based_services">Mutiple UOMs</p>
															<p v-else>{{ allSearchBooking_result.appliance_quantity }}</p>
														</div>
														<div class="col-4 questions">
															<h6>Address</h6>
														</div>
														<div class="col-8 answers">
															<p>{{ allSearchBooking_result.location }}</p>
														</div>
														<div class="col-4 questions">
															<h6>Date & Time</h6>
														</div>
														<div class="col-8 answers">
															<p>
																{{ dateFormat(allSearchBooking_result.booking_date) }}
																{{ timeFormat(allSearchBooking_result.booking_time) }}
															</p>
														</div>
													</div>
												</div>
												<div class="tab-pane fade" id="attachment" role="tabpanel"
													aria-labelledby="attachment-tab">
													<div class="row pt-4">
														<div class="col-12">
															<div class="search_booking_attachments">
																<h6>Invoice Attached</h6>
																<div class="row">
																	<div class="col-2"
																		v-for="(attachments, att_index) in booking_attachments"
																		:key="att_index">
																		<img :src="attachments.url" width="100%"
																			height="80px" @click="imageView(att_index)"
																			style="border:2px solid #F37C22" />
																	</div>
																	<div class="col"
																		v-if="booking_attachments.length == 0">
																		<p>No Attachments</p>
																	</div>
																</div>
															</div>
															<br />
															<div class="search_booking_attachments">
																<h6>Appliances Attached</h6>
																<div class="row">
																	<div class="col-2"
																		v-for="(appl_attachments, appl__index) in appl_booking_attachments"
																		:key="appl__index">
																		<img :src="appl_attachments.url" width="100%"
																			height="80px"
																			@click="imageView(appl__index)"
																			style="border:2px solid #F37C22" />
																	</div>
																	<div class="col"
																		v-if="appl_booking_attachments.length == 0">
																		<p>No Attachments</p>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
									<div class="col-5 pl-0">
										<div class="searched_logs">
											<h4 style="background: #F37C22">Logs</h4>
											<div class="all_logs">
												<ul v-for="(logs, logs_index) in allBookingLogs" :key="logs_index">
													<!-- <li>{{ logs.action_text }}</li> -->
													<li v-html="logs.action_text"></li>
													<br />
													<p style="
														font-size: x-small;
														color: gray;
														margin-top: 4px;
														margin-bottom: 5px;
													">{{ dateFormat(logs.created_at) }} {{ timeFormat(logs.created_at) }}</p>
												</ul>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</component>
				</div>
			</div>
		</div>

		<!-- Feedback Modal  -->
		<div class="modal fade" id="feedback_form" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
			aria-labelledby="staticBackdropLabel" aria-hidden="true">
			<div class="modal-dialog modal-dialog-centered modal-lg">
				<div class="modal-content">
					<div class="modal-header text-center">
						<h5 class="modal-title w-100" id="staticBackdropLabel">Feedback Form</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="container-fluid">
							<div class="row">
								<div class="col">
									<p>
										<span class="vendors_name">Customer Name:</span>
										<span class="vendors">
											{{ booking_byID.user == undefined ? ' ' : booking_byID.user.full_name }}
										</span>
										<span class="vendors_name">Customer Contact:</span>
										<span class="vendors">
											{{ booking_byID.user == undefined ? ' ' : booking_byID.user.phone }}
										</span>
										<span class="vendors_name">Job ID:</span>
										<span class="vendors">
											{{ booking_byID.booking_id }}
										</span>
									</p>
									<p>
										<span class="vendors_name">Service Name:</span>
										<span class="vendors" v-for="(service, index) in services_name" :key="index">
											{{ service.name }}
										</span>
									</p>
								</div>
							</div>
							<div class="row justify-content-center pt-3">
								<div class="col-6">
									<p class="vendors" style="font-size: 20px;">
										Customer Feedback
									</p>
								</div>
							</div>
							<div class="row justify-content-center">
								<div class="col-4">
									<template v-for="(u_rating, u_index) in users_rating">
										<template v-if="u_rating.rating == true">
											<img src="./../../../public/checked_star.png" class="mr-2" width="30"
												height="30" :key="u_index" />
										</template>
										<template v-else>
											<img src="./../../../public/unchecked_star.png" class="mr-2" width="30"
												height="30" :key="u_index" />
										</template>
									</template>
								</div>
							</div>
							<div class="row pt-5">
								<div class="col-8">
									<p class="vendors">
										Which Sector needs improvement:
									</p>
								</div>
							</div>
							<div class="row">
								<template v-for="(experience, e_index) in splited_experience">
									<div class="col-6 pt-2" v-if="experience.check == true" :key="e_index">
										<input type="checkbox" class="form-check-input" checked disabled style="margin-left:20px;
											background-color: #323177 !important;
											border-color: #323177 !important;
											box-shadow: none;">
										<label style="margin-left: 10px;color: #000">
											{{ experience.name }}
										</label>
									</div>
									<div class="col-6 pt-2" :key="e_index" v-else>
										<input type="checkbox" class="form-check-input" disabled
											style="margin-left:20px;">
										<label style="margin-left: 10px; color: gray;">
											{{ experience.name }}
										</label>
									</div>
								</template>
							</div>
							<div class="row mt-4">
								<div class="col-12">
									<p class="vendors">Additional Remarks:</p>
								</div>
								<div class="col-12 ml-5">
									<p>
										{{ user_feedback.feedback }}
									</p>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer">
						<button type="button" class="btn confirm_job" data-bs-dismiss="modal" aria-label="Close"
							style="background: #F37C22;color:#fff;width: 10vw;">
							Close
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import Vue from 'vue'
import axios from './../../axios.js'
import Pusher from 'pusher-js'
import store from './../../store/store.js'
import VuePerfectScrollbar from 'vue-perfect-scrollbar'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import moment from 'moment'
import config from './../../../config.js'
import $ from 'jquery'
import './../../assets/css/booking1.css'
import './../../assets/css/booking2.css'
import Multiselect from 'vue-multiselect'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import imageViewer from "vue-image-viewer";
Vue.use(imageViewer);

$(function () {
	$(document).ready(function () {
		$(":not(.phone_dropdown)").click(function () {
			$(".phone_dropdown").hide();
		});
		$("#generate_Bill").click(function () {
			setTimeout(function () {
				$('.btn-close').click();
			}, 2000);
		});
	});
});

export default {
	name: 'demo',
	components: {
		VuePerfectScrollbar,
		Multiselect,
		flatPickr
	},
	data() {
		return {
			search_booking: '',
			booking_statuses: config.booking_statuses,
			image_url: this.configs.$IMG_BASE_URL,
			column_width: 8.333,
			add_comment: "",
			settings: {
				maxScrollbarLength: 60,
				suppressScrollX: true,
				wheelSpeed: .60,
			},
			settingsMain: {
				maxScrollbarLength: 60,
				suppressScrollY: true,
				wheelSpeed: .60,
			},
			form: {
				zone_group_id: "",
				category_id: "",
			},
			services: {
				service_id: "",
				appliances: "",
				unit_R: "",
				uom_id: "",
				uom: "",
				total_amount: "",
			},
			product_checked: 0,
			product: {
				product_id: [],
				Totalamount: "",
				product_unit_R: "",
				qty: "",
				vendor_id: "",
			},
			total_quantity_sum: 0,
			serviceTp_amount: 0,
			productTp_amount: 0,
			bothCheckedValues: 0,
			product_totalAmount: 0,
			invoice_product_amount: 0,
			sub_total: 0,
			value: [],
			product_name: [],
			product_id: [],
			areaid: "",
			area_id: [],
			vendor_id: [],
			vendor_ids: [],
			show_all: false,
			independent_tech: false,
			pst_value: false,
			gst_value: false,
			genuine_waranty: false,
			percent_pstVal: 0,
			percent_gstVal: 0,
			user: "",
			name: "",
			unit: "",
			uom: "",
			req_status: "",
			add_staff_note: "",
			count: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
			newTodayDate: moment(new Date()).format('MM-DD-YYYY'),
			vendors: {
				booking_products_id: "",
				product_id: "",
				vendor_id: "",
				booking_id: "",
			},
			json_arr: [],
			allAreas: [],
			allQueries: [],
			allProducts: [],
			allZoneGroup: {},
			allCategories: {},
			allBookingLogs: {},
			allZone: {},
			allVendors: {},
			allTechniciansData: [],
			booking_attachments: [],
			attachments: [],
			appl_booking_attachments: [],
			appl_attachments: [],
			invoice_attachments: [],
			in_attachments: [],
			booking_byID: [],
			billing_panel: {},
			billing_panelTeam: {},
			bookingSearch_Team: {},
			Team: {},
			services_name: {},
			booking_search_services_name: {},
			bookingtoUser_object: {},
			allStatusWiseData: {},
			allBookingDiscount: {},
			bookingToUser: [],
			booking_to_user: [],
			productwise_vendor_suggestion: [],
			webSuggest_product_Vendor: [],
			allUnAssigned_Jobs: [],
			service_items: [],
			product_items: [],
			related_bookings: [],
			area_visit_charges: "",
			all_cate_bookingToUser: [],
			allSearchBooking_result: [],
			discountedVal_service: '',
			discountedVal: '',
			imageViewAttach: [],
			user_feedback: {},
			splited_experience: [],
			original_array: ['Behavior of team', 'Response Time', 'Quality of service', 'Technician Hygiene'],
			users_rating: [],
			rating_check: '',
			pst_tax: '',
			gst_tax: '',
			allTechPartner: {},
			unassigned_booking_search: "",
			survey_based_services: false,
			configdatePicker: {
				dateFormat: 'd M Y',
			},
			change_dash_date: moment(new Date()).format('DD MMMM YYYY'),
			cancel_booking_comments: "",
			cancel_booking_ID: "",
			isBookingDetailVisible: false,
		}
	},
	computed: {
		scrollbarTag() { return this.$store.getters.scrollbarTag },
		activeUserInfo() {
			return this.$store.state.AppActiveUser
		},
	},
	created() {
		this.$imageViewer.images(this.attachments);
	},
	mounted() {
		this.subscribedEvents();
		this.getAllZoneGroupData();
		this.getAllCategoriesData();
		this.getCurrentDate_BookingData();
		this.getStatus_wise_data();
		this.UnAssigned_Jobs();
		this.getCustomQueries();
		// this.getAllAreas();
		// this.getAllVendorData();
		// this.getAllZoneData();
		// this.getAllBookingDiscountData();
		// this.getAllBookingTAXData();
		// this.getAllTechPartner();
	},
	methods: {
		async openConfirm(booking_id) {
			try {
				this.$vs.loading();
				axios.get('/api/verify_cancel_booking_request?booking_id='+booking_id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.UnAssigned_Jobs();
				})
			} catch (error) {
				console.error('API request failed:', error);
			}
		},
		subscribedEvents() {
			//2f9a7e1dde5d9822b34b
			let pusher = new Pusher('876202118a32ab9fd476', { broadcaster: 'pusher', cluster: 'ap2', encrypted: true })
			var channel = pusher.subscribe('user.' + store.state.AppActiveUser.id)

			channel.bind('user.' + this.$store.state.AppActiveUser.id, data => {
				if (data.booking) {
					let booking = data.booking;
					// console.log(booking);
					if (booking.status_id == 1) {
						let changeText = document.getElementById("date").innerText;
						let SearchDate = moment(changeText).format('YYYY-MM-DD')
						setTimeout(() => {
							this.searchDate(SearchDate)
							this.UnAssigned_Jobs()
						}, 6000);
					} else {
						if (booking.id) {
							// console.log('booking-id', booking.id)
							this.PusherBookingData(booking.id)
						}
						if (data.type == 'resolved' || data.type == 'product_request') {
							var audioFile = new Audio(require('./../../../public/urgent.mp3'));
						} else {
							var audioFile = new Audio(require('./../../../public/status_tone.wav'));
						}
						audioFile.play();
					}
				}
				this.$store.dispatch('getAllNotifications');
			})
		},
		refresh(id) {
			let changeText = document.getElementById("date").innerText;
			let SearchDate = moment(changeText).format('YYYY-MM-DD')
			this.searchDate(SearchDate)
			this.getBookingLogsBy_BookingID(id)
		},
		booking_refresh(id){
			let changeText = document.getElementById("date").innerText;
			let SearchDate = moment(changeText).format('YYYY-MM-DD')
			this.searchDate(SearchDate)
			this.GetBookingId(id)
			this.getBookingLogsBy_BookingID(id)
		},
		imageView(index) {
			this.$imageViewer.index(index);
			this.$imageViewer.show();
		},
		addTag(newTag) {
			const tag = {
				name_desg: newTag,
				user_id: newTag.substring(0, 2) + Math.floor((Math.random() * 10000000))
			}
			this.bookingToUser.push(tag)
		},
		timeFormat(value) {
			return moment(String(value)).format('hh:mm a')
		},
		dateFormat(value) {
			return moment(String(value)).format('DD MMMM YYYY')
		},
		logout() {
			this.$store.dispatch('auth/logout')
		},
		profile_picture(url) {
			return "http://157.245.109.159/backend/storage/users/" + url;
		},
		dateChange(action) {
			this.$vs.loading()
			let SearchDate = moment(this.change_dash_date).format("YYYY-MM-DD")
			this.searchDate(SearchDate)
		},
		searchDate(SearchDate) {
			axios.get('/api/get_all_bookings_techwise?date=' + SearchDate, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.getStatus_wise_data(SearchDate)
					this.allTechniciansData = result.data.data

				}, () => {
					this.$vs.loading.close()
					this.$vs.notify({
						time: 3000,
						title: 'Error',
						text: 'Not Found Anything',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		getStatus_wise_data(date) {
			if (date) {
				axios.get('/api/get_status_wise_count?date=' + date, {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						this.allStatusWiseData = result.data.data
					})
			} else {
				axios.get('/api/get_status_wise_count', {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						this.allStatusWiseData = result.data.data
					})
			}
		},
		StatusWiseBooking(id){
			this.$vs.loading()
			let SearchDate = moment(this.change_dash_date).format("YYYY-MM-DD")
			axios.get('/api/get_all_bookings_techwise?status_id=' + id+ '&date=' + SearchDate, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.allTechniciansData = result.data.data

				}, (error) => {
					this.$vs.loading.close()
					this.$vs.notify({
						time: 3000,
						title: 'Error',
						text: 'Not Found Anything',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		areaById(id) {
			axios.get('/api/get_area_by_id?id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					return result.data.data[0].name
				})
		},
		getCurrentDate_BookingData() {
			this.$vs.loading()
			axios.get('/api/get_all_bookings_techwise', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.allTechniciansData = result.data.data

				}, () => {
					this.$vs.loading.close()
				})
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
		getAllTechPartner(){
			axios.get('/api/get_all_tech_partner?status=1' ,{
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization' : "Bearer "+store.state.authToken
				}
			})
			.then((result) => {
				this.allTechPartner = result.data.data
			})
		},
		getAllVendorData() {
			axios.get('/api/get_all_vendor?status=1', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.allVendors = result.data.data
				}, () => {
					this.$vs.loading.close()
				})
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
						if (result.data.data[index].name == 'GST') {
							this.gst_tax = result.data.data[index].value
						}
					}
				})
		},
		getAllZoneGroupData() {
			axios.get('/api/get_all_zone_group?status=1', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => { this.allZoneGroup = result.data.data })
		},
		getAllCategoriesData() {
			axios.get('/api/get_all_categories?is_active=1&is_deleted=0', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.allCategories = result.data.data
				})
		},
		getZoneGroupId(id) {
			this.$vs.loading()
			this.form.zone_group_id = id
			axios.get('/api/get_all_bookings_techwise?zone_group_id=' + this.form.zone_group_id + '&category_id=' + this.form.category_id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.allTechniciansData = result.data.data
				}, (err) => {
					this.$vs.loading.close()
					if(err == 'Please try again'){
						this.allTechniciansData = []
					}
					this.$vs.notify({
						time: 3000,
						title: 'Error',
						text: 'Technician Not Found',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		getCategoryId(id) {
			this.$vs.loading()
			this.form.category_id = id
			axios.get('/api/get_all_bookings_techwise?zone_group_id=' + this.form.zone_group_id + '&category_id=' + this.form.category_id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.allTechniciansData = result.data.data
				}, (err) => {
					this.$vs.loading.close()
					if(err == 'Please try again'){
						this.allTechniciansData = []
					}
					this.$vs.notify({
						time: 3000,
						title: 'Error',
						text: 'Technician Not Found',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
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
				})
		},
		getAllAreas() {
			axios.get('/api/get_all_areas?is_deleted=0', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => { this.allAreas = result.data.data })
		},
		getCustomQueries() {
			this.$vs.loading()
			axios.get('/api/get_all_queries', {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => { 
					this.$vs.loading.close();
					this.allQueries = result.data.data
				})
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
				}, () => {
					this.$vs.loading.close()
				})
		},
		getfreeTechniciane_wiseData() {
			// this.$vs.loading()
			axios.get('/api/get_free_tech_areawise?area_id=' + this.booking_byID.area_id + '&category_id=' + this.booking_byID.category_id + '&booking_time=' + this.booking_byID.booking_time + '&booking_hours=' + this.booking_byID.booking_hours, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					let Data = result.data.data
					let user_object = Object.entries(this.booking_byID.bookingtouser).map(([key, value]) => value.user)

					user_object.forEach(function (item) {
						let desination_name;
						if (item.profile.designation) {
							desination_name = item.profile.designation.name
						} else {
							desination_name = ''
						}
						item.name_desg = item.full_name + " (" + desination_name + ")";
						item.user_id = item.id;
					});

					Data.forEach(function (item) {
						item.name_desg = item.full_name + " (" + item.designation + ")";
					});

					this.bookingToUser = Data
					this.booking_to_user = user_object
					// this.$vs.loading.close()
				})
		},
		Add_Comment(id) {
			this.$vs.loading()
			if (id) {
				let formData = new FormData();

				formData.append("id", this.booking_byID.id);
				formData.append("category_id", this.booking_byID.category_id);
				formData.append("sub_category_id", this.booking_byID.sub_category_id);
				formData.append("user_id", this.booking_byID.user_id);
				formData.append("location", this.booking_byID.location);
				formData.append("lat", this.booking_byID.lat);
				formData.append("lng", this.booking_byID.lng);
				formData.append("country", this.booking_byID.country);
				formData.append("phone", this.booking_byID.phone);
				formData.append("staff_note", this.add_comment);
				formData.append("booking_date", this.booking_byID.booking_date);
				formData.append("booking_time", this.booking_byID.booking_time);
				formData.append("status_id", this.booking_byID.status_id);
				formData.append("booking_entry_date", this.booking_byID.booking_entry_date);
				formData.append("area_id", this.booking_byID.area_id);
				formData.append("booking_hours", this.booking_byID.booking_hours);
				formData.append("appliance_quantity", this.booking_byID.appliance_quantity);
				formData.append("type", this.booking_byID.type);
				formData.append("source", this.booking_byID.source);
				formData.append("tech_partner_id", this.booking_byID.tech_partner_id);
				formData.append("brand_id", this.booking_byID.brand_id);
				formData.append("source", this.booking_byID.source);
				formData.append("is_cancelled", this.booking_byID.is_cancelled == null ? 0 : this.booking_byID.is_cancelled);
				formData.append("total_bill", this.booking_byID.total_bill);

				axios.post('/api/update_booking', formData, {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then(() => {
						this.clearCommentForm()
						this.$vs.loading.close()
						this.$vs.notify({
							time: 4000,
							title: 'Success',
							text: 'Your Comment Added',
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})

					}, () => {
						this.$vs.loading.close()
					})
			}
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
		createProductRequest(id){
			if(id){
				this.$vs.loading()
				let formData = new FormData();
				
				formData.append("booking_id", id);
				axios.post('/api/create_product_request', formData, {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
				.then((response) => {
					this.Vendor_Suggestions(id)
					this.$vs.loading.close()
				})
			}
		},
		Vendor_Suggestions(id) {
			axios.get('/api/productwise_vendor_suggestions?booking_id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.productwise_vendor_suggestion = result.data.data
					this.booking_attachments = [];
					this.attachments = [];
					this.area_id = [];
					this.vendor_id = [];
					this.product_id = [];
					this.webSuggest_product_Vendor = [];
					this.vendor_ids = [];

					if (this.productwise_vendor_suggestion.length > 0) {
						for (let y = 0; y < this.productwise_vendor_suggestion.length; y++) {

							let attachment = {
								name: this.productwise_vendor_suggestion[y].product_pic,
								url: this.productwise_vendor_suggestion[y].product_pic ? this.image_url + this.productwise_vendor_suggestion[y].product_pic : "",
							};
							this.attachments.push(attachment);
							this.booking_attachments.push(attachment);
							this.$imageViewer.images(this.attachments);

							this.area_id[y] = this.areaid;
							this.vendor_id[y] = this.productwise_vendor_suggestion[y].vendor_id;
							this.product_name[y] = this.productwise_vendor_suggestion[y].product ? this.productwise_vendor_suggestion[y].product.name : '';
							this.product_id[y] = this.productwise_vendor_suggestion[y].product_id ? this.productwise_vendor_suggestion[y].product_id : '';
							let suggestions = this.productwise_vendor_suggestion[y].vendor_suggestions;
							let vendors = [];
							for (var key in suggestions) {
								vendors[key] = suggestions[key].vendor;
							}
							this.webSuggest_product_Vendor.splice(y, 0, vendors);
						}
					}
				})
		},
		PusherBookingData(id){
			axios.get('/api/get_booking_by_id?id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					if(result.data.data.status_id == 3){

						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector = q.querySelector(".con-vs-tooltip  .booking_content")

						selector.querySelector(".image1").style.display = "none"
						selector.querySelector(".image2").style.display = "none"
						selector.querySelector(".image3").style.display = "none"

						if(!selector.classList.contains("completed")){
							selector.classList.add("completed")
						}
						if(selector.classList.contains("processing")){
							selector.classList.remove("processing")
						}
						if(selector.classList.contains("carried_forward")){
							selector.classList.remove("carried_forward")
						}
						if(selector.classList.contains("cancelled")){
							selector.classList.remove("cancelled")
						}
						if(selector.classList.contains("resolved")){
							selector.classList.remove("resolved")
						}
						if(selector.classList.contains("pending")){
							selector.classList.remove("pending")
						}
						if(selector.classList.contains("warranty")){
							selector.classList.remove("warranty")
						}
					}
					else if(result.data.data.status_id == 1 || result.data.data.status_id == 5){
						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector =q.querySelector(".con-vs-tooltip  .booking_content")

						selector.querySelector(".image1").style.display = "none"
						selector.querySelector(".image2").style.display = "block"
						selector.querySelector(".image3").style.display = "none"

						if(result.data.data.type == 'Booking'){

							if(!selector.classList.contains("pending")){
							selector.classList.add("pending")
							}
							if(selector.classList.contains("processing")){
								selector.classList.remove("processing")
							}
							if(selector.classList.contains("carried_forward")){
								selector.classList.remove("carried_forward")
							}
							if(selector.classList.contains("cancelled")){
								selector.classList.remove("cancelled")
							}
							if(selector.classList.contains("resolved")){
								selector.classList.remove("resolved")
							}
							if(selector.classList.contains("completed")){
								selector.classList.remove("completed")
							}
							if(selector.classList.contains("warranty")){
								selector.classList.remove("warranty")
							}

						}
						if(result.data.data.type == 'Warranty'){

							if(!selector.classList.contains("warranty")){
							selector.classList.add("warranty")
							}
							if(selector.classList.contains("processing")){
								selector.classList.remove("processing")
							}
							if(selector.classList.contains("carried_forward")){
								selector.classList.remove("carried_forward")
							}
							if(selector.classList.contains("cancelled")){
								selector.classList.remove("cancelled")
							}
							if(selector.classList.contains("resolved")){
								selector.classList.remove("resolved")
							}
							if(selector.classList.contains("completed")){
								selector.classList.remove("completed")
							}
							if(selector.classList.contains("pending")){
								selector.classList.remove("pending")
							}




						}
					}
					else if(result.data.data.status_id == 2){

						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector = q.querySelector(".con-vs-tooltip  .booking_content")

						selector.querySelector(".image1").style.display = "none"
						if(result.data.data.req_status == "view-request.gif"){
							selector.querySelector(".image2").src = result.data.data.req_status
						}
						else if(result.data.data.req_status == "request-sent.png"){
							selector.querySelector(".image2").src = result.data.data.req_status
						}
						else{
							selector.querySelector(".image2").src = result.data.data.req_status
						}
						selector.querySelector(".image2").style.display = "block"
						selector.querySelector(".image3").style.display = "block"

						if(!selector.classList.contains("processing")){
							selector.classList.add("processing")
						}
						if(!selector.classList.contains("processing")){
							selector.classList.add("processing")
						}
						if(selector.classList.contains("completed")){
							selector.classList.remove("completed")
						}
						if(selector.classList.contains("carried_forward")){
							selector.classList.remove("carried_forward")
						}
						if(selector.classList.contains("cancelled")){
							selector.classList.remove("cancelled")
						}
						if(selector.classList.contains("resolved")){
							selector.classList.remove("resolved")
						}
						if(selector.classList.contains("pending")){
							selector.classList.remove("pending")
						}
						if(selector.classList.contains("warranty")){
							selector.classList.remove("warranty")
						}
					}
					else if(result.data.data.status_id == 6){

						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector =q.querySelector(".con-vs-tooltip  .booking_content")

						selector.querySelector(".image1").style.display = "none"
						selector.querySelector(".image2").style.display = "block"
						selector.querySelector(".image3").style.display = "none"

						if(!selector.classList.contains("carried_forward")){
							selector.classList.add("carried_forward")
						}
						if(selector.classList.contains("completed")){
							selector.classList.remove("completed")
						}
						if(selector.classList.contains("processing")){
							selector.classList.remove("processing")
						}
						if(selector.classList.contains("cancelled")){
							selector.classList.remove("cancelled")
						}
						if(selector.classList.contains("resolved")){
							selector.classList.remove("resolved")
						}
						if(selector.classList.contains("pending")){
							selector.classList.remove("pending")
						}
						if(selector.classList.contains("warranty")){
							selector.classList.remove("warranty")
						}
					}
					else if(result.data.data.status_id == 4){

						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector =q.querySelector(".con-vs-tooltip  .booking_content")

						selector.querySelector(".image1").style.display = "none"
						selector.querySelector(".image2").style.display = "none"
						selector.querySelector(".image3").style.display = "none"

						if(!selector.classList.contains("cancelled")){
							selector.classList.add("cancelled")
						}
						if(selector.classList.contains("completed")){
							selector.classList.remove("completed")
						}
						if(selector.classList.contains("processing")){
							selector.classList.remove("processing")
						}
						if(selector.classList.contains("carried_forward")){
							selector.classList.remove("carried_forward")
						}
						if(selector.classList.contains("resolved")){
							selector.classList.remove("resolved")
						}
						if(selector.classList.contains("pending")){
							selector.classList.remove("pending")
						}
						if(selector.classList.contains("warranty")){
							selector.classList.remove("warranty")
						}
					}
					else if(result.data.data.status_id == 7){

						var q = document.querySelector(".bookingID-"+result.data.data.id)
						var selector =q.querySelector(".con-vs-tooltip .booking_content")

						selector.querySelector(".image1").style.display = "block"
						selector.querySelector(".image2").style.display = "none"
						selector.querySelector(".image3").style.display = "none"
						
						if(!selector.classList.contains("resolved")){
							selector.classList.add("resolved")
						}
						if(selector.classList.contains("completed")){
							selector.classList.remove("completed")
						}
						if(selector.classList.contains("processing")){
							selector.classList.remove("processing")
						}
						if(selector.classList.contains("carried_forward")){
							selector.classList.remove("carried_forward")
						}
						if(selector.classList.contains("cancelled")){
							selector.classList.remove("cancelled")
						}
						if(selector.classList.contains("pending")){
							selector.classList.remove("pending")
						}
						if(selector.classList.contains("warranty")){
							selector.classList.remove("warranty")
						}
					}

					this.$vs.notify({
						time: 2500,
						title: 'Success',
						text: result.data.message,
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'success'
					})
				}, () => {
					this.$vs.loading.close()
				})
		},
		GetBookingId(id) {
			this.independent_tech = false
			this.show_all = false

			this.$vs.loading()
			//   For Job Detail
			axios.get('/api/get_booking_by_id?id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close();
					// document.getElementsByClassName('booking_detail')[0].style.display = "block"
					this.isBookingDetailVisible = true;

					this.areaid = result.data.data.area_id
					this.booking_byID = result.data.data

					let user_object = Object.entries(this.booking_byID.bookingtouser).map(([key, value]) => value.user)

					user_object.forEach(function (item) {
						let desination_name;
						if (item.profile.designation) {
							desination_name = item.profile.designation.name
						} else {
							desination_name = ''
						}
						item.name_desg = item.full_name + " (" + desination_name + ")";
						item.user_id = item.id;
					});
					this.Team = user_object

					let image_attachment = result.data.data.attachments
					this.booking_attachments = [];
					this.attachments = [];

					for (let i = 0; i < image_attachment.length; i++) {
						let pp = image_attachment[i].action;
						if (pp.indexOf('Invoice') >= 0) {
							let attachment = {
								name: image_attachment[i].action,
								url: this.image_url + image_attachment[i].name,
							};
							this.attachments.push(attachment);
							this.booking_attachments.push(attachment);
							this.$imageViewer.images(this.attachments);
						}
					}
					this.services_name = Object.entries(result.data.data.bookingservices).map(([key, value]) => value.service)
					this.bookingtoUser_object = Object.entries(result.data.data.bookingtouser).map(([key, value]) => value.user)
					this.getInvoices(result.data.data.id)
					this.Vendor_Suggestions(id)
					this.getBookingLogsBy_BookingID(id)
					this.getfreeTechniciane_wiseData()
					this.getAllAreas();
					this.getAllVendorData();
					this.getAllTechPartner();

					this.$vs.notify({
						time: 2500,
						title: 'Success',
						text: result.data.message,
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'success'
					})
				}, () => {
					this.$vs.loading.close()
				})
		},
		feedback_form(id) {
			this.users_rating = []
			this.splited_experience = []
			axios.get('/api/get_booking_rating_by_booking_id?booking_id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.rating_check = result.data.success
					this.user_feedback = result.data.data

					let rating_arr = []
					for (let i = 0; i < 5; i++) {
						if (i >= result.data.data.rating) {
							rating_arr.push({ rating: false })
						}
						else {
							rating_arr.push({ rating: true })
						}
					}
					this.users_rating = rating_arr

					let split_working_experience = result.data.data.working_experience
					let splited_experience = split_working_experience.split(',')
					let experience_arr = [];
					for (let i = 0; i < this.original_array.length; i++) {
						if (splited_experience.includes(this.original_array[i])) {
							experience_arr.push({ name: this.original_array[i], check: true });
						} else {
							experience_arr.push({ name: this.original_array[i], check: false });
						}
					}
					this.splited_experience = experience_arr
				})
		},
		booking_cancel() {
			if(!this.cancel_booking_comments){
				return false;
			}
			this.$vs.loading()
			let formData = new FormData();
			formData.append("booking_id", this.booking_byID.booking_id);
			formData.append("comments", this.cancel_booking_comments);
			axios.post('/api/cancel_booking', formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.$router.go()
				})
		},
		SearchProductData(ind) {
			var dd = this.product_name[ind];
			if (dd.length > 1) {
				axios.get('/api/get_all_product?status=1&search=' + dd, {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						let datre = result.data.data
						this.allProducts.splice(ind, 1, datre);
						document.getElementById('phone' + ind).style.display = "block"
					})
			}
		},
		getProductId(id, name, ind) {
			this.product_name.splice(ind, 1, name);
			this.product_id.splice(ind, 1, id);
			let i = ind;
			document.getElementById('phone' + i).style.display = "none"
		},
		searchVendor(ind) {
			this.$vs.loading()
			let formData = new FormData();
			let all = []
			formData.append("product_id", this.product_id[ind]);
			formData.append("area_id", this.area_id[ind]);
			formData.append("booking_id", this.booking_byID.id);
			axios.post('/api/web_suggest_product_vendors', formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					let newvendor = result.data.data
					let previous = this.productwise_vendor_suggestion[ind].vendor_suggestions;
					let previousVendors = [];
					for (var key in previous) {
						previousVendors[key] = previous[key].vendor;
					}
					let ids = previousVendors.map(c => c.id);
					all = previousVendors.concat(newvendor.filter(({ id }) => !ids.includes(id)))
					this.webSuggest_product_Vendor.splice(ind, 1, all)

				}, () => {
					this.$vs.loading.close()
					this.$vs.notify({
						time: 2500,
						title: 'Error',
						text: 'Vendor not found',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		Update_Response_product(ind) {
			let formData = new FormData();
			formData.append("id", document.getElementById("booking_product_id" + ind).value);
			formData.append("product_id", this.product_id[ind]);
			formData.append("booking_id", document.getElementById("booking_id").value);
			formData.append("status", 'Sent');
			axios.post('/api/update_product_request', formData, {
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
		ResponseProduct_vendors() {
			this.$vs.loading()
			let vendors_value;
			this.$data.json_arr = [];
			this.vendors = []
			for (let index = 0; index < this.productwise_vendor_suggestion.length; index++) {
				if (this.product_id[index]) {
					const results = this.vendor_id.filter(element => {
						return element !== null;
					});
					// console.log('results', results)
					for (let i = 0; i < results.length; i++) {
						var str = results[i].toString()
						// console.log('string', str)
						if (str.includes("-")) {

							const myArray = results[i].split("-");

							var vendor_id = myArray[0]
							var booking_product_id = myArray[1]
							if (index == booking_product_id) {

								vendors_value = {
									booking_products_id: document.getElementById("booking_product_id" + booking_product_id).value,
									product_id: this.product_id[index],
									vendor_id: vendor_id,
									booking_id: document.getElementById("booking_id").value,
								};
								if (vendors_value.vendor_id) {
									this.$data.json_arr.push(vendors_value);
									this.vendors = this.$data.json_arr
									this.Update_Response_product(index)
								}
							}
						}
					}
				}
			}
			// console.log('all Vendors', this.vendors)

			let formData = new FormData();
			formData.append("vendors", JSON.stringify(this.vendors));
			axios.post('/api/web_add_to_response_product_vendors', formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.$vs.loading.close()
					this.clearForm()
					this.$vs.notify({
						time: 2500,
						title: 'Success',
						text: 'Information has been shared with Technician',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'success'
					})

				}, () => {
					this.$vs.loading.close()
					this.$vs.notify({
						time: 2500,
						title: 'Error',
						text: 'No Information shared with Technician',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		show_allUsers() {
			if (this.show_all == true && this.independent_tech == true) {
				this.$vs.loading()
				axios.get('/api/get_free_tech_areawise?area_id=' + this.booking_byID.area_id + '&booking_time=' + this.booking_byID.booking_time + '&booking_hours=' + this.booking_byID.booking_hours + '&all=1&independent=1', {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						let Data = result.data.data
						Data.forEach(function (item) {
							item.name_desg = item.full_name + " (" + item.designation + ")";
						});
						this.all_cate_bookingToUser = Data
						this.$vs.loading.close()
						this.$vs.notify({
							time: 2500,
							title: 'Success',
							text: result.data.message,
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})
					}, () => {
						this.$vs.loading.close()
					})
				axios.get('/api/get_free_tech_areawise?area_id=' + this.booking_byID.area_id + '&booking_time=' + this.booking_byID.booking_time + '&booking_hours=' + this.booking_byID.booking_hours + '&independent=1', {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						let independent_Data = result.data.data
						independent_Data.forEach(function (item) {
							item.name_desg = item.full_name + " (" + item.designation + ")";
						});
						var ids = new Set(this.all_cate_bookingToUser.map(d => d.user_id));
						var merged = [...this.all_cate_bookingToUser, ...independent_Data.filter(d => !ids.has(d.user_id))];
						this.bookingToUser = merged
						this.$vs.loading.close()
						this.$vs.notify({
							time: 2500,
							title: 'Success',
							text: result.data.message,
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})
					}, () => {
						this.$vs.loading.close()
					})
			}
			else if (this.show_all == true) {
				this.$vs.loading()
				axios.get('/api/get_free_tech_areawise?area_id=' + this.booking_byID.area_id + '&booking_time=' + this.booking_byID.booking_time + '&booking_hours=' + this.booking_byID.booking_hours + '&all=1', {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						let Data = result.data.data
						Data.forEach(function (item) {
							item.name_desg = item.full_name + " (" + item.designation + ")";
						});
						this.bookingToUser = Data
						this.$vs.loading.close()
						this.$vs.notify({
							time: 2500,
							title: 'Success',
							text: result.data.message,
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})
					}, () => {
						this.$vs.loading.close()
					})
			}
			else if (this.independent_tech == true) {
				this.$vs.loading()
				axios.get('/api/get_free_tech_areawise?area_id=' + this.booking_byID.area_id + '&category_id=' + this.booking_byID.category_id + '&booking_time=' + this.booking_byID.booking_time + '&booking_hours=' + this.booking_byID.booking_hours + '&independent=1', {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {

						let independent_Data = result.data.data
						independent_Data.forEach(function (item) {
							item.name_desg = item.full_name + " (" + item.designation + ")";
						});
						this.bookingToUser = independent_Data
						this.$vs.loading.close()
						this.$vs.notify({
							time: 2500,
							title: 'Success',
							text: result.data.message,
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})
					}, () => {
						this.$vs.loading.close()
					})
			}
			else {
				this.getfreeTechniciane_wiseData()
			}
		},
		showRe_AssignModal(id) {
			this.GetBookingId(id)
			this.getfreeTechniciane_wiseData()
		},
		AssignJob(id) {
			let items = document.getElementsByClassName("notification-dropdown")
			for (var i = 0; i < items.length; i++) {
				items[i].style.display = 'none';
			}
			this.GetBookingId(id)
		},
		ConfirmJob_Assign(id) {
			if (id) {
				let formData = new FormData();

				formData.append("id", id);
				formData.append("category_id", this.booking_byID.category_id);
				formData.append("sub_category_id", this.booking_byID.sub_category_id);
				formData.append("user_id", this.booking_byID.user_id);
				formData.append("location", this.booking_byID.location);
				formData.append("lat", this.booking_byID.lat);
				formData.append("lng", this.booking_byID.lng);
				formData.append("country", this.booking_byID.country);
				formData.append("phone", this.booking_byID.phone);
				formData.append("staff_note", this.add_staff_note ? this.add_staff_note : this.booking_byID.staff_note);
				formData.append("booking_date", this.booking_byID.booking_date);
				formData.append("booking_time", this.booking_byID.booking_time);
				formData.append("status_id", this.booking_byID.status_id);
				formData.append("booking_entry_date", this.booking_byID.booking_entry_date);
				formData.append("type", this.booking_byID.type);
				formData.append("area_id", this.booking_byID.area_id);
				formData.append("booking_hours", this.booking_byID.booking_hours);
				formData.append("booking_to_user", JSON.stringify([...new Set(this.booking_to_user.map(({ user_id }) => user_id))]));
				formData.append("appliance_quantity", this.booking_byID.appliance_quantity);
				formData.append("total_bill", this.booking_byID.total_bill);
				formData.append("source", this.booking_byID.source);
				formData.append("tech_partner_id", this.booking_byID.tech_partner_id);
				formData.append("brand_id", this.booking_byID.brand_id);
				formData.append("is_cancelled", this.booking_byID.is_cancelled == null ? 0 : this.booking_byID.is_cancelled);

				axios.post('/api/update_booking', formData, {
					headers: {
						'Content-Type': 'application/json',
						'Accept': 'application/json',
						'Authorization': "Bearer " + store.state.authToken
					}
				})
					.then((result) => {
						this.$router.go()
						this.$vs.notify({
							time: 4000,
							title: 'Success',
							text: result.data.message,
							iconPack: 'feather',
							icon: 'icon-alert-circle',
							color: 'success'
						})
					}, () => {
						this.$vs.loading.close()
					})
			}
		},
		UnAssigned_Jobs() {
			this.$vs.loading()
			axios.get('/api/get_unassigned_bookings?search=' + this.unassigned_booking_search, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.allUnAssigned_Jobs = result.data.data;
				})
		},
		Billing_panel(id) {
			this.$vs.loading()
			axios.get('/api/get_booking_all_data?id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.service_items = []
					this.product_items = []
					this.billing_panel = result.data.data
					let user_object = Object.entries(this.billing_panel.bookingtouser).map(([key, value]) => value.user)

					user_object.forEach(function (item) {
						let desination_name;
						if (item.profile.designation) {
							desination_name = item.profile.designation.name
						} else {
							desination_name = ''
						}
						item.name_desg = item.full_name + " (" + desination_name + ")";
						item.user_id = item.id;
					});
					this.billing_panelTeam = user_object
					this.SelectAreaID(result.data.data.area_id)
					//  related Bookings 
					this.related_bookings = []
					if (result.data.data.parent_id) {
						if (result.data.data.related_bookings.length > 0) {
							this.related_bookings = result.data.data.related_bookings.map(x => x.booking_id).join(" > ");
						}
					} else {
						this.related_bookings = 'N/A'
					}

					//   For Services Item
					if (result.data.data.bookingservices.length > 0) {
						result.data.data.bookingservices.forEach((value, i) => {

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
										service_tp_id: value.service_id,
										service_id: value.service_id,
										appliances: value.quantity == 0 ? 1 : value.quantity,
										survey_based_appliances: '1',
										name: result.data.data.name,
										unit_R: result.data.data.charges,
										survey_based: result.data.data.survey_based,
										total_amount: value.total_amount,
										booking_service_id: value.id,
										uom_id: value.uom,
									})
									this.services_Change()
								})
						})
					}
					//   For Products
					if (result.data.data.booking_products.length > 0) {
						result.data.data.booking_products.forEach((value, i) => {

							this.product_items.push({
								id: value.id,
								booking_id: value.booking_id,
								product_id: value.product_id,
								product_tp_id: value.product_id,
								product: value.product,
								vendor_id: value.vendor_id,
								vendor: value.vendor,
								qty: value.qty == null || value.qty == 0 ? 1 : value.qty,
								product_unit_R: value.price == null || value.price == 0 ? 1 : value.price,
								Totalamount: '1',
							})
							this.products_Change()
						})
					}

					this.getAllAreas();
					this.getAllVendorData();
					this.getAllTechPartner();
					this.getAllZoneData();
					this.getAllBookingDiscountData();
					this.getAllBookingTAXData();

					this.$vs.loading.close()
					this.$vs.notify({
						time: 2500,
						title: 'Success',
						text: result.data.message,
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'success'
					})
				}, () => {
					this.$vs.loading.close()
					this.$vs.notify({
						time: 2500,
						title: 'Error',
						text: 'Data Not FOund',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'danger'
					})
				})
		},
		services_Change() {
			let list = this.service_items
			let total_amount = 0;
			let service_checked_Tp_amount = 0;
			list.filter(function (elem) {
				if (elem.appliances || elem.survey_based_appliances) {
					if (elem.survey_based == 0) {
						elem.total_amount = ((elem.appliances) * (elem.unit_R)).toFixed(2);
						total_amount += parseFloat(elem.total_amount);
					}
					else {
						elem.total_amount = ((elem.survey_based_appliances) * (elem.unit_R)).toFixed(2);
						total_amount += parseFloat(elem.total_amount);
					}
				}
				if (elem.service_tp_id === false) {
					elem.total_amount = ((elem.appliances) * (elem.unit_R)).toFixed(2);
					service_checked_Tp_amount += parseFloat(elem.total_amount);
				}
			});
			this.serviceTp_amount = service_checked_Tp_amount
			this.total_quantity_sum = total_amount
		},
		products_Change() {
			let list = this.product_items
			let Totalamount = 0;
			let checked_amount = 0
			let invoice_product_amount = 0
			let product_checked_Tp_amount = 0
			let bothFalse = 0;
			list.filter(function (elem) {
				if (elem.qty) {
					elem.Totalamount = ((elem.qty) * (elem.product_unit_R)).toFixed(2);
					Totalamount += parseFloat(elem.Totalamount);
					if (elem.vendor) {
						if (elem.vendor.in_house == 1) {
							elem.Totalamount = ((elem.qty) * (elem.product_unit_R)).toFixed(2);
							invoice_product_amount += parseFloat(elem.Totalamount);
						}
					}
					if (elem.product_id === false) {
						elem.Totalamount = ((elem.qty) * (elem.product_unit_R)).toFixed(2);
						checked_amount += parseFloat(elem.Totalamount);
					}
					if (elem.product_tp_id === false) {
						elem.Totalamount = ((elem.qty) * (elem.product_unit_R)).toFixed(2);
						product_checked_Tp_amount += parseFloat(elem.Totalamount);
					}
					if(elem.product_id === false && elem.product_tp_id === false){
						elem.Totalamount = ((elem.qty) * (elem.product_unit_R)).toFixed(2);
						bothFalse += parseFloat(elem.Totalamount);
					}
				}
			});
			this.bothCheckedValues = bothFalse
			this.productTp_amount = product_checked_Tp_amount
			this.product_checked = checked_amount
			this.product_totalAmount = Totalamount
			this.invoice_product_amount = invoice_product_amount
		},
		pstVal() {
			if (this.pst_value == true) {
				this.percent_pstVal = this.pst_tax
			} else {
				this.percent_pstVal = 0
			}
		},
		gstVal() {
			if (this.gst_value == true) {
				this.percent_gstVal = this.gst_tax
			} else {
				this.percent_gstVal = 0
			}
		},
		deleteProductRequest(id,booking_id){
			let formData = new FormData();
      		formData.append("id",id);
      		formData.append("booking_id",booking_id);

			axios.post('/api/delete_product_request',formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.GetBookingId(booking_id)
				})
		},
		booking_invoice_updated() {
			for (var i = 0; i < this.product_items.length; i++) {
				let formData = new FormData();
				formData.append("id", this.product_items[i].id);
				formData.append("booking_id", this.product_items[i].booking_id);
				formData.append("vendor_id", this.product_items[i].vendor_id == null ? '' : this.product_items[i].vendor_id);
				formData.append("qty", this.product_items[i].qty);
				formData.append("price", this.product_items[i].product_unit_R);
				formData.append("status", 'Sent');

				axios.post('/api/update_product_request', formData, {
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
		booking_updated() {
			let formData = new FormData();

			formData.append("id", this.billing_panel.id);
			formData.append("category_id", this.billing_panel.category_id);
			formData.append("sub_category_id", this.billing_panel.sub_category_id);
			formData.append("user_id", this.billing_panel.user_id);
			formData.append("location", this.billing_panel.location);
			formData.append("lat", this.billing_panel.lat);
			formData.append("lng", this.billing_panel.lng);
			formData.append("country", this.billing_panel.country);
			formData.append("phone", this.billing_panel.phone);
			formData.append("booking_date", this.billing_panel.booking_date);
			formData.append("booking_time", this.billing_panel.booking_time);
			formData.append("status_id", this.billing_panel.status_id);
			formData.append("booking_entry_date", this.billing_panel.booking_entry_date);
			formData.append("area_id", this.billing_panel.area_id);
			formData.append("booking_hours", this.billing_panel.booking_hours);
			formData.append("appliance_quantity", this.billing_panel.appliance_quantity);
			formData.append("type", this.billing_panel.type);
			formData.append("source", this.billing_panel.source);
			formData.append("tech_partner_id", this.billing_panel.tech_partner_id);
			formData.append("brand_id", this.billing_panel.brand_id);
			formData.append("total_bill", this.GrandTotal);
			formData.append("paid", this.product_checked);
			formData.append("source", this.billing_panel.source);
			formData.append("balance_by_TP", this.ChargedFromTech_partner == "null" || this.ChargedFromTech_partner == "" || this.ChargedFromTech_partner == null || this.ChargedFromTech_partner == undefined ? 0 : this.ChargedFromTech_partner);
			formData.append("is_cancelled", this.billing_panel.is_cancelled == null ? 0 : this.billing_panel.is_cancelled);

			axios.post('/api/update_booking', formData, {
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
		getProduct_wise_vendor_suggestion(booking_id) {
			axios.get('/api/productwise_vendor_suggestions?booking_id=' + booking_id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					let vendors_data = result.data.data
					vendors_data.forEach((value) => {
						this.product_items.forEach((item) => {
							if (item.id == value.id) {
								item.vendor = value.vendor;
							}
						})
					})
				})
		},
		VendorSelect(p_id, b_id, v_id, id) {
			this.$vs.loading()
			let formData = new FormData();
			formData.append("id", id);
			formData.append("product_id", p_id);
			formData.append("booking_id", b_id);
			formData.append("vendor_id", v_id);
			formData.append("status", 'Sent');
			axios.post('/api/update_product_request', formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.$vs.loading.close()
					this.getProduct_wise_vendor_suggestion(this.billing_panel.id)
				})
		},
		generate_Bill() {

			this.$vs.loading()
			var service_html = $('.service_pdf').html()
			var product_html = $('.product_pdf').html()

			let formData = new FormData();
			formData.append("booking_id", this.billing_panel.id);
			formData.append("customer_id", this.billing_panel.user == undefined ? ' ' : this.billing_panel.user.id);
			formData.append("tech_id", this.billing_panel.bookingtouser[0].user_id);
			formData.append("status", 'Pending');
			formData.append("discount", this.billing_panel.discount_id == null ? 0.00 : this.billing_panel.discount_id);
			formData.append("booking_string", this.billing_panel.booking_id);
			formData.append("tech_ref_id", this.billing_panel.tech_partner_id);
			formData.append("tech_charged", this.ChargedFromTech_partner == null || this.ChargedFromTech_partner == undefined || this.ChargedFromTech_partner == '' ? 0 : this.ChargedFromTech_partner);

			if (this.billing_panel.booking_products.length !== 0) {
				//   Services
				formData.append("service_pdf_content", btoa(unescape(encodeURIComponent(service_html))));
				formData.append("type", 'Service');
				formData.append("service_amount_due", this.service_total_amount);
				formData.append("service_amount_collected", 0);
				formData.append("pst", this.percent_pstVal == null ? 0.00 : this.percent_pstVal);
				//   Products
				for (let i = 0; i < this.product_items.length; i++) {
					if (this.product_items[i].vendor) {
						if (this.product_items[i].vendor.in_house == 1) {
							formData.append("product_pdf_content", btoa(unescape(encodeURIComponent(product_html))));
							formData.append("type", 'Product');
							formData.append("product_amount_due", this.product_total_amount);
							formData.append("product_amount_collected", this.product_checked);
							formData.append("gst", this.percent_gstVal == null ? 0.00 : this.percent_gstVal);
						}
					}
				}
			}
			else {
				formData.append("service_pdf_content", btoa(unescape(encodeURIComponent(service_html))));
				formData.append("type", 'Service');
				formData.append("service_amount_due", this.GrandTotal);
				formData.append("service_amount_collected", this.product_checked);
				formData.append("pst", this.percent_pstVal == null ? 0.00 : this.percent_pstVal);
				formData.append("gst", 0.00);
			}
			this.booking_updated()
			axios.post('/api/create_invoice', formData, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then(() => {
					this.booking_invoice_updated()

					this.$vs.loading.close()
					this.$vs.notify({
						time: 2500,
						title: 'Success',
						text: 'Bill Generates Succesfully',
						iconPack: 'feather',
						icon: 'icon-alert-circle',
						color: 'success'
					})
				}, () => {
					this.$vs.loading.close()
				})
		},
		Search_Booking(booking_id = null) {
			let id;
			if (booking_id) {
				id = booking_id
			} else {
				id = this.search_booking
			}
			this.$vs.loading()
			axios.get('/api/get_booking_by_search_bookingID?booking_id=' + id, {
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
					'Authorization': "Bearer " + store.state.authToken
				}
			})
				.then((result) => {
					this.$vs.loading.close()
					this.relatedJobs(result.data.data.id)
					this.getAllZoneData()
					this.allSearchBooking_result = result.data.data
					let user_object = Object.entries(result.data.data.bookingtouser).map(([key, value]) => value.user)

					user_object.forEach(function (item) {
						let desination_name;
						if (item.profile.designation) {
							desination_name = item.profile.designation.name
						} else {
							desination_name = ''
						}
						item.name_desg = item.full_name + " (" + desination_name + ")";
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
				}, () => {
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
		clearForm() {
			this.product_name = []
			this.vendor_id = []
			this.webSuggest_product_Vendor = []
			setTimeout(() => {
				this.errors.clear()
			});
		},
		clearCommentForm() {
			this.add_comment = ''
			setTimeout(() => {
				this.errors.clear()
			});
		},

	},
}
</script>
<style src="vue-multiselect/dist/vue-multiselect.min.css">

</style>


