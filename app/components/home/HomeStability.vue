<script setup lang="ts">
/** 01 운영 안정성 — 328 시안: 흰 면 · 그래픽 왼쪽(인프라 트리) + 글 열 오른쪽(아코디언) */
import { stability as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-default" :aria-labelledby="`${s.id}-title`" data-section="stability">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items" visual-side="left">
        <template #visual="{ active }">
          <GraphicInfraTree :items="s.items" :active="active" />
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
