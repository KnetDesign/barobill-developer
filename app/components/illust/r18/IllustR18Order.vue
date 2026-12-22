<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 형태: REF-138. 보이는 글자는 '매출 목록'뿐, 나머지는 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
const w = [[52, 22], [44, 26], [58, 20], [40, 24], [50, 22]]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="매출 목록의 한 건이 세금계산서 서식으로 발행된 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 뒤: 매출 목록 -->
      <div class="r3-chip absolute top-[7%] left-[5%] w-[58%] rounded-[1em] bg-white px-[1em] pt-[1.4em] pb-[0.8em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-list-details" class="size-[1.2em] text-[#5b6578]" /><span class="text-[0.9375em] font-semibold text-[#3a4252]">매출 목록</span><i class="sk ml-auto h-[0.9em] w-[2.4em] bg-[#f1f3f7]" /></div>
        <div class="mt-[0.6em] space-y-[0.62em]">
          <div v-for="(r, i) in w" :key="i" class="flex items-center gap-[0.6em]">
            <i class="size-[0.85em] rounded-[0.25em] bg-[#f1f3f7] ring-1 ring-[#e4e8ef]" />
            <i class="h-[0.45em]" :class="i === 2 ? 'sk-b' : 'sk'" :style="{ width: r[0] + '%' }" />
            <i class="sk ml-auto h-[0.45em] bg-[#eef1f5]" :style="{ width: r[1] + '%' }" />
          </div>
        </div>
      </div>
      <!-- 앞: 세금계산서 서식 -->
      <div class="r3-chip absolute right-[6%] bottom-[9%] w-[44%] rounded-[1em] bg-white px-[0.95em] py-[0.85em]">
        <i class="sk-b h-[0.55em] w-[48%] bg-primary" />
        <div class="mt-[0.6em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.6em] bg-[#f1f3f7] p-[0.55em]"><i class="sk h-[0.4em] w-[60%] bg-[#d5dbe5]" /><i class="sk mt-[0.35em] h-[0.4em] w-[85%]" /></div>
          <div class="rounded-[0.6em] bg-[#e8efff] p-[0.55em]"><i class="sk-b h-[0.4em] w-[60%] bg-[#9db8ff]" /><i class="sk-b mt-[0.35em] h-[0.4em] w-[85%]" /></div>
        </div>
        <div class="mt-[0.6em] grid grid-cols-3 gap-[0.4em] border-t border-[#f1f3f7] pt-[0.5em] pr-[1.2em]"><i v-for="k in 3" :key="k" class="sk h-[0.4em]" /></div>
        <span class="r3-tag absolute -right-[0.8em] -bottom-[0.8em] grid size-[2.4em] place-items-center rounded-full text-white ring-[0.22em] ring-white"><UIcon name="i-tabler-check" class="size-[1.3em] [&_path]:stroke-[3]" /></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="./r18.css"></style>
