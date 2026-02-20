<script lang="ts" setup>
import { ref } from "vue";

const props = defineProps<{
  title: string;
  images: string[];
}>();

const activeImage = ref(props.images[0]!);
</script>

<template>
  <div class="space-y-4">
    <div
      class="aspect-square overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm"
    >
      <img
        :src="imgProxySrc(activeImage)"
        :alt="title"
        class="h-full w-full object-contain p-8"
      >
    </div>

    <div
      v-if="images.length > 1"
      class="flex gap-4 overflow-x-auto pb-2 scrollbar-hide"
    >
      <button
        v-for="(img, idx) in images"
        :key="idx"
        :class="[
          'h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all',
          activeImage === img
            ? 'border-emerald-500 shadow-md'
            : 'border-slate-100 hover:border-slate-200',
        ]"
        @click="activeImage = img"
      >
        <img
          :src="imgProxySrc(img)"
          alt=""
          class="h-full w-full object-cover"
        />
      </button>
    </div>
  </div>
</template>
