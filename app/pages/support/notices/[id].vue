<script setup lang="ts">
/** 7-4. 공지사항 상세 — 본문 800폭 · Body 16/24. 실제 공지는 운영팀 이관. */
useSeoMeta({ title: '공지사항 · 바로빌 개발자센터' })
</script>

<template>
  <div data-page="notice-detail">
    <article class="bb-container max-w-[800px] py-10 lg:py-16">
      <UBreadcrumb :items="[{ label: '고객지원·리소스' }, { label: '공지사항', to: '/support/notices' }, { label: '상세' }]" />
      <UBadge label="점검" color="warning" variant="soft" class="mt-8" />
      <h1 class="type-h1 mt-3 text-highlighted">실제 공지 제목 — 운영팀 이관</h1>
      <p class="type-small mt-3 text-muted">2026-00-00 · 바로빌</p>
      <div class="mt-8 rounded-2xl border border-dashed border-accented p-8 text-center">
        <p class="type-body text-toned">본문 자리 · 문단 · 표 · 영향 받는 API 목록</p>
        <p class="type-small mt-2 text-muted">(점검 공지라면: 일시 · 영향 범위 · 대응 방법)</p>
      </div>
      <div class="mt-12 flex items-center justify-between border-t border-default pt-6">
        <UButton label="이전 공지" leading-icon="i-lucide-arrow-left" variant="ghost" color="neutral" />
        <UButton to="/support/notices" label="목록으로" color="neutral" variant="outline" />
        <UButton label="다음 공지" trailing-icon="i-lucide-arrow-right" variant="ghost" color="neutral" />
      </div>
    </article>
  </div>
</template>
