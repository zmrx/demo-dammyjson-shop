import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: {
    // @ts-expect-error vite error
    plugins: [tailwindcss()],
  },
  modules: ["@nuxt/eslint", "@nuxt/test-utils", "@pinia/nuxt"],
});
