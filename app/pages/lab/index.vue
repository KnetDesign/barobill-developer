<script setup lang="ts">
/**
 * Design Lab · Workspace
 * 맨 위: 인터랙티브 와이어프레임(원본 그대로) + 슬롯에 디자인 조각 끼워 보기
 * 아래: 디자인 조각 사전(Dictionary) · 저장한 조합(Presets)
 */
import { useElementSize, onKeyStroke } from '@vueuse/core'
import { LAB_COMPONENTS, labComponent } from '~/utils/lab-registry'
import { newLook, useLabStore, downloadText, type LabLook } from '~/composables/useLabStore'
import { useWireframeBridge } from '~/composables/useWireframeBridge'

definePageMeta({ layout: 'lab' })
useHead({ title: 'Workspace · BAROBILL Design Lab' })

const WF_SRC = '/lab/assets/wireframe/source.html'
const lab = useLabStore()
const route = useRoute()
const router = useRouter()

const frame = ref<HTMLIFrameElement>()
const wf = useWireframeBridge(frame)

/* 확대 */
const stage = ref<HTMLElement>()
const { width: stageW, height: stageH } = useElementSize(stage)
const zoom = ref<'fit' | '100'>('fit')
const scale = computed(() => (zoom.value === 'fit' && stageW.value ? Math.min(1, stageW.value / wf.natural.value.w) : 1))
const frameStyle = computed(() => ({
  width: `${wf.natural.value.w}px`,
  height: `${Math.max(400, stageH.value / scale.value)}px`,
  transform: `scale(${scale.value})`
}))

/* 선택 슬롯 · 배치 */
const assigned = computed(() => (wf.selected.value ? lab.state.assignments[wf.selected.value.key] : undefined))
const assignedCount = computed(() => Object.keys(lab.state.assignments).length)

function place(look: LabLook) {
  const s = wf.selected.value
  if (!s) return
  lab.assign(s, look)
}
function placeComponent(id: string) {
  const cur = assigned.value
  if (cur?.component === id) return
  place(newLook(id))
}
function removeAssigned() {
  if (wf.selected.value) lab.remove(wf.selected.value.key)
}
const pickerTab = ref<'components' | 'presets'>('components')

/* 조합 저장 */
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined
function say(msg: string) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}
function saveAsPreset() {
  const a = assigned.value
  if (!a) return
  const name = window.prompt('조합 이름', `${labComponent(a.component)?.nameKo ?? a.component} · ${a.tone}`)
  if (!name) return
  lab.savePreset(name, a)
  say('조합을 저장했습니다')
}

/* 내보내기 · 가져오기 */
const fileInput = ref<HTMLInputElement>()
function exportAll() {
  downloadText(`barobill-design-lab-${new Date().toISOString().slice(0, 10)}.json`, lab.exportJson())
}
async function importFile(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (!f) return
  try {
    lab.importJson(await f.text(), 'merge')
    say('가져오기 완료 (기존 배치와 합침)')
  } catch (err) {
    say(err instanceof Error ? err.message : '가져오기 실패')
  }
  ;(e.target as HTMLInputElement).value = ''
}

/* 바로가기 · URL 상태 */
function onFrameLoad() {
  wf.onLoad()
  const slot = route.query.slot
  if (typeof slot === 'string') setTimeout(() => wf.selectKey(slot), 300)
}
watch(() => wf.selected.value?.key, (k) => {
  router.replace({ query: { ...route.query, slot: k || undefined } })
})
onKeyStroke('s', (e) => {
  const t = e.target as HTMLElement
  if (t.closest('input, textarea, select')) return
  wf.pick.value = !wf.pick.value
})
onKeyStroke('Escape', () => { wf.pick.value = false })

/* 사전 카드 섬네일 기준 크기 (16:9) */
const dictLooks = computed(() => LAB_COMPONENTS.map(c => ({ def: c, look: newLook(c.id) })))
</script>

