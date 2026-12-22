<script setup lang="ts">
/** 1-1 02 카드 r12 공통 업무 화면 — 설계서 '레퍼런스 1'(REF-133~137) 형식: 왼쪽 메뉴 + 제목 + 표가 있는 실제 업무 시스템 창.
    다섯 장이 같은 창·같은 위치·같은 크기로 이어지게 한 껍데기. 오른쪽·아래는 잘리지 않고 옅게 사라진다(바탕 투명). */
withDefaults(defineProps<{ system?: string, menu?: string[], active?: number, title: string, sub?: string, side?: boolean }>(), { system: '', menu: () => [], active: 1, sub: '', side: true })
</script>

<template>
  <div class="r12-app absolute top-[7%] -right-[4%] -bottom-[6%] left-[5%] rounded-[1.15em] p-[0.32em]">
    <div class="r11-in flex h-full overflow-hidden rounded-[0.9em]">
      <aside v-if="side" class="w-[24%] shrink-0 border-r border-[#f0f2f5] bg-[#fafbfc] px-[0.6em] pt-[0.8em]">
        <div class="flex items-center gap-[0.35em]">
          <span class="size-[0.95em] rounded-[0.3em] bg-[#3a4152]" />
          <span class="truncate text-[0.5em] font-bold text-[#1b2130]">{{ system }}</span>
        </div>
        <div class="mt-[0.8em] space-y-[0.2em]">
          <div v-for="(m, i) in menu" :key="m" class="flex items-center gap-[0.35em] rounded-[0.4em] px-[0.35em] py-[0.28em]" :class="i === active ? 'bg-white shadow-[0_0_0_1px_rgb(15_23_42/.06),0_1px_2px_rgb(15_23_42/.06)]' : ''">
            <i class="size-[0.45em] rounded-[0.12em]" :class="i === active ? 'bg-[#2962ff]' : 'bg-[#dfe3ea]'" />
            <span class="text-[0.4375em]" :class="i === active ? 'font-semibold text-[#1b2130]' : 'text-[#a3abb9]'">{{ m }}</span>
          </div>
        </div>
      </aside>
      <div class="min-w-0 flex-1 px-[0.95em] pt-[0.8em]">
        <p class="text-[0.75em] font-bold tracking-[-0.01em] text-[#1b2130]">{{ title }}</p>
        <p v-if="sub" class="mt-[0.1em] text-[0.4375em] text-[#a3abb9]">{{ sub }}</p>
        <slot />
      </div>
    </div>
  </div>
</template>

<style>
.r12-app {
  background: linear-gradient(180deg, #f7f8fa, #eef0f4);
  box-shadow: 0 0 0 1px rgb(15 23 42 / .06), inset 0 1px 0 #fff, 0 26px 50px -28px rgb(15 23 42 / .2);
  -webkit-mask-image: linear-gradient(180deg, #000 58%, transparent 96%), linear-gradient(90deg, #000 82%, transparent 99%);
  mask-image: linear-gradient(180deg, #000 58%, transparent 96%), linear-gradient(90deg, #000 82%, transparent 99%);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
</style>
