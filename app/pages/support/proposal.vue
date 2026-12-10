<script setup lang="ts">
/** 7-3. 제안서 다운로드 — 화면설계서 p-proposal. 목차는 실제 제안서 확정 후 그대로 옮김(지어내지 않음). */
useSeoMeta({ title: '제안서 다운로드 · 바로빌 개발자센터' })
</script>

<template>
  <div data-page="proposal" class="bg-muted">
    <div class="bb-container grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div class="lg:col-span-6">
        <UBreadcrumb :items="[{ label: '고객지원·리소스' }, { label: '제안서 다운로드' }]" />
        <h1 class="type-display mt-8 text-highlighted">내부 검토에 쓸<br>바로빌 API 제안서</h1>
        <p class="type-lead mt-5 text-toned">도입을 결재받을 때 필요한 내용을 한 문서로 정리했습니다.<ConfirmTag label="문구 (제안)" /></p>
        <div class="mt-10 grid gap-6 sm:grid-cols-[192px_1fr]">
          <BbImageBox caption="제안서 표지 (파일 확정 후)" icon="i-tabler-file-text" ratio="aspect-[3/4]" class="bg-default" />
          <div>
            <p class="type-title text-highlighted">담긴 내용</p>
            <p class="type-small mt-2 text-muted">실제 제안서 목차를 확정 후 그대로 옮깁니다.<ConfirmTag label="제안서 파일 확정 전" /></p>
          </div>
        </div>
      </div>
      <form class="self-start rounded-2xl bg-default p-6 sm:p-8 lg:col-span-5 lg:col-start-8" data-component="ProposalForm" @submit.prevent>
        <div class="grid gap-5">
          <UFormField label="회사명" required><UInput placeholder="회사 이름" class="w-full" /></UFormField>
          <UFormField label="이름" required><UInput placeholder="이름" class="w-full" /></UFormField>
          <UFormField label="이메일" required help="이 주소로 제안서를 보냅니다"><UInput type="email" placeholder="name@company.com" class="w-full" /></UFormField>
        </div>
        <div class="mt-6 space-y-3 rounded-lg bg-muted px-4 py-3">
          <div class="flex items-center justify-between gap-3"><UCheckbox label="개인정보 수집 · 이용에 동의합니다 (필수)" /><UButton label="내용 보기" variant="link" color="neutral" size="sm" /></div>
          <UCheckbox label="바로빌 소식 받기 (선택)" />
        </div>
        <UButton type="submit" label="제안서 받기" size="xl" block class="mt-6" />
      </form>
    </div>
  </div>
</template>
