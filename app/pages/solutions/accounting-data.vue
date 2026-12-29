<script setup lang="ts">
/**
 * 2. 상황별 솔루션 · 회계·경비 데이터 수집 — 화면설계서 p-sol-work 원문.
 * 기업 내부 업무 효율화 3종(회계·경비 데이터 수집 · 매출증빙 발행 · 입금 확인·정산) 공통 골격의 기준 페이지.
 */
useSeoMeta({ title: '회계·경비 데이터 수집 · 바로빌 개발자센터', description: '통장 입출금, 법인카드 승인·매입, 홈택스 매입매출 자료를 사람이 옮겨 적지 않고 우리 회사 시스템으로 가져옵니다.' })
const pains = [
  '홈택스 엑셀, 통장, 카드 내역을 직접 옮겨 적다 보니 누락·중복이 생기고 맞춰 보는 데 시간이 듭니다.',
  '카드사에서 내역을 내려받아 CSV로 다시 올립니다.',
  '회계 프로그램에 엑셀을 손으로 올립니다.',
  '법인·지점이 여러 곳이라 계좌와 카드가 흩어져 있습니다.'
]
const flow = [
  { source: '통장 입출금', title: '계좌 통합 조회', desc: '여러 은행 계좌의 입출금 내역을 정한 주기로 모아 받습니다.', icon: 'i-tabler-building-bank', to: '/api/bank-account' },
  { source: '법인카드 승인·매입', title: '카드 통합 조회', desc: '법인카드 승인·매입 내역을 카드사별로 모아 받습니다.', icon: 'i-tabler-credit-card', to: '/api/card' },
  { source: '매입매출 세금계산서·현금영수증', title: '홈택스 매입매출조회', desc: '홈택스의 매입·매출 세금계산서와 현금영수증을 모아 조회합니다.', icon: 'i-tabler-report-search', to: '/api/hometax' }
]
const erp = ['전표 대사', '경영 대시보드']
const schedule = [
  { api: '계좌 통합 조회', cycle: ['10분 · 30분 · 1시간 · 4시간 · 1일 중 계좌마다 선택', '주기마다 단가 다름'], scope: ['국내 계좌', '외화계좌'], no: ['예적금 · 대출 · MMF · 카카오뱅크'] },
  { api: '카드 통합 조회', cycle: ['승인내역 6시간(04·10·16·22시) 또는 1일(04시)', '매입내역 1일(04시)', '주기마다 단가 다름'], scope: ['국내·해외 카드 승인내역', '매입'], no: ['체크카드 · 카드 청구내역 · 신한 하이패스 카드 · 현대카드 개인카드'] },
  { api: '홈택스 매입매출조회', cycle: ['하루 1회(세금계산서 오전 5시, 현금영수증 오전 7시 이후)', '호출할 때 새로 수집하지 않음', '인증: 공동인증서 또는 홈택스 부서사용자 아이디'], scope: ['매입·매출 세금계산서', '현금영수증'], no: ['실시간 수집'] }
]
const common = ['처음 신청하면 계좌 · 카드는 3개월 전, 홈택스는 4개월 전 내역부터 함께 수집', '계좌 · 카드는 정기 수집 사이에 즉시 수집 요청 가능', '카드 내역은 승인 · 취소 · 부분취소를 구분해 받음']
const billing = ['계좌는 계좌당, 카드는 카드당(승인·매입 각각), 홈택스는 사업자번호당 월정액 · 계좌 · 카드는 수집 주기마다 단가 다름', '처음 신청한 달은 무료, 다음 달 1일부터 자동 과금', '안 쓰는 계좌·카드는 언제든 해지']
const steps = [
  { title: '테스트 키로 개발', desc: '가입·파트너 등록하면 자동 발급' },
  { title: '계좌·카드·홈택스·인증서 등록', desc: '회원사별로 등록 · 공동인증서 또는 홈택스 부서사용자 아이디' },
  { title: '운영 전환', desc: '인증키 · API 주소를 바꾸고 운영 환경에서 다시 신청' }
]
const cases = [
  { quote: '홈택스 매입 내역을 수시로 ERP업로드 하였으나 현재는 연동으로 자동업로드 됨.', tag: '홈택스' },
  { quote: '매달 경비 전표를 수작업으로 입력하느라 거의 하루동안 입력만 했는데…', tag: '카드' }
]
const faq = [
  { label: '어떤 은행과 카드사를 지원하나요?', content: '은행 21곳과 카드사 13곳을 지원합니다. 명단은 API 개발 문서에서 확인합니다.' },
  { label: '외화계좌나 해외 카드 승인내역도 되나요?', content: '됩니다. 외화계좌 입출금 내역과 국내·해외 카드 승인내역을 함께 받습니다.' },
  { label: '홈택스 자료는 실시간으로 조회되나요?', content: '홈택스 자료는 하루 1회 수집합니다. 세금계산서는 오전 5시, 현금영수증은 오전 7시 이후에 수집합니다.' },
  { label: '법인이 여러 개면 따로 계약하나요?', content: '한 파트너 아래에 법인·지점을 회원사로 등록해 이용합니다. 회원사마다 계좌·카드·홈택스를 등록합니다.' },
  { label: '등록한 계좌를 다른 계좌로 바꿀 수 있나요?', content: '등록한 계좌를 해지하고 새 계좌로 다시 신청합니다.' }
]
</script>

