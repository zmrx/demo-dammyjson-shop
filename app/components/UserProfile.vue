<script setup lang="ts">
import { ref } from "vue";
import type { User, UserCart } from "../types";
import IconBox from "./IconBox.vue";
import IconClose from "./IconClose.vue";

interface Props {
  user: User | null;
  orders: UserCart[];
  loading: boolean;
}

interface Emits {
  (e: "product-click", id: number): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const selectedOrder = ref<UserCart | null>(null);

const handleProductClick = (id: number) => {
  emit("product-click", id);
};

const closeModal = () => {
  selectedOrder.value = null;
};
</script>

<template>
  <!-- Loading Skeleton -->
  <div
    v-if="loading"
    class="mx-auto max-w-4xl px-4 py-12 animate-pulse"
  >
    <div class="h-48 w-full bg-slate-200 rounded-3xl mb-8" />
    <div class="space-y-4">
      <div class="h-8 w-1/3 bg-slate-200 rounded-lg" />
      <div class="h-32 w-full bg-slate-200 rounded-lg" />
      <div class="h-32 w-full bg-slate-200 rounded-lg" />
    </div>
  </div>

  <!-- User Not Found -->
  <div
    v-else-if="!user"
    class="mx-auto max-w-4xl px-4 py-20 text-center"
  >
    <p class="text-slate-500 font-medium">User profile not found.</p>
  </div>

  <!-- Main Content -->
  <div
    v-else
    class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8"
  >
    <!-- Header Profile Section -->
    <div
      class="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm mb-10"
    >
      <div class="h-32 nuxt-gradient opacity-10" />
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
            <div class="h-2 w-2 rounded-full bg-white animate-pulse" />
          </div>
        </div>
        <div class="flex-1 pb-2">
          <h1 class="text-3xl font-bold text-slate-900">
            {{ user.firstName }} {{ user.lastName }}
          </h1>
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
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            Location
          </p>
          <p class="text-sm font-semibold text-slate-700">
            {{ user.address.city }}, {{ user.address.state }}
          </p>
        </div>
      </div>
    </div>

    <!-- Order History -->
    <div>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-slate-900 tracking-tight">Order History</h2>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500"
          >{{ orders.length }} Orders</span
        >
      </div>

      <div class="space-y-4">
        <div
          v-for="order in orders"
          :key="order.id"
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
                <p class="text-sm font-bold text-slate-900">#ORD-{{ order.id }}992</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                Total Amount
              </p>
              <p class="text-sm font-bold text-emerald-600">
                ${{ order.discountedTotal.toFixed(2) }}
              </p>
            </div>
          </div>

          <div class="p-6">
            <div class="flex -space-x-3 mb-4">
              <div
                v-for="(p, idx) in order.products.slice(0, 4)"
                :key="idx"
                class="h-10 w-10 rounded-full border-2 border-white bg-white overflow-hidden shadow-sm"
              >
                <img
                  :src="p.thumbnail"
                  :alt="p.title"
                  class="h-full w-full object-cover"
                />
              </div>
              <div
                v-if="order.totalProducts > 4"
                class="h-10 w-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-sm"
              >
                +{{ order.totalProducts - 4 }}
              </div>
            </div>
            <div class="flex items-center justify-between">
              <p class="text-xs text-slate-500 font-medium">
                {{ order.totalQuantity }} items • Status:
                <span class="text-emerald-500 font-bold">Delivered</span>
              </p>
              <button
                class="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                @click="selectedOrder = order"
              >
                View Details →
              </button>
            </div>
          </div>
        </div>

        <div
          v-if="orders.length === 0"
          class="rounded-3xl bg-slate-50 p-12 text-center border border-dashed border-slate-200"
        >
          <p class="text-slate-500 font-medium">No previous orders found.</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Order Detail Modal -->
  <Teleport to="body">
    <div
      v-if="selectedOrder"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      <div
        class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        @click="closeModal"
      />
      <div
        class="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-[32px] bg-white shadow-2xl flex flex-col"
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 p-6 sm:p-8 bg-slate-50/50"
        >
          <div>
            <h3 class="text-xl font-bold text-slate-900">Order Details</h3>
            <p class="text-sm text-slate-500 mt-0.5">#ORD-{{ selectedOrder.id }}992 • Delivered</p>
          </div>
          <button
            class="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors shadow-sm"
            @click="closeModal"
          >
            <IconClose class="h-5 w-5" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <div class="space-y-4">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest">Products</h4>
            <div class="space-y-3">
              <button
                v-for="product in selectedOrder.products"
                :key="product.id"
                class="flex w-full items-center gap-4 p-3 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md hover:ring-1 hover:ring-slate-100 transition-all text-left group"
                @click="handleProductClick(product.id)"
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
                <span class="font-semibold text-slate-900"
                  >${{ selectedOrder.total.toFixed(2) }}</span
                >
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Savings</span>
                <span class="font-semibold text-emerald-600"
                  >-${{ (selectedOrder.total - selectedOrder.discountedTotal).toFixed(2) }}</span
                >
              </div>
              <div class="flex justify-between pt-2 border-t border-slate-100">
                <span class="font-bold text-slate-900">Total Paid</span>
                <span class="text-lg font-bold text-emerald-600"
                  >${{ selectedOrder.discountedTotal.toFixed(2) }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 sm:p-8 border-t border-slate-100 bg-slate-50/50">
          <button
            class="w-full rounded-2xl bg-slate-900 py-4 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
            @click="closeModal"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
