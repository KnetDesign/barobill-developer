<script setup lang="ts">
/** 7-2. 이용문의 — 화면설계서 p-contact 원문. 시안: 보내기 동작 없음(제출 막음). */
useSeoMeta({ title: '연동 문의 · 바로빌 개발자센터' })
const apis = ['전자세금계산서', '전자세금계산서 구축형', '현금영수증 발행', '전자문서', '홈택스 매입매출조회', '카드 통합 조회', '계좌 통합 조회', '사업자등록상태조회', '문자 전송', '카카오 메시지 전송', '팩스 전송', '예금주 성명 조회', '제3자세금계산서발급사실조회']
const picked = ref<string[]>([])
</script>

<template>
  <div data-page="contact" class="bg-muted">
    <div class="bb-container grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div class="lg:col-span-5">
        <UBreadcrumb :items="[{ label: '고객지원·리소스' }, { label: '이용문의' }]" />
        <h1 class="type-display mt-8 text-highlighted">연동 문의</h1>
        <p class="type-lead mt-5 text-toned">가입하지 않아도 보낼 수 있습니다. 지금 필요한 것과 나중에 검토할 것을 나눠 적어 주시면 한 번에 답하기 쉽습니다.<ConfirmTag label="문구 (제안)" /></p>
        <div class="mt-8 rounded-2xl bg-default p-6">
          <p class="type-h3 text-highlighted">업무시간 연동 문의 답변 중앙값 17분¹<ConfirmTag label="'17분' 근거 확인 필요" /></p>
          <p class="type-small mt-2 text-toned">평일 09:00~18:00 · 업무시간 외 접수는 다음 업무일에 답합니다</p>
          <p class="type-caption mt-3 text-muted">¹ 평일 09:00~18:00 접수 연동 문의 602건 기준, 2026년 11월 10일 집계</p>
        </div>
        <div class="mt-6 flex flex-col items-start gap-1">
          <UButton to="/support/faq" label="자주 묻는 질문 먼저 보기" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
          <UButton to="https://dev2.dev.barobill.co.kr/docs/guides/introduction" target="_blank" label="API 개발 문서" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
        </div>
      </div>
      <form class="rounded-2xl bg-default p-6 sm:p-8 lg:col-span-7" data-component="ContactForm" @submit.prevent>
        <div class="grid gap-5 sm:grid-cols-2">
          <UFormField label="회사명" required><UInput placeholder="회사 이름" class="w-full" /></UFormField>
          <UFormField label="담당자 이름" required><UInput placeholder="이름" class="w-full" /></UFormField>
          <UFormField label="이메일" required><UInput type="email" placeholder="name@company.com" class="w-full" /></UFormField>
          <UFormField label="연락처 (선택)"><UInput placeholder="010-0000-0000" class="w-full" /></UFormField>
        </div>
        <UFormField label="관심 있는 API (여러 개 선택)" class="mt-6">
          <div class="mt-1 flex flex-wrap gap-2">
            <UButton v-for="a in apis" :key="a" :label="a" size="sm" :color="picked.includes(a) ? 'primary' : 'neutral'" :variant="picked.includes(a) ? 'soft' : 'outline'" @click="picked = picked.includes(a) ? picked.filter(p => p !== a) : [...picked, a]" />
          </div>
        </UFormField>
        <UFormField label="지금 필요한 것" required class="mt-6"><UTextarea :rows="4" placeholder="예: 주문 시스템에서 세금계산서를 자동 발행하려고 합니다. 월 발행량은 약 ○○건입니다." class="w-full" /></UFormField>
        <UFormField label="나중에 검토할 것 (선택)" class="mt-5"><UTextarea :rows="3" placeholder="예: 고객사에도 제공할지 검토 중입니다." class="w-full" /></UFormField>
        <div class="mt-6 flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3">
          <UCheckbox label="개인정보 수집 · 이용에 동의합니다 (필수)" />
          <UButton label="내용 보기" variant="link" color="neutral" size="sm" />
        </div>
        <UButton type="submit" label="문의 보내기" size="xl" block class="mt-6" />
      </form>
    </div>
  </div>
</template>
