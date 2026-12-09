<script setup lang="ts">
const concept = useConcept() // b = Light 메인: 시각물을 어두운 콘솔 패널로
const items = [
  { label: '월 기본료 0원', content: '사용하지 않아도 내야하는 월 기본료는 없습니다.' },
  { label: '연동비 · 도입비 · 유지보수비 · 기술지원비 0원', content: '연동부터 기술 지원까지, API 사용료 외에 추가로 드는 비용은 없습니다.' },
  { label: '필요한 만큼만 내는 종량제', content: '업무량이 늘거나 줄어도, 처리한 건수와 등록한 계좌·카드 수에 맞춰 비용이 정해집니다.' }
]
const reasons = [{ t: '단가', w: 100 }, { t: '개발 환경', w: 50 }, { t: '서비스 범위', w: 17 }]
</script>

<template>
  <SplitFeature id="m02-3" eyebrow="03 비용 경쟁력" :title="['도입 비용은 ZERO', '운영은 경제적으로']" lead="합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다. 비용의 차이를 경험하세요." :items="items" note="파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다." :link="{ label: '요금 안내 보기', to: '/pricing' }">
    <template #note-tag><ConfirmTag label="0원 네 항목 전 상품 적용 여부 운영팀 확인" /></template>
    <template #visual>
      <MeshPanel :tone="concept === 'b' ? 'console' : 'ocean'" class="flex aspect-[6/5] items-center justify-center p-6 sm:p-10">
        <GlassCard class="w-full max-w-[440px] p-6 sm:p-8">
          <p class="text-[17px] font-bold text-highlighted sm:text-[19px]">바로빌을 선택한 이유</p>
          <ol class="mt-6 space-y-4">
            <li v-for="(r, i) in reasons" :key="r.t" class="grid grid-cols-[28px_88px_1fr] items-center gap-2 text-[14px]">
              <span class="grid size-6 place-items-center rounded-full text-[12px] font-bold" :class="i === 0 ? 'bg-primary text-white' : 'bg-elevated text-muted'">{{ i + 1 }}</span>
              <span :class="i === 0 ? 'font-bold text-highlighted' : 'text-toned'">{{ r.t }}</span>
              <span class="h-2.5 rounded-full bg-elevated"><span class="block h-full rounded-full" :class="i === 0 ? 'bg-gradient-to-r from-brand-500 to-sky-400' : 'bg-brand-200 dark:bg-brand-800'" :style="{ width: `${r.w}%` }" /></span>
            </li>
          </ol>
          <p class="mt-6 text-[12px] text-muted">2026년 10월 연동 경험 설문</p>
        </GlassCard>
      </MeshPanel>
    </template>
  </SplitFeature>
</template>
