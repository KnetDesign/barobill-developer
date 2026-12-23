<script setup lang="ts">
/** 카드4 · 우리 서비스에 발행 기능 추가 — 형태: REF-141. 보이는 글자: SaaS · NEW · BAROBILL API. 메뉴·칸 내용은 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number, product?: string }>(), { ratio: 310 / 194, units: 22.3, product: '' })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
      <div class="r3-dots absolute inset-0" />
      <div class="r3-chip absolute top-[9%] bottom-[9%] left-[5%] flex w-[68%] gap-[0.7em] rounded-[1em] bg-white py-[0.9em] pr-[0.8em] pl-[0.9em]">
        <div class="w-[26%]">
          <div class="flex items-center gap-[0.35em]"><span class="size-[0.85em] rounded-[0.25em] bg-primary" /><span class="text-[0.8125em] font-semibold text-[#3a4252]">SaaS</span></div>
          <div class="mt-[0.8em] space-y-[0.6em]"><i v-for="k in [80, 64, 72, 56]" :key="k" class="sk h-[0.42em]" :style="{ width: k + '%' }" /></div>
        </div>
        <div class="grid flex-1 grid-cols-2 grid-rows-2 gap-[0.5em]">
          <div v-for="i in 4" :key="i" class="relative rounded-[0.7em]" :class="i === 2 ? 'r3-hatch' : 'bg-[#f1f3f7]'">
            <template v-if="i !== 2"><i class="absolute top-[0.55em] left-[0.55em] size-[0.8em] rounded-[0.25em] bg-[#e4e8ef]" /><i class="sk absolute bottom-[0.6em] left-[0.55em] h-[0.38em] w-[55%]" /></template>
            <span v-else class="r3-tag absolute -inset-[0.35em] z-10 grid place-items-center rounded-[0.75em] text-white">
              <span class="grid justify-items-center gap-[0.3em]"><UIcon name="i-tabler-code" class="size-[1.6em]" /><i class="h-[0.3em] w-[1.8em] rounded-full bg-white/85" /></span>
              <span class="r3-tip absolute -top-[0.55em] -right-[0.6em] rounded-[0.4em] px-[0.5em] py-[0.1em] text-[0.625em] font-semibold text-white">NEW</span>
            </span>
          </div>
        </div>
      </div>
      <svg viewBox="0 0 264 200" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M192 64 H 236 V 130" stroke="#b9cdf8" stroke-width="1.5" stroke-dasharray="3 3" />
      </svg>
      <span class="r3-chip absolute top-[66%] right-[3%] inline-flex flex-col items-center rounded-[0.75em] bg-white px-[0.8em] py-[0.45em]">
        <span class="text-[0.75em] font-bold tracking-[0.02em] text-[#3a4252]">BAROBILL</span><span class="text-[0.625em] font-semibold whitespace-nowrap text-primary">{{ product ? product + " API" : "API" }}</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="../r18/r18.css"></style>
