<!-- =========================================================================================
	File Name: App.vue
	Description: Main vue file - APP
	----------------------------------------------------------------------------------------
	Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
	Author: Pixinvent
	Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->


<template>
	<div id="app" :class="vueAppClasses">
		<router-view @setAppClasses="setAppClasses" />
	</div>
</template>

<script>
import themeConfig from '@/../themeConfig.js'
import Pusher from 'pusher-js'

export default {
  data() {
    return {
      vueAppClasses: [],
    }
  },
  watch: {
    '$store.state.theme'(val) {
      this.toggleClassInBody(val)
    },
    '$vs.rtl'(val) {
      document.documentElement.setAttribute("dir", val ? "rtl" : "ltr")
    },
    $route: {
        immediate: true,
        handler(to, from) {
            document.title = to.meta.pageTitle || 'MePlanet';
        }
    },
  },
  methods: {
    subscribe () {
      //2f9a7e1dde5d9822b34b
      let pusher = new Pusher('876202118a32ab9fd476', { broadcaster: 'pusher', cluster: 'ap2', encrypted: true })
      var channel = pusher.subscribe('user.'+this.$store.state.AppActiveUser.id)
      // console.log('notification'+this.$store.state.AppActiveUser.id)
      channel.bind('user.'+this.$store.state.AppActiveUser.id, data => {
        console.log(data);
        if(data.booking){
          let booking = data.booking;
           if(booking.status_id == 1 && booking.booking_cancel_request == 0){
              var title = 'Booking Created';
           }
            else if(booking.status_id == 1 && booking.booking_cancel_request == 1){
              var title = 'Booking Cancel Request';
            }
           else
           {
              var title = 'Booking updated';
           }
          //  if(booking.status_id ==1 ){
          //     var title = 'Booking Created';
          //  }
          //  else
          //  {
          //     var title = 'Booking updated';
          //  }
        }
        this.$store.dispatch('getAllNotifications');
        this.$vs.notify({
          time: 10000,
          title: title,
          text: data.message,
          iconPack: 'feather',
          icon: 'icon-alert-circle',
          color: 'primary'
        })
      })
    },
    toggleClassInBody(className) {
      if (className == 'dark') {
        if (document.body.className.match('theme-semi-dark')) document.body.classList.remove('theme-semi-dark')
        document.body.classList.add('theme-dark')
      }
      else if (className == 'semi-dark') {
        if (document.body.className.match('theme-dark')) document.body.classList.remove('theme-dark')
        document.body.classList.add('theme-semi-dark')
      }
      else {
        if (document.body.className.match('theme-dark'))      document.body.classList.remove('theme-dark')
        if (document.body.className.match('theme-semi-dark')) document.body.classList.remove('theme-semi-dark')
      }
    },
    setAppClasses(classesStr) {
      this.vueAppClasses.push(classesStr)
    },
    handleWindowResize() {
      this.$store.commit('UPDATE_WINDOW_WIDTH', window.innerWidth)

      // Set --vh property
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    },
    handleScroll() {
      this.$store.commit('UPDATE_WINDOW_SCROLL_Y', window.scrollY)
    }
  },
  mounted() {
    this.subscribe()
    this.toggleClassInBody(themeConfig.theme)
    this.$store.commit('UPDATE_WINDOW_WIDTH', window.innerWidth)

    let vh = window.innerHeight * 0.01;
    // Then we set the value in the --vh custom property to the root of the document
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    //this.$store.state.AppActiveUser = JSON.parse(sessionStorage.getItem("userInfo")) || false;
  },
  async created() {
    //Vue.prototype.$vs = this.$vs;
    let dir = this.$vs.rtl ? "rtl" : "ltr"
    document.documentElement.setAttribute("dir", dir) 
  
    window.addEventListener('resize', this.handleWindowResize)
    window.addEventListener('scroll', this.handleScroll)

    // // Read sessionStorage on page load
     // if (sessionStorage.getItem('userinfo')) {
     //   this.$store.state.AppActiveUser.replaceState(Object.assign({}, this.$store.state.AppActiveUser, JSON.parse(sessionStorage.getItem('userinfo'))))
     // }
    // // Save the store to sessionStorage when the page is refreshed
    // window.addEventListener('beforeunload', () => {
    //   sessionStorage.setItem('userinfo', JSON.stringify(this.$store.state.AppActiveUser))
    // })

  },
  destroyed() {
    window.removeEventListener('resize', this.handleWindowResize)
    window.removeEventListener('scroll', this.handleScroll)
  },
}

</script>
