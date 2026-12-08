<script setup lang="ts">
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const tabs = computed(() => splitList(props.p.tabs))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const KW = /\b(var|const|let|new|await|return|function|public|class|import|from|using|if|else|true|false|null)\b/g
const html = computed(() => String(props.p.code ?? '').split('\n').map((line) => {
  const ci = line.indexOf('//')
  const code = ci >= 0 ? line.slice(0, ci) : line
  const cm = ci >= 0 ? line.slice(ci) : ''
  let h = esc(code)
    .replace(/(&quot;|"[^"]*"|'[^']*')/g, '<span class="t-s">$1</span>')
    .replace(KW, '<span class="t-k">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="t-n">$1</span>')
  if (cm) h += `<span class="t-c">${esc(cm)}</span>`
  return h || '&nbsp;'
}))
</script>

<template>
  <div class="cw">
    <p v-if="p.showTitle && v !== 'full'" class="bbl-title">{{ p.title }}</p>
    <div class="cw-win">
      <div class="cw-head">
        <span class="cw-dots"><i /><i /><i /></span>
        <span v-for="(t, i) in tabs" :key="t" class="cw-tab" :class="i === 0 && 'on'">{{ t }}</span>
        <span class="cw-file">{{ p.file }}</span>
      </div>
      <ol class="cw-code">
        <li v-for="(l, i) in html" :key="i"><span class="cw-ln">{{ i + 1 }}</span><code v-html="l" /></li>
      </ol>
      <span class="cw-badge">샘플</span>
    </div>
  </div>
</template>
