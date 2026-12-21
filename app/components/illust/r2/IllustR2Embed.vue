<script setup lang="ts">
/** 02 아랫줄 공통 · 서비스에 기능 추가 — REF-141: SaaS 화면의 빈 자리에 </> 모듈이 끼워지고 BAROBILL API로 연결. */
withDefaults(defineProps<{ app?: string }>(), { app: 'SaaS' })
</script>

<template>
  <IllustR2Stage :label="`우리 ${app} 화면에 새 기능 모듈을 넣고 바로빌 API로 연결하는 모습`">
    <IllustR2Window :title="app" icon="i-tabler-layout-grid" class="absolute top-[10%] left-[6%] w-[64%]">
      <div class="grid grid-cols-[24%_1fr_1fr_1fr] gap-[0.6em] p-[1em]">
        <div class="space-y-[0.7em] pt-[0.2em]"><IllustR2Bar v-for="w in [90, 70, 95, 75, 60]" :key="w" :w="`${w}%`" tone="line" h="0.45em" /></div>
        <div v-for="n in 2" :key="n" class="space-y-[0.6em]">
          <div v-for="m in 2" :key="m" class="rounded-[0.6em] bg-[#f7f9fe] p-[0.6em] ring-1 ring-[#e8edf7]">
            <span class="block size-[1.3em] rounded-[0.35em] bg-[#e3eafa]" />
            <IllustR2Bar w="70%" tone="line" h="0.35em" class="mt-[0.5em]" /><IllustR2Bar w="45%" tone="line" h="0.35em" class="mt-[0.3em]" />
          </div>
        </div>
        <div class="rounded-[0.6em] border-[0.12em] border-dashed border-[#9cbcf8]" />
      </div>
    </IllustR2Window>
    <div class="r2-blue r2-shadow absolute top-[38%] left-[53%] grid w-[15%] place-items-center rounded-[0.9em] pt-[0.9em] pb-[0.8em] text-white ring-[0.12em] ring-white/40">
      <UIcon name="i-tabler-code" class="size-[2.2em]" /><i class="mt-[0.35em] block h-[0.35em] w-[45%] rounded-full bg-white/70" />
      <span class="absolute -top-[0.7em] -right-[0.9em] rounded-full bg-[#ff9f1a] px-[0.55em] py-[0.15em] text-[0.5625em] font-extrabold text-white">NEW</span>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M 68 57 C 72 57 71 66 77 66" stroke="#2962ff" stroke-width="2.5" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="absolute top-[57%] left-[68%] size-[0.75em] -translate-1/2 rounded-full bg-white ring-[0.18em] ring-primary" />
    <span class="r2-navy r2-shadow absolute top-[66%] left-[77%] -translate-y-1/2 rounded-[0.8em] px-[1.1em] py-[0.6em] text-center text-white">
      <span class="block text-[0.6875em] font-extrabold tracking-[0.02em]">BAROBILL</span><span class="block text-[0.5625em] font-semibold text-[#9cc0ff]">API</span>
    </span>
  </IllustR2Stage>
</template>
