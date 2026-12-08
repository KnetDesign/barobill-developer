<script setup lang="ts">
/**
 * LNB — 프로젝트가 쓰는 재료 전체 목록. 현재 캔버스 시안이 쓰는 항목은 체크로 표시된다.
 * 맨 아래 '설계서 지정 Nuxt UI'는 화면설계서 'Tailwind 대응' 주석이 지정했지만 아직 구현에 없는 컴포넌트.
 */
import { MAT_GROUPS, type MatKind, materialCatalog, specNuxtUi } from '~/composables/useWorkspace'

const props = defineProps<{ current: Record<MatKind, Set<string>>, selected?: string }>()
const emit = defineEmits<{ select: [key: string] }>()
const q = ref('')
const onlyCurrent = ref(false)
const catalog = materialCatalog()
const usedUi = new Set(catalog.filter(c => c.kind === 'ui').map(c => c.name))
const planned = specNuxtUi().filter(x => !usedUi.has(x.name))
const closed = ref<Record<string, boolean>>({ icon: true, color: true })

const groups = computed(() => MAT_GROUPS.map((g) => {
  const items = catalog
    .filter(c => c.kind === g.kind)
    .filter(c => !q.value || c.name.toLowerCase().includes(q.value.toLowerCase()))
    .map(c => ({ ...c, key: `${c.kind}:${c.name}`, on: props.current[g.kind]?.has(c.name) ?? false }))
    .filter(c => !onlyCurrent.value || c.on)
    .sort((a, b) => Number(b.on) - Number(a.on) || b.uses.length - a.uses.length || a.name.localeCompare(b.name))
  return { ...g, items, onCount: items.filter(i => i.on).length, total: catalog.filter(c => c.kind === g.kind).length }
}))
const plannedShown = computed(() => onlyCurrent.value ? [] : planned.filter(p => !q.value || p.name.toLowerCase().includes(q.value.toLowerCase())))
const label = (kind: MatKind, name: string) => kind === 'icon' ? `${name} 아이콘` : name
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="space-y-3 border-b border-[var(--lab-line)] p-4">
      <label class="flex h-10 items-center gap-2 border border-[var(--lab-line-strong)] px-3 focus-within:border-[var(--lab-ink)]">
        <UIcon name="i-lucide-search" class="size-4 lab-dim" />
        <input v-model="q" type="search" placeholder="재료 찾기" class="w-full bg-transparent text-[14px] outline-none placeholder:text-[var(--lab-dim)]" aria-label="재료 찾기">
      </label>
      <button type="button" class="lab-chip w-full justify-between" :aria-pressed="onlyCurrent" @click="onlyCurrent = !onlyCurrent">
        <span class="flex items-center gap-2"><UIcon name="i-lucide-scan-eye" class="size-4" />현재 시안이 쓰는 것만</span>
        <span class="lab-mono text-[12px]">{{ groups.reduce((n, g) => n + g.onCount, 0) }}</span>
      </button>
    </div>
    <nav class="min-h-0 flex-1 overflow-y-auto pb-10" aria-label="재료 목록">
      <section v-for="g in groups" :key="g.kind" class="border-b border-[var(--lab-line)]">
        <button type="button" class="flex w-full items-center gap-2 px-4 py-3 text-left" :aria-expanded="!closed[g.kind]" @click="closed[g.kind] = !closed[g.kind]">
          <UIcon :name="closed[g.kind] ? 'i-lucide-chevron-right' : 'i-lucide-chevron-down'" class="size-4 lab-dim" />
          <span class="text-[13.5px] font-semibold">{{ g.label }}</span>
          <span class="lab-mono ml-auto text-[12px] lab-dim"><b class="font-medium text-[var(--lab-accent)]">{{ g.onCount }}</b> / {{ g.total }}</span>
        </button>
        <ul v-show="!closed[g.kind]" class="pb-2">
          <li v-for="it in g.items" :key="it.key">
            <button
              type="button" class="group flex w-full items-center gap-2.5 py-[7px] pl-10 pr-4 text-left text-[13.5px] transition-colors hover:bg-[var(--lab-accent-soft)]"
              :class="[it.on ? 'text-[var(--lab-ink)]' : 'text-[var(--lab-dim)]', selected === it.key && '!bg-[var(--lab-accent-soft)]']"
              :aria-current="selected === it.key ? 'true' : undefined" @click="emit('select', it.key)"
            >
              <span class="grid size-4 shrink-0 place-items-center border" :class="it.on ? 'border-[var(--lab-accent)] bg-[var(--lab-accent)] text-white' : 'border-[var(--lab-line-strong)]'">
                <UIcon v-if="it.on" name="i-lucide-check" class="size-3" />
              </span>
              <span class="truncate" :class="g.kind !== 'local' && g.kind !== 'ui' ? 'lab-mono text-[12.5px]' : ''">{{ label(g.kind, it.name) }}</span>
              <span class="lab-mono ml-auto shrink-0 text-[11.5px] lab-dim">{{ it.uses.length }}</span>
            </button>
          </li>
          <li v-if="!g.items.length" class="py-2 pl-10 pr-4 text-[13px] lab-dim">해당 없음</li>
        </ul>
      </section>
      <section v-if="plannedShown.length" class="px-4 pt-5">
        <p class="text-[13.5px] font-semibold">설계서가 지정한 Nuxt UI <span class="lab-mono text-[12px] lab-dim">· 미구현</span></p>
        <p class="lab-cap lab-dim mt-1">화면설계서 'Tailwind 대응' 주석 기준 · 숫자는 언급된 페이지 수</p>
        <ul class="mt-3 flex flex-wrap gap-1.5">
          <li v-for="p in plannedShown" :key="p.name">
            <button type="button" class="lab-badge hover:border-[var(--lab-ink)] hover:text-[var(--lab-ink)]" :class="selected === 'plan:' + p.name && '!border-[var(--lab-accent)] !text-[var(--lab-accent)]'" @click="emit('select', 'plan:' + p.name)">
              {{ p.name }}<span class="lab-mono ml-1.5 lab-dim">{{ p.pages.length }}</span>
            </button>
          </li>
        </ul>
      </section>
    </nav>
  </div>
</template>
