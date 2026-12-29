<script setup lang="ts">
/**
 * 1-2~1-12 상품 Hero 우측 이미지 v2 — 1-1 확정안 문법(뒤 코드 창 · 결과 배지 · BAROBILL API 알약)은 그대로,
 * 앞 물건만 상품마다 고유한 장면(영수증 종이 · 휴대폰 · 플라스틱 카드 · 통장 · 팩스 파일 · 지급 화면 …)으로.
 * 코드 창은 4줄: 위 2줄만 길고(앞 물건 위쪽), 아래 2줄은 짧게 — 앞 물건에 가려 잘리지 않게.
 * 그래픽 내부 목업이라 팔레트 색 예외. 다른 회사 로고·브랜드 색 없음(은행·카드는 A·B·C, 메신저는 흰 화면).
 */
type Tok = [string, string]
const P = 'text-sky-300 font-semibold'
const T = 'text-slate-300'
const K = 'text-slate-400'
const S = 'text-teal-300'
const N = 'text-violet-300'
const code: Record<string, [string, string, string, string, boolean, string]> = {
  // [동사, 대상, 키, 값, 숫자?, 결과]
  'cash-receipt': ['발급', '현금영수증', '금액', '29000', true, '국세청 전송'],
  'hometax': ['수집', '홈택스 매입·매출', '기간', '2026.12', false, '120건 반영'],
  'card': ['조회', '카드 승인 내역', '카드', '3장', true, '승인 수집'],
  'bank-account': ['조회', '계좌 입출금', '계좌', '3곳', true, '입금 확인'],
  'business-status': ['조회', '사업자 상태', '사업자번호', '1,000건', true, '상태 확인'],
  'sms': ['발송', '문자', '받는 사람', '010-****-5678', false, '접수 완료'],
  'kakao': ['발송', '알림톡', '템플릿', '결제 완료 안내', false, '접수 완료'],
  'fax': ['전송', '팩스', '받는 번호', '031-****-5678', false, '전송 완료'],
  'account-holder': ['조회', '예금주', '계좌', 'B은행 1002-***-5678', false, '예금주 확인'],
  'third-party-issuance': ['조회', '발급사실', '승인번호', '2026****1024', false, '발급 확인'],
  'e-document': ['전송', '전자문서', '문서', '거래명세서', false, '열람 확인'],
}
const labels: Record<string, string> = {
  'cash-receipt': '현금영수증이 발급되어 영수증 종이로 나온 모습',
  'hometax': '홈택스 세금계산서가 우리 장부의 매입·매출 내역으로 모인 모습',
  'card': '법인카드 여러 장의 승인 내역이 한 번에 모인 모습',
  'bank-account': '여러 은행 계좌의 입금이 한곳에서 확인된 모습',
  'business-status': '거래처 사업자등록 상태를 조회해 폐업 거래처를 찾은 모습',
  'sms': '고객 휴대폰에 배송 안내 문자가 도착한 모습',
  'kakao': '고객 휴대폰에 결제 완료 알림톡이 도착한 모습',
  'fax': '여러 형식의 파일을 팩스로 보낸 모습',
  'account-holder': '지급 화면에서 예금주가 거래처명과 일치하는지 확인한 모습',
  'third-party-issuance': '받은 세금계산서를 국세청 발급 내역과 대조한 모습',
  'e-document': '보낸 거래명세서의 열람·승인 과정을 확인한 모습',
}
const stamps: Record<string, string> = {
  'cash-receipt': '발급 완료', 'hometax': '120건 수집', 'card': '3장 통합 조회', 'bank-account': '입금 확인', 'business-status': '1,000건 조회',
  'sms': '발송 완료', 'kakao': '발송 완료', 'fax': '전송 완료', 'account-holder': '예금주 일치', 'third-party-issuance': '발급 확인', 'e-document': '승인 완료',
}
const props = withDefaults(defineProps<{ slug: string, motion?: boolean }>(), { motion: true })
const s = computed(() => (code[props.slug] ? props.slug : 'cash-receipt'))
const lines = computed<Tok[][]>(() => {
  const [v, o, k, val, num, r] = code[s.value]!
  return [[[v, P], [`(${o}, {`, T]], [[`  ${k}: `, K], [num ? val : `"${val}"`, num ? N : S]], [['})', T]], [['→ ', 'text-slate-500'], [r, 'text-sky-300']]]
})
const d = (t: number) => (props.motion ? { '--d': t + 's' } : undefined)
// API 알약 → 앞 물건(data-anchor) 연결선: 확정안처럼 물건에 닿게. 물건이 알약 높이까지 내려오지 않으면 꺾어서 아래 모서리에 닿음.
const root = ref<HTMLElement | null>(null)
const link = ref('M 26 82 H 30')
const measure = () => {
  const st = root.value?.querySelector('.illust-canvas') as HTMLElement | null
  const a = st?.querySelector('[data-anchor]') as HTMLElement | null
  if (!st || !a) return
  const S = st.getBoundingClientRect(), R = a.getBoundingClientRect()
  if (!S.width) return
  const x = ((R.left - S.left) / S.width) * 100, b = ((R.bottom - S.top) / S.height) * 100
  link.value = b >= 84 ? `M 26 82 H ${x.toFixed(2)}` : `M 26 82 H ${(x + 6).toFixed(2)} V ${b.toFixed(2)}`
}
onMounted(() => { measure(); setTimeout(measure, 400); document.fonts?.ready.then(measure) })
watch(() => props.slug, () => nextTick(measure))
const files = [['PDF', '#e5484d'], ['HWP', '#2f6fed'], ['JPG', '#8b5cf6'], ['DOCX', '#1e4fd8']]
</script>

