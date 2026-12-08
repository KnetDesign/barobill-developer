<script setup lang="ts">
/**
 * [Design Lab 제안 · C안] 02-1 운영 안정성 — 스타일 DNA v0.1 적용
 * 와이어프레임: 다크 면 · 왼쪽 큰 시각 패널(html) · 오른쪽 Nuxt UI Accordion(첫 항목 열림, 하나만).
 * 재료: bb-r-field depth 0 · bb-r-glass · bb-r-edge — 근거 핀 p20·p21·p22.
 * 문구는 A안과 동일 — A/B와 같은 원본(app/data/content/main.json · stability)을 읽는다. C 전용 보조 문구는 stability.c.
 */
import content from '~/data/content/main.json'

const c = content.stability
const pillars = c.pillars
const accItems = pillars.map((p, i) => ({ label: p.label, content: p.content, value: String(i) }))
const open = ref('0')
const darkAcc = {
  root: 'border-t border-white/15',
  item: 'border-b border-white/15',
  trigger: 'py-5 text-[18px]/[28px] font-bold text-white/60 data-[state=open]:text-white hover:text-white',
  trailingIcon: 'size-5 text-white/60',
  body: 'pb-5 text-[14px]/[20px] text-white/70 md:text-[16px]/[24px]'
}
</script>

<template>
  <section id="m02-1" class="bb-r-type-mix bb-r-field bb-r-grain bb-section scroll-mt-16 text-white" data-depth="0" style="--fx: 18%; --fy: 30%; --glow: .45" aria-labelledby="m02-1-title">
    <div class="bb-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div class="order-2 lg:order-1 lg:col-span-7">
        <div class="bb-r-glass bb-r-edge relative rounded-[28px] p-5 sm:p-8 lg:aspect-[696/640] lg:p-10" :aria-label="c.diagramLabel">
          <div class="flex h-full flex-col justify-between gap-6">
            <div class="flex items-center justify-between">
              <span class="text-caption font-semibold tracking-[.08em] text-white/55">{{ c.c.panelLabel }}</span>
              <span class="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-caption text-white/70"><span class="size-1.5 rounded-full bg-[#5fd6ff]" />{{ c.c.volume }}</span>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <button
                v-for="(p, i) in pillars" :key="p.label" type="button"
                class="group flex items-start gap-4 rounded-2xl border p-4 text-left transition-colors sm:p-5"
                :class="open === String(i) ? 'border-white/35 bg-white/14' : 'border-white/10 bg-white/[.04] hover:bg-white/8'"
                :aria-pressed="open === String(i)" @click="open = String(i)"
              >
                <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#9fd8ff]"><UIcon :name="p.icon" class="size-6" /></span>
                <span>
                  <b class="block text-body text-white">{{ p.label }}</b>
                  <span class="mt-1 block text-caption text-white/55">{{ c.c.pillarNotes[i] }}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="order-1 lg:order-2 lg:col-span-5">
        <SectionHead id="m02-1-title" :eyebrow="c.eyebrow" :title="c.title" :lead="c.lead" dark />
        <UAccordion v-model="open" class="mt-8" :items="accItems" :ui="darkAcc" />
      </div>
    </div>
  </section>
</template>
