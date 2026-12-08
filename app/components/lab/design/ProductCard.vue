<script setup lang="ts">
import LabSvgIcon from '../LabSvgIcon.vue'
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const tags = computed(() => splitList(props.p.tags))
</script>

<template>
  <div class="pd">
    <div class="pd-in">
      <span class="pd-ico"><LabSvgIcon :name="String(p.icon)" /></span>
      <span class="pd-cat">{{ p.category }}</span>
      <b class="pd-name">{{ p.name }}</b>
      <p class="pd-desc">{{ p.desc }}</p>
      <span class="pd-tags"><i v-for="t in tags" :key="t">{{ t }}</i></span>
      <span class="pd-arrow">→</span>
    </div>
  </div>
</template>
