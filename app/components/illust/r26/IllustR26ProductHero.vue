<script setup lang="ts">
/**
 * 1-2~1-12 상품 Hero 우측 이미지 — 1-1 확정안(IllustTaxHero)과 같은 문법.
 * 뒤 왼쪽 위: BAROBILL API 코드 패널(한글 의사코드, 실제 경로 없음) · 앞: 상품 결과 화면 카드 + 결과 배지 · 왼쪽 아래: API 노드와 연결선.
 * 모션(motion=true): 앞 카드 천천히 뜨기, 코드 줄 차례로, 결과 배지 톡 튀기. 움직임 줄이기 설정이면 멈춤. 그래픽 내부 목업이라 팔레트 색 예외.
 */
type Tok = [string, string]
type KV = [string, string]
type Row = { a: string, b?: string, c?: string, tag?: string, warn?: boolean, hi?: boolean }
type Front =
  | { kind: 'kv', icon: string, title: string, badge?: string, kv: KV[], foot?: KV }
  | { kind: 'rows', icon: string, title: string, sub?: string, rows: Row[] }
  | { kind: 'msg', icon: string, title: string, from: string, text: string, btn?: string }
type Hero = { label: string, code: Tok[][], front: Front, stamp: string, seal?: boolean }

const P = 'text-sky-300 font-semibold'
const T = 'text-slate-300'
const K = 'text-slate-400'
const S = 'text-teal-300'
const N = 'text-violet-300'
const fn = (verb: string, arg: string): Tok[] => [[verb, P], [`(${arg}, {`, T]]
const kv = (k: string, v: string, num = false): Tok[] => [[`  ${k}: `, K], [num ? v : `"${v}"`, num ? N : S]]
const end = (r: string): Tok[][] => [[['})', T]], [['→ ', 'text-slate-500'], [r, 'text-sky-300']]]

