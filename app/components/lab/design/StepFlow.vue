<script setup lang="ts">
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const steps = computed(() => splitList(props.p.steps))
const active = computed(() => Math.max(1, Number(props.p.active) || 1))
</script>

<template>
  <div class="sf">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <ol class="sf-list">
      <li v-for="(s, i) in steps" :key="s" class="sf-step" :class="{ done: i + 1 < active, on: i + 1 === active }">
        <span class="sf-no">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="sf-tx">{{ s }}</span>
      </li>
    </ol>
  </div>
</template>
