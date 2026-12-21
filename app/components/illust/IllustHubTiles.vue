<script setup lang="ts">
/**
 * 2-1 회계·경비 데이터 수집 Hero — 설계서 v64 REF-128(기획팀 AI 시안) · REF-126·127(흐린 타일 격자 위 허브).
 * 흐린 타일 격자 가운데 바로빌 타일, 위 홈택스 · 왼쪽 계좌 묶음(파랑 2×2) · 오른쪽 카드 묶음(주황 2×2), 묶음 마지막 칸 '+' · 점선 양방향 화살표.
 * 홈택스·은행·카드사 로고는 허가 전이라 글자 타일과 빈 원으로 둔다.
 */
</script>

<template>
  <IllustStage label="바로빌을 가운데 두고 홈택스·계좌·카드 데이터가 한곳으로 이어지는 연결 도식" :ratio="4 / 3" :units="30">
    <!-- 흐린 타일 격자 -->
    <div class="absolute inset-[-4%] grid grid-cols-8 gap-[0.7em] opacity-60 [mask-image:radial-gradient(closest-side,#000_55%,transparent)]">
      <i v-for="n in 56" :key="n" class="aspect-square rounded-[0.8em] bg-default/70 ring-1 ring-default" />
    </div>
    <!-- 점선 양방향 화살표 -->
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" vector-effect="non-scaling-stroke">
        <path d="M 50 27 V 38" vector-effect="non-scaling-stroke" /><path d="M 31 52 H 38" vector-effect="non-scaling-stroke" /><path d="M 62 52 H 69" vector-effect="non-scaling-stroke" />
      </g>
    </svg>
    <span v-for="a in ['top-[27%] left-1/2 -rotate-90', 'top-[38%] left-1/2 rotate-90', 'top-[52%] left-[31%] rotate-180', 'top-[52%] left-[38%]', 'top-[52%] left-[62%] rotate-180', 'top-[52%] left-[69%]']" :key="a" class="absolute -translate-x-1/2 -translate-y-1/2 text-primary" :class="a"><UIcon name="i-tabler-chevron-right" class="size-[0.9em]" /></span>
    <!-- 홈택스 -->
    <div class="illust-float absolute top-[10%] left-1/2 grid h-[15%] w-[22%] -translate-x-1/2 place-items-center rounded-[1em] bg-default ring-1 ring-default ring-dashed">
      <span class="text-[1.1em] font-extrabold tracking-[-0.02em] text-sky-600">홈택스</span>
    </div>
    <!-- 바로빌 허브 -->
    <div class="illust-float absolute top-[38%] left-1/2 grid aspect-square w-[24%] -translate-x-1/2 place-items-center rounded-[1.4em] bg-default outline-2 outline-offset-[0.35em] outline-primary/30 outline-dashed">
      <span class="grid size-[46%] place-items-center rounded-[0.8em] bg-primary text-white"><UIcon name="i-tabler-code" class="size-[55%]" /></span>
    </div>
    <!-- 계좌 · 카드 묶음 -->
    <div v-for="g in [{ at: 'left-[6%]', label: '계좌', tone: 'bg-blue-50 ring-blue-200', plus: 'text-blue-400' }, { at: 'right-[6%]', label: '카드', tone: 'bg-orange-50 ring-orange-200', plus: 'text-orange-400' }]" :key="g.label" class="absolute top-[38%] w-[25%]" :class="g.at">
      <div class="grid grid-cols-2 gap-[0.5em]">
        <span v-for="n in 4" :key="n" class="illust-float grid aspect-square place-items-center rounded-[0.9em] ring-1" :class="g.tone">
          <UIcon v-if="n === 4" name="i-tabler-plus" class="size-[1.2em]" :class="g.plus" />
          <i v-else class="size-[42%] rounded-full bg-default ring-1 ring-default" />
        </span>
      </div>
      <p class="mt-[0.9em] text-center text-[0.875em] font-bold text-toned">{{ g.label }}</p>
    </div>
  </IllustStage>
</template>
