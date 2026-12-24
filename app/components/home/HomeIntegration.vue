<script setup lang="ts">
/** 02 연동 편의성 — 328 시안: 글 열 왼쪽 + 그래픽 오른쪽(문서 창 + 터미널 + 고객 인용), 하단 안내 띠 + 문서 링크 */
import { integration as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-default lg:pb-[119px]" :aria-labelledby="`${s.id}-title`" data-section="integration">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items" visual-side="right">
        <template #visual="{ active }">
          <GraphicDocsTerminal :prompt="s.terminal.prompt" :steps="s.terminal.steps" :reference="s.terminal.ref" :quote="s.quote" :active="active" />
        </template>
        <template #footer>
          <BbFeatureNote :text="s.support" icon="i-lucide-headset" :link="{ ...s.link, external: true }">
            <ConfirmTag label="전담 엔지니어 운영 체계 확인" />
          </BbFeatureNote>
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
