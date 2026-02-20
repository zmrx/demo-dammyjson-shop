// import { $fetch } from '#build';
// import { $fetch } from "#build";
import type { Product, CategoryResponse } from "../types";

// Метод для получения списка продуктов с пагинацией
export const productsGetPath = (params: {
  limit?: number;
  skip?: number;
  orderBy?: string;
  order?: "asc" | "desc";
}) => {
  const { limit = 30, skip = 0, orderBy, order } = params;

  // Проверка максимального лимита
  const safeLimit = Math.min(limit, 100);

  // Формируем базовый URL
  let url = `/api/products?limit=${safeLimit}&skip=${skip}`;

  // Добавляем параметры сортировки, если они указаны
  if (orderBy) {
    url += `&orderBy=${orderBy}`;
  }

  if (order && (order === "asc" || order === "desc")) {
    url += `&order=${order}`;
  }

  return url;
};

export const productsGet = async (
  limit: number = 30,
  skip: number = 0,
): Promise<{ products: Product[]; total: number; skip: number; limit: number }> => {
  const safeLimit = Math.min(limit, 100);
  return await $fetch(productsGetPath({ limit: safeLimit, skip }));
};

// Метод для получения списка категорий
export const categoriesGetPath = `/api/products/categories`;
export const categoriesGet = async (): Promise<CategoryResponse[]> =>
  await $fetch(categoriesGetPath);

// Метод для получения продуктов по категории с пагинацией
export const productsByCategoryGetPath = (
  category: string,
  params: { limit?: number; skip?: number; orderBy?: string; order?: "asc" | "desc" },
) => {
  const { limit = 30, skip = 0, orderBy, order } = params;
  const safeLimit = Math.min(limit, 100);

  let url = `/api/products/category/${encodeURIComponent(category)}?limit=${safeLimit}&skip=${skip}`;

  // Добавляем параметры сортировки, если они указаны
  if (orderBy) {
    url += `&orderBy=${orderBy}`;
  }

  if (order && (order === "asc" || order === "desc")) {
    url += `&order=${order}`;
  }

  return url;
};

export const productsByCategoryGet = async (
  category: string,
  limit: number = 30,
  skip: number = 0,
): Promise<{
  products: Product[];
  total: number;
  skip: number;
  limit: number;
  category: string;
}> => {
  const safeLimit = Math.min(limit, 100);
  return await $fetch(productsByCategoryGetPath(category, { limit: safeLimit, skip }));
};

// Метод для получения конкретного продукта по ID
export const productByIdGetPath = (id: number) => `/api/products/${id}`;
export const productByIdGet = async (id: number): Promise<Product> => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Product ID must be a positive integer");
  }
  return await $fetch(productByIdGetPath(id));
};

// Метод для поиска продуктов
export const productsSearchGetPath = (
  q: string,
  params: { limit?: number; skip?: number; orderBy?: string; order?: "asc" | "desc" },
) => {
  const { limit = 30, skip = 0, orderBy, order } = params;
  const safeLimit = Math.min(limit, 100);

  let url = `/api/products/search?q=${encodeURIComponent(q)}&limit=${safeLimit}&skip=${skip}`;

  // Добавляем параметры сортировки, если они указаны
  if (orderBy) {
    url += `&orderBy=${orderBy}`;
  }

  if (order && (order === "asc" || order === "desc")) {
    url += `&order=${order}`;
  }

  return url;
};

export const productsSearchGet = async (
  q: string,
  limit: number = 30,
  skip: number = 0,
): Promise<{ products: Product[]; total: number; skip: number; limit: number; query: string }> => {
  if (!q || typeof q !== "string") {
    throw new Error("Search query must be a non-empty string");
  }

  const safeLimit = Math.min(limit, 100);
  return await $fetch(productsSearchGetPath(q, { limit: safeLimit, skip }));
};

// Метод для получения списка доступных тегов (если поддерживается)
export const productsTagsGetPath = `/api/products/tags`;
export const productsTagsGet = async (): Promise<string[]> => await $fetch(productsTagsGetPath);

// Метод для получения продуктов по тегу
export const productsByTagGetPath = (
  tag: string,
  params: { limit?: number; skip?: number; orderBy?: string; order?: "asc" | "desc" },
) => {
  const { limit = 30, skip = 0, orderBy, order } = params;
  const safeLimit = Math.min(limit, 100);

  let url = `/api/products/tag/${encodeURIComponent(tag)}?limit=${safeLimit}&skip=${skip}`;

  // Добавляем параметры сортировки, если они указаны
  if (orderBy) {
    url += `&orderBy=${orderBy}`;
  }

  if (order && (order === "asc" || order === "desc")) {
    url += `&order=${order}`;
  }

  return url;
};

export const productsByTagGet = async (
  tag: string,
  limit: number = 30,
  skip: number = 0,
): Promise<{ products: Product[]; total: number; skip: number; limit: number }> => {
  if (!tag || typeof tag !== "string") {
    throw new Error("Tag must be a non-empty string");
  }

  const safeLimit = Math.min(limit, 100);
  return await $fetch(productsByTagGetPath(tag, { limit: safeLimit, skip }));
};
