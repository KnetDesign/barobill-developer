<script setup lang="ts">
/**
 * 1-1 03 카드2 · AI 도구가 문서를 읽는 화면 — 바로빌 API 문서(뒤) + 프롬프트 칸 → 코드가 써지는 모습(앞).
 * 02-2 메인 이미지(문서+터미널 단계 목록)와 같은 그림이 되지 않게 단계 목록 없이 축약. AI 도구 이름·API 호출 장면 없음.
 */
</script>

<template>
  <IllustStage label="AI 도구가 바로빌 API 문서를 읽고 연동 코드를 작성하는 모습">
    <IllustWindow url="바로빌 API 문서" class="absolute top-[7%] left-[5%] h-[66%] w-[66%]">
      <div class="p-[0.9em]">
        <p class="text-[0.5625em] text-muted">문서 발행 · 전자세금계산서</p>
        <p class="mt-[0.2em] text-[0.875em] font-bold text-highlighted">세금계산서 발행</p>
        <div class="mt-[0.6em] flex flex-wrap gap-[0.35em]">
          <span v-for="c in ['OpenAPI', 'Postman', 'llms.txt']" :key="c" class="rounded-[0.35em] px-[0.5em] py-[0.15em] text-[0.5625em] font-semibold ring-1" :class="c === 'llms.txt' ? 'bg-accent-soft text-accent ring-accent-line' : 'text-muted ring-default'">{{ c }}</span>
        </div>
        <IllustLines :widths="[96, 82, 90, 60]" class="mt-[0.8em]" />
      </div>
    </IllustWindow>
    <div class="absolute right-[5%] bottom-[7%] w-[52%] space-y-[0.5em]">
      <div class="illust-float flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.8em] py-[0.6em] ring-1 ring-accent-line">
        <UIcon name="i-lucide-sparkles" class="size-[1.1em] shrink-0 text-accent" />
        <span class="truncate text-[0.6875em] font-semibold text-highlighted">전자세금계산서 발행 코드 작성해 줘</span>
      </div>
      <IllustCodePanel :rows="4" />
    </div>
  </IllustStage>
</template>
