export default defineNuxtRouteMiddleware((to) => {
  if (to.path.startsWith('/login')) {
    return
  }

  const { loggedIn } = useUserSession()
  if (!loggedIn.value) {
    return navigateTo('/login')
  }
})
