<script setup lang="ts">
/**
 * [Design Lab 제안 · C안] 02-1 운영 안정성 — 스타일 DNA v0.1 적용
 * 와이어프레임: 다크 면 · 왼쪽 큰 시각 패널(html) · 오른쪽 Nuxt UI Accordion(첫 항목 열림, 하나만).
 * 재료: bb-r-field depth 0 · bb-r-glass · bb-r-edge — 근거 핀 p20·p21·p22. 문구는 A안과 동일.
 */
const pillars = [
  { label: 'AWS 서울 리전 운영', icon: 'i-tabler-cloud-lock', content: '외부에서 함부로 접근할 수 없도록, 서버를 분리된 내부망에 두고 접근을 통제합니다.' },
  { label: '트래픽 분산 처리', icon: 'i-tabler-arrows-split-2', content: '요청이 몰려도 로드밸런서가 API 요청을 여러 서버로 나눠 안정적으로 처리합니다.' },
  { label: '실시간 모니터링', icon: 'i-tabler-activity-heartbeat', content: '이상 징후가 생기면 APM 모니터링으로 감지하고, 담당 채널에 실시간으로 알려 즉시 대응합니다.' },
  { label: '자동 백업', icon: 'i-tabler-database-export', content: '서비스에 영향이 없도록, 트래픽이 적은 시간대에 데이터를 자동으로 백업합니다.' }
]
const accItems = pillars.map((p, i) => ({ label: p.label, content: p.content, value: String(i) }))
const open = ref('0')
const darkAcc = {
  root: 'border-t border-white/15',
  item: 'border-b border-white/15',
  trigger: 'py-5 text-[18px]/[28px] font-bold text-white/60 data-[state=open]:text-white hover:text-white',
  trailingIcon: 'size-5 text-white/60',
  body: 'pb-5 text-[14px]/[20px] text-white/70 md:text-[16px]/[24px]'
}
const title = ['연동 후, 운영은', '바로빌이 함께 합니다']
const lead = '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.'
</script>

<template>
  <section id="m02-1" class="bb-r-type-mix bb-r-field bb-r-grain bb-section scroll-mt-16 text-white" data-depth="0" style="--fx: 18%; --fy: 30%; --glow: .45" aria-labelledby="m02-1-title">
    <div class="bb-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div class="order-2 lg:order-1 lg:col-span-7">
        <div class="bb-r-glass bb-r-edge relative rounded-[28px] p-5 sm:p-8 lg:aspect-[696/640] lg:p-10" aria-label="운영 구성 도식">
          <div class="flex h-full flex-col justify-between gap-6">
            <div class="flex items-center justify-between">
              <span class="text-caption font-semibold tracking-[.08em] text-white/55">OPERATIONS</span>
              <span class="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-caption text-white/70"><span class="size-1.5 rounded-full bg-[#5fd6ff]" />월 약 700만 건 처리</span>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <button
                v-for="(p, i) in pillars" :key="p.label" type="button"
                class="group flex items-start gap-4 rounded-2xl border p-4 text-left transition-colors sm:p-5"
                :class="open === String(i) ? 'border-white/35 bg-white/14' : 'border-white/10 bg-white/[.04] hover:bg-white/8'"
                :aria-pressed="open === String(i)" @click="open = String(i)"
              >
                <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#9fd8ff]"><UIcon :name="p.icon" class="size-6" /></span>
                <span>
                  <b class="block text-body text-white">{{ p.label }}</b>
                  <span class="mt-1 block text-caption text-white/55">{{ ['내부망 분리', '로드밸런서 · 다중 서버', 'APM · 실시간 알림', '정기 자동 백업'][i] }}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="order-1 lg:order-2 lg:col-span-5">
        <SectionHead id="m02-1-title" eyebrow="01 운영 안정성" :title="title" :lead="lead" dark />
        <UAccordion v-model="open" class="mt-8" :items="accItems" :ui="darkAcc" />
      </div>
    </div>
  </section>
</template>
