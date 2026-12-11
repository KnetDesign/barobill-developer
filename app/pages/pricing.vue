<script setup lang="ts">
/** 6. 요금 안내 — 화면설계서 p-pricing 원문. 구체 단가는 비공개(파트너 등록 후 콘솔). BASIC/BULK 구분 없음. */
useSeoMeta({ title: '요금 안내 · 바로빌 개발자센터', description: '서비스마다 건당 또는 월정액으로 냅니다. 단가는 파트너 등록 후 콘솔에서 바로 확인할 수 있습니다.' })
const rows = [
  { s: '전자세금계산서', unit: '발행 건당', when: '발행할 때 차감', note: '—' },
  { s: '전자세금계산서 구축형', unit: '견적', when: '', note: '구축비 방식 · 월 사용료 방식 제공 여부', review: true },
  { s: '현금영수증 발행', unit: '발행 건당', when: '발행할 때 차감', note: '다음 날 국세청 일괄 전송, 결과는 다음 날 14시 이후 확정' },
  { s: '전자문서', unit: '', when: '', note: '', review: true },
  { s: '팩스 전송', unit: '장당', when: '보낼 때 차감', note: '보내는 양과 관계없이 같은 단가' },
  { s: '사업자등록상태조회', unit: '조회 건당', when: '조회할 때 차감', note: '오류 시 과금', review: true },
  { s: '예금주 성명 조회', unit: '조회 건당', when: '조회할 때 차감', note: '' },
  { s: '제3자세금계산서발급사실조회', unit: '조회 건당', when: '조회할 때 차감', note: '' },
  { s: '문자 전송 · 카카오 메시지 전송', unit: '', when: '', note: '', review: true },
  { s: '홈택스 매입매출조회', unit: '월정액', when: '신청한 달 무료, 다음 달 1일 자동 과금', note: '중도 해지 가능 · 일할계산·환불 없음' },
  { s: '계좌 통합 조회', unit: '계좌당 월정액 (수집 주기별로 다름)', when: '신청한 달 무료, 다음 달 1일 자동 과금', note: '중도 해지 가능 · 일할계산·환불 없음' },
  { s: '카드 통합 조회', unit: '카드당 월정액', when: '신청한 달 무료, 다음 달 1일 자동 과금', note: '중도 해지 가능 · 일할계산·환불 없음' }
]
const examples = [
  { title: '계좌 1 · 카드 1 · 홈택스 1', tag: '우리 회사 장부용', desc: '계좌 1개 월정액 + 카드 1장 월정액 + 홈택스 월정액, 매월 1일. 신청한 달은 무료' },
  { title: '세금계산서 월 300건', tag: '주문 시스템 발행', desc: '발행 300건 × 건당 단가를 충전 포인트에서 차감. 월 기본료 없음' },
  { title: '팩스 하루 3장', tag: '서류 발송', desc: '보낸 장수 × 장당 단가. 보내는 양과 관계없이 같은 단가' }
]
const flow = ['충전', 'API 호출', '차감']
const faq = [
  { label: '숨은 비용이 있나요?', content: '월 기본료 · 연동비 · 도입비 · 유지보수비 · 기술지원비가 없고, 언제든 해지할 수 있습니다.' },
  { label: '비용이 예상보다 커지면 어떻게 하나요?' },
  { label: '안 쓰는 계좌에도 돈이 나가나요?', content: '해지하면 다음 달부터 나가지 않습니다.' },
  { label: '법인이 여러 개면 요금을 합쳐서 계산하나요?' }
]
</script>

