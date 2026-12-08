<script setup lang="ts">
import LabSvgIcon from '../LabSvgIcon.vue'
defineProps<{ v: string, p: Record<string, any> }>()
</script>

<template>
  <div class="pc">
    <div class="pc-in">
      <span class="pc-ico"><LabSvgIcon :name="String(p.icon)" /></span>
      <b class="pc-t">{{ p.title }}</b>
      <p class="pc-d">{{ p.desc }}</p>
      <span v-if="p.chip" class="pc-k">{{ p.chip }}</span>
    </div>
  </div>
</template>
