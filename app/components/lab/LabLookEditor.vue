<script setup lang="ts">
/** 조각 설정 편집기 — 변형 · 톤 · 그레인 · 라운드 · 콘텐츠 필드 */
import type { LabLook } from '~/composables/useLabStore'
import { LAB_TONES, labComponent, labToneGrain } from '~/utils/lab-registry'

const look = defineModel<LabLook>({ required: true })
const def = computed(() => labComponent(look.value.component))
const grainOn = computed({
  get: () => look.value.grain ?? labToneGrain(look.value.tone),
  set: (v: boolean) => { look.value.grain = v }
})
function setTone(t: string) {
  look.value.tone = t
  look.value.grain = null
}
function setValue(k: string, v: unknown) {
  look.value.values = { ...look.value.values, [k]: v }
}
</script>

<template>
  <div v-if="def" class="ed-fields">
    <div>
      <span class="vlabel">Variant</span>
      <div class="ed-flex">
        <button v-for="v in def.variants" :key="v.id" type="button" class="vchip" :class="look.variant === v.id && 'on'" @click="look.variant = v.id">{{ v.label }}</button>
      </div>
    </div>
    <div>
      <span class="vlabel">Tone</span>
      <div class="ed-swatches">
        <button
          v-for="t in LAB_TONES" :key="t.id" type="button" class="ed-sw" :class="look.tone === t.id && 'on'"
          :style="{ background: t.swatch }" :title="t.label" :aria-label="`톤 ${t.label}`" @click="setTone(t.id)"
        />
      </div>
      <div class="ed-flex" style="margin-top:10px;align-items:center;gap:16px">
        <label class="ed-toggle"><input v-model="grainOn" type="checkbox"> 그레인</label>
        <label class="ed-toggle" style="flex:1">라운드 {{ look.radius }}
          <input v-model.number="look.radius" class="ed-range" type="range" min="0" max="24" step="2">
        </label>
      </div>
    </div>
    <hr class="vrule" style="margin:4px 0">
    <div v-for="f in def.fields" :key="f.key">
      <template v-if="f.type === 'toggle'">
        <label class="ed-toggle"><input type="checkbox" :checked="Boolean(look.values[f.key] ?? f.default)" @change="setValue(f.key, ($event.target as HTMLInputElement).checked)"> {{ f.label }}</label>
      </template>
      <template v-else>
        <label class="vlabel" :for="`f-${f.key}`">{{ f.label }}</label>
        <textarea v-if="f.type === 'textarea'" :id="`f-${f.key}`" class="vtextarea" :value="String(look.values[f.key] ?? f.default)" @input="setValue(f.key, ($event.target as HTMLTextAreaElement).value)" />
        <select v-else-if="f.type === 'select'" :id="`f-${f.key}`" class="vselect" :value="String(look.values[f.key] ?? f.default)" @change="setValue(f.key, ($event.target as HTMLSelectElement).value)">
          <option v-for="o in f.options" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
        <input v-else-if="f.type === 'number'" :id="`f-${f.key}`" class="vinput" type="number" :min="f.min" :max="f.max" step="0.1" :value="look.values[f.key] ?? f.default" @input="setValue(f.key, Number(($event.target as HTMLInputElement).value))">
        <input v-else :id="`f-${f.key}`" class="vinput" type="text" :value="String(look.values[f.key] ?? f.default)" @input="setValue(f.key, ($event.target as HTMLInputElement).value)">
        <p v-if="f.hint" class="vhint">{{ f.hint }}</p>
      </template>
    </div>
  </div>
</template>
