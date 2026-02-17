/*=========================================================================================
  File Name: moduleAuthState.js
  Description: Auth Module State
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

import store from "./../store.js"

export default {
  isUserLoggedIn: (state) => {
    let isAuthenticated = false
      //console.log(localStorage.getItem('userInfo'));
     if (localStorage.getItem('userInfo')) isAuthenticated = true
     else isAuthenticated = false

    return localStorage.getItem('userInfo') && isAuthenticated
  }
}
