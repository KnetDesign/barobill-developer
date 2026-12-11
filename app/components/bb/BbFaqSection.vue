<script setup lang="ts">
/**
 * FAQ 섹션(공통) — 메인 05 · 상품 06 · 서브 페이지가 같이 쓴다. 왼쪽 4열 머리말 / 오른쪽 8열 UAccordion(카드형).
 * 답 = content(첫 문장) + 선택 defs(정의 목록·항목별 하위 목록) · list(글머리 목록) · note(덧붙임). 화면설계서 .a 구조.
 * 첫 질문만 펼침 · 한 번에 하나 · 접혀도 답은 DOM 유지(GEO). 답이 없는 질문은 '답변 확정 전' + 확인 태그.
 */
import type { FaqItem } from '~/data/products/types'

withDefaults(defineProps<{ id?: string, eyebrow?: string, title?: string | string[], items: (Omit<FaqItem, 'content'> & { content?: string })[], link?: { label: string, to: string }, icon?: string, tone?: 'default' | 'muted' }>(), { id: 'faq-title', title: '자주 묻는 질문', tone: 'muted' })
</script>

<template>
  <section class="bb-section" :class="tone === 'muted' ? 'bg-muted' : 'bg-default'" :aria-labelledby="id" data-section="sub-faq" data-component="BbFaqSection">
    <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-4">
        <BbSectionHeader :id="id" :eyebrow="eyebrow" :title="title" />
        <UButton v-if="link" :to="link.to" :label="link.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="mt-6 px-0" />
      </div>
      <UAccordion
        :items="items.map(i => ({ ...i, content: i.content ?? '' }))"
        default-value="0"
        :trailing-icon="icon"
        :unmount-on-hide="false"
        class="lg:col-span-8"
        :ui="{ root: 'flex flex-col gap-3', item: `rounded-xl px-6 border-0 ${tone === 'muted' ? 'bg-default' : 'bg-muted'}`, trigger: 'py-5', body: 'pb-6', trailingIcon: icon === 'i-lucide-plus' ? 'group-data-[state=open]:rotate-45 text-muted' : 'text-muted' }"
      >
        <template #body="{ item }">
          <div v-if="item.content" class="space-y-3 type-body text-toned">
            <p>{{ item.content }}</p>
            <dl v-if="item.defs?.length" class="space-y-3">
              <div v-for="d in item.defs" :key="d.term">
                <dt class="font-semibold text-highlighted">{{ d.term }}</dt>
                <dd>
                  {{ d.desc }}
                  <ul v-if="d.list?.length" class="mt-1 list-disc space-y-1 ps-5">
                    <li v-for="li in d.list" :key="li">{{ li }}</li>
                  </ul>
                </dd>
              </div>
            </dl>
            <ul v-if="item.list?.length" class="list-disc space-y-1 ps-5">
              <li v-for="li in item.list" :key="li">{{ li }}</li>
            </ul>
            <p v-if="item.note" class="text-muted">{{ item.note }}</p>
          </div>
          <p v-else class="type-body text-muted">답변 문구 확정 전입니다.<ConfirmTag label="화면설계서에 답변 미작성" /></p>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
