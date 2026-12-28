export default defineNuxtRouteMiddleware((to) => {
  if (to.path.length > 1 && to.path.endsWith('/')) {
    return navigateTo(
      {
        path: normalizePath(to.path),
        query: to.query,
        hash: to.hash,
      },
      { redirectCode: 301 },
    )
  }
})
