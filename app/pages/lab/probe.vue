<script setup lang="ts">
definePageMeta({ layout: 'lab' })
useHead({ title: '비교 실험 · BAROBILL Design Lab' })

const st = useLabProbe()
const num = (k: string, d: number) => { const v = st.value[k]; return typeof v === 'string' && v !== '' ? Number(v) : d }
const depth = computed(() => num('depth', 1))
const glow = computed(() => num('glow', 1))
const medium = computed(() => (typeof st.value.medium === 'string' ? st.value.medium : 'plates') as 'plates' | 'ui' | 'mix')
function pick(k: string, v: string) { st.value = { ...st.value, [k]: st.value[k] === v ? '' : v } }

const sweeps = computed(() => [
  { k: 'depth', n: '01', title: '다크 섹션의 깊이', hint: '글로우·그래픽은 고정, 바탕 네이비만 바뀝니다. 근거 핀 p12 · p20 · p16', opts: [
    { v: '0', name: '깊은 네이비', spec: '#01051F 바탕 · 코발트 블룸', props: { depth: 0, glow: 1, medium: 'plates' } },
    { v: '1', name: '기본 네이비', spec: '#030A4A 바탕 · 코발트 블룸', props: { depth: 1, glow: 1, medium: 'plates' } },
    { v: '2', name: '코발트 면', spec: '#0B2FB0 바탕 · 밝은 블루 블룸', props: { depth: 2, glow: 1, medium: 'plates' } }
  ] },
  { k: 'glow', n: '02', title: '빛의 세기', hint: `깊이는 1번 선택(${['깊은 네이비', '기본 네이비', '코발트 면'][depth.value]})으로 고정, 글로우만 바뀝니다. 근거 핀 p22 · p21`, opts: [
    { v: '0', name: '약하게', spec: '블룸 12% · 엣지만', props: { depth: depth.value, glow: 0, medium: 'plates' } },
    { v: '1', name: '중간', spec: '블룸 60%', props: { depth: depth.value, glow: 1, medium: 'plates' } },
    { v: '2', name: '강하게', spec: '블룸 100% · 판 발광', props: { depth: depth.value, glow: 2, medium: 'plates' } }
  ] },
  { k: 'medium', n: '03', title: '그림을 채우는 매체', hint: '1·2번 선택으로 고정, 오른쪽 그림의 성격만 바뀝니다. 근거 핀 p21 · p09 · p18', opts: [
    { v: 'plates', name: '추상 그래픽', spec: '적층 글래스 판 · 연결 구조', props: { depth: depth.value, glow: glow.value, medium: 'plates' } },
    { v: 'ui', name: '실제 제품 화면', spec: '발행 패널 · 요청/응답', props: { depth: depth.value, glow: glow.value, medium: 'ui' } },
    { v: 'mix', name: '혼합', spec: '판 + 떠 있는 제품 패널', props: { depth: depth.value, glow: glow.value, medium: 'mix' } }
  ] }
])

const questions = [
  { k: 'q1', title: '보드의 핵심은 어느 가족인가요?', multi: true, o: ['A 딥 블루 필드', 'B 글래스 오브젝트', 'C 밝은 UI·큰 숫자', 'D 그린·컬러 아웃라이어'] },
  { k: 'q2', title: '그린·라임 핀(D)은 어떤 의미였나요?', o: ['색 자체를 포인트로', '빛이 번지는 질감만', '이번엔 제외'] },
  { k: 'q3', title: '브랜드 블루 #3369E7은?', o: ['유지', '보드의 깊은 코발트로 이동', '비교 시안을 더 보고 결정'] },
  { k: 'q4', title: '정보 섹션의 밀도는?', o: ['에디토리얼 — 여백과 큰 숫자', '제품 UI — 표와 화면으로 촘촘하게', '섹션마다 다르게'] }
]
function toggleQ(k: string, v: string, multi?: boolean) {
  const cur = st.value[k]
  if (multi) { const arr = Array.isArray(cur) ? cur : []; st.value = { ...st.value, [k]: arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v] } }
  else st.value = { ...st.value, [k]: cur === v ? '' : v }
}
const isOn = (k: string, v: string) => { const c = st.value[k]; return Array.isArray(c) ? c.includes(v) : c === v }

