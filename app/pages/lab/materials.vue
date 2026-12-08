<script setup lang="ts">
import tokens from '../../../design-tokens/tokens.json'
import mapping from '../../../design-tokens/mapping.json'
import refs from '~/data/lab/references.json'

definePageMeta({ layout: 'lab' })
useHead({ title: '재료 · BAROBILL Design Lab' })

const tab = ref('recipes')
const tabs = [
  { id: 'recipes', label: '빛·재질 레시피', n: 6 },
  { id: 'units', label: '그래픽 유닛', n: 2 },
  { id: 'color', label: '컬러', n: mapping.filter(m => m.token.startsWith('semantic.color')).length },
  { id: 'type', label: '타이포그래피', n: 9 }
]

/* 레시피 */
const depth = ref(1)
const glow = ref(0.6)
const recipes = [
  { id: 'field', cls: 'bb-r-field', name: '그라디언트 필드', desc: '네이비 바탕 안쪽에서 우상단 코발트 블룸과 시안 한 줄기가 번지는 면. 다크 섹션(01·02-1·06)의 배경.', params: ['--glow 0~1', 'data-depth 0·1·2', '--fx/--fy 광원 위치'], pins: ['p12', 'p16', 'p20'] },
  { id: 'glass', cls: 'bb-r-glass', name: '글래스 · 다크', desc: '위 14% → 아래 4% 반투명, 위쪽 1px 하이라이트, 깊은 그림자, 블러 16px. 그래픽 오브젝트 전용.', params: ['blur 16px', 'border white 18%'], pins: ['p21', 'p09'] },
  { id: 'glass-light', cls: 'bb-r-glass-light', name: '글래스 · 라이트', desc: '라이트 섹션 위에 떠 있는 패널. 코발트 10% 테두리와 옅은 블루 그림자.', params: ['blur 12px', 'shadow cobalt 28%'], pins: ['p17', 'p18'] },
  { id: 'edge', cls: 'bb-r-edge', name: '엣지 글로우', desc: '면이 아니라 가장자리만 빛나는 1px 그라디언트 테두리. 판과 판 사이 깊이를 만듭니다.', params: ['1px mask border', '160° 시안 → 투명'], pins: ['p22'] },
  { id: 'soft', cls: 'bb-r-soft', name: '옅은 블루 정보 면', desc: '흰 바탕 정보 섹션의 카드 면. 우상단에서 아주 옅게 번지는 블루.', params: ['라이트/다크 자동'], pins: ['p18', 'p04'] },
  { id: 'figure', cls: 'bb-r-figure', name: '큰 숫자 그래픽', desc: '수치를 그래픽처럼. 44~72px, 촘촘한 자간, 고정폭 숫자. 그라디언트 텍스트 금지.', params: ['clamp 44–72px', 'tnum · -3.5%'], pins: ['p05', 'p06'] }
]
const pinOf = (id: string) => refs.pins.find(p => p.id === id)

/* 컬러 */
const brand = Object.entries((tokens as any).primitive.color.brand as Record<string, { $value: string }>).map(([k, v]) => [k, v.$value] as [string, string])
const measured = [['#01083e', '네이비 p12'], ['#030751', '네이비 p11'], ['#0e22a1', '코발트 p22'], ['#1559cc', '코발트 p16'], ['#185df1', 'SalesPort p20'], ['#1fbbed', '시안 p16']]
const semantic = mapping.filter(m => m.token.startsWith('semantic.color'))

