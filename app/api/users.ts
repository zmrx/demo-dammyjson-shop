import type { User } from "~/types";

export const userGetPath = (id: number) => `/api/users/${id}`;
export const userGet = async (id: number): Promise<User> => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Failed to fetch user");
  }

  return await $fetch(userGetPath(id));
};

export const userCartGetPath = (id: number) => `/api/users/${id}/carts`;
export const userCartGet = async (id: number): Promise<User> => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Failed to fetch user carts");
  }

  return await $fetch(userGetPath(id));
};
