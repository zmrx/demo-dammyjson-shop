<script lang="ts" setup>
import type { Product } from "~/types";
import ProductDetail from "../components/ProductDetail.vue";
import ProductDetailSkeleton from "../components/ProductDetailSkeleton.vue";
import { productByIdGetPath } from "~/api/products";

const route = useRoute();
// route.params.productId
if (
  typeof route.params.productId === "object" ||
  (route.params.productId && Number.isNaN(Number(route.params.productId as string)))
) {
  console.log("opa");
  throw createError({
    status: 404,
    statusText: "Page Not Found",
    data: {
      myCustomField: true,
    },
  });
}

const cart = useCart();

const productID = computed(() => Number.parseInt(route.params.productId as string));

const { data, pending, error } = await useLazyFetch<Product>(
  () => productByIdGetPath(productID.value),
  {
    cache: "force-cache",
  },
);

watchEffect(() => {
  if (error.value) {
    throw createError({
      status: 404,
      statusText: "Page Not Found",
      data: {
        myCustomField: true,
      },
    });
  }
});
</script>

<template>
  <ProductDetailSkeleton v-if="pending" />

  <ProductDetail
    v-else-if="data"
    :product="data"
    :quantity="cart.getProductQuantity(data.id)"
    @quantity-increase="cart.quantityIncrease(data)"
    @quantity-decrease="cart.quantityDecrease(data)"
  />

  <!-- Если загрузка завершена, но product === null -->
  <div v-else />
</template>
