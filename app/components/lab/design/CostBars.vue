<script setup lang="ts">
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const rows = computed(() => {
  const names = [String(props.p.me), ...splitList(props.p.rivals)]
  const lens = splitList(props.p.lengths).map(Number)
  return names.map((n, i) => ({ name: n, me: i === 0, len: Math.max(6, Math.min(100, lens[i] ?? 100)) }))
})
const chips = computed(() => splitList(props.p.chips))
</script>

<template>
  <div class="cb">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <div class="cb-panel">
      <p v-if="v !== 'chips'" class="cb-cap">{{ p.caption }}</p>
      <div class="cb-rows">
        <div v-for="r in rows" :key="r.name" class="cb-row" :class="r.me && 'cb-row--me'">
          <b class="cb-name">{{ r.name }}</b>
          <div class="cb-track">
            <span class="cb-bar" :style="{ width: `${r.len}%` }" />
            <em v-if="r.me && v !== 'chips'" class="cb-val">{{ p.meValue }}</em>
            <span v-if="r.me && v === 'chips'" class="cb-chips"><i v-for="c in chips" :key="c">{{ c }}</i></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
