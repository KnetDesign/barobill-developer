<script setup lang="ts">
/** Design Lab · Board — 페이지별 배치 현황 검토 · 내보내기/가져오기 */
import { labComponent } from '~/utils/lab-registry'
import { useLabStore, downloadText } from '~/composables/useLabStore'

definePageMeta({ layout: 'lab' })
useHead({ title: 'Board · BAROBILL Design Lab' })
const lab = useLabStore()

const groups = computed(() => {
  const m = new Map<string, { pageId: string, pageTitle: string, items: typeof list.value }>()
  for (const a of list.value) {
    if (!m.has(a.pageId)) m.set(a.pageId, { pageId: a.pageId, pageTitle: a.pageTitle, items: [] })
    m.get(a.pageId)!.items.push(a)
  }
  return [...m.values()]
})
const list = computed(() => Object.values(lab.state.assignments).sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true })))

const fileInput = ref<HTMLInputElement>()
const msg = ref('')
function exportAll() { downloadText(`barobill-design-lab-${new Date().toISOString().slice(0, 10)}.json`, lab.exportJson()) }
async function importFile(e: Event, mode: 'merge' | 'replace') {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (!f) return
  try { lab.importJson(await f.text(), mode); msg.value = '가져오기 완료' } catch (err) { msg.value = err instanceof Error ? err.message : '실패' }
  ;(e.target as HTMLInputElement).value = ''
}
function clearAll() {
  if (window.confirm('이 브라우저의 모든 배치를 지울까요? (저장한 조합은 남습니다)')) lab.clearAll()
}
</script>

<template>
  <main>
    <section class="vdl-section vdl-section--hero">
      <div class="vdl-eyebrow"><span>Board</span></div>
      <div class="vdl-row">
        <div>
          <h1 class="vdl-h1">Placement Board</h1>
          <p class="vdl-lead">와이어프레임 슬롯에 넣은 조각을 페이지별로 모아 봅니다. 파일로 내보내 팀과 공유하고, 확정안은 이 목록을 기준으로 실제 페이지 컴포넌트로 옮깁니다.</p>
        </div>
        <div class="ed-flex">
          <button type="button" class="vbtn" @click="exportAll">JSON 내보내기</button>
          <button type="button" class="vbtn" @click="fileInput?.click()">가져오기(합치기)</button>
          <button type="button" class="vbtn vbtn--ghost" :disabled="!list.length" @click="clearAll">전체 지우기</button>
          <input ref="fileInput" type="file" accept="application/json" hidden @change="importFile($event, 'merge')">
        </div>
      </div>
      <p v-if="msg" class="vhint" style="margin-top:12px">{{ msg }}</p>
    </section>

    <section class="vdl-section" style="padding-top:0">
      <p v-if="!list.length" class="vdl-lead">아직 배치가 없습니다. <NuxtLink to="/lab" style="text-decoration:underline">워크스페이스</NuxtLink>에서 슬롯을 골라 조각을 넣어 보세요.</p>
      <div v-for="g in groups" :key="g.pageId" class="bd-page">
        <h3>{{ g.pageTitle }} <span class="vtag">{{ g.items.length }}</span></h3>
        <div class="bd-items">
          <div v-for="a in g.items" :key="a.key" class="bd-item">
            <div class="t"><LabThumb :look="a" /></div>
            <div class="c">
              <b>{{ labComponent(a.component)?.nameKo }} · {{ labComponent(a.component)?.variants.find(v => v.id === a.variant)?.label }}</b>
              <span>{{ a.section }}</span>
              <span class="insp-crumb">{{ a.label }}</span>
              <span class="insp-crumb">{{ a.size }} · {{ a.tone }} · {{ new Date(a.updatedAt).toLocaleString('ko-KR') }}</span>
            </div>
            <div class="a">
              <NuxtLink :to="{ path: '/lab', query: { slot: a.key } }" class="vbtn vbtn--sm">와이어에서 보기</NuxtLink>
              <button type="button" class="vbtn vbtn--sm vbtn--ghost" @click="lab.remove(a.key)">해제</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
