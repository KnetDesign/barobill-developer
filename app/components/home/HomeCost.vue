<script setup lang="ts">
/** 03 비용 경쟁력 — 328 시안: 그래픽 왼쪽(설문 카드 「바로빌을 선택한 이유」) + 글 열 오른쪽, 하단 안내 띠 + 요금 안내 링크.
 * 요금 항목표(GraphicFeeSheet)는 결정 전 대안으로 파일만 보관 */
import { cost as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-default" :aria-labelledby="`${s.id}-title`" data-section="cost">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items" visual-side="left">
        <template #visual>
          <GraphicSurvey v-bind="s.survey" />
        </template>
        <template #footer>
          <BbFeatureNote :text="s.note" :link="s.link" />
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