<template>
  <div data-page="sol-work">
    <SubHero
      :breadcrumb="['API 소개', '상황별 솔루션', '기업 내부 업무 효율화']"
      eyebrow="회계·경비 데이터 수집"
      :title="['우리 ERP에 계좌·카드·홈택스', '내역을 자동으로 가져오세요']"
      description="통장 입출금, 법인카드 승인·매입, 홈택스 매입매출 자료를 사람이 옮겨 적지 않고 우리 회사 시스템으로 가져옵니다."
      :primary="{ label: '테스트 시작하기', to: '/signup' }"
      :secondary="{ label: '견적 문의', to: '/support/contact?type=quote' }"
    >
      <template #aside>
        <div class="grid gap-3">
          <BbImageBox caption="계좌·카드·홈택스 내역이 자사 ERP 화면에 모인 장면" icon="i-tabler-layout-dashboard" class="rounded-2xl">
            <component :is="pageIllusts.accountingData.comp" />
          </BbImageBox>
          <ul class="grid grid-cols-3 gap-3 text-center">
            <li class="rounded-xl bg-muted px-3 py-4"><p class="type-small font-semibold text-highlighted">계좌 · 카드 · 홈택스를 한 곳에서</p></li>
            <li class="rounded-xl bg-muted px-3 py-4"><p class="type-small font-semibold text-highlighted">카드사 13곳 승인·매입 내역</p></li>
            <li class="rounded-xl bg-muted px-3 py-4"><p class="type-small font-semibold text-highlighted">은행 21곳 입출금 내역</p></li>
          </ul>
        </div>
      </template>
    </SubHero>

    <section class="bb-section bg-muted" aria-labelledby="sw-pain" data-section="sol-pain">
      <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
        <BbSectionHeader id="sw-pain" eyebrow="이런 상황이라면" title="이런 일을 하고 계신가요?" class="lg:col-span-5" />
        <ul class="grid gap-3 lg:col-span-7">
          <li v-for="p in pains" :key="p" class="flex gap-4 rounded-xl bg-default p-5">
            <UIcon name="i-tabler-alert-circle" class="mt-0.5 size-6 shrink-0 text-muted" />
            <p class="type-body text-default">{{ p }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bb-section bg-default" aria-labelledby="sw-flow" data-section="sol-flow">
      <div class="bb-container">
        <BbSectionHeader id="sw-flow" eyebrow="업무 흐름으로 보는 API" title="업무 순서 위에 쓰는 API" layout="center" />
        <div class="mt-12 grid items-center gap-6 lg:mt-16 lg:grid-cols-[1fr_auto_280px]">
          <ul class="grid gap-3">
            <li v-for="f in flow" :key="f.title" class="grid gap-3 sm:grid-cols-[180px_1fr] sm:items-center">
              <p class="type-small font-semibold text-muted">{{ f.source }}</p>
              <NuxtLink :to="f.to" class="group relative flex gap-4 rounded-2xl bg-default p-5 ring ring-default transition-shadow hover:ring-accented" data-component="ProductRelatedCard">
                <UIcon :name="f.icon" class="size-6 shrink-0 text-accent" />
                <div class="pr-6"><h3 class="type-title text-highlighted">{{ f.title }}</h3><p class="type-small mt-1 text-toned">{{ f.desc }}</p></div>
                <UIcon name="i-tabler-arrow-up-right" class="absolute top-5 right-5 size-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </NuxtLink>
            </li>
          </ul>
          <UIcon name="i-tabler-arrow-right" class="mx-auto size-8 text-dimmed max-lg:rotate-90" />
          <div class="rounded-2xl bg-inverted p-6 text-center dark:bg-elevated dark:ring dark:ring-default">
            <p class="type-h3 text-inverted dark:text-highlighted">우리 ERP</p>
            <ul class="mt-4 flex flex-wrap justify-center gap-2">
              <li v-for="e in erp" :key="e" class="rounded-md bg-white/10 px-3 py-1 type-small text-inverted dark:bg-accented dark:text-default">{{ e }}</li>
            </ul>
          </div>
        </div>

        <h3 class="type-h3 mt-20 text-highlighted">언제 얼마나 자주 가져오나요</h3>
        <div class="mt-6 overflow-x-auto">
          <table class="w-full min-w-[760px] border-t-2 border-inverted text-left" data-component="SubScheduleTable">
            <thead><tr class="border-b border-default type-small text-muted"><th class="w-48 py-3 font-semibold">API</th><th class="py-3 font-semibold">수집 주기</th><th class="py-3 font-semibold">가져오는 범위</th><th class="py-3 font-semibold">못 가져오는 것</th></tr></thead>
            <tbody>
              <tr v-for="r in schedule" :key="r.api" class="border-b border-default align-top">
                <th scope="row" class="py-5 pr-4 type-body font-semibold text-highlighted">{{ r.api }}</th>
                <td class="py-5 pr-4"><p v-for="c in r.cycle" :key="c" class="type-small text-default">{{ c }}</p></td>
                <td class="py-5 pr-4"><p v-for="c in r.scope" :key="c" class="type-small text-default">{{ c }}</p></td>
                <td class="py-5"><p v-for="c in r.no" :key="c" class="type-small text-muted">{{ c }}</p></td>
              </tr>
              <tr class="align-top"><th scope="row" class="py-5 type-body font-semibold text-highlighted">공통</th><td colspan="3" class="py-5"><p v-for="c in common" :key="c" class="type-small text-default">· {{ c }}</p></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="bb-section bg-muted" aria-labelledby="sw-struct" data-section="sol-structure">
      <div class="bb-container">
        <BbSectionHeader id="sw-struct" eyebrow="연동 구조와 과금" title="우리 회사 기준 연동 구조와 과금" layout="center" />
        <div class="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          <SubPartnerDiagram partner="우리 회사(파트너) — 인증키 — 바로빌" :members="['우리 법인·지점 A', '우리 법인·지점 B', '우리 법인·지점 C']" member-note="각 회원사에 계좌·카드·홈택스 등록" :payment="[]" class="bg-default" />
          <div class="rounded-2xl bg-default p-6 sm:p-8">
            <h3 class="type-h3 text-highlighted">과금</h3>
            <ul class="mt-4 space-y-2"><li v-for="b in billing" :key="b" class="type-body flex gap-2 text-default"><UIcon name="i-tabler-check" class="mt-1 size-4 shrink-0 text-accent" />{{ b }}</li></ul>
            <div class="mt-6 rounded-xl bg-muted p-5">
              <p class="type-small font-semibold text-highlighted">예: 계좌 1 · 카드 1 · 홈택스 1이면?</p>
              <p class="type-small mt-2 text-toned">계좌 1개 월정액 + 카드 1장 월정액(승인·매입 각각) + 사업자번호 1개 홈택스 월정액이 매월 1일에 나갑니다. 처음 신청한 달은 무료입니다.</p>
            </div>
            <div class="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              <UButton to="/signup" label="파트너 등록하고 단가 확인" trailing-icon="i-lucide-arrow-right" variant="link" class="px-0" />
              <UButton to="/pricing" label="요금 안내" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
              <UButton to="/solutions/platform" label="고객에게 제공한다면" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <SubSteps id="sw-steps" title="시작 절차" :steps="steps">
      <p class="type-small mt-6 text-center text-muted">
        코드 예시는 각 API 상품 소개 페이지에서 →
        <NuxtLink to="/api/bank-account" class="font-semibold text-accent hover:underline">계좌 통합 조회</NuxtLink> ·
        <NuxtLink to="/api/card" class="font-semibold text-accent hover:underline">카드 통합 조회</NuxtLink> ·
        <NuxtLink to="/api/hometax" class="font-semibold text-accent hover:underline">홈택스 매입매출조회</NuxtLink>
      </p>
    </SubSteps>

    <section class="bb-section-compact bg-default" aria-labelledby="sw-cases" data-section="sol-cases">
      <div class="bb-container">
        <BbSectionHeader id="sw-cases" title="이 상황의 고객사" />
        <ul class="mt-10 grid gap-4 md:grid-cols-2 lg:gap-6">
          <li v-for="c in cases" :key="c.quote" class="flex flex-col rounded-2xl bg-muted p-6 lg:p-8">
            <span class="flex h-10 w-32 items-center justify-center rounded-lg border border-dashed border-accented type-caption text-dimmed">고객사 로고</span>
            <blockquote class="type-title mt-6 flex-1 text-highlighted">「{{ c.quote }}」</blockquote>
            <UBadge :label="c.tag" color="neutral" variant="outline" class="mt-6 self-start" />
          </li>
        </ul>
      </div>
    </section>

    <BbFaqSection title="이 상황에서 자주 묻는 질문" :items="faq" />
    <SubCta :next="[{ label: '매출증빙 발행', to: '/solutions/sales-evidence' }, { label: '입금 확인·정산', to: '/solutions/settlement' }]" />
  </div>
</template>
