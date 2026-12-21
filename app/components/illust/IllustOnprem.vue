<script setup lang="ts">
/**
 * 1-13 전자세금계산서 구축형 Hero — 설계서 v64 REF-095(기획팀 AI 시안) · REF-173(층 이름 + 설명 라벨) · REF-174(흰 면 · 얇은 그림자 · 점선 바닥층).
 * 3단 아이소메트릭 스택: 위 업무 시스템(ERP · 주문 · 정산) / 가운데 전자세금계산서 엔진(Primary) / 아래 고객사 서버(On-Premise) / 맨 아래 점선 바닥.
 * 'Agent' 문구 · 로고 · 브랜드명은 쓰지 않는다(설계서 주석).
 */
const layers = [
  { name: '업무 시스템', desc: 'ERP · 주문 · 정산', icon: 'i-tabler-stack-2', tone: 'plain' },
  { name: '전자세금계산서 엔진', desc: '발행 · 전송 · 보관', icon: 'i-tabler-file-invoice', tone: 'brand' },
  { name: '고객사 서버', desc: 'On-Premise', icon: 'i-tabler-server-2', tone: 'plain' }
]
</script>

<template>
  <IllustStage label="고객사 서버 위에 전자세금계산서 엔진을 설치하고 그 위에서 업무 시스템이 연결되는 3단 구조">
    <div class="absolute inset-0 grid place-items-center">
      <div class="relative h-[88%] w-[46%] -translate-x-[3%] translate-y-[5%]">
        <!-- 점선 바닥층 -->
        <div class="onprem-slab absolute top-[70%] left-0 w-full border-2 border-dashed border-(--ui-border-accented) bg-transparent" />
        <div
          v-for="(l, i) in layers" :key="l.name"
          class="onprem-slab absolute left-0 w-full"
          :class="l.tone === 'brand' ? 'onprem-brand bg-primary text-white' : 'onprem-plain bg-default text-highlighted'"
          :style="{ top: `${-2 + i * 24}%`, zIndex: 10 - i }"
        >
          <div class="flex size-full items-end justify-between px-[8%] pb-[7%]">
            <span class="flex items-center gap-[0.5em]">
              <UIcon :name="l.icon" class="size-[1.6em]" :class="l.tone === 'brand' ? 'text-white' : 'text-accent'" />
              <b class="text-[1.05em] whitespace-nowrap">{{ l.name }}</b>
            </span>
            <span class="text-[0.75em] whitespace-nowrap" :class="l.tone === 'brand' ? 'text-white/80' : 'text-muted'">{{ l.desc }}</span>
          </div>
        </div>
      </div>
    </div>
  </IllustStage>
</template>

<style scoped>
/* 아이소메트릭 판: 정사각 판을 눕혀 돌린 뒤, 두께는 아래쪽으로 겹친 그림자로 표현 */
.onprem-slab {
  aspect-ratio: 1.9;
  border-radius: 1.2em;
  transform: rotateX(60deg) rotateZ(-32deg);
  transform-origin: 50% 50%;
}
.onprem-plain {
  box-shadow: inset 0 0 0 1px var(--ui-border), 0.14em 0.14em 0 #e3e8f0, 0.28em 0.28em 0 #dfe5ee, 0.42em 0.42em 0 #d9e0ea, 0.56em 0.56em 0 #d5dce7, 1.2em 1.6em 2.4em rgb(15 26 51 / 0.12);
}
.onprem-brand {
  box-shadow: 0.14em 0.14em 0 #2152e0, 0.28em 0.28em 0 #1d4bd0, 0.42em 0.42em 0 #1a44c0, 0.56em 0.56em 0 #173db0, 1.2em 1.6em 2.4em rgb(41 98 255 / 0.3);
}
</style>
