<script setup lang="ts">
/**
 * 시안 v2 '제작 · 구조 도식/막대 도식/그림 한 장/구성도' — 솔루션·재판매·문서·요금·구축형.
 * 원문 라벨만 쓴다(Figma 562:72 · 562:253 · 566:126/569:96 · 569:112 · 569:128 · 573:104 · 574:266 · 596:228).
 * 단가·건수·요율 숫자는 그리지 않는다(비공개·미확정). 막대 길이는 개념 비율일 뿐 실제 값이 아니다.
 * 도식은 관계 자체가 정보라 role="img" + aria-label로 같은 내용을 전달한다.
 */
export type DiagramKind = 'erp' | 'partner' | 'saas' | 'margin' | 'rate' | 'docsmap' | 'billing' | 'onprem'
const props = defineProps<{ kind: DiagramKind }>()

const aria: Record<DiagramKind, string> = {
  erp: '계좌·카드·홈택스 내역이 자사 ERP 화면 한곳에 모이는 장면',
  partner: '우리 회사(파트너)가 인증키로 바로빌과 연결되고, 그 아래 우리 법인·지점 A·B·C가 회원사로 등록되어 각 회원사에 계좌·카드·홈택스를 등록하는 구조',
  saas: '우리 서비스가 파트너로 인증키를 받고, 고객사 A·B·C가 각각 회원사로 등록되어 자기 사업자번호·인증서·명의로 발행하는 구조. 비용은 파트너가 한꺼번에 내거나 회원사가 각자 냅니다',
  margin: '공급단가에 판매마진을 더한 것이 파트너 판매가이고, 그 차액을 정산받는 구조',
  rate: '판매 금액에 정해진 요율을 곱해 요율 정산을 받는 구조',
  docsmap: '개발자 계정, 파트너(테스트·운영 인증키), 회원사(사업자번호 단위·인증서·명의 발행), 바로빌 API, 국세청·은행·카드사 순서로 이어지는 기본 구조',
  billing: '충전한 뒤 API를 호출하면 이용금액이 차감되는 결제 흐름. 월정액은 매월 1일에 차감됩니다',
  onprem: '고객사 내부망 안에 자사 시스템과 발행 모듈·전송엔진·관리자 사이트·수집 모듈(선택)이 있고, 경계 밖 국세청·홈택스와 직접 연계하며, 바로빌은 경계 밖에서 모듈 공급과 유지보수를 지원하는 구성'
}
const label = computed(() => aria[props.kind])
const docNodes: { t: string; i: string; s: string[]; p?: boolean }[] = [
  { t: '개발자 계정', i: 'i-tabler-user-code', s: [] },
  { t: '파트너', i: 'i-tabler-key', s: ['테스트 인증키', '운영 인증키'] },
  { t: '회원사', i: 'i-tabler-building', s: ['사업자번호 단위', '인증서', '명의 발행'] },
  { t: '바로빌 API', i: 'i-tabler-api', s: [], p: true },
  { t: '국세청·은행·카드사', i: 'i-tabler-building-community', s: [] }
]
const src = [
  { t: '계좌', i: 'i-tabler-building-bank' },
  { t: '카드', i: 'i-tabler-credit-card' },
  { t: '홈택스', i: 'i-tabler-building-community' }
]
</script>

