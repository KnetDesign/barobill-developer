<script setup lang="ts">
/**
 * 문구 대조 — 화면설계서 목업 문구 ↔ 구현 문구(app/data/content/main.json).
 * 다른 곳은 화면이 아니라 설계서(또는 문구 데이터)에서 먼저 고친다. 생성: scripts/lab/copy-check.py
 */
import check from '~/data/lab/copy-check.json'

type Row = { s: 'match' | 'differ' | 'missing' | 'extra', w?: string, i?: string, r?: number }
type Entry = { rows: Row[], count: Record<Row['s'], number> }
const props = defineProps<{ specId: string, concept: 'a' | 'b' }>()
const data = check.sections as Record<string, Partial<Record<'a' | 'b', Entry>>>
const entry = computed(() => data[props.specId]?.[props.concept])
const open = ref(false)
const KIND: Record<Row['s'], { label: string, tone: string, hint: string }> = {
  differ: { label: '다름', tone: 'warn', hint: '설계서와 구현 문구가 조금 다릅니다. 어느 쪽이 맞는지 정해 주세요.' },
  missing: { label: '구현에 없음', tone: 'warn', hint: '설계서에는 있는데 화면에 없습니다. 의도적으로 뺀 것인지 확인이 필요합니다.' },
  extra: { label: '설계서에 없음', tone: '', hint: '화면에만 있는 문구입니다. 유지하려면 설계서에 먼저 적어 둡니다.' },
  match: { label: '일치', tone: 'accent', hint: '' }
}
const issues = computed(() => (entry.value?.rows ?? []).filter(r => r.s !== 'match'))
const need = computed(() => (entry.value?.count.differ ?? 0) + (entry.value?.count.missing ?? 0))
const total = computed(() => entry.value ? entry.value.rows.filter(r => r.s !== 'extra').length : 0)
</script>

<template>
  <section v-if="entry" class="mb-6 border border-[var(--lab-line)]">
    <button type="button" class="flex w-full items-center gap-3 px-4 py-3 text-left" :aria-expanded="open" @click="open = !open">
      <span class="shrink-0 whitespace-nowrap text-[13px] font-semibold">문구 대조</span>
      <span class="lab-mono lab-cap lab-mute">설계서 {{ total }}줄 중 일치 {{ entry.count.match }}</span>
      <span v-if="need" class="lab-badge ml-auto" data-tone="warn">확인 {{ need }}</span>
      <span v-else class="lab-badge ml-auto" data-tone="accent">설계서 문구 모두 반영</span>
      <UIcon :name="open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="lab-dim size-4 shrink-0" />
    </button>
    <div v-if="open" class="border-t border-[var(--lab-line)] px-4 py-3">
      <p v-if="!issues.length" class="lab-cap lab-mute">설계서 목업의 문구가 구현에 모두 들어 있습니다.</p>
      <template v-for="k in (['differ', 'missing', 'extra'] as const)" :key="k">
        <div v-if="entry.count[k]" class="mb-4 last:mb-0">
          <p class="flex items-center gap-2"><span class="lab-badge" :data-tone="KIND[k].tone || undefined">{{ KIND[k].label }} · {{ entry.count[k] }}</span></p>
          <p class="lab-cap lab-dim mt-1.5">{{ KIND[k].hint }}</p>
          <ul class="mt-2 space-y-2">
            <li v-for="(r, i) in issues.filter(x => x.s === k)" :key="i" class="lab-cap">
              <template v-if="k === 'differ'">
                <p><span class="lab-dim mr-1.5">설계</span>{{ r.w }}</p>
                <p><span class="lab-dim mr-1.5">구현</span>{{ r.i }}</p>
              </template>
              <p v-else-if="k === 'missing'">{{ r.w }}</p>
              <p v-else>{{ r.i }}</p>
            </li>
          </ul>
        </div>
      </template>
      <p class="lab-cap lab-dim mt-3 border-t border-[var(--lab-line)] pt-3">공백·문장부호는 무시하고 비교합니다 · 목업 안의 자리표시 글자(예: 도식 이름)도 섞여 있을 수 있습니다</p>
    </div>
  </section>
</template>
