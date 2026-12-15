<script setup lang="ts">
/** 02-3 비용 경쟁력 — A판: 설문 카드 패널 + 아코디언 */
import { cost as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-default pt-0 lg:pt-0" :aria-labelledby="`${s.id}-title`" data-section="cost">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items">
        <template #visual="{ active }">
          <GraphicFeeSheet v-bind="s.fees" :active="active" />
        </template>
        <template #footer>
          <p class="type-small text-toned">{{ s.note }}</p>
          <UButton :to="s.link.to" :label="s.link.label" trailing-icon="i-lucide-arrow-right" variant="link" class="mt-4 px-0" />
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
