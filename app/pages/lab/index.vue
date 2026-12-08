<script setup lang="ts">
/**
 * Design Lab 워크스페이스 — 상단 GNB(화면설계서 IA) · 좌측 LNB(재료) · 중앙 캔버스(섹션 시안) · 우측 인스펙터(설계 기준·재료·판정)
 * 상태는 URL 쿼리(p·s·v·w·mode·cmp)에 있어 링크로 공유된다. 판정은 이 브라우저에만 저장된다.
 */
import copyCheck from '~/data/lab/copy-check.json'
import { LAB } from '~/utils/lab'
import { wsGroups, wsPages, mainSections, specSection, WS_WIDTHS, type VariantId, type WsSection, type WsVariant } from '~/utils/workspace'
import { useWsPicks, VERDICTS, materialsOf, materialCatalog, specNuxtUi, MAT_GROUPS, type MatKind } from '~/composables/useWorkspace'

definePageMeta({ layout: false })
useHead({ title: 'Design Lab · 워크스페이스', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const router = useRouter()
const { theme: labTheme, isDark, toggle: toggleTheme, overlay } = useLabTheme()
const artifact = useRuntimeConfig().public.labArtifact
const { picks, get: getPick, setVerdict, setMemo, count, adoptedMap, exportText } = useWsPicks()

/* ---------- URL 상태 ---------- */
const q = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : undefined)
function setQ(patch: Record<string, string | undefined>) {
  router.replace({ query: { ...route.query, ...patch } })
}
const page = computed(() => wsPages.find(p => p.id === q('p')) ?? wsPages[0]!)
const isAll = computed(() => q('s') === 'all')
const section = computed<WsSection>(() => page.value.sections.find(s => s.id === q('s')) ?? page.value.sections[page.value.id === 'main' ? 1 : 0] ?? mainSections[1]!)
const variant = computed<WsVariant | undefined>(() => section.value.variants.find(v => v.id === q('v')) ?? section.value.variants[0])
const frameW = computed(() => Number(q('w')) || 1440)
const siteMode = computed(() => (q('mode') === 'dark' ? 'dark' : 'light'))
const compare = computed(() => q('cmp') === '1' && section.value.variants.length > 1 && !isAll.value)

function goPage(id: string) { setQ({ p: id, s: undefined, v: undefined, cmp: undefined }); gnbOpen.value = null }
function goSection(id: string) { setQ({ s: id, v: undefined }) }
function goVariant(id: VariantId) { setQ({ v: id, cmp: undefined }) }

/* ---------- 캔버스 src ---------- */
function renderSrc(query: Record<string, string>) {
  const href = router.resolve({ path: '/lab/render', query: { ...query, mode: siteMode.value } }).href
  return href
}
const allPicks = computed(() => mainSections.map(s => `${s.id}.${adoptedMap.value[s.id] ?? s.variants[0]!.id}`).join(','))
const canvasSrc = computed(() => isAll.value ? renderSrc({ s: 'all', pk: allPicks.value }) : renderSrc({ s: section.value.id, v: variant.value?.id ?? 'a' }))

/* ---------- 재료 ---------- */
const emptyMats = () => Object.fromEntries(MAT_GROUPS.map(g => [g.kind, new Set<string>()])) as Record<MatKind, Set<string>>
const currentMats = computed(() => {
  if (page.value.id !== 'main') return emptyMats()
  if (isAll.value) {
    const out = emptyMats()
    for (const s of mainSections) {
      const v = s.variants.find(x => x.id === adoptedMap.value[s.id]) ?? s.variants[0]!
      const m = materialsOf(v)
      for (const g of MAT_GROUPS) for (const x of m[g.kind]) out[g.kind].add(x)
    }
    return out
  }
  return variant.value ? materialsOf(variant.value) : emptyMats()
})
const catalog = materialCatalog()
const plannedUi = specNuxtUi()
const selectedMat = ref<string>()
const matDetail = computed(() => {
  const k = selectedMat.value
  if (!k) return undefined
  if (k.startsWith('plan:')) {
    const p = plannedUi.find(x => x.name === k.slice(5))
    return p ? { kind: 'plan' as const, name: p.name, pages: p.pages, uses: [] } : undefined
  }
  const c = catalog.find(x => `${x.kind}:${x.name}` === k)
  return c ? { ...c, pages: [] as string[] } : undefined
})
function selectMat(k: string) {
  selectedMat.value = selectedMat.value === k ? undefined : k
  if (selectedMat.value) inspectorTab.value = 'mat'
  lnbOpen.value = false
}

/* ---------- 인스펙터 ---------- */
const inspectorTab = ref<'spec' | 'mat' | 'verdict'>('spec')
const spec = computed(() => specSection(page.value.id, section.value.specId))
const specConcept = computed(() => (variant.value?.concept ?? (variant.value?.id === 'c' ? 'a' : undefined)) as 'a' | 'b' | undefined)
const pick = computed(() => (variant.value ? getPick(section.value.id, variant.value.id) : undefined))
const memo = ref('')
watch([() => section.value.id, () => variant.value?.id, picks], () => { memo.value = pick.value?.memo ?? '' }, { immediate: true })
function saveMemo() { if (variant.value) setMemo(section.value.id, variant.value.id, memo.value) }
const copied = ref(false)
async function copyVerdicts() {
  copied.value = await copyText(exportText.value || '[시안 판정] 아직 판정한 시안이 없습니다.')
  setTimeout(() => (copied.value = false), 1800)
}
const sectionStatus = (s: WsSection) => {
  const ad = adoptedMap.value[s.id]
  const rej = s.variants.filter(v => getPick(s.id, v.id)?.verdict === 'reject').length
  return { ad, rej }
}

/* ---------- 셸 ---------- */
const gnbOpen = ref<string | null>(null)
const lnbOpen = ref(false)
const inspOpen = ref(false)
const tools = [
  { to: '/lab/assembly', label: '조립도' },
  { to: '/lab/about', label: '개요' },
  { to: '/lab/references', label: '레퍼런스' },
  { to: '/lab/dna', label: '스타일 DNA' },
  { to: '/lab/materials', label: '재료' },
  { to: '/lab/probe', label: '비교 실험' },
  { to: '/lab/ledger', label: '장부·검증' }
]
/** 설계서 ↔ 구현 문구 대조에서 확인이 필요한 줄 수(다름 + 구현에 없음, 컨셉 A·B 중 큰 쪽) */
const copyIssues = (specId: string) => {
  const e = (copyCheck.sections as Record<string, Partial<Record<'a' | 'b', { count: Record<string, number> }>>>)[specId]
  if (!e) return 0
  return Math.max(...(['a', 'b'] as const).map(c => (e[c]?.count.differ ?? 0) + (e[c]?.count.missing ?? 0)))
}
const widthLabel = (w: number) => (w < 768 ? '모바일' : w < 1024 ? '태블릿' : w < 1440 ? '노트북' : w < 1920 ? '데스크톱' : '와이드')
onMounted(() => {
  const close = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('[data-gnb]')) gnbOpen.value = null }
  document.addEventListener('click', close)
  onBeforeUnmount(() => document.removeEventListener('click', close))
})
</script>

