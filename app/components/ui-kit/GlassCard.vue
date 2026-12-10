<script setup lang="ts">
/** 패널 위에 떠 있는 흰 카드 (type1 시각 언어) */
</script>

<template>
  <div class="glass rounded-xl bg-white/90 shadow-[0_24px_48px_-24px_rgba(18,43,112,.45),0_0_0_1px_rgba(255,255,255,.7)_inset] backdrop-blur-md dark:bg-neutral-900/85 dark:shadow-[0_24px_48px_-24px_rgba(0,0,0,.6),0_0_0_1px_rgba(255,255,255,.08)_inset]">
    <slot />
  </div>
</template>
