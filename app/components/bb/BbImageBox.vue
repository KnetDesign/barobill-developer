<script setup lang="ts">
/**
 * 이미지 박스(자리 표시) — 와이어프레임에서 '이미지 · ○○(REF-000)'로 둔 칸.
 * 실제 이미지가 오면 src만 넣으면 된다. 비율은 기본 16:10(와이어프레임 고정).
 */
withDefaults(defineProps<{ caption?: string, refId?: string, icon?: string, src?: string, alt?: string, ratio?: string, tone?: 'default' | 'inverse' }>(), { ratio: 'aspect-[16/10]', tone: 'default' })
</script>

<template>
  <figure
    data-component="BbImageBox"
    :data-placeholder="src ? undefined : 'true'"
    class="relative overflow-hidden rounded-xl"
    :class="[ratio, tone === 'inverse' ? 'bg-white/5' : 'bg-elevated']"
  >
    <img v-if="src" :src="src" :alt="alt ?? caption" class="size-full object-cover" loading="lazy">
    <div v-else class="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
      <span class="grid size-12 place-items-center rounded-xl" :class="tone === 'inverse' ? 'bg-white/10 text-neutral-300' : 'bg-default text-dimmed'">
        <UIcon :name="icon ?? 'i-lucide-image'" class="size-6" />
      </span>
      <p class="type-caption" :class="tone === 'inverse' ? 'text-neutral-400' : 'text-dimmed'">
        {{ caption }}<template v-if="refId"> · {{ refId }}</template>
      </p>
    </div>
  </figure>
</template>
