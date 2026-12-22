<script setup lang="ts">
/** 1-1 02 카드4 · 우리 서비스에 발행 기능 추가 — 구성: REF-141(SaaS 화면 빈 칸에 </> NEW 블록 · BAROBILL API 연결) + REF-136(SaaS·ERP 창 + BAROBILL API 카드).
    주인공: 빈 칸에 끼워진 발행 블록. 강조색은 그 블록 한 곳. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="우리 SaaS·ERP 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
    <IllustR11Guides :x="[62]" :y="[56]" />
    <!-- 뒤: SaaS·ERP 창 (물러남) -->
    <div class="r11-plate absolute top-[7%] bottom-[18%] left-[4%] w-[78%] rounded-[1.15em] p-[0.32em]">
      <div class="r11-in flex h-full flex-col rounded-[0.9em] px-[0.8em] pt-[0.7em] pb-[0.8em]">
        <div class="flex items-center gap-[0.3em]"><i v-for="c in 3" :key="c" class="size-[0.38em] rounded-full bg-[#e3e6ec]" /><p class="ml-[0.4em] text-[0.625em] font-bold text-[#1b2130]">SaaS · ERP</p></div>
        <div class="mt-[0.6em] grid flex-1 grid-cols-3 gap-[0.45em]">
          <div v-for="i in 6" :key="i" class="relative rounded-[0.55em]" :class="i === 5 ? 'border border-dashed border-[#b9c9f0]' : 'border border-[#eef0f4] bg-[#fafbfc]'">
            <template v-if="i !== 5">
              <i class="absolute top-[0.5em] left-[0.5em] size-[0.7em] rounded-[0.2em] bg-[#eceff4]" />
              <i class="absolute bottom-[0.5em] left-[0.5em] h-[0.28em] w-[45%] rounded-full bg-[#eceff4]" />
            </template>
            <!-- 주인공: 끼워진 발행 블록 -->
            <div v-else class="absolute -inset-[0.3em] z-10">
              <div class="r11-glow absolute -inset-[30%] top-[20%]" />
              <div class="r11-accent relative flex size-full flex-col items-center justify-center gap-[0.2em] rounded-[0.65em] text-white">
                <UIcon name="i-tabler-code" class="size-[1.1em]" /><span class="text-[0.4375em] font-semibold">세금계산서 발행</span>
              </div>
              <span class="absolute -top-[0.45em] -right-[0.45em] rounded-full bg-white px-[0.4em] py-[0.08em] text-[0.4375em] font-extrabold text-[#2962ff] shadow-[0_0_0_1px_rgb(41_98_255/.25),0_2px_4px_rgb(15_23_42/.12)]">NEW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- BAROBILL API 카드 -->
    <div class="r11-float absolute right-[3%] bottom-[6%] flex items-center gap-[0.5em] rounded-[0.8em] py-[0.5em] pr-[0.8em] pl-[0.5em]">
      <span class="grid size-[1.7em] place-items-center rounded-[0.5em] bg-[#f1f3f7] text-[#2962ff]"><UIcon name="i-tabler-plug-connected" class="size-[1em]" /></span>
      <div>
        <p class="text-[0.5625em] font-extrabold tracking-[0.02em] text-[#1b2130]">BAROBILL API</p>
        <p class="font-mono text-[0.4375em] text-[#a3abb9]">key ••••3f2a</p>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r11.css"></style>
