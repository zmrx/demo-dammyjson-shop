<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
// import { apiService } from '~/app/services/apiService'
import { productsSearchGet } from "../api/products";
import type { Product } from "../types";

const query = ref("");
const results = ref<Product[]>([]);
const isLoading = ref(false);
const showDropdown = ref(false);
const dropdownRef = ref<HTMLDivElement | null>(null);
const router = useRouter();

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener("mousedown", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});

const timerID = ref<number>();

watch(query, (queryVal) => {
  clearTimeout(timerID.value);

  timerID.value = setTimeout(async () => {
    if (queryVal.trim().length > 1) {
      isLoading.value = true;

      try {
        const data = await productsSearchGet(queryVal);

        results.value = data.products.slice(0, 10);

        showDropdown.value = true;
      } catch (error) {
        console.error("Live search failed", error);
        results.value = [];
      } finally {
        isLoading.value = false;
      }
    } else {
      results.value = [];
      showDropdown.value = false;
    }
  }, 300);
});

const handleProductClick = (productId: number) => {
  router.push(`/product-${productId}`);
  query.value = "";
  showDropdown.value = false;
};
</script>

<template>
  <div
    ref="dropdownRef"
    class="product-search"
  >
    <div class="product-search__input-wrapper">
      <div class="product-search__icon">
        <IconLoader
          v-if="isLoading"
          class="product-search__icon--loading"
        />

        <IconSearch
          v-else
          class="product-search__icon--search"
        />
      </div>

      <input
        v-model="query"
        type="text"
        placeholder="Search products..."
        class="product-search__input"
        @focus="showDropdown = true"
      />
    </div>

    <!-- Dropdown Results -->
    <div
      v-if="showDropdown && results.length > 0"
      class="product-search__dropdown"
    >
      <div class="product-search__dropdown-content">
        <button
          v-for="product in results"
          :key="product.id"
          class="product-search__product-button"
          @click="handleProductClick(product.id)"
        >
          <div class="product-search__product-image-wrapper">
            <img
              :src="product.thumbnail"
              alt=""
              class="product-search__product-image"
            />
          </div>
          <div class="product-search__product-info">
            <p class="product-search__product-title">
              {{ product.title }}
            </p>
            <p class="product-search__product-category">
              {{ product.category }}
            </p>
          </div>
          <div class="product-search__product-price">${{ product.price }}</div>
        </button>
      </div>
    </div>
  </div>
</template>

<style>
.product-search {
  flex: 1;
  max-width: 32rem;
  position: relative;
  color: #000;
}

.product-search__input-wrapper {
  position: relative;
}

.product-search__icon {
  position: absolute;
  inset: 0;
  left: 0;
  display: flex;
  align-items: center;
  padding-left: 0.75rem;
  pointer-events: none;
}

.product-search__icon--loading {
  animation: spin 1s linear infinite;
  height: 1rem;
  width: 1rem;
  color: #10b981;
}

.product-search__icon--search {
  height: 1rem;
  width: 1rem;
  color: #94a3b8;
  transition: color 0.15s ease;
}

.product-search__input-wrapper:focus-within .product-search__icon--search {
  color: #10b981;
}

.product-search__input {
  width: 100%;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
  background-color: rgb(248 250 252 / 0.5);
  padding: 0.5rem 1rem 0.5rem 2.5rem;
  font-size: 0.875rem;
  color: #0f172a;
  transition: all 0.15s ease;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.product-search__input:focus {
  border-color: #10b981;
  outline: none;
  box-shadow: 0 0 0 1px #10b981;
}

.product-search__input:hover {
  background-color: #fff;
}

.product-search__dropdown {
  position: absolute;
  top: 100%;
  margin-top: 0.5rem;
  width: 100%;
  overflow: hidden;
  border-radius: 1rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  animation: slideInFromTop 0.2s ease-out;
}

.product-search__dropdown-content {
  padding: 0.5rem;
}

.product-search__dropdown-content > * + * {
  margin-top: 0.25rem;
}

.product-search__product-button {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0.75rem;
  border-radius: 0.75rem;
  padding: 0.5rem;
  text-align: left;
  background: transparent;
  transition: background-color 0.15s ease;
  cursor: pointer;
}

.product-search__product-button:hover {
  background-color: #f8fafc;
}

.product-search__product-image-wrapper {
  height: 2.5rem;
  width: 2.5rem;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 0.5rem;
  border: 1px solid #f1f5f9;
  background-color: #f8fafc;
}

.product-search__product-image {
  height: 100%;
  width: 100%;
  object-fit: cover;
}

.product-search__product-info {
  flex: 1;
  overflow: hidden;
}

.product-search__product-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s ease;
}

.product-search__product-button:hover .product-search__product-title {
  color: #059669;
}

.product-search__product-category {
  font-size: 0.75rem;
  color: #64748b;
  font-style: italic;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-search__product-price {
  font-size: 0.875rem;
  font-weight: 700;
  color: #0f172a;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes slideInFromTop {
  from {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
