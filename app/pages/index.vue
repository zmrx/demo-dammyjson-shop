<script setup lang="ts">
import AppWrapper from "~/components/AppWrapper.vue";
import { ref, watch } from "vue";
import ProductCard from "../components/ProductCard.vue";
import CategorySidebar from "../components/CategorySidebar.vue";
import AppPagination from "../components/AppPagination.vue";
import ProductSkeleton from "../components/ProductSkeleton.vue";
import type { Product, CategoryResponse} from "../types";
import { categoriesGetPath, productsByCategoryGetPath, productsGetPath } from "../api/products";

type SortOption = "price-asc" | "price-desc" | "rating-desc" | "default";

// Pagination parameters
const skip = ref(0);
const limit = ref(10);
const category = ref("all");
const sortBy = ref<SortOption>("default");

// Watch for category changes to reset pagination
watch(category, () => {
  skip.value = 0; // Reset to first skip when category changes
});

// Sync pagination state with URL
const route = useRoute();
watchEffect(() => {
  const urlSkip = parseInt(route.query.skip as string) || 0;
  const urlLimit = parseInt(route.query.limit as string) || limit.value;
  const urlCategory = (route.query.category as string) || "all";

  skip.value = urlSkip;
  limit.value = urlLimit;
  category.value = urlCategory;
});

// Update URL when pagination changes
watch([skip, limit, category], ([newSkip, newLimit, newCategory]) => {
  const currentQuery = { ...route.query };
  currentQuery.skip = newSkip.toString();
  currentQuery.limit = newLimit.toString();
  currentQuery.category = newCategory;

  if (newSkip === 0) delete currentQuery.skip; // Remove skip from URL if it's 1
  if (newLimit === limit.value) delete currentQuery.limit; // Remove limit from URL if it's default
  if (newCategory === "all") delete currentQuery.category;

  navigateTo({
    path: route.path,
    query: currentQuery,
  });
});

const {
  data: categories,
  // pending: categoriesPending,
  error: categoriesError,
  execute: categoriesExecute,
} = await useLazyFetch<CategoryResponse[]>(categoriesGetPath, {
  cache: "force-cache",
});

const {
  data: productsResponse,
  pending: productsPeding,
  error: productsError,
  execute: productsExecute,
} = await useLazyFetch<{ products: Product[]; total: number; limit: number; skip: number }>(
  () => {
    const params = {
      skip: skip.value,
      limit: limit.value,
      sort: sortBy.value,
    };

    if (category.value !== "all") {
      return productsByCategoryGetPath(category.value, params);
    }

    return productsGetPath(params);
  },
  {
    watch: [category, skip, limit, sortBy],
    cache: "force-cache",
  },
);

const refetch = () => {
  if (categoriesError.value) {
    categoriesExecute();
  }

  if (productsError.value) {
    productsExecute();
  }
};
</script>

<template>
  <AppWrapper class="py-4">
    <div class="flex flex-col gap-8 md:flex-row md:items-start">
      <CategorySidebar
        v-if="categories"
        :categories="categories"
        :active-category="category"
        @category-change="category = $event"
      />

      <div
        v-if="categories"
        class="flex-1"
      >
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-slate-900">
              {{
                category === "all"
                  ? "Featured Products"
                  : categories.find((c) => c.slug === category)?.name
              }}
            </h2>
            <p class="text-sm text-slate-500 mt-1">
              Found {{ productsResponse?.total }} products in this selection
            </p>
          </div>
        </div>

        <!-- Loading State -->
        <div
          v-if="productsPeding"
          class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <ProductSkeleton
            v-for="i in limit"
            :key="i"
          />
        </div>

        <!-- Error State -->
        <div
          v-else-if="productsError"
          class="rounded-3xl bg-red-50 p-12 text-center border border-red-100"
        >
          <h3 class="text-lg font-bold text-red-900">Unable to load products</h3>
          <button
            class="mt-6 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg"
            @click="refetch"
          >
            Retry Connection
          </button>
        </div>

        <!-- Success / Empty State -->
        <div
          v-else
          class="flex flex-col gap-12"
        >
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <ProductCard
              v-for="product in productsResponse?.products"
              :key="product.id"
              :product="product"
              :url="`product-${product.id}`"
            />
          </div>

          <AppPagination
            v-if="productsResponse"
            :skip="skip"
            :total="productsResponse.total"
            :limit="limit"
            @page-change="skip = $event"
          />
        </div>
      </div>
    </div>
  </AppWrapper>
</template>
