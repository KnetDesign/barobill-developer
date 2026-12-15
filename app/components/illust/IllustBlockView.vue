<script setup lang="ts">
/** 장면 블록 하나를 그린다(IllustScene 전용) */
import type { IllustBlock } from './types'
defineProps<{ b: IllustBlock }>()
</script>

<template>
  <IllustCodePanel v-if="b.kind === 'code'" :title="b.title" :lines="b.lines" :status="b.status" />
  <IllustWindow v-else-if="b.kind === 'list' && b.window" :title="b.window" :icon="b.windowIcon">
    <IllustList bare :title="b.title" :icon="b.icon" :badge="b.badge" :rows="b.rows" :action="b.action" />
  </IllustWindow>
  <IllustList v-else-if="b.kind === 'list'" :title="b.title" :icon="b.icon" :badge="b.badge" :rows="b.rows" :action="b.action" />
  <IllustWindow v-else-if="b.kind === 'form'" :title="b.window" :icon="b.windowIcon">
    <IllustForm :title="b.title" :fields="b.fields" :button="b.button" />
  </IllustWindow>
  <IllustCalendar v-else-if="b.kind === 'calendar'" :day="b.day" :note="b.note" />
  <IllustDoc v-else-if="b.kind === 'doc'" :title="b.title" :icon="b.icon" :badge="b.badge" :fields="b.fields" :total="b.total" :stamp="b.stamp" />
  <IllustPhone v-else-if="b.kind === 'phone'" :kind="b.kind2" :sender="b.sender" :title="b.title" :text="b.text" :button="b.button" :image="b.image" :time="b.time" />
  <IllustVerify v-else-if="b.kind === 'verify'" :title="b.title" :icon="b.icon" :inputs="b.inputs" :result="b.result" :detail="b.detail" :tone="b.tone" />
  <IllustStatus v-else-if="b.kind === 'status'" :title="b.title" :sub="b.sub" :icon="b.icon" :tone="b.tone" />
</template>
