<script setup lang="ts">
/**
 * FAQ 섹션(공통) — 메인 05 · 상품 06 · 서브 페이지가 같이 쓴다. 왼쪽 4열 머리말 / 오른쪽 8열 UAccordion(카드형).
 * 첫 질문만 펼침 · 한 번에 하나 · 접혀도 답은 DOM 유지(GEO). 답이 없는 질문은 '답변 확정 전' + 확인 태그.
 */
withDefaults(defineProps<{ id?: string, eyebrow?: string, title?: string | string[], items: { label: string, content?: string }[], link?: { label: string, to: string }, icon?: string, tone?: 'default' | 'muted' }>(), { id: 'faq-title', title: '자주 묻는 질문', tone: 'muted' })
</script>

<template>
  <section class="bb-section" :class="tone === 'muted' ? 'bg-muted' : 'bg-default'" :aria-labelledby="id" data-section="sub-faq" data-component="BbFaqSection">
    <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-4">
        <BbSectionHeader :id="id" :eyebrow="eyebrow" :title="title" />
        <UButton v-if="link" :to="link.to" :label="link.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="mt-6 px-0" />
      </div>
      <UAccordion
        :items="items.map(i => ({ label: i.label, content: i.content ?? '' }))"
        default-value="0"
        :trailing-icon="icon"
        :unmount-on-hide="false"
        class="lg:col-span-8"
        :ui="{ root: 'flex flex-col gap-3', item: `rounded-xl px-6 border-0 ${tone === 'muted' ? 'bg-default' : 'bg-muted'}`, trigger: 'py-5', body: 'pb-6', trailingIcon: icon === 'i-lucide-plus' ? 'group-data-[state=open]:rotate-45 text-muted' : 'text-muted' }"
      >
        <template #body="{ item }">
          <p v-if="item.content" class="type-body text-toned">{{ item.content }}</p>
          <p v-else class="type-body text-muted">답변 문구 확정 전입니다.<ConfirmTag label="화면설계서에 답변 미작성" /></p>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
