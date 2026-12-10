<script setup lang="ts">
/**
 * 4. 재판매로 수익 내기 — 화면설계서 p-resell 원문. "파트너 하나, 누구나 재판매" 방침.
 * 설명·정산 문구 다수가 화면설계서상 (제안) — ConfirmTag로 표시.
 */
useSeoMeta({ title: '재판매로 수익 내기 · 바로빌 개발자센터', description: '판매가를 직접 정해 차액을 받거나, 정해진 요율로 정산받을 수 있습니다. 정산은 매월 합니다.' })
const fits = [
  { title: 'SaaS·플랫폼 운영사', desc: '서비스에 탑재한 기능을 우리 고객사에 판매', icon: 'i-tabler-apps' },
  { title: 'SI·외주 업체', desc: '납품한 시스템에서 쓰는 API를 고객사에 판매', icon: 'i-tabler-tool' },
  { title: '세무·회계 대행', desc: '의뢰인 여러 곳을 한 계정으로', icon: 'i-tabler-calculator' }
]
const models = [
  { tag: '차액형', title: '판매가를 직접 정하고 차액을 받습니다', desc: '공급단가 위에 판매가를 정해 고객에게 받고, 판매가와 공급단가의 차액을 매월 정산받습니다.', bars: [{ label: '공급단가', w: 55 }, { label: '+ 판매마진', w: 25, accent: true }], result: '= 파트너 판매가 → 차액 정산' },
  { tag: '요율형', title: '정해진 요율로 정산받습니다', desc: '판매 금액에 정해진 요율을 적용해 매월 정산받습니다. 요율 기준은 파트너 등록 후 안내합니다.', bars: [{ label: '판매 금액', w: 80 }], result: '× 정해진 요율 → 요율 정산' }
]
const settle = [
  { title: '매월 집계', desc: '한 달 동안의 판매 내역을 모읍니다' },
  { title: '역발행 세금계산서', desc: '집계한 정산 금액으로 세금계산서를 역발행합니다' },
  { title: '지급', desc: '세금계산서 처리 뒤 정산금을 지급합니다' }
]
const steps = [
  { title: '테스트', desc: '테스트 키로 개발하고 회원사 · 인증서 등록' },
  { title: '단가·정산 정보 전달', desc: '파트너 등록 후 공급단가 · 요율과 정산 방법을 안내받습니다' },
  { title: '운영 전환', desc: '인증키 · API 주소를 바꿔 전환. 조회 상품은 운영에서 다시 신청, 문자 발신번호 · 카카오 채널은 운영에도 등록' }
]
const faq = [
  { label: '예전의 수익형·할인형은 어떻게 되나요?', content: '파트너 하나로 통합했습니다.' },
  { label: '처음엔 우리 회사만 쓰다가 나중에 재판매해도 되나요?' },
  { label: "지불 방식을 '회원사가 각자'에서 '파트너가 한꺼번에'로 바꿀 수 있나요?" },
  { label: '정산 요율을 조정할 수 있나요?', content: '차액형 · 요율형 중 선택할 수 있습니다.' }
]
</script>

<template>
  <div data-page="resell">
    <SubHero
      :breadcrumb="['API 소개', '상황별 솔루션', '고객 서비스 확대·사업 확장']"
      eyebrow="재판매로 수익 내기"
      title="우리 고객에게 팔고 수익까지"
      description="판매가를 직접 정해 차액을 받거나, 정해진 요율로 정산받을 수 있습니다. 정산은 매월 합니다."
      :primary="{ label: '테스트 시작하기', to: '/signup' }"
      :secondary="{ label: '견적 문의', to: '/support/contact?type=quote' }"
      :image="{ caption: '재판매 수익 구조 이미지', icon: 'i-tabler-chart-arrows-vertical' }"
    >
      <p class="mt-3"><ConfirmTag label="설명 문구 (제안)" /></p>
    </SubHero>

    <section class="bb-section bg-muted" aria-labelledby="rs-fit" data-section="sol-fit">
      <div class="bb-container">
        <BbSectionHeader id="rs-fit" title="이런 고객에게 맞습니다" layout="center" />
        <ul class="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <li v-for="f in fits" :key="f.title" class="rounded-2xl bg-default p-6 lg:p-8">
            <span class="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent"><UIcon :name="f.icon" class="size-6" /></span>
            <h3 class="type-title mt-6 text-highlighted">{{ f.title }}</h3>
            <p class="type-body mt-2 text-toned">{{ f.desc }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bb-section bg-default" aria-labelledby="rs-who" data-section="sol-structure">
      <div class="bb-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-8">
        <BbSectionHeader id="rs-who" title="누가 가입하고, 누가 내나요" lead="고객사는 우리 서비스 아래 회원사로 등록되고, 지불은 파트너가 한꺼번에 하거나 회원사가 각자 합니다." />
        <SubPartnerDiagram />
      </div>
    </section>

    <section class="bb-section bg-muted" aria-labelledby="rs-model" data-section="resell-models">
      <div class="bb-container">
        <BbSectionHeader id="rs-model" title="정산 방식은 두 가지입니다" layout="center"><p class="mt-3"><ConfirmTag label="정산 방식 문구 (제안)" /></p></BbSectionHeader>
        <ul class="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          <li v-for="m in models" :key="m.tag" class="rounded-2xl bg-default p-6 lg:p-8" data-component="ResellModelCard">
            <div class="rounded-xl bg-muted p-5" aria-hidden="true">
              <div class="flex h-12 overflow-hidden rounded-lg">
                <div v-for="b in m.bars" :key="b.label" class="flex items-center justify-center type-small font-semibold" :class="b.accent ? 'bg-primary text-inverted' : 'bg-elevated text-default'" :style="{ width: b.w + '%' }">{{ b.label }}</div>
              </div>
              <p class="type-small mt-3 font-semibold text-accent">{{ m.result }}</p>
            </div>
            <UBadge :label="m.tag" color="primary" variant="soft" class="mt-6" />
            <h3 class="type-h3 mt-3 text-highlighted">{{ m.title }}</h3>
            <p class="type-body mt-2 text-toned">{{ m.desc }}</p>
          </li>
        </ul>
        <div class="mt-8 flex justify-center"><UButton to="/signup" label="파트너 등록하고 공급단가 · 요율 확인" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="lg" /></div>
      </div>
    </section>

    <SubSteps id="rs-settle" title="매월 정산" :steps="settle" note="정산 내역은 파트너 관리 페이지(콘솔)에서 확인" />
    <SubSteps id="rs-steps" title="시작 절차" :steps="steps" tone="muted" />
    <SubFaq :items="faq" tone="default" />
    <SubCta />
  </div>
</template>
