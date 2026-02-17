/*=========================================================================================
  File Name: moduleAuthActions.js
  Description: Auth Module Actions
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/


import router from '@/router'
import axios from './../../axios.js'
import store from './../store.js'
import Vue from 'vue'

export default {
  loginAttempt ({ dispatch }, payload) {

    // New payload for login action
    const newPayload = {
      userDetails: payload.userDetails,
      notify: payload.notify,
      closeAnimation: payload.closeAnimation
    }

    // If remember_me is enabled change firebase Persistence
    if (!payload.checkbox_remember_me) {

      dispatch('login', newPayload)
    } else {
      // Try to login
      dispatch('login', newPayload)
    }
  },
  login ({ commit, state, dispatch }, payload) {
    return new Promise((resolve, reject) => {
    //console.log(payload)
    // If user is already logged in notify and exit
      if (state.isUserLoggedIn()) {
        // Close animation if passed as payload
        if (payload.closeAnimation) payload.closeAnimation()

        payload.notify({
          title: 'Login Attempt',
          text: 'You are already logged in!',
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'warning'
        })

        return false
      }

      // Try to sigin
      axios.get('/api/login_user?phone='+payload.email+'&password='+btoa(payload.password)+'&is_admin=1', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        }
      })
      .then((result) => {
        resolve(result)
        if(result.data.success){
          commit('UPDATE_USER_INFO', result.data.data, {root: true})
          let role_id = result.data.data.role_id
          axios.get('/api/get_role_permission?id='+role_id, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : "Bearer "+store.state.authToken
            }
          })
          .then((result) => {
            resolve(result)
            commit('UPDATE_USER_ROLE', result.data.data, {root: true})
          }, (err) => {
            reject(err)
          })
          router.push(router.currentRoute.query.to || '/')
        }
        
        
      }, (err) => {
        reject(err)
      })
    })
  },

  updateUsername ({ commit }, payload) {
    payload.user.updateProfile({
      displayName: payload.displayName
    }).then(() => {

      // If username update is success
      // update in localstorage
      const newUserData = Object.assign({}, payload.user.providerData[0])
      newUserData.displayName = payload.displayName
      commit('UPDATE_USER_INFO', newUserData, {root: true})

      // If reload is required to get fresh data after update
      // Reload current page
      //if (payload.isReloadRequired) {
        router.push(router.currentRoute.query.to || '/')
      //}
    }).catch((err) => {
      payload.notify({
        time: 8800,
        title: 'Error',
        text: err.message,
        iconPack: 'feather',
        icon: 'icon-alert-circle',
        color: 'danger'
      })
    })
  },
  isAuthenticated () {
    // return (
    //   new Date(Date.now()) < new Date(localStorage.getItem(tokenExpiryKey)) &&
    //       localStorage.getItem(localStorageKey) === 'true'
    // )
    return false;
  },
  logout ({ commit }) {
    localStorage.removeItem('userInfo')
    localStorage.removeItem('userRole')
    commit('USER_LOGOUT', "logout", {root: true})
    router.push('/login')
  }
}
