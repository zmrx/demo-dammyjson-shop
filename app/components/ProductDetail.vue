<script setup lang="ts">
import type { Product } from "../types";
import IconChevronLeft from "./IconChevronLeft.vue";
import { useCart } from "../stores/useCart";

const props = defineProps<{
  product: Product;
  quantity?: number;
}>();

defineEmits<{
  (e: "quantity-increase" | "quantity-decrease"): void;
}>();

const cart = useCart();

const productInCart = computed(() =>
  cart.state.find((item) => item.product.id === props.product.id),
);

const { product } = toRefs(props);

const priceWithDiscount = computed(() =>
  Math.round(product.value.price * (1 + product.value.discountPercentage / 100)),
);
const discountPercentageRounded = computed(() => Math.round(product.value.discountPercentage));
</script>

<template>
  <!-- Основной контент -->
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <NuxtLink
      class="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors group"
      to="/"
    >
      <IconChevronLeft class="h-5 w-5 transition-transform group-hover:-translate-x-1" />
      Back to Catalog
    </NuxtLink>

    <div class="grid grid-cols-1 gap-12 lg:grid-cols-2 items-start">
      <ProductDetailGallery
        :title="product.title"
        :images="product.images"
      />

      <div class="space-y-6">
        <div class="space-y-2">
          <div class="flex items-center gap-3">
            <span
              class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600 uppercase tracking-wider"
            >
              {{ product.category }}
            </span>

            <span class="text-sm font-medium text-slate-400">Brand: {{ product.brand }}</span>
          </div>

          <h1 class="text-4xl font-bold text-slate-900 leading-tight">
            {{ product.title }}
          </h1>

          <div class="flex items-center gap-4">
            <ProductRatingStars :rating="product.rating" />

            <span class="h-1 w-1 rounded-full bg-slate-300" />

            <span
              class="text-sm font-bold"
              :class="[product.stock > 10 ? 'text-emerald-600' : 'text-orange-500']"
            >
              {{ product.stock > 0 ? `In Stock (${product.stock} left)` : "Out of Stock" }}
            </span>
          </div>
        </div>

        <div class="space-y-4 rounded-2xl bg-slate-50">
          <div class="flex items-baseline gap-3">
            <span class="text-4xl font-bold text-slate-900">${{ product.price }}</span>

            <div
              v-if="product.discountPercentage > 0"
              class="flex items-center gap-2"
            >
              <span class="text-lg text-slate-400 line-through"> ${{ priceWithDiscount }} </span>

              <span class="rounded-lg bg-red-100 px-2 py-0.5 text-sm font-bold text-red-600">
                -{{ discountPercentageRounded }}%
              </span>
            </div>
          </div>

          <p class="text-slate-600 leading-relaxed text-sm">
            {{ product.description }}
          </p>
        </div>

        <div
          v-if="productInCart?.quantity"
          class="flex gap-4"
        >
          <div
            class="flex gap-1 flex-1 items-center justify-between w-full h-12 rounded-xl border border-emerald-100 bg-emerald-50 p-1"
          >
            <button
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-500 shadow-sm hover:bg-emerald-100 transition-colors cursor-pointer"
              @click.stop="cart.quantityDecrease(product)"
            >
              <IconMinus class="h-6 w-6" />
            </button>

            <NuxtLink
              class="inline-flex items-center justify-center flex-1 rounded-lg nuxt-gradient h-full text-center text-sm font-bold text-white shadow-xl shadow-emerald-500/20 transition-all cursor-pointer"
              to="/cart"
            >
              {{ productInCart?.quantity }} in cart
            </NuxtLink>

            <button
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-500 shadow-sm hover:bg-emerald-100 transition-colors cursor-pointer"
              @click.stop="cart.quantityIncrease(product)"
            >
              <IconPlus class="h-6 w-6" />
            </button>
          </div>
        </div>

        <div
          v-else
          class="flex gap-4"
        >
          <button
            class="flex-1 rounded-2xl nuxt-gradient py-4 text-center text-sm font-bold text-white shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all active:scale-95 cursor-pointer"
            @click.stop="cart.quantityIncrease(product)"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