<template>
  <figure v-reveal class="g-panel @container relative w-full overflow-hidden" role="img" :aria-label="label"
    :class="{
      'aspect-auto p-5 md:aspect-[584/320] md:p-8': kind === 'erp',
      'p-5 sm:p-8': kind === 'partner' || kind === 'onprem',
      'p-5 md:px-8 md:py-7': kind === 'saas' || kind === 'docsmap',
      'p-5 sm:px-7 sm:py-6': kind === 'margin' || kind === 'rate' || kind === 'billing'
    }"
  >
    <!-- ===== ERP 화면에 모인 장면 (562:72, 584×320) ===== -->
    <div v-if="kind === 'erp'" class="relative grid h-full items-center gap-4 md:grid-cols-[120px_1fr]" aria-hidden="true">
      <ul class="flex gap-2 md:flex-col md:gap-3">
        <li v-for="(s, k) in src" :key="s.t" class="g-node flex-1 !gap-2 !px-3 !py-2.5" data-pop :style="{ '--pd': `${100 + k * 120}ms` }">
          <span class="g-icon !size-7 !rounded-[7px]"><UIcon :name="s.i" class="size-4" /></span><span class="text-[13px] font-bold l-ink">{{ s.t }}</span>
        </li>
      </ul>
      <LabGWindow tab="우리 ERP" data-pop style="--pd: 300ms">
        <template #bar><span class="ml-auto inline-flex items-center gap-1 text-[12px] font-bold text-[#15803d]"><UIcon name="i-tabler-refresh" class="size-3.5" />자동으로 가져옴</span></template>
        <div class="flex">
          <div class="hidden w-[22%] space-y-2 border-r border-[var(--g-win-line)] p-3 sm:block">
            <span v-for="w in [70, 55, 62, 48]" :key="w" class="g-bar g-c block" :style="{ width: `${w}%` }" />
          </div>
          <div class="flex-1 p-3">
            <p class="grid grid-cols-[64px_1fr_56px] gap-2 px-2 pb-1.5 text-[11px] font-semibold l-ink-3"><span>출처</span><span>내역</span><span class="text-right">상태</span></p>
            <p v-for="(s, k) in [...src, src[0]!, src[1]!]" :key="k" class="grid grid-cols-[64px_1fr_56px] items-center gap-2 rounded-[5px] px-2 py-1.5" :class="k === 2 && 'bg-[#e3edff]'" data-pop :style="{ '--pd': `${500 + k * 90}ms` }">
              <span class="d-chip w-fit">{{ s.t }}</span>
              <span class="flex gap-1.5"><span class="g-bar w-[45%]" :class="k === 2 ? 'g-k' : 'g-v'" /><span class="g-bar g-c w-[25%]" /></span>
              <UIcon name="i-tabler-circle-check-filled" class="ml-auto size-4 text-[#16a34a]" />
            </p>
          </div>
        </div>
      </LabGWindow>
    </div>

    <!-- ===== 파트너–회원사 구조 (562:253, 576×432) ===== -->
    <div v-else-if="kind === 'partner'" class="relative mx-auto max-w-[520px]" aria-hidden="true">
      <div class="flex items-center">
        <div class="g-node g-node-primary !flex-col !items-start !gap-2 !p-4" data-pop style="--pd: 100ms">
          <span class="g-icon"><UIcon name="i-tabler-building" class="size-[18px]" /></span>
          <span><span class="block text-[14px] font-bold l-ink">우리 회사</span><span class="block text-[12px] font-semibold text-[#1f4fd1]">파트너</span></span>
        </div>
        <div class="relative flex flex-1 items-center px-2" data-pop style="--pd: 300ms">
          <span class="d-arrow" /><span class="d-pill absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><UIcon name="i-tabler-key" class="size-3.5" />인증키</span>
        </div>
        <div class="g-node !flex-col !items-start !gap-2 !p-4" data-pop style="--pd: 450ms">
          <span class="g-icon"><UIcon name="i-tabler-api" class="size-[18px]" /></span>
          <span class="text-[14px] font-bold l-ink">바로빌</span>
        </div>
      </div>
      <!-- └ 트리 -->
      <div class="relative ml-8 mt-1 border-l-[1.5px] border-[rgba(28,58,150,.42)] pb-1 pl-6 pt-4">
        <p class="g-cap-strong mb-3" data-pop style="--pd: 550ms">우리 법인·지점 <span class="font-semibold">(회원사)</span></p>
        <ul class="space-y-2.5">
          <li v-for="(m, k) in ['A', 'B', 'C']" :key="m" class="relative" data-pop :style="{ '--pd': `${650 + k * 120}ms` }">
            <span class="d-line d-line-h absolute -left-6 top-1/2 w-6" />
            <div class="g-node !gap-3 !px-3.5 !py-2.5">
              <span class="grid size-8 shrink-0 place-items-center rounded-full bg-[#e3edff] text-[14px] font-extrabold text-[#1f4fd1]">{{ m }}</span>
              <span class="text-[13px] font-bold l-ink">회원사 {{ m }}</span>
              <span class="ml-auto flex flex-wrap justify-end gap-1"><span v-for="s in src" :key="s.t" class="d-chip">{{ s.t }}</span></span>
            </div>
          </li>
        </ul>
      </div>
      <p class="g-cap mt-4 text-center">각 회원사에 계좌·카드·홈택스를 등록합니다</p>
    </div>

    <!-- ===== SaaS 구조 (566:126 · 569:96 공통) ===== -->
    <div v-else-if="kind === 'saas'" class="relative flex flex-col gap-4 @[880px]:flex-row @[880px]:items-center" aria-hidden="true">
      <div class="g-node g-node-primary shrink-0 !gap-3 !p-3.5 @[880px]:w-[200px]" data-pop style="--pd: 100ms">
        <span class="g-icon"><UIcon name="i-tabler-layout-dashboard" class="size-[18px]" /></span>
        <span><span class="block text-[14px] font-bold l-ink">우리 서비스</span><span class="flex items-center gap-1 text-[12px] font-semibold text-[#1f4fd1]">= 파트너 <UIcon name="i-tabler-key" class="size-3.5" />인증키</span></span>
      </div>
      <span class="d-arrow hidden max-w-10 @[880px]:block" data-pop style="--pd: 250ms" />
      <ul class="grid flex-1 gap-2.5 @[520px]:grid-cols-3">
        <li v-for="(m, k) in ['A', 'B', 'C']" :key="m" class="g-node !flex-col !items-start !gap-1.5 !p-3" data-pop :style="{ '--pd': `${350 + k * 120}ms` }">
          <span class="text-[13px] font-bold l-ink">고객사 {{ m }} <span class="text-[#1f4fd1]">= 회원사</span></span>
          <span class="flex flex-wrap gap-1"><span class="d-chip">사업자번호</span><span class="d-chip">인증서</span><span class="d-chip">{{ m }} 명의로 발행</span></span>
        </li>
      </ul>
      <div class="g-win shrink-0 p-3 @[880px]:w-[176px]" data-pop style="--pd: 750ms">
        <p class="text-[12px] font-semibold l-ink-3">지불</p>
        <p class="mt-1.5 flex flex-col gap-1 text-[12px] font-bold @max-[879px]:flex-row @max-[879px]:flex-wrap @max-[879px]:gap-x-5">
          <span class="flex items-center gap-1.5 text-[#1f4fd1]"><span class="size-2.5 rounded-full bg-[#2f6df0]" />파트너가 한꺼번에</span>
          <span class="flex items-center gap-1.5 l-ink-2"><span class="size-2.5 rounded-full border-[1.5px] border-[#2f6df0]" />회원사가 각자</span>
        </p>
      </div>
    </div>

    <!-- ===== 차액형 막대 (569:112) ===== -->
    <div v-else-if="kind === 'margin'" class="relative" aria-hidden="true">
      <div class="g-win p-4">
        <p class="flex items-baseline justify-between text-[12px] font-bold"><span class="l-ink">= 파트너 판매가</span><span class="d-pill !h-6 !bg-[#e3edff]"><UIcon name="i-tabler-arrow-right" class="size-3.5" />차액 정산</span></p>
        <div class="relative mt-3 flex h-7 overflow-hidden rounded-[6px]">
          <span class="flex h-full w-[64%] items-center bg-[var(--g-bar-v)] px-2.5 text-[12px] font-bold text-[#0b1f5c]" data-grow style="--gd: 300ms">공급단가</span>
          <span class="g-hi flex h-full w-[36%] items-center px-2.5 text-[12px] font-bold text-white" data-grow style="--gd: 650ms">+ 판매마진</span>
        </div>
        <p class="mt-2 text-[11px] font-medium l-ink-3">막대 길이는 개념 비율이며 실제 단가가 아닙니다</p>
      </div>
    </div>

    <!-- ===== 요율형 막대 (569:128) ===== -->
    <div v-else-if="kind === 'rate'" class="relative" aria-hidden="true">
      <div class="g-win p-4">
        <div class="flex items-center gap-2.5">
          <span class="flex h-7 flex-1 items-center rounded-[6px] bg-[var(--g-bar-v)] px-2.5 text-[12px] font-bold text-[#0b1f5c]" data-grow style="--gd: 300ms">판매 금액</span>
          <span class="text-[15px] font-extrabold text-[#1f4fd1]">×</span>
          <span class="d-chip !h-7 !px-2.5 !text-[12px]" data-pop style="--pd: 600ms">정해진 요율</span>
          <UIcon name="i-tabler-arrow-right" class="size-4 shrink-0 text-[#1f4fd1]" />
          <span class="g-hi inline-flex h-7 items-center rounded-[6px] px-2.5 text-[12px] font-bold text-white" data-pop style="--pd: 800ms">요율 정산</span>
        </div>
        <p class="mt-3 text-[11px] font-medium l-ink-3">요율 기준은 파트너 등록 후 안내</p>
      </div>
    </div>

    <!-- ===== 문서 기본 구조 한 장 (573:104, 848×140) ===== -->
    <ol v-else-if="kind === 'docsmap'" class="d-arrow-col relative flex items-stretch gap-2 md:items-center" aria-hidden="true">
      <template v-for="(n, k) in docNodes" :key="n.t">
        <li class="g-node !flex-col !items-start !gap-1.5 !p-3 md:min-h-[96px] md:flex-1" :class="n.p && 'g-node-primary'" data-pop :style="{ '--pd': `${100 + k * 120}ms` }">
          <span class="flex items-center gap-2"><span class="g-icon !size-7 !rounded-[7px]"><UIcon :name="n.i" class="size-4" /></span><span class="text-[13px] font-bold l-ink">{{ n.t }}</span></span>
          <span v-if="n.s.length" class="flex flex-wrap gap-1"><span v-for="x in n.s" :key="x" class="d-chip">{{ x }}</span></span>
        </li>
        <span v-if="k < 4" class="d-arrow md:max-w-6" />
      </template>
    </ol>

    <!-- ===== 결제 흐름 (574:266) ===== -->
    <div v-else-if="kind === 'billing'" class="relative" aria-hidden="true">
      <ol class="d-arrow-col flex items-stretch gap-2 md:items-center">
        <template v-for="(n, k) in [{ t: '충전', i: 'i-tabler-wallet' }, { t: 'API 호출', i: 'i-tabler-api' }, { t: '차감', i: 'i-tabler-receipt' }]" :key="n.t">
          <li class="g-node !gap-2.5 !px-3.5 !py-3 md:flex-1" data-pop :style="{ '--pd': `${100 + k * 150}ms` }">
            <span class="g-icon !size-8"><UIcon :name="n.i" class="size-4" /></span>
            <span class="text-[14px] font-bold l-ink">{{ n.t }}</span>
            <span v-if="k === 0" class="ml-auto flex h-6 w-12 items-end gap-0.5"><span v-for="h in [40, 70, 100]" :key="h" class="flex-1 rounded-t-[2px] bg-[#a9c8ff]" :style="{ height: `${h}%` }" data-grow-y style="--gd: 400ms" /></span>
            <span v-if="k === 2" class="ml-auto flex h-6 w-12 items-end gap-0.5"><span v-for="h in [100, 70, 40]" :key="h" class="flex-1 rounded-t-[2px] bg-[#a9c8ff]" :style="{ height: `${h}%` }" data-grow-y style="--gd: 700ms" /></span>
          </li>
          <span v-if="k < 2" class="d-arrow md:max-w-8" />
        </template>
      </ol>
      <p class="mt-3 flex justify-center md:justify-end" data-pop style="--pd: 700ms"><span class="d-pill"><UIcon name="i-tabler-calendar-event" class="size-3.5" />월정액은 매월 1일</span></p>
    </div>

    <!-- ===== 구축형 구성도 (596:228, 576×360) ===== -->
    <div v-else class="relative mx-auto grid max-w-[540px] gap-4 sm:grid-cols-[1fr_auto_96px] sm:items-center" aria-hidden="true">
      <div class="d-dash relative rounded-[14px] border-[1.5px] bg-white/25 p-3.5 pt-8" data-pop style="--pd: 100ms">
        <span class="absolute left-3 top-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#0b1f5c]"><UIcon name="i-tabler-shield-lock" class="size-3.5" />고객사 내부망</span>
        <div class="g-node !gap-2 !px-3 !py-2.5"><span class="g-icon !size-7 !rounded-[7px] !bg-[var(--g-node)] !text-[#1f4fd1] ring-1 ring-[#d5dff3]"><UIcon name="i-tabler-server" class="size-4" /></span><span class="text-[13px] font-bold l-ink">자사 시스템</span></div>
        <span class="d-line d-line-v mx-auto my-1.5 block h-3" />
        <ul class="grid grid-cols-2 gap-2">
          <li v-for="(m, k) in ['발행 모듈', '전송엔진', '관리자 사이트', '수집 모듈 (선택)']" :key="m" class="flex h-10 items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] font-bold" :class="k === 3 ? 'd-dash border-[1.5px] bg-white/70 l-ink-2' : k === 1 ? 'g-node g-node-primary !p-0 !px-2.5 l-ink' : 'g-node !p-0 !px-2.5 l-ink'" data-pop :style="{ '--pd': `${300 + k * 100}ms` }">
            <UIcon :name="['i-tabler-file-invoice', 'i-tabler-send', 'i-tabler-settings', 'i-tabler-download'][k]!" class="size-4 shrink-0 text-[#1f4fd1]" />{{ m }}
          </li>
        </ul>
      </div>
      <div class="flex items-center justify-center gap-1 sm:flex-col" data-pop style="--pd: 700ms">
        <span class="d-arrow !min-w-8 max-sm:hidden sm:!min-w-10" /><span class="d-pill !h-6 !px-2 !text-[11px]"><UIcon name="i-tabler-arrow-down" class="size-3.5 sm:hidden" />직접 연계</span>
      </div>
      <ul class="grid grid-cols-2 gap-2 sm:grid-cols-1">
        <li v-for="(o, k) in ['국세청', '홈택스']" :key="o" class="g-node !gap-1.5 !px-2.5 !py-2.5" data-pop :style="{ '--pd': `${800 + k * 100}ms` }"><UIcon name="i-tabler-building-community" class="size-4 shrink-0 text-[#1f4fd1]" /><span class="text-[13px] font-bold l-ink">{{ o }}</span></li>
      </ul>
      <div class="flex items-center gap-2 sm:col-span-3 sm:justify-center" data-pop style="--pd: 1000ms">
        <span class="d-dash h-6 w-0 border-l-[1.5px] max-sm:hidden" />
        <span class="g-node !gap-2 !px-3 !py-2"><span class="g-icon !size-6 !rounded-[6px]"><UIcon name="i-tabler-api" class="size-3.5" /></span><span><span class="block text-[12px] font-bold l-ink">바로빌</span><span class="block text-[11px] font-medium l-ink-3">모듈 공급 · 유지보수 지원</span></span></span>
      </div>
    </div>
  </figure>
</template>