<template>
  <div class="lab flex h-dvh flex-col overflow-hidden" :data-theme="labTheme">
    <div class="relative shrink-0" style="z-index: 30">
    <!-- ============ 상단 바 ============ -->
    <header class="relative flex h-14 shrink-0 items-center gap-4 border-b border-[var(--lab-line)] px-4">
      <button type="button" class="grid size-9 place-items-center lg:hidden" aria-label="재료 목록 열기" @click="lnbOpen = true"><UIcon name="i-lucide-panel-left" class="size-5" /></button>
      <NuxtLink to="/lab" class="whitespace-nowrap text-[14.5px] font-bold tracking-[-.01em]"><span class="max-sm:hidden">{{ LAB.name }}</span><span class="sm:hidden">DESIGN LAB</span></NuxtLink>
      <span class="lab-mono hidden text-[12px] lab-dim md:inline">workspace · wireframe 11-21 r2</span>
      <nav class="ml-auto hidden items-center gap-5 xl:flex" aria-label="Lab 도구">
        <NuxtLink v-for="t in tools" :key="t.to" :to="t.to" class="text-[13.5px] lab-mute hover:text-[var(--lab-ink)]">{{ t.label }}</NuxtLink>
      </nav>
      <NuxtLink to="/lab/picks" class="lab-chip ml-auto xl:ml-2">
        <UIcon name="i-lucide-archive" class="size-4" /><span class="max-sm:sr-only">채택함</span>
        <span class="lab-mono whitespace-nowrap text-[12px]">{{ count.adopt }}<span class="max-sm:hidden"> · {{ count.reject }}</span></span>
      </NuxtLink>
      <button type="button" class="grid size-9 place-items-center lab-mute hover:text-[var(--lab-ink)]" :aria-label="isDark ? '워크스페이스 라이트 모드' : '워크스페이스 다크 모드'" @click="toggleTheme">
        <UIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-[18px]" />
      </button>
      <button type="button" class="grid size-9 place-items-center 2xl:hidden" aria-label="인스펙터 열기" @click="inspOpen = true"><UIcon name="i-lucide-panel-right" class="size-5" /></button>
    </header>

    <!-- ============ GNB: 화면설계서 IA ============ -->
    <nav class="relative flex h-12 items-stretch gap-1 overflow-x-auto border-b border-[var(--lab-line)] px-2 [scrollbar-width:none]" aria-label="화면설계서 페이지" data-gnb>
      <template v-for="g in wsGroups" :key="g.label">
        <button
          v-if="g.pages.length === 1" type="button" class="flex shrink-0 items-center gap-1.5 border-b-2 px-3 text-[14px]"
          :class="page.id === g.pages[0]!.id ? 'border-[var(--lab-ink)] font-semibold' : 'border-transparent lab-mute hover:text-[var(--lab-ink)]'"
          @click="goPage(g.pages[0]!.id)"
        >
          {{ g.label }}<span v-if="g.pages[0]!.ready" class="size-1.5 rounded-full bg-[var(--lab-accent)]" aria-label="구현됨" />
        </button>
        <div v-else class="relative flex shrink-0">
          <button
            type="button" class="flex items-center gap-1 border-b-2 px-3 text-[14px]" :aria-expanded="gnbOpen === g.label"
            :class="g.pages.some(p => p.id === page.id) ? 'border-[var(--lab-ink)] font-semibold' : 'border-transparent lab-mute hover:text-[var(--lab-ink)]'"
            @click.stop="gnbOpen = gnbOpen === g.label ? null : g.label"
          >
            {{ g.label }}<span class="lab-mono text-[11.5px] lab-dim">{{ g.pages.length }}</span><UIcon name="i-lucide-chevron-down" class="size-3.5" />
          </button>
        </div>
      </template>
      <span class="lab-mono ml-auto hidden shrink-0 items-center pr-3 text-[12px] lab-dim md:flex">{{ page.route ?? '—' }}</span>
    </nav>
    <!-- GNB 드롭다운 (가로 스크롤 영역 밖에 띄움) -->
    <div v-if="gnbOpen" class="absolute inset-x-0 top-full z-40 border-b border-[var(--lab-line)] bg-[var(--lab-panel)] shadow-2xl" data-gnb>
      <div class="lab-wrap grid gap-x-8 py-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="p in wsGroups.find(g => g.label === gnbOpen)?.pages" :key="p.id" type="button"
          class="flex items-center justify-between gap-3 border-b border-[var(--lab-line)] py-2.5 text-left text-[14px] hover:text-[var(--lab-accent)]"
          :class="p.id === page.id && 'font-semibold text-[var(--lab-accent)]'" @click="goPage(p.id)"
        >
          <span class="truncate">{{ p.name }}</span>
          <span class="lab-mono shrink-0 text-[11.5px] lab-dim">{{ p.ready ? '구현' : `설계 ${p.sections.length}` }}</span>
        </button>
      </div>
    </div>
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- ============ LNB ============ -->
      <aside class="hidden w-[272px] shrink-0 border-r border-[var(--lab-line)] lg:block" aria-label="재료">
        <LabWsLnb :current="currentMats" :selected="selectedMat" @select="selectMat" />
      </aside>

      <!-- ============ 중앙 ============ -->
      <main id="lab-main" class="flex min-w-0 flex-1 flex-col">
        <!-- 섹션 띠 -->
        <div class="flex shrink-0 items-stretch overflow-x-auto border-b border-[var(--lab-line)] [scrollbar-width:none]" role="tablist" aria-label="섹션">
          <button
            v-if="page.ready" type="button" role="tab" :aria-selected="isAll"
            class="flex shrink-0 items-center gap-2 border-r border-[var(--lab-line)] px-4 py-3 text-[13px]" :class="isAll ? 'bg-[var(--lab-tag-bg)] text-[var(--lab-tag-ink)] font-semibold' : 'lab-mute hover:text-[var(--lab-ink)]'"
            @click="setQ({ s: 'all', v: undefined, cmp: undefined })"
          >
            <UIcon name="i-lucide-layers" class="size-4" />전체 조합
          </button>
          <button
            v-for="s in page.sections" :key="s.id" type="button" role="tab" :aria-selected="!isAll && s.id === section.id"
            class="flex shrink-0 items-center gap-2 border-r border-[var(--lab-line)] px-4 py-3 text-left text-[13px]"
            :class="!isAll && s.id === section.id ? 'bg-[var(--lab-panel)] text-[var(--lab-ink)] shadow-[inset_0_-2px_0_var(--lab-ink)]' : 'lab-mute hover:text-[var(--lab-ink)]'"
            @click="goSection(s.id)"
          >
            <span class="lab-mono text-[11.5px] lab-dim">{{ s.no }}</span>
            <span class="max-w-[180px] truncate font-medium">{{ s.name }}</span>
            <span v-if="s.variants.length > 1" class="lab-mono text-[11px] lab-dim">{{ s.variants.length }}</span>
            <UIcon v-if="sectionStatus(s).ad" name="i-lucide-check" class="size-3.5 text-[var(--lab-accent)]" :aria-label="`채택 ${sectionStatus(s).ad}`" />
            <span v-if="copyIssues(s.specId)" class="lab-mono lab-warn text-[11px]" :title="`설계서와 문구 확인 ${copyIssues(s.specId)}건 · 설계 기준 탭`" :aria-label="`문구 확인 ${copyIssues(s.specId)}건`">!{{ copyIssues(s.specId) }}</span>
          </button>
        </div>

        <!-- 시안 + 도구 -->
        <div v-if="page.ready" class="shrink-0 border-b border-[var(--lab-line)] px-4 py-3">
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div v-if="!isAll" class="flex min-w-0 flex-wrap items-stretch gap-2" role="radiogroup" aria-label="시안">
              <button
                v-for="v in section.variants" :key="v.id" type="button" role="radio" :aria-checked="!compare && v.id === variant?.id"
                class="group flex min-w-[148px] max-w-[260px] flex-col items-start gap-1 border px-3 py-2 text-left transition-colors"
                :class="!compare && v.id === variant?.id ? 'border-[var(--lab-ink)] bg-[var(--lab-panel)]' : 'border-[var(--lab-line)] hover:border-[var(--lab-line-strong)]'"
                @click="goVariant(v.id)"
              >
                <span class="flex w-full items-center gap-2">
                  <b class="text-[14px]">{{ v.label }}</b>
                  <span class="lab-badge !px-1.5 !py-0 !text-[11px]" :data-tone="v.kind === '제안' ? 'accent' : undefined">{{ v.kind }}</span>
                  <span v-if="getPick(section.id, v.id)" class="lab-mono ml-auto text-[11px]" :class="getPick(section.id, v.id)!.verdict === 'adopt' ? 'text-[var(--lab-accent)]' : 'lab-dim'">{{ VERDICTS.find(x => x.id === getPick(section.id, v.id)!.verdict)!.label }}</span>
                </span>
                <span class="line-clamp-2 text-[12px] leading-[1.45] lab-mute">{{ v.basis }}</span>
              </button>
              <button v-if="section.variants.length > 1" type="button" class="lab-chip self-stretch" :aria-pressed="compare" @click="setQ({ cmp: compare ? undefined : '1' })">
                <UIcon name="i-lucide-columns-3" class="size-4" />나란히
              </button>
            </div>
            <p v-else class="lab-small lab-mute">섹션마다 <b class="text-[var(--lab-ink)]">채택한 시안</b>(없으면 첫 시안)으로 메인 전체를 조합해 보여 줍니다.</p>

            <div class="ml-auto flex flex-wrap items-center gap-2">
              <div class="flex border border-[var(--lab-line-strong)]" role="radiogroup" aria-label="화면 폭">
                <button
                  v-for="w in WS_WIDTHS" :key="w" type="button" role="radio" :aria-checked="frameW === w" :title="widthLabel(w)"
                  class="lab-mono px-2.5 py-1.5 text-[12px]" :class="frameW === w ? 'bg-[var(--lab-tag-bg)] text-[var(--lab-tag-ink)]' : 'lab-mute hover:text-[var(--lab-ink)]'"
                  @click="setQ({ w: String(w) })"
                >{{ w }}</button>
              </div>
              <div class="flex border border-[var(--lab-line-strong)]" role="radiogroup" aria-label="사이트 테마">
                <button v-for="m in ['light', 'dark']" :key="m" type="button" role="radio" :aria-checked="siteMode === m" class="flex items-center gap-1 px-2.5 py-1.5 text-[12px]" :class="siteMode === m ? 'bg-[var(--lab-tag-bg)] text-[var(--lab-tag-ink)]' : 'lab-mute hover:text-[var(--lab-ink)]'" @click="setQ({ mode: m === 'light' ? undefined : m })">
                  <UIcon :name="m === 'light' ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-3.5" />{{ m === 'light' ? 'Light' : 'Dark' }}
                </button>
              </div>
              <a :href="canvasSrc" target="_blank" rel="noopener" class="grid size-8 place-items-center border border-[var(--lab-line-strong)] lab-mute hover:text-[var(--lab-ink)]" aria-label="새 탭에서 열기"><UIcon name="i-lucide-external-link" class="size-4" /></a>
            </div>
          </div>
        </div>

        <!-- 캔버스 -->
        <div class="min-h-0 flex-1 overflow-auto bg-[var(--lab-panel-2)] p-4 sm:p-6">
          <template v-if="page.ready">
            <div v-if="compare" class="grid gap-6" :style="{ gridTemplateColumns: `repeat(${section.variants.length}, minmax(0, 1fr))` }">
              <div v-for="v in section.variants" :key="v.id" class="min-w-0">
                <div class="mb-3 flex items-center gap-2">
                  <b class="text-[14px]">{{ v.label }}</b><span class="lab-badge !text-[11px]" :data-tone="v.kind === '제안' ? 'accent' : undefined">{{ v.kind }}</span>
                  <div class="ml-auto flex gap-1">
                    <button v-for="vd in VERDICTS" :key="vd.id" type="button" class="grid size-7 place-items-center border" :class="getPick(section.id, v.id)?.verdict === vd.id ? 'border-[var(--lab-accent)] bg-[var(--lab-accent)] text-white' : 'border-[var(--lab-line-strong)] lab-mute hover:text-[var(--lab-ink)]'" :aria-label="`${v.label} ${vd.label}`" :aria-pressed="getPick(section.id, v.id)?.verdict === vd.id" @click="setVerdict(section.id, v.id, vd.id)">
                      <UIcon :name="vd.icon" class="size-3.5" />
                    </button>
                  </div>
                </div>
                <LabWsCanvas :src="renderSrc({ s: section.id, v: v.id })" :frame-w="frameW" :label="`${section.name} ${v.label}`" />
              </div>
            </div>
            <LabWsCanvas v-else :key="frameW" :src="canvasSrc" :frame-w="frameW" :label="isAll ? '메인 전체 조합' : `${section.name} ${variant?.label}`" />
          </template>
          <!-- 미구현 페이지: 설계 주석 열람 -->
          <div v-else class="mx-auto max-w-[880px]">
            <div class="lab-label"><span>설계만 있음</span></div>
            <h1 class="lab-h2 mt-8">{{ page.name }}</h1>
            <p class="lab-lead mt-3">이 페이지는 아직 구현 전입니다. 메인 확정 후 <span class="lab-mono">build-page</span> 순서로 만들고, 시안이 생기면 이 자리에 캔버스가 열립니다. 지금은 화면설계서의 섹션 구성과 설계 주석을 확인할 수 있습니다.</p>
            <div class="mt-10 lab-rows">
              <div v-for="s in page.sections" :key="s.id" class="py-5">
                <button type="button" class="flex w-full items-baseline gap-4 text-left" @click="goSection(s.id)">
                  <span class="lab-mono text-[12px] lab-dim">{{ s.no }}</span>
                  <span class="lab-h3" :class="s.id === section.id && 'text-[var(--lab-accent)]'">{{ s.name }}</span>
                  <UIcon :name="s.id === section.id ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 lab-dim" />
                </button>
                <div v-if="s.id === section.id" class="mt-4 pl-10"><LabWsSpec :section="specSection(page.id, s.specId)" /></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- ============ 인스펙터 ============ -->
      <aside class="hidden w-[340px] shrink-0 flex-col border-l border-[var(--lab-line)] 2xl:flex" aria-label="인스펙터">
        <LabWsInspector
          v-model:tab="inspectorTab" v-model:memo="memo" :page-name="page.name" :section="section" :variant="variant" :is-all="isAll" :ready="page.ready"
          :spec="spec" :spec-concept="specConcept" :mats="currentMats" :mat-detail="matDetail" :pick="pick" :copied="copied"
          @verdict="(vd) => variant && setVerdict(section.id, variant.id, vd)" @save-memo="saveMemo" @copy="copyVerdicts" @close-mat="selectedMat = undefined" @select-mat="selectMat"
        />
      </aside>
    </div>

    <!-- 작은 화면: LNB · 인스펙터를 서랍으로 -->
    <USlideover v-model:open="lnbOpen" side="left" title="재료" :ui="{ content: `${overlay} max-w-[300px]`, body: '!p-0', header: 'border-b border-[var(--lab-line)]' }">
      <template #body><LabWsLnb :current="currentMats" :selected="selectedMat" @select="selectMat" /></template>
    </USlideover>
    <USlideover v-model:open="inspOpen" side="right" title="인스펙터" :ui="{ content: `${overlay} max-w-[380px]`, body: '!p-0 flex flex-col', header: 'border-b border-[var(--lab-line)]' }">
      <template #body>
        <LabWsInspector
          v-model:tab="inspectorTab" v-model:memo="memo" :page-name="page.name" :section="section" :variant="variant" :is-all="isAll" :ready="page.ready"
          :spec="spec" :spec-concept="specConcept" :mats="currentMats" :mat-detail="matDetail" :pick="pick" :copied="copied"
          @verdict="(vd) => variant && setVerdict(section.id, variant.id, vd)" @save-memo="saveMemo" @copy="copyVerdicts" @close-mat="selectedMat = undefined" @select-mat="selectMat"
        />
      </template>
    </USlideover>
    <span v-if="artifact" class="sr-only">정적 패키지 보기</span>
  </div>
</template>
