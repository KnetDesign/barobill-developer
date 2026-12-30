<script setup lang="ts">
/** 7. 고객지원 · 자주 묻는 질문 — 화면설계서 p-support 원문. 탭 + 검색 + 바로가기 + 출구. 답이 없는 문항은 '확정 전'. */
useSeoMeta({ title: '자주 묻는 질문 · 바로빌 개발자센터' })
const tabLabels = ['전체', 'API 상품', '연동/계약', '테스트/개발', '기타']
const items = [
  { cat: 'API 상품', label: '어떤 은행과 카드사를 지원하나요?', content: '은행 21곳과 카드사 13곳을 지원합니다. 카카오뱅크는 지원하지 않습니다.' },
  { cat: 'API 상품', label: '외화계좌, 예적금 계좌도 조회되나요?' },
  { cat: 'API 상품', label: '체크카드나 하이패스 카드 내역도 가져올 수 있나요?' },
  { cat: 'API 상품', label: '홈택스 자료는 실시간인가요?' },
  { cat: '연동/계약', label: '사업자(법인)가 여러 개인데 한 계정으로 쓸 수 있나요?' },
  { cat: '연동/계약', label: '우리 고객사도 바로빌에 따로 가입해야 하나요?' },
  { cat: '연동/계약', label: '사업자번호가 바뀌면 어떻게 하나요?' },
  { cat: '테스트/개발', label: '테스트 인증키는 어떻게 받나요? 유효기간이 있나요?', content: '가입하고 파트너를 등록하면 테스트·운영 인증키가 자동 발급됩니다. 유효기간이 없어 예전 키로 다시 테스트할 수 있습니다.' },
  { cat: '테스트/개발', label: '회원사 공동인증서를 API로 등록할 수 있나요?' },
  { cat: '테스트/개발', label: '발행·입금 결과를 웹훅으로 받을 수 있나요?' },
  { cat: '기타', label: '개인(사업자가 아닌 사람)도 쓸 수 있나요?' },
  { cat: '기타', label: '영문 문서가 있나요?' }
]
const tabItems = tabLabels.map((label, i) => ({ label, value: String(i) }))
const tab = ref('0')
const q = ref('')
const shown = computed(() => items.filter(i => (tab.value === '0' || i.cat === tabLabels[+tab.value]) && (!q.value || i.label.includes(q.value))))
</script>

<template>
  <div data-page="support-faq">
    <section class="bg-muted" aria-labelledby="faq-title" data-section="support-hero">
      <div class="bb-container py-14 text-center lg:py-20">
        <h1 id="faq-title" class="type-display text-highlighted">무엇이 궁금하세요?</h1>
        <UInput v-model="q" icon="i-lucide-search" size="xl" placeholder="질문을 검색하세요 (예: 지원 은행, 인증서 등록, 웹훅)" class="mx-auto mt-8 w-full max-w-2xl" :ui="{ base: 'rounded-xl bg-default' }" />
        <div class="mt-6 flex flex-wrap justify-center gap-2">
          <UButton to="https://dev2.dev.barobill.co.kr/docs/guides/introduction" target="_blank" label="오류코드 조회" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" class="bg-default" />
          <UButton to="/support/contact" label="이용문의" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" class="bg-default" />
          <UButton to="/support/proposal" label="제안서 다운로드" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" class="bg-default" />
        </div>
      </div>
    </section>
    <section class="bb-section bg-default" aria-label="질문 목록" data-section="support-faq-list">
      <div class="bb-container max-w-4xl">
        <UTabs v-model="tab" :items="tabItems" :content="false" variant="link" class="w-full" />
        <UAccordion :items="shown.map(i => ({ ...i, content: i.content ?? '' }))" default-value="0" :unmount-on-hide="false" class="mt-6" :ui="{ item: 'border-default', trigger: 'py-5 type-body font-semibold' }">
          <template #leading="{ item }"><UBadge :label="item.cat" color="neutral" variant="soft" size="sm" class="mr-1" /></template>
          <template #body="{ item }">
            <p v-if="item.content" class="type-body text-toned">{{ item.content }}</p>
            <p v-else class="type-body text-muted">답변 문구 확정 전<ConfirmTag label="화면설계서에 답변 미작성" /></p>
          </template>
        </UAccordion>
        <div class="mt-12 flex flex-col gap-4 rounded-2xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <div>
            <h3 class="type-h3 text-highlighted">답을 못 찾으셨나요?</h3>
            <p class="type-small mt-1 text-toned">업무시간 연동 문의 답변 중앙값 17분¹<ConfirmTag label="'17분' 운영 체계 근거 확인 필요" /></p>
            <p class="type-caption mt-2 text-muted">¹ 평일 09:00~18:00 접수 연동 문의 602건 기준, 2026년 11월 10일 집계</p>
          </div>
          <UButton to="/support/contact" label="이용문의" size="lg" />
        </div>
      </div>
    </section>
  </div>
</template>
