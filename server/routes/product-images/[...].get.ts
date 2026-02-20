export default defineEventHandler(async (event) => {
  return await $fetch("https://cdn.dummyjson.com/" + event.path);
});
