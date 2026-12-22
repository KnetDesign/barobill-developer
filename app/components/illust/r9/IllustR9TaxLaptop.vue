<script setup lang="ts">
/**
 * 1-1 Hero r9 — 화면설계서 1-1 Hero 레퍼런스 6 'REF-094 · 자사 제작'(노트북 + 국세청) 구성 그대로(사용자 2026-12-22):
 *  왼쪽 API 타일 → 빛나는 선 → 노트북 화면 속 전자세금계산서(체크) → 화살표 → 오른쪽 국세청 카드(전송 완료).
 * 디자인은 업로드 레퍼런스: 블루 오브젝트 재질(점 질감 · 안쪽 하이라이트 · 아래로 번지는 빛), 이중 테두리 흰 카드, 스켈레톤, 겹 그림자.
 * 노트북은 기울이지 않은 정면. 국세청 공식 앰블럼 대신 기관 아이콘(공식 파일 전까지). 바탕 투명, 커서 없음.
 */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
</script>

<template>
  <IllustStage :ratio="ratio" label="API로 노트북 화면의 전자세금계산서를 발행하고 국세청에 전송 완료한 모습">
    <IllustR10Ambient glow="50% 50%" grid="lines" />
    <!-- 바닥 빛 -->
    <div class="absolute top-[73%] left-1/2 h-[20%] w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(41_110_255/.32),rgb(41_110_255/0))] blur-[8px]" />

    <!-- 노트북: 덮개(이중 테) -->
    <div class="r9-lid absolute top-[13%] left-[21%] w-[58%] rounded-[1.1em] p-[0.55em]">
      <div class="relative aspect-[1.62] overflow-hidden rounded-[0.65em] bg-[linear-gradient(180deg,#eef2fa,#e6ebf5)] shadow-[inset_0_0_0_1px_rgb(20_24_40/.08)]">
        <!-- 앱 상단·사이드(스켈레톤) -->
        <div class="flex items-center gap-[0.45em] px-[0.9em] pt-[0.75em]">
          <span class="flex gap-[0.15em]"><i class="h-[0.75em] w-[0.22em] skew-x-[-18deg] rounded-[0.05em] bg-[#2962ff]" /><i class="h-[0.75em] w-[0.22em] skew-x-[-18deg] rounded-[0.05em] bg-[#2962ff]" /></span>
          <i class="h-[0.4em] w-[4.6em] rounded-full bg-[#c9d1e0]" />
        </div>
        <div class="absolute top-[22%] left-[5%] w-[24%] space-y-[0.45em]">
          <div v-for="(it, i) in [['#2962ff', 78], ['#f59e0b', 62], ['#10b981', 70], ['#8b5cf6', 56], ['#0ea5b7', 66]]" :key="i" class="flex items-center gap-[0.4em] rounded-[0.4em] px-[0.3em] py-[0.25em]" :class="i === 0 ? 'bg-white shadow-[0_0_0_1px_rgb(41_98_255/.15),0_2px_4px_-2px_rgb(20_24_40/.15)]' : ''">
            <i class="size-[0.75em] shrink-0 rounded-[0.22em]" :style="{ background: it[0], opacity: i === 0 ? 1 : .35 }" />
            <i class="block h-[0.38em] rounded-full" :class="i === 0 ? 'bg-[#9db4ff]' : 'bg-[#d7deea]'" :style="{ width: it[1] + '%' }" />
          </div>
        </div>
        <span class="absolute top-[5%] right-[4%] flex gap-[0.3em]"><i class="size-[0.9em] rounded-full bg-[#d7deea]" /><i class="size-[0.9em] rounded-full bg-[linear-gradient(180deg,#9db4ff,#5b8cff)]" /></span>
        <!-- 화면 속 전자세금계산서(이중 테 카드) -->
        <div class="r9-rim absolute top-[12%] left-[34%] w-[56%] rounded-[0.9em] p-[0.25em]">
          <div class="rounded-[0.7em] bg-white px-[0.9em] pt-[0.8em] pb-[0.9em] shadow-[inset_0_0_0_1px_rgb(20_24_40/.05)]">
            <p class="text-[0.8125em] font-bold tracking-[-0.02em] text-[#15181f]">전자세금계산서</p>
            <i class="mt-[0.4em] block h-[0.14em] w-full rounded-full bg-[linear-gradient(90deg,#2962ff,#7aa4ff)]" />
            <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
              <div class="rounded-[0.4em] bg-[#fff1f2] p-[0.45em] ring-1 ring-[#fecdd3]"><i class="block h-[0.32em] w-[50%] rounded-full bg-[#fb7185]/70" /><i class="mt-[0.3em] block h-[0.32em] w-[78%] rounded-full bg-[#fecdd3]" /></div>
              <div class="rounded-[0.4em] bg-[#eef3ff] p-[0.45em] ring-1 ring-[#c9d8ff]"><i class="block h-[0.32em] w-[50%] rounded-full bg-[#2962ff]/60" /><i class="mt-[0.3em] block h-[0.32em] w-[78%] rounded-full bg-[#c9d8ff]" /></div>
            </div>
            <div class="mt-[0.45em] overflow-hidden rounded-[0.4em] ring-1 ring-[#e4e8ef]">
              <div v-for="r in 2" :key="r" class="grid grid-cols-[1.3fr_1fr_0.7fr] gap-[0.4em] border-t border-[#eef0f4] px-[0.5em] py-[0.34em] first:border-t-0" :class="r === 1 ? 'bg-[#f5f7fb]' : ''">
                <i class="block h-[0.32em] rounded-full" :class="r === 1 ? 'w-[60%] bg-[#c9d1e0]' : 'w-[80%] bg-[#e3e7ee]'" />
                <i class="block h-[0.32em] w-[70%] rounded-full bg-[#e3e7ee]" />
                <i class="block h-[0.32em] w-[90%] justify-self-end rounded-full bg-[#e3e7ee]" />
              </div>
            </div>
            <div class="mt-[0.5em] flex items-center justify-between"><i class="block h-[0.36em] w-[26%] rounded-full bg-[#e3e7ee]" /><i class="block h-[0.5em] w-[34%] rounded-full bg-[#1c2230]" /></div>
          </div>
          <span class="absolute -right-[0.7em] -bottom-[0.7em] grid size-[2.3em] place-items-center rounded-full bg-[linear-gradient(180deg,#4d80ff,#2962ff)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/.45),0_0_0_0.2em_#fff,0_8px_14px_-4px_rgb(41_98_255/.6)]"><UIcon name="i-tabler-check" class="size-[1.25em]" /></span>
        </div>
      </div>
    </div>
    <!-- 노트북: 바닥판 -->
    <div class="absolute top-[71.3%] left-[16%] h-[3.4%] w-[68%] rounded-b-[1.2em] rounded-t-[0.25em] bg-[linear-gradient(180deg,#f7f8fa,#d9dee7)] shadow-[0_0_0_1px_rgb(20_24_40/.08),inset_0_1px_0_#fff,0_10px_18px_-8px_rgb(20_24_40/.3)]">
      <i class="absolute top-0 left-1/2 h-[45%] w-[14%] -translate-x-1/2 rounded-b-[0.5em] bg-[#cfd5df]" />
    </div>

    <!-- 연결선: API → 화면, 화면 → 국세청(화살표) -->
    <svg viewBox="0 0 592 375" class="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="r9-l" x1="98" x2="230" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5b8cff" /><stop offset="1" stop-color="#9cc0ff" /></linearGradient>
        <filter id="r9-glow" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <path d="M100 179 C 160 179, 196 205, 238 205" stroke="#6f9bff" stroke-width="6" stroke-opacity=".35" filter="url(#r9-glow)" />
      <path d="M100 179 C 160 179, 196 205, 238 205" stroke="url(#r9-l)" stroke-width="2" stroke-linecap="round" />
      <circle cx="150" cy="184" r="2.4" fill="#fff" stroke="#5b8cff" stroke-width="1.2" /><circle cx="196" cy="198" r="1.8" fill="#5b8cff" />
      <circle cx="238" cy="205" r="4.2" fill="#fff" stroke="#5b8cff" stroke-width="2" />
      <path d="M420 215 C 440 215, 440 187, 458 187" stroke="#6f9bff" stroke-width="6" stroke-opacity=".3" filter="url(#r9-glow)" />
      <path d="M420 215 C 440 215, 440 187, 458 187" stroke="#7aa4ff" stroke-width="2" stroke-linecap="round" />
      <path d="M452 181 L460 187 L452 193" stroke="#7aa4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

    <!-- 왼쪽: API 타일(블루 오브젝트) -->
    <div class="r9-blue absolute top-[35%] left-[3%] flex aspect-square w-[15%] flex-col items-center justify-center rounded-[1.1em] text-white">
      <UIcon name="i-tabler-code" class="size-[1.35em] opacity-90" />
      <span class="mt-[0.1em] text-[1.35em] font-extrabold tracking-[-0.02em]">API</span>
    </div>

    <!-- 오른쪽: 국세청 카드(이중 테) -->
    <div class="r9-rim absolute top-[29%] right-[1%] w-[20%] rounded-[1.1em] p-[0.3em]">
      <div class="rounded-[0.85em] bg-white px-[0.8em] pt-[0.85em] pb-[0.8em] text-center shadow-[inset_0_0_0_1px_rgb(20_24_40/.05)]">
        <span class="mx-auto grid size-[2.4em] place-items-center rounded-full bg-[#eef3ff] text-[#2962ff] ring-1 ring-[#dbe5ff] shadow-[0_0_0_0.4em_rgb(41_98_255/.05),0_0_0_0.8em_rgb(41_98_255/.03)]"><UIcon name="i-tabler-building-bank" class="size-[1.3em]" /></span>
        <p class="mt-[0.45em] text-[0.9375em] font-bold tracking-[-0.02em] text-[#15181f]">국세청</p>
        <span class="mt-[0.5em] inline-flex items-center gap-[0.3em] rounded-full bg-[#e9f8f0] px-[0.7em] py-[0.32em] text-[0.6875em] font-semibold text-[#0f9f5a] ring-1 ring-[#cdeedd]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" />전송 완료</span>
      </div>
    </div>
  </IllustStage>
</template>

<style>
.r9-lid { background: linear-gradient(180deg, #fbfbfc, #e9ecf1); box-shadow: 0 0 0 1px rgb(20 24 40 / .09), inset 0 1px 0 #fff, 0 1px 2px rgb(20 24 40 / .06), 0 16px 34px -16px rgb(20 24 40 / .28); }
.r9-rim { background: linear-gradient(180deg, #fbfbfc, #eff1f5); box-shadow: 0 0 0 1px rgb(20 24 40 / .07), inset 0 1px 0 #fff, 0 1px 2px rgb(20 24 40 / .05), 0 12px 26px -12px rgb(20 24 40 / .24); }
.r9-blue {
  background: radial-gradient(70% 60% at 30% 20%, rgb(255 255 255 / .22), transparent 70%), radial-gradient(circle at 1px 1px, rgb(255 255 255 / .14) 0.6px, transparent 0.8px) 0 0 / 0.45em 0.45em, linear-gradient(180deg, #2263ff 0%, #2f7bff 60%, #5aa2ff 100%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .5), inset 0 0 0 1px rgb(255 255 255 / .2), 0 16px 26px -10px rgb(30 80 230 / .55), 0 3px 6px rgb(30 80 230 / .2);
}
</style>