const summary = computed(() => {
  const lines: string[] = []
  for (const s of sweeps.value) { const o = s.opts.find(x => x.v === st.value[s.k]); if (o) lines.push(`${s.n} ${s.title} → ${o.name} (${o.spec})`) }
  for (const q of questions) { const c = st.value[q.k]; const t = Array.isArray(c) ? c.join(', ') : c; if (t) lines.push(`${q.title} → ${t}`) }
  return lines
})
const copied = ref(false)
async function copy() { copied.value = await copyText('[비교 실험 답변]\n' + summary.value.join('\n')); setTimeout(() => (copied.value = false), 1800) }
function reset() { st.value = {} }
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Taste Probe</span></div>
      <div class="grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] md:py-16">
        <div>
          <h1 class="lab-h1">비교 실험</h1>
          <p class="lab-lead mt-6">한 번에 한 변수만 바꿉니다. 시력검사처럼 셋 중 더 맞는 쪽을 고르면, 그 값이 스타일 DNA에 수치로 기록됩니다. 카피는 메인 히어로의 확정 문구 그대로입니다.</p>
        </div>
        <div class="lab-small lab-mute self-end border-l border-[var(--lab-line)] pl-6">
          <p>고른 내용은 이 브라우저에만 저장됩니다. 끝나면 아래 <b class="text-[var(--lab-ink)]">답변 복사</b>로 대화창에 붙여 주세요. 에이전트가 DNA와 토큰을 갱신하고 장부에 기록합니다.</p>
        </div>
      </div>
    </section>

    <section v-for="s in sweeps" :key="s.k" class="lab-wrap mt-10 border-t border-[var(--lab-line)] pt-10">
      <div class="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <span class="lab-mono lab-dim text-[14px]">{{ s.n }}</span>
        <h2 class="lab-h2">{{ s.title }}</h2>
        <p class="lab-small lab-mute basis-full md:ml-auto md:basis-auto">{{ s.hint }}</p>
      </div>
      <div class="mt-8 grid gap-4 lg:grid-cols-3">
        <button v-for="o in s.opts" :key="o.v" type="button" class="lab-card text-left outline outline-1 -outline-offset-1 outline-transparent transition-[outline-color]" :class="st[s.k] === o.v && '!outline-2 !outline-[var(--lab-accent)]'" :aria-pressed="st[s.k] === o.v" @click="pick(s.k, o.v)">
          <LabProbeHero v-bind="o.props as any" />
          <div class="flex items-center justify-between gap-3 p-5">
            <div>
              <p class="text-[16px] font-semibold">{{ o.name }}</p>
              <p class="lab-mono lab-dim mt-1 text-[12.5px]">{{ o.spec }}</p>
            </div>
            <span class="lab-chip pointer-events-none" data-tone="accent" :aria-pressed="st[s.k] === o.v">{{ st[s.k] === o.v ? '선택됨' : '이걸로' }}</span>
          </div>
        </button>
      </div>
    </section>

    <section class="lab-wrap mt-16 border-t border-[var(--lab-line)] pt-10">
      <div class="flex items-baseline gap-4"><span class="lab-mono lab-dim text-[14px]">04</span><h2 class="lab-h2">그 밖의 취향 질문</h2></div>
      <div class="lab-rows mt-8">
        <div v-for="q in questions" :key="q.k" class="grid gap-4 py-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-center">
          <p class="text-[16px] font-semibold">{{ q.title }} <span v-if="q.multi" class="lab-cap lab-dim font-normal">여러 개</span></p>
          <div class="flex flex-wrap gap-2">
            <button v-for="o in q.o" :key="o" type="button" class="lab-chip" :aria-pressed="isOn(q.k, o)" @click="toggleQ(q.k, o, q.multi)">{{ o }}</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lab-wrap mt-16">
      <div class="lab-panel grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:p-8">
        <div>
          <p class="lab-kicker">지금까지 고른 것</p>
          <ul v-if="summary.length" class="mt-4 space-y-2 text-[15px]">
            <li v-for="l in summary" :key="l" class="flex gap-2"><UIcon name="i-lucide-check" class="mt-1 size-4 shrink-0 text-[var(--lab-accent)]" />{{ l }}</li>
          </ul>
          <p v-else class="lab-small lab-mute mt-4">아직 고른 항목이 없습니다. 잘 모르겠는 항목은 비워 두셔도 됩니다.</p>
        </div>
        <div class="flex flex-wrap items-start gap-2 md:flex-col md:items-stretch">
          <button type="button" class="lab-btn" :disabled="!summary.length" @click="copy">{{ copied ? '복사됨' : '답변 복사' }}</button>
          <button type="button" class="lab-btn" data-variant="ghost" @click="reset">처음부터</button>
        </div>
      </div>
    </section>
  </div>
</template>
