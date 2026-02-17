/*=========================================================================================
  File Name: sidebarItems.js
  Description: Sidebar Items list. Add / Remove menu items from here.
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/
// import store from './../../../store/store.js'

export default [
  
  {
    header: 'Dashboard',
    icon: 'LayersIcon',
    i18n: 'Dashboard',
    items: [
      {
        url: "/",
        name: "Home",
        slug: "home",
        icon: "HomeIcon",
        isPermission: "home_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/chart-stats",
        name: "Statistics",
        slug: "statistics",
        icon: "PieChartIcon",
        isPermission: "statistics_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/expense-report",
        name: "Expense Report",
        slug: "expense",
        icon: "PieChartIcon",
        isPermission: "expense_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/all_users_booking",
        name: "All Users Booking",
        slug: "all_users_booking",
        icon: "UsersIcon",
        isPermission: "all_users_booking_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/invoices_dashboard",
        name: "Invoice Dashboard",
        slug: "invoice_dashboard",
        icon: "FileIcon",
        isPermission: "invoice_dashboard_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/user_activation_dashboard",
        name: "User Activation Dashboard",
        slug: "user_activation_dashboard",
        icon: "UsersIcon",
        isPermission: "user_activation_dashboard_enable",
        //isDisabled: !store.state.AppUserRole.home_view && store.state.AppActiveUser.role_id != 1,
      }
      
    ]
  },
  {
    header: 'General',
    icon: 'LayersIcon',
    i18n: 'General',
    items: [
      {
        url: "/slider-images",
        name: "Slider Images",
        slug: "slider_image",
        icon: "ImageIcon",
        isPermission: "slider_image_enable",
        //isDisabled: !store.state.AppUserRole.slider_image_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/categories",
        name: "Categories",
        slug: "category",
        icon: "GridIcon",
        isPermission: "category_enable",
        //isDisabled: !store.state.AppUserRole.category_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/sub-categories",
        name: "Sub Categories",
        slug: "sub_category",
        icon: "GridIcon",
        isPermission: "sub_category_enable",
        //isDisabled: !store.state.AppUserRole.sub_category_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/unit-of-measurement",
        name: "Unit of Measurement",
        slug: "unit_of_measurement",
        icon: "ThermometerIcon",
        isPermission: "unit_of_measurement_enable",
        //isDisabled: !store.state.AppUserRole.unit_of_measurement_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/area",
        name: "Area",
        slug: "area",
        icon: "SquareIcon",
        isPermission: "area_enable",
        //isDisabled: !store.state.AppUserRole.area_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/services",
        name: "Services",
        slug: "service",
        icon: "SettingsIcon",
        isPermission: "service_enable",
        //isDisabled: !store.state.AppUserRole.service_enable && store.state.AppActiveUser.role_id != 1,
      }
    ]
  },
  {
    header: 'Booking & Order',
    icon:'LayersIcon',
    i18n: 'Booking & Order',
    items:[
      // {
      //   url: "/queries",
      //   name: "Custom Query",
      //   slug: "query",
      //   icon: "HelpCircleIcon",
      //   isPermission: "query_enable",
      //   //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      // },
      {
        url: "/booking",
        name: "Booking",
        slug: "booking",
        icon: "CalendarIcon",
        isPermission: "booking_enable",
        //isDisabled: !store.state.AppUserRole.booking_enable && store.state.AppActiveUser.role_id != 1,
      },
      // {
      //   url: "/orders",
      //   name: "Orders",
      //   slug: "order",
      //   icon: "ListIcon",
      //   isPermission: "order_enable",
      //   //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      // }
    ]
  },
  {
    header: 'Reporting',
    icon:'LayersIcon',
    i18n: 'Booking & Order',
    items:[
      {
        url: "/zone_wise_report",
        name: "Zone wise weekly summary",
        slug: "zone_wise_report",
        icon: "FileIcon",
        isPermission: "zone_wise_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      // {
      //   url: "/category_wise_report",
      //   name: "Category wise summary",
      //   slug: "category_wise_report",
      //   icon: "FileIcon",
      //   isPermission: "category_wise_report_enable",
      //   //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      // },
      {
        url: "/tech_wise_report",
        name: "Technician wise weekly summary",
        slug: "tech_wise_report",
        icon: "FileIcon",
        isPermission: "tech_wise_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/top_3_tech_wise_report",
        name: "Top three performers of the week",
        slug: "top_3_tech_wise_report",
        icon: "FileIcon",
        isPermission: "top_3_tech_wise_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/worst_3_tech_wise_report",
        name: "Worst three performers of the week",
        slug: "worst_3_tech_wise_report",
        icon: "FileIcon",
        isPermission: "worst_3_tech_wise_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/weekly_summary_efficiency_report",
        name: "Weekly summary of efficiency report",
        slug: "weekly_summary_efficiency_report",
        icon: "FileIcon",
        isPermission: "weekly_summary_efficiency_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/job_detail_report",
        name: "Jobs Detail Report",
        slug: "job_detail_report",
        icon: "FileIcon",
        isPermission: "job_detail_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/warranty_claims_report",
        name: "Warranty Claims Report",
        slug: "warranty_claims_report",
        icon: "FileIcon",
        isPermission: "warranty_claims_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/vendor_wise_report",
        name: "Vendor Wise Report",
        slug: "vendor_wise_report",
        icon: "FileIcon",
        isPermission: "vendor_wise_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/fin_bund_report",
        name: "Financial Bundle Report",
        slug: "fin_bund_report",
        icon: "FileIcon",
        isPermission: "fin_bund_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      // {
      //   url: "/orders",
      //   name: "Orders",
      //   slug: "order",
      //   icon: "ListIcon",
      //   isPermission: "order_enable",
      //   //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      // }
      {
        url: "/ledger_report",
        name: "Ledger Report",
        slug: "ledger_report",
        icon: "FileIcon",
        isPermission: "ledger_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/vendor_wise_product_report",
        name: "Vendor Wise products Report",
        slug: "vendor_wise_product_report",
        icon: "FileIcon",
        isPermission: "vendor_wise_product_report_enable",
        //isDisabled: !store.state.AppUserRole.query_enable && store.state.AppActiveUser.role_id != 1,
      },
    ]
  },  
  // {
  //   header: 'Invoices & Reporting',
  //   icon:'LayersIcon',
  //   i18n: 'Invoices & Reporting',
  //   items:[
  //     {
  //       url: "/invoices",
  //       name: "Invoices",
  //       slug: "invoice",
  //       icon: "FileIcon",
  //       isPermission: "invoice_enable",
  //       //isDisabled: !store.state.AppUserRole.invoice_enable && store.state.AppActiveUser.role_id != 1,
  //     },
  //     {
  //       url: "/reporting",
  //       name: "Reporting",
  //       slug: "reporting",
  //       icon: "FileIcon",
  //       isPermission: "reporting_enable",
  //       //isDisabled: !store.state.AppUserRole.reporting_enable && store.state.AppActiveUser.role_id != 1,
  //     }
  //   ]
  // },  

  {
    header: ' Area Management',
    icon:'LayersIcon',
    i18n: ' Area Management',
    items:[
      {
        url: '/countries',
        name: "Country",
        slug: "country",
        icon: "FlagIcon",
        isPermission: "country_enable",
        //isDisabled: !store.state.AppUserRole.booking_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/provinces",
        name: "Province",
        slug: "province",
        icon: "FlagIcon",
        isPermission: "province_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/cities",
        name: "City",
        slug: "city",
        icon: "FlagIcon",
        isPermission: "city_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/zone-types",
        name: "Zone Type",
        slug: "zone_type",
        icon: "FlagIcon",
        isPermission: "zone_type_enable",
      },
      {
        url: "/zones",
        name: "Zones",
        slug: "zone",
        icon: "FlagIcon",
        isPermission: "zone_enable",
      },
      {
        url: "/zone_group",
        name: "Zone Group",
        slug: "zone_group",
        icon: "FlagIcon",
        isPermission: "zone_group_enable",
      }
    ]
  },
  
  {
    header: ' Belogings',
    icon:'LayersIcon',
    i18n: ' Belogings',
    items:[
      {
        url: "/manufacturers",
        name: "Manufacturers",
        slug: "manufacturer",
        icon: "BoxIcon",
        isPermission: "manufacturer_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/asset_types",
        name: "Asset Types",
        slug: "asset_type",
        icon: "BriefcaseIcon",
        isPermission: "asset_type_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/assets",
        name: "Assets",
        slug: "asset",
        icon: "BriefcaseIcon",
        isPermission: "asset_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/vehicle_types",
        name: "Vehicle Types",
        slug: "vehicle_type",
        icon: "NavigationIcon",
        isPermission: "vehicle_type_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/vehicles",
        name: "Vehicles",
        slug: "vehicle",
        icon: "NavigationIcon",
        isPermission: "vehicle_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/veh_maintain_modes",
        name: "Vehicles Maintain Mode",
        slug: "veh_maintain_mode",
        icon: "NavigationIcon",
        isPermission: "veh_maintain_mode_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/tool_types",
        name: "Tool Types",
        slug: "tool_type",
        icon: "ToolIcon",
        isPermission: "tool_type_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/tools",
        name: "Tools",
        slug: "tool",
        icon: "ToolIcon",
        isPermission: "tool_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/toolkit_types",
        name: "Toolkit Types",
        slug: "toolkit_type",
        icon: "BriefcaseIcon",
        isPermission: "toolkit_type_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/toolkits",
        name: "Toolkits",
        slug: "toolkit",
        icon: "BriefcaseIcon",
        isPermission: "toolkit_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/assignment_report",
        name: "User Assignment Report",
        slug: "assignment_report",
        icon: "FileIcon",
        isPermission: "assignment_report_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
    ]
  }, 
  
  {
    header: 'Vendors & Products',
    icon:'LayersIcon',
    i18n: 'Vendors & Products',
    items:[
      {
        url: "/vendor_types",
        name: "Vendor Types",
        slug: "vendor_type",
        icon: "UserPlusIcon",
        isPermission: "vendor_type_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/vendors",
        name: "Vendors",
        slug: "vendor",
        icon: "UserPlusIcon",
        isPermission: "vendor_enable",
        //isDisabled: !store.state.AppUserRole.order_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/product-type",
        name: "Product Type",
        slug: "product_type",
        icon: "ShoppingBagIcon",
        isPermission: "product_type_enable",
      },
      {
        url: "/product-inventory",
        name: "Product Inventory",
        slug: "product_inventory",
        icon: "ShoppingBagIcon",
        isPermission: "product_inventory_enable",
      }
    ]
  },

  {
    header: 'Staff Management',
    icon:'LayersIcon',
    i18n: 'Staff Management',
    items:[
    {
        url: "/technician_profile",
        name: "Technician Profile",
        slug: "technician_profile",
        icon: "UserCheckIcon",
        isPermission: "technician_profile_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/staff_profile",
        name: "Staff Profile",
        slug: "staff_profile",
        icon: "UserCheckIcon",
        isPermission: "staff_profile_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/designation",
        name: "Designation",
        slug: "designation",
        icon: "AnchorIcon",
        isPermission: "designation_enable",
        //isDisabled: !store.state.AppUserRole.team_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/tech_partner",
        name: "Tech Partner",
        slug: "tech_partner",
        icon: "GitBranchIcon",
        isPermission: "tech_partner_enable",
        //isDisabled: !store.state.AppUserRole.team_enable && store.state.AppActiveUser.role_id != 1,
      }
    ]
  },

  {
    header: 'Role & Permissions',
    icon:'LayersIcon',
    i18n: 'Role & Permissions',
    items:[
    {
        url: "/users",
        name: "Users Management",
        slug: "user",
        icon: "UsersIcon",
        isPermission: "user_enable",
        //isDisabled: !store.state.AppUserRole.user_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/system-configuration",
        name: "System Configuration",
        slug: "system_configuration",
        icon: "SlidersIcon",
        isPermission: "system_configuration_enable",
        //isDisabled: !store.state.AppUserRole.system_configuration_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/departments",
        name: "Department",
        slug: "department",
        icon: "FolderPlusIcon",
        isPermission: "department_enable",
        //isDisabled: !store.state.AppUserRole.department_enable && store.state.AppActiveUser.role_id != 1,
      },
      // {
      //   url: "/teams",
      //   name: "Team",
      //   slug: "team",
      //   icon: "UsersIcon",
      //   isPermission: "team_enable",
      //   //isDisabled: !store.state.AppUserRole.team_enable && store.state.AppActiveUser.role_id != 1,
      // },
      {
        url: "/notifications",
        name: "Notification",
        slug: "notification",
        icon: "BellIcon",
        isPermission: "notification_enable",
        //isDisabled: !store.state.AppUserRole.notification_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/modules",
        name: "Modules Management",
        slug: "module",
        icon: "ListIcon",
        isPermission: "module_enable",
        //isDisabled: !store.state.AppUserRole.module_enable && store.state.AppActiveUser.role_id != 1,
      },
      {
        url: "/role-permissions",
        name: "Role & Permissions Management",
        slug: "role_permission",
        icon: "KeyIcon",
        isPermission: "role_permission_enable",
        //isDisabled: !store.state.AppUserRole.role_permission_enable && store.state.AppActiveUser.role_id != 1,
      }
    ]
  }
]
