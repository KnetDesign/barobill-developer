<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 형태: REF-138. 보이는 글자는 '매출 목록'뿐, 나머지는 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
const w = [[52, 22], [44, 26], [58, 20], [40, 24], [50, 22]]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="매출 목록의 한 건이 세금계산서 서식으로 발행된 모습">
      <!-- 뒤: 매출 목록 -->
      <div class="r20-chip absolute top-[7%] left-[5%] w-[58%] rounded-[0.12em] bg-[#f2f5fa] px-[1em] pt-[1.4em] pb-[0.8em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-list-details" class="size-[1.2em] text-[#5a6580]" /><span class="text-[0.9375em] font-semibold text-[#1b2440]">매출 목록</span><i class="s20 ml-auto h-[0.9em] w-[2.4em] bg-white" /></div>
        <div class="mt-[0.6em] space-y-[0.62em]">
          <div v-for="(r, i) in w" :key="i" class="flex items-center gap-[0.6em]">
            <i class="size-[0.85em] rounded-[0.12em] bg-white ring-1 ring-[#e3e8f0]" />
            <i class="h-[0.45em]" :class="i === 2 ? 's20b' : 's20'" :style="{ width: r[0] + '%' }" />
            <i class="s20 ml-auto h-[0.45em] bg-[#e9edf3]" :style="{ width: r[1] + '%' }" />
          </div>
        </div>
      </div>
      <!-- 앞: 세금계산서 서식 -->
      <div class="r20-chip absolute right-[6%] bottom-[9%] !bg-[#d6deea] w-[44%] rounded-[0.12em] bg-[#f2f5fa] px-[0.95em] py-[0.85em]">
        <i class="s20b h-[0.55em] w-[48%] bg-primary" />
        <div class="mt-[0.6em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.12em] bg-white p-[0.55em]"><i class="s20 h-[0.4em] w-[60%] bg-[#c9d2e0]" /><i class="s20 mt-[0.35em] h-[0.4em] w-[85%]" /></div>
          <div class="rounded-[0.12em] bg-[#d6deea] p-[0.55em]"><i class="s20b h-[0.4em] w-[60%] " /><i class="s20b mt-[0.35em] h-[0.4em] w-[85%]" /></div>
        </div>
        <div class="mt-[0.6em] grid grid-cols-3 gap-[0.4em] border-t border-[#f2f5fa] pt-[0.5em] pr-[1.2em]"><i v-for="k in 3" :key="k" class="s20 h-[0.4em]" /></div>
        <span class="r20-tag absolute -right-[0.8em] -bottom-[0.8em] grid size-[2.4em] place-items-center rounded-[0.12em] text-white ring-[0.22em] ring-white"><UIcon name="i-tabler-check" class="size-[1.3em] [&_path]:stroke-[3]" /></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="./r20.css"></style>
