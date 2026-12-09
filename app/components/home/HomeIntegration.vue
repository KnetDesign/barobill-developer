<script setup lang="ts">
const concept = useConcept() // b = Light 메인: 시각물을 어두운 콘솔 패널로
const items = [
  { label: 'AI로 더 빠르게 개발', content: 'AI 도구가 마크다운 원문 · llms.txt · OpenAPI 3.0으로 바로빌 문서를 추측 없이 읽어, 개발 시간을 줄일 수 있습니다.' },
  { label: '구현용이성을 높이는 명료한 문서', content: '연동이 처음이어도, 친절한 가이드와 바로 호출해 볼 수 있는 Playground로 API를 쉽게 이해합니다.' },
  { label: '풍부한 SDK와 18개 언어 예제코드', content: '어떤 언어를 쓰든, 18개 언어 예제 코드를 그대로 가져다 바로 시작합니다.' }
]
const nav = ['시작하기', '문서 발행', '데이터 조회', '메시지 전송', '오류 코드']
</script>

<template>
  <SplitFeature id="m02-2" surface="muted" eyebrow="02 연동 편의성" :title="['AI로 더 빠르게,', '기술지원은 확실하게']" lead="AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다." :items="items" note="연동 개발 중 막히면 전담 엔지니어가 1:1로 도와드립니다." note-icon="i-tabler-headset" :link="{ label: 'API 개발 문서 보기', to: '/docs' }">
    <template #note-tag><ConfirmTag label="'18개 언어'(제안서 9종) · OpenAPI 3.0 · Playground · 전담 엔지니어 확인" /></template>
    <template #visual>
      <MeshPanel :tone="concept === 'b' ? 'console' : 'iris'" class="relative aspect-[6/5]" role="img" aria-label="바로빌 개발자 문서 화면과 AI 코딩 도구 터미널">
        <!-- 브라우저: 개발자 문서 -->
        <GlassCard class="absolute left-[6%] right-[10%] top-[9%] overflow-hidden">
          <div class="flex h-8 items-center gap-1.5 border-b border-default px-3"><i class="size-2 rounded-full bg-[#ff5f57]" /><i class="size-2 rounded-full bg-[#febc2e]" /><i class="size-2 rounded-full bg-[#28c840]" /><span class="ml-3 rounded bg-muted px-2 py-0.5 text-[10px] text-muted">dev.barobill.co.kr/docs</span></div>
          <div class="flex items-center justify-between border-b border-default px-4 py-2.5"><AppLogo :height="13" /><span class="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[10px] font-bold text-white"><UIcon name="i-tabler-sparkles" class="size-3" />AI로 열기</span></div>
          <div class="grid grid-cols-[32%_1fr] gap-4 p-4">
            <ul class="space-y-1.5 text-[11px] text-muted"><li v-for="(n, i) in nav" :key="n" class="flex items-center gap-1.5 rounded px-1.5 py-1" :class="i === 0 && 'bg-brand-50 font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300'"><UIcon name="i-tabler-folder" class="size-3" />{{ n }}</li></ul>
            <div><p class="font-mono text-[10px] text-muted">문서 발행 · 현금영수증</p><b class="mt-1 block text-[15px] text-highlighted">현금영수증 발행</b><p class="mt-2 text-[11px] leading-[17px] text-toned">주문이 완료되면 현금영수증을 발행하고, 국세청 전송 결과를 확인합니다.</p><div class="mt-3 flex gap-1 text-[10px] font-semibold"><span class="rounded bg-primary px-1.5 py-0.5 text-white">Java</span><span class="rounded bg-elevated px-1.5 py-0.5 text-muted">Node.js</span><span class="rounded bg-elevated px-1.5 py-0.5 text-muted">Python</span></div><pre class="mt-2 overflow-hidden rounded-lg bg-[#0b1b47] p-3 font-mono text-[10px] leading-[16px] text-[#c7d6ff]"><span class="text-[#7a8bbd]">// 1. 테스트 인증키 설정</span>
<span class="text-[#7a8bbd]">// 2. 발행 요청 보내기</span>
<span class="text-[#7a8bbd]">// 3. 결과 확인</span> <span class="text-emerald-300">200 OK</span></pre></div>
          </div>
        </GlassCard>
        <!-- 터미널 -->
        <div class="absolute right-[5%] top-[56%] w-[46%] rounded-xl bg-[#0b1b47] p-4 font-mono text-[11px] leading-[20px] text-[#c7d6ff] shadow-[0_24px_48px_-20px_rgba(11,27,71,.7)] sm:text-[12px]">
          <div class="mb-2 flex gap-1.5"><i class="size-2 rounded-full bg-[#ff5f57]" /><i class="size-2 rounded-full bg-[#febc2e]" /><i class="size-2 rounded-full bg-[#28c840]" /></div>
          <p class="tl" style="--d:.2s"><span class="text-[#6d94ff]">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p>
          <p class="tl text-[#8796c4]" style="--d:1.1s">· llms.txt에서 관련 문서를 찾았습니다</p>
          <p class="tl text-[#8796c4]" style="--d:1.9s">· 현금영수증 문서(.md)를 읽었습니다</p>
          <p class="tl" style="--d:2.7s"><span class="text-emerald-400">✓</span> 코드 작성 완료 · 참조 문서 표시<span class="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#c7d6ff] [animation:bb-breathe_1s_steps(2)_infinite]" /></p>
        </div>
        <!-- 고객 인용 -->
        <GlassCard class="absolute bottom-[6%] left-[6%] w-[62%] p-4 sm:p-5">
          <p class="text-[14px] font-bold leading-[22px] text-highlighted sm:text-[16px]">“빠르게 도입하고 운영 전환할 수 있는 서비스”</p>
          <p class="mt-3 flex items-center gap-2 text-[12px]"><span class="grid size-7 place-items-center rounded-full bg-elevated text-muted"><UIcon name="i-tabler-user" class="size-4" /></span><span><b class="block text-default">주식회사 지구하다 김** 차장</b><span class="text-muted">2026년 10월 연동 경험 설문</span></span></p>
        </GlassCard>
      </MeshPanel>
    </template>
  </SplitFeature>
</template>

<style scoped>
:global([data-reveal]:not([data-in])) .tl { opacity: 0; }
:global([data-in]) .tl { animation: bb-type .4s var(--ease-out-soft) both; animation-delay: var(--d); }
</style>
