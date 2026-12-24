<script setup lang="ts">
/**
 * r24 · 이미지 제작 목록(v67) 대조 후 빠진 그림 — r23과 같은 색·라운드·그림자.
 * sec-ai / sec-guard: 03-2 연동·보안 카드(전 상품 공통, 어두운 카드 위) · ghost-*: 05 함께 활용하는 API 현재 카드 아래 옅은 그림
 * docs-structure: API 문서 › 기본구조 '한눈에 보는 구조' · pay-flow: 요금 안내 › 결제 흐름
 */
const props = defineProps<{ kind: 'sec-ai' | 'sec-guard' | 'ghost-doc' | 'ghost-bank' | 'ghost-chart' | 'ghost-building' | 'docs-structure' | 'pay-flow', w?: number, h?: number }>()
const W = { 'sec-ai': 400, 'sec-guard': 400, 'ghost-doc': 307, 'ghost-bank': 307, 'ghost-chart': 307, 'ghost-building': 307, 'docs-structure': 784, 'pay-flow': 592 }
const H = { 'sec-ai': 344, 'sec-guard': 344, 'ghost-doc': 176, 'ghost-bank': 176, 'ghost-chart': 176, 'ghost-building': 176, 'docs-structure': 200, 'pay-flow': 90 }
const guard = [
  { t: 'TLS 1.2 전 구간 암호화', ic: 'i-tabler-arrows-exchange', pos: 'top-[34px] left-[18px]' },
  { t: 'Field Level 암호화', ic: 'i-tabler-forms', pos: 'top-[34px] right-[18px]' },
  { t: 'AES-256 저장 암호화', ic: 'i-tabler-database', pos: 'bottom-[34px] left-[18px]' },
  { t: 'KMS 암호키 관리', ic: 'i-tabler-key', pos: 'bottom-[34px] right-[18px]' }
]
const chain = [
  { t: '개발자 계정', s: '가입 · 로그인', ic: 'i-tabler-user' },
  { t: '파트너', s: '인증키 테스트 · 운영', ic: 'i-tabler-key', hi: true },
  { t: '회원사', s: '사업자번호 단위', ic: 'i-tabler-building' },
  { t: '바로빌 API', s: 'REST · SOAP', ic: 'i-tabler-code', api: true },
  { t: '국세청·은행·카드사', s: '전송 · 수집', ic: 'i-tabler-building-bank' }
]
const pay = [
  { t: '충전', s: '콘솔에서 충전', ic: 'i-tabler-wallet' },
  { t: 'API 호출', s: '건별 호출', ic: 'i-tabler-code' },
  { t: '차감', s: '월정액은 매월 1일', ic: 'i-tabler-receipt' }
]
const isGhost = computed(() => props.kind.startsWith('ghost'))
</script>

