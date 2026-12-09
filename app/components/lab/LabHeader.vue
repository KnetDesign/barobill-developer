<script setup lang="ts">
/**
 * GNB · 메가메뉴(와이어프레임 1, 컨셉 공통 A안) — GNB는 항상 흰 면(히어로가 다크여도).
 * 메가메뉴: 상품 3그룹(문서 발행 → 데이터 조회·수집 → 메시지·팩스 전송) | 상황별 솔루션 2묶음 | 문서 카드 1장. 항목 1줄, 회색 배경 없음.
 */
import type { LabConcept } from '~/data/lab/concepts'

const props = defineProps<{ c: LabConcept }>()
const base = computed(() => `/lab/${props.c}`)
const open = ref(false)
const dark = computed(() => props.c === 'd')
type Item = { t: string; to?: string }
/** to = 시안이 만들어진 페이지만 링크, 나머지는 흐리게 */
const products: { g: string; items: Item[] }[] = [
  { g: '문서 발행', items: [{ t: '전자세금계산서 발행', to: '/api/tax-invoice' }, { t: '전자세금계산서 구축형', to: '/s/tax-invoice-onprem' }, { t: '현금영수증 발행' }, { t: '전자문서' }] },
  { g: '데이터 조회·수집', items: [{ t: '계좌 통합 조회' }, { t: '카드 통합 조회', to: '/api/card' }, { t: '홈택스 매입매출조회' }, { t: '사업자등록상태조회' }, { t: '예금주 성명·실명 조회' }, { t: '제3자세금계산서발급사실조회' }] },
  { g: '메시지·팩스 전송', items: [{ t: '카카오 메시지 전송' }, { t: '문자 전송' }, { t: '팩스 전송' }] }
]
const solutions: { g: string; items: Item[] }[] = [
  { g: '업무 자동화', items: [{ t: '회계·경비 데이터 수집', to: '/s/internal-efficiency' }, { t: '매출증빙 발행' }, { t: '입금 확인·정산' }] },
  { g: '고객·거래처 서비스 제공', items: [{ t: 'SaaS·플랫폼에 탑재', to: '/s/saas-embed' }, { t: '재판매로 수익화', to: '/s/resell' }, { t: 'SI·외주 구축' }] }
]
const route = useRoute()
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <!-- D안만 다크 헤더(사용자 결정 2026-12-09): 히어로 면(#101828)과 이어짐. 나머지 컨셉은 와이어프레임대로 흰 GNB -->
  <header
    class="sticky top-0 z-40 border-b backdrop-blur-xl"
    :class="dark ? 'l-on-dark border-white/10 bg-[#101828]/95' : 'l-line bg-white/95'"
    @mouseleave="open = false" @keydown.esc="open = false"
  >
    <div class="flex h-16 items-center gap-[22px] px-5 md:px-8 2xl:mx-auto 2xl:max-w-[1440px]">
      <NuxtLink :to="base" class="flex shrink-0 items-center" aria-label="바로빌 개발자센터 홈">
        <AppLogo class="h-5 w-auto" :class="dark ? 'text-white' : 'l-ink'" />
      </NuxtLink>
      <nav class="hidden flex-1 items-center gap-1 lg:flex" aria-label="주 메뉴">
        <button type="button" class="flex h-10 items-center gap-1 rounded-[var(--l-r-sm)] px-3 text-[15px] font-semibold l-ink-2 hover:text-[var(--l-ink)]" :aria-expanded="open" @click="open = !open" @mouseenter="open = true">
          API 소개<UIcon name="i-tabler-chevron-down" class="size-4 transition" :class="open && 'rotate-180'" />
        </button>
        <span class="h-10 cursor-default px-3 text-[15px] font-semibold leading-10 l-ink-2">API 개발 문서</span>
        <span class="h-10 cursor-default px-3 text-[15px] font-semibold leading-10 l-ink-2">요금 안내</span>
        <span class="flex h-10 cursor-default items-center gap-1 px-3 text-[15px] font-semibold l-ink-2">고객지원·리소스<UIcon name="i-tabler-chevron-down" class="size-4" /></span>
      </nav>
      <div class="ml-auto flex items-center gap-2">
        <span class="hidden px-3 text-[14px] font-semibold l-ink-2 sm:block">로그인</span>
        <NuxtLink to="#" class="l-btn l-btn-primary !h-10 !px-4 !text-[14px]">테스트 시작하기</NuxtLink>
      </div>
    </div>
    <!-- 메가메뉴: 열리면 아래 화면을 어둡게 덮음 -->
    <template v-if="open">
      <div class="fixed inset-x-0 bottom-0 top-16 -z-10 bg-black/30" aria-hidden="true" @click="open = false" />
      <div class="l-light-island absolute inset-x-0 top-16 border-b l-line bg-white">
        <div class="flex flex-wrap gap-x-12 gap-y-8 px-8 pb-8 pt-10 xl:pl-[164px] 2xl:mx-auto 2xl:max-w-[1440px]">
          <div>
            <p class="text-[12px] font-bold l-ink-3">API 상품 소개</p>
            <div class="mt-4 flex gap-6">
              <div v-for="g in products" :key="g.g">
                <p class="text-[14px] font-bold l-ink">{{ g.g }}</p>
                <ul class="mt-2">
                  <li v-for="it in g.items" :key="it.t">
                    <NuxtLink v-if="it.to" :to="`${base}${it.to}`" class="block whitespace-nowrap rounded-[6px] py-1.5 text-[15px] l-ink-2 hover:text-[var(--l-accent)]">{{ it.t }}</NuxtLink>
                    <span v-else class="block whitespace-nowrap py-1.5 text-[15px] l-ink-3 opacity-70">{{ it.t }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <span class="hidden w-px self-stretch bg-[var(--l-line)] xl:block" aria-hidden="true" />
          <div>
            <p class="text-[12px] font-bold l-ink-3">상황별 솔루션</p>
            <div class="mt-4 space-y-5">
              <div v-for="g in solutions" :key="g.g">
                <p class="text-[14px] font-bold l-ink">{{ g.g }}</p>
                <ul class="mt-2">
                  <li v-for="it in g.items" :key="it.t">
                    <NuxtLink v-if="it.to" :to="`${base}${it.to}`" class="block whitespace-nowrap py-1.5 text-[15px] l-ink-2 hover:text-[var(--l-accent)]">{{ it.t }}</NuxtLink>
                    <span v-else class="block whitespace-nowrap py-1.5 text-[15px] l-ink-3 opacity-70">{{ it.t }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- 문서 카드: 문서 위 </> 아이콘(32, 라인), 회색 배경 없음 -->
          <a href="#" class="group flex h-[104px] w-[344px] items-center gap-4 self-end rounded-[12px] border l-line px-5">
            <svg viewBox="0 0 32 32" class="size-8 shrink-0 l-accent" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8 3.5h11l6.5 6.5v18.5H8z" /><path d="M19 3.5V10h6.5" /><path d="M14 16.5l-3 3 3 3M19 16.5l3 3-3 3" />
            </svg>
            <span><span class="block text-[12px] font-bold l-ink-3">API 개발 문서</span><span class="flex items-center gap-1 text-[15px] font-bold l-ink group-hover:underline">연동에 필요한 문서를 한곳에서<UIcon name="i-tabler-arrow-right" class="size-4" /></span></span>
          </a>
        </div>
      </div>
    </template>
  </header>
</template>
