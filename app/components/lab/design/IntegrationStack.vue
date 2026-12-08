<script setup lang="ts">
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const items = computed(() => splitList(props.p.items))
const extras = computed(() => splitList(props.p.extras))
const hi = computed(() => String(props.p.highlight ?? '').trim())
const lines = [
  [['s', 30], ['l', 22]], [['l', 52, 1]], [['m', 15, 1], ['l', 30]], [['l', 50, 1]],
  [['s', 26, 2], ['l', 16]], [['l', 34, 2]], [['m', 12, 1]], [['l', 40, 1], ['m', 10]]
] as [string, number, number?][][]
</script>

<template>
  <div class="is">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <div class="is-body">
      <div class="is-col">
        <div class="is-row">
          <div class="is-chips">
            <span v-for="it in items" :key="it" class="is-chip" :class="it === hi && 'is-chip--hi'">{{ it }}</span>
          </div>
          <span class="is-conn" />
        </div>
        <div v-if="extras.length" class="is-extra">
          <span v-for="e in extras" :key="e">{{ e }}</span>
        </div>
      </div>
      <div class="is-win">
        <div class="is-dots"><i /><i /><i /></div>
        <div v-for="(row, i) in lines" :key="i" class="is-line">
          <b v-for="(seg, j) in row" :key="j" :class="`k-${seg[0]}`" :style="{ width: `${seg[1]}%`, marginLeft: j === 0 && seg[2] ? `${seg[2] * 8}%` : undefined }" />
        </div>
      </div>
    </div>
  </div>
</template>
