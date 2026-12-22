<script setup lang="ts">
/** 1-1 Hero 시안 H · 기기 + 노드형 — 레퍼런스 2(Generate 카드와 양옆 노드) 기준.
 *  가운데 이중 테 기기 안에 블루 그라데이션 세금계산서 면 + 발행 버튼, 양옆 노드는 모노 글꼴 한 마디 + 색 아이콘 타일 + 진행 호. 둥근 꺾임 점선이 모임. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const L = [
  { icon: 'i-tabler-shopping-cart', t: '주문 연동', c: '#f08a24', bg: '#fff3e8', y: 86 },
  { icon: 'i-tabler-users', t: '거래처', c: '#7a5af8', bg: '#f2efff', y: 166 },
  { icon: 'i-tabler-package', t: '품목·금액', c: '#12b76a', bg: '#e9f9f1', y: 246 }
]
const R = [
  { icon: 'i-tabler-building-bank', t: '국세청 전송', c: '#2962ff', bg: '#ebf1ff', y: 86 },
  { icon: 'i-tabler-mail', t: '메일 발송', c: '#e6458b', bg: '#fdeef5', y: 166 },
  { icon: 'i-tabler-chart-bar', t: '발행 내역', c: '#0ea5b7', bg: '#e7f8fa', y: 246 }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="주문·거래처·품목 정보로 전자세금계산서를 발행해 국세청 전송, 메일 발송, 발행 내역으로 이어지는 모습">
    <div class="r7-fade-x absolute inset-0">
      <svg viewBox="0 0 592 375" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <g stroke="#d5dae3" stroke-width="1" stroke-dasharray="3 4">
          <path d="M296 0 V40" /><path d="M296 335 V375" />
          <path d="M150 106 H190 Q206 106 206 122 V170 Q206 186 222 186 H228" />
          <path d="M150 186 H228" />
          <path d="M150 266 H190 Q206 266 206 250 V202 Q206 186 222 186" />
          <path d="M364 186 H370 Q386 186 386 170 V122 Q386 106 402 106 H442" />
          <path d="M364 186 H442" />
          <path d="M386 202 V250 Q386 266 402 266 H442" />
        </g>
        <!-- 유령 자리(위·아래) -->

      </svg>
      <template v-for="(side, si) in [L, R]" :key="si">
        <div v-for="n in side" :key="n.t" class="r7-chip absolute flex w-[23%] items-center gap-[0.6em] rounded-[0.95em] p-[0.4em] pr-[0.9em]" :style="{ top: `${(n.y / 375) * 100}%`, [si ? 'left' : 'right']: '74%' }">
          <span class="r7-tile grid size-[2.2em] place-items-center rounded-[0.7em]" :style="{ background: n.bg, '--tc': n.c + '33' }"><UIcon :name="n.icon" class="size-[1.15em]" :style="{ color: n.c }" /></span>
          <span class="text-[0.6875em] font-medium tracking-[-0.01em] whitespace-nowrap text-[#3a3f4b]">{{ n.t }}</span>
          <svg viewBox="0 0 12 12" class="absolute -top-[0.15em] -right-[0.15em] size-[0.9em]" fill="none"><path d="M3 1.2 A 8 8 0 0 1 10.8 9" :stroke="n.c" stroke-width="1.5" stroke-linecap="round" /></svg>
        </div>
      </template>
    </div>

    <!-- 가운데 기기(이중 테) -->
    <div class="r7-rim absolute top-1/2 left-1/2 w-[25%] -translate-x-1/2 -translate-y-1/2 rounded-[1.6em] p-[0.55em]">
      <div class="r7-panel rounded-[1.15em] p-[0.6em]">
        <div class="relative aspect-[1.05] overflow-hidden rounded-[0.85em] bg-[radial-gradient(90%_80%_at_20%_15%,#7fb2ff_0%,#3d74ff_38%,transparent_70%),radial-gradient(80%_70%_at_90%_95%,#c8d9ff_0%,transparent_60%),linear-gradient(160deg,#2f66ff,#6c9bff)]">
          <!-- 세금계산서 실루엣(흰 종이, 큰 형태만) -->
          <svg viewBox="0 0 60 60" class="absolute inset-[18%] drop-shadow-[0_6px_8px_rgb(10_30_120/.3)]" aria-hidden="true">
            <path d="M10 4 H38 L50 16 V54 Q50 57 47 57 H10 Q7 57 7 54 V7 Q7 4 10 4 Z" fill="#fff" />
            <path d="M38 4 V13 Q38 16 41 16 H50 Z" fill="#d6e2ff" />
            <rect x="13" y="12" width="17" height="3" rx="1.5" fill="#2962ff" />
            <rect x="13" y="22" width="34" height="9" rx="2" fill="#eef3ff" /><path d="M30 22 V31" stroke="#c9d6ff" stroke-width=".6" />
            <rect x="13" y="36" width="22" height="2.4" rx="1.2" fill="#e3e7ef" /><rect x="13" y="41" width="28" height="2.4" rx="1.2" fill="#e3e7ef" />
            <rect x="30" y="48" width="17" height="3.4" rx="1.7" fill="#1c2230" />
          </svg>
        </div>
        <i class="r7-sk mt-[0.75em] h-[0.42em] w-[42%]" /><i class="r7-sk mt-[0.45em] h-[0.42em] w-[88%] bg-[#f0f1f4]" /><i class="r7-sk mt-[0.45em] h-[0.42em] w-[70%] bg-[#f0f1f4]" />
        <div class="r7-btn mt-[0.8em] rounded-full py-[0.55em] text-center text-[0.6875em] font-semibold text-white">발행</div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r7.css"></style>
