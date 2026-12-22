<script setup lang="ts">
/** 1-1 Hero 시안 D · 중심 오브젝트형 — 레퍼런스 1(Connect your database): 가운데 블루 세금계산서 타일 하나가 주인공, 주변 시스템은 작고 흐리게. 글자는 아래 상태 한 줄뿐. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const sats = [
  { icon: 'i-tabler-shopping-cart', pos: 'top-[18%] left-[17%]', o: '' },
  { icon: 'i-tabler-building-warehouse', pos: 'top-[62%] left-[12%]', o: 'scale-90' },
  { icon: 'i-tabler-building-bank', pos: 'top-[16%] right-[16%]', o: '' },
  { icon: 'i-tabler-mail', pos: 'top-[60%] right-[11%]', o: 'scale-90' }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="바로빌 API로 발행한 전자세금계산서가 주문·ERP 시스템과 국세청 사이를 잇는 모습">
    <!-- 가는 안내선(가장자리로 흐려짐) -->
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="r5-fade-x absolute inset-0 size-full" fill="none" aria-hidden="true">
      <g stroke="#cfd6e2" stroke-width="1" vector-effect="non-scaling-stroke">
        <path d="M 0 40 H 100" vector-effect="non-scaling-stroke" /><path d="M 0 44 H 100" vector-effect="non-scaling-stroke" />
        <path d="M 0 60 H 100" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" />
        <path d="M 22 26 C 30 26, 30 40, 38 40" stroke="#9db5ff" vector-effect="non-scaling-stroke" />
        <path d="M 78 24 C 70 24, 70 44, 62 44" stroke="#9db5ff" vector-effect="non-scaling-stroke" />
      </g>
      <circle cx="30" cy="40" r="0.55" fill="#2962ff" /><circle cx="70" cy="44" r="0.55" fill="#2962ff" />
    </svg>

    <!-- 주변: 작은 시스템 아이콘 + 종이(흐리게) -->
    <span v-for="s in sats" :key="s.icon" class="r5-chip absolute grid size-[2.6em] place-items-center rounded-full" :class="[s.pos, s.o]">
      <UIcon :name="s.icon" class="size-[1.2em] text-[#6b7487]" />
    </span>
    <div class="r5-card absolute top-[34%] left-[2%] w-[9%] rounded-[0.5em] p-[0.55em] blur-[0.5px]">
      <i class="r5-sk block h-[0.3em] w-[70%]" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-full" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-[85%]" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-[60%]" />
    </div>
    <div class="r5-card absolute top-[38%] right-[2%] w-[9%] rounded-[0.5em] p-[0.55em] blur-[0.5px]">
      <i class="r5-sk block h-[0.3em] w-[60%]" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-full" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-[80%]" /><i class="r5-sk mt-[0.35em] block h-[0.3em] w-[50%]" />
    </div>

    <!-- 주인공: 받침 판 + 블루 세금계산서 타일 -->
    <div class="r5-plate absolute top-[10%] left-1/2 aspect-[0.9] w-[34%] -translate-x-1/2 rounded-[1.8em]" />
    <div class="r5-blue absolute top-[19%] left-1/2 flex aspect-[0.8] w-[22%] -translate-x-1/2 flex-col rounded-[1.3em] p-[1.1em] text-white">
      <span class="grid size-[2.4em] place-items-center rounded-[0.7em] bg-white/20 ring-1 ring-white/40"><UIcon name="i-tabler-file-invoice" class="size-[1.4em]" /></span>
      <i class="mt-auto block h-[0.4em] w-[80%] rounded-full bg-white/55" />
      <i class="mt-[0.45em] block h-[0.4em] w-[55%] rounded-full bg-white/35" />
      <i class="mt-[0.45em] block h-[0.4em] w-[68%] rounded-full bg-white/35" />
    </div>
    <span class="r5-chip absolute top-[60%] left-[59%] grid size-[2.4em] place-items-center rounded-full text-primary"><UIcon name="i-tabler-circle-check-filled" class="size-[1.6em]" /></span>

    <!-- 상태 한 줄 -->
    <div class="r5-chip absolute bottom-[8%] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full py-[0.55em] pr-[1.1em] pl-[0.6em]">
      <span class="grid size-[1.6em] place-items-center rounded-full bg-[#e7f8ef] text-[#0f9f5a]"><UIcon name="i-tabler-check" class="size-[1em]" /></span>
      <span class="text-[0.8125em] font-semibold whitespace-nowrap text-[#2a3140]">국세청 전송 완료</span>
    </div>
  </IllustStage>
</template>

<style src="./r5.css"></style>
