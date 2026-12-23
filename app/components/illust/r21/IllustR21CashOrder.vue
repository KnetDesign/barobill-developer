<script setup lang="ts">
/** 1-2 현금영수증 02 카드1 · 현금 결제 시 바로 발급 — 형태: REF-121(주문 관리 화면에서 현금 결제 주문 → 현금영수증 발행). 디자인: r18(ref3 값). 보이는 글자: 주문 관리 · 현금 결제 · 현금영수증 발행 */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 287 / 194, units: 22 })
const w = [[50, 22], [42, 26], [56, 20], [38, 24]]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="주문 관리 화면에서 현금 결제 주문을 골라 현금영수증을 바로 발행하는 모습">
      <div class="r3-dots absolute inset-0" />
      <div class="r3-chip absolute top-[8%] left-[5%] w-[60%] rounded-[1em] bg-white px-[1em] pt-[0.9em] pb-[0.8em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-shopping-cart" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold text-[#3a4252]">주문 관리</span><i class="sk ml-auto h-[0.9em] w-[2.2em] bg-[#f1f3f7]" /></div>
        <div class="mt-[0.65em] space-y-[0.6em]">
          <div v-for="(r, i) in w" :key="i" class="flex items-center gap-[0.55em]">
            <i class="size-[0.8em] rounded-[0.25em] bg-[#f1f3f7] ring-1 ring-[#e4e8ef]" />
            <i class="h-[0.42em]" :class="i === 1 ? 'sk-b' : 'sk'" :style="{ width: r[0] + '%' }" />
            <i class="sk ml-auto h-[0.42em] bg-[#eef1f5]" :style="{ width: r[1] + '%' }" />
          </div>
        </div>
      </div>
      <div class="r3-chip absolute right-[5%] bottom-[9%] w-[46%] rounded-[1em] bg-white px-[0.9em] pt-[0.8em] pb-[0.85em]">
        <div class="flex items-center gap-[0.4em]"><i class="sk h-[0.45em] w-[38%] bg-[#d5dbe5]" /><span class="ml-auto rounded-full bg-[#e8efff] px-[0.6em] py-[0.12em] text-[0.6875em] font-semibold text-primary">현금 결제</span></div>
        <i class="sk mt-[0.55em] h-[0.42em] w-[70%]" />
        <span class="r3-tag mt-[0.7em] flex items-center justify-center gap-[0.4em] rounded-[0.7em] py-[0.55em] text-white"><UIcon name="i-tabler-receipt" class="size-[1.1em]" /><span class="text-[0.8125em] font-semibold whitespace-nowrap">현금영수증 발행</span></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="../r18/r18.css"></style>
