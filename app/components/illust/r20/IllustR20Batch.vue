<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 형태: REF-139. 보이는 글자는 '월말 정산' · '일괄 발행'뿐, 서식은 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 여러 거래처 세금계산서를 묶어 한 번에 일괄 발행하는 흐름">
            <div class="absolute top-[18%] left-1/2 w-[50%] -translate-x-1/2">
        <div class="r20-chip absolute -top-[1em] right-[9%] left-[9%] h-[3em] rounded-[0.12em] bg-[#f2f5fa]" />
        <div class="r20-chip absolute -top-[0.5em] right-[4.5%] left-[4.5%] h-[3em] rounded-[0.12em] bg-[#f2f5fa]" />
        <div class="r20-chip relative !bg-[#d6deea] rounded-[0.12em] bg-[#f2f5fa] px-[0.95em] py-[0.8em]">
          <i class="s20b h-[0.5em] w-[46%] bg-primary" />
          <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
            <div class="rounded-[0.12em] bg-white p-[0.5em]"><i class="s20 h-[0.38em] w-[60%] bg-[#c9d2e0]" /><i class="s20 mt-[0.32em] h-[0.38em] w-[85%]" /></div>
            <div class="rounded-[0.12em] bg-[#d6deea] p-[0.5em]"><i class="s20b h-[0.38em] w-[60%] " /><i class="s20b mt-[0.32em] h-[0.38em] w-[85%]" /></div>
          </div>
          <div class="mt-[0.55em] grid grid-cols-3 gap-[0.4em] border-t border-[#f2f5fa] pt-[0.45em]"><i v-for="k in 3" :key="k" class="s20 h-[0.38em]" /></div>
        </div>
      </div>
      <span class="r20-tag absolute bottom-[10%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.6em] rounded-[0.12em] px-[1.3em] py-[0.75em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.35em]" /><span class="text-[1.0625em] font-semibold whitespace-nowrap">일괄 발행</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="./r20.css"></style>
