<script setup lang="ts">
const concept = useConcept() // b = Light 메인: 시각물을 어두운 콘솔 패널로
const items = [
  { label: 'AWS 서울 리전 운영', content: '외부에서 함부로 접근할 수 없도록, 서버를 분리된 내부망에 두고 접근을 통제합니다.' },
  { label: '트래픽 분산 처리', content: '요청이 몰려도 로드밸런서가 API 요청을 여러 서버로 나눠 안정적으로 처리합니다.' },
  { label: '실시간 모니터링', content: '이상 징후가 생기면 APM 모니터링으로 감지하고, 담당 채널에 실시간으로 알려 즉시 대응합니다.' },
  { label: '자동 백업', content: '서비스에 영향이 없도록, 트래픽이 적은 시간대에 데이터를 자동으로 백업합니다.' }
]
const subs = [
  { t: '트래픽 분산 처리', d: '로드밸런서 분산', icon: 'i-tabler-arrows-split-2' },
  { t: '실시간 모니터링', d: 'APM 실시간 알림', icon: 'i-tabler-device-desktop-analytics' },
  { t: '자동 백업', d: 'DB 정기 자동 백업', icon: 'i-tabler-database-export' }
]
</script>

<template>
  <SplitFeature id="m02-1" eyebrow="01 운영 안정성" :title="['연동 후, 운영은', '바로빌이 함께 합니다']" lead="매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다." :items="items">
    <template #visual>
      <MeshPanel :tone="concept === 'b' ? 'console' : 'sky'" class="flex aspect-[6/5] flex-col items-center justify-center px-6 py-10 sm:px-10" role="img" aria-label="AWS 서울 리전 운영 아래 트래픽 분산·실시간 모니터링·자동 백업 구성">
        <GlassCard class="flex w-full max-w-[340px] items-center gap-4 px-5 py-5">
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300"><UIcon name="i-tabler-cloud-lock" class="size-6" /></span>
          <span><b class="block text-[17px] text-highlighted">AWS 서울 리전 운영</b><span class="text-[13px] text-muted">내부망 분리 · 접근 통제</span></span>
        </GlassCard>
        <svg class="hidden h-14 w-full max-w-[520px] sm:block" viewBox="0 0 520 56" fill="none" aria-hidden="true"><path d="M260 0V28 M88 56V28H432V56 M260 28V56" stroke="#2962ff" stroke-opacity=".55" stroke-width="1.5" /></svg>
        <div class="mt-4 grid w-full grid-cols-3 gap-3 sm:mt-0 sm:gap-4">
          <GlassCard v-for="s in subs" :key="s.t" class="flex flex-col gap-3 p-4 sm:p-5">
            <span class="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300"><UIcon :name="s.icon" class="size-5" /></span>
            <span><b class="block text-[14px] leading-5 text-highlighted sm:text-[15px]">{{ s.t }}</b><span class="mt-0.5 block text-[12px] text-muted">{{ s.d }}</span></span>
          </GlassCard>
        </div>
      </MeshPanel>
    </template>
  </SplitFeature>
</template>
