<script setup lang="ts">
import type { Product } from "../types";
import IconMinus from "./IconMinus.vue";
import IconPlus from "./IconPlus.vue";

defineProps<{
  product: Product;
  quantity: number;
}>();

const emit = defineEmits<{
  (e: "update:quantity", delta: number): void;
}>();
</script>

<template>
  <div
    :class="[
      'flex items-center gap-6 p-6 transition-all',
      quantity === 0 ? 'bg-slate-50 opacity-60' : '',
    ]"
  >
    <div
      class="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-100"
    >
      <img
        :src="product.thumbnail"
        :alt="product.title"
        class="h-full w-full object-cover"
      />
      <div
        v-if="quantity === 0"
        class="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[1px]"
      >
        <span class="text-[10px] font-bold text-slate-500 uppercase">Waitlist</span>
      </div>
    </div>

    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between">
        <div>
          <h3 class="text-sm font-bold text-slate-900 truncate">{{ product.title }}</h3>
          <p class="text-xs text-slate-500 mt-0.5">{{ product.category }}</p>
        </div>
        <p class="text-sm font-bold text-slate-900">${{ (product.price * quantity).toFixed(2) }}</p>
      </div>

      <div class="mt-4 flex items-center justify-between">
        <div class="flex items-center gap-1 rounded-lg border border-slate-200 p-1">
          <button
            :disabled="quantity === 0"
            class="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-600 disabled:opacity-30"
            @click="emit('update:quantity', quantity - 1)"
          >
            <IconMinus class="h-4 w-4" />
          </button>

          <span class="w-8 text-center text-sm font-bold text-slate-900">{{ quantity }}</span>

          <button
            class="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-600"
            @click="emit('update:quantity', quantity + 1)"
          >
            <IconPlus class="h-4 w-4" />
          </button>
        </div>
        <div class="text-[10px] font-medium text-slate-400">${{ product.price }} per unit</div>
      </div>
    </div>
  </div>
</template>