<template>
  <div ref="root" class="contents"><IllustStage :label="labels[s]!" :class="{ 'r26-mo': motion }">
    <!-- 뒤: BAROBILL API 코드 패널 (1-1 확정안과 같은 자리·크기) -->
    <div class="absolute top-[5%] left-[4%] w-[60%] overflow-hidden rounded-[0.875em] bg-[#0f1a33] ring-1 ring-white/10">
      <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[1em] py-[0.625em]">
        <i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" />
        <span class="ml-[0.5em] font-mono text-[0.625em] font-semibold tracking-[0.06em] text-slate-300">BAROBILL API</span>
        <span class="r26-pop ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.15em] font-mono text-[0.5625em] font-semibold text-emerald-300" :style="d(1.4)">200 OK</span>
      </div>
      <div class="px-[1em] pt-[0.75em] pb-[4.5em] font-mono text-[0.6875em] leading-[1.75]">
        <p v-for="(ln, i) in lines" :key="i" class="r26-line whitespace-pre" :style="d(0.2 + i * 0.25)"><span v-for="(t, j) in ln" :key="j" :class="t[1]">{{ t[0] }}</span></p>
      </div>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <path :d="link" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="r26-grad absolute bottom-[11%] left-[4%] flex items-center gap-[0.5em] rounded-[0.75em] px-[0.9em] py-[0.6em] text-white">
      <UIcon name="i-tabler-code" class="size-[1.1em]" /><span class="text-[0.8125em] font-bold">BAROBILL API</span>
    </div>

    <!-- ===== 앞 물건: 상품마다 ===== -->
    <!-- 1-2 현금영수증: 영수증 종이 -->
    <template v-if="s === 'cash-receipt'">
      <div class="r26-float absolute top-[21%] left-[60%] w-[32%] text-[1.04em]">
        <div data-anchor class="r26-paper illust-float relative bg-white px-[1.1em] pt-[1.1em] pb-[1.6em] ring-1 ring-default">
          <p class="text-center text-[0.875em] font-bold text-highlighted">현금영수증</p>
          <p class="text-center text-[0.5em] text-muted">(소득공제용)</p>
          <dl class="mt-[0.8em] space-y-[0.35em] border-t border-dashed border-accented pt-[0.7em] text-[0.5625em]">
            <div v-for="r in [['가맹점', '가나상사'], ['거래일시', '12.14 10:12'], ['식별번호', '010-****-5678']]" :key="r[0]" class="flex justify-between"><dt class="text-muted">{{ r[0] }}</dt><dd class="font-mono text-highlighted">{{ r[1] }}</dd></div>
          </dl>
          <div class="mt-[0.7em] flex items-baseline justify-between border-t border-dashed border-accented pt-[0.6em]"><span class="text-[0.5625em] text-muted">합계</span><b class="text-[1em] text-highlighted tabular-nums">29,000<span class="text-[0.7em]">원</span></b></div>
          <div class="mt-[0.8em] flex h-[1.9em] gap-[0.12em]"><i v-for="n in 34" :key="n" class="h-full bg-[#1f2633]" :style="{ width: (n % 3 === 0 ? 0.22 : n % 5 === 0 ? 0.08 : 0.12) + 'em' }" /></div>
          <p class="mt-[0.4em] text-center text-[0.5em] text-muted">국세청 전송 후 승인번호 부여</p>

        </div>
        <span class="r26-pop r26-grad r26-badge absolute -top-[1.6em] -right-[0.4em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
      </div>
    </template>

    <!-- 1-3 홈택스: 세금계산서 묶음 → 장부 -->
    <template v-else-if="s === 'hometax'">
      <div class="absolute top-[46%] left-[31%] w-[25%] text-[1.15em]">
        <div v-for="n in 3" :key="n" class="absolute w-full rounded-[0.6em] bg-white p-[0.7em] ring-1 ring-default" :class="n === 3 && 'illust-float'" :data-anchor="n === 3 ? '' : undefined" :style="{ top: (n - 1) * 0.8 + 'em', left: (n - 1) * 0.8 + 'em' }">
          <div class="flex items-center gap-[0.35em]" :class="n < 3 && 'invisible'"><UIcon name="i-tabler-file-invoice" class="size-[1em] text-accent" /><span class="text-[0.5625em] font-bold text-highlighted">세금계산서</span></div>
          <i class="mt-[0.5em] block h-[0.3em] w-[80%] rounded-full bg-muted" /><i class="mt-[0.3em] block h-[0.3em] w-[55%] rounded-full bg-muted" />
          <p class="mt-[0.5em] text-right text-[0.625em] font-bold text-highlighted tabular-nums" :class="n < 3 && 'invisible'">1,320,000</p>
        </div>
      </div>
      <UIcon name="i-tabler-arrow-right" class="absolute top-[60%] left-[61.5%] size-[1.6em] text-accent" />
      <div class="r26-float absolute top-[30%] left-[65%] w-[32%] text-[1.15em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <p class="text-[0.75em] font-bold text-highlighted">매입·매출 내역</p><p class="text-[0.5em] text-muted">2026.12 · 자동 수집</p>
          <div class="mt-[0.5em] border-t border-default pt-[0.2em]">
            <div v-for="(r, i) in [['A COMPANY', '매출'], ['B COMPANY', '매입'], ['C COMPANY', '매출'], ['D COMPANY', '매입']]" :key="i" class="flex items-center justify-between py-[0.32em] text-[0.5625em]" :class="i ? 'border-t border-muted' : ''"><span class="font-semibold text-highlighted">{{ r[0] }}</span><span class="rounded-full px-[0.6em] text-[0.9em] font-semibold" :class="r[1] === '매출' ? 'bg-accent-soft text-accent' : 'bg-muted text-toned'">{{ r[1] }}</span></div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[2.4em] -right-[0.6em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-4 카드: 플라스틱 카드 3장 + 승인 알림 -->
    <template v-else-if="s === 'card'">
      <div class="absolute top-[42%] left-[30%] w-[40%]">
        <div v-for="(c, n) in [['#c9d3e6', '#e3e8f2', '**2096'], ['#5b7cff', '#2f56f0', '**7310'], ['#16213d', '#2b3a63', '**4821']]" :key="n" class="absolute aspect-[1.586] w-full rounded-[0.8em] p-[0.9em]" :class="n === 2 && 'illust-float'" :data-anchor="n === 2 ? '' : undefined" :style="{ top: n * 1.3 + 'em', left: n * 1.1 + 'em', background: `linear-gradient(135deg, ${c[0]}, ${c[1]})` }">
          <div class="flex items-start justify-between"><i class="h-[1.3em] w-[1.8em] rounded-[0.3em] bg-[linear-gradient(135deg,#f6d98b,#d9b25a)]" /><span class="text-[0.5625em] font-bold" :class="n ? 'text-white/80' : 'text-[#4a5365]'">법인카드</span></div>
          <p class="mt-[1.6em] font-mono text-[0.75em] tracking-[0.08em]" :class="n ? 'text-white' : 'text-[#4a5365]'">•••• •••• •••• {{ c[2].slice(2) }}</p>
        </div>
      </div>
      <div class="r26-float absolute top-[24%] left-[67%] w-[30%] text-[1.12em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <p class="text-[0.6875em] font-bold text-highlighted">승인 내역</p>
          <div class="mt-[0.4em] space-y-[0.4em]">
            <div v-for="r in [['**4821', '330,000'], ['**7310', '126,500'], ['**2096', '15,000']]" :key="r[0]" class="flex items-center justify-between text-[0.5625em]"><span class="font-mono text-toned">{{ r[0] }}</span><b class="text-highlighted tabular-nums">{{ r[1] }}</b></div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[2.4em] -right-[0.4em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-5 계좌: 은행 통장 3개 + 입금 알림 -->
    <template v-else-if="s === 'bank-account'">
      <div data-anchor class="absolute top-[38%] left-[32%] w-[33%] space-y-[0.5em] text-[1.15em]">
        <div v-for="(b, n) in [['A은행', '••1234', '#2962ff'], ['B은행', '••5678', '#5b5bd6'], ['C은행', '••9012', '#64748b']]" :key="n" class="flex items-center gap-[0.6em] rounded-[0.75em] bg-white p-[0.6em] ring-1 ring-default" :class="n === 0 && 'illust-float'">
          <span class="grid size-[2em] place-items-center rounded-[0.55em] text-white" :style="{ background: b[2] }"><UIcon name="i-tabler-building-bank" class="size-[1.1em]" /></span>
          <div><p class="text-[0.625em] font-bold text-highlighted">{{ b[0] }}</p><p class="font-mono text-[0.5em] text-muted">기업 통장 {{ b[1] }}</p></div>
          <UIcon name="i-tabler-check" class="ml-auto size-[1em] text-accent" />
        </div>
      </div>
      <div class="r26-float absolute top-[26%] left-[67%] w-[30%] text-[1.12em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <div class="flex items-center gap-[0.4em]"><span class="grid size-[1.6em] place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-arrow-down-left" class="size-[0.9em]" /></span><span class="text-[0.625em] font-bold text-highlighted">입금</span><span class="ml-auto text-[0.5em] text-muted">A은행 · 10:12</span></div>
          <p class="mt-[0.6em] text-[1.0625em] font-bold text-accent tabular-nums">+1,100,000<span class="text-[0.7em]">원</span></p>
          <p class="text-[0.5625em] text-toned">(주)한빛물산 · 주문 #1024</p>
          <span class="r26-pop r26-grad r26-badge absolute -top-[1.5em] -right-[0.4em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-6 사업자 상태: 사업자등록증 + 조회 결과 -->
    <template v-else-if="s === 'business-status'">
      <div data-anchor class="absolute top-[34%] left-[32%] w-[30%] rounded-[0.5em] text-[1.15em] bg-white p-[0.4em] ring-1 ring-default">
        <div class="rounded-[0.3em] border border-accented px-[0.8em] py-[0.7em]">
          <p class="text-center text-[0.75em] font-bold tracking-[0.2em] text-highlighted">사업자등록증</p>
          <dl class="mt-[0.6em] space-y-[0.3em] text-[0.5em]">
            <div v-for="r in [['등록번호', '456-78-*****'], ['상호', 'D COMPANY'], ['개업일', '2019.03.02']]" :key="r[0]" class="flex gap-[0.6em]"><dt class="w-[4em] text-muted">{{ r[0] }}</dt><dd class="font-semibold text-highlighted">{{ r[1] }}</dd></div>
          </dl>
          <i class="mt-[0.6em] ml-auto block size-[2.2em] rounded-full border-2 border-[#e5484d]/40" />
        </div>
      </div>
      <div class="r26-float absolute top-[26%] left-[64%] w-[33%] text-[1.12em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <div class="flex items-center gap-[0.4em]"><UIcon name="i-tabler-search" class="size-[1em] text-accent" /><span class="text-[0.625em] font-bold text-highlighted">사업자 상태 조회</span></div>
          <div class="mt-[0.5em] space-y-[0.35em]">
            <div v-for="r in [['A COMPANY', '계속사업자', false], ['D COMPANY', '폐업자', true], ['E COMPANY', '휴업자', true]]" :key="String(r[0])" class="flex items-center justify-between rounded-[0.4em] px-[0.4em] py-[0.25em] text-[0.5625em]" :class="r[0] === 'D COMPANY' && 'bg-[#fff4f0]'"><span class="font-semibold text-highlighted">{{ r[0] }}</span><span class="rounded-full px-[0.6em] text-[0.9em] font-semibold" :class="r[2] ? 'bg-[#ffe9e2] text-[#d4532b]' : 'bg-muted text-toned'">{{ r[1] }}</span></div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[2.4em] -right-[0.4em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-7 문자 · 1-8 알림톡: 휴대폰 -->
    <template v-else-if="s === 'sms' || s === 'kakao'">
      <div class="r26-float absolute top-[9%] left-[62%] w-[31%] text-[1.15em]">
        <div data-anchor class="illust-float relative aspect-[0.5] rounded-[1.6em] bg-[#16213d] p-[0.35em]">
          <div class="flex h-full flex-col overflow-hidden rounded-[1.3em] bg-[#f3f5f9]">
            <div class="flex items-center justify-between px-[0.9em] pt-[0.6em] text-[0.5em] font-semibold text-highlighted"><span>9:41</span><i class="h-[0.9em] w-[4em] rounded-full bg-[#16213d]" /><span>●●</span></div>
            <div class="mt-[0.5em] flex items-center gap-[0.4em] border-b border-default bg-white px-[0.8em] py-[0.5em]"><span class="grid size-[1.6em] place-items-center rounded-full bg-accent-soft text-accent"><UIcon :name="s === 'sms' ? 'i-tabler-message-2' : 'i-tabler-message-circle'" class="size-[0.9em]" /></span><span class="text-[0.5625em] font-bold text-highlighted">{{ s === 'sms' ? '1588-0000' : 'A COMPANY' }}</span></div>
            <div class="p-[0.7em]">
              <div v-if="s === 'sms'" class="rounded-[0.8em] rounded-tl-[0.2em] bg-white px-[0.7em] py-[0.6em] text-[0.5625em] leading-[1.55] text-default ring-1 ring-default">[가나상사] 주문하신 상품의 배송이 시작되었습니다. 운송장 번호를 확인해 주세요.</div>
              <div v-else class="overflow-hidden rounded-[0.8em] rounded-tl-[0.2em] bg-white ring-1 ring-default">
                <p class="bg-accent-soft px-[0.7em] py-[0.45em] text-[0.5625em] font-bold text-accent">알림톡 도착</p>
                <div class="px-[0.7em] py-[0.55em] text-[0.5625em] leading-[1.55] text-default">결제가 완료되었습니다.<br><span class="text-muted">주문번호</span> 2412-0081<br><span class="text-muted">결제금액</span> <b class="text-highlighted">110,000원</b></div>
                <p class="mx-[0.6em] mb-[0.6em] rounded-[0.4em] bg-primary py-[0.35em] text-center text-[0.5em] font-bold text-white">주문 내역 보기</p>
              </div>
              <p class="mt-[0.3em] text-[0.45em] text-muted">오전 10:12</p>
            </div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute top-[58%] -left-[5em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-9 팩스: 팩스 문서 + 보낼 수 있는 파일 형식 -->
    <template v-else-if="s === 'fax'">
      <div class="r26-float absolute top-[32%] left-[33%] w-[37%] text-[1.15em]">
        <div data-anchor class="illust-float relative rounded-[0.6em] bg-white p-[1em] ring-1 ring-default">
          <div class="flex items-center justify-between border-b-2 border-[#1f2633] pb-[0.4em]"><b class="text-[0.875em] tracking-[0.3em] text-highlighted">견적서</b><span class="rounded-[0.3em] bg-[#1f2633] px-[0.5em] text-[0.5em] font-bold text-white">FAX</span></div>
          <p class="mt-[0.5em] text-[0.5em] text-muted">받는 곳 B COMPANY · 031-****-5678</p>
          <div class="mt-[0.5em] space-y-[0.3em]"><i v-for="w in [92, 76, 84, 60]" :key="w" class="block h-[0.32em] rounded-full bg-muted" :style="{ width: w + '%' }" /></div>
          <div class="mt-[0.7em] flex items-baseline justify-between border-t border-default pt-[0.5em]"><span class="text-[0.5em] text-muted">합계</span><b class="text-[0.875em] text-highlighted tabular-nums">2,420,000원</b></div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[1.5em] -right-[1.2em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
      <div class="absolute top-[30%] left-[75%] grid w-[21%] text-[1.1em] grid-cols-2 gap-[0.5em]">
        <div v-for="(f, i) in files" :key="f[0]" class="r26-line grid aspect-square place-items-center rounded-[0.7em] bg-white ring-1 ring-default" :style="d(0.6 + i * 0.2)">
          <div class="text-center"><UIcon name="i-tabler-file-filled" class="size-[1.5em]" :style="{ color: f[1] }" /><p class="text-[0.5em] font-bold" :style="{ color: f[1] }">{{ f[0] }}</p></div>
        </div>
      </div>
    </template>

    <!-- 1-10 예금주: 지급 등록 화면 -->
    <template v-else-if="s === 'account-holder'">
      <div class="r26-float absolute top-[32%] left-[34%] w-[46%] text-[1.15em]">
        <div data-anchor class="illust-float relative rounded-[0.875em] bg-white p-[1em] ring-1 ring-default">
          <p class="text-[0.75em] font-bold text-highlighted">지급 등록</p><p class="text-[0.5em] text-muted">거래처 B COMPANY</p>
          <div class="mt-[0.6em] grid grid-cols-[0.8fr_1.2fr] gap-[0.4em]">
            <div><p class="text-[0.5em] text-muted">은행</p><div class="mt-[0.2em] flex items-center justify-between rounded-[0.4em] px-[0.5em] py-[0.35em] text-[0.5625em] font-semibold text-highlighted ring-1 ring-accented">B은행<UIcon name="i-tabler-chevron-down" class="size-[0.9em] text-muted" /></div></div>
            <div><p class="text-[0.5em] text-muted">계좌번호</p><div class="mt-[0.2em] rounded-[0.4em] px-[0.5em] py-[0.35em] font-mono text-[0.5625em] text-highlighted ring-1 ring-accented">1002-***-5678</div></div>
          </div>
          <p class="mt-[0.5em] flex items-center justify-center gap-[0.3em] rounded-[0.45em] bg-primary py-[0.45em] text-[0.5625em] font-bold text-white"><UIcon name="i-tabler-search" class="size-[1em]" />예금주 조회</p>
          <div class="mt-[0.5em] flex items-center justify-between rounded-[0.45em] bg-accent-soft px-[0.6em] py-[0.45em] text-[0.5625em]"><span class="text-toned">예금주</span><b class="text-highlighted">B COMPANY</b><span class="flex items-center gap-[0.2em] font-bold text-accent"><UIcon name="i-tabler-circle-check-filled" class="size-[1em]" />거래처명 일치</span></div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[1.6em] -right-[1.6em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-11 제3자 발급사실: 받은 세금계산서 ↔ 국세청 발급 내역 -->
    <template v-else-if="s === 'third-party-issuance'">
      <div data-anchor class="absolute top-[44%] left-[30%] w-[30%] rounded-[0.75em] text-[1.15em] bg-white p-[0.8em] ring-1 ring-default">
        <div class="flex items-center gap-[0.35em]"><UIcon name="i-tabler-file-invoice" class="size-[1em] text-toned" /><span class="text-[0.5625em] font-bold text-highlighted">받은 세금계산서</span></div>
        <dl class="mt-[0.5em] space-y-[0.3em] border-t border-default pt-[0.5em] text-[0.5em]">
          <div v-for="r in [['승인번호', '2026****1024'], ['공급자', '(주)한빛물산'], ['공급가액', '1,000,000']]" :key="r[0]" class="flex justify-between"><dt class="text-muted">{{ r[0] }}</dt><dd class="font-semibold text-highlighted">{{ r[1] }}</dd></div>
        </dl>
      </div>
      <div class="absolute top-[58%] left-[61.5%] grid size-[2.2em] -translate-x-1/2 place-items-center rounded-full bg-white text-accent ring-1 ring-accent-line"><UIcon name="i-tabler-arrows-exchange" class="size-[1.1em]" /></div>
      <div class="r26-float absolute top-[28%] left-[64%] w-[33%] text-[1.12em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <div class="flex items-center gap-[0.35em]"><UIcon name="i-tabler-building-bank" class="size-[1em] text-accent" /><span class="text-[0.625em] font-bold text-highlighted">국세청 발급 내역</span></div>
          <div class="mt-[0.5em] space-y-[0.32em] border-t border-default pt-[0.5em]">
            <div v-for="r in ['승인번호', '공급자', '공급가액', '작성일자']" :key="r" class="flex items-center justify-between text-[0.5625em]"><span class="text-toned">{{ r }}</span><span class="flex items-center gap-[0.2em] font-semibold text-accent"><UIcon name="i-tabler-check" class="size-[1em]" />일치</span></div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[2.4em] -right-[0.4em]" :style="d(1.7)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>

    <!-- 1-12 전자문서: 거래명세서 + 열람·승인 진행 -->
    <template v-else>
      <div data-anchor class="absolute top-[40%] left-[31%] w-[32%] rounded-[0.75em] text-[1.15em] bg-white p-[0.9em] ring-1 ring-default">
        <div class="flex items-center gap-[0.35em]"><UIcon name="i-tabler-file-text" class="size-[1em] text-accent" /><span class="text-[0.625em] font-bold text-highlighted">거래명세서</span><span class="ml-auto font-mono text-[0.45em] text-muted">TS-2412-081</span></div>
        <div class="mt-[0.5em] space-y-[0.3em] border-t border-default pt-[0.5em]"><i v-for="w in [90, 70, 82]" :key="w" class="block h-[0.32em] rounded-full bg-muted" :style="{ width: w + '%' }" /></div>
        <div class="mt-[0.6em] flex items-baseline justify-between border-t border-default pt-[0.45em]"><span class="text-[0.5em] text-muted">합계금액</span><b class="text-[0.75em] text-highlighted tabular-nums">3,300,000원</b></div>
      </div>
      <div class="r26-float absolute top-[28%] left-[65%] w-[32%] text-[1.12em]">
        <div class="illust-float relative rounded-[0.875em] bg-white p-[0.9em] ring-1 ring-default">
          <p class="text-[0.625em] font-bold text-highlighted">(주)한빛물산</p>
          <div class="mt-[0.5em] space-y-[0.55em]">
            <div v-for="(r, i) in [['보냄', '12.10 09:00'], ['열람', '12.10 10:12'], ['승인', '12.10 11:30']]" :key="r[0]" class="r26-line flex items-center gap-[0.5em] text-[0.5625em]" :style="d(0.9 + i * 0.3)"><span class="grid size-[1.5em] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.9em]" /></span><b class="text-highlighted">{{ r[0] }}</b><span class="ml-auto font-mono text-[0.9em] text-muted">{{ r[1] }}</span></div>
          </div>
          <span class="r26-pop r26-grad r26-badge absolute -top-[2.4em] -right-[0.4em]" :style="d(1.9)"><UIcon name="i-tabler-circle-check-filled" class="size-[1.25em]" /><span>{{ stamps[s] }}</span></span>
        </div>
      </div>
    </template>
  </IllustStage></div>
</template>

<style scoped>
.r26-grad { background: linear-gradient(90deg, #4b5bf6 0%, #6f8dff 55%, #8fb9ff 100%); box-shadow: 0 0.6em 1.4em -0.5em rgb(75 91 246 / .55); }
.r26-badge { display: flex; align-items: center; gap: 0.5em; border-radius: 0.75em; padding: 0.6em 1em 0.6em 0.7em; color: #fff; font-size: 0.875em; font-weight: 700; white-space: nowrap; }
.r26-badge :deep(svg), .r26-badge > span:first-child { font-size: 1em; }
.r26-paper { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 0.5em), 95% 100%, 90% calc(100% - 0.5em), 85% 100%, 80% calc(100% - 0.5em), 75% 100%, 70% calc(100% - 0.5em), 65% 100%, 60% calc(100% - 0.5em), 55% 100%, 50% calc(100% - 0.5em), 45% 100%, 40% calc(100% - 0.5em), 35% 100%, 30% calc(100% - 0.5em), 25% 100%, 20% calc(100% - 0.5em), 15% 100%, 10% calc(100% - 0.5em), 5% 100%, 0 calc(100% - 0.5em)); }
.r26-mo .r26-line { animation: r26-line 7s cubic-bezier(.2, .7, .2, 1) infinite both; animation-delay: var(--d); }
.r26-mo .r26-pop { animation: r26-pop 7s cubic-bezier(.3, 1.4, .5, 1) infinite both; animation-delay: var(--d); }
.r26-mo .r26-float { animation: r26-float 6s ease-in-out 2s infinite; }
@keyframes r26-line { 0% { opacity: 0; transform: translateX(-0.4em) } 6%, 90% { opacity: 1; transform: none } 98%, 100% { opacity: 0 } }
@keyframes r26-pop { 0% { opacity: 0; transform: scale(.6) } 6%, 90% { opacity: 1; transform: none } 98%, 100% { opacity: 0 } }
@keyframes r26-float { 50% { transform: translateY(-0.32em) } }
@media (prefers-reduced-motion: reduce) { .r26-mo .r26-line, .r26-mo .r26-pop, .r26-mo .r26-float { animation: none; } }
</style>
