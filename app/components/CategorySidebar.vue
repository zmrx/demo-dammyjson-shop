<script setup lang="ts">
import type { CategoryResponse } from "../types";

defineProps<{
  categories: CategoryResponse[];
  activeCategory: string;
}>();

const emit = defineEmits<{
  (e: "category-change", slug: string): void;
}>();

const categoryChange = (slug: string) => {
  emit("category-change", slug);
};
</script>

<template>
  <aside class="w-full md:w-64 space-y-6">
    <div>
      <h3 class="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Categories</h3>
      <div class="flex flex-wrap gap-2 md:flex-col md:gap-1">
        <button
          :class="[
            'rounded-lg px-3 py-2 text-sm font-medium transition-all text-left cursor-pointer',
            activeCategory === 'all'
              ? 'bg-slate-900 text-white shadow-md hover:bg-emerald-500'
              : 'bg-white text-slate-600 hover:text-white hover:bg-emerald-500',
          ]"
          @click="categoryChange('all')"
        >
          All Items
        </button>

        <button
          v-for="cat in categories"
          :key="cat.slug"
          :class="[
            'rounded-lg px-3 py-2 text-sm font-medium transition-all text-left cursor-pointer',
            activeCategory === cat.slug
              ? 'bg-slate-900 text-white shadow-md hover:bg-emerald-500'
              : 'bg-white text-slate-600 hover:text-white hover:bg-emerald-500',
          ]"
          @click="categoryChange(cat.slug)"
        >
          {{ cat.name }}
        </button>
      </div>
    </div>
  </aside>
</template>
