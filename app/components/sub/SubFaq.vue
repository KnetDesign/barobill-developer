<script setup lang="ts">
/** 서브 페이지 FAQ — 답이 아직 없는 질문은 '답변 확정 전'으로 표시(화면설계서 (제안)·미확정) */
withDefaults(defineProps<{ id?: string, title?: string, items: { label: string, content?: string }[], tone?: 'default' | 'muted' }>(), { id: 'sub-faq-title', title: '자주 묻는 질문', tone: 'muted' })
</script>

<template>
  <section class="bb-section" :class="tone === 'muted' ? 'bg-muted' : 'bg-default'" :aria-labelledby="id" data-section="sub-faq" data-component="SubFaq">
    <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
      <BbSectionHeader :id="id" :title="title" class="lg:col-span-4" />
      <UAccordion
        :items="items.map(i => ({ label: i.label, content: i.content ?? '' }))"
        default-value="0"
        :unmount-on-hide="false"
        class="lg:col-span-8"
        :ui="{ root: 'flex flex-col gap-3', item: `rounded-xl px-6 border-0 ${tone === 'muted' ? 'bg-default' : 'bg-muted'}`, trigger: 'py-5', body: 'pb-6' }"
      >
        <template #body="{ item }">
          <p v-if="item.content" class="type-body text-toned">{{ item.content }}</p>
          <p v-else class="type-body text-muted">답변 문구 확정 전입니다.<ConfirmTag label="화면설계서에 답변 미작성" /></p>
        </template>
      </UAccordion>
    </div>
  </section>
</template>
