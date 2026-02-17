/*=========================================================================================
  File Name: main.js
  Description: main vue(js) file
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/


import Vue from 'vue'
import App from './App.vue'

// Vuesax Component Framework
import Vuesax from 'vuesax'
import 'material-icons/iconfont/material-icons.css' //Material Icons
import 'vuesax/dist/vuesax.css'; // Vuesax
Vue.use(Vuesax)


// axios
import axios from "axios"
Vue.prototype.$http = axios


// Theme Configurations
import '../themeConfig.js'


// Globally Registered Components
import './globalComponents.js'

// Styles: SCSS
import './assets/scss/main.scss'


// Tailwind
import '@/assets/css/main.css'


// Vue Router
import router from './router'


// Vuex Store
import store from './store/store'

// VeeValidate
import VeeValidate from 'vee-validate'
Vue.use(VeeValidate)

import moment from 'moment'
Vue.use(moment)
// jQuery
import $ from 'jquery'

// Vuejs - Vue wrapper for hammerjs
import { VueHammer } from 'vue2-hammer'
Vue.use(VueHammer)


// PrismJS
import 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'


// Feather font icon
require('./assets/css/iconfont.css')

/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* add some free styles */
import { library } from '@fortawesome/fontawesome-svg-core'

// import { faStar } from '@fortawesome/free-solid-svg-icons'
// import { faStarRegular } from '@fortawesome/free-regular-svg-icons'
// import { faFontAwesome } from '@fortawesome/free-brands-svg-icons'
/* add each imported icon to the library */
// library.add(faStar);

// library.add(faStarRegular)
// library.add(faFontAwesome)

// Vue.component('font-awesome-icon', FontAwesomeIcon);


// Vue select css
// Note: In latest version you have to add it separately
// import 'vue-select/dist/vue-select.css';

import {configs} from '../config';
Vue.prototype.configs = configs

new Vue({
    router,
    store,
    render: h => h(App),
}).$mount('#app')
