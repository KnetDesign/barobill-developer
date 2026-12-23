<script setup lang="ts">
/** 1-2 현금영수증 02 카드2 · 별도 단말기 없이 발급 — 형태: REF-122 발급 창 + REF-123 세로 단계. 디자인: r18. 보이는 글자: 현금영수증 발급 · 소득공제용 · 지출증빙용 · 발급하기 · 발급 완료 · 국세청 전송 대기 */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 335 / 194, units: 25.6 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="관리자 화면의 발급 창에서 현금영수증을 발급하고 국세청 전송을 기다리는 단계">
      <div class="r3-dots absolute inset-0" />
      <div class="r3-chip absolute top-[9%] left-[5%] w-[52%] rounded-[1em] bg-white px-[1em] pt-[0.85em] pb-[0.95em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-receipt" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold text-[#3a4252]">현금영수증 발급</span></div>
        <div class="mt-[0.7em] grid grid-cols-2 gap-[0.3em] rounded-[0.6em] bg-[#f1f3f7] p-[0.25em] text-center text-[0.6875em] font-semibold">
          <span class="rounded-[0.45em] bg-white py-[0.3em] text-primary shadow-[0_1px_2px_rgb(16_24_64/.08)]">소득공제용</span><span class="py-[0.3em] text-[#8a95aa]">지출증빙용</span>
        </div>
        <div class="mt-[0.6em] space-y-[0.4em]">
          <div class="rounded-[0.55em] bg-[#f1f3f7] px-[0.6em] py-[0.5em]"><i class="sk h-[0.4em] w-[55%] bg-[#d5dbe5]" /></div>
          <div class="grid grid-cols-2 gap-[0.4em]"><div class="rounded-[0.55em] bg-[#f1f3f7] px-[0.6em] py-[0.5em]"><i class="sk h-[0.4em] w-[70%]" /></div><div class="rounded-[0.55em] bg-[#f1f3f7] px-[0.6em] py-[0.5em]"><i class="sk h-[0.4em] w-[60%]" /></div></div>
        </div>
        <span class="r3-tag mt-[0.75em] flex items-center justify-center rounded-[0.7em] py-[0.55em] text-[0.8125em] font-semibold text-white">발급하기</span>
      </div>
      <div class="r3-chip absolute top-[30%] right-[5%] w-[34%] rounded-[1em] bg-white px-[0.9em] py-[0.9em]">
        <div class="relative space-y-[1em] pl-[1.8em]">
          <i class="absolute top-[0.9em] bottom-[0.9em] left-[0.55em] w-0 border-l-[0.12em] border-dashed border-[#b9cdf8]" />
          <div class="relative"><span class="absolute top-[0.05em] -left-[1.8em] grid size-[1.2em] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.8em] [&_path]:stroke-[3]" /></span><p class="text-[0.75em] font-semibold text-[#3a4252]">발급 완료</p><i class="sk mt-[0.35em] h-[0.38em] w-[70%]" /></div>
          <div class="relative"><span class="absolute top-[0.05em] -left-[1.8em] size-[1.2em] rounded-full bg-white ring-[0.15em] ring-[#b9cdf8] ring-inset" /><p class="text-[0.75em] font-semibold text-[#8a95aa]">국세청 전송 대기</p><i class="sk mt-[0.35em] h-[0.38em] w-[55%]" /></div>
        </div>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="../r18/r18.css"></style>
