<script setup lang="ts">
/** 7-4. 공지사항 목록 — 실제 공지 문구는 지어내지 않고 자리로 둔다(운영팀 이관). */
useSeoMeta({ title: '공지사항 · 바로빌 개발자센터' })
const list = ['점검', '업데이트', '공지', '점검', '공지'].map((tag, i) => ({ id: i + 1, tag }))
const color = (t: string) => (t === '점검' ? 'warning' : t === '업데이트' ? 'primary' : 'neutral') as 'warning' | 'primary' | 'neutral'
</script>

<template>
  <div data-page="notices">
    <div class="bb-container max-w-4xl py-10 lg:py-16">
      <UBreadcrumb :items="[{ label: '고객지원·리소스' }, { label: '공지사항' }]" />
      <h1 class="type-h1 mt-8 text-highlighted">공지사항</h1>
      <div class="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <UTabs :items="['전체', '공지', '점검', '업데이트'].map(label => ({ label }))" :content="false" variant="pill" size="sm" />
        <UInput icon="i-lucide-search" placeholder="공지 검색" class="sm:w-64" />
      </div>
      <ul class="mt-6 border-t-2 border-inverted">
        <li v-for="n in list" :key="n.id" class="border-b border-default">
          <NuxtLink :to="`/support/notices/${n.id}`" class="flex flex-col gap-2 py-5 hover:bg-muted sm:flex-row sm:items-center sm:gap-4 sm:px-2">
            <UBadge :label="n.tag" :color="color(n.tag)" variant="soft" class="w-16 justify-center" />
            <span class="flex-1 type-body text-highlighted">실제 공지 제목 — 운영팀 이관</span>
            <span class="type-small text-muted">2026-00-00</span>
          </NuxtLink>
        </li>
      </ul>
      <UPagination :total="30" :items-per-page="10" class="mt-8 flex justify-center" />
    </div>
  </div>
</template>
