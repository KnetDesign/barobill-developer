<script setup lang="ts">
/**
 * BAROBILL Design Lab 레이아웃 (검토 전용 · 운영 코드와 분리)
 * 시각 언어는 Vibe Design Lab(vibedesignlab.net) 실측값을 따른다:
 * 다크 260° 뉴트럴(--v950 #050406 …), Pretendard 본문 · Inter 로고 · IBM Plex Mono 캡션, 각진 모서리.
 */
useHead({
  link: [
    { rel: 'stylesheet', href: '/lab/fonts.css' },
    { rel: 'stylesheet', href: '/lab/design-components.css' }
  ],
  htmlAttrs: { class: 'lab-html' },
  bodyAttrs: { class: 'lab-body' }
})
const route = useRoute()
const nav = [
  { label: 'Workspace', to: '/lab' },
  { label: 'Dictionary', to: '/lab#dictionary' },
  { label: 'Board', to: '/lab/board' }
]
function active(to: string) {
  if (to === '/lab#dictionary') return false
  return route.path === to || (to !== '/lab' && route.path.startsWith(to)) || (to === '/lab' && route.path.startsWith('/lab/c/'))
}
</script>

<template>
  <div class="vdl">
    <header class="vdl-header">
      <NuxtLink to="/lab" class="vdl-logo">BAROBILL DESIGN LAB</NuxtLink>
      <nav class="vdl-nav">
        <NuxtLink v-for="n in nav" :key="n.label" :to="n.to" class="vdl-nav-a" :class="active(n.to) && 'on'">{{ n.label }}</NuxtLink>
        <a href="/studio" class="vdl-nav-a">Studio <span class="vdl-ext">↗</span></a>
      </nav>
    </header>
    <slot />
    <footer class="vdl-footer">
      <span>BAROBILL Design Lab · 검토 전용 도구</span>
      <span class="vdl-mono">wireframe: docs/wireframe/source.html · 배치 저장: 이 브라우저(localStorage)</span>
    </footer>
  </div>
</template>

<style>
@import "~/assets/css/lab.css";
</style>
