<script setup lang="ts">
/** 8-2. 탈퇴 (SSO) — 무엇이 사라지는지 먼저 보여 주고 확인 후 처리. 미확정 항목은 확인 태그. 시안: 실제 탈퇴 동작 없음. */
useSeoMeta({ title: '개발자센터 탈퇴 · 바로빌 개발자센터' })
const items = [
  { t: '테스트 · 운영 인증키를 더 쓸 수 없습니다' },
  { t: '남은 충전 포인트 처리', review: '처리 기준 확정 전' },
  { t: '연결된 회원사는 자동으로 정리되지 않습니다. 회원사 탈회는 바로빌에 신청합니다.' },
  { t: '바로빌 계정(SSO)까지 함께 탈퇴되는지', review: 'SSO 정책 확정 전' }
]
</script>

<template>
  <div data-page="leave" class="bg-muted">
    <div class="bb-container max-w-2xl py-10 lg:py-16">
      <UBreadcrumb :items="[{ label: '계정 설정' }, { label: '탈퇴' }]" />
      <div class="mt-8 rounded-2xl bg-default p-6 sm:p-8">
        <h1 class="type-h1 text-highlighted">개발자센터 탈퇴</h1>
        <p class="type-body mt-3 text-toned">탈퇴하기 전에 아래 내용을 확인해 주세요.</p>
        <UAlert class="mt-6" color="error" variant="subtle" icon="i-tabler-alert-triangle" title="탈퇴하면">
          <template #description>
            <ul class="mt-2 space-y-1.5">
              <li v-for="i in items" :key="i.t" class="type-small">· {{ i.t }}<ConfirmTag v-if="i.review" :label="i.review" /></li>
            </ul>
          </template>
        </UAlert>
        <UFormField label="탈퇴하는 이유 (선택)" class="mt-6"><USelect placeholder="선택하세요" :items="[]" class="w-full" /></UFormField>
        <UCheckbox label="위 내용을 확인했고, 탈퇴에 동의합니다" class="mt-6" />
        <div class="mt-8 flex justify-end gap-3">
          <UButton label="취소" color="neutral" variant="outline" size="lg" />
          <UButton label="탈퇴하기" color="error" size="lg" />
        </div>
      </div>
    </div>
  </div>
</template>
