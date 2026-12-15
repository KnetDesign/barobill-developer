<script setup lang="ts">
/** 05 FAQ — 공통 FAQ 섹션(BbFaqSection) 사용. Nuxt UI 기본 화살표(사용자 결정 2026-12-11: FAQ 아이콘 chevron 통일) */
import { faq as s } from '~/data/home'
</script>

<template>
  <BbFaqSection id="m05-title" layout="stacked" :eyebrow="s.eyebrow" :title="s.title" :items="s.items" :link="s.link" data-section="faq" />
</template>
