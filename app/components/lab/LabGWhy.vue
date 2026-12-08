<script setup lang="ts">
/** WHY 카드 '화면 조각' — 확정 메인 그대로: ① 큰 수치 + 진행 막대 ② 문서 창 + 200 OK ③ 세로 비교 막대 */
defineProps<{ kind: string; metric?: string; label?: string; note?: string }>()
</script>

<template>
  <div class="g-panel grid aspect-[2/1] place-items-center px-6 md:aspect-[6/5]" aria-hidden="true">
    <!-- ① 유지율 -->
    <div v-if="kind === 'stability'" class="w-full max-w-[240px] text-center">
      <p class="l-num text-[56px] font-extrabold leading-none tracking-[-0.04em] text-[var(--l-accent)] md:text-[64px]">{{ metric }}</p>
      <p class="mt-4 text-[14px] font-semibold l-ink">{{ label }}</p>
      <div class="mt-4 h-2 overflow-hidden rounded-full bg-[var(--l-line)]"><span class="block h-full w-[93.3%] rounded-full bg-[var(--l-accent)]" /></div>
      <p class="mt-3 text-[11px] l-ink-3">{{ note }}</p>
    </div>
    <!-- ② 문서 창 -->
    <div v-else-if="kind === 'integration'" class="w-[86%] max-w-[300px] translate-y-[8%]">
      <LabGWindow label="barobill · docs">
        <div class="space-y-3 px-4 pb-4 pt-4">
          <p class="flex gap-2"><span class="g-bar g-k w-11" /><span class="g-bar g-v w-28" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-s w-16" /><span class="g-bar g-c w-24" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-v w-28" /></p>
          <p class="flex gap-2"><span class="g-bar g-k w-10" /><span class="g-bar g-v w-20" /></p>
          <p class="flex justify-end pt-1"><span class="g-ok">200 OK</span></p>
        </div>
      </LabGWindow>
    </div>
    <!-- ③ 비용 비교 -->
    <div v-else class="w-full max-w-[280px]">
      <p class="text-center text-[11px] l-ink-3">기본료 · 도입비 · 유지보수비 비교</p>
      <div class="mt-4 grid h-[140px] grid-cols-3 items-end gap-6 border-b px-2 l-line-strong md:h-[150px]">
        <div class="flex flex-col items-center justify-end gap-1.5"><span class="text-[15px] font-extrabold text-[var(--l-accent)]">0원</span><span class="block h-4 w-full rounded-t-[6px] bg-[var(--l-accent)]" /></div>
        <span class="block h-[78%] rounded-t-[6px] bg-[var(--l-line-strong)] opacity-70" />
        <span class="block h-full rounded-t-[6px] bg-[var(--l-line-strong)] opacity-70" />
      </div>
      <div class="mt-2 grid grid-cols-3 gap-6 px-2 text-center text-[11px]"><span class="font-bold text-[var(--l-accent)]">바로빌</span><span class="l-ink-3">A사</span><span class="l-ink-3">B사</span></div>
    </div>
  </div>
</template>
