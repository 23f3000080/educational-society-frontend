<template>
  <div class="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">
    <Nav />
    <div class="pt-20">
      <Breadcrumbs v-if="$route.path !== '/'" />
      <router-view />
    </div>
    <GoogleLoginDialog />
  </div>
</template>

<script setup>
import Nav from "../base/Nav.vue"
import GoogleLoginDialog from "../base/GoogleLoginDialog.vue"
import Breadcrumbs from "../base/Breadcrumbs.vue"
</script>
