<script setup lang="ts">
/** 1-1 Hero 시안 G · 블루 오브젝트형 — 레퍼런스 1(블루 방패) 기준: 블루 세금계산서 오브젝트 하나가 주인공(접힌 모서리 · 안쪽 테 · 점 질감 · 아래로 번지는 빛).
 *  주변은 작은 종이 두 장과 원형 배지 두 개(주문 · 국세청), 가는 평행선이 주인공으로 모임. 글자 없음. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const doc = 'M14 3 H64 L87 26 V104 Q87 113 78 113 H14 Q5 113 5 104 V12 Q5 3 14 3 Z'
</script>

<template>
  <IllustStage :ratio="ratio" label="블루 전자세금계산서를 가운데 두고 주문 시스템과 국세청이 가는 선으로 이어진 모습">
    <!-- 안내선: 평행선 + 둥근 꺾임, 가장자리로 사라짐 -->
    <svg viewBox="0 0 592 375" class="r7-fade-x absolute inset-0 size-full" fill="none" aria-hidden="true">
      <g stroke="#d7dce6" stroke-width="1">
        <path d="M0 168 H592" /><path d="M0 176 H592" /><path d="M0 184 H592" />
        <path d="M70 120 H150 Q170 120 170 140 V176" /><path d="M522 252 H442 Q422 252 422 232 V184" />
        <path d="M60 300 H200 Q216 300 216 284 V240" stroke-dasharray="3 4" /><path d="M532 70 H392 Q376 70 376 86 V120" stroke-dasharray="3 4" />
      </g>
      <circle cx="132" cy="176" r="2.6" fill="#2962ff" /><circle cx="462" cy="168" r="2.6" fill="#2962ff" />
    </svg>

    <!-- 바닥 빛 -->
    <div class="absolute top-[62%] left-1/2 h-[30%] w-[46%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(41_110_255/.6),rgb(41_110_255/.18)_55%,rgb(41_110_255/0))] blur-[8px]" />

    <!-- 주인공: 블루 세금계산서 -->
    <svg viewBox="0 0 92 116" class="absolute top-[10%] left-1/2 h-[68%] -translate-x-1/2 overflow-visible drop-shadow-[0_18px_22px_rgb(30_80_230/.38)]" aria-hidden="true">
      <defs>
        <linearGradient id="r7g-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f63ff" /><stop offset=".55" stop-color="#2d77ff" /><stop offset="1" stop-color="#6cb0ff" /></linearGradient>
        <linearGradient id="r7g-fold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bcd3ff" /><stop offset="1" stop-color="#7fa9ff" /></linearGradient>
        <linearGradient id="r7g-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16" /><stop offset=".45" stop-color="#fff" stop-opacity="0" /></linearGradient>
        <pattern id="r7g-dots" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".35" fill="#fff" fill-opacity=".22" /></pattern>
        <linearGradient id="r7g-dmask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" /><stop offset=".55" stop-color="#fff" stop-opacity="0" /></linearGradient>
        <mask id="r7g-m"><rect width="92" height="116" fill="url(#r7g-dmask)" /></mask>
        <clipPath id="r7g-clip"><path :d="doc" /></clipPath>
      </defs>
      <path :d="doc" fill="url(#r7g-body)" />
      <g clip-path="url(#r7g-clip)">
        <rect width="92" height="116" fill="url(#r7g-dots)" mask="url(#r7g-m)" />
        <rect width="46" height="116" fill="url(#r7g-sheen)" />
      </g>
      <!-- 안쪽 테(평행선) + 바깥 하이라이트 -->
      <path d="M17 9 H61.5 L81 28.5 V101 Q81 107 75 107 H17 Q11 107 11 101 V15 Q11 9 17 9 Z" stroke="#fff" stroke-opacity=".28" stroke-width=".6" fill="none" />
      <path :d="doc" stroke="#fff" stroke-opacity=".55" stroke-width=".6" fill="none" />
      <!-- 접힌 모서리 -->
      <path d="M64 3 V19 Q64 26 71 26 H87 Z" fill="url(#r7g-fold)" />
      <!-- 서식 표시: 제목 줄 + 두 칸 + 합계 줄 (큰 형태만) -->
      <g fill="#fff">
        <rect x="18" y="22" width="30" height="4.2" rx="2.1" fill-opacity=".95" />
        <rect x="18" y="38" width="25" height="14" rx="2.5" fill-opacity=".16" /><rect x="47" y="38" width="27" height="14" rx="2.5" fill-opacity=".16" />
        <rect x="21" y="42" width="14" height="2.4" rx="1.2" fill-opacity=".7" /><rect x="50" y="42" width="15" height="2.4" rx="1.2" fill-opacity=".7" />
        <rect x="21" y="46.5" width="9" height="2.4" rx="1.2" fill-opacity=".4" /><rect x="50" y="46.5" width="10" height="2.4" rx="1.2" fill-opacity=".4" />
      </g>
      <path d="M18 92 H74" stroke="#fff" stroke-opacity=".3" stroke-width=".6" />
      <rect x="18" y="97" width="16" height="2.6" rx="1.3" fill="#fff" fill-opacity=".5" /><rect x="52" y="96" width="22" height="4.4" rx="2.2" fill="#fff" />
      <!-- 가운데 표식: 체크 -->
      <circle cx="46" cy="70" r="10.5" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".45" stroke-width=".6" />
      <path d="M40.8 70.2 L44.6 74 L51.6 66.6" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </svg>

    <!-- 주변 종이 두 장(접힌 모서리 색 한 점) -->
    <svg v-for="p in [{ c: 'top-[16%] left-[12%]', t: '#2962ff' }, { c: 'top-[56%] right-[12%]', t: '#12b76a' }]" :key="p.c" viewBox="0 0 40 50" class="absolute h-[19%] drop-shadow-[0_6px_8px_rgb(20_24_40/.14)]" :class="p.c" aria-hidden="true">
      <path d="M4 1 H28 L39 12 V46 Q39 49 36 49 H4 Q1 49 1 46 V4 Q1 1 4 1 Z" fill="#f7f8fa" stroke="#e3e6ec" stroke-width=".6" />
      <path d="M28 1 V12 H39 Z" :fill="p.t" />
      <rect x="7" y="24" width="18" height="2.4" rx="1.2" fill="#dfe2e8" /><rect x="7" y="29.5" width="24" height="2.4" rx="1.2" fill="#e8eaee" /><rect x="7" y="35" width="14" height="2.4" rx="1.2" fill="#e8eaee" />
    </svg>

    <!-- 원형 배지: 주문 · 국세청 -->
    <span class="r7-chip absolute top-[60%] left-[13%] grid size-[3.1em] place-items-center rounded-full"><UIcon name="i-tabler-shopping-cart" class="size-[1.35em] text-[#f08a24]" /></span>
    <span class="r7-chip absolute top-[13%] right-[13%] grid size-[3.1em] place-items-center rounded-full"><UIcon name="i-tabler-building-bank" class="size-[1.35em] text-[#2962ff]" /></span>
  </IllustStage>
</template>

<style src="./r7.css"></style>
