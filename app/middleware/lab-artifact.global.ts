/** Design Lab 정적 패키지에서는 첫 화면을 /lab으로 */
export default defineNuxtRouteMiddleware((to) => {
  if (useRuntimeConfig().public.labArtifact && to.path === '/') return navigateTo('/lab')
})
