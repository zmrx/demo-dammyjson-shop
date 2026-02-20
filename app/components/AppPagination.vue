<script setup lang="ts">
interface Props {
  skip: number;
  total: number;
  limit: number;
}

interface Emits {
  (e: "pageChange", page: number): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const { skip, total, limit } = toRefs(props);

// вычисление кол-ва страниц, с округлением в большую сторону
const totalPages = computed(() => Math.ceil(total.value / limit.value));
// теущая страница
const currentPage = computed(() => skip.value / limit.value + 1);

const clickHandler = (page: number) => {
  if (page === currentPage.value) return;
  if (page <= 0) {
    emit("pageChange", 0);
  }

  emit("pageChange", page * limit.value - limit.value);
};
</script>

<template>
  <div
    v-if="totalPages > 1"
    class="flex flex-wrap items-center justify-center gap-2"
  >
    <button
      v-for="pageNum in totalPages"
      :key="pageNum"
      :class="[
        'flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition-all cursor-pointer',
        currentPage === pageNum
          ? 'nuxt-gradient text-white shadow-lg shadow-emerald-500/20'
          : 'bg-white text-slate-600 hover:bg-slate-200 border border-transparent hover:border-slate-100',
      ]"
      @click="clickHandler(pageNum)"
    >
      {{ pageNum }}
    </button>
  </div>
</template>
