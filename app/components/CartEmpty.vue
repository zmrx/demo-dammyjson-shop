<script setup lang="ts">
import IconCart from "./IconCart.vue";
</script>

<template>
  <div class="rounded-3xl bg-slate-50 p-12 text-center border border-dashed border-slate-200">
    <div
      class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 mb-4"
    >
      <IconCart class="h-8 w-8" />
    </div>

    <h3 class="text-lg font-bold text-slate-900">Cart is empty</h3>

    <p class="mt-2 text-slate-600">Looks like you haven't added anything yet.</p>

    <slot />
  </div>
</template>
