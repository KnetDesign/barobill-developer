<script setup lang="ts">
/** 02 아랫줄 공통 · API 재판매 — REF-142: API 큐브에서 올라가는 막대와 화살표, 동전 · '+수익화' 표시. 금액 숫자 없음(리셀 단가 비공개). */
const bars = [34, 48, 62, 78]
</script>

<template>
  <IllustR2Stage label="API를 재판매해 수익이 늘어나는 모습">
    <!-- API 큐브 -->
    <div class="absolute bottom-[14%] left-[10%] w-[16%] [perspective:40em]">
      <div class="r2-blue r2-shadow aspect-square [transform:rotateX(18deg)_rotateY(-24deg)] rounded-[0.8em] text-white ring-[0.12em] ring-white/40">
        <div class="grid size-full place-items-center"><span class="flex items-center gap-[0.15em] font-extrabold"><UIcon name="i-tabler-code" class="size-[1.6em]" /><span class="text-[0.9em]">API</span></span></div>
      </div>
    </div>
    <!-- 막대 -->
    <div class="absolute bottom-[16%] left-[31%] flex h-[60%] w-[34%] items-end gap-[7%]">
      <span v-for="(h, i) in bars" :key="i" class="r2-shadow-sm block flex-1 rounded-t-[0.45em]" :class="i === bars.length - 1 ? 'r2-blue' : 'bg-gradient-to-b from-[#7aa2ff] to-[#4a7cff]'" :style="{ height: `${h}%`, opacity: 0.55 + i * 0.15 }" />
    </div>
    <svg viewBox="0 0 160 100" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M 44 68 C 66 62 86 48 108 24" stroke="#2962ff" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 101.5 24.5 L 112 19.5 L 109.5 31 Z" fill="#2962ff" stroke="#2962ff" stroke-width="1" stroke-linejoin="round" />
    </svg>
    <span class="r2-shadow-sm absolute top-[14%] right-[9%] rounded-full bg-white px-[0.9em] py-[0.4em] text-[0.75em] font-bold text-primary">+ 수익화</span>
    <!-- 동전 -->
    <div class="absolute right-[11%] bottom-[13%] flex items-end gap-[0.6em]">
      <span v-for="(n, i) in [4, 2]" :key="i" class="flex flex-col-reverse">
        <i v-for="k in n" :key="k" class="relative -mb-[0.5em] block h-[1.05em] w-[2.8em] rounded-[50%] border-b-[0.3em] border-[#d98a12] bg-gradient-to-b from-[#ffd27a] to-[#f4ae3a] shadow-[0_0.1em_0.2em_rgb(180_110_10/.25)]" />
      </span>
    </div>
  </IllustR2Stage>
</template>
