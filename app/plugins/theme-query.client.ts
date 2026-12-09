// Design Studio 연동: ?theme=light|dark|system 으로 컬러 모드 지정 (선택값은 bb-color-mode에 저장되어 유지)
// color-mode 모듈 초기화가 끝난 뒤(app:mounted) 적용해야 저장값에 덮이지 않는다.
export default defineNuxtPlugin((nuxtApp) => {
  const route = useRoute()
  const colorMode = useColorMode()
  const apply = (t: unknown) => { if (t === 'light' || t === 'dark' || t === 'system') colorMode.preference = t }
  nuxtApp.hook('app:mounted', () => apply(route.query.theme))
  watch(() => route.query.theme, apply)
})
