<script setup lang="ts">
/** 기능 섹션 그래픽 패널 바탕(328 시안): 627×640 · r20 · 옅은 블루그레이 그라데이션(#e9eef5→#d5deeb). 다크는 같은 방향의 어두운 면 */
</script>

<template>
  <div class="relative flex min-h-[300px] w-full sm:aspect-[4/3] items-center justify-center overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,#e9eef5_0%,#d5deeb_100%)] px-5 py-8 sm:p-8 lg:aspect-[627/640] dark:bg-[linear-gradient(160deg,#1a2232_0%,#101724_100%)]" data-component="GraphicPanel">
    <slot />
  </div>
</template>