<template>
  <div data-page="pricing">
    <SubHero
      eyebrow="요금 안내"
      :title="['월 기본료와 연동·도입·유지보수·기술지원 비용 없이,', '필요한 만큼만']"
      description="서비스마다 건당 또는 월정액으로 냅니다. 단가는 파트너 등록 후 콘솔에서 바로 확인할 수 있습니다."
      :primary="{ label: '파트너 등록하고 단가 확인', to: '/signup' }"
      :secondary="{ label: '견적 문의 (등록 없이)', to: '/support/contact?type=quote' }"
    />

    <section class="bb-section bg-muted" aria-labelledby="pr-table" data-section="pricing-table">
      <div class="bb-container">
        <BbSectionHeader id="pr-table" title="무엇에 얼마가 나가나요" />
        <div class="mt-10 overflow-x-auto rounded-2xl bg-default">
          <table class="w-full min-w-[880px] text-left" data-component="PricingTable">
            <thead><tr class="border-b border-default type-small text-muted"><th class="px-6 py-4 font-semibold">서비스</th><th class="px-4 py-4 font-semibold">과금 단위</th><th class="px-4 py-4 font-semibold">언제 나가나</th><th class="px-4 py-4 font-semibold">알아 둘 것</th><th class="w-44 px-6 py-4 font-semibold">단가</th></tr></thead>
            <tbody>
              <tr v-for="(r, i) in rows" :key="r.s" class="border-b border-default align-top last:border-0">
                <th scope="row" class="px-6 py-4 type-body font-semibold text-highlighted">{{ r.s }}<ConfirmTag v-if="r.review" label="화면설계서 미기재·확인 필요 칸 있음" /></th>
                <td class="px-4 py-4 type-small text-default">{{ r.unit || '—' }}</td>
                <td class="px-4 py-4 type-small text-default">{{ r.when || '—' }}</td>
                <td class="px-4 py-4 type-small text-toned">{{ r.note || '—' }}</td>
                <td v-if="i === 0" :rowspan="rows.length" class="border-l border-default px-6 py-4 align-middle">
                  <p class="type-small text-toned">파트너 등록 후<br>콘솔에서 확인</p>
                  <UButton to="/signup" label="등록하고 확인" trailing-icon="i-lucide-arrow-right" variant="link" class="mt-2 px-0" size="sm" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="bb-section bg-default" aria-labelledby="pr-ex" data-section="pricing-examples">
      <div class="bb-container">
        <BbSectionHeader id="pr-ex" title="자주 묻는 구성은 이렇게 계산합니다"><p class="mt-3"><ConfirmTag label="예시 문구 (제안)" /></p></BbSectionHeader>
        <ul class="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-6">
          <li v-for="e in examples" :key="e.title" class="flex flex-col rounded-2xl bg-muted p-6 lg:p-8">
            <UBadge :label="e.tag" color="neutral" variant="outline" class="self-start" />
            <h3 class="type-h3 mt-4 text-highlighted">{{ e.title }}</h3>
            <p class="type-body mt-2 flex-1 text-toned">{{ e.desc }}</p>
            <UButton to="/signup" label="단가 확인" trailing-icon="i-lucide-arrow-right" variant="link" class="mt-4 self-start px-0" />
          </li>
        </ul>
      </div>
    </section>

    <section class="bb-section bg-muted" aria-labelledby="pr-who" data-section="pricing-payment">
      <div class="bb-container grid gap-6 lg:grid-cols-2">
        <div class="rounded-2xl bg-default p-6 lg:p-8">
          <BbSectionHeader id="pr-who" title="누가 낼까요" />
          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <div class="rounded-xl bg-muted p-5"><h3 class="type-title text-highlighted">파트너가 한꺼번에</h3><p class="type-small mt-1 text-toned">고객사에 바로빌 결제를 따로 요구하지 않아도 됩니다</p></div>
            <div class="rounded-xl bg-muted p-5"><h3 class="type-title text-highlighted">회원사가 각자</h3><p class="type-small mt-1 text-toned">회원사가 직접 충전하고 차감</p></div>
          </div>
          <p class="type-small mt-4 text-muted">인증키마다 정할 수 있습니다</p>
        </div>
        <div class="rounded-2xl bg-default p-6 lg:p-8">
          <BbSectionHeader title="결제 흐름" />
          <ol class="mt-6 flex items-center gap-2">
            <template v-for="(f, i) in flow" :key="f">
              <li class="flex-1 rounded-xl bg-accent-soft px-3 py-4 text-center type-body font-semibold text-accent">{{ f }}</li>
              <UIcon v-if="i < flow.length - 1" name="i-lucide-arrow-right" class="size-5 shrink-0 text-dimmed" />
            </template>
          </ol>
          <p class="type-small mt-3 text-muted">월정액은 매월 1일</p>
          <ul class="mt-5 space-y-1.5">
            <li class="type-small text-default">· 충전 조건은 콘솔에서 확인</li>
            <li class="type-small text-default">· 이용금액은 사업자번호 기준으로 관리 (아이디별로 나누지 않음)</li>
            <li class="type-small text-default">· 충전금 환불<ConfirmTag label="환불 기준 미기재" /></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bb-section bg-default" aria-labelledby="pr-bulk" data-section="pricing-bulk">
      <div class="bb-container">
        <BbSectionHeader id="pr-bulk" title="많이 쓰면 단가가 달라지나요" />
        <table class="mt-8 w-full border-t-2 border-inverted text-left">
          <thead><tr class="border-b border-default type-small text-muted"><th class="py-3 font-semibold">서비스</th><th class="py-3 font-semibold">대량 기준</th><th class="py-3 font-semibold">합산 단위</th><th class="py-3 font-semibold">방식</th></tr></thead>
          <tbody><tr v-for="s in ['계좌 · 카드', '홈택스', '세금계산서']" :key="s" class="border-b border-default"><th scope="row" class="py-4 type-body font-semibold text-highlighted">{{ s }}</th><td colspan="3" class="py-4 type-small text-muted">확정 전<ConfirmTag label="대량 단가 기준 확정 전(답변마다 다름)" /></td></tr></tbody>
        </table>
        <div class="mt-6"><UButton to="/support/contact?type=quote" label="대량 견적 문의" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" /></div>
        <div class="mt-12 grid gap-4 md:grid-cols-2">
          <NuxtLink to="/solutions/resell" class="group flex items-center justify-between rounded-2xl bg-muted p-6 hover:ring hover:ring-accented"><div><h3 class="type-title text-highlighted">재판매로 수익을 내려면</h3><p class="type-small mt-1 text-toned">재판매로 수익 내기</p></div><UIcon name="i-lucide-arrow-right" class="size-5 text-muted transition-transform group-hover:translate-x-1" /></NuxtLink>
          <NuxtLink to="/api/tax-invoice-onpremise" class="group flex items-center justify-between rounded-2xl bg-muted p-6 hover:ring hover:ring-accented"><div><h3 class="type-title text-highlighted">구축형이 필요하다면</h3><p class="type-small mt-1 text-toned">1-13 전자세금계산서 구축형</p></div><UIcon name="i-lucide-arrow-right" class="size-5 text-muted transition-transform group-hover:translate-x-1" /></NuxtLink>
        </div>
      </div>
    </section>

    <BbFaqSection :items="faq" />
    <SubCta primary-label="파트너 등록하고 단가 확인" />
  </div>
</template>
