<script setup lang="ts">
/** 7-3. 제안서 다운로드 — 화면설계서 p-proposal. 목차는 실제 제안서 확정 후 그대로 옮김(지어내지 않음). */
useSeoMeta({ title: '제안서 다운로드 · 바로빌 개발자센터' })
const form = reactive({ company: '', name: '', email: '', agree: false, news: false })
const validate = makeValidator([
  ['company', filled, '회사명을 입력해 주세요'],
  ['name', filled, '이름을 입력해 주세요'],
  ['email', isEmail, '이메일 주소를 확인해 주세요'],
  ['agree', filled, '개인정보 수집 · 이용에 동의해 주세요']
])
const sent = ref(false)
const toast = useToast()
function onSubmit() {
  sent.value = true
  toast.add({ title: '제안서를 보냈습니다', description: '시안이라 실제로 메일이 가지는 않습니다.', icon: 'i-tabler-circle-check', color: 'success' })
}
</script>

<template>
  <div data-page="proposal" class="bg-muted">
    <div class="bb-container grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div class="lg:col-span-6">
        <UBreadcrumb :items="[{ label: '고객지원·리소스' }, { label: '제안서 다운로드' }]" />
        <h1 class="type-display mt-8 text-highlighted">내부 검토에 쓸<br>바로빌 API 제안서</h1>
        <p class="type-lead mt-5 text-toned">도입을 결재받을 때 필요한 내용을 한 문서로 정리했습니다.<ConfirmTag label="문구 (제안)" /></p>
        <div class="mt-10 grid gap-6 sm:grid-cols-[192px_1fr]">
          <BbImageBox caption="제안서 표지 (파일 확정 후)" icon="i-tabler-file-text" ratio="aspect-[3/4]" class="bg-default max-sm:hidden" />
          <div>
            <p class="type-title text-highlighted">담긴 내용</p>
            <p class="type-small mt-2 text-muted">실제 제안서 목차를 확정 후 그대로 옮깁니다.<ConfirmTag label="제안서 파일 확정 전" /></p>
          </div>
        </div>
      </div>
      <div v-if="sent" class="self-start rounded-2xl bg-default p-6 text-center sm:p-8 lg:col-span-5 lg:col-start-8" role="status">
        <span class="mx-auto grid size-14 place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-mail-check" class="size-7" /></span>
        <h2 class="type-h3 mt-5 text-highlighted">제안서를 보냈습니다</h2>
        <p class="type-body mt-2 text-toned">{{ form.email }} 메일함을 확인해 주세요.</p>
        <p class="mt-2"><ConfirmTag label="발송 방식(바로 다운로드 / 이메일) 확인 필요" /></p>
        <UButton label="다시 받기" color="neutral" variant="outline" size="lg" class="mt-8" @click="sent = false" />
      </div>
      <UForm v-else :state="form" :validate="validate" class="self-start rounded-2xl bg-default p-6 sm:p-8 lg:col-span-5 lg:col-start-8" data-component="ProposalForm" @submit="onSubmit">
        <div class="grid gap-5">
          <UFormField label="회사명" name="company" required><UInput v-model="form.company" placeholder="회사 이름" autocomplete="organization" class="w-full" /></UFormField>
          <UFormField label="이름" name="name" required><UInput v-model="form.name" placeholder="이름" autocomplete="name" class="w-full" /></UFormField>
          <UFormField label="이메일" name="email" required help="이 주소로 제안서를 보냅니다"><UInput v-model="form.email" type="email" placeholder="name@company.com" autocomplete="email" class="w-full" /></UFormField>
        </div>
        <UFormField name="agree" class="mt-6">
          <div class="space-y-3 rounded-lg bg-muted px-4 py-3">
            <div class="flex items-center justify-between gap-3"><UCheckbox v-model="form.agree" label="개인정보 수집 · 이용에 동의합니다 (필수)" /><UButton label="내용 보기" variant="link" color="neutral" size="sm" /></div>
            <UCheckbox v-model="form.news" label="바로빌 소식 받기 (선택)" />
          </div>
        </UFormField>
        <UButton type="submit" label="제안서 받기" size="xl" block class="mt-6" />
      </UForm>
    </div>
  </div>
</template>
