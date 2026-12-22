<script setup lang="ts">
/**
 * 1-1 Hero r8 — 구성은 화면설계서 v65 '예시 B'(사용자 2026-12-22: 형태·구성은 와이어프레임, 디자인만 레퍼런스).
 *  · 세금계산서 가운데 앞 · 전송 완료 인장 = 오른쪽 위 · 국세청 앰블럼 = 오른쪽 아래 연하게
 *  · BAROBILL API 코드 패널(짙은 남색 + 청록·파랑·보라 코드 줄, 200 OK) = 세금계산서 뒤 왼쪽 위로 겹침
 *  · REF-094: 작은 API 노드를 선으로 세금계산서에 이음
 * 디자인(업로드 레퍼런스): 이중 테두리 · 안쪽 하이라이트 · 겹 그림자 · 블루 한 곳의 색 그림자 · 글자 최소(스켈레톤).
 * variant 'white' = 흰 서식 + 블루 인장 / 'blue' = 블루 오브젝트 서식(레퍼런스 1 재질) + 흰 인장. 바탕 투명, 커서·기울기 없음.
 */
withDefaults(defineProps<{ ratio?: number, variant?: 'white' | 'blue' }>(), { ratio: 592 / 375, variant: 'white' })
const code = [
  [['#7dd3fc', 22], ['#cbd5e1', 34]],
  [['#94a3b8', 14], ['#5eead4', 30]],
  [['#94a3b8', 18], ['#5eead4', 26]],
  [['#94a3b8', 16], ['#c4b5fd', 20]],
  [['#cbd5e1', 8]],
  [['#64748b', 6], ['#7dd3fc', 24]]
] as const
</script>

<template>
  <IllustStage :ratio="ratio" label="BAROBILL API 코드로 발행한 전자세금계산서가 국세청 전송 완료된 모습">
    <!-- 뒤: BAROBILL API 코드 패널 -->
    <div class="r8-code absolute top-[5%] left-[3%] w-[56%] rounded-[1.1em] p-[0.3em]">
      <div class="rounded-[0.85em] bg-[linear-gradient(180deg,#14214a,#0c1533)] shadow-[inset_0_1px_0_rgb(255_255_255/.08)]">
        <div class="flex items-center gap-[0.35em] px-[0.95em] py-[0.65em]">
          <i class="size-[0.45em] rounded-full bg-white/18" /><i class="size-[0.45em] rounded-full bg-white/18" /><i class="size-[0.45em] rounded-full bg-white/18" />
          <span class="ml-[0.5em] font-mono text-[0.5625em] font-semibold tracking-[0.08em] text-slate-300">BAROBILL API</span>
          <span class="ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.12em] font-mono text-[0.5em] font-semibold text-emerald-300 ring-1 ring-emerald-300/20">200 OK</span>
        </div>
        <div class="space-y-[0.55em] px-[0.95em] pt-[0.2em] pb-[5.2em]">
          <div v-for="(ln, i) in code" :key="i" class="flex gap-[0.4em]" :style="{ paddingLeft: i > 0 && i < 4 ? '1em' : undefined }">
            <i v-for="(t, j) in ln" :key="j" class="block h-[0.42em] rounded-full" :style="{ width: `${t[1] / 10}em`, background: t[0], opacity: .85 }" />
          </div>
        </div>
      </div>
    </div>

    <!-- 연결선: API 노드 → 세금계산서 -->
    <svg viewBox="0 0 592 375" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M118 320 H150 Q160 320 160 310 V262 Q160 252 170 252 H176" stroke="#9db4ff" stroke-width="1.2" stroke-dasharray="3 3" />
      <circle cx="176" cy="252" r="2.8" fill="#2962ff" />
    </svg>

    <!-- 바닥 빛(블루 한 곳) -->
    <div class="absolute top-[80%] left-[38%] h-[18%] w-[50%] rounded-[50%] blur-[7px]" :class="variant === 'blue' ? 'bg-[radial-gradient(closest-side,rgb(41_110_255/.55),rgb(41_110_255/0))]' : 'bg-[radial-gradient(closest-side,rgb(41_98_255/.22),rgb(41_98_255/0))]'" />

    <!-- 앞: 세금계산서(이중 테) -->
    <div class="r8-rim absolute top-[26%] left-[30%] w-[64%] rounded-[1.25em] p-[0.35em]">
      <div class="relative overflow-hidden rounded-[0.95em] px-[1.2em] pt-[1.05em] pb-[1.1em]" :class="variant === 'blue' ? 'r8-blue text-white' : 'r8-panel text-[#15181f]'">
        <svg v-if="variant === 'blue'" class="pointer-events-none absolute inset-0 size-full" aria-hidden="true"><defs><pattern id="r8-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#fff" fill-opacity=".16" /></pattern><linearGradient id="r8-dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" /><stop offset=".6" stop-color="#fff" stop-opacity="0" /></linearGradient><mask id="r8-m"><rect width="100%" height="100%" fill="url(#r8-dm)" /></mask></defs><rect width="100%" height="100%" fill="url(#r8-dots)" mask="url(#r8-m)" /></svg>
        <div class="relative flex items-center gap-[0.6em]">
          <span class="grid size-[2em] place-items-center rounded-[0.6em]" :class="variant === 'blue' ? 'bg-white/18 ring-1 ring-white/35' : 'bg-[#eef3ff] ring-1 ring-[#dbe5ff]'"><UIcon name="i-tabler-file-invoice" class="size-[1.15em]" :class="variant === 'blue' ? 'text-white' : 'text-[#2962ff]'" /></span>
          <span class="text-[0.9375em] font-semibold tracking-[-0.02em]">전자세금계산서</span>
        </div>
        <div class="relative mt-[1em] grid grid-cols-2 gap-[0.6em]">
          <div v-for="k in 2" :key="k" class="rounded-[0.7em] p-[0.75em]" :class="variant === 'blue' ? 'bg-white/12 ring-1 ring-white/20' : 'bg-[#f6f7f9] ring-1 ring-[#eceef2]'">
            <i class="block h-[0.4em] w-[38%] rounded-full" :class="variant === 'blue' ? 'bg-white/45' : 'bg-[#d9dde4]'" />
            <i :style="{ width: k === 2 ? '46%' : '72%' }" class="mt-[0.55em] block h-[0.5em] rounded-full" :class="variant === 'blue' ? 'bg-white/85' : 'bg-[#aab1bf]'" />
            <i :style="{ width: k === 2 ? '34%' : '52%' }" class="mt-[0.45em] block h-[0.4em] rounded-full" :class="variant === 'blue' ? 'bg-white/35' : 'bg-[#e3e6eb]'" />
          </div>
        </div>
        <div class="relative mt-[0.95em] flex items-center justify-between border-t pt-[0.85em]" :class="variant === 'blue' ? 'border-white/20' : 'border-[#eceef2]'">
          <i class="block h-[0.4em] w-[16%] rounded-full" :class="variant === 'blue' ? 'bg-white/45' : 'bg-[#d9dde4]'" />
          <span class="text-[1.125em] font-bold tracking-[-0.02em] tabular-nums">1,100,000<span class="text-[0.68em] font-semibold">원</span></span>
        </div>
        <!-- 국세청 앰블럼: 오른쪽 아래, 연하게 -->
        <span class="pointer-events-none absolute right-[7%] bottom-[33%] grid size-[3.6em] place-items-center rounded-full ring-1" :class="variant === 'blue' ? 'text-white/30 ring-white/20' : 'text-[#2962ff]/25 ring-[#2962ff]/15'">
          <span class="grid size-[2.7em] place-items-center rounded-full ring-1" :class="variant === 'blue' ? 'ring-white/15' : 'ring-[#2962ff]/10'"><UIcon name="i-tabler-building-bank" class="size-[1.3em]" /></span>
        </span>
      </div>
    </div>

    <!-- 전송 완료 인장: 오른쪽 위 -->
    <div class="absolute top-[15%] right-[2%] flex items-center gap-[0.5em] rounded-full py-[0.55em] pr-[1.05em] pl-[0.55em]" :class="variant === 'blue' ? 'r8-chip text-[#15181f]' : 'r8-seal text-white'">
      <span class="grid size-[1.7em] place-items-center rounded-full" :class="variant === 'blue' ? 'bg-[linear-gradient(180deg,#4d80ff,#2962ff)] text-white shadow-[0_4px_8px_-3px_rgb(41_98_255/.6)]' : 'bg-white/20 ring-1 ring-white/40'"><UIcon name="i-tabler-check" class="size-[1.05em]" /></span>
      <span class="text-[0.8125em] font-semibold whitespace-nowrap">국세청 전송 완료</span>
    </div>

    <!-- API 노드(REF-094) -->
    <div class="r8-chip absolute bottom-[8%] left-[4%] flex items-center gap-[0.5em] rounded-[0.9em] p-[0.4em] pr-[0.9em]">
      <span class="grid size-[2em] place-items-center rounded-[0.6em] bg-[linear-gradient(180deg,#4d80ff,#2962ff)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/.35)]"><UIcon name="i-tabler-code" class="size-[1.1em]" /></span>
      <span class="text-[0.75em] font-semibold whitespace-nowrap text-[#2a2f3a]">BAROBILL API</span>
    </div>
  </IllustStage>
