<script setup lang="ts">
import type { NuxtError } from '#app'
/** 404 · 오류 화면 — 헤더·푸터를 유지해 다른 곳으로 바로 이동할 수 있게 한다 */
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => `${is404.value ? '페이지를 찾을 수 없습니다' : '오류가 발생했습니다'} · 바로빌 개발자센터` })
const links = [
  { label: 'API 개발 문서', to: '/docs', icon: 'i-tabler-file-code' },
  { label: '요금 안내', to: '/pricing', icon: 'i-tabler-receipt' },
  { label: '자주 묻는 질문', to: '/support/faq', icon: 'i-tabler-help-circle' }
]
</script>

<template>
  <UApp>
    <NuxtLayout>
      <div class="bb-container bb-section text-center">
        <p class="type-eyebrow text-accent">{{ error.statusCode }}</p>
        <h1 class="type-h1 mt-3 text-highlighted">{{ is404 ? '페이지를 찾을 수 없습니다' : '잠시 후 다시 시도해 주세요' }}</h1>
        <p class="type-body mt-4 text-toned">{{ is404 ? '주소가 바뀌었거나 없는 페이지입니다.' : '일시적인 문제로 페이지를 불러오지 못했습니다.' }}</p>
        <div class="mt-8 flex justify-center gap-3">
          <UButton label="메인으로" size="lg" @click="clearError({ redirect: '/' })" />
          <UButton to="/support/contact" label="문의하기" color="neutral" variant="outline" size="lg" />
        </div>
        <ul class="mx-auto mt-12 grid max-w-2xl gap-3 sm:grid-cols-3">
          <li v-for="l in links" :key="l.to">
            <NuxtLink :to="l.to" class="flex items-center justify-center gap-2 rounded-xl bg-muted px-4 py-4 type-small font-semibold text-highlighted hover:text-accent" @click.prevent="clearError({ redirect: l.to })">
              <UIcon :name="l.icon" class="size-5 text-accent" />{{ l.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </NuxtLayout>
  </UApp>
</template>