const type = [
  ['text-display', 'Display', '48/60 · 800', '기술의 연결, 더 큰 비즈니스 가치'],
  ['text-h1', 'H1', '40/52 · 800', '바로빌 API 지금 무료로 시작하세요'],
  ['text-h2', 'H2', '32/40 · 800', '연동 후, 운영은 바로빌이 함께 합니다'],
  ['text-h3', 'H3', '22/32 · 700', '업무 자동화'],
  ['text-title', 'Title', '18/28 · 700', '파트너 등록 즉시 인증키 발급'],
  ['text-body', 'Body', '16/24', '테스트·운영 인증키가 함께 발급됩니다.'],
  ['text-small', 'Small', '14/20', '파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.'],
  ['text-caption', 'Caption', '12/16', '2026년 11월 조사 기준'],
  ['bb-r-figure', 'Figure', '44–72 · 700 · 제안', '93.3%']
]
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Materials</span></div>
      <div class="grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] md:py-16">
        <div>
          <h1 class="lab-h1">재료</h1>
          <p class="lab-lead mt-6">디자인에 쓰는 모든 값을 실제 렌더링으로 모았습니다. 기존 토큰은 색·글자·간격만 다뤘고, 보드에서 가장 중요한 빛과 재질이 비어 있었습니다. 그 빈자리를 레시피로 채웁니다.</p>
        </div>
        <div class="lab-small lab-mute self-end border-l border-[var(--lab-line)] pl-6">
          <p><span class="lab-badge mr-2">원본</span><code class="lab-mono">design-tokens/tokens.json</code> → <code class="lab-mono">npm run tokens</code></p>
          <p class="mt-3"><span class="lab-badge mr-2" data-tone="warn">제안</span>레시피는 <code class="lab-mono">app/assets/css/recipes.css</code>. 비교 실험에서 값이 확정되면 토큰으로 편입합니다.</p>
        </div>
      </div>
    </section>

    <section class="lab-wrap">
      <div class="lab-tabs" role="tablist" aria-label="재료 분류">
        <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="tab === t.id" @click="tab = t.id">{{ t.label }}<small>{{ t.n }}</small></button>
      </div>

      <!-- 레시피 -->
      <div v-if="tab === 'recipes'" class="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="r in recipes" :key="r.id" class="lab-card">
          <div class="relative grid aspect-[16/10] place-items-center overflow-hidden" :class="['glass-light', 'soft'].includes(r.id) ? 'bg-[#f5f7fb]' : r.id === 'figure' ? 'bg-[var(--lab-panel-2)]' : 'bb-r-field'" :data-depth="r.id === 'field' ? depth : undefined" :style="r.id === 'field' ? { '--glow': glow } : undefined">
            <div v-if="r.id === 'field'" class="bb-r-grain absolute inset-0" />
            <div v-if="r.id === 'glass'" class="bb-r-glass bb-r-edge h-[46%] w-[58%] rounded-[20px]" />
            <div v-if="r.id === 'glass-light'" class="bb-r-glass-light h-[46%] w-[58%] rounded-[20px]" />
            <div v-if="r.id === 'edge'" class="grid h-[56%] w-[56%] place-items-center rounded-[24px] bb-r-edge"><div class="bb-r-edge h-[64%] w-[64%] rounded-[18px]" /></div>
            <div v-if="r.id === 'soft'" data-tone="light" class="bb-r-soft h-[56%] w-[64%] rounded-2xl p-5 text-[#0b1530]"><p class="text-[12px] font-semibold opacity-60">월간 API 호출</p><p class="mt-2 text-[28px] font-bold tracking-[-.03em]">약 700만 건</p></div>
            <p v-if="r.id === 'figure'" class="bb-r-figure">93.3<span class="text-[.5em]">%</span></p>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <div class="flex items-center justify-between gap-2">
              <code class="lab-mono text-[13px] text-[var(--lab-accent)]">.{{ r.cls }}</code>
              <span class="lab-badge" data-tone="warn">제안</span>
            </div>
            <h2 class="mt-4 text-[18px] font-bold">{{ r.name }}</h2>
            <p class="lab-small lab-mute mt-2">{{ r.desc }}</p>
            <div v-if="r.id === 'field'" class="mt-5 space-y-4">
              <div class="flex flex-wrap items-center gap-2"><span class="lab-cap lab-dim w-12">깊이</span><button v-for="d in [0, 1, 2]" :key="d" type="button" class="lab-chip !min-h-8" :aria-pressed="depth === d" @click="depth = d">{{ ['깊게', '기본', '코발트'][d] }}</button></div>
              <label class="flex items-center gap-3"><span class="lab-cap lab-dim w-12">글로우</span><input v-model.number="glow" type="range" min="0" max="1" step="0.05" class="flex-1 accent-[var(--lab-accent)]" aria-label="글로우 강도"><span class="lab-mono w-10 text-right text-[13px]">{{ glow.toFixed(2) }}</span></label>
            </div>
            <ul class="mt-5 flex flex-wrap gap-1.5"><li v-for="p in r.params" :key="p" class="lab-badge lab-mono">{{ p }}</li></ul>
            <div class="mt-auto flex items-center gap-1.5 pt-6">
              <span class="lab-cap lab-dim mr-1">근거</span>
              <img v-for="id in r.pins" :key="id" :src="pinSrc(pinOf(id)!)" @error="onPinError($event, pinOf(id)!)" :alt="id" :title="pinOf(id)?.title" loading="lazy" referrerpolicy="no-referrer" class="size-9 object-cover">
            </div>
          </div>
        </article>
      </div>

      <!-- 그래픽 유닛 -->
      <div v-if="tab === 'units'" class="mt-10 grid gap-4 lg:grid-cols-2">
        <article class="lab-card">
          <div class="bb-r-field bb-r-grain grid aspect-[16/10] place-items-center p-6"><GraphicPlates class="max-w-[320px]" :labels="['조회', '발송', '발행']" /></div>
          <div class="p-6"><code class="lab-mono text-[13px] text-[var(--lab-accent)]">&lt;GraphicPlates /&gt;</code><h2 class="mt-3 text-[18px] font-bold">적층 글래스 플레이트</h2><p class="lab-small lab-mute mt-2">바로빌 심볼의 캡슐에서 파생. 판 하나가 업무 영역 하나(발행·조회·발송)이고, 쌓인 모습이 "하나의 연동"을 설명합니다. props: count · glow · labels · tone</p></div>
        </article>
        <article class="lab-card">
          <div class="bb-r-field grid aspect-[16/10] place-items-center p-6"><GraphicApiPanel /></div>
          <div class="p-6"><code class="lab-mono text-[13px] text-[var(--lab-accent)]">&lt;GraphicApiPanel /&gt;</code><h2 class="mt-3 text-[18px] font-bold">연동 장면 패널</h2><p class="lab-small lab-mute mt-2">실제 업무 화면과 요청·응답을 한 장에. 추상 그래픽과 비교 실험 중이며, 상품 그래픽 시스템의 변동 요소(문서 종류·상태)로 확장됩니다.</p></div>
        </article>
      </div>

      <!-- 컬러 -->
      <div v-if="tab === 'color'" class="mt-10 space-y-14">
        <div>
          <p class="lab-kicker">브랜드 팔레트 vs 보드 측정값</p>
          <p class="lab-small lab-mute mt-2 max-w-[52em]">현재 brand-600 #3369E7은 공식 로고에서 추출한 값입니다. 보드의 블루는 더 깊고 채도가 높습니다. 어느 쪽으로 갈지는 비교 실험 D5에서 결정합니다.</p>
          <div class="mt-6 grid gap-6 lg:grid-cols-2">
            <div><p class="lab-cap lab-dim mb-2">현재 토큰 · brand</p><div class="flex"><div v-for="b in brand" :key="b[0]" class="h-20 flex-1" :style="{ background: b[1] }" :title="`${b[0]} ${b[1]}`" /></div><div class="lab-mono lab-dim mt-2 flex justify-between text-[11.5px]"><span>50</span><span>600 #3369e7</span><span>950</span></div></div>
            <div><p class="lab-cap lab-dim mb-2">보드 측정 · A·B 가족</p><div class="flex"><div v-for="m in measured" :key="m[0]" class="h-20 flex-1" :style="{ background: m[0] }" :title="m[1]" /></div><div class="lab-mono lab-dim mt-2 flex justify-between text-[11.5px]"><span>#01083e</span><span>#185df1</span><span>#1fbbed</span></div></div>
          </div>
        </div>
        <div>
          <p class="lab-kicker">시맨틱 컬러 <span class="lab-dim font-normal">Light / Dark</span></p>
          <div class="lab-rows mt-5">
            <div v-for="m in semantic" :key="m.token" class="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-4 py-3 md:grid-cols-[72px_minmax(0,1fr)_minmax(0,1fr)_200px]">
              <div class="flex"><span class="h-9 flex-1" :style="{ background: m.light ?? undefined }" /><span class="h-9 flex-1" :style="{ background: m.dark ?? undefined }" /></div>
              <div><p class="text-[14.5px] font-semibold">{{ m.figma }}</p><p class="lab-cap lab-dim">{{ m.description }}</p></div>
              <code class="lab-mono lab-mute hidden text-[12.5px] md:block">{{ m.tailwind || m.cssVar }}</code>
              <code class="lab-mono lab-dim hidden text-right text-[12px] md:block">{{ m.light }} / {{ m.dark }}</code>
            </div>
          </div>
        </div>
      </div>

      <!-- 타이포 -->
      <div v-if="tab === 'type'" class="lab-rows mt-10">
        <div v-for="t in type" :key="t[0]" class="grid gap-3 py-6 md:grid-cols-[200px_minmax(0,1fr)] md:items-baseline">
          <div><p class="text-[15px] font-semibold">{{ t[1] }}</p><p class="lab-mono lab-dim mt-1 text-[12.5px]">{{ t[2] }} · .{{ t[0] }}</p></div>
          <p :class="t[0]" class="!text-[var(--lab-ink)]">{{ t[3] }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
