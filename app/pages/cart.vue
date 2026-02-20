<!-- src/components/Cart.vue -->
<script setup lang="ts">
import IconChevronLeft from "../components/IconChevronLeft.vue";
import CartEmpty from "../components/CartEmpty.vue";
import CartProductItem from "../components/CartProductItem.vue";
import { useCart } from "../stores/useCart";

const cart = useCart();

const checkoutButtonIsDisabled = computed(() => cart.priceTotal === 0);
const handlePlaceOrder = () => {
  console.log("заказ оформлен");
};
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between mb-8">
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors group"
      >
        <IconChevronLeft class="h-5 w-5 transition-transform group-hover:-translate-x-1" />
        Continue Shopping
      </NuxtLink>
      <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Your Cart</h1>
    </div>

    <CartEmpty v-if="cart.state.length === 0">
      <template #action>
        <NuxtLink
          to="/"
          class="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-500 transition-colors"
        >
          Browse Products
        </NuxtLink>
      </template>
    </CartEmpty>

    <div
      v-else
      class="space-y-6"
    >
      <div class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div class="divide-y divide-slate-100">
          <CartProductItem
            v-for="{ product, quantity } in cart.state"
            :key="product.id"
            :product="product"
            :quantity="quantity"
            @update:quantity="(newQuantity) => cart.setProductQuantity(product, newQuantity)"
          />
        </div>
      </div>

      <div class="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl shadow-slate-900/20">
        <div class="flex items-center justify-between mb-6">
          <div>
            <p class="text-sm font-medium text-slate-400">Subtotal</p>
            <p class="text-3xl font-bold">${{ cart.priceTotal }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm font-medium text-slate-400">Items</p>
            <p class="text-lg font-bold">{{ cart.quantity }}</p>
          </div>
        </div>

        <button
          :disabled="checkoutButtonIsDisabled"
          class="w-full rounded-2xl nuxt-gradient py-4 text-sm font-bold shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
          @click="handlePlaceOrder"
        >
          Checkout Now
        </button>

        <p class="mt-4 text-center text-[10px] text-slate-500 uppercase tracking-widest">
          Secure checkout powered by Nuxt Showcase
        </p>
      </div>
    </div>
  </div>
</template>
