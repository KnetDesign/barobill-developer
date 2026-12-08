<script setup lang="ts">
/**
 * Design Lab · 조각 상세(편집기)
 * 큰 미리보기 + 변형×톤 매트릭스로 여러 안을 만들어 보고, 조합으로 저장해 와이어프레임 슬롯에 넣는다.
 */
import { LAB_TONES, labComponent } from '~/utils/lab-registry'
import { newLook, useLabStore, type LabLook } from '~/composables/useLabStore'

definePageMeta({ layout: 'lab' })
const route = useRoute()
const lab = useLabStore()
const id = computed(() => String(route.params.id))
const def = computed(() => labComponent(id.value))
useHead({ title: () => `${def.value?.name ?? '조각'} · BAROBILL Design Lab` })

const look = ref<LabLook>(newLook(id.value))
watch(id, (v) => { look.value = newLook(v) })
onMounted(() => {
  const pid = route.query.preset
  const pr = lab.state.presets.find(p => p.id === pid)
  if (pr) look.value = JSON.parse(JSON.stringify({ component: pr.component, variant: pr.variant, tone: pr.tone, grain: pr.grain, radius: pr.radius, values: pr.values }))
})

const FRAMES = [
  { id: 'card', label: '카드 384×320 (메인 02)', w: 384, h: 320 },
  { id: 'ph', label: '이미지 6:5 · 480×400', w: 480, h: 400 },
  { id: 'wide', label: '이미지 2:1 · 560×280', w: 560, h: 280 },
  { id: 'proof', label: '근거 280×216', w: 280, h: 216 },
  { id: 'hero', label: '히어로 16:9 · 640×360', w: 640, h: 360 }
]
const frameId = ref('card')
const fr = computed(() => FRAMES.find(f => f.id === frameId.value)!)

const variantCells = computed(() => (def.value?.variants ?? []).map(v => ({ key: v.id, label: v.label, look: { ...look.value, variant: v.id } })))
const toneCells = computed(() => LAB_TONES.map(t => ({ key: t.id, label: t.label, look: { ...look.value, tone: t.id, grain: null } })))

const toast = ref('')
function save() {
  const name = window.prompt('조합 이름', `${def.value?.nameKo} · ${look.value.variant} · ${look.value.tone}`)
  if (!name) return
  lab.savePreset(name, look.value)
  toast.value = '조합을 저장했습니다 — 워크스페이스 슬롯의 ‘조합’ 탭에서 넣을 수 있습니다'
  setTimeout(() => (toast.value = ''), 2600)
}
function reset() { look.value = newLook(id.value) }
const others = computed(() => lab.state.presets.filter(p => p.component === id.value))
</script>

<template>
  <main v-if="def">
    <section class="vdl-section vdl-section--hero">
      <div class="vdl-eyebrow"><span>Dictionary · {{ def.category }}</span></div>
      <div class="vdl-row">
        <div>
          <h1 class="vdl-h1">{{ def.name }}</h1>
          <p class="vdl-lead">{{ def.nameKo }} — {{ def.description }}</p>
          <p class="vhint" style="margin-top:12px">주로 쓰는 자리: {{ def.fits }} · <span class="vdl-mono">{{ def.version }}</span></p>
        </div>
        <NuxtLink to="/lab#dictionary" class="vbtn">← 사전 목록</NuxtLink>
      </div>
    </section>

    <section class="cd">
      <div class="cd-main">
        <div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:16px">
          <div class="ed-flex">
            <button v-for="f in FRAMES" :key="f.id" type="button" class="vchip" :class="frameId === f.id && 'on'" @click="frameId = f.id">{{ f.label }}</button>
          </div>
        </div>
        <div class="cd-stage">
          <div class="cd-frame" :style="{ width: `${fr.w}px`, height: `${fr.h}px` }">
            <LabDesignRender v-bind="look" />
          </div>
        </div>

        <h3 class="cd-h3">Variants · 현재 톤</h3>
        <div class="cd-matrix">
          <button v-for="c in variantCells" :key="c.key" type="button" class="cd-cell" :class="look.variant === c.key && 'on'" @click="look.variant = c.key">
            <div class="t"><LabThumb :look="c.look" /></div>
            <span>{{ c.label }}</span>
          </button>
        </div>

        <h3 class="cd-h3">Tones · 현재 변형</h3>
        <div class="cd-matrix">
          <button v-for="c in toneCells" :key="c.key" type="button" class="cd-cell" :class="look.tone === c.key && 'on'" @click="look.tone = c.key; look.grain = null">
            <div class="t"><LabThumb :look="c.look" /></div>
            <span>{{ c.label }}</span>
          </button>
        </div>

        <template v-if="others.length">
          <h3 class="cd-h3">저장한 조합 · {{ others.length }}</h3>
          <div class="cd-matrix">
            <button v-for="p in others" :key="p.id" type="button" class="cd-cell" @click="look = JSON.parse(JSON.stringify({ component: p.component, variant: p.variant, tone: p.tone, grain: p.grain, radius: p.radius, values: p.values }))">
              <div class="t"><LabThumb :look="p" /></div>
              <span>{{ p.name }}</span>
            </button>
          </div>
        </template>
      </div>

      <aside class="cd-side">
        <div class="insp-sec">
          <span class="vlabel">Edit</span>
          <LabLookEditor v-model="look" />
        </div>
        <div class="insp-sec ed-flex">
          <button type="button" class="vbtn vbtn--accent" @click="save">조합 저장</button>
          <button type="button" class="vbtn" @click="reset">초기화</button>
          <NuxtLink to="/lab" class="vbtn vbtn--ghost">워크스페이스 →</NuxtLink>
        </div>
      </aside>
    </section>
    <div v-if="toast" class="vdl-toast" role="status">{{ toast }}</div>
  </main>
  <main v-else class="vdl-section">
    <h1 class="vdl-h1">조각을 찾을 수 없습니다</h1>
    <NuxtLink to="/lab" class="vbtn" style="margin-top:24px">워크스페이스로</NuxtLink>
  </main>
</template>
