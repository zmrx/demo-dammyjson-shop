<script lang="ts" setup>
import { userGetPath, userCartGetPath } from "~/api/users";
import type { User, UserCart } from "~/types";

const { data: user, pending } = await useFetch<User>(() => userGetPath(6));
const {
  data: carts,
  // pending: cartsPending,
  // error: cartsError,
} = await useFetch<{ carts: UserCart[] }>(() => userCartGetPath(6));

const selectedOrder = ref<UserCart | null>(null);

const handleViewDetails = (order: UserCart) => {
  selectedOrder.value = order;
};

const handleCloseModal = () => {
  selectedOrder.value = null;
};

const handleProductClick = () => {
  console.log("handleProductClick");
};
</script>

<template>
  <div
    v-if="pending"
    className="mx-auto max-w-4xl px-4 py-12 animate-pulse"
  >
    <div className="h-48 w-full bg-slate-200 rounded-3xl mb-8"></div>
    <div className="space-y-4">
      <div className="h-8 w-1/3 bg-slate-200 rounded-lg"></div>
      <div className="h-32 w-full bg-slate-200 rounded-lg"></div>
      <div className="h-32 w-full bg-slate-200 rounded-lg"></div>
    </div>
  </div>

  <div
    v-else-if="!user"
    className="mx-auto max-w-4xl px-4 py-20 text-center"
  >
    <p className="text-slate-500 font-medium">User profile not found.</p>
  </div>

  <!-- Main Content -->
  <div
    v-else
    class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8"
  >
    <UserProfileHeader :user="user" />

    <!-- Order History -->
    <div v-if="carts && carts">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-slate-900 tracking-tight">Order History</h2>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
          {{ carts.carts.length }} Orders
        </span>
      </div>

      <div class="space-y-4">
        <UserCartHistory
          v-for="cart in carts.carts"
          :key="cart.id"
          :cart="cart"
          @view-details="handleViewDetails"
        />

        <div
          v-if="carts.carts.length === 0"
          class="rounded-3xl bg-slate-50 p-12 text-center border border-dashed border-slate-200"
        >
          <p class="text-slate-500 font-medium">No previous orders found.</p>
        </div>
      </div>
    </div>

    <!-- Order Detail Modal -->
    <CartHistoryModal
      :order="selectedOrder"
      @close="handleCloseModal"
      @product-click="handleProductClick"
    />
  </div>
</template>
