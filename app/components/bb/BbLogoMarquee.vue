<script setup lang="ts">
/**
 * 고객사 로고 띠(공통).
 * layout=marquee(시안 A): 오른쪽→왼쪽 한 줄 무한 반복, 로고 1개당 5초(16개면 80초), 멈춤 없음,
 *   로고 높이 26 · 간격 88 · 띠 양 끝 8% 페이드(알파 마스크라 Light/Dark·면 색과 무관).
 *   동작 줄이기(prefers-reduced-motion)면 흐름을 멈추고 줄바꿈 정지 배치로 보여 준다.
 * layout=grid(시안 B): 2줄 × 6 정지, 회색조.
 * items: 로고 이미지가 없으면 워드마크 텍스트로 대체(고객사 로고 사용 동의 전).
 * Figma: Bb/LogoMarquee — Layout=Marquee|Grid
 */
type LogoItem = string | { name: string, src?: string }
const props = withDefaults(defineProps<{ items: LogoItem[], layout?: 'marquee' | 'grid', secondsPerItem?: number, label?: string }>(), {
  layout: 'marquee', secondsPerItem: 5, label: '이용 고객사'
})
const logos = computed(() => props.items.map(i => typeof i === 'string' ? { name: i } : i))
const duration = computed(() => `${logos.value.length * props.secondsPerItem}s`)
</script>

<template>
  <div data-component="BbLogoMarquee" :data-layout="layout">
    <!-- 시안 A: 흐르는 한 줄 -->
    <div v-if="layout === 'marquee'" class="bb-logo-marquee overflow-hidden">
      <div class="bb-logo-track flex w-max" :style="{ '--bb-marquee-duration': duration }">
        <ul v-for="copy in 2" :key="copy" class="bb-logo-set flex shrink-0 items-center gap-[88px] pr-[88px]" :aria-label="copy === 1 ? label : undefined" :aria-hidden="copy === 2 || undefined">
          <li v-for="l in logos" :key="l.name" class="flex h-[26px] shrink-0 items-center">
            <img v-if="l.src" :src="l.src" :alt="copy === 1 ? l.name : ''" class="h-[26px] w-auto opacity-60 grayscale dark:invert">
            <span v-else class="text-[17px]/[26px] font-bold tracking-[-0.01em] whitespace-nowrap text-neutral-400 dark:text-neutral-500">{{ l.name }}</span>
          </li>
        </ul>
      </div>
    </div>
    <!-- 시안 B: 정지 2줄 × 6 -->
    <ul v-else class="grid grid-cols-3 gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-6" :aria-label="label">
      <li v-for="l in logos" :key="l.name" class="flex h-10 items-center justify-center">
        <img v-if="l.src" :src="l.src" :alt="l.name" class="h-[26px] w-auto opacity-60 grayscale dark:invert">
        <span v-else class="text-[15px] font-bold tracking-[-0.01em] text-neutral-400 dark:text-neutral-500">{{ l.name }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.bb-logo-marquee {
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
}
.bb-logo-track { animation: bb-marquee var(--bb-marquee-duration) linear infinite; }
/* 동작 줄이기: 흐름 정지, 한 세트만 줄바꿈 배치 */
@media (prefers-reduced-motion: reduce) {
  .bb-logo-marquee { -webkit-mask-image: none; mask-image: none; }
  .bb-logo-track { animation: none !important; width: 100%; }
  .bb-logo-set { flex: 1 1 100%; flex-wrap: wrap; justify-content: center; gap: 24px 56px; padding-right: 0; }
  .bb-logo-set[aria-hidden] { display: none; }
}
</style>
