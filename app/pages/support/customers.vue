<script setup lang="ts">
/** 7. 고객지원 · 고객사례 — 화면설계서 p-support 원문. 인터뷰·로고는 게재 동의 확보 전 자리 표시. */
useSeoMeta({ title: '고객사례 · 바로빌 개발자센터' })
const tabs = ['전체', '커머스', '부동산·임대', '의료·요양', '건설·인테리어', '금융·보험', '물류']
</script>

<template>
  <div data-page="support-customers">
    <SubHero eyebrow="고객사례" title="바로빌로 연동한 회사들" tone="muted" />
    <section class="bb-section bg-default" aria-label="고객사례 목록" data-section="customers-list">
      <div class="bb-container">
        <UTabs :items="tabs.map(label => ({ label }))" :content="false" variant="pill" />
        <p class="mt-4"><ConfirmTag label="고객사 실명·인터뷰 게재 재동의(PM-D-12) 전 — 자리 표시" /></p>
        <ul class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="i in 3" :key="i" class="overflow-hidden rounded-2xl bg-muted">
            <BbImageBox caption="인터뷰 대표 이미지" icon="i-tabler-photo" class="rounded-none" />
            <div class="p-6">
              <p class="type-small text-muted">고객사명 자리 · 업종</p>
              <h3 class="type-title mt-2 text-highlighted">한 줄 성과 자리(인터뷰 확보 후)</h3>
              <div class="mt-4 flex gap-2"><UBadge label="사용 API 태그" color="neutral" variant="outline" /></div>
            </div>
          </li>
        </ul>
        <h3 class="type-h3 mt-20 text-highlighted">함께하는 고객사</h3>
        <ul class="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          <li v-for="i in 6" :key="i" class="flex h-14 items-center justify-center rounded-lg border border-dashed border-accented type-caption text-dimmed">로고</li>
        </ul>
        <div class="mt-12 flex justify-center"><UButton to="/signup" label="테스트 시작하기" size="xl" /></div>
      </div>
    </section>
  </div>
</template>
