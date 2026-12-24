<script setup lang="ts">
// 2-2~2-6 넓은 Hero(1120×467) — 2-1 확정 구성(가운데 API 코드 창 + 양옆 데이터 카드 + 아래 결과 알약)을 페이지별 흐름에 맞춤.
// 모션 순서: 왼쪽(입력) 카드 → 코드 창이 호출을 받음 → 오른쪽(결과) 카드 → 결과 알약. motion=false면 멈춘 화면.
type Seg = [string, string?]
type Row = [string, string, string, ('up' | 'ok' | 'wait')?]
type Card = { t: string, s: string, ic: string, tag: string, rows: Row[] }
type Scene = { code: Seg[][], left: Card, right: Card, pill: string }
const props = withDefaults(defineProps<{ scene: 'issue' | 'settle' | 'saas' | 'resell' | 'si', motion?: boolean }>(), { motion: true })

const K = 'font-bold text-[#7ea2ff]'
const S = 'text-[#5fe0c1]'
const V = 'text-[#c7b3ff]'
const R = 'text-[#9db6ff]'
const scenes: Record<string, Scene> = {
  issue: {
    left: { t: '우리 회사 시스템', s: '주문·결제 정보', ic: 'i-tabler-shopping-cart', tag: '거래 발생', rows: [['주문', '(주)한빛물산', '1,100,000원'], ['결제', '새봄상사', '55,000원'], ['주문', '(주)다온유통', '330,000원']] },
    code: [[['발급', K], ['(세금계산서 · 현금영수증, {']], [['  거래처: '], ['"(주)한빛물산"', S]], [['  금액: '], ['1,100,000', V]], [['})']], [['→ 발급 · 국세청 전송 완료', R]]],
    right: { t: '증빙 발급', s: '세금계산서 · 현금영수증', ic: 'i-tabler-file-invoice', tag: '자동 발급', rows: [['세금계산서', '(주)한빛물산', '전송 완료', 'ok'], ['현금영수증', '새봄상사', '발급 완료', 'ok'], ['세금계산서', '(주)다온유통', '전송 완료', 'ok']] },
    pill: '주문 정보로 증빙 발급 완료',
  },
  settle: {
    left: { t: '여러 은행 계좌', s: '입출금 내역', ic: 'i-tabler-building-bank', tag: '자동 수집', rows: [['A은행', '••1234 입금', '+880,000원', 'up'], ['B은행', '••5678 입금', '+1,200,000원', 'up'], ['C은행', '••9012 출금', '-350,000원']] },
    code: [[['조회', K], ['(계좌 입출금, {']], [['  계좌: '], ['3곳', V]], [['  주기: '], ['"10분"', S]], [['})']], [['→ 입금 내역 수집 완료', R]]],
    right: { t: '입금 확인', s: '주문·청구와 대조', ic: 'i-tabler-receipt', tag: '자동 대조', rows: [['주문 #1024', '880,000원', '입금 확인', 'ok'], ['청구 #0311', '1,200,000원', '입금 확인', 'ok'], ['주문 #1026', '440,000원', '입금 대기', 'wait']] },
    pill: '입금 내역과 주문 자동 대조',
  },
  saas: {
    left: { t: '우리 서비스', s: 'SaaS · ERP', ic: 'i-tabler-layout-dashboard', tag: '기능 추가', rows: [['발급', '전자세금계산서', '추가됨', 'ok'], ['조회', '계좌 입출금', '추가됨', 'ok'], ['전송', '알림톡 · 문자', '추가됨', 'ok']] },
    code: [[['연동', K], ['(발급 · 조회 · 전송, {']], [['  서비스: '], ['"우리 ERP"', S]], [['  고객: '], ['"전체"', V]], [['})']], [['→ 고객 화면에 기능 반영', R]]],
    right: { t: '우리 고객', s: '서비스 안에서 바로 사용', ic: 'i-tabler-users', tag: '사용 중', rows: [['고객사 1', '세금계산서 발급', '사용 중', 'ok'], ['고객사 2', '계좌 조회', '사용 중', 'ok'], ['고객사 3', '알림톡 전송', '사용 중', 'ok']] },
    pill: '필요한 기능을 우리 서비스 안에',
  },
  resell: {
    left: { t: '바로빌 API', s: '재판매 가능한 기능', ic: 'i-tabler-api', tag: '공급', rows: [['발급', '전자세금계산서', '공급단가'], ['조회', '계좌 입출금', '공급단가'], ['전송', '알림톡 · 문자', '공급단가']] },
    code: [[['판매', K], ['(전자세금계산서, {']], [['  판매단가: '], ['"직접 설정"', S]], [['  고객사: '], ['3곳', V]], [['})']], [['→ 판매수익 정산', R]]],
    right: { t: '파트너의 고객사', s: '이용료 결제', ic: 'i-tabler-building-store', tag: '판매수익', rows: [['고객사 1', '세금계산서 발급', '이용 중', 'ok'], ['고객사 2', '계좌 조회', '이용 중', 'ok'], ['고객사 3', '알림톡 전송', '이용 중', 'ok']] },
    pill: '고객의 서비스 이용을 판매수익으로',
  },
  si: {
    left: { t: 'SI · 외주 개발사', s: '고객사 시스템 구축', ic: 'i-tabler-code', tag: '연동', rows: [['1', '인증키 발급', '완료', 'ok'], ['2', '테스트 연동', '완료', 'ok'], ['3', '운영 전환', '완료', 'ok']] },
    code: [[['구축', K], ['(고객사 시스템, {']], [['  기능: '], ['"발급 · 조회 · 수집"', S]], [['  고객사: '], ['3곳', V]], [['})']], [['→ 고객사 3곳 연결 완료', R]]],
    right: { t: '고객사 시스템', s: '반복 기능은 API로', ic: 'i-tabler-building', tag: '연결됨', rows: [['A사', 'ERP', '연결됨', 'ok'], ['B사', '그룹웨어', '연결됨', 'ok'], ['C사', '쇼핑몰', '연결됨', 'ok']] },
    pill: '고객사 3곳 시스템 연결 완료',
  },
}
const sc = computed(() => scenes[props.scene]!)
// 순서: 왼쪽 카드 0.2s → 행 → 코드 1.4s~ → 오른쪽 카드 3.2s → 행 → 알약 4.4s
const md = (t: number) => (props.motion ? { '--d': t + 's' } : undefined)
const cards = computed(() => [{ c: sc.value.left, x: 'left-[30px]', t: 0.2 }, { c: sc.value.right, x: 'right-[30px]', t: 3.2 }])
</script>

