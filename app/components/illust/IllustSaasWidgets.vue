<script setup lang="ts">
/**
 * 2-4 SaaS·플랫폼에 탑재 Hero — 설계서 v64 REF-191(디자인 시안 v2).
 * 가운데 대시보드 창(SaaS·ERP) 2행 × 3열 칸(자사 기능 · 바로빌 위젯 · 빈 칸 '+'), 양옆 바로빌 API 위젯 2개씩이 점선으로 빈 칸에 들어감.
 * 위젯 카드: 아이콘 → 라벨 → 설명, 구분선 아래 footer 'BAROBILL API'.
 */
type W = { icon: string, title: string, desc: string }
const left: W[] = [{ icon: 'i-tabler-device-mobile-message', title: '문자', desc: '문자 발송' }, { icon: 'i-tabler-home-search', title: '홈택스 수집', desc: '매입매출자료' }]
const right: W[] = [{ icon: 'i-tabler-message-chatbot', title: '카카오 알림톡', desc: '자동 안내 발송' }, { icon: 'i-tabler-shield-check', title: '사업자상태 조회', desc: '휴폐업 확인' }]
const cells: ({ own: string, icon: string } | W | 'empty')[] = [
  { own: '주문 관리', icon: 'i-tabler-shopping-bag' },
  { icon: 'i-tabler-file-invoice', title: '전자세금계산서', desc: '발행 · 국세청 전송' },
  'empty',
  'empty',
  { icon: 'i-tabler-building-bank', title: '계좌 조회', desc: '입금 확인' },
  { own: '고객 관리', icon: 'i-tabler-users' }
]
</script>

<template>
  <IllustStage label="SaaS·ERP 대시보드의 빈 칸에 바로빌 API 위젯이 들어가 기능이 늘어나는 모습" :ratio="592 / 412" :units="34">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <path d="M 79 33 H 74" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <path d="M 21 66 H 26" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="absolute top-[33%] left-[79%] size-[0.5em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-default ring-2 ring-primary" />
    <span class="absolute top-[66%] left-[21%] size-[0.5em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-default ring-2 ring-primary" />
    <!-- 대시보드 -->
    <div class="illust-float absolute top-1/2 left-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1em] bg-default ring-1 ring-default">
      <div class="flex gap-[0.3em] px-[0.9em] pt-[0.6em]"><i v-for="n in 3" :key="n" class="size-[0.45em] rounded-full bg-accented" /></div>
      <p class="flex items-center gap-[0.45em] px-[0.9em] py-[0.6em] text-[0.6875em] font-bold text-highlighted"><span class="grid size-[1.5em] place-items-center rounded-[0.35em] bg-[#0f1a33] text-white"><UIcon name="i-tabler-layout-grid" class="size-[0.9em]" /></span>SaaS·ERP<span class="ml-auto text-[0.8em] font-normal text-muted">기능</span></p>
      <div class="grid grid-cols-3 gap-[0.45em] px-[0.6em] pb-[0.6em]">
        <template v-for="(c, i) in cells" :key="i">
          <span v-if="c === 'empty'" class="grid aspect-[1/1.05] place-items-center rounded-[0.7em] bg-accent-soft/40 ring-1 ring-accent-line ring-dashed"><UIcon name="i-tabler-plus" class="size-[1em] text-accent" /></span>
          <span v-else-if="'own' in c" class="flex aspect-[1/1.05] flex-col rounded-[0.7em] bg-muted p-[0.55em]"><span class="grid size-[1.6em] place-items-center rounded-[0.4em] bg-default text-muted"><UIcon :name="c.icon" class="size-[1em]" /></span><b class="mt-[0.5em] text-[0.5625em] font-semibold text-toned">{{ c.own }}</b></span>
          <IllustSaasWidget v-else :w="c" class="aspect-[1/1.05]" />
        </template>
      </div>
    </div>
    <!-- 양옆 위젯 -->
    <div class="absolute top-1/2 left-[2%] flex w-[19%] -translate-y-1/2 flex-col gap-[0.8em]"><IllustSaasWidget v-for="w in left" :key="w.title" :w="w" class="illust-float" /></div>
    <div class="absolute top-1/2 right-[2%] flex w-[19%] -translate-y-1/2 flex-col gap-[0.8em]"><IllustSaasWidget v-for="w in right" :key="w.title" :w="w" class="illust-float" /></div>
  </IllustStage>
</template>
