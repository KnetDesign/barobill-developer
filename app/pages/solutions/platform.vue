<script setup lang="ts">
/**
 * 3. 상황별 솔루션 · SaaS·플랫폼에 탑재 — 화면설계서 p-sol-saas 원문.
 * 고객 서비스 확대·사업 확장 3종(SaaS·플랫폼 · 재판매 · SI·외주) 공통 골격. 03 섹션만 페이지마다 다르다.
 */
useSeoMeta({ title: 'SaaS·플랫폼에 탑재 · 바로빌 개발자센터', description: '고객사마다 바로빌에 따로 가입시키지 않아도 됩니다. 한 번 연동하면 고객사가 늘어도 같은 구조로 붙입니다.' })
const fits = [
  { title: 'ERP·장부 SaaS', desc: '업종을 가리지 않는 경리·장부 서비스', icon: 'i-tabler-table' },
  { title: '업종 전용 플랫폼', chips: ['부동산·임대관리', '커머스·셀러', '의료·요양기관', '건설·인테리어', '물류'], icon: 'i-tabler-building-store' },
  { title: '출시를 준비 중인 서비스', desc: '테스트 키로 먼저 만들고 출시에 맞춰 운영 전환', icon: 'i-tabler-rocket' }
]
const qa = [
  { q: '고객사가 따로 가입해야 하나요?', a: '회원가입 API로 우리 서비스 안에서 처리' },
  { q: '고객사 인증서는 어떻게 받나요?', a: '인증서 등록 화면 URL을 API로 받아 바로빌 사이트를 거치지 않고 등록' },
  { q: '비용은 누가 내나요?', a: '파트너가 한꺼번에 내거나, 회원사가 각자 냅니다. 인증키마다 정합니다' }
]
const steps = [
  { title: '테스트 키로 개발' },
  { title: '회원사 · 인증서 등록', desc: '회원가입 API · 인증서 등록 URL API' },
  { title: '운영 전환', desc: '인증키 · API 주소를 바꿔 전환. 조회 상품은 운영에서 다시 신청, 문자 발신번호 · 카카오 채널은 운영에도 등록' }
]
const checks = [
  { q: '고객사 번호로 문자 보내기', a: '됩니다. 고객사가 발신번호 관리 화면에서 자기 번호를 등록하면 그 번호로 보냅니다(바로빌 심사 후 승인). 관리 화면 URL을 받아 우리 서비스 안에서 엽니다.' },
  { q: '카카오 알림톡 보내기', a: '카카오 비즈니스 채널을 바로빌에 등록하고, 채널마다 카카오 심사를 거친 템플릿으로 보냅니다. 채널 등록 · 템플릿 신청 화면을 우리 서비스 안에서 엽니다.' },
  { q: '발행·발송 결과 받기', a: '상태 조회로 확인합니다.' },
  { q: '고객사가 그만둘 때', a: '회원사 탈회는 바로빌에 신청합니다.' }
]
const faq = [
  { label: '회원사마다 월정액이 따로 붙나요?' },
  { label: '고객사 물량을 합쳐서 대량 단가를 받을 수 있나요?' },
  { label: '고객사가 100곳이 되면 월 원가는 어떻게 계산하나요?', content: '상품별 과금 단위 × 수량으로 계산합니다. 단가는 파트너 등록 후 확인합니다.' },
  { label: '테스트하다가 그대로 출시할 수 있나요?', content: '인증키 · API 주소를 바꿔 출시합니다(조회 상품은 운영에서 다시 신청 · 문자 발신번호와 카카오 채널은 운영에도 등록).' }
]
</script>

