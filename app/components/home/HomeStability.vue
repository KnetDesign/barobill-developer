<script setup lang="ts">
/** 02-1 운영 안정성 · DARK — A판: 시각 패널 + 아코디언 */
import { stability as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-brand-surface bb-surface-dark" :aria-labelledby="`${s.id}-title`" data-section="stability">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items">
        <template #visual="{ active }">
          <GraphicInfraTree :items="s.items" :active="active" />
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
