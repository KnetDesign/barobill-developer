<script setup lang="ts">
import type { LabConcept } from '~/data/lab/concepts'
import { catalog } from '~/data/lab/products'

const props = defineProps<{ c: LabConcept }>()
const base = computed(() => `/lab/${props.c}`)
const route = useRoute()
/** 메인은 히어로가 다크 면 → 히어로 위에서만 헤더도 다크, 본문으로 내려오면 라이트로 전환 */
const isMain = computed(() => /^\/lab\/[abcd]\/?$/.test(route.path))
const overHero = ref(true)
const dark = computed(() => isMain.value && overHero.value)
function syncHero() {
  const h = document.getElementById('hero-top')
  overHero.value = !!h && window.scrollY < h.offsetHeight - 64
}
onMounted(() => { syncHero(); window.addEventListener('scroll', syncHero, { passive: true }); window.addEventListener('resize', syncHero) })
onBeforeUnmount(() => { window.removeEventListener('scroll', syncHero); window.removeEventListener('resize', syncHero) })
watch(() => route.path, () => nextTick(syncHero))
const open = ref(false)
const built = new Set(['tax-invoice', 'card'])
const groups = computed(() => (['발행', '조회', '검증', '발송', '구축형'] as const).map(t => ({ t, items: catalog.filter(p => p.type === t) })))
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b backdrop-blur-xl"
    :class="[
      dark ? 'border-white/10 bg-[color-mix(in_srgb,var(--l-night)_72%,transparent)] text-white' : 'l-line bg-[color-mix(in_srgb,var(--l-bg)_90%,transparent)]',
      'transition-colors duration-300'
    ]"
    @mouseleave="open = false"
  >
    <div class="bb-container flex h-16 items-center gap-8">
      <NuxtLink :to="base" class="flex items-center gap-2" aria-label="바로빌 개발자센터 홈">
        <AppLogo class="h-5 w-auto" :class="dark ? 'text-white' : 'l-ink'" />
      </NuxtLink>
      <nav class="hidden flex-1 items-center gap-1 lg:flex" aria-label="주 메뉴">
        <button type="button" class="h-10 rounded-[var(--l-r-sm)] px-3 text-[15px] font-semibold" :class="dark ? 'text-white/80 hover:text-white' : 'l-ink-2 hover:text-[var(--l-ink)]'" :aria-expanded="open" @click="open = !open" @mouseenter="open = true">API 소개</button>
        <span v-for="l in ['API 개발 문서', '요금 안내', '고객지원·리소스']" :key="l" class="h-10 cursor-default px-3 text-[15px] font-semibold leading-10" :class="dark ? 'text-white/80' : 'l-ink-2'">{{ l }}</span>
      </nav>
      <div class="ml-auto flex items-center gap-2">
        <span class="hidden px-3 text-[14px] font-semibold sm:block" :class="dark ? 'text-white/70' : 'l-ink-2'">로그인</span>
        <NuxtLink to="#" class="l-btn l-btn-primary !h-10 !px-4 !text-[14px]">테스트 시작하기</NuxtLink>
      </div>
    </div>
    <!-- 메가메뉴 (상품 13종, 발행→조회→검증→발송→구축형) -->
    <div v-show="open" class="absolute inset-x-0 top-16 border-b backdrop-blur-2xl" :class="dark ? 'border-white/10 bg-[var(--l-night)]/95' : 'l-line bg-[var(--l-bg)]/97'">
      <div class="bb-container grid grid-cols-5 gap-6 py-8">
        <div v-for="g in groups" :key="g.t">
          <p class="text-[12px] font-bold tracking-[.06em]" :class="dark ? 'text-white/40' : 'l-ink-3'">{{ g.t }}</p>
          <ul class="mt-3 space-y-1">
            <li v-for="p in g.items" :key="p.slug">
              <NuxtLink
                v-if="built.has(p.slug)" :to="`${base}/api/${p.slug}`"
                class="flex items-center gap-2 py-1.5 text-[15px] font-semibold hover:underline" :class="dark ? 'text-white' : 'l-ink'" @click="open = false"
              ><UIcon :name="p.icon" class="size-4 opacity-60" />{{ p.name }}</NuxtLink>
              <span v-else class="flex items-center gap-2 py-1.5 text-[15px]" :class="dark ? 'text-white/45' : 'l-ink-3'"><UIcon :name="p.icon" class="size-4 opacity-50" />{{ p.name }}</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- 문서 카드: 문서 위 </> 아이콘(32, 라인), 회색 배경 없음 -->
      <div class="bb-container border-t pb-7 pt-5" :class="dark ? 'border-white/10' : 'l-line'">
        <a href="#" class="group inline-flex items-center gap-4" @click="open = false">
          <svg viewBox="0 0 32 32" class="size-8 shrink-0" :class="dark ? 'text-[#93b4ff]' : 'l-accent'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8 3.5h11l6.5 6.5v18.5H8z" /><path d="M19 3.5V10h6.5" /><path d="M14 16.5l-3 3 3 3M19 16.5l3 3-3 3" />
          </svg>
          <span><span class="block text-[12px] font-bold" :class="dark ? 'text-white/45' : 'l-ink-3'">API 개발 문서</span><span class="flex items-center gap-1 text-[15px] font-bold group-hover:underline" :class="dark ? 'text-white' : 'l-ink'">연동에 필요한 문서를 한곳에서<UIcon name="i-tabler-arrow-right" class="size-4" /></span></span>
        </a>
      </div>
    </div>
  </header>
</template>
