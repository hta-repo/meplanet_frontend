<template>
  <div class="the-navbar__user-meta flex items-center" v-if="activeUserInfo.full_name">

    <div class="text-right leading-tight hidden sm:block">
      <p class="font-semibold">{{ activeUserInfo.full_name }}</p>
      <small>Available</small>
    </div>

    <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">

      <div class="con-img ml-3" v-if="activeUserInfo.profile_picture">
        <img v-if="activeUserInfo.full_name" key="onlineImg" :src="profile_picture(activeUserInfo.profile_picture)" alt="user-img" width="40" height="40" class="rounded-full shadow-md cursor-pointer block" />
      </div>
      <div class="con-img ml-3" v-else>
        <img v-if="activeUserInfo.full_name" key="onlineImg" src="./../../../../../public/profile.png" width="40" height="40" alt="user-img" class="rounded-full shadow-md cursor-pointer block" />
      </div>

      <vs-dropdown-menu class="vx-navbar-dropdown">
        <ul style="min-width: 9rem">

          <!-- <vs-divider class="m-1" /> -->

          <li
            class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
            @click="logout">
            <feather-icon icon="LogOutIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Logout</span>
          </li>
        </ul>
      </vs-dropdown-menu>
    </vs-dropdown>
  </div>
</template>

<script>
export default {
  data() {
    return {
      image_url : this.configs.$IMG_BASE_URL
    }
  },
  computed: {
    activeUserInfo() {
      return this.$store.state.AppActiveUser
    }
  },
  methods: {
    logout() {
        this.$store.dispatch('auth/logout')
    },
    profile_picture(url){
      return "http://157.245.109.159/backend/storage/users/"+url;
    }
  }
}
</script>
