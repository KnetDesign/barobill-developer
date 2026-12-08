<script setup lang="ts">
/**
 * 시안 v2 '제작 · 이미지 박스' 장면 원형 8종 — Sky 레시피(하늘색 면 + 흰 카드 + 파란 그라디언트 강조).
 * 가독성 기준(lab.css): 글자는 흰 카드 위에만, 의미 있는 글자 12px 이상, 상태는 색 + 아이콘 + 글자 3중 표시.
 * 카드 제목·설명이 장면의 의미를 이미 말하므로 그래픽은 aria-hidden (중복 낭독 방지).
 * 스크롤 진입 시: 창 → 연결선 → 결과 순으로 떠오름(data-pop 지연).
 */
import type { SlotScene } from '~/data/lab/slots'
defineProps<{ scene: SlotScene; wide?: boolean }>()
const ys = [24, 70, 116]
</script>

<template>
  <div v-reveal :class="wide ? 'aspect-[355/222] md:aspect-[562/246]' : 'aspect-[355/222]'" class="g-panel relative grid overflow-hidden px-5" aria-hidden="true">
    <!-- 1 window: 우리 시스템 화면 + 실행 버튼 + 결과 토스트 -->
    <div v-if="scene.t === 'window'" class="relative m-auto w-full max-w-[272px]">
      <LabGWindow :tab="scene.tab" data-pop style="--pd: 100ms">
        <div class="space-y-1.5 p-3">
          <p v-if="scene.cols" class="grid grid-cols-[1fr_1.4fr_1fr] gap-2 px-2 text-[11px] font-semibold l-ink-3"><span v-for="c in scene.cols" :key="c">{{ c }}</span></p>
          <div v-for="n in 3" :key="n" class="flex items-center gap-2 rounded-[6px] px-2 py-1.5" :class="n === 2 ? 'bg-[#e3edff]' : ''">
            <template v-if="scene.cols"><span class="g-bar w-[22%]" :class="n === 2 ? 'g-k' : 'g-c'" /><span class="g-bar w-[34%]" :class="n === 2 ? 'g-k' : 'g-v'" /><span class="g-bar flex-1" :class="n === 2 ? 'g-k' : 'g-c'" /></template>
            <template v-else>
              <span class="g-bar g-c w-7 shrink-0" /><span class="g-bar flex-1" :class="n === 2 ? 'g-k' : 'g-v'" />
              <span v-if="n === 2" class="g-hi shrink-0 rounded-[5px] px-2 py-1 text-[12px] font-bold text-white">{{ scene.action }}</span>
              <span v-else class="g-bar g-c w-10 shrink-0" />
            </template>
          </div>
          <p v-if="scene.cols" class="flex justify-end pt-1"><span class="g-hi rounded-[5px] px-2.5 py-1 text-[12px] font-bold text-white">{{ scene.action }}</span></p>
        </div>
      </LabGWindow>
      <span class="g-node absolute -bottom-4 -right-2 !gap-1.5 !px-2.5 !py-1.5 text-[12px] font-bold l-ink" data-pop style="--pd: 550ms"><UIcon name="i-tabler-circle-check-filled" class="size-4 text-[#16a34a]" />{{ scene.toast }}</span>
    </div>

    <!-- 2 phone: 발송 계기 → 휴대폰 메시지 -->
    <div v-else-if="scene.t === 'phone'" class="relative m-auto flex w-full max-w-[292px] items-center">
      <span class="g-node z-10 !flex-col !items-start !gap-1.5 !px-3 !py-2.5" data-pop style="--pd: 100ms">
        <span class="g-icon !size-7 !rounded-[7px]"><UIcon :name="scene.schedule ? 'i-tabler-calendar-time' : scene.image ? 'i-tabler-users' : 'i-tabler-bolt'" class="size-4" /></span>
        <span class="text-[12px] font-bold leading-tight l-ink">{{ scene.trigger }}</span>
      </span>
      <span class="relative mx-2 h-px min-w-6 flex-1 bg-white" data-pop style="--pd: 300ms"><span class="absolute -right-0.5 top-1/2 size-2 -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-white" /></span>
      <div class="g-win w-[132px] shrink-0 !rounded-[22px] p-2.5 pb-3" data-pop style="--pd: 450ms">
        <span class="mx-auto mb-2 block h-1 w-8 rounded-full bg-[var(--g-bar-c)]" />
        <p class="flex items-center gap-1.5">
          <span v-if="scene.kind === '문자'" class="grid size-5 place-items-center rounded-full bg-[#e3edff] text-[#2f6df0]"><UIcon name="i-tabler-message" class="size-3" /></span>
          <span v-else class="grid size-5 place-items-center rounded-full bg-[#fee500] text-[#191600]"><UIcon name="i-tabler-message-circle-filled" class="size-3" /></span>
          <span class="text-[11px] font-bold l-ink">{{ scene.kind }}</span>
        </p>
        <div class="mt-2 rounded-[10px] bg-[#f3f6fc] p-2" :class="scene.kind !== '문자' && 'border-t-[3px] border-[#fee500]'">
          <span v-if="scene.image" class="mb-2 block h-9 rounded-[6px] bg-[linear-gradient(135deg,#a9c8ff,#c9b8ff)]" />
          <p v-if="scene.vars" class="flex flex-wrap gap-1"><span v-for="v in scene.vars" :key="v" class="rounded-[4px] bg-white px-1 text-[11px] font-bold text-[#2f6df0]">{{ v }}</span></p>
          <p class="mt-1.5 space-y-1.5"><span class="g-bar g-v w-full" /><span class="g-bar g-c w-4/5" /><span v-if="!scene.image && !scene.vars" class="g-bar g-c w-3/5" /></p>
          <span v-if="scene.image || scene.kind === '알림톡'" class="mt-2 block rounded-[5px] bg-white py-1 text-center text-[11px] font-bold l-ink-2">{{ scene.image ? '이벤트 보기' : '자세히 보기' }}</span>
        </div>
        <p v-if="scene.schedule" class="mt-2 flex items-center justify-center gap-1 text-[11px] font-bold text-[#2f6df0]"><UIcon name="i-tabler-clock" class="size-3.5" />예약됨</p>
      </div>
    </div>

    <!-- 3 fanout: 하나 → 여러 곳, 대상마다 결과 -->
    <div v-else-if="scene.t === 'fanout'" class="relative m-auto w-full max-w-[300px]">
      <div class="grid grid-cols-[1fr_40px_1.25fr] items-center">
        <span class="g-node z-10 !flex-col !items-start !gap-2 !p-3" data-pop style="--pd: 100ms">
          <span class="g-icon !size-8"><UIcon :name="scene.icon" class="size-4" /></span>
          <span class="text-[12px] font-bold l-ink">{{ scene.source }}</span>
        </span>
        <svg class="h-[140px] w-full overflow-visible" viewBox="0 0 40 140" preserveAspectRatio="none" data-pop style="--pd: 300ms">
          <path v-for="y in ys" :key="y" :d="`M0 70 C 22 70, 18 ${y}, 40 ${y}`" fill="none" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke" />
        </svg>
        <ul class="grid h-[140px] grid-rows-3 gap-2">
          <li v-for="(tg, k) in scene.targets" :key="k" class="g-node !gap-1.5 !px-2.5 !py-0" data-pop :style="{ '--pd': `${450 + k * 110}ms` }">
            <span class="min-w-0 flex-1 truncate text-[12px] font-bold l-ink">{{ tg }}</span><UIcon name="i-tabler-circle-check-filled" class="size-4 shrink-0 text-[#16a34a]" />
          </li>
        </ul>
      </div>
      <p class="mt-2 text-center" data-pop style="--pd: 800ms"><span class="rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-bold text-[#2f6df0]">{{ scene.foot }}</span></p>
    </div>

    <!-- 4 match: 두 자료 줄 대조, 어긋난 줄만 강조 -->
    <div v-else-if="scene.t === 'match'" class="relative m-auto w-full max-w-[300px]">
      <div v-if="scene.single" class="flex items-center gap-2">
        <div v-for="(side, k) in [scene.left, scene.right]" :key="side" class="g-win flex-1 p-3" data-pop :style="{ '--pd': `${100 + k * 200}ms` }">
          <p class="text-[12px] font-semibold l-ink-3">{{ side }}</p>
          <p class="mt-2 flex items-center gap-1.5"><span class="g-icon !size-6 !rounded-full !bg-[#e3edff] !text-[#2f6df0]"><UIcon name="i-tabler-user" class="size-3.5" /></span><span class="g-bar g-k flex-1" /></p>
        </div>
        <span class="absolute left-1/2 top-[38%] grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#16a34a] text-white ring-4 ring-white/70" data-pop style="--pd: 550ms"><UIcon name="i-tabler-equal" class="size-4" /></span>
      </div>
      <div v-else class="flex gap-2">
        <div v-for="(side, k) in [scene.left, scene.right]" :key="side" class="g-win flex-1 p-2.5" data-pop :style="{ '--pd': `${100 + k * 180}ms` }">
          <p class="mb-2 text-[12px] font-bold l-ink">{{ side }}</p>
          <p v-for="r in 4" :key="r" class="flex h-[22px] items-center gap-1.5 rounded-[4px] px-1.5" :class="r === 3 ? 'bg-[#fff4e0]' : ''">
            <span class="g-bar flex-1" :class="r === 3 ? 'bg-[#f0b95a]' : k ? 'g-v' : 'g-c'" /><span class="g-bar w-6" :class="r === 3 ? 'bg-[#f0b95a]' : 'g-c'" />
          </p>
        </div>
        <ul class="absolute left-1/2 top-[34px] -translate-x-1/2 space-y-0" data-pop style="--pd: 500ms">
          <li v-for="r in 4" :key="r" class="grid h-[22px] place-items-center"><span class="grid size-[18px] place-items-center rounded-full text-white ring-2 ring-white" :class="r === 3 ? 'bg-[#d97706]' : 'bg-[#16a34a]'"><UIcon :name="r === 3 ? 'i-tabler-exclamation-mark' : 'i-tabler-check'" class="size-3" /></span></li>
        </ul>
      </div>
      <p class="mt-3 text-center" data-pop style="--pd: 750ms"><span class="rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-bold text-[#2f6df0]">{{ scene.result }}</span></p>
    </div>

    <!-- 5 status: 목록 일괄 조회, 상태 다른 줄만 강조 -->
    <div v-else-if="scene.t === 'status'" class="relative m-auto w-full max-w-[272px]">
      <div class="g-win p-3" data-pop style="--pd: 100ms">
        <p class="mb-2 flex items-center justify-between"><span class="text-[12px] font-bold l-ink">{{ scene.title }}</span><UIcon name="i-tabler-list-check" class="size-4 text-[#2f6df0]" /></p>
        <p v-for="r in 4" :key="r" class="flex h-[25px] items-center gap-2 rounded-[5px] px-1.5" :class="r === 3 ? 'bg-[#fff4e0]' : ''" data-pop :style="{ '--pd': `${300 + r * 90}ms` }">
          <span class="g-bar g-c w-6" /><span class="g-bar flex-1" :class="r === 3 ? 'bg-[#f0b95a]' : 'g-v'" />
          <span v-if="r === 3" class="inline-flex items-center gap-0.5 rounded-full bg-[#fde7c2] px-1.5 text-[11px] font-bold text-[#92400e]"><UIcon name="i-tabler-alert-triangle" class="size-3" />{{ scene.flag }}</span>
          <span v-else class="inline-flex items-center gap-0.5 rounded-full bg-[#e7f7ee] px-1.5 text-[11px] font-bold text-[#15803d]"><UIcon name="i-tabler-check" class="size-3" />{{ scene.ok }}</span>
        </p>
      </div>
      <span class="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-[#2f6df0] shadow-[0_6px_16px_-8px_rgba(30,80,200,.5)]" data-pop style="--pd: 800ms">{{ scene.foot }}</span>
    </div>

    <!-- 6 gate: 입력 → 조회 → 통과/보류 (실제 폼처럼) -->
    <div v-else-if="scene.t === 'gate'" class="relative m-auto w-full max-w-[250px]">
      <div class="g-win p-3.5" data-pop style="--pd: 100ms">
        <p class="text-[12px] font-semibold l-ink-3">{{ scene.input }}</p>
        <p class="mt-1.5 flex h-8 items-center gap-2 rounded-[6px] border border-[#d5dff3] bg-white px-2.5"><span class="g-bar g-v w-[46%]" /><span class="g-bar g-c w-[20%]" /></p>
        <p class="mt-2.5 flex items-center gap-1.5 text-[12px] font-bold l-ink" data-pop style="--pd: 400ms">
          <span class="grid size-[18px] place-items-center rounded-full bg-[#e3edff] text-[#2f6df0]"><UIcon name="i-tabler-search" class="size-3" /></span>{{ scene.check }}
          <UIcon :name="scene.block ? 'i-tabler-alert-triangle-filled' : 'i-tabler-circle-check-filled'" class="ml-auto size-4" :class="scene.block ? 'text-[#d97706]' : 'text-[#16a34a]'" />
        </p>
        <p class="mt-3" data-pop style="--pd: 650ms">
          <span v-if="scene.block" class="flex h-8 items-center justify-center gap-1 rounded-[6px] border border-[#f0b95a] bg-[#fff4e0] text-[12px] font-bold text-[#92400e]"><UIcon name="i-tabler-player-pause-filled" class="size-3.5" />{{ scene.result }}</span>
          <span v-else class="g-hi flex h-8 items-center justify-center gap-1 rounded-[6px] text-[12px] font-bold text-white"><UIcon name="i-tabler-check" class="size-3.5" />{{ scene.result }}</span>
        </p>
      </div>
    </div>

    <!-- 7 hub: 여러 출처 → 한 화면 -->
    <div v-else-if="scene.t === 'hub'" class="relative m-auto w-full max-w-[300px]">
      <div class="grid grid-cols-[0.9fr_36px_1.3fr] items-center">
        <ul class="grid gap-2">
          <li v-for="(s, k) in scene.sources" :key="s" class="g-node !gap-1.5 !px-2.5 !py-2" data-pop :style="{ '--pd': `${100 + k * 100}ms` }">
            <UIcon :name="scene.icon" class="size-4 shrink-0 text-[#2f6df0]" /><span class="text-[12px] font-bold l-ink">{{ s }}</span>
          </li>
        </ul>
        <svg class="h-full min-h-[110px] w-full overflow-visible" :viewBox="`0 0 36 ${scene.sources.length * 44}`" preserveAspectRatio="none" data-pop style="--pd: 350ms">
          <path v-for="(s, k) in scene.sources" :key="s" :d="`M0 ${22 + k * 44} C 20 ${22 + k * 44}, 16 ${scene.sources.length * 22}, 36 ${scene.sources.length * 22}`" fill="none" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke" />
        </svg>
        <div class="g-win p-3" data-pop style="--pd: 550ms">
          <p class="flex items-center gap-1.5 text-[12px] font-bold l-ink"><UIcon name="i-tabler-layout-dashboard" class="size-4 text-[#2f6df0]" />{{ scene.target }}</p>
          <p v-for="(s, k) in [...scene.sources, ...scene.sources].slice(0, 4)" :key="k" class="mt-2 flex items-center gap-1.5">
            <span class="shrink-0 rounded-[3px] bg-[#e3edff] px-1 text-[11px] font-bold text-[#2f6df0]">{{ s }}</span><span class="g-bar flex-1" :class="k === 0 ? 'g-k' : 'g-v'" />
          </p>
        </div>
      </div>
    </div>

    <!-- 8 doc: 전자 문서 + 첨부 + 상태 -->
    <div v-else class="relative m-auto w-full max-w-[236px]">
      <div class="g-win p-4" data-pop style="--pd: 100ms">
        <p class="flex items-center gap-1.5 border-b border-[var(--g-bar-c)] pb-2 text-[13px] font-bold l-ink"><UIcon name="i-tabler-file-text" class="size-4 text-[#2f6df0]" />{{ scene.title }}</p>
        <div v-if="scene.steps" class="mt-3 space-y-2">
          <p v-for="(st, k) in scene.steps" :key="st" class="flex items-center gap-2 text-[12px] font-semibold l-ink-2" data-pop :style="{ '--pd': `${350 + k * 150}ms` }"><span class="grid size-4 place-items-center rounded-full bg-[#16a34a] text-white"><UIcon name="i-tabler-check" class="size-2.5" /></span>{{ st }}<span class="g-bar g-c ml-auto w-12" /></p>
        </div>
        <div v-else-if="scene.look === 'table'" class="mt-2.5 overflow-hidden rounded-[6px] border border-[var(--g-bar-c)]">
          <p class="grid grid-cols-[1.4fr_.7fr_1fr] bg-[#f3f6fc] px-2 py-1 text-[11px] font-semibold l-ink-3"><span>품목</span><span>수량</span><span class="text-right">금액</span></p>
          <p v-for="r in 3" :key="r" class="grid grid-cols-[1.4fr_.7fr_1fr] items-center gap-2 border-t border-[var(--g-bar-c)] px-2 py-1.5"><span class="g-bar g-v" /><span class="g-bar g-c w-2/3" /><span class="g-bar g-c ml-auto w-3/4" /></p>
        </div>
        <p v-else class="mt-3 space-y-2"><span class="g-bar g-v w-full" /><span class="g-bar g-c w-4/5" /><span class="g-bar g-c w-3/5" /></p>
      </div>
      <span v-if="scene.look === 'mail'" class="g-node absolute -right-4 top-2 !gap-1 !px-2 !py-1 text-[12px] font-bold l-ink" data-pop style="--pd: 500ms"><UIcon name="i-tabler-mail-opened" class="size-3.5 text-[#2f6df0]" />거래처</span>
      <span v-if="scene.attach" class="g-node absolute -left-4 -top-3 !gap-1 !px-2 !py-1 text-[12px] font-bold l-ink" data-pop style="--pd: 400ms"><UIcon name="i-tabler-paperclip" class="size-3.5 text-[#2f6df0]" />{{ scene.attach }}</span>
      <span class="g-node absolute -bottom-4 -right-3 !gap-1.5 !px-2.5 !py-1.5 text-[12px] font-bold l-ink" data-pop style="--pd: 650ms"><UIcon :name="scene.look === 'mail' ? 'i-tabler-eye-check' : 'i-tabler-rosette-discount-check-filled'" class="size-4 text-[#2f6df0]" />{{ scene.stamp }}</span>
    </div>
  </div>
</template>
