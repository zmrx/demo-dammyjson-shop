<script lang="ts" setup>
import { useCart } from "#imports";
import { userGetPath } from "~/api/users";
import type { User } from "~/types";

const cart = useCart();

const { data: user, pending } = await useFetch<User>(() => userGetPath(1));
</script>

<template>
  <nav class="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">
        <!-- logo -->
        <NuxtLink
          to="/"
          class="flex shrink-0 items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div class="h-8 w-8 rounded-lg nuxt-gradient flex items-center justify-center text-white">
            <IconLightning />
          </div>

          <span class="hidden sm:inline-block text-xl font-bold text-slate-900 tracking-tight">
            dammy shop
          </span>
        </NuxtLink>

        <ProductSearch />

        <div class="flex items-center gap-2 sm:gap-4">
          <NuxtLink
            to="/cart"
            class="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 hover:text-emerald-600 transition-all"
          >
            <IconCart class="h-6 w-6" />

            <span
              v-if="cart.productsCount > 0"
              class="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white ring-2 ring-white"
            >
              {{ cart.productsCount }}
            </span>
          </NuxtLink>

          <NuxtLink
            to="/profile"
            class="flex items-center gap-2 rounded-xl p-1 text-slate-600 hover:bg-slate-100 transition-all group"
          >
            <div
              class="h-9 w-9 overflow-hidden rounded-full border border-slate-200 bg-slate-100 flex items-center justify-center"
            >
              <div
                v-if="pending"
                class="h-full w-full bg-slate-200 animate-pulse"
              />

              <img
                v-else-if="user"
                :src="user.image"
                :alt="user.firstName"
                class="h-full w-full object-cover"
              />

              <div
                v-else
                class="h-full w-full bg-slate-200"
              />
            </div>

            <span
              class="hidden lg:block text-sm font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors"
            >
              {{ pending ? "Loading..." : user ? user.firstName : "My Profile" }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>