<template>
  <div data-page="sol-saas">
    <SubHero
      :breadcrumb="['API 소개', '상황별 솔루션', '고객 서비스 확대·사업 확장']"
      eyebrow="SaaS·플랫폼에 탑재"
      :title="['우리 서비스 안에서 고객사가', '바로 발행하고 조회하게']"
      description="고객사마다 바로빌에 따로 가입시키지 않아도 됩니다. 한 번 연동하면 고객사가 늘어도 같은 구조로 붙입니다."
      :primary="{ label: '테스트 시작하기', to: '/signup' }"
      :secondary="{ label: '견적 문의', to: '/support/contact?type=quote' }"
    >
      <ul class="mt-10 flex flex-wrap gap-3" aria-label="이용 고객사">
        <li v-for="i in 4" :key="i" class="flex h-10 w-28 items-center justify-center rounded-lg border border-dashed border-accented type-caption text-dimmed">로고</li>
      </ul>
      <template #aside><SubPartnerDiagram /></template>
    </SubHero>

    <section class="bb-section bg-muted" aria-labelledby="ss-fit" data-section="sol-fit">
      <div class="bb-container">
        <BbSectionHeader id="ss-fit" title="이런 서비스를 만들고 있다면" layout="center" />
        <ul class="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <li v-for="f in fits" :key="f.title" class="rounded-2xl bg-default p-6 lg:p-8">
            <span class="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent"><UIcon :name="f.icon" class="size-6" /></span>
            <h3 class="type-title mt-6 text-highlighted">{{ f.title }}</h3>
            <p v-if="f.desc" class="type-body mt-2 text-toned">{{ f.desc }}</p>
            <ul v-if="f.chips" class="mt-3 flex flex-wrap gap-2"><li v-for="c in f.chips" :key="c"><UBadge :label="c" color="neutral" variant="outline" /></li></ul>
          </li>
        </ul>
        <p class="type-body mt-8 text-center text-toned">우리 회사 업무에 쓰려는 거라면 <NuxtLink to="/solutions/accounting-data" class="ml-1 inline-flex items-center gap-1 font-semibold text-accent hover:underline">회계·경비 데이터 수집<UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink></p>
      </div>
    </section>

    <section class="bb-section bg-default" aria-labelledby="ss-who" data-section="sol-structure">
      <div class="bb-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-8">
        <div>
          <BbSectionHeader id="ss-who" title="누가 가입하고, 누가 비용을 내나요" />
          <dl class="mt-8 divide-y divide-default border-y border-default">
            <div v-for="i in qa" :key="i.q" class="py-5"><dt class="type-title text-highlighted">{{ i.q }}</dt><dd class="type-body mt-1 text-toned">{{ i.a }}</dd></div>
          </dl>
        </div>
        <SubPartnerDiagram />
      </div>
      <div class="bb-container mt-12">
        <NuxtLink to="/solutions/resell" class="group flex flex-col gap-2 rounded-2xl bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <h3 class="type-h3 text-highlighted">직접 정한 판매가나 정해진 요율로 수익을 냅니다</h3>
          <span class="inline-flex items-center gap-1 type-body font-semibold text-accent">재판매로 수익 내기<UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></span>
        </NuxtLink>
      </div>
    </section>

    <SubSteps id="ss-steps" title="시작 절차" :steps="steps" tone="muted">
      <div class="mt-12">
        <h3 class="type-h3 text-highlighted">개발 전에 확인할 것</h3>
        <table class="mt-6 w-full border-t-2 border-inverted text-left">
          <thead class="sr-only"><tr><th>확인할 것</th><th>답</th></tr></thead>
          <tbody>
            <tr v-for="c in checks" :key="c.q" class="border-b border-default align-top">
              <th scope="row" class="w-32 py-5 pr-4 type-body font-semibold text-highlighted sm:w-56">{{ c.q }}</th>
              <td class="py-5 type-body text-toned">{{ c.a }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SubSteps>

    <section class="bb-section-compact bg-default" aria-label="고객사" data-section="sol-cases">
      <div class="bb-container">
        <ul class="grid gap-4 md:grid-cols-3 lg:gap-6">
          <li v-for="i in 3" :key="i" class="flex h-40 flex-col items-center justify-center rounded-2xl border border-dashed border-accented text-center">
            <p class="type-small font-semibold text-dimmed">고객사 카드</p>
            <p class="type-caption mt-1 text-dimmed">(재판매 고객사는 비공개)</p>
          </li>
        </ul>
      </div>
    </section>

    <SubFaq title="이 구조에서 자주 묻는 질문" :items="faq" />
    <SubCta />
  </div>
</template>
