<script setup lang="ts">
import dna from '~/data/lab/style-dna.json'
import slop from '~/data/lab/slop.json'
import refs from '~/data/lab/references.json'

definePageMeta({ layout: 'lab' })
useHead({ title: '스타일 DNA · BAROBILL Design Lab' })
const pinOf = (id: string) => refs.pins.find(p => p.id === id)
const tone = (s: string) => s === '확정' ? 'accent' : s === '미정' ? 'warn' : undefined
const layers = ['전체', ...new Set(slop.rules.map(r => r.layer))]
const layer = ref('전체')
const rules = computed(() => layer.value === '전체' ? slop.rules : slop.rules.filter(r => r.layer === layer.value))
const statCounts = computed(() => ['제안', '미정', '확정'].map(s => ({ s, n: dna.axes.filter(a => a.status === s).length })))
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Style DNA · v{{ dna.meta.version }}</span></div>
      <div class="py-14 md:py-16">
        <h1 class="lab-h1">스타일 DNA</h1>
        <p class="lab-lead mt-6">"모던하고 세련된"이 아니라, 측정할 수 있는 규칙입니다. 모든 섹션은 만들기 전에 이 문서를 읽고, 검증할 때 이 값과 비교합니다. 근거: {{ dna.meta.basis }}.</p>
      </div>
      <blockquote class="border-l-2 border-[var(--lab-accent)] pl-6 text-[clamp(19px,1.8vw,24px)] font-medium leading-relaxed tracking-[-.01em]">{{ dna.summary }}</blockquote>
      <div class="mt-10 grid grid-cols-3 border-y border-[var(--lab-line)]">
        <div v-for="(c, i) in statCounts" :key="c.s" class="py-7 text-center" :class="i > 0 && 'border-l border-[var(--lab-line)]'">
          <p class="lab-mono text-[30px] font-semibold leading-none">{{ c.n }}</p>
          <p class="lab-cap lab-mute mt-3">{{ c.s }}</p>
        </div>
      </div>
    </section>

    <section class="lab-wrap mt-20">
      <p class="lab-kicker">8개 축</p>
      <div class="lab-rows mt-6">
        <article v-for="(a, i) in dna.axes" :key="a.id" class="grid gap-6 py-10 lg:grid-cols-[220px_minmax(0,1fr)_minmax(0,300px)]">
          <div>
            <p class="flex items-baseline gap-2"><span class="lab-mono lab-dim text-[14px]">{{ i + 1 }}.</span><span class="text-[19px] font-bold">{{ a.name }}</span></p>
            <span class="lab-badge mt-3" :data-tone="tone(a.status)">{{ a.status }}</span>
          </div>
          <div>
            <p class="text-[16.5px] leading-[1.8]">{{ a.rule }}</p>
            <dl v-if="a.values.length" class="mt-5 grid gap-x-8 sm:grid-cols-2">
              <div v-for="v in a.values" :key="v[0]" class="flex items-baseline justify-between gap-4 border-t border-[var(--lab-line)] py-2.5">
                <dt class="lab-small lab-mute">{{ v[0] }}</dt>
                <dd class="lab-mono text-right text-[13.5px]">{{ v[1] }}</dd>
              </div>
            </dl>
            <p v-if="a.question" class="lab-small mt-5 flex gap-2 text-[#d9a03a]"><UIcon name="i-lucide-circle-help" class="mt-0.5 size-4 shrink-0" />결정 필요 — {{ a.question }}</p>
          </div>
          <div v-if="a.pins.length">
            <p class="lab-cap lab-dim">근거 핀</p>
            <div class="mt-2 grid grid-cols-4 gap-1.5">
              <NuxtLink v-for="id in a.pins" :key="id" to="/lab/references" class="relative block aspect-square overflow-hidden bg-[var(--lab-panel-2)]" :title="pinOf(id)?.title">
                <img v-if="pinOf(id)" :src="pinSrc(pinOf(id)!)" @error="onPinError($event, pinOf(id)!)" :alt="pinOf(id)!.title" loading="lazy" referrerpolicy="no-referrer" class="size-full object-cover">
                <span class="lab-mono absolute bottom-0 left-0 bg-black/70 px-1 text-[10.5px] text-white">{{ id }}</span>
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="lab-wrap mt-20">
      <p class="lab-kicker">지양</p>
      <ul class="mt-5 flex flex-wrap gap-2">
        <li v-for="v in dna.avoid" :key="v" class="lab-badge !whitespace-normal !text-[13px]">{{ v }}</li>
      </ul>
    </section>

    <section class="lab-wrap mt-24">
      <div class="lab-label"><span>Slop Rules</span></div>
      <div class="grid gap-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <h2 class="lab-h2">"AI가 만들었다"는 신호와<br>대신 쓸 패턴</h2>
        <p class="lab-small lab-mute self-end">{{ slop.meta.basis }}. '자동'은 코드 검사, '비평'은 비평 에이전트 채점, '설계'는 만들기 전 설계서 단계에서 걸러냅니다.</p>
      </div>
      <div class="lab-tabs" role="tablist" aria-label="레이어">
        <button v-for="l in layers" :key="l" type="button" role="tab" :aria-selected="layer === l" @click="layer = l">{{ l }}</button>
      </div>
      <div class="overflow-x-auto">
        <table class="mt-2 w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr class="lab-cap lab-dim">
              <th class="py-4 pr-4 font-medium">ID</th><th class="py-4 pr-4 font-medium">Tell 신호</th><th class="py-4 pr-4 font-medium">Why 싫은 이유</th><th class="py-4 pr-4 font-medium">Escape 대신</th><th class="py-4 pr-4 font-medium">검사</th><th class="py-4 font-medium">강도</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rules" :key="r.id" class="border-t border-[var(--lab-line)] align-top text-[14.5px]">
              <td class="lab-mono lab-dim py-4 pr-4 text-[13px]">{{ r.id }}</td>
              <td class="py-4 pr-4 font-semibold">{{ r.tell }}</td>
              <td class="lab-mute py-4 pr-4">{{ r.why }}</td>
              <td class="py-4 pr-4">{{ r.escape }}</td>
              <td class="py-4 pr-4"><span class="lab-badge">{{ r.check }}</span></td>
              <td class="py-4"><span class="lab-badge" :data-tone="r.severity === '강' ? 'warn' : undefined">{{ r.severity }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
