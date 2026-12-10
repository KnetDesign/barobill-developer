<script setup lang="ts">
/** 05 FAQ — 공통 FAQ 섹션(BbFaqSection) 사용. 플러스 아이콘(열리면 45° 회전) */
import { faq as s } from '~/data/home'
</script>

<template>
  <BbFaqSection id="m05-title" :eyebrow="s.eyebrow" :title="s.title" :items="s.items" :link="s.link" icon="i-lucide-plus" data-section="faq" />
</template>
