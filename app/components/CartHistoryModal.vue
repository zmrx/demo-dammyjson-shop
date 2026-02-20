<!-- src/components/OrderDetailModal.vue -->
<script setup lang="ts">
import type { UserCart } from "../types";
import IconClose from "../components/IconClose.vue";

defineProps<{
  order: UserCart | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "product-click", id: number): void;
}>();

const handleClose = () => emit("close");
const handleProductClick = (id: number) => emit("product-click", id);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="order"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      <div
        class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        @click="handleClose"
      ></div>
      <div
        class="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-[32px] bg-white shadow-2xl flex flex-col"
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 p-6 sm:p-8 bg-slate-50/50"
        >
          <div>
            <h3 class="text-xl font-bold text-slate-900">Order Details</h3>
            <p class="text-sm text-slate-500 mt-0.5">#ORD-{{ order.id }}992 • Delivered</p>
          </div>
          <button
            @click="handleClose"
            class="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors shadow-sm"
          >
            <IconClose class="h-5 w-5" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <div class="space-y-4">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest">Products</h4>
            <div class="space-y-3">
              <button
                v-for="product in order.products"
                :key="product.id"
                @click="handleProductClick(product.id)"
                class="flex w-full items-center gap-4 p-3 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md hover:ring-1 hover:ring-slate-100 transition-all text-left group"
              >
                <div
                  class="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <img
                    :src="product.thumbnail"
                    :alt="product.title"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div class="flex-1 min-w-0">
                  <p
                    class="text-sm font-bold text-slate-900 group-hover:text-emerald-600 truncate transition-colors"
                  >
                    {{ product.title }}
                  </p>
                  <p class="text-xs text-slate-500 mt-0.5">
                    Qty: {{ product.quantity }} • ${{ product.price }} each
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-bold text-slate-900">${{ product.total.toFixed(2) }}</p>
                </div>
              </button>
            </div>
          </div>

          <div class="pt-6 border-t border-slate-100 space-y-4">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Order Summary
            </h4>
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Subtotal</span>
                <span class="font-semibold text-slate-900">${{ order.total.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Savings</span>
                <span class="font-semibold text-emerald-600"
                  >-${{ (order.total - order.discountedTotal).toFixed(2) }}</span
                >
              </div>
              <div class="flex justify-between pt-2 border-t border-slate-100">
                <span class="font-bold text-slate-900">Total Paid</span>
                <span class="text-lg font-bold text-emerald-600">
                  ${{ order.discountedTotal.toFixed(2) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 sm:p-8 border-t border-slate-100 bg-slate-50/50">
          <button
            @click="handleClose"
            class="w-full rounded-2xl bg-slate-900 py-4 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