const heroes: Record<string, Hero> = {
  'cash-receipt': {
    label: '주문 결제 정보로 현금영수증을 발급하고 국세청 전송까지 완료한 모습',
    code: [fn('발급', '현금영수증'), kv('용도', '소득공제'), kv('휴대폰', '010-****-5678'), kv('금액', '29000', true), ...end('국세청 전송')],
    front: { kind: 'kv', icon: 'i-tabler-receipt', title: '현금영수증', badge: '소득공제', kv: [['가맹점', '가나상사'], ['거래일시', '2026.12.14 10:12'], ['식별번호', '010-****-5678'], ['상품', '정기 구독 1개월']], foot: ['합계금액', '29,000'] },
    stamp: '발급 완료',
  },
  'hometax': {
    label: '홈택스 매입·매출 세금계산서가 우리 회계 시스템에 자동으로 모인 모습',
    code: [fn('수집', '홈택스 매입·매출'), kv('사업자', '(주)바로상사'), kv('기간', '2026.12'), ...end('새 내역 120건')],
    front: { kind: 'rows', icon: 'i-tabler-file-invoice', title: '매입·매출 내역', sub: '2026.12 · 자동 수집', rows: [{ a: '12.14', b: 'A COMPANY', c: '1,320,000', tag: '매출' }, { a: '12.14', b: 'B COMPANY', c: '860,000', tag: '매입', hi: true }, { a: '12.13', b: 'C COMPANY', c: '2,480,000', tag: '매출' }, { a: '12.12', b: 'D COMPANY', c: '440,000', tag: '매입' }] },
    stamp: '120건 수집',
  },
  'card': {
    label: '여러 법인카드의 승인 내역이 한 화면에 모인 모습',
    code: [fn('조회', '카드 승인 내역'), kv('카드', '3장', true), kv('기간', '2026.12'), ...end('승인 내역 수집')],
    front: { kind: 'rows', icon: 'i-tabler-credit-card', title: '카드 사용내역', sub: '법인카드 3장 · 12월', rows: [{ a: '**4821', b: '소프트웨어 구독', c: '330,000', tag: '승인' }, { a: '**7310', b: '거래처 식대', c: '126,500', tag: '승인', hi: true }, { a: '**2096', b: '택시', c: '15,000', tag: '승인' }, { a: '**4821', b: '사무용품', c: '48,000', tag: '승인' }] },
    stamp: '3장 통합 조회',
  },
  'bank-account': {
    label: '여러 은행 계좌의 입출금 내역이 우리 시스템에 모여 입금이 확인된 모습',
    code: [fn('조회', '계좌 입출금'), kv('계좌', '3곳', true), kv('주기', '10분'), ...end('입금 확인')],
    front: { kind: 'rows', icon: 'i-tabler-building-bank', title: '입출금 내역', sub: '계좌 3곳 · 오늘', rows: [{ a: 'A은행', b: '(주)한빛물산', c: '+1,100,000', tag: '입금', hi: true }, { a: 'B은행', b: '임대료', c: '-2,200,000', tag: '출금' }, { a: 'A은행', b: '다온유통', c: '+330,000', tag: '입금' }, { a: 'C은행', b: '통신비', c: '-88,000', tag: '출금' }] },
    stamp: '입금 확인',
  },
  'business-status': {
    label: '거래처 사업자등록번호로 휴업·폐업 상태를 한 번에 확인한 모습',
    code: [fn('조회', '사업자 상태'), kv('사업자번호', '1,000건', true), ...end('휴업·폐업 확인')],
    front: { kind: 'rows', icon: 'i-tabler-building', title: '거래처 사업자 상태', sub: '1,000건 일괄 조회', rows: [{ a: '123-45-*****', b: 'A COMPANY', tag: '계속사업자' }, { a: '234-56-*****', b: 'B COMPANY', tag: '계속사업자' }, { a: '456-78-*****', b: 'D COMPANY', tag: '폐업자', warn: true, hi: true }, { a: '567-89-*****', b: 'E COMPANY', tag: '휴업자', warn: true }] },
    stamp: '1,000건 조회',
  },
  'sms': {
    label: '주문 단계에 맞춰 고객에게 안내 문자가 자동으로 발송된 모습',
    code: [fn('발송', '문자'), kv('받는 사람', '010-****-5678'), kv('내용', '배송 시작 안내'), ...end('접수 완료')],
    front: { kind: 'msg', icon: 'i-tabler-message-2', title: '문자 메시지', from: '1588-0000', text: '[가나상사] 주문하신 상품의 배송이 시작되었습니다. 운송장 번호를 확인해 주세요.' },
    stamp: '발송 완료',
  },
  'kakao': {
    label: '결제 완료 시 고객에게 알림톡이 자동으로 발송된 모습',
    code: [fn('발송', '알림톡'), kv('템플릿', '결제 완료 안내'), kv('받는 사람', '010-****-5678'), ...end('접수 완료')],
    front: { kind: 'msg', icon: 'i-tabler-message-circle', title: '알림톡', from: 'A COMPANY', text: '결제가 완료되었습니다.\n주문번호 2412-0081 · 결제금액 110,000원', btn: '주문 내역 보기' },
    stamp: '발송 완료',
  },
  'fax': {
    label: '우리 시스템의 견적서를 팩스로 바로 보낸 모습',
    code: [fn('전송', '팩스'), kv('받는 번호', '031-****-5678'), kv('파일', '견적서.pdf'), ...end('전송 완료')],
    front: { kind: 'kv', icon: 'i-tabler-printer', title: '견적서', badge: 'FAX', kv: [['보낸 곳', 'A COMPANY'], ['받는 곳', 'B COMPANY'], ['품목', '사무용품 외 3건'], ['장수', '2장']], foot: ['합계', '2,420,000'] },
    stamp: '전송 완료',
  },
  'account-holder': {
    label: '지급 전에 계좌의 예금주가 거래처명과 일치하는지 확인한 모습',
    code: [fn('조회', '예금주'), kv('은행', 'B은행'), kv('계좌번호', '1002-***-5678'), ...end('예금주 확인')],
    front: { kind: 'kv', icon: 'i-tabler-id', title: '지급 계좌 확인', badge: '거래처 B COMPANY', kv: [['은행', 'B은행'], ['계좌번호', '1002-***-5678'], ['예금주', 'B COMPANY'], ['거래처명', 'B COMPANY']], foot: ['확인 결과', '일치'] },
    stamp: '예금주 일치',
  },
  'third-party-issuance': {
    label: '받은 세금계산서가 국세청에 실제로 발급된 것인지 확인한 모습',
    code: [fn('조회', '발급사실'), kv('승인번호', '2026****1024'), ...end('국세청 발급 확인')],
    front: { kind: 'kv', icon: 'i-tabler-file-search', title: '국세청 발급 내역', badge: '전자세금계산서', kv: [['승인번호', '2026****1024'], ['작성일자', '2026.12.10'], ['공급자', '(주)한빛물산'], ['공급받는자', '(주)새솔테크']], foot: ['공급가액', '1,000,000'] },
    stamp: '발급 확인', seal: true,
  },
  'e-document': {
    label: '거래명세서를 전자문서로 보내고 상대방의 열람·승인을 확인한 모습',
    code: [fn('전송', '전자문서'), kv('문서', '거래명세서'), kv('받는 곳', '(주)한빛물산'), ...end('열람 · 승인 확인')],
    front: { kind: 'kv', icon: 'i-tabler-file-text', title: '거래명세서', badge: 'TS-2412-081', kv: [['공급자', '(주)바로상사'], ['공급받는자', '(주)한빛물산'], ['품목', '원두 블렌드 외 1건'], ['상태', '열람 12.10']], foot: ['합계금액', '3,300,000'] },
    stamp: '승인 완료',
  },
}
const props = withDefaults(defineProps<{ slug: string, motion?: boolean }>(), { motion: true })
const h = computed(() => heroes[props.slug] ?? heroes['cash-receipt']!)
const d = (t: number) => (props.motion ? { '--d': t + 's' } : undefined)
</script>

