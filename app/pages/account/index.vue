<script setup lang="ts">
/** 정보수정 (로그인 후 프로필 메뉴) — 화면설계서에 상세 화면 없음. 시안: 저장은 알림만, 실제 변경 없음. */
useSeoMeta({ title: '정보수정 · 바로빌 개발자센터' })
const { authed, user } = useMockSession()
const form = reactive({ name: '홍길동', email: user.email, phone: '', company: user.company, news: true })
const validate = makeValidator([
  ['name', filled, '이름을 입력해 주세요'],
  ['email', isEmail, '이메일 주소를 확인해 주세요']
])
const toast = useToast()
const saving = ref(false)
async function onSubmit() {
  saving.value = true
  await new Promise(r => setTimeout(r, 400))
  saving.value = false
  toast.add({ title: '저장했습니다', description: '시안이라 실제 정보는 바뀌지 않습니다.', icon: 'i-tabler-circle-check', color: 'success' })
}
</script>

<template>
  <div data-page="account" class="bg-muted">
    <div class="bb-container max-w-2xl py-10 lg:py-16">
      <UBreadcrumb :items="[{ label: '계정 설정' }, { label: '정보수정' }]" />
      <div v-if="!authed" class="mt-8 rounded-2xl bg-default p-6 text-center sm:p-10">
        <h1 class="type-h3 text-highlighted">로그인이 필요합니다</h1>
        <p class="type-body mt-2 text-toned">정보수정은 로그인한 뒤 이용할 수 있습니다.</p>
        <UButton to="/login?redirect=/account" label="로그인" size="lg" class="mt-6" />
      </div>
      <UForm v-else :state="form" :validate="validate" class="mt-8 rounded-2xl bg-default p-6 sm:p-8" @submit="onSubmit">
        <h1 class="type-h1 text-highlighted">정보수정</h1>
        <p class="type-body mt-3 text-toned">담당자 정보는 공지·장애 안내를 받을 때 씁니다.<ConfirmTag label="화면설계서에 정보수정 화면 없음 · 항목 확인 필요" /></p>
        <div class="mt-8 grid gap-5 sm:grid-cols-2">
          <UFormField label="회사명" help="회사 정보는 콘솔에서 바꿉니다"><UInput v-model="form.company" disabled class="w-full" /></UFormField>
          <UFormField label="이름" name="name" required><UInput v-model="form.name" autocomplete="name" class="w-full" /></UFormField>
          <UFormField label="이메일" name="email" required><UInput v-model="form.email" type="email" autocomplete="email" class="w-full" /></UFormField>
          <UFormField label="연락처 (선택)" name="phone"><UInput v-model="form.phone" type="tel" placeholder="010-0000-0000" autocomplete="tel" class="w-full" /></UFormField>
        </div>
        <USwitch v-model="form.news" label="바로빌 소식 받기" class="mt-6" />
        <div class="mt-8 flex flex-col-reverse gap-3 border-t border-default pt-6 sm:flex-row sm:items-center sm:justify-between">
          <NuxtLink to="/account/leave" class="type-small text-muted hover:text-default hover:underline">개발자센터 탈퇴</NuxtLink>
          <UButton type="submit" label="저장" size="lg" :loading="saving" />
        </div>
      </UForm>
    </div>
  </div>
</template>
