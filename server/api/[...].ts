export default defineEventHandler(async (event) => {
  const path = event.path.replace("/api/", "");

  return proxyRequest(event, "https://dummyjson.com/" + path);
});
