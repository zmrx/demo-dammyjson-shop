<!-- src/components/UserProfileHeader.vue -->
<script setup lang="ts">
import type { User } from "../types";

defineProps<{
  user: User;
}>();
</script>

<template>
  <div
    class="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm mb-10"
  >
    <div class="h-32 nuxt-gradient opacity-10"></div>
    <div class="px-8 pb-8 flex flex-col sm:flex-row items-end gap-6 -mt-12">
      <div class="relative">
        <div
          class="h-32 w-32 rounded-3xl border-4 border-white bg-slate-100 overflow-hidden shadow-xl"
        >
          <img
            :src="user.image"
            :alt="user.firstName"
            class="h-full w-full object-cover"
          />
        </div>
        <div
          class="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center"
        >
          <div class="h-2 w-2 rounded-full bg-white animate-pulse"></div>
        </div>
      </div>
      <div class="flex-1 pb-2">
        <h1 class="text-3xl font-bold text-slate-900">{{ user.firstName }} {{ user.lastName }}</h1>
        <p class="text-slate-500 font-medium">
          @{{ user.username }} • {{ user.company.title }} at {{ user.company.name }}
        </p>
      </div>
    </div>

    <div
      class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 border-t border-slate-100"
    >
      <div class="p-6">
        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
        <p class="text-sm font-semibold text-slate-700">{{ user.email }}</p>
      </div>
      <div class="p-6">
        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Phone</p>
        <p class="text-sm font-semibold text-slate-700">{{ user.phone }}</p>
      </div>
      <div class="p-6">
        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
        <p class="text-sm font-semibold text-slate-700">
          {{ user.address.city }}, {{ user.address.state }}
        </p>
      </div>
    </div>
  </div>
</template>
