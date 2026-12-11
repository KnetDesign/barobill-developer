<script setup lang="ts">
/** 상품/이미지 박스 일러스트 모음 — 검토 전용(운영 제외). 실제 박스와 같은 바탕·비율로 Light/Dark 확인 */
import type { Component } from 'vue'
import { IllustTaxHero, IllustOrderIssue, IllustMonthlyBatch, IllustPartnerApprove, IllustEmbed, IllustResell, IllustAiDocs, IllustSecurity, IllustOnprem, IllustResellFlow, IllustAccountingData } from '#components'

definePageMeta({ layout: 'default' })
useHead({ title: '이미지 박스 일러스트 · BAROBILL Design Studio' })

const items: { id: string, name: string, where: string, ref?: string, comp: Component, surface?: 'brand' }[] = [
  { id: 'tax-hero', name: 'IllustTaxHero', where: '1-1 전자세금계산서 · Hero (예시 B)', ref: 'REF-094', comp: IllustTaxHero },
  { id: 'order', name: 'IllustOrderIssue', where: '1-1 · 02 카드1 주문·청구 시 바로 발행', ref: 'REF-088', comp: IllustOrderIssue },
  { id: 'monthly', name: 'IllustMonthlyBatch', where: '1-1 · 02 카드2 월말 일괄 발행', ref: 'REF-089', comp: IllustMonthlyBatch },
  { id: 'partner', name: 'IllustPartnerApprove', where: '1-1 · 02 카드3 제휴 정산(역발행)', ref: 'REF-090', comp: IllustPartnerApprove },
  { id: 'embed', name: 'IllustEmbed', where: '1-1 · 02 카드4 자사 서비스에 넣기', ref: 'REF-091', comp: IllustEmbed },
  { id: 'resell', name: 'IllustResell', where: '1-1 · 02 카드5 재판매·리셀', ref: 'REF-092', comp: IllustResell },
  { id: 'ai-docs', name: 'IllustAiDocs', where: '1-1 · 03 보안 섹션 카드2 (브랜드 다크 면)', ref: 'REF-087', comp: IllustAiDocs, surface: 'brand' },
  { id: 'security', name: 'IllustSecurity', where: '1-1 · 03 보안 섹션 카드3 (브랜드 다크 면)', ref: 'REF-086', comp: IllustSecurity, surface: 'brand' },
  { id: 'onprem', name: 'IllustOnprem', where: '1-13 구축형 · Hero 구성도 축소판', comp: IllustOnprem },
  { id: 'resell-flow', name: 'IllustResellFlow', where: '솔루션 · 재판매 Hero 수익 구조', comp: IllustResellFlow },
  { id: 'accounting', name: 'IllustAccountingData', where: '솔루션 · 회계 데이터 Hero', comp: IllustAccountingData }
]
</script>

<template>
  <div class="bb-container py-12">
    <p class="type-eyebrow text-accent">IMAGE BOX ILLUSTRATIONS</p>
    <h1 class="type-h1 mt-3 text-highlighted">상품/이미지 박스 일러스트</h1>
    <p class="type-body mt-3 max-w-[720px] text-toned">화면설계서 예시 B(백엔드 패널 뒤 + 문서 앞)와 메인 02 카드의 시각 언어를 하나로 맞춘 세트입니다. 메인 02 카드처럼 평면 · 1px 선 · 여백 위주로 정리했고, 회색조 + Primary 1색에 가상 예시 데이터로 화면을 채웠습니다. 그림 자체 바탕은 없고 박스 바탕을 그대로 씁니다.</p>
    <ul class="mt-10 grid gap-8 md:grid-cols-2">
      <li v-for="it in items" :id="it.id" :key="it.id" :data-illust="it.id">
        <div class="overflow-hidden rounded-2xl" :class="it.surface === 'brand' ? 'bb-surface-dark bg-brand-surface-raised' : 'bg-muted'">
          <div class="aspect-[16/10]"><component :is="it.comp" /></div>
        </div>
        <p class="type-small mt-3 font-semibold text-highlighted">{{ it.where }}</p>
        <p class="type-caption text-muted"><code class="font-mono">{{ it.name }}</code><template v-if="it.ref"> · 구성 참고 {{ it.ref }}</template></p>
      </li>
    </ul>
  </div>
</template>
