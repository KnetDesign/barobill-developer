<script setup lang="ts">
/** 1-1 02 카드4 · 우리 서비스에 세금계산서 발행 기능 추가 — REF-141(SaaS 화면 빈 칸에 </> NEW 블록 → BAROBILL API) + REF-136. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 자리에 바로빌 API로 세금계산서 발행 기능을 끼워 넣는 모습">
    <IllustR10Ambient glow="45% 45%" grid="lines" />
    <div class="r10-rim absolute top-[7%] bottom-[9%] left-[3%] w-[66%] rounded-[1.1em] p-[0.3em]">
      <div class="r10-in flex h-full gap-[0.8em] rounded-[0.85em] p-[0.8em]">
        <div class="w-[24%]">
          <div class="flex items-center gap-[0.4em]"><span class="size-[0.9em] rounded-[0.25em] bg-[#2962ff]" /><span class="text-[0.6875em] font-bold text-[#1c2230]">SaaS</span></div>
          <div class="mt-[0.8em] space-y-[0.55em]"><i v-for="w in [90, 70, 82, 64, 76]" :key="w" class="r10-sk h-[0.36em]" :style="{ width: w + '%' }" /></div>
        </div>
        <div class="grid flex-1 grid-cols-3 gap-[0.5em] self-center">
          <div v-for="i in 6" :key="i" class="relative aspect-[0.95] rounded-[0.55em]" :class="i === 3 ? 'border border-dashed border-[#9cb6ff] bg-[#f5f8ff]' : 'bg-[#f6f7fa] ring-1 ring-[#eceef3]'">
            <template v-if="i === 3">
              <div class="r10-blue absolute -inset-[14%] z-10 grid place-items-center rounded-[0.7em] text-white">
                <UIcon name="i-tabler-code" class="size-[1.6em]" />
                <i class="absolute bottom-[16%] h-[0.28em] w-[44%] rounded-full bg-white/80" />
                <span class="absolute -top-[0.55em] -right-[0.5em] rounded-full bg-[linear-gradient(180deg,#ffb547,#f59e0b)] px-[0.45em] py-[0.1em] text-[0.5em] font-extrabold text-white shadow-[0_0_0_0.15em_#fff]">NEW</span>
              </div>
              <i class="absolute top-1/2 left-[calc(100%+0.15em)] z-10 h-[0.12em] w-[2.2em] bg-[#2962ff]" />
              <i class="absolute top-1/2 left-[calc(100%+0.15em)] z-10 size-[0.5em] -translate-x-1/4 -translate-y-[40%] rounded-full bg-white ring-[0.12em] ring-[#2962ff]" />
              <div class="absolute top-1/2 left-[calc(100%+2.3em)] z-10 w-[5.6em] -translate-y-1/2 rounded-[0.7em] bg-[linear-gradient(180deg,#22336b,#141f47)] px-[0.5em] py-[0.6em] text-center text-white shadow-[inset_0_1px_0_rgb(255_255_255/.15),0_0_0_1px_rgb(20_31_71/.6),0_12px_20px_-8px_rgb(20_31_71/.55)]">
                <p class="text-[0.625em] font-extrabold tracking-[0.04em]">BAROBILL</p><p class="text-[0.5em] text-white/70">API</p>
              </div>
            </template>
            <template v-else><i class="absolute top-[18%] left-[16%] size-[0.8em] rounded-[0.25em] bg-[#e2e6ee]" /><i class="r10-sk absolute bottom-[26%] left-[16%] h-[0.3em] w-[60%]" /><i class="r10-sk absolute bottom-[14%] left-[16%] h-[0.3em] w-[40%] bg-[#eceff4]" /></template>
          </div>
        </div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r10.css"></style>