</template>

<style>
.r8-rim { background: linear-gradient(180deg, #fbfbfc, #eff1f5); box-shadow: 0 0 0 1px rgb(20 24 40 / .07), inset 0 1px 0 #fff, 0 1px 2px rgb(20 24 40 / .05), 0 12px 26px -12px rgb(20 24 40 / .2), 0 34px 60px -30px rgb(20 24 40 / .28); }
.r8-panel { background: #fff; box-shadow: 0 0 0 1px rgb(20 24 40 / .05), inset 0 1px 0 #fff; }
.r8-blue { background: linear-gradient(180deg, #2263ff 0%, #2f7bff 60%, #5aa2ff 100%); box-shadow: inset 0 1px 0 rgb(255 255 255 / .45), inset 0 0 0 1px rgb(255 255 255 / .18); }
.r8-code { background: linear-gradient(180deg, rgb(255 255 255 / .9), rgb(240 242 246 / .9)); box-shadow: 0 0 0 1px rgb(20 24 40 / .07), inset 0 1px 0 #fff, 0 14px 30px -14px rgb(8 14 40 / .35); }
.r8-chip { background: linear-gradient(180deg, #fff, #f7f8fa); box-shadow: 0 0 0 1px rgb(20 24 40 / .07), inset 0 1px 0 #fff, 0 1px 2px rgb(20 24 40 / .06), 0 10px 20px -10px rgb(20 24 40 / .25); }
.r8-seal { background: linear-gradient(180deg, #4d80ff, #2962ff); box-shadow: inset 0 1px 0 rgb(255 255 255 / .4), 0 0 0 1px #2357e8, 0 14px 26px -10px rgb(41 98 255 / .7), 0 3px 6px rgb(41 98 255 / .25); }
</style>
