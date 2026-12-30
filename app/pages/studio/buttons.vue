<script setup lang="ts">
/** 버튼 상태 점검 — 검토 전용(운영 제외). 실제 사용 중인 color×variant×size 조합을 바탕(기본·muted·브랜드 다크)별로 나열. 상태(hover·active·focus)는 QA 스크립트가 직접 재현한다. */
definePageMeta({ layout: 'default' })
useHead({ title: '버튼 상태 점검 · BAROBILL Design Studio' })
type C = { color: 'primary' | 'secondary' | 'neutral' | 'error', variant: 'solid' | 'outline' | 'link' | 'ghost' | 'soft' | 'subtle', size: 'xs' | 'sm' | 'lg' | 'xl', label: string, icon?: boolean, where: string }
const combos: C[] = [
  { color: 'primary', variant: 'solid', size: 'xl', label: '테스트 시작하기', where: '히어로·CTA 주버튼' },
  { color: 'secondary', variant: 'solid', size: 'xl', label: '견적 문의', icon: true, where: '히어로·CTA 보조버튼' },
  { color: 'primary', variant: 'solid', size: 'lg', label: '문의 보내기', where: '폼·헤더' },
  { color: 'neutral', variant: 'outline', size: 'lg', label: '더보기', icon: true, where: '섹션 하단' },
  { color: 'neutral', variant: 'outline', size: 'sm', label: '필터', where: '목록 필터' },
  { color: 'neutral', variant: 'link', size: 'lg', label: '자세히 보기', icon: true, where: '카드 링크' },
  { color: 'primary', variant: 'link', size: 'sm', label: 'API 문서 보기', icon: true, where: '본문 링크' },
  { color: 'neutral', variant: 'ghost', size: 'sm', label: '로그인', where: '헤더 보조' },
  { color: 'primary', variant: 'soft', size: 'xl', label: '선택됨', where: '선택 칩' },
  { color: 'error', variant: 'solid', size: 'lg', label: '탈퇴하기', where: '회원 탈퇴' },
  // secondary 그레이 계열 점검(2026-12-14) — 현재 페이지 사용은 solid뿐, 나머지는 라이브러리 variant 대응 확인용
  { color: 'secondary', variant: 'outline', size: 'lg', label: 'Secondary Outline', where: '그레이 점검' },
  { color: 'secondary', variant: 'soft', size: 'lg', label: 'Secondary Soft', where: '그레이 점검' },
  { color: 'secondary', variant: 'subtle', size: 'lg', label: 'Secondary Subtle', where: '그레이 점검' },
  { color: 'secondary', variant: 'ghost', size: 'lg', label: 'Secondary Ghost', where: '그레이 점검' },
  { color: 'secondary', variant: 'link', size: 'lg', label: 'Secondary Link', icon: true, where: '그레이 점검' }
]
const surfaces = [
  { id: 'default', name: '기본 면', cls: 'bg-default' },
  { id: 'muted', name: 'muted 면', cls: 'bg-muted' },
  { id: 'brand', name: '브랜드 다크 면', cls: 'bg-brand-surface bb-surface-dark' }
]
</script>

<template>
  <div class="bb-container py-12">
    <p class="type-eyebrow text-accent">BUTTON STATES</p>
    <h1 class="type-h1 mt-3 text-highlighted">버튼 상태 점검</h1>
    <section v-for="s in surfaces" :key="s.id" class="mt-10 rounded-2xl p-8" :class="s.cls" :data-surface="s.id">
      <h2 class="type-title text-highlighted">{{ s.name }}</h2>
      <table class="mt-6 w-full border-separate border-spacing-y-3 text-left">
        <thead><tr class="type-caption text-muted"><th>조합</th><th>Default</th><th>Hover</th><th>Active</th><th>Focus</th><th>Disabled</th><th>Loading</th></tr></thead>
        <tbody>
          <tr v-for="c in combos" :key="c.color + c.variant + c.size" :data-combo="`${c.color}-${c.variant}-${c.size}`">
            <td class="type-caption text-toned">{{ c.color }} · {{ c.variant }} · {{ c.size }}<br><span class="text-muted">{{ c.where }}</span></td>
            <td v-for="st in ['default', 'hover', 'active', 'focus']" :key="st" :data-state="st"><UButton :color="c.color" :variant="c.variant" :size="c.size" :label="c.label" :trailing-icon="c.icon ? 'i-lucide-arrow-right' : undefined" /></td>
            <td data-state="disabled"><UButton :color="c.color" :variant="c.variant" :size="c.size" :label="c.label" :trailing-icon="c.icon ? 'i-lucide-arrow-right' : undefined" disabled /></td>
            <td data-state="loading"><UButton :color="c.color" :variant="c.variant" :size="c.size" :label="c.label" loading /></td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>
