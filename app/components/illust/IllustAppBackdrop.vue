<script setup lang="ts">
/**
 * 흐린 업무 화면 배경(설계서 v64 카드 기획팀 AI 시안 공통) — 왼쪽 메뉴(ERP · 선택 메뉴) + 제목 + 표.
 * 앞에 뜬 카드(IllustPanel)가 주인공이라 이 화면은 옅게(fade) 깔린다. 박스 밖으로 잘려도 된다.
 */
export interface IllustApp {
  brand?: string, menu?: string[], active?: number, title: string, sub?: string, crumb?: string, badge?: string
  tabs?: [string, string?][], tab?: number, cols?: string[], rows?: string[][], hl?: number, fade?: boolean, topbar?: string[]
}
const props = defineProps<{ app: IllustApp }>()
const fade = computed(() => props.app.fade !== false)
</script>

<template>
  <div class="flex overflow-hidden rounded-[1em] bg-default ring-1 ring-default">
    <aside v-if="app.menu" class="w-[22%] shrink-0 border-r border-default bg-muted/40 px-[0.8em] py-[1em]" :class="fade && 'opacity-60'">
      <p class="flex items-center gap-[0.45em] text-[0.6875em] font-bold text-highlighted"><i class="size-[1.3em] rounded-[0.35em] bg-inverted/80" />{{ app.brand ?? 'ERP' }}</p>
      <ul class="mt-[1em] space-y-[0.2em]">
        <li v-for="(m, i) in app.menu" :key="m" class="flex items-center gap-[0.45em] rounded-[0.4em] px-[0.45em] py-[0.35em] text-[0.5625em] whitespace-nowrap" :class="i === app.active ? 'bg-default font-semibold text-highlighted ring-1 ring-default' : 'text-muted'">
          <i class="size-[0.8em] shrink-0 rounded-[0.2em]" :class="i === app.active ? 'bg-primary' : 'bg-accented'" />{{ m }}
        </li>
      </ul>
    </aside>
    <div class="min-w-0 flex-1 px-[1.2em] py-[1em]" :class="fade && 'opacity-55'">
      <p v-if="app.crumb" class="text-[0.5em] text-dimmed">{{ app.crumb }}</p>
      <p class="flex items-center gap-[0.5em] text-[0.9375em] font-bold whitespace-nowrap text-highlighted">{{ app.title }}<span v-if="app.badge" class="rounded-full bg-accent-soft px-[0.7em] py-[0.15em] text-[0.55em] font-semibold text-accent">{{ app.badge }}</span></p>
      <p v-if="app.sub" class="mt-[0.15em] text-[0.5em] text-muted">{{ app.sub }}</p>
      <div v-if="app.tabs" class="mt-[0.7em] flex gap-[0.4em]">
        <span v-for="(t, i) in app.tabs" :key="t[0]" class="rounded-full px-[0.8em] py-[0.25em] text-[0.5em] font-semibold whitespace-nowrap ring-1" :class="i === (app.tab ?? 0) ? 'bg-inverted text-inverted ring-transparent' : 'text-muted ring-default'">{{ t[0] }}<b v-if="t[1]" class="ml-[0.4em] font-normal opacity-70">{{ t[1] }}</b></span>
      </div>
      <table v-if="app.cols" class="mt-[0.8em] w-full text-left text-[0.5em] whitespace-nowrap">
        <thead><tr class="border-b border-default text-dimmed"><th v-for="c in app.cols" :key="c" class="py-[0.5em] pr-[1em] font-medium">{{ c }}</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in app.rows" :key="i" class="border-b border-default" :class="i === app.hl ? 'text-highlighted' : 'text-toned'">
            <td v-for="(c, j) in r" :key="j" class="py-[0.75em] pr-[1em]" :class="j === 0 && 'font-mono'">{{ c }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
