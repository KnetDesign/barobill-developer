<script setup lang="ts">
import { useStorage } from '@vueuse/core'
import ledger from '~/data/lab/ledger.json'
import slop from '~/data/lab/slop.json'

definePageMeta({ layout: 'lab' })
useHead({ title: '장부·검증 · BAROBILL Design Lab' })

type Entry = typeof ledger.entries[number] & { local?: boolean }
const local = useStorage<Entry[]>('bb-lab-ledger-v1', [], undefined, { initOnMounted: true })
const all = computed<Entry[]>(() => [...local.value.map(e => ({ ...e, local: true })), ...[...ledger.entries].reverse()])
const layer = ref('전체')
const list = computed(() => layer.value === '전체' ? all.value : all.value.filter(e => e.layer === layer.value))
const layerCount = (l: string) => all.value.filter(e => e.layer === l).length

/* 피드백 → 원인 레이어 추정 (키워드 규칙 · 에이전트가 최종 분류) */
const HINTS: [RegExp, string][] = [
  [/가벼|무게|어두|밝|색|톤|블루|컬러/, '색'],
  [/빛|글로우|반짝|유리|글래스|질감|재질|입체/, '빛·재질'],
  [/글자|폰트|제목|크기|줄바꿈|타이포/, '타이포'],
  [/한눈|복잡|정보|위계|강조|안 보/, '정보 위계'],
  [/배치|정렬|여백|간격|레이아웃|가운데|빽빽|휑/, '레이아웃'],
  [/그래픽|일러스트|아이콘|이미지|그림/, '그래픽'],
  [/움직|애니|모션|스크롤/, '모션'],
  [/문구|카피|내용|기획|순서/, '콘텐츠·기획']
]
const form = reactive({ target: '', verdict: '반려', reason: '', layer: '' })
const guess = computed(() => HINTS.find(([r]) => r.test(form.reason))?.[1] ?? '')
watch(guess, g => { if (g && !form.layer) form.layer = g })
function add() {
  if (!form.target || !form.reason) return
  const d = new Date()
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  local.value = [{ date, target: form.target, verdict: form.verdict, reason: form.reason, layer: form.layer || guess.value || '미분류', rule: '에이전트 반영 대기', scope: '프로젝트', by: '사용자' }, ...local.value]
  Object.assign(form, { target: '', reason: '', layer: '' })
}
const copied = ref(false)
async function copy() {
  const t = '[취향 장부 · 새 피드백]\n' + local.value.map(e => `${e.date} · ${e.target} · ${e.verdict} · ${e.reason} · 원인 추정: ${e.layer}`).join('\n')
  copied.value = await copyText(t); setTimeout(() => (copied.value = false), 1800)
}
const vTone = (v: string) => v === '확정' || v === '채택' ? 'accent' : v === '반려' ? 'warn' : undefined
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Ledger &amp; Review</span></div>
      <div class="grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] md:py-16">
        <div>
          <h1 class="lab-h1">취향 장부와 검증</h1>
          <p class="lab-lead mt-6">"이건 아니야"를 결과물만 고치고 흘려보내지 않습니다. 어떤 레이어의 문제였는지 기록하고, 원본(DNA·레시피·토큰·기획 해석)을 고칩니다. 같은 이유가 세 번 쌓이면 다른 프로젝트에도 쓰는 전역 규칙 후보가 됩니다.</p>
        </div>
      </div>
    </section>

    <!-- 피드백 입력 -->
    <section class="lab-wrap">
      <form class="lab-panel grid gap-4 p-6 md:grid-cols-[minmax(0,200px)_minmax(0,140px)_minmax(0,1fr)_minmax(0,160px)_auto] md:items-end md:p-8" @submit.prevent="add">
        <label class="grid gap-2"><span class="lab-cap lab-mute">대상</span><input id="fb-target" v-model="form.target" placeholder="메인 히어로" class="h-11 border border-[var(--lab-line-strong)] bg-transparent px-3 text-[16px] outline-none focus:border-[var(--lab-accent)]"></label>
        <label class="grid gap-2"><span class="lab-cap lab-mute">판단</span>
          <select id="fb-verdict" v-model="form.verdict" class="h-11 border border-[var(--lab-line-strong)] bg-[var(--lab-panel)] px-3 text-[16px]"><option>반려</option><option>수정</option><option>채택</option></select>
        </label>
        <label class="grid gap-2"><span class="lab-cap lab-mute">이유 — 느낀 그대로</span><input id="fb-reason" v-model="form.reason" placeholder="너무 가벼워 보여, 숫자가 한눈에 안 들어와" class="h-11 border border-[var(--lab-line-strong)] bg-transparent px-3 text-[16px] outline-none focus:border-[var(--lab-accent)]"></label>
        <label class="grid gap-2"><span class="lab-cap lab-mute">원인 레이어 <span v-if="guess" class="text-[var(--lab-accent)]">추정: {{ guess }}</span></span>
          <select id="fb-layer" v-model="form.layer" class="h-11 border border-[var(--lab-line-strong)] bg-[var(--lab-panel)] px-3 text-[16px]"><option value="">자동</option><option v-for="l in ledger.layers" :key="l">{{ l }}</option></select>
        </label>
        <button type="submit" class="lab-btn" :disabled="!form.target || !form.reason">기록</button>
      </form>
      <div v-if="local.length" class="mt-3 flex flex-wrap items-center gap-3">
        <span class="lab-small lab-mute">새 피드백 {{ local.length }}건 · 이 브라우저에 저장됨</span>
        <button type="button" class="lab-btn ml-auto" @click="copy">{{ copied ? '복사됨 — 대화창에 붙여 주세요' : '피드백 복사' }}</button>
      </div>
    </section>

    <!-- 장부 -->
    <section class="lab-wrap mt-16">
      <div class="lab-tabs" role="tablist" aria-label="원인 레이어">
        <button type="button" role="tab" :aria-selected="layer === '전체'" @click="layer = '전체'">전체<small>{{ all.length }}</small></button>
        <button v-for="l in ledger.layers" :key="l" type="button" role="tab" :aria-selected="layer === l" @click="layer = l">{{ l }}<small>{{ layerCount(l) }}</small></button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[820px] border-collapse text-left">
          <thead><tr class="lab-cap lab-dim"><th class="py-4 pr-4 font-medium">날짜</th><th class="py-4 pr-4 font-medium">대상</th><th class="py-4 pr-4 font-medium">판단</th><th class="py-4 pr-4 font-medium">이유</th><th class="py-4 pr-4 font-medium">원인 레이어</th><th class="py-4 pr-4 font-medium">바뀐 규칙</th><th class="py-4 font-medium">범위</th></tr></thead>
          <tbody>
            <tr v-for="(e, i) in list" :key="i" class="border-t border-[var(--lab-line)] align-top text-[14.5px]">
              <td class="lab-mono lab-dim whitespace-nowrap py-4 pr-4 text-[13px]">{{ e.date }}</td>
              <td class="py-4 pr-4 font-semibold">{{ e.target }}<span v-if="e.local" class="lab-badge ml-2" data-tone="accent">새 기록</span></td>
              <td class="py-4 pr-4"><span class="lab-badge" :data-tone="vTone(e.verdict)">{{ e.verdict }}</span></td>
              <td class="lab-mute py-4 pr-4">{{ e.reason }}</td>
              <td class="py-4 pr-4">{{ e.layer }}</td>
              <td class="py-4 pr-4">{{ e.rule }}</td>
              <td class="lab-cap lab-mute py-4">{{ e.scope }}</td>
            </tr>
            <tr v-if="!list.length"><td colspan="7" class="lab-small lab-mute border-t border-[var(--lab-line)] py-10 text-center">이 레이어의 기록이 아직 없습니다.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 검증 -->
    <section class="lab-wrap mt-24">
      <div class="lab-label"><span>Review System</span></div>
      <div class="grid gap-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <h2 class="lab-h2">네 개의 문을 통과해야<br>사용자에게 보입니다</h2>
        <p class="lab-small lab-mute self-end">"보기 좋다"를 자동으로 완벽하게 판정하는 기술은 없습니다. 측정할 수 있는 것은 기계가, 판단이 필요한 것은 선입견 없는 비평 에이전트가, 결정은 사람이 합니다.</p>
      </div>
      <div class="grid gap-px bg-[var(--lab-line)] md:grid-cols-4">
        <div v-for="(g, i) in slop.gates" :key="g.name" class="bg-[var(--lab-bg)] p-6 md:min-h-[220px]">
          <p class="lab-mono lab-dim text-[13px]">GATE {{ i + 1 }}</p>
          <p class="mt-4 text-[18px] font-bold">{{ g.name }}</p>
          <p class="lab-cap lab-mute mt-1">{{ g.when }}</p>
          <p class="lab-small mt-4">{{ g.what }}</p>
        </div>
      </div>

      <p class="lab-kicker mt-16">비평 루브릭 — 8축 · 1~5점 · 평균 4 이상, 3 미만 축 없음</p>
      <div class="lab-rows mt-5">
        <div v-for="(r, i) in slop.rubric" :key="r.id" class="grid grid-cols-[48px_minmax(0,160px)_minmax(0,1fr)] items-baseline gap-4 py-4">
          <span class="lab-mono lab-dim text-[13px]">0{{ i + 1 }}</span>
          <span class="text-[15px] font-semibold">{{ r.name }}</span>
          <span class="lab-mute text-[15px]">{{ r.q }}</span>
        </div>
      </div>
      <div class="mt-10 border border-dashed border-[var(--lab-line-strong)] p-8 text-center">
        <p class="text-[16px] font-semibold">아직 검증한 시안이 없습니다</p>
        <p class="lab-small lab-mute mt-2">비교 실험 결과로 메인 01·02-1·06을 다시 만들면, 기계 문 측정값과 비평 점수가 여기에 기록됩니다.</p>
      </div>
    </section>
  </div>
</template>
