/*=========================================================================================
  File Name: router.js
  Description: Routes for vue-router. Lazy loading is enabled.
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/


import Vue from 'vue'
import Router from 'vue-router'
import store from './store/store.js'


Vue.use(Router)

const router = new Router({
  mode: 'history',
  // base: '/admin_area/dist/',
  base: process.env.BASE_URL,
  image_BASE_URL: process.env.IMG_BASE_URL,
  scrollBehavior() {
    return { x: 0, y: 0 }
  },
  routes: [

    {
      path: '/all_users_booking',
      component: () => import('./layouts/booking/Booking.vue'),
      meta: {
        pageTitle: 'All Users Booking',
        authRequired: true,
        title: "All Users Booking"
      }
    },
    
     /********************************************************/
        // Dashboard Enalytics
    {
      path: '/chart-stats',
      name: 'Statistics',
      component: () => import('./layouts/booking/Charts.vue'),
      meta: {
        pageTitle: 'Statistics',
        authRequired: true,
        title: "Statistics"
      }
    },
    {
      path: '/expense-report',
      name: 'expense',
      component: () => import('./layouts/booking/expense_report.vue'),
      meta: {
        pageTitle: 'Expense and Budget Report',
        authRequired: true,
        title: "Expense and Budget Report"
      }
    },

    {
      // ===========================================z==================================
      // MAIN LAYOUT ROUTES
      // =============================================================================
      path: '/',
      component: () => import('./layouts/main/Main.vue'),
      children: [
        // =============================================================================
        // Theme Routes
        // =============================================================================
        {
          path: '/invoices_dashboard',
          component: () => import('./views/invoice/Index.vue'),
          meta: {
            pageTitle: 'Invoice Dashboard',
            authRequired: true,
            title: "Invoice Dashboard"
          }
        },
          // Reporting routes 
        {
          path: '/zone_wise_report',
          name: 'zone_wise_report',
          component: () => import('./views/reports/zone_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Zone wise weekly', active: true }
            ],
            pageTitle: 'Zone wise weekly summary',
            authRequired: true
          }
        },
        {
          path: '/category_wise_report',
          name: 'category_wise_report',
          component: () => import('./views/reports/category_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Category wise Summary', active: true }
            ],
            pageTitle: 'Category wise Summary',
            authRequired: true
          }
        },
        {
          path: '/tech_wise_report',
          name: 'tech_wise_report',
          component: () => import('./views/reports/tech_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Technician wise weekly', active: true }
            ],
            pageTitle: 'Technician wise weekly summary',
            authRequired: true
          }
        },
        {
          path: '/top_3_tech_wise_report',
          name: 'top_3_tech_wise_report',
          component: () => import('./views/reports/top_3_tech_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Top three performers', active: true }
            ],
            pageTitle: 'Top three performers of the week',
            authRequired: true
          }
        },
        {
          path: '/worst_3_tech_wise_report',
          name: 'worst_3_tech_wise_report',
          component: () => import('./views/reports/worst_3_tech_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Worst three performers ', active: true }
            ],
            pageTitle: 'Worst three performers of the week',
            authRequired: true
          }
        },
        {
          path: '/weekly_summary_efficiency_report',
          name: 'weekly_summary_efficiency_report',
          component: () => import('./views/reports/weekly_summary_efficiency_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Weekly summary of efficiency', active: true }
            ],
            pageTitle: 'Weekly summary of efficiency report',
            authRequired: true
          }
        },
        {
          path: '/job_detail_report',
          name: 'job_detail_report',
          component: () => import('./views/reports/job_detail_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Jobs Detail ', active: true }
            ],
            pageTitle: 'Jobs Detail Report',
            authRequired: true
          }
        },
        {
          path: '/warranty_claims_report',
          name: 'warranty_claims_report',
          component: () => import('./views/reports/warranty_claims_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Warranty Claims ', active: true }
            ],
            pageTitle: 'Warranty Claims Report',
            authRequired: true
          }
        },
        {
          path: '/vendor_wise_report',
          name: 'vendor_wise_report',
          component: () => import('./views/reports/vendor_wise_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Vendor Wise  ', active: true }
            ],
            pageTitle: 'Vendor Wise Report',
            authRequired: true
          }
        },
        {
          path: '/vendor_wise_product_report',
          name: 'vendor_wise_product_report',
          component: () => import('./views/reports/vendor_wise_product_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Vendor Wise product   ', active: true }
            ],
            pageTitle: 'Vendor Wise products Report',
            authRequired: true
          }
        },
        {
          path: '/fin_bund_report',
          name: 'fin_bund_report',
          component: () => import('./views/reports/fin_bund_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Financial Bundle', active: true }
            ],
            pageTitle: 'Financial Bundle Report',
            authRequired: true
          }
        },
        {
          path: '/ledger_report',
          name: 'ledger_report',
          component: () => import('./views/reports/ledger_report.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reports' },
              { title: 'Ledger Report', active: true }
            ],
            pageTitle: 'Ledger Report',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/',
          name: 'home',
          component: () => import('./views/Home.vue'),
          meta: {
            pageTitle: '',
            authRequired: true,
            title: "Home"
          }
        },
        /********************************************************/
        {
          path: '/user_activation_dashboard',
          component: () => import('./views/user_activation/user_activation_dashboard.vue'),
          meta: {
            pageTitle: 'User Activation Dashboard',
            authRequired: true,
            title: "User Activation Dashboard"
          }
        },
        /********************************************************/
        {
          path: '/slider-images',
          name: 'slider-images',
          component: () => import('./views/slider-images/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Slider Images' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Slider Images',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/departments',
          name: 'departments',
          component: () => import('./views/departments/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Departments' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Departments',
            authRequired: true
          }
        },
        {
          path: '/departments/create',
          name: 'departments',
          component: () => import('./views/departments/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Departments' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Department Create',
            authRequired: true
          }
        },
        {
          path: '/departments/edit/:id',
          name: 'departments',
          component: () => import('./views/departments/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Departments' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Department Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/categories',
          name: 'categories',
          component: () => import('./views/categories/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Categories' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Categories',
            authRequired: true
          }
        },
        {
          path: '/categories/create',
          name: 'categories',
          component: () => import('./views/categories/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Categories' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Category Create',
            authRequired: true
          }
        },
        {
          path: '/categories/edit/:id',
          name: 'categories',
          component: () => import('./views/categories/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Categories' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Category Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/sub-categories',
          name: 'sub-categories',
          component: () => import('./views/sub-categories/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Sub Categories' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Sub Categories',
            authRequired: true
          }
        },
        {
          path: '/sub-categories/create',
          name: 'sub-categories',
          component: () => import('./views/sub-categories/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Sub Categories' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Sub Category Create',
            authRequired: true
          }
        },
        {
          path: '/sub-categories/edit/:id',
          name: 'sub-categories',
          component: () => import('./views/sub-categories/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Sub Categories' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Sub Category Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/booking',
          name: 'booking',
          component: () => import('./views/booking/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Booking' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Booking',
            authRequired: true
          }
        },
        {
          path: '/booking/create/:id?',
          name: 'booking',
          component: () => import('./views/booking/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Booking' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Booking Create',
            authRequired: true
          }
        },
        {
          path: '/booking/edit/:id',
          name: 'booking',
          component: () => import('./views/booking/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Booking' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Booking Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/users',
          name: 'users',
          component: () => import('./views/users/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Users' },
              { title: 'All Users', active: true }
            ],
            pageTitle: 'All User',
            authRequired: true
          }
        },
        {
          path: '/users/create',
          name: 'users',
          component: () => import('./views/users/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Users' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'User Create',
            authRequired: true
          }
        },
        {
          path: '/users/edit/:id',
          name: 'users',
          component: () => import('./views/users/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Users' },
              { title: 'User Edit', active: true }
            ],
            pageTitle: 'User Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/area',
          name: 'area',
          component: () => import('./views/area/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Area' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Area',
            authRequired: true
          }
        },
        {
          path: '/area/create',
          name: 'area',
          component: () => import('./views/area/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Area' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Area Create',
            authRequired: true
          }
        },
        {
          path: '/area/edit/:id',
          name: 'area',
          component: () => import('./views/area/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Area' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Area Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/services',
          name: 'services',
          component: () => import('./views/services/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Services' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Services',
            authRequired: true
          }
        },
        {
          path: '/services/create',
          name: 'services',
          component: () => import('./views/services/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Services' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Service Create',
            authRequired: true
          }
        },
        {
          path: '/services/edit/:id',
          name: 'services',
          component: () => import('./views/services/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Services' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Service Edit',
            authRequired: true
          }
        },
        /********************************************************/
        /********* Zone Types **********************************/
        {
          path: '/zone-types',
          name: 'zone-types',
          component: () => import('./views/zone_types/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Types' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Zone Types',
            authRequired: true
          }
        },
        {
          path: '/zone-types/create',
          name: 'zone-types',
          component: () => import('./views/zone_types/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Types' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Zone Type Create',
            authRequired: true
          }
        },
        {
          path: '/zone-types/edit/:id',
          name: 'zone-types',
          component: () => import('./views/zone_types/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Types' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Zone Type Edit',
            authRequired: true
          }
        },
        /********************************************************/
        /********* Zone **********************************/
        {
          path: '/zones',
          name: 'zones',
          component: () => import('./views/zones/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zones' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Zones',
            authRequired: true
          }
        },
        {
          path: '/zone/create',
          name: 'zones',
          component: () => import('./views/zones/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zones' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Zone Create',
            authRequired: true
          }
        },
        {
          path: '/zone/edit/:id',
          name: 'zones',
          component: () => import('./views/zones/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zones' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Zone Edit',
            authRequired: true
          }
        },
        /********* Zone Group **********************************/
        {
          path: '/zone_group',
          name: 'zone_group',
          component: () => import('./views/zone_group/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Group' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Zone Group',
            authRequired: true
          }
        },
        {
          path: '/zone_group/create',
          name: 'zone_group',
          component: () => import('./views/zone_group/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Group' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Zone Group Create',
            authRequired: true
          }
        },
        {
          path: '/zone_group/edit/:id',
          name: 'zone_group',
          component: () => import('./views/zone_group/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Zone Group' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Zone Group Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/modules',
          name: 'modules',
          component: () => import('./views/modules/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Modules' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Modules',
            authRequired: true
          }
        },
        {
          path: '/modules/create',
          name: 'modules',
          component: () => import('./views/modules/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Modules' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Module Create',
            authRequired: true
          }
        },
        {
          path: '/modules/edit/:id',
          name: 'modules',
          component: () => import('./views/modules/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Modules' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Module Edit',
            authRequired: true
          }
        },
        /********************************************************/

        {
          path: '/notifications',
          name: 'notifications',
          component: () => import('./views/notifications/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Notification'},
              { title: 'List', active: true }
            ],
            pageTitle: 'All Notifications',
            authRequired: true
          }
        },
        {
          path: '/notifications/create',
          name: 'notifications',
          component: () => import('./views/notifications/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Notification'},
              { title: 'Create', active: true }
            ],
            pageTitle: 'Create Notification',
            authRequired: true
          }
        },
        {
          path: '/notifications/edit/:id',
          name: 'notifications',
          component: () => import('./views/notifications/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Notification'},
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Edit Notification',
            authRequired: true
          }
        },
       /********************************************************/
       {
        path: '/countries',
        name: 'countries',
        component: () => import('./views/country/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Countries'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Countries',
          authRequired: true
        }
      },
      {
        path: '/country/create',
        name: 'countries',
        component: () => import('./views/country/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Country'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Country',
          authRequired: true
        }
      },
      {
        path: '/country/edit/:id',
        name: 'countries',
        component: () => import('./views/country/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Country'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Country',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/provinces',
        name: 'provinces',
        component: () => import('./views/province/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Provinces'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Provinces',
          authRequired: true
        }
      },
      {
        path: '/province/create',
        name: 'provinces',
        component: () => import('./views/province/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Province'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Province',
          authRequired: true
        }
      },
      {
        path: '/province/edit/:id',
        name: 'provinces',
        component: () => import('./views/province/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Province'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Province',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/cities',
        name: 'cities',
        component: () => import('./views/city/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Cities'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Cities',
          authRequired: true
        }
      },
      {
        path: '/city/create',
        name: 'cities',
        component: () => import('./views/city/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'City'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create City',
          authRequired: true
        }
      },
      {
        path: '/city/edit/:id',
        name: 'cities',
        component: () => import('./views/city/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'City'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit City',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/manufacturers',
        name: 'manufacturers',
        component: () => import('./views/manufacturer/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Manufacturer'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Manufacturers',
          authRequired: true
        }
      },
      {
        path: '/manufacturer/create',
        name: 'manufacturers',
        component: () => import('./views/manufacturer/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Manufacturer'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Manufacturer',
          authRequired: true
        }
      },
      {
        path: '/manufacturer/edit/:id',
        name: 'manufacturers',
        component: () => import('./views/manufacturer/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Manufacturer'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Manufacturer',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/asset_types',
        name: 'asset_types',
        component: () => import('./views/asset_type/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset Types'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Asset Types',
          authRequired: true
        }
      },
      {
        path: '/asset_type/create',
        name: 'asset_types',
        component: () => import('./views/asset_type/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset Type'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Asset Type',
          authRequired: true
        }
      },
      {
        path: '/asset_type/edit/:id',
        name: 'asset_types',
        component: () => import('./views/asset_type/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset Type'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Asset Type',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/assets',
        name: 'assets',
        component: () => import('./views/asset/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Asset',
          authRequired: true
        }
      },
      {
        path: '/asset/create',
        name: 'assets',
        component: () => import('./views/asset/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Asset',
          authRequired: true
        }
      },
      {
        path: '/asset/edit/:id',
        name: 'assets',
        component: () => import('./views/asset/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Asset'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Asset',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/vehicle_types',
        name: 'vehicle_types',
        component: () => import('./views/vehicle_type/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Type'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Vehicle Type',
          authRequired: true
        }
      },
      {
        path: '/vehicle_type/create',
        name: 'vehicle_types',
        component: () => import('./views/vehicle_type/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Type'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Vehicle Type',
          authRequired: true
        }
      },
      {
        path: '/vehicle_type/edit/:id',
        name: 'vehicle_types',
        component: () => import('./views/vehicle_type/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Type'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Vehicle Type',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/vehicles',
        name: 'vehicles',
        component: () => import('./views/vehicle/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Vehicle',
          authRequired: true
        }
      },
      {
        path: '/vehicle/create',
        name: 'vehicles',
        component: () => import('./views/vehicle/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Vehicle',
          authRequired: true
        }
      },
      {
        path: '/vehicle/edit/:id',
        name: 'vehicles',
        component: () => import('./views/vehicle/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Vehicle',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/veh_maintain_modes',
        name: 'veh_maintain_modes',
        component: () => import('./views/veh_maintain_mode/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Maintain Mode'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Vehicle Maintain Mode',
          authRequired: true
        }
      },
      {
        path: '/veh_maintain_mode/create',
        name: 'veh_maintain_modes',
        component: () => import('./views/veh_maintain_mode/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Maintain Mode'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Vehicle Maintain Mode',
          authRequired: true
        }
      },
      {
        path: '/veh_maintain_mode/edit/:id',
        name: 'veh_maintain_modes',
        component: () => import('./views/veh_maintain_mode/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vehicle Maintain Mode'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Vehicle Maintain Mode',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/vendor_types',
        name: 'vendor_types',
        component: () => import('./views/vendor_type/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor Type'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Vendor Type',
          authRequired: true
        }
      },
      {
        path: '/vendor_type/create',
        name: 'vendor_types',
        component: () => import('./views/vendor_type/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor Type'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Vendor Type',
          authRequired: true
        }
      },
      {
        path: '/vendor_type/edit/:id',
        name: 'vendor_types',
        component: () => import('./views/vendor_type/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor Type'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Vendor Type',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/vendors',
        name: 'vendors',
        component: () => import('./views/vendor/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Vendor',
          authRequired: true
        }
      },
      {
        path: '/vendor/create',
        name: 'vendors',
        component: () => import('./views/vendor/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Vendor',
          authRequired: true
        }
      },
      {
        path: '/vendor/edit/:id',
        name: 'vendors',
        component: () => import('./views/vendor/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Vendor'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Vendor',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/tool_types',
        name: 'tool_types',
        component: () => import('./views/tool_type/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tool Types'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Tool Types',
          authRequired: true
        }
      },
      {
        path: '/tool_type/create',
        name: 'tool_types',
        component: () => import('./views/tool_type/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tool Type'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Tool Type',
          authRequired: true
        }
      },
      {
        path: '/tool_type/edit/:id',
        name: 'tool_types',
        component: () => import('./views/tool_type/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tool Type'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Tool Type',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/tools',
        name: 'tools',
        component: () => import('./views/tool/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tools'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Tools',
          authRequired: true
        }
      },
      {
        path: '/tool/create',
        name: 'tools',
        component: () => import('./views/tool/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tool'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Tool',
          authRequired: true
        }
      },
      {
        path: '/tool/edit/:id',
        name: 'tools',
        component: () => import('./views/tool/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tool'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Tool',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/toolkit_types',
        name: 'toolkit_types',
        component: () => import('./views/toolkit_type/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkit Types'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Toolkit Types',
          authRequired: true
        }
      },
      {
        path: '/toolkit_type/create',
        name: 'toolkit_types',
        component: () => import('./views/toolkit_type/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkit Type'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Toolkit Type',
          authRequired: true
        }
      },
      {
        path: '/toolkit_type/edit/:id',
        name: 'toolkit_types',
        component: () => import('./views/toolkit_type/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkit Type'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Toolkit Type',
          authRequired: true
        }
      },
      /********************************************************/
      {
        path: '/toolkits',
        name: 'toolkits',
        component: () => import('./views/toolkit/Index.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkits'},
            { title: 'List', active: true }
          ],
          pageTitle: 'All Toolkits',
          authRequired: true
        }
      },
      {
        path: '/toolkit/create',
        name: 'toolkits',
        component: () => import('./views/toolkit/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkit'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Create Toolkit',
          authRequired: true
        }
      },
      {
        path: '/toolkit/edit/:id',
        name: 'toolkits',
        component: () => import('./views/toolkit/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Toolkit'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Edit Toolkit',
          authRequired: true
        }
      },
      {
        path: '/assignment_report',
        name: 'assignment_report',
        component: () => import('./views/reports/assignment_report.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Assignment'},
            { title: 'User Assignment Report', active: true }
          ],
          pageTitle: 'Assignments',
          authRequired: true
        }
      },
      /********************************************************/
      {
          path: '/product-type',
          name: 'product-type',
          component: () => import('./views/product_types/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Product Types'},
              { title: 'List', active: true }
            ],
            pageTitle: 'All Product Type',
            authRequired: true
          }
        },
        {
          path: '/product-type/create',
          name: 'product-type',
          component: () => import('./views/product_types/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Product Types'},
              { title: 'Create', active: true }
            ],
            pageTitle: 'Product Type Create',
            authRequired: true
          }
        },
        {
          path: '/product-type/edit/:id',
          name: 'product-type',
          component: () => import('./views/product_types/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Product Types'},
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Product Type Edit',
            authRequired: true
          }
        },
      /********************************************************/

      /********* Product Inventory *******************************/
      {
        path: '/product-inventory',
        name: 'product-inventory',
        component: () => import('./views/product_inventory/Index.vue'), 
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Product Inventory'},
            { title: 'List', active: true } 
          ],
          pageTitle: 'All Product Inventory',
          authRequired: true
        }
      },
      {
        path: '/product-inventory/create',
        name: 'product-inventory',
        component: () => import('./views/product_inventory/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Product Inventory'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Product Inventory Create',
          authRequired: true
        }
      },
      {
        path: '/product-inventory/edit/:id',
        name: 'product-inventory',
        component: () => import('./views/product_inventory/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Product Inventory'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Product Inventory Edit',
          authRequired: true
        }
      },

       /********* Tech Partner *******************************/
       {
        path: '/tech_partner',
        name: 'tech_partner',
        component: () => import('./views/tech_partner/Index.vue'), 
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tech Partners'},
            { title: 'List', active: true } 
          ],
          pageTitle: 'All Tech Partners',
          authRequired: true
        }
      },
      {
        path: '/tech_partner/create',
        name: 'tech_partner',
        component: () => import('./views/tech_partner/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tech Partner'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Tech Partner Create',
          authRequired: true
        }
      },
      {
        path: '/tech_partner/edit/:id',
        name: 'tech_partner',
        component: () => import('./views/tech_partner/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Tech Partner'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Tech Partner Edit',
          authRequired: true
        }
      },
      /********* Designation *******************************/
      {
        path: '/designation',
        name: 'designation',
        component: () => import('./views/designation/Index.vue'), 
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Designations'},
            { title: 'List', active: true } 
          ],
          pageTitle: 'All Designations',
          authRequired: true
        }
      },
      {
        path: '/designation/create',
        name: 'designation',
        component: () => import('./views/designation/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Designation'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Designation Create',
          authRequired: true
        }
      },
      {
        path: '/designation/edit/:id',
        name: 'designation',
        component: () => import('./views/designation/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Designation'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Designation Edit',
          authRequired: true
        }
      },
      /********* Technician Profile *******************************/
      {
        path: '/technician_profile',
        name: 'technician_profile',
        component: () => import('./views/technician_profile/Index.vue'), 
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Technician Profiles'},
            { title: 'List', active: true } 
          ],
          pageTitle: 'All Technician Profiles',
          authRequired: true
        }
      },
      {
        path: '/technician_profile/create',
        name: 'technician_profile',
        component: () => import('./views/technician_profile/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Technician Profile'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Technician Profile Create',
          authRequired: true
        }
      },
      {
        path: '/technician_profile/edit/:id',
        name: 'technician_profile',
        component: () => import('./views/technician_profile/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Technician Profile'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Technician Profile Edit',
          authRequired: true
        }
      },

      /********* Staff Profile *******************************/
      {
        path: '/staff_profile',
        name: 'staff_profile',
        component: () => import('./views/staff_profile/Index.vue'), 
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Staff Profiles'},
            { title: 'List', active: true } 
          ],
          pageTitle: 'All Staff Profiles',
          authRequired: true
        }
      },
      {
        path: '/staff_profile/create',
        name: 'staff_profile',
        component: () => import('./views/staff_profile/Create.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Staff Profile'},
            { title: 'Create', active: true }
          ],
          pageTitle: 'Staff Profile Create',
          authRequired: true
        }
      },
      {
        path: '/staff_profile/edit/:id',
        name: 'staff_profile',
        component: () => import('./views/staff_profile/Edit.vue'),
        meta: {
          breadcrumb: [
            { title: 'Home', url: '/' },
            { title: 'Staff Profile'},
            { title: 'Edit', active: true }
          ],
          pageTitle: 'Staff Profile Edit',
          authRequired: true
        }
      },
    /********************************************************/

        {
          path: '/role-permissions',
          name: 'role-permissions',
          component: () => import('./views/role_permissions/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Role & Permissions' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Role & Permissions',
            authRequired: true
          }
        },
        {
          path: '/role-permissions/create',
          name: 'role-permissions',
          component: () => import('./views/role_permissions/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Role & Permissions' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Role & Permission Create',
            authRequired: true
          }
        },
        {
          path: '/role-permissions/edit/:id',
          name: 'role-permissions',
          component: () => import('./views/role_permissions/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Role & Permissions' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Role & Permission Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/unit-of-measurement',
          name: 'unit-of-measurement',
          component: () => import('./views/unit-of-measurement/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Unit of Measurement' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Unit of Measurement',
            authRequired: true
          }
        },
        {
          path: '/unit-of-measurement/create',
          name: 'unit-of-measurement',
          component: () => import('./views/unit-of-measurement/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Unit of Measurement' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Unit of Measurement Create',
            authRequired: true
          }
        },
        {
          path: '/unit-of-measurement/edit/:id',
          name: 'unit-of-measurement',
          component: () => import('./views/unit-of-measurement/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Unit of Measurement' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Unit of Measurement Edit',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/orders',
          name: 'orders',
          component: () => import('./views/orders/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Orders' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Orders',
            authRequired: true
          }
        },
        {
          path: '/orders/edit/:id',
          name: 'orders',
          component: () => import('./views/orders/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Orders' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Order Edit',
            authRequired: true
          }
        },
        {
          path: '/orders/view/:id',
          name: 'orders',
          component: () => import('./views/orders/View.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Orders' },
              { title: 'View', active: true }
            ],
            pageTitle: 'Order View',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/reporting',
          name: 'reporting',
          component: () => import('./views/reporting/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Reporting' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Reporting',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/invoices',
          name: 'invoices',
          component: () => import('./views/invoices/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Invoices' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Invoices',
            authRequired: true
          }
        },
        {
          path: '/invoices/edit/:id',
          name: 'invoices-edit',
          component: () => import('./views/invoices/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Invoices' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Edit Invoice',
            authRequired: true
          }
        },
        {
          path: '/invoices/view/:id',
          name: 'invoices-view',
          component: () => import('./views/invoices/View.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Invoices' },
              { title: 'View', active: true }
            ],
            pageTitle: 'View Invoice',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/queries',
          name: 'queries',
          component: () => import('./views/custom_query/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Queries' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Queries',
            authRequired: true
          }
        },
        {
          path: '/queries/view/:id',
          name: 'queries',
          component: () => import('./views/custom_query/View.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Queries' },
              { title: 'View', active: true }
            ],
            pageTitle: 'View Query',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/system-configuration',
          name: 'system-configuration',
          component: () => import('./views/system_configuration/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'System Configuration' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All System Configuration',
            authRequired: true
          }
        },
        {
          path: '/system-configuration/create',
          name: 'system-configuration',
          component: () => import('./views/system_configuration/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'System Configuration' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Create System Configuration',
            authRequired: true
          }
        },
        {
          path: '/system-configuration/edit/:id',
          name: 'system-configuration',
          component: () => import('./views/system_configuration/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'System Configuration' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Edit System Configuration',
            authRequired: true
          }
        },
        /********************************************************/
        {
          path: '/teams',
          name: 'teams',
          component: () => import('./views/teams/Index.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Team' },
              { title: 'List', active: true }
            ],
            pageTitle: 'All Teams',
            authRequired: true
          }
        },
        {
          path: '/teams/create',
          name: 'teams',
          component: () => import('./views/teams/Create.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Team' },
              { title: 'Create', active: true }
            ],
            pageTitle: 'Create Team',
            authRequired: true
          }
        },
        {
          path: '/teams/edit/:id',
          name: 'teams',
          component: () => import('./views/teams/Edit.vue'),
          meta: {
            breadcrumb: [
              { title: 'Home', url: '/' },
              { title: 'Team' },
              { title: 'Edit', active: true }
            ],
            pageTitle: 'Edit Team',
            authRequired: true
          }
        },
        /********************************************************/


      ],
    },
    // =============================================================================
    // FULL PAGE LAYOUTS
    // =============================================================================
    {
      path: '',
      component: () => import('@/layouts/full-page/FullPage.vue'),
      children: [
        // =============================================================================
        // PAGES
        // =============================================================================
        {
          path: '/login',
          name: 'page-login',
          component: () => import('@/views/auth/Login.vue'),
          meta: {
            pageTitle: 'Login'
          }
        },
        {
          path: '/error-404',
          name: 'page-error-404',
          component: () => import('@/views/pages/Error404.vue'),
          meta: {
            pageTitle: '404'
          }
        },
      ]
    },
    // Redirect to 404 page, if no match found
    {
      path: '*',
      redirect: '/error-404'
    }
  ],
})

router.afterEach(() => {
  // Remove initial loading
  const appLoading = document.getElementById('loading-bg')
  if (appLoading) {
    appLoading.style.display = "none";
  }
})

router.beforeEach((to, from, next) => {



  // if (
  //     to.path === "/pages/login" ||
  //     to.path === "/pages/forgot-password" ||
  //     to.path === "/pages/error-404" ||
  //     to.path === "/pages/error-500" ||
  //     to.path === "/pages/register" ||
  //     to.path === "/callback" ||
  //     to.path === "/pages/comingsoon" ||
  //     (auth.isAuthenticated() || firebaseCurrentUser)
  // ) {
  //     return next();
  // }
  if (to.path === "/login" && store.state.auth.isUserLoggedIn()) {
    router.push('/');
  }
  // If auth required, check login. If login fails redirect to login page
  if (to.meta.authRequired) {
    if (!(store.state.auth.isUserLoggedIn())) {
      router.push({ path: '/login' })
    }
  }

  return next()
  // Specify the current path as the customState parameter, meaning it
  // will be returned to the application after auth
  // auth.login({ target: to.path });



})

export default router
