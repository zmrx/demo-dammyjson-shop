<script setup lang="ts">
import AppWrapper from "~/components/AppWrapper.vue";
const currentYear = computed(() => new Date().getFullYear());
</script>

<template>
  <footer class="border-t border-slate-200 bg-white">
    <AppWrapper>
      <div class="text-center text-slate-500 text-sm py-12">
        <p>© {{ currentYear }} dammy shop Demo. All rights reserved.</p>
      </div>
    </AppWrapper>
  </footer>
</template>
