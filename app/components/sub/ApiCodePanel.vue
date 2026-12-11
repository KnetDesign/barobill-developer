<script setup lang="ts">
/** 코드 예시 패널 — 언어 탭 · 복사. 라이트/다크 모드와 관계없이 어두운 면(코드 가독성). */
const props = defineProps<{ title: string, samples: { label: string, code: string }[], note?: string }>()
const active = ref(0)
const copied = ref(false)
async function copy() {
  await navigator.clipboard?.writeText(props.samples[active.value]?.code ?? '')
  copied.value = true; setTimeout(() => { copied.value = false }, 1500)
}
</script>

<template>
  <figure class="bb-surface-dark overflow-hidden rounded-2xl bg-brand-surface ring ring-default" data-component="ApiCodePanel">
    <figcaption class="flex items-center gap-1 border-b border-default px-3">
      <span class="px-1 py-3 text-[12px]/[16px] font-semibold text-muted">{{ title }}</span>
      <div class="ml-2 flex">
        <button v-for="(s, i) in samples" :key="s.label" type="button" class="relative px-2.5 py-3 text-[12px]/[16px] font-semibold" :class="active === i ? 'text-highlighted after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted hover:text-default'" @click="active = i">{{ s.label }}</button>
      </div>
      <UButton class="ml-auto" size="xs" color="neutral" variant="ghost" :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'" :aria-label="copied ? '복사됨' : '코드 복사'" @click="copy" />
    </figcaption>
    <pre class="max-h-[520px] overflow-auto p-4 font-mono text-[12.5px]/[20px] text-default"><code>{{ samples[active]?.code }}</code></pre>
    <p v-if="note" class="border-t border-default px-4 py-2.5 text-[12px]/[16px] text-muted">{{ note }}</p>
  </figure>
</template>
