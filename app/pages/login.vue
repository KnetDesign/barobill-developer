<script setup lang="ts">
/** 로그인 (SSO) — 화면설계서에 별도 화면 없음. 바로빌 계정(SSO)으로 넘기는 중간 화면으로 둔다. 시안: 버튼을 누르면 로그인 상태로만 바뀐다. */
useSeoMeta({ title: '로그인 · 바로빌 개발자센터' })
const route = useRoute()
const { authed, login } = useMockSession()
const loading = ref(false)
const redirect = computed(() => typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/')
async function onLogin() {
  loading.value = true
  await new Promise(r => setTimeout(r, 500))
  await login(redirect.value)
  loading.value = false
}
</script>

<template>
  <div data-page="login" class="bg-muted">
    <div class="bb-container flex min-h-[calc(100dvh-var(--ui-header-height,64px))] items-center justify-center py-12">
      <div class="w-full max-w-[440px] rounded-2xl bg-default p-6 sm:p-10">
        <h1 class="type-h2 text-highlighted">로그인</h1>
        <p class="type-body mt-2 text-toned">바로빌 계정 하나로 개발자센터와 콘솔을 함께 씁니다.<ConfirmTag label="화면설계서에 로그인 화면 없음 · SSO 연결 방식 확인" /></p>
        <UAlert v-if="authed" class="mt-6" color="info" variant="subtle" icon="i-tabler-info-circle" title="이미 로그인되어 있습니다" />
        <UButton class="mt-8" label="바로빌 계정으로 로그인" icon="i-tabler-login-2" size="xl" block :loading="loading" @click="onLogin" />
        <p class="type-small mt-6 text-center text-muted">
          아직 계정이 없나요? <NuxtLink to="/signup" class="font-semibold text-accent hover:underline">테스트 시작하기</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