<template>
  <IllustStage :label="h.label" :class="{ 'r26-mo': motion }">
    <!-- 뒤: BAROBILL API 코드 패널 (1-1과 같은 자리·크기) -->
    <div class="absolute top-[5%] left-[4%] w-[60%] overflow-hidden rounded-[0.875em] bg-[#0f1a33] ring-1 ring-white/10">
      <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[1em] py-[0.625em]">
        <i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" />
        <span class="ml-[0.5em] font-mono text-[0.625em] font-semibold tracking-[0.06em] text-slate-300">BAROBILL API</span>
        <span class="r26-pop ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.15em] font-mono text-[0.5625em] font-semibold text-emerald-300" :style="d(1.6)">200 OK</span>
      </div>
      <div class="px-[1em] pt-[0.75em] pb-[3.25em] font-mono text-[0.6875em] leading-[1.75]">
        <p v-for="(ln, i) in h.code" :key="i" class="r26-line whitespace-pre" :style="d(0.2 + i * 0.2)"><span v-for="(t, j) in ln" :key="j" :class="t[1]">{{ t[0] }}</span></p>
      </div>
    </div>

    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <path d="M 26 82 H 30" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="r26-grad absolute bottom-[11%] left-[4%] flex items-center gap-[0.5em] rounded-[0.75em] px-[0.9em] py-[0.6em] text-white">
      <UIcon name="i-tabler-code" class="size-[1.1em]" /><span class="text-[0.8125em] font-bold">BAROBILL API</span>
    </div>

    <!-- 앞: 결과 화면 카드 + 결과 배지 -->
    <div class="absolute top-[30%] left-[30%] w-[64%]">
      <div class="r26-float illust-float relative rounded-[0.875em] bg-default p-[1.125em] ring-1 ring-default">
        <div class="flex items-center gap-[0.5em]">
          <span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="h.front.icon" class="size-[1.1em]" /></span>
          <span class="text-[0.875em] font-bold text-highlighted">{{ h.front.title }}</span>
          <span v-if="h.front.kind === 'kv' && h.front.badge" class="ml-auto rounded-full bg-muted px-[0.7em] py-[0.2em] text-[0.5625em] font-semibold text-toned">{{ h.front.badge }}</span>
          <span v-else-if="h.front.kind === 'rows' && h.front.sub" class="ml-auto text-[0.5625em] text-muted">{{ h.front.sub }}</span>
          <span v-else-if="h.front.kind === 'msg'" class="ml-auto text-[0.5625em] text-muted">{{ h.front.from }}</span>
        </div>

        <template v-if="h.front.kind === 'kv'">
          <dl class="mt-[1em] grid grid-cols-2 gap-x-[1em] gap-y-[0.75em] border-t border-default pt-[0.875em]">
            <div v-for="p in h.front.kv" :key="p[0]"><dt class="text-[0.625em] text-muted">{{ p[0] }}</dt><dd class="mt-[0.15em] truncate text-[0.75em] font-semibold text-highlighted">{{ p[1] }}</dd></div>
          </dl>
          <div v-if="h.front.foot" class="mt-[0.875em] flex items-baseline justify-between border-t border-default pt-[0.75em]">
            <span class="text-[0.625em] text-muted">{{ h.front.foot[0] }}</span>
            <span class="text-[0.9375em] font-bold text-highlighted tabular-nums">{{ h.front.foot[1] }}<span v-if="/\d$/.test(h.front.foot[1])" class="text-[0.75em] font-semibold">원</span></span>
          </div>
        </template>

        <div v-else-if="h.front.kind === 'rows'" class="mt-[0.75em] border-t border-default pt-[0.25em]">
          <div v-for="(r, i) in h.front.rows" :key="i" class="flex items-center gap-[0.6em] rounded-[0.4em] px-[0.4em] py-[0.42em] text-[0.625em]" :class="r.hi ? 'bg-accent-soft' : ''">
            <span class="w-[7.2em] shrink-0 truncate font-mono text-toned">{{ r.a }}</span>
            <span class="min-w-0 flex-1 truncate font-semibold text-highlighted">{{ r.b }}</span>
            <span v-if="r.c" class="shrink-0 tabular-nums font-semibold" :class="r.c.startsWith('+') ? 'text-accent' : 'text-highlighted'">{{ r.c }}</span>
            <span v-if="r.tag" class="w-[5.6em] shrink-0 rounded-full py-[0.15em] text-center text-[0.9em] font-semibold" :class="r.warn ? 'bg-[#fff1ec] text-[#d4532b]' : 'bg-muted text-toned'">{{ r.tag }}</span>
          </div>
        </div>

        <div v-else class="mt-[0.875em] border-t border-default pt-[0.875em]">
          <p class="rounded-[0.75em] rounded-tl-[0.2em] bg-muted px-[0.9em] py-[0.7em] text-[0.6875em] leading-[1.6] whitespace-pre-line text-default">{{ h.front.text }}</p>
          <span v-if="h.front.btn" class="mt-[0.6em] block rounded-[0.5em] bg-primary py-[0.5em] text-center text-[0.625em] font-bold text-white">{{ h.front.btn }}</span>
        </div>

        <span class="r26-pop r26-grad absolute -top-[2.2em] right-[1em] flex items-center gap-[0.5em] rounded-[0.75em] py-[0.6em] pr-[1em] pl-[0.7em] text-white" :style="d(1.9)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span class="text-[0.875em] font-bold whitespace-nowrap">{{ h.stamp }}</span></span>
      </div>
      <div v-if="h.seal" class="pointer-events-none absolute top-[36%] right-[5%] aspect-square w-[19%] opacity-70"><IllustSeal faint class="size-full text-[0.85em]" /></div>
    </div>
  </IllustStage>
</template>

<style scoped>
.r26-grad { background: linear-gradient(90deg, #4b5bf6 0%, #6f8dff 55%, #8fb9ff 100%); box-shadow: 0 0.6em 1.4em -0.5em rgb(75 91 246 / .55); }
.r26-mo .r26-line { animation: r26-line 7s cubic-bezier(.2, .7, .2, 1) infinite both; animation-delay: var(--d); }
.r26-mo .r26-pop { animation: r26-pop 7s cubic-bezier(.3, 1.4, .5, 1) infinite both; animation-delay: var(--d); }
.r26-mo .r26-float { animation: r26-float 6s ease-in-out infinite; }
@keyframes r26-line { 0% { opacity: 0; transform: translateX(-0.4em) } 6%, 90% { opacity: 1; transform: none } 98%, 100% { opacity: 0 } }
@keyframes r26-pop { 0% { opacity: 0; transform: scale(.6) } 6%, 90% { opacity: 1; transform: none } 98%, 100% { opacity: 0 } }
@keyframes r26-float { 50% { transform: translateY(-0.4em) } }
@media (prefers-reduced-motion: reduce) { .r26-mo .r26-line, .r26-mo .r26-pop, .r26-mo .r26-float { animation: none; } }
</style>
