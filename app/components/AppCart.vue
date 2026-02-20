<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between mb-8">
      <button
        @click="onBack"
        class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors group"
      >
        <IconChevronLeft class="h-5 w-5 transition-transform group-hover:-translate-x-1" />
        Continue Shopping
      </button>
      <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Your Cart</h1>
    </div>

    <div v-if="items.length === 0" class="rounded-3xl bg-slate-50 p-12 text-center border border-dashed border-slate-200">
      <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 mb-4">
        <IconCart class="h-8 w-8" />
      </div>
      <h3 class="text-lg font-bold text-slate-900">Cart is empty</h3>
      <p class="mt-2 text-slate-600">Looks like you haven't added anything yet.</p>
      <button
        @click="onBack"
        class="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-500 transition-colors"
      >
        Browse Products
      </button>
    </div>
    
    <div v-else class="space-y-6">
      <div class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div class="divide-y divide-slate-100">
          <div
            v-for="item in items"
            :key="item.id"
            :class="['flex items-center gap-6 p-6 transition-all', item.quantity === 0 ? 'bg-slate-50 opacity-60' : '']"
          >
            <div class="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
              <img :src="item.thumbnail" :alt="item.title" class="h-full w-full object-cover" />
              <div v-if="item.quantity === 0" class="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[1px]">
                <span class="text-[10px] font-bold text-slate-500 uppercase">Waitlist</span>
              </div>
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-sm font-bold text-slate-900 truncate">{{ item.title }}</h3>
                  <p class="text-xs text-slate-500 mt-0.5">{{ item.category }}</p>
                </div>
                <p class="text-sm font-bold text-slate-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>

              <div class="mt-4 flex items-center justify-between">
                <div class="flex items-center gap-1 rounded-lg border border-slate-200 p-1">
                  <button
                    @click="updateQuantity(item.id, -1)"
                    :disabled="item.quantity === 0"
                    class="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-600 disabled:opacity-30"
                  >
                    <IconMinus class="h-4 w-4" />
                  </button>
                  <span class="w-8 text-center text-sm font-bold text-slate-900">
                    {{ item.quantity }}
                  </span>
                  <button
                    @click="updateQuantity(item.id, 1)"
                    class="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                  >
                    <IconPlus class="h-4 w-4" />
                  </button>
                </div>
                <div class="text-[10px] font-medium text-slate-400">
                  ${{ item.price }} per unit
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl shadow-slate-900/20">
        <div class="flex items-center justify-between mb-6">
          <div>
            <p class="text-sm font-medium text-slate-400">Subtotal</p>
            <p class="text-3xl font-bold">${{ totalPrice.toFixed(2) }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm font-medium text-slate-400">Items</p>
            <p class="text-lg font-bold">{{ totalItems }}</p>
          </div>
        </div>
        <button
          @click="onPlaceOrder"
          :disabled="items.length === 0 || totalPrice === 0"
          class="w-full rounded-2xl nuxt-gradient py-4 text-sm font-bold shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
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

<script setup lang="ts">
// Define the interface for CartItem
interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  quantity: number;
}

// Define the props for the component
interface Props {
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onPlaceOrder: () => void;
  onBack: () => void;
}

const props = defineProps<Props>();

// Calculate total price
const totalPrice = computed(() => {
  return props.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

// Calculate total items
const totalItems = computed(() => {
  return props.items.reduce((a, b) => a + b.quantity, 0);
});

// Method to update quantity
const updateQuantity = (id: number, delta: number) => {
  props.onUpdateQuantity(id, delta);
};
</script>