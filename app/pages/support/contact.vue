<script setup lang="ts">
/** 7-2. 이용문의 — 화면설계서 p-contact 원문. 시안: 보내기 동작 없음(제출 막음). */
useSeoMeta({ title: '연동 문의 · 바로빌 개발자센터' })
const apis = ['전자세금계산서', '전자세금계산서 구축형', '현금영수증 발행', '전자문서', '홈택스 매입매출조회', '카드 통합 조회', '계좌 통합 조회', '사업자등록상태조회', '문자 전송', '카카오 메시지 전송', '팩스 전송', '예금주 성명 조회', '제3자세금계산서발급사실조회']
const picked = ref<string[]>([])
const form = ref({ company: '', name: '', email: '', phone: '', now: '', later: '', agree: false })
const validate = makeValidator([
  ['company', filled, '회사명을 입력해 주세요'],
  ['name', filled, '담당자 이름을 입력해 주세요'],
  ['email', isEmail, '이메일 주소를 확인해 주세요'],
  ['now', filled, '지금 필요한 내용을 적어 주세요'],
  ['agree', filled, '개인정보 수집 · 이용에 동의해 주세요']
])
const sent = ref(false)
const toast = useToast()
function onSubmit() {
  sent.value = true
  toast.add({ title: '문의를 보냈습니다', description: '시안이라 실제로 전송되지는 않습니다.', icon: 'i-tabler-circle-check', color: 'success' })
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
function resetForm() { Object.assign(form.value, { company: '', name: '', email: '', phone: '', now: '', later: '', agree: false }); picked.value = []; sent.value = false }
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
          <p class="type-small mt-2 text-toned">평일 09:00~18:00 · 업무시간 외 접수는 다음 업무일에 답합니다<ConfirmTag label="운영 정책 확인 (제안)" /></p>
          <p class="type-caption mt-3 text-muted">¹ 평일 09:00~18:00 접수 연동 문의 602건 기준, 2026년 11월 10일 집계</p>
        </div>
        <div class="mt-6 flex flex-col items-start gap-1">
          <UButton to="/support/faq" label="자주 묻는 질문 먼저 보기" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
          <UButton to="https://dev2.dev.barobill.co.kr/docs/guides/introduction" target="_blank" label="API 개발 문서" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
        </div>
      </div>
      <div v-if="sent" class="self-start rounded-2xl bg-default p-6 text-center sm:p-10 lg:col-span-7" data-component="ContactDone" role="status">
        <span class="mx-auto grid size-14 place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-mail-check" class="size-7" /></span>
        <h2 class="type-h3 mt-5 text-highlighted">문의를 받았습니다</h2>
        <p class="type-body mt-2 text-toned">{{ form.email }}로 답변을 보내 드립니다.</p>
        <p class="mt-2"><ConfirmTag label="제출 후 화면 · 예상 답변 시간 · 자동 회신 메일 확인 필요" /></p>
        <div class="mt-8 flex justify-center gap-3">
          <UButton label="다른 문의 보내기" color="neutral" variant="outline" size="lg" @click="resetForm" />
          <UButton to="/docs" label="API 문서 보기" size="lg" />
        </div>
      </div>
      <UForm v-else :state="form" :validate="validate" class="rounded-2xl bg-default p-6 sm:p-8 lg:col-span-7" data-component="ContactForm" @submit="onSubmit">
        <div class="grid gap-5 sm:grid-cols-2">
          <UFormField label="회사명" name="company" required><UInput v-model="form.company" placeholder="회사 이름" autocomplete="organization" class="w-full" /></UFormField>
          <UFormField label="담당자 이름" name="name" required><UInput v-model="form.name" placeholder="이름" autocomplete="name" class="w-full" /></UFormField>
          <UFormField label="이메일" name="email" required><UInput v-model="form.email" type="email" placeholder="name@company.com" autocomplete="email" class="w-full" /></UFormField>
          <UFormField label="연락처 (선택)" name="phone"><UInput v-model="form.phone" type="tel" placeholder="010-0000-0000" autocomplete="tel" class="w-full" /></UFormField>
        </div>
        <UFormField label="관심 있는 API (여러 개 선택)" class="mt-6">
          <div class="mt-1 flex flex-wrap gap-2">
            <UButton v-for="a in apis" :key="a" :label="a" size="sm" :color="picked.includes(a) ? 'primary' : 'neutral'" :variant="picked.includes(a) ? 'soft' : 'outline'" :aria-pressed="picked.includes(a)" @click="picked = picked.includes(a) ? picked.filter(p => p !== a) : [...picked, a]" />
          </div>
        </UFormField>
        <UFormField label="지금 필요한 것" name="now" required class="mt-6"><UTextarea v-model="form.now" :rows="4" placeholder="예: 주문 시스템에서 세금계산서를 자동 발행하려고 합니다. 월 발행량은 약 ○○건입니다." class="w-full" /></UFormField>
        <UFormField label="나중에 검토할 것 (선택)" name="later" class="mt-5"><UTextarea v-model="form.later" :rows="3" placeholder="예: 고객사에도 제공할지 검토 중입니다." class="w-full" /></UFormField>
        <UFormField name="agree" class="mt-6">
        <div class="flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3">
          <UCheckbox v-model="form.agree" label="개인정보 수집 · 이용에 동의합니다 (필수)" />
          <UButton label="내용 보기" variant="link" color="neutral" size="sm" />
        </div>
        </UFormField>
        <UButton type="submit" label="문의 보내기" size="xl" block class="mt-6" />
      </UForm>
    </div>
  </div>
</template>
