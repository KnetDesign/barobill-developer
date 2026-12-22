<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 형태: REF-139. 보이는 글자는 '월말 정산' · '일괄 발행'뿐, 서식은 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 여러 거래처 세금계산서를 묶어 한 번에 일괄 발행하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <span class="r3-chip absolute top-[5%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.5em] rounded-[0.75em] bg-white px-[0.95em] py-[0.55em]">
        <UIcon name="i-tabler-calendar-event" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-medium text-[#3a4252]">월말 정산</span>
      </span>
      <div class="absolute top-[29%] left-1/2 w-[46%] -translate-x-1/2">
        <div class="r3-chip absolute -top-[1em] right-[9%] left-[9%] h-[3em] rounded-[0.9em] bg-white" />
        <div class="r3-chip absolute -top-[0.5em] right-[4.5%] left-[4.5%] h-[3em] rounded-[0.9em] bg-white" />
        <div class="r3-chip relative rounded-[0.9em] bg-white px-[0.95em] py-[0.8em]">
          <i class="sk-b h-[0.5em] w-[46%] bg-primary" />
          <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
            <div class="rounded-[0.6em] bg-[#f1f3f7] p-[0.5em]"><i class="sk h-[0.38em] w-[60%] bg-[#d5dbe5]" /><i class="sk mt-[0.32em] h-[0.38em] w-[85%]" /></div>
            <div class="rounded-[0.6em] bg-[#e8efff] p-[0.5em]"><i class="sk-b h-[0.38em] w-[60%] bg-[#9db8ff]" /><i class="sk-b mt-[0.32em] h-[0.38em] w-[85%]" /></div>
          </div>
          <div class="mt-[0.55em] grid grid-cols-3 gap-[0.4em] border-t border-[#f1f3f7] pt-[0.45em]"><i v-for="k in 3" :key="k" class="sk h-[0.38em]" /></div>
        </div>
      </div>
      <span class="r3-tag absolute bottom-[7%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.6em] rounded-[0.8em] px-[1.3em] py-[0.75em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.35em]" /><span class="text-[1.0625em] font-semibold whitespace-nowrap">일괄 발행</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="./r18.css"></style>
