<script setup lang="ts">
/** 02-2 연동 편의성 — A판: 이미지(문서 화면 + 터미널 + 고객 인용) + 아코디언 */
import { integration as s } from '~/data/home'
</script>

<template>
  <section :id="s.id" class="bb-section bg-default" :aria-labelledby="`${s.id}-title`" data-section="integration">
    <div class="bb-container">
      <BbFeatureSplit :id="s.id" :eyebrow="s.eyebrow" :title="s.title" :lead="s.lead" :items="s.items">
        <template #visual="{ active }">
          <GraphicDocsTerminal :prompt="s.terminal.prompt" :steps="s.terminal.steps" :reference="s.terminal.ref" :quote="s.quote" :active="active" />
        </template>
        <template #footer>
          <p class="type-small flex items-center gap-2 text-toned">
            <UIcon name="i-lucide-headset" class="size-4 shrink-0 text-muted" />{{ s.support }}<ConfirmTag label="전담 엔지니어 운영 체계 확인" />
          </p>
          <UButton :to="s.link.to" target="_blank" :label="s.link.label" trailing-icon="i-lucide-arrow-right" variant="link" class="mt-4 px-0" />
        </template>
      </BbFeatureSplit>
    </div>
  </section>
</template>
