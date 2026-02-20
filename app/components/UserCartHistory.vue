<!-- src/components/OrderHistoryItem.vue -->
<script setup lang="ts">
import type { UserCart } from "../types";
import IconBox from "../components/IconBox.vue";

defineProps<{
  cart: UserCart;
}>();

defineEmits<{
  (e: "view-details", order: UserCart): void;
}>();
</script>

<template>
  <div
    class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-md"
  >
    <div
      class="bg-slate-50/50 px-6 py-4 flex items-center justify-between border-b border-slate-100"
    >
      <div class="flex items-center gap-4">
        <div
          class="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center"
        >
          <IconBox class="h-5 w-5" />
        </div>
        <div>
          <p class="text-xs font-bold text-slate-400 uppercase tracking-tighter">Order ID</p>
          <p class="text-sm font-bold text-slate-900">#ORD-{{ cart.id }}992</p>
        </div>
      </div>
      <div class="text-right">
        <p class="text-xs font-bold text-slate-400 uppercase tracking-tighter">Total Amount</p>
        <!-- <p class="text-sm font-bold text-emerald-600">${{ cart.discountedTotal.toFixed(2) }}</p> -->
      </div>
    </div>

    <div class="p-6">
      <div class="flex -space-x-3 mb-4">
        <!-- <div
          v-for="(p, idx) in cart.products.slice(0, 4)"
          :key="idx"
          class="h-10 w-10 rounded-full border-2 border-white bg-white overflow-hidden shadow-sm"
        >
          <img
            :src="p.thumbnail"
            :alt="p.title"
            class="h-full w-full object-cover"
          />
        </div> -->
        <div
          v-if="cart.totalProducts > 4"
          class="h-10 w-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-sm"
        >
          +{{ cart.totalProducts - 4 }}
        </div>
      </div>
      <div class="flex items-center justify-between">
        <p class="text-xs text-slate-500 font-medium">
          {{ cart.totalQuantity }} items • Status:
          <span class="text-emerald-500 font-bold">Delivered</span>
        </p>
        <button
          @click="$emit('view-details', cart)"
          class="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          View Details →
        </button>
      </div>
    </div>
  </div>
</template>
