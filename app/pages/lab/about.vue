<script setup lang="ts">
import { LAB, labLoop, labSections } from '~/utils/lab'
import dna from '~/data/lab/style-dna.json'
import ledger from '~/data/lab/ledger.json'
import refs from '~/data/lab/references.json'

definePageMeta({ layout: 'lab' })
useHead({ title: '개요 · BAROBILL Design Lab' })
const { count } = useLabNotes()
const sections = useRuntimeConfig().public.labArtifact ? labSections.filter(s => s.to !== '/studio') : labSections
const stats = [
  { n: refs.pins.length, l: '측정한 레퍼런스' },
  { n: dna.axes.length, l: '스타일 DNA 축' },
  { n: ledger.entries.length, l: '장부 기록' },
  { n: ledger.pending.length, l: '결정 대기' }
]
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Design Lab</span></div>
      <div class="grid items-center gap-10 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)] md:py-20">
        <div>
          <h1 class="lab-h1">취향을 기록하고,<br>기록으로 디자인합니다</h1>
          <p class="lab-lead mt-6">레퍼런스에서 읽은 것을 수치 규칙과 재료로 남기고, 모든 화면을 그 기준으로 만들고 검증하는 작업 공간입니다. 반려한 이유는 결과물이 아니라 원본으로 돌아갑니다.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/lab/probe" class="lab-btn">비교 실험에서 고르기<UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
            <NuxtLink to="/lab/references" class="lab-btn" data-variant="ghost">레퍼런스 주석 달기</NuxtLink>
          </div>
        </div>
        <div class="h-[260px] md:h-[360px]"><LabIso scene="loop" /></div>
      </div>
    </section>

    <section class="lab-wrap">
      <div class="grid grid-cols-2 border-y border-[var(--lab-line)] md:grid-cols-4">
        <div v-for="(s, i) in stats" :key="s.l" class="py-8 text-center" :class="i > 0 && 'md:border-l md:border-[var(--lab-line)]'">
          <p class="lab-mono text-[34px] font-semibold leading-none">{{ s.n }}</p>
          <p class="lab-cap lab-mute mt-3">{{ s.l }}</p>
        </div>
      </div>
      <p class="lab-cap lab-dim mt-3">프로젝트 {{ LAB.project }} · 단계 {{ LAB.phase }} · 이 브라우저의 주석 {{ count }}건</p>
    </section>

    <section class="lab-wrap mt-24">
      <p class="lab-kicker">작동 방식 — 여섯 단계가 한 바퀴로 이어집니다</p>
      <div class="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(s, i) in labLoop" :key="s.name" class="border-t border-[var(--lab-line)] py-7">
          <UIcon :name="s.icon" class="size-6 text-[var(--lab-mute)]" />
          <p class="mt-5 flex items-baseline gap-2"><span class="lab-mono lab-dim text-[14px]">{{ i + 1 }}.</span><span class="text-[17px] font-bold">{{ s.name }}</span></p>
          <p class="mt-3 text-[17px]">{{ s.q }}</p>
          <p class="lab-cap lab-dim mt-3">{{ s.d }}</p>
        </div>
      </div>
    </section>

    <section class="lab-wrap mt-24">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink v-for="s in sections" :key="s.to" :to="s.to" class="lab-card group">
          <div class="lab-card-art p-6"><LabIso :scene="s.scene" /></div>
          <div class="flex flex-1 flex-col p-6 md:p-7">
            <div class="flex items-center justify-between gap-3">
              <span class="lab-cap font-semibold">{{ s.date }}</span>
              <span class="lab-badge">{{ s.meta }}</span>
            </div>
            <h2 class="mt-6 text-[19px] font-bold tracking-[-.01em]">{{ s.title }} <span class="lab-mute ml-1 text-[15px] font-medium">{{ s.label }}</span></h2>
            <p class="lab-small lab-mute mt-3">{{ s.desc }}</p>
            <div class="mt-auto flex items-center justify-between pt-8">
              <span class="lab-mono lab-dim text-[13px]">{{ s.version }}</span>
              <UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="lab-wrap mt-24">
      <p class="lab-kicker">결정 대기</p>
      <div class="lab-rows mt-6">
        <NuxtLink v-for="d in ledger.pending" :key="d.id" :to="d.where" class="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 py-4 hover:bg-[var(--lab-panel)]">
          <span class="lab-mono lab-dim text-[13px]">{{ d.id }}</span>
          <span class="text-[15.5px]">{{ d.q }}</span>
          <span class="lab-cap lab-mute flex items-center gap-1">{{ d.where }}<UIcon name="i-lucide-arrow-right" class="size-3.5" /></span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
