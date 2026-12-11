<script setup lang="ts">
/** 8-1. 회원가입 (SSO) — 바로빌 계정 → 파트너 등록 2단계를 한 흐름으로. 시안: 실제 가입 동작 없음. */
useSeoMeta({ title: '회원가입 · 바로빌 개발자센터' })
const step = ref(0)
const benefits = ['테스트 · 운영 인증키 자동 발급', '테스트 포인트 1만 점 자동 지급', '가입과 파트너 등록은 무료']
const usage = ref('internal')
const { authed, login, signIn } = useMockSession()
const route = useRoute()
const form = reactive({ company: '', bizNo: '', terms: false, news: false })
const validate = makeValidator([
  ['company', filled, '회사명을 입력해 주세요'],
  ['bizNo', isBizNo, '사업자번호 10자리를 확인해 주세요'],
  ['terms', filled, '이용약관 · 개인정보처리방침에 동의해 주세요']
])
const done = ref(false)
const toast = useToast()
/* 1단계: 바로빌 계정(SSO) — 시안에서는 로그인 상태로만 바꾼다 */
function continueSso() {
  if (!authed.value) signIn()
  step.value = 1
}
onMounted(() => { if (authed.value || route.query.step === '2') step.value = 1 })
function onSubmit() {
  done.value = true
  step.value = 2
  toast.add({ title: '파트너 등록을 마쳤습니다', description: '시안용 화면입니다. 실제 인증키는 발급되지 않습니다.', icon: 'i-tabler-circle-check', color: 'success' })
}
</script>

<template>
  <div data-page="signup" class="bg-muted">
    <div class="bb-container grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <div class="lg:col-span-5">
        <h1 class="type-h1 text-highlighted">파트너 등록까지 마치면<br>인증키가 바로 발급됩니다</h1>
        <p class="mt-2"><ConfirmTag label="H1 (제안)" /></p>
        <ol class="mt-8 space-y-3">
          <li v-for="(b, i) in benefits" :key="b" class="flex items-center gap-4 rounded-xl bg-default p-4">
            <span class="type-small font-bold text-accent">0{{ i + 1 }}</span><span class="type-body text-highlighted">{{ b }}</span>
          </li>
        </ol>
        <p class="type-small mt-6 text-toned">문서만 보려면 가입하지 않아도 됩니다 · <a href="https://dev2.dev.barobill.co.kr/docs/guides/introduction" target="_blank" class="font-semibold text-accent hover:underline">API 개발 문서</a></p>
      </div>
      <div class="rounded-2xl bg-default p-6 sm:p-8 lg:col-span-6 lg:col-start-7" data-component="SignupFlow">
        <UStepper v-model="step" :items="[{ title: '바로빌 계정', description: '1 / 2' }, { title: '파트너 등록', description: '2 / 2' }]" :ui="{ title: 'type-small font-semibold', description: 'type-caption' }" />
        <div v-if="step === 0" class="mt-10 text-center">
          <UButton label="바로빌 계정으로 계속하기" size="xl" block icon="i-tabler-login-2" @click="continueSso" />
          <p class="type-small mt-4 text-muted">바로빌 계정이 없으면 같은 화면에서 만듭니다<ConfirmTag label="SSO 화면 · 항목 확인 필요" /></p>
        </div>
        <div v-else-if="done" class="mt-10 text-center" role="status">
          <span class="mx-auto grid size-14 place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-key" class="size-7" /></span>
          <p class="type-h3 mt-5 text-highlighted">{{ form.company }} 파트너 등록 완료</p>
          <p class="type-body mt-2 text-toned">테스트 · 운영 인증키가 발급되었습니다. 콘솔에서 확인하세요.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <UButton to="/docs/guides/quickstart" label="빠른 시작 가이드" color="neutral" variant="outline" size="lg" />
            <UButton label="메인으로" size="lg" @click="login('/')" />
          </div>
        </div>
        <UForm v-else :state="form" :validate="validate" class="mt-8" @submit="onSubmit">
          <p class="type-title text-highlighted">2단계 · 파트너 등록</p>
          <div class="mt-5 grid gap-5">
            <UFormField label="회사명" name="company" required><UInput v-model="form.company" placeholder="회사 이름" autocomplete="organization" class="w-full" /></UFormField>
            <UFormField label="사업자번호" name="bizNo" required><UInput :model-value="form.bizNo" placeholder="000-00-00000" inputmode="numeric" class="w-full" @update:model-value="v => form.bizNo = formatBizNo(String(v))" /></UFormField>
            <UFormField label="어떻게 쓰실 건가요?">
              <template #help>나중에 바꿀 수 있습니다<ConfirmTag label="변경 가능 여부 확인 필요" /></template>
              <URadioGroup v-model="usage" variant="card" orientation="horizontal" :items="[{ label: '기업 내부 업무 효율화', value: 'internal' }, { label: '고객 서비스 확대·사업 확장', value: 'service' }]" class="mt-1" />
            </UFormField>
          </div>
          <UFormField name="terms" class="mt-6">
            <div class="space-y-3 rounded-lg bg-muted px-4 py-3">
              <UCheckbox v-model="form.terms" label="이용약관 · 개인정보처리방침에 동의합니다 (필수)" />
              <UCheckbox v-model="form.news" label="바로빌 소식 받기 (선택)" />
            </div>
          </UFormField>
          <UButton type="submit" label="파트너 등록하고 인증키 받기" size="xl" block class="mt-6" />
        </UForm>
      </div>
    </div>
  </div>
</template>
