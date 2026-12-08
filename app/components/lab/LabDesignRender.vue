<script setup lang="ts">
/**
 * 디자인 조각 렌더러 — 레지스트리 id로 조각을 고르고 톤·그레인·라운드를 입힌다.
 * Lab 화면(썸네일·편집기)과 와이어프레임 iframe 슬롯(shadow DOM) 양쪽에서 같은 마크업을 쓴다.
 */
import type { Component } from 'vue'
import { labDefaults, labToneGrain } from '~/utils/lab-registry'
import StatRing from './design/StatRing.vue'
import IntegrationStack from './design/IntegrationStack.vue'
import CostBars from './design/CostBars.vue'
import CodeWindow from './design/CodeWindow.vue'
import StepFlow from './design/StepFlow.vue'
import MetricGrid from './design/MetricGrid.vue'
import ProofCard from './design/ProofCard.vue'
import ProductCard from './design/ProductCard.vue'
import MonitorBars from './design/MonitorBars.vue'
import NodeHub from './design/NodeHub.vue'
import Surface from './design/Surface.vue'

const props = withDefaults(defineProps<{
  component: string
  variant?: string
  tone?: string
  grain?: boolean | null
  radius?: number
  values?: Record<string, unknown>
}>(), { variant: '', tone: 'blue', grain: null, radius: 8, values: () => ({}) })

const MAP: Record<string, Component> = {
  'stat-ring': StatRing,
  'integration-stack': IntegrationStack,
  'cost-bars': CostBars,
  'code-window': CodeWindow,
  'step-flow': StepFlow,
  'metric-grid': MetricGrid,
  'proof-card': ProofCard,
  'product-card': ProductCard,
  'monitor-bars': MonitorBars,
  'node-hub': NodeHub,
  'surface': Surface
}

const merged = computed(() => ({ ...labDefaults(props.component), ...props.values }))
const grainOn = computed(() => props.grain ?? labToneGrain(props.tone))
</script>

<template>
  <div
    class="bbl"
    :data-c="component"
    :data-v="variant"
    :data-tone="tone"
    :data-grain="grainOn ? '1' : '0'"
    :style="{ '--bbl-r': `${radius}px` }"
  >
    <component :is="MAP[component]" v-if="MAP[component]" :v="variant" :p="merged" />
    <div v-else class="bbl-missing">알 수 없는 조각: {{ component }}</div>
  </div>
</template>
