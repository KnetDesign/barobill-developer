<script setup lang="ts">
import { studioPages } from '~/utils/site'
const route = useRoute()
const item = computed(() => studioPages.flatMap(g => g.items).find(i => i.to === route.path))
// 설계 목록에 없는 주소는 404 화면(error.vue)으로
if (!item.value) throw createError({ statusCode: 404, statusMessage: 'Page Not Found' })
useHead({ title: () => `${item.value?.label ?? '페이지'} · 바로빌 개발자센터` })
</script>

<template>
  <div class="bb-container bb-section">
    <UBreadcrumb :items="[{ label: '홈', to: '/' }, { label: item?.label ?? route.path }]" />
    <h1 class="type-h1 mt-6 text-highlighted">{{ item?.label ?? '페이지를 찾을 수 없습니다' }}</h1>
    <p class="type-body mt-4 text-toned">
      {{ item ? '화면설계서에 아직 이 페이지 설계가 없습니다. 설계가 나오면 같은 디자인 시스템으로 제작합니다.' : '주소를 다시 확인해 주세요.' }}
    </p>
    <UButton to="/" class="mt-8" variant="outline" color="neutral">메인으로</UButton>
  </div>
</template>