<template>
  <div class="relative overflow-hidden font-sans text-[#1f2633]" :class="{ 'r25-mo': motion }" style="width: 1120px; height: 467px">
    <div class="absolute top-[64px] left-[350px] w-[420px] overflow-hidden rounded-[22px] bg-[#111a2e] shadow-[0_24px_48px_-20px_rgba(16,24,40,0.55)]">
      <div class="flex items-center gap-[7px] border-b border-white/8 px-[18px] py-[13px]"><i v-for="n in 3" :key="n" class="size-[10px] rounded-full bg-white/18" /><span class="ml-[10px] font-mono text-[13px] tracking-[0.04em] text-white/75">BAROBILL API</span><span class="r25-pop ml-auto rounded-[6px] bg-[#1f3b2f] px-[8px] py-[2px] font-mono text-[12px] text-[#5fe0c1]" :style="md(2.9)">200 OK</span></div>
      <div class="space-y-[7px] pt-[16px] pr-[40px] pb-[26px] pl-[60px] font-mono text-[15px] leading-[1.5] whitespace-pre text-white/80">
        <div v-for="(ln, i) in sc.code" :key="i" class="r25-row" :style="md(1.4 + i * 0.3)"><span v-for="(g, j) in ln" :key="j" :class="g[1]">{{ g[0] }}</span></div>
      </div>
    </div>
    <div v-for="(o, k) in cards" :key="k" class="r25-lift r25-pop absolute top-[166px] w-[340px] rounded-[22px] border border-[#e6eaf1] bg-white" :class="o.x" :style="md(o.t)">
      <div class="flex items-center gap-[12px] border-b border-[#eef1f5] px-[20px] py-[16px]"><span class="r25-ic grid size-[40px] place-items-center rounded-[11px] text-white"><UIcon :name="o.c.ic" class="size-[20px]" /></span><div class="min-w-0"><b class="block text-[17px] leading-[1.3]">{{ o.c.t }}</b><span class="text-[13px] text-[#6b7487]">{{ o.c.s }}</span></div><span class="ml-auto shrink-0 rounded-full bg-[#eaf0ff] px-[10px] py-[3px] text-[12px] font-semibold text-primary">{{ o.c.tag }}</span></div>
      <div class="px-[20px] py-[10px]">
        <div v-for="(r, i) in o.c.rows" :key="i" class="r25-row flex items-center gap-[10px] py-[7px] text-[14px]" :class="i ? 'border-t border-[#f1f3f7]' : ''" :style="md(o.t + 0.25 + i * 0.2)">
          <span class="w-[78px] shrink-0 truncate font-semibold text-[#4a5365]">{{ r[0] }}</span><span class="truncate text-[#8a93a5]">{{ r[1] }}</span>
          <b v-if="r[3] === 'ok' || r[3] === 'wait'" class="ml-auto flex shrink-0 items-center gap-[4px] text-[13px]" :class="r[3] === 'ok' ? 'text-primary' : 'text-[#8a93a5]'"><UIcon :name="r[3] === 'ok' ? 'i-tabler-circle-check-filled' : 'i-tabler-clock'" class="size-[15px]" />{{ r[2] }}</b>
          <b v-else class="ml-auto shrink-0 tabular-nums" :class="r[3] === 'up' ? 'text-primary' : 'text-[#1f2633]'">{{ r[2] }}</b>
        </div>
      </div>
    </div>
    <div class="r25-pop absolute bottom-[34px] left-1/2 flex -translate-x-1/2 items-center gap-[10px] rounded-full bg-primary px-[18px] py-[10px] text-white shadow-[0_10px_20px_-10px_rgba(41,98,255,0.7)]" :style="md(4.4)"><UIcon name="i-tabler-circle-check" class="size-[18px]" /><b class="text-[14px] whitespace-nowrap">{{ sc.pill }}</b></div>
  </div>
</template>

<style scoped>
.r25-lift { box-shadow: 0 16px 32px -14px rgba(30, 41, 59, 0.22), 0 2px 6px -2px rgba(30, 41, 59, 0.08); }
.r25-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 6px 12px -5px rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
.r25-mo .r25-pop, .r25-mo .r25-row { animation: r25-in 7s cubic-bezier(.2, .7, .2, 1) infinite both; animation-delay: var(--d); }
.r25-pop { --y: 10px; }
.r25-row { --y: 6px; }
@keyframes r25-in { 0% { opacity: 0; transform: translateY(var(--y)) } 8%, 86% { opacity: 1; transform: none } 96%, 100% { opacity: 0; transform: none } }
@media (prefers-reduced-motion: reduce) { .r25-mo .r25-pop, .r25-mo .r25-row { animation: none; } }
</style>
