<script setup lang="ts">
/** 인스펙터 — 설계 기준(화면설계서 주석) · 사용 재료 · 판정(채택/비채택/보류 + 사유) */
import type { SpecSection, WsSection, WsVariant } from '~/utils/workspace'
import { MAT_GROUPS, VERDICTS, nuxtUiDoc, type MatKind, type Verdict, type WsPick } from '~/composables/useWorkspace'

type Detail = { kind: MatKind | 'plan', name: string, pages: string[], uses: { sec: string, no: string, secName: string, v: string, label: string }[] }
defineProps<{
  pageName: string, section: WsSection, variant?: WsVariant, isAll: boolean, ready: boolean,
  spec?: SpecSection, specConcept?: 'a' | 'b', mats: Record<MatKind, Set<string>>, matDetail?: Detail, pick?: WsPick, copied: boolean
}>()
const emit = defineEmits<{ 'verdict': [v: Verdict], 'save-memo': [], 'copy': [], 'close-mat': [], 'select-mat': [k: string] }>()
const tab = defineModel<'spec' | 'mat' | 'verdict'>('tab', { required: true })
const memo = defineModel<string>('memo', { required: true })
const tabs = [{ id: 'spec', label: '설계 기준' }, { id: 'mat', label: '사용 재료' }, { id: 'verdict', label: '판정' }] as const
const recipePreview: Record<string, string> = {
  'bb-r-field': 'bb-r-field', 'bb-r-glass': 'bb-r-field', 'bb-r-glass-light': 'bb-r-soft', 'bb-r-edge': 'bb-r-field', 'bb-r-soft': 'bb-r-soft', 'bb-r-grain': 'bb-r-field', 'bb-r-figure': 'bb-r-soft'
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <div class="shrink-0 border-b border-[var(--lab-line)] px-5 pb-0 pt-4">
      <p class="lab-mono lab-cap lab-dim">{{ pageName }} · {{ isAll ? '전체 조합' : section.no }}</p>
      <p class="mt-1 text-[16px] font-semibold leading-snug">{{ isAll ? '메인 전체' : section.name }}<span v-if="!isAll && variant" class="lab-mute"> · {{ variant.label }}</span></p>
      <div class="lab-tabs mt-2 !gap-5" role="tablist">
        <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="tab === t.id" @click="tab = t.id">{{ t.label }}</button>
      </div>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto px-5 py-5">
      <!-- 설계 기준 -->
      <template v-if="tab === 'spec'">
        <p v-if="variant?.id === 'c'" class="lab-cap mb-4 border border-[var(--lab-accent)] px-3 py-2 text-[var(--lab-accent)]">C안은 제안입니다. 컨셉 A판의 목적·우선순위를 기준으로 시각 재료만 바꿨습니다(문구·구조 동일). 영문은 Inter, 한글은 Pretendard로 섞어 쓰는 실험도 함께 들어 있습니다.</p>
        <p v-if="isAll" class="lab-small lab-mute">섹션을 하나 고르면 그 섹션의 기획 의도와 동작 명세가 보입니다.</p>
        <template v-else>
          <LabWsCopy :spec-id="section.specId" :concept="variant?.concept ?? specConcept ?? 'a'" />
          <LabWsSpec :section="spec" :concept="specConcept" />
        </template>
        <p class="lab-cap lab-dim mt-6">출처 · docs/wireframe/source.html (11-21 반응형 2차 사본). 최신 Artifact 링크는 접근되지 않아 로컬 사본 기준입니다.</p>
      </template>

      <!-- 사용 재료 -->
      <template v-else-if="tab === 'mat'">
        <div v-if="matDetail" class="mb-6 border border-[var(--lab-line-strong)] p-4">
          <div class="flex items-start gap-2">
            <div class="min-w-0">
              <p class="lab-mono lab-cap lab-dim">{{ matDetail.kind === 'plan' ? '설계서 지정 · 미구현' : MAT_GROUPS.find(g => g.kind === matDetail!.kind)?.label }}</p>
              <p class="mt-1 break-all text-[16px] font-semibold">{{ matDetail.name }}</p>
            </div>
            <button type="button" class="ml-auto grid size-7 shrink-0 place-items-center lab-mute hover:text-[var(--lab-ink)]" aria-label="닫기" @click="emit('close-mat')"><UIcon name="i-lucide-x" class="size-4" /></button>
          </div>
          <p v-if="matDetail.name === 'bb-r-type-mix'" class="bb-r-type-mix mt-3 text-[20px] font-semibold leading-snug">SINCE 2009 · 바로빌 API<br><span class="text-[14px] font-normal lab-mute">POST /tax-invoice · 월 약 700만 건</span></p>
          <div v-else-if="matDetail.kind === 'recipe'" class="mt-3 h-16" :class="[recipePreview[matDetail.name], matDetail.name]" />
          <p v-if="matDetail.kind === 'typo'" class="mt-3 truncate" :class="matDetail.name">기술의 연결</p>
          <a v-if="matDetail.kind === 'ui' || matDetail.kind === 'plan'" :href="nuxtUiDoc(matDetail.name)" target="_blank" rel="noopener" class="lab-small mt-3 inline-flex items-center gap-1 text-[var(--lab-accent)] underline underline-offset-4">Nuxt UI 문서<UIcon name="i-lucide-arrow-up-right" class="size-3.5" /></a>
          <template v-if="matDetail.kind === 'plan'">
            <p class="lab-cap lab-mute mt-3">언급된 페이지</p>
            <p class="lab-mono lab-cap mt-1">{{ matDetail.pages.join(' · ') }}</p>
          </template>
          <template v-else>
            <p class="lab-cap lab-mute mt-3">메인에서 쓰는 곳 · {{ matDetail.uses.length }}</p>
            <ul class="mt-1.5 space-y-1">
              <li v-for="u in matDetail.uses" :key="u.sec + u.v" class="lab-small"><span class="lab-mono lab-dim mr-2">{{ u.no }}</span>{{ u.secName }} <span class="lab-mute">· {{ u.label }}</span></li>
            </ul>
          </template>
        </div>
        <p v-if="!ready" class="lab-small lab-mute">구현된 시안이 없어 재료가 없습니다.</p>
        <div v-else class="space-y-5">
          <section v-for="g in MAT_GROUPS" :key="g.kind">
            <template v-if="mats[g.kind].size">
              <p class="flex items-baseline gap-2 text-[13px] font-semibold">{{ g.label }}<span class="lab-mono lab-dim text-[12px]">{{ mats[g.kind].size }}</span></p>
              <ul class="mt-2 flex flex-wrap gap-1.5">
                <li v-for="m in [...mats[g.kind]].sort()" :key="m">
                  <button type="button" class="lab-badge hover:border-[var(--lab-ink)] hover:text-[var(--lab-ink)]" :class="g.kind !== 'ui' && g.kind !== 'local' && 'lab-mono !text-[11.5px]'" @click="emit('select-mat', `${g.kind}:${m}`)">{{ m }}</button>
                </li>
              </ul>
            </template>
          </section>
          <p class="lab-cap lab-dim">템플릿 정적 분석(scripts/lab/scan-materials.mjs) 기준 · 하위 컴포넌트 재료 포함 · v-if 컨셉 분기 반영</p>
        </div>
      </template>

      <!-- 판정 -->
      <template v-else>
        <p v-if="isAll || !variant" class="lab-small lab-mute">섹션과 시안을 하나 고르면 판정할 수 있습니다.</p>
        <template v-else>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="vd in VERDICTS" :key="vd.id" type="button" class="flex h-11 items-center justify-center gap-1.5 border text-[14px] font-semibold"
              :class="pick?.verdict === vd.id ? (vd.id === 'adopt' ? 'border-[var(--lab-accent)] bg-[var(--lab-accent)] text-white' : 'border-[var(--lab-tag-bg)] bg-[var(--lab-tag-bg)] text-[var(--lab-tag-ink)]') : 'border-[var(--lab-line-strong)] hover:border-[var(--lab-ink)]'"
              :aria-pressed="pick?.verdict === vd.id" @click="emit('verdict', vd.id)"
            >
              <UIcon :name="vd.icon" class="size-4" />{{ vd.label }}
            </button>
          </div>
          <p class="lab-cap lab-dim mt-2">섹션당 채택은 하나 — 다른 시안을 채택하면 기존 채택은 보류로 바뀝니다.</p>
          <label for="ws-memo" class="mt-6 block text-[13px] font-semibold">사유 · 메모</label>
          <textarea id="ws-memo" v-model="memo" rows="5" class="mt-2 w-full resize-y border border-[var(--lab-line-strong)] bg-transparent p-3 text-[14px] leading-relaxed outline-none focus:border-[var(--lab-ink)]" placeholder="예: 판 그래픽은 좋은데 히어로 높이가 첫 화면을 넘음" @blur="emit('save-memo')" />
          <button type="button" class="lab-btn mt-2 w-full" data-variant="ghost" @click="emit('save-memo')">메모 저장</button>
          <p v-if="pick" class="lab-mono lab-cap lab-dim mt-3">{{ pick.at }} 저장</p>
        </template>
        <div class="mt-8 border-t border-[var(--lab-line)] pt-5">
          <p class="lab-small lab-mute">판정 전체를 텍스트로 복사해 Claude 대화창에 붙이면 확정 기록(DECISIONS)과 다음 시안에 반영합니다.</p>
          <button type="button" class="lab-btn mt-3 w-full" @click="emit('copy')"><UIcon :name="copied ? 'i-lucide-check' : 'i-lucide-copy'" class="size-4" />{{ copied ? '복사했습니다' : '판정 복사' }}</button>
          <NuxtLink to="/lab/picks" class="lab-btn mt-2 w-full" data-variant="ghost"><UIcon name="i-lucide-archive" class="size-4" />채택함 열기</NuxtLink>
        </div>
      </template>
    </div>
  </div>
</template>
