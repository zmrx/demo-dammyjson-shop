<script setup lang="ts">
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
</script>

<template>
  <div className="flex flex-col min-h-screen">
    <NuxtRouteAnnouncer />

    <AppHeader />

    <main class="app__main">
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>

<style src="~/assets/css/main.css"></style>

<style>
.app {
  display: flex;
}

.app__main {
  flex: 1;
}
</style>