<template>
  <div class="r24 relative overflow-hidden font-sans text-[#1f2633]" :style="{ width: (w ?? W[kind]) + 'px', height: (h ?? H[kind]) + 'px' }">
   <div class="absolute top-1/2 left-1/2 -translate-1/2" :style="{ width: W[kind] + 'px', height: H[kind] + 'px' }">
    <!-- ===== 03-2 카드: AI에 최적화된 개발 문서 — 문서 화면 + 문서를 읽고 쓴 코드(AI가 API를 직접 호출하지 않음) ===== -->
    <template v-if="kind === 'sec-ai'">
      <div class="absolute top-[30px] left-[22px] w-[300px] rounded-[18px] border border-[#e6eaf1] bg-white r24-lift">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[14px] py-[10px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /><span class="ml-[8px] text-[11px] text-[#8a93a5]">API 개발 문서</span></div>
        <div class="px-[16px] pt-[14px] pb-[16px]">
          <span class="text-[11px] font-semibold text-primary">REST API · 세금계산서</span>
          <b class="mt-[2px] block text-[17px] leading-[1.3]">세금계산서 발행</b>
          <div class="mt-[12px] flex flex-wrap gap-[6px]"><span class="r24-ic flex items-center gap-[4px] rounded-[8px] px-[10px] py-[5px] text-[12px] font-semibold text-white"><UIcon name="i-tabler-sparkles" class="size-[14px]" />AI 도구에서 열기</span><span v-for="c in ['OpenAPI', 'llms.txt']" :key="c" class="rounded-[8px] bg-[#f1f4f9] px-[9px] py-[5px] text-[12px] font-semibold text-[#4a5365]">{{ c }}</span></div>
          <div class="mt-[14px] space-y-[8px]"><div v-for="(r, i) in ['공급자 정보', '공급받는자 정보']" :key="i" class="flex items-center border-t border-[#f1f3f7] pt-[8px] text-[12px]"><span class="text-[#4a5365]">{{ r }}</span><span class="ml-auto text-[11px] font-semibold text-primary">필수</span></div></div>
        </div>
      </div>
      <div class="absolute right-[20px] bottom-[26px] w-[252px] overflow-hidden rounded-[18px] bg-[#111a2e] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
        <div class="flex items-center gap-[8px] border-b border-white/8 px-[14px] py-[10px]"><UIcon name="i-tabler-file-code" class="size-[15px] text-[#9db6ff]" /><b class="text-[12px] text-white/85">문서를 읽고 작성한 코드</b></div>
        <div class="space-y-[4px] px-[14px] pt-[10px] pb-[14px] font-mono text-[12px] leading-[1.55] text-white/80">
          <div><span class="font-bold text-[#7ea2ff]">발행</span>(세금계산서, {</div>
          <div class="pl-[14px]">공급자: <span class="text-[#5fe0c1]">"(주)바로상사"</span></div>
          <div class="pl-[14px]">합계금액: <span class="text-[#c7b3ff]">1100000</span></div>
          <div>})</div>
        </div>
      </div>
    </template>

    <!-- ===== 03-2 카드: 민감한 데이터까지 안전한 보호 — 가운데 방패 + 암호화 4가지 ===== -->
    <template v-else-if="kind === 'sec-guard'">
      <i class="absolute top-1/2 left-1/2 size-[188px] -translate-1/2 rounded-full border-2 border-dashed border-[#5b7bd6]/45" />
      <i class="absolute top-1/2 left-1/2 size-[124px] -translate-1/2 rounded-full bg-white/6" />
      <div class="absolute top-1/2 left-1/2 grid size-[92px] -translate-1/2 place-items-center rounded-[26px] bg-white r24-lift"><span class="r24-ic grid size-[58px] place-items-center rounded-[17px] text-white"><UIcon name="i-tabler-shield-lock" class="size-[30px]" /></span></div>
      <div v-for="g in guard" :key="g.t" class="absolute flex items-center gap-[8px] rounded-[14px] bg-white px-[11px] py-[9px] r24-lift" :class="g.pos">
        <span class="grid size-[28px] place-items-center rounded-[8px] bg-[#eaf0ff] text-primary"><UIcon :name="g.ic" class="size-[16px]" /></span><b class="text-[12.5px] whitespace-nowrap">{{ g.t }}</b>
      </div>
    </template>

    <!-- ===== 05 카드 아래 옅은 그림(선 하나 굵기 · 옅은 블루) — currentColor라 다크 모드에서도 색만 바뀜 ===== -->
    <template v-else-if="isGhost">
      <svg class="absolute right-[18px] bottom-[-10px] text-[#2962ff] opacity-[0.22]" width="92" height="104" viewBox="0 0 92 104" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <template v-if="kind === 'ghost-doc'"><path d="M10 104V12a8 8 0 0 1 8-8h40l24 24v76" /><path d="M58 4v20a4 4 0 0 0 4 4h20" /><path d="M26 46h40M26 62h40M26 78h24" /></template>
        <template v-else-if="kind === 'ghost-bank'"><path d="M6 40 46 14l40 26" /><path d="M10 40h72" /><path d="M20 48v40M36 48v40M56 48v40M72 48v40" /><path d="M8 96h76" /></template>
        <template v-else-if="kind === 'ghost-chart'"><path d="M14 104V62a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v42" /><path d="M40 104V38a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v66" /><path d="M66 104V16a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v88" /></template>
        <template v-else><path d="M16 104V14a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v90" /><path d="M32 28h8M52 28h8M32 46h8M52 46h8M32 64h8M52 64h8" /><path d="M40 104V84h12v20" /></template>
      </svg>
    </template>

    <!-- ===== API 문서 › 기본구조: 개발자 계정 → 파트너 → 회원사 → 바로빌 API → 국세청·은행·카드사 ===== -->
    <template v-else-if="kind === 'docs-structure'">
      <div class="absolute inset-x-[8px] top-1/2 flex -translate-y-1/2 items-center">
        <template v-for="(c, i) in chain" :key="c.t">
          <div class="relative w-[136px] shrink-0 rounded-[18px] border bg-white px-[12px] pt-[16px] pb-[14px] text-center r24-lift" :class="c.hi ? 'border-primary ring-2 ring-primary/15' : 'border-[#e6eaf1]'">
            <span class="mx-auto grid size-[42px] place-items-center rounded-[12px]" :class="c.api || c.hi ? 'r24-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon :name="c.ic" class="size-[21px]" /></span>
            <b class="mt-[10px] block text-[14px] leading-[1.3] whitespace-nowrap">{{ c.t }}</b>
            <span class="mt-[2px] block text-[11.5px] whitespace-nowrap text-[#6b7487]">{{ c.s }}</span>
          </div>
          <span v-if="i < chain.length - 1" class="flex flex-1 items-center text-[#9db6ff]"><i class="h-0 flex-1 border-t-2 border-[#bcd0ff]" /><UIcon name="i-tabler-chevron-right" class="-ml-[6px] size-[16px] [&_path]:stroke-[2.5]" /></span>
        </template>
      </div>
    </template>

    <!-- ===== 요금 안내 › 결제 흐름: 충전 → API 호출 → 차감 ===== -->
    <template v-else-if="kind === 'pay-flow'">
      <div class="absolute inset-x-[4px] top-1/2 flex -translate-y-1/2 items-center">
        <template v-for="(p, i) in pay" :key="p.t">
          <div class="flex w-[172px] shrink-0 items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[12px] py-[11px] r24-lift">
            <span class="grid size-[38px] shrink-0 place-items-center rounded-[11px]" :class="i === 1 ? 'r24-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon :name="p.ic" class="size-[19px]" /></span>
            <div class="min-w-0"><b class="block text-[14px] leading-[1.3]">{{ p.t }}</b><span class="block text-[11.5px] whitespace-nowrap text-[#6b7487]">{{ p.s }}</span></div>
          </div>
          <span v-if="i < pay.length - 1" class="flex flex-1 items-center text-[#9db6ff]"><i class="h-0 flex-1 border-t-2 border-[#bcd0ff]" /><UIcon name="i-tabler-chevron-right" class="-ml-[6px] size-[16px] [&_path]:stroke-[2.5]" /></span>
        </template>
      </div>
    </template>
   </div>
  </div>
</template>

<style scoped>
.r24-lift { box-shadow: 0 16px 32px -14px rgba(30, 41, 59, 0.22), 0 2px 6px -2px rgba(30, 41, 59, 0.08); }
.r24-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 6px 12px -5px rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
</style>
