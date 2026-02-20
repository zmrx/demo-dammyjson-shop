<script setup lang="ts">
import type { Product } from "../types";
import IconStar from "./IconStar.vue";
import IconPlus from "./IconPlus.vue";
import IconMinus from "./IconMinus.vue";
import { useCart } from "../stores/useCart";

interface Props {
  product: Product;
  url: string;
}

const props = defineProps<Props>();

const cart = useCart();

const productInCart = computed(() => {
  return cart.state.find((item) => item.product.id === props.product.id);
});
</script>

<template>
  <div
    class="relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 p-3 shadow-sm"
  >
    <NuxtLink :to="url">
      <div class="relative aspect-square overflow-hidden rounded-xl bg-slate-50">
        <img
          :src="imgProxySrc(product.thumbnail)"
          :alt="product.title"
          class="h-full w-full object-cover object-center"
          loading="lazy"
        />

        <div
          v-if="product.discountPercentage > 0"
          class="absolute top-2 left-2 rounded-lg bg-red-500 px-2 py-1 text-[10px] font-bold text-white uppercase tracking-wider"
        >
          -{{ Math.round(product.discountPercentage) }}%
        </div>
      </div>
    </NuxtLink>

    <div class="mt-4 flex flex-1 flex-col">
      <div class="flex items-center justify-between gap-2">
        <p class="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
          {{ product.category }}
        </p>
        <div class="flex items-center gap-1">
          <IconStar class="h-3 w-3 text-yellow-400 fill-current" />
          <span class="text-xs font-medium text-slate-500">{{ product.rating }}</span>
        </div>
      </div>

      <NuxtLink :to="url">
        <h3
          class="mt-1 text-sm font-semibold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-1"
        >
          {{ product.title }}
        </h3>
      </NuxtLink>

      <!-- <p class="mt-1 text-xs text-slate-500 line-clamp-2 min-h-8 mb-4">
          {{ product.description }}
        </p> -->

      <div class="mt-auto">
        <div class="flex items-baseline gap-2 mb-3">
          <span class="text-lg font-bold text-slate-900">${{ product.price }}</span>
          <span
            v-if="product.discountPercentage > 0"
            class="text-xs text-slate-400 line-through"
          >
            ${{ Math.round(product.price * (1 + product.discountPercentage / 100)) }}
          </span>
        </div>

        <div
          v-if="productInCart?.quantity"
          class="flex items-center justify-between w-full h-10 p-1 rounded-xl border border-emerald-100 bg-emerald-50"
        >
          <button
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm hover:bg-emerald-100 transition-colors cursor-pointer"
            @click.stop="cart.quantityDecrease(product)"
          >
            <IconMinus class="h-4 w-4" />
          </button>

          <span class="text-sm font-bold text-emerald-700">
            {{ productInCart?.quantity }} in cart
          </span>

          <button
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-sm hover:bg-emerald-600 transition-colors cursor-pointer"
            @click.stop="cart.quantityIncrease(product)"
          >
            <IconPlus class="h-4 w-4" />
          </button>
        </div>

        <button
          v-else
          class="w-full h-10 flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-md hover:bg-emerald-500 transition-all active:scale-95 cursor-pointer"
          @click.stop="cart.quantityIncrease(product)"
        >
          <IconPlus class="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>
