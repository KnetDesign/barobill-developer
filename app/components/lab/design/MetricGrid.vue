<script setup lang="ts">
const props = defineProps<{ v: string, p: Record<string, any> }>()
const items = computed(() => String(props.p.metrics ?? '').split('\n').map(l => l.split('|')).filter(x => x[0]?.trim()).map(([a, b]) => ({ value: a!.trim(), label: (b ?? '').trim() })))
</script>

<template>
  <div class="mg">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <div class="mg-grid">
      <div v-for="m in items" :key="m.value + m.label" class="mg-item">
        <b>{{ m.value }}</b>
        <span>{{ m.label }}</span>
      </div>
    </div>
  </div>
</template>
