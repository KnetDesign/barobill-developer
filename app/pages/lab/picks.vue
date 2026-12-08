<script setup lang="ts">
/** 채택함 — 워크스페이스에서 판정한 시안 모음(채택 · 비채택 · 보류). 이 브라우저에만 저장된다. */
import { mainSections, variantKey } from '~/utils/workspace'
import { useWsPicks, VERDICTS, type Verdict } from '~/composables/useWorkspace'

definePageMeta({ layout: 'lab' })
useHead({ title: 'Design Lab · 채택함' })
const router = useRouter()
const { picks, setVerdict, count, adoptedMap, exportText, clearAll } = useWsPicks()
const tab = ref<Verdict>('adopt')
const items = computed(() => mainSections.flatMap(sec => sec.variants.flatMap((v) => {
  const p = picks.value[variantKey(sec.id, v.id)]
  return p && p.verdict === tab.value ? [{ sec, v, p }] : []
})))
const thumb = (s: string, v: string) => router.resolve({ path: '/lab/render', query: { s, v } }).href
const wsLink = (s: string, v: string) => ({ path: '/lab', query: { s, v } })
const combo = computed(() => ({ path: '/lab', query: { s: 'all' } }))
const coverage = computed(() => mainSections.filter(s => s.variants.length > 1).map(s => ({ s, ad: adoptedMap.value[s.id] })))
const copied = ref(false)
async function copy() { copied.value = await copyText(exportText.value || '[시안 판정] 아직 판정한 시안이 없습니다.'); setTimeout(() => (copied.value = false), 1800) }
function reset() { if (confirm('이 브라우저에 저장된 판정을 모두 지울까요?')) clearAll() }
</script>

<template>
  <div class="lab-wrap pt-14 md:pt-20">
    <div class="lab-label"><span>Picks</span></div>
    <div class="mt-10 grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h1 class="lab-h1">채택함</h1>
        <p class="lab-lead mt-5">워크스페이스에서 판정한 시안이 여기 모입니다. 채택한 시안끼리 메인 전체를 조합해 볼 수 있고, 판정 텍스트를 복사해 Claude에게 넘기면 확정 기록과 다음 작업에 반영합니다.</p>
      </div>
      <dl class="grid grid-cols-3 self-end border-y border-[var(--lab-line)] lg:col-span-5">
        <div v-for="(vd, i) in VERDICTS" :key="vd.id" class="py-5" :class="i ? 'border-l border-[var(--lab-line)] pl-5' : ''">
          <dt class="lab-cap lab-mute">{{ vd.label }}</dt>
          <dd class="lab-mono mt-1 text-[32px] font-semibold leading-none">{{ count[vd.id] }}</dd>
        </div>
      </dl>
    </div>

    <div class="mt-12 flex flex-wrap gap-2">
      <NuxtLink :to="combo" class="lab-btn"><UIcon name="i-lucide-layers" class="size-4" />채택안으로 메인 조합 보기</NuxtLink>
      <button type="button" class="lab-btn" data-variant="ghost" @click="copy"><UIcon :name="copied ? 'i-lucide-check' : 'i-lucide-copy'" class="size-4" />{{ copied ? '복사했습니다' : '판정 복사' }}</button>
      <button type="button" class="lab-btn ml-auto" data-variant="ghost" @click="reset"><UIcon name="i-lucide-rotate-ccw" class="size-4" />초기화</button>
    </div>

    <section class="mt-14">
      <div class="lab-label"><span>섹션별 채택 현황</span></div>
      <ul class="mt-6 grid border-l border-t border-[var(--lab-line)] sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="c in coverage" :key="c.s.id" class="lab-panel flex border-b border-r border-[var(--lab-line)] items-center gap-3 px-4 py-4">
          <span class="lab-mono lab-cap lab-dim">{{ c.s.no }}</span>
          <span class="text-[14px] font-medium">{{ c.s.name }}</span>
          <span class="lab-badge ml-auto" :data-tone="c.ad ? 'accent' : undefined">{{ c.ad ? c.s.variants.find(v => v.id === c.ad)?.label + ' 채택' : '미정' }}</span>
        </li>
      </ul>
    </section>

    <section class="mt-16">
      <div class="lab-tabs" role="tablist">
        <button v-for="vd in VERDICTS" :key="vd.id" type="button" role="tab" :aria-selected="tab === vd.id" @click="tab = vd.id">{{ vd.label }}<small>{{ count[vd.id] }}</small></button>
      </div>
      <div v-if="items.length" class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="it in items" :key="it.sec.id + it.v.id" class="lab-card">
          <NuxtLink :to="wsLink(it.sec.id, it.v.id)" class="lab-card-art relative block !aspect-auto" :aria-label="`${it.sec.name} ${it.v.label} 워크스페이스에서 열기`">
            <LabWsCanvas :src="thumb(it.sec.id, it.v.id)" :frame-w="1440" :max-h="900" bare class="pointer-events-none" />
          </NuxtLink>
          <div class="flex flex-1 flex-col p-5">
            <p class="lab-mono lab-cap lab-dim">메인 {{ it.sec.no }} · {{ it.p.at }}</p>
            <h3 class="lab-h3 mt-1">{{ it.sec.name }} · {{ it.v.label }} <span class="lab-badge ml-1 align-middle" :data-tone="it.v.kind === '제안' ? 'accent' : undefined">{{ it.v.kind }}</span></h3>
            <p class="lab-small lab-mute mt-2">{{ it.v.basis }}</p>
            <p v-if="it.p.memo" class="lab-small mt-3 border-l-2 border-[var(--lab-line-strong)] pl-3">{{ it.p.memo }}</p>
            <div class="mt-auto flex gap-1.5 pt-5">
              <button v-for="vd in VERDICTS.filter(x => x.id !== tab)" :key="vd.id" type="button" class="lab-chip" @click="setVerdict(it.sec.id, it.v.id, vd.id)"><UIcon :name="vd.icon" class="size-3.5" />{{ vd.label }}으로</button>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="mt-8 border border-dashed border-[var(--lab-line-strong)] px-6 py-14 text-center">
        <p class="lab-h3">아직 {{ VERDICTS.find(v => v.id === tab)?.label }}한 시안이 없습니다</p>
        <p class="lab-small lab-mute mt-2">워크스페이스에서 시안을 고른 뒤 인스펙터의 판정 탭(또는 나란히 보기의 버튼)으로 판정하세요.</p>
        <NuxtLink to="/lab" class="lab-btn mt-6" data-variant="ghost">워크스페이스로</NuxtLink>
      </div>
    </section>
  </div>
</template>
