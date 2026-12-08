<script setup lang="ts">
/**
 * Design Lab 캔버스용 렌더 라우트 — 워크스페이스 iframe 안에서 섹션 하나(또는 조합된 페이지 전체)를 그린다.
 * ?s=m01&v=a|b|c|base  : 섹션 하나
 * ?s=all&pk=m01.c,m06.b : 메인 전체를 섹션별 선택 시안으로 조합
 * ?mode=light|dark      : 사이트 테마(저장하지 않음 — 워크스페이스 테마와 분리)
 */
import { mainSections, type VariantId } from '~/utils/workspace'
import HomeHero from '~/components/home/HomeHero.vue'
import HomeWhy from '~/components/home/HomeWhy.vue'
import HomeStability from '~/components/home/HomeStability.vue'
import HomeIntegration from '~/components/home/HomeIntegration.vue'
import HomeCost from '~/components/home/HomeCost.vue'
import HomeStart from '~/components/home/HomeStart.vue'
import HomeSolutions from '~/components/home/HomeSolutions.vue'
import HomeCases from '~/components/home/HomeCases.vue'
import HomeFaq from '~/components/home/HomeFaq.vue'
import HomeCta from '~/components/home/HomeCta.vue'
import AppHeader from '~/components/site/AppHeader.vue'
import AppFooter from '~/components/site/AppFooter.vue'
import HomeHeroC from '~/components/lab/variant/HomeHeroC.vue'
import HomeStabilityC from '~/components/lab/variant/HomeStabilityC.vue'
import HomeCtaC from '~/components/lab/variant/HomeCtaC.vue'

definePageMeta({ layout: false })
useHead({ title: 'Design Lab · 캔버스', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const registry: Record<string, Component> = { HomeHero, HomeWhy, HomeStability, HomeIntegration, HomeCost, HomeStart, HomeSolutions, HomeCases, HomeFaq, HomeCta, AppHeader, AppFooter, HomeHeroC, HomeStabilityC, HomeCtaC }
const route = useRoute()
const picks = computed(() => Object.fromEntries(String(route.query.pk ?? '').split(',').filter(Boolean).map(x => x.split('.') as [string, VariantId])))
const list = computed(() => {
  const s = String(route.query.s ?? 'm01')
  const secs = s === 'all' ? mainSections : mainSections.filter(x => x.id === s)
  return secs.map((sec) => {
    const want = s === 'all' ? picks.value[sec.id] : (route.query.v as VariantId)
    const v = sec.variants.find(x => x.id === want) ?? sec.variants[0]!
    return { sec, v, comp: registry[v.component] }
  })
})
const single = computed(() => route.query.s !== 'all')

function applyMode() {
  if (!import.meta.client) return
  const m = route.query.mode === 'dark' ? 'dark' : 'light'
  const el = document.documentElement
  el.classList.remove('light', 'dark')
  el.classList.add(m)
  el.style.colorScheme = m
}
onMounted(() => {
  applyMode()
  setTimeout(applyMode, 50)
  // 캔버스 안 링크는 이동하지 않는다(검토 화면 유지)
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a')
    if (a && !a.getAttribute('href')?.startsWith('#')) e.preventDefault()
  }, true)
})
watch(() => route.query.mode, applyMode)
</script>

<template>
  <div class="min-h-dvh bg-default text-default" :class="single && 'lab-render-single'">
    <template v-for="(it, i) in list" :key="it.sec.id + it.v.id">
      <div :data-ws-section="it.sec.id" :data-ws-variant="it.v.id" :class="[it.sec.id === 'm00' && single ? 'relative min-h-[560px]' : '', !single && i === 0 ? 'relative z-50' : '', !single && i === 1 ? '-mt-16' : '']">
        <component :is="it.comp" v-if="it.comp" v-bind="it.v.component === 'AppHeader' ? { transparent: !single } : { concept: it.v.concept ?? 'a' }" />
      </div>
    </template>
  </div>
</template>

<style>
/* 섹션 단독 보기: 투명 헤더를 쓰는 히어로가 GNB 아래 여백(pt-16)을 그대로 보여 주도록 둔다 */
.lab-render-single [data-ws-section="m00"] header { position: relative; }
</style>