<template>
  <main>
    <!-- 머리말 -->
    <section class="vdl-section vdl-section--hero">
      <div class="vdl-eyebrow"><span>Workspace</span></div>
      <div class="vdl-row">
        <div>
          <h1 class="vdl-h1">Wireframe → Design</h1>
          <p class="vdl-lead">화면설계서를 그대로 띄우고, 이미지·카드 자리에 디자인 조각을 끼워 보며 시안을 다듬습니다. 와이어프레임의 구조·크기·문구는 바꾸지 않습니다.</p>
        </div>
        <div class="ed-flex">
          <span class="ws-stat">배치 {{ assignedCount }} · 조합 {{ lab.state.presets.length }} · 조각 {{ LAB_COMPONENTS.length }}</span>
        </div>
      </div>
    </section>

    <!-- 워크스페이스 -->
    <section class="ws" aria-label="와이어프레임 워크스페이스">
      <div class="ws-bar">
        <div class="vseg" role="group" aria-label="모드">
          <button type="button" :class="!wf.pick.value && 'on'" @click="wf.pick.value = false">탐색</button>
          <button type="button" :class="wf.pick.value && 'on'" @click="wf.pick.value = true">슬롯 선택 <span class="kbd" style="margin-left:6px">S</span></button>
        </div>
        <div class="vseg" role="group" aria-label="보기">
          <button type="button" :class="wf.view.value === 'design' && 'on'" @click="wf.view.value = 'design'">디자인 적용</button>
          <button type="button" :class="wf.view.value === 'wire' && 'on'" @click="wf.view.value = 'wire'">와이어 원본</button>
        </div>
        <div class="vseg" role="group" aria-label="확대">
          <button type="button" :class="zoom === 'fit' && 'on'" @click="zoom = 'fit'">맞춤</button>
          <button type="button" :class="zoom === '100' && 'on'" @click="zoom = '100'">100%</button>
        </div>
        <span class="grow" />
        <span v-if="wf.missing.value.length" class="vtag vtag--hot" title="화면설계서가 바뀌어 위치를 찾지 못한 배치">위치 없음 {{ wf.missing.value.length }}</span>
        <span v-if="wf.stale.value.length" class="vtag vtag--hot" title="같은 위치지만 원본 내용이 달라진 배치">확인 필요 {{ wf.stale.value.length }}</span>
        <NuxtLink to="/lab/board" class="vbtn vbtn--sm">Board</NuxtLink>
        <button type="button" class="vbtn vbtn--sm" @click="exportAll">내보내기</button>
        <button type="button" class="vbtn vbtn--sm" @click="fileInput?.click()">가져오기</button>
        <input ref="fileInput" type="file" accept="application/json" hidden @change="importFile">
      </div>

      <div class="ws-body">
        <!-- 페이지 목록 -->
        <nav class="ws-pages" aria-label="와이어프레임 페이지">
          <h4>Pages · {{ wf.pages.value.length }}</h4>
          <button
            v-for="p in wf.pages.value" :key="p.id" type="button" class="ws-page" :class="wf.currentPage.value === p.id && 'on'"
            @click="wf.goPage(p.id)"
          >
            <span>{{ p.title }}</span>
            <span v-if="wf.countByPage.value[p.id]" class="n">{{ wf.countByPage.value[p.id] }}</span>
          </button>
        </nav>

        <!-- 와이어프레임 -->
        <div ref="stage" class="ws-stage" :class="zoom === '100' && 'zoom100'">
          <iframe ref="frame" :src="WF_SRC" title="바로빌 개발자센터 와이어프레임" :style="frameStyle" @load="onFrameLoad" />
          <div v-if="!wf.ready.value" class="ws-loading">와이어프레임을 불러오는 중…</div>
          <div v-if="wf.pick.value" class="ws-pickhint">슬롯 선택 모드 · 이미지·카드 자리를 누르세요 (Esc 종료)</div>
        </div>

        <!-- 인스펙터 -->
        <aside class="ws-insp" aria-label="슬롯 편집">
          <template v-if="wf.selected.value">
            <div class="insp-sec">
              <div class="ed-flex" style="justify-content:space-between;align-items:center">
                <span class="vlabel" style="margin:0">Selected slot</span>
                <span class="ed-flex">
                  <button type="button" class="vbtn vbtn--sm" title="한 단계 바깥 요소 선택" @click="wf.selectParent()">상위 ↑</button>
                  <button type="button" class="vbtn vbtn--sm vbtn--ghost" aria-label="선택 해제" @click="wf.clearSelection()">✕</button>
                </span>
              </div>
              <h3 style="margin-top:10px">{{ wf.selected.value.pageTitle }}</h3>
              <p>{{ wf.selected.value.section || '섹션 이름 없음' }}</p>
              <p class="insp-crumb" style="margin-top:8px">{{ wf.selected.value.label }}</p>
              <p class="insp-crumb">{{ wf.selected.value.size }} · {{ wf.selected.value.key }}</p>
            </div>

            <div v-if="assigned" class="insp-sec">
              <div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px">
                <h3>{{ labComponent(assigned.component)?.nameKo }} <small style="color:var(--vdl-400);font-weight:500">{{ labComponent(assigned.component)?.name }}</small></h3>
                <NuxtLink :to="`/lab/c/${assigned.component}`" class="vtag">사전 ↗</NuxtLink>
              </div>
              <LabLookEditor v-model="lab.state.assignments[assigned.key]!" />
              <div class="ed-flex" style="margin-top:16px">
                <button type="button" class="vbtn vbtn--sm" @click="saveAsPreset">조합 저장</button>
                <button type="button" class="vbtn vbtn--sm" @click="removeAssigned">배치 해제</button>
              </div>
            </div>

            <div class="insp-sec">
              <div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px">
                <span class="vlabel" style="margin:0">{{ assigned ? '조각 바꾸기' : '이 자리에 넣을 조각' }}</span>
                <div class="vseg">
                  <button type="button" :class="pickerTab === 'components' && 'on'" @click="pickerTab = 'components'">조각</button>
                  <button type="button" :class="pickerTab === 'presets' && 'on'" @click="pickerTab = 'presets'">조합 {{ lab.state.presets.length }}</button>
                </div>
              </div>
              <div v-if="pickerTab === 'components'" class="insp-tiles">
                <button
                  v-for="c in LAB_COMPONENTS" :key="c.id" type="button" class="insp-tile" :class="assigned?.component === c.id && 'on'"
                  @click="placeComponent(c.id)"
                >
                  <div class="t"><LabThumb :look="newLook(c.id)" /></div>
                  <span>{{ c.nameKo }}</span>
                </button>
              </div>
              <div v-else>
                <p v-if="!lab.state.presets.length">아직 저장한 조합이 없습니다. 사전에서 조각을 다듬고 ‘조합 저장’을 누르세요.</p>
                <div class="insp-tiles">
                  <button v-for="pr in lab.state.presets" :key="pr.id" type="button" class="insp-tile" @click="place(pr)">
                    <div class="t"><LabThumb :look="pr" /></div>
                    <span>{{ pr.name }}</span>
                  </button>
                </div>
              </div>
            </div>
          </template>

          <template v-else>
            <div class="insp-sec ws-empty">
              <span class="vlabel" style="margin:0">How to</span>
              <h3>와이어프레임에 디자인 입히기</h3>
              <ol class="ws-steps">
                <li>왼쪽 페이지 목록이나 와이어프레임 상단 메뉴로 화면을 찾습니다. 탐색 모드에서는 원본의 컨셉 A/B · 화면 폭 · 안 전환 · 메가메뉴가 그대로 동작합니다.</li>
                <li><span><span class="kbd">S</span> 또는 ‘슬롯 선택’을 켜고 이미지·카드 자리를 누릅니다. 탐색 중에도 <span class="kbd">Alt</span>+클릭으로 바로 고를 수 있고, <span class="kbd">Shift</span>+클릭은 가장 안쪽 요소를, ‘상위 ↑’는 바깥 요소를 고릅니다.</span></li>
                <li>오른쪽에서 조각을 고르고 변형·톤·문구를 다듬습니다. 바뀐 내용은 와이어프레임에 즉시 반영됩니다.</li>
                <li>‘와이어 원본’으로 바꿔 원안과 비교하고, Board에서 전체 배치를 검토·내보냅니다.</li>
              </ol>
            </div>
            <div class="insp-sec">
              <span class="vlabel">이 페이지의 배치</span>
              <p v-if="!wf.countByPage.value[wf.currentPage.value]">아직 없습니다. 메인 ‘02 왜 바로빌인가’ 카드 3개부터 시작해 보세요.</p>
              <div class="ws-list">
                <button
                  v-for="a in Object.values(lab.state.assignments).filter(x => x.pageId === wf.currentPage.value)" :key="a.key"
                  type="button" class="ws-li" @click="wf.selectKey(a.key)"
                >
                  <span class="sw"><LabThumb :look="a" /></span>
                  <span>{{ labComponent(a.component)?.nameKo }}<br><small style="color:var(--vdl-500)">{{ a.section }}</small></span>
                </button>
              </div>
            </div>
          </template>
        </aside>
      </div>
    </section>

    <!-- 사전 -->
    <section id="dictionary" class="vdl-section">
      <div class="vdl-eyebrow"><span>Dictionary</span></div>
      <h2 class="vdl-h2">Design Dictionary</h2>
      <p class="vdl-lead">와이어프레임 슬롯에 넣는 시각 재료입니다. 조각마다 변형·톤·문구를 바꿔 보고, 마음에 드는 조합은 저장해 두었다가 슬롯에 바로 넣습니다.</p>
      <div class="vdl-grid">
        <NuxtLink v-for="d in dictLooks" :key="d.def.id" :to="`/lab/c/${d.def.id}`" class="dict-card">
          <div class="dict-card-thumb"><LabThumb :look="d.look" :base-w="560" :base-h="315" /></div>
          <div class="dict-card-content">
            <span class="dict-meta"><span>{{ d.def.updated }}</span><span>{{ d.def.category }} · {{ d.def.variants.length }} Variants · 7 Tones</span></span>
            <h3 class="dict-title">{{ d.def.name }}<small>{{ d.def.nameKo }}</small></h3>
            <p class="dict-desc">{{ d.def.description }}</p>
            <div class="dict-foot">
              <span class="dict-ver">{{ d.def.version }}</span>
              <span class="dict-arrow">→</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- 저장한 조합 -->
    <section v-if="lab.state.presets.length" class="vdl-section" style="padding-top:0">
      <div class="vdl-eyebrow"><span>Presets</span></div>
      <h2 class="vdl-h2">저장한 조합</h2>
      <div class="vdl-grid">
        <div v-for="pr in lab.state.presets" :key="pr.id" class="dict-card">
          <div class="dict-card-thumb"><LabThumb :look="pr" :base-w="560" :base-h="315" /></div>
          <div class="dict-card-content">
            <span class="dict-meta">{{ labComponent(pr.component)?.name }} · {{ pr.variant }} · {{ pr.tone }}</span>
            <h3 class="dict-title">{{ pr.name }}</h3>
            <div class="dict-foot">
              <NuxtLink :to="`/lab/c/${pr.component}?preset=${pr.id}`" class="vbtn vbtn--sm">편집</NuxtLink>
              <button type="button" class="vbtn vbtn--sm vbtn--ghost" @click="lab.removePreset(pr.id)">삭제</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div v-if="toast" class="vdl-toast" role="status">{{ toast }}</div>
  </main>
</template>
