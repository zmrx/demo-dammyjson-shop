<script lang="ts" setup>
import IconStar from "./IconStar.vue";

const { rating, maxRating = 5 } = defineProps<{
  rating: number;
  maxRating?: number;
}>();

const renderStars = computed(() =>
  [...Array(maxRating)].map((_, idx) => idx + 1 <= Math.floor(rating)),
);
</script>

<template>
  <div class="product-rating-stars">
    <IconStar
      v-for="(filled, i) in renderStars"
      :key="i"
      class="product-rating-stars__star"
      :class="{
        'product-rating-stars__star_filled': filled,
      }"
    />

    <span class="product-rating-stars__text"> {{ rating }} / {{ maxRating }} </span>
  </div>
</template>

<style>
.product-rating-stars {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.product-rating-stars__star {
  height: 1rem;
  width: 1rem;

  color: var(--color-slate-200);
}

.product-rating-stars__star_filled {
  fill: currentColor;
  color: var(--color-yellow-400);
}

.product-rating-stars__text {
  margin-left: 1px;
  font-size: var(--text-sm);

  line-height: var(--tw-leading, var(--text-sm--line-height));
  color: var(--color-slate-600);
}
</style>
