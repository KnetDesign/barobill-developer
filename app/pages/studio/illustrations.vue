<script setup lang="ts">
import { r2Cards } from '~/data/illustR2'
import { r3Tax, r3Cards, r3Common } from '~/data/illustR3'
/** 상품/이미지 박스 일러스트 모음 — 검토 전용(운영 제외). 실제 박스와 같은 바탕·비율로 확인. ?p=1-2 처럼 상품 지정 가능 */
import type { Component } from 'vue'
import { IllustTaxHero, IllustOrderIssue, IllustMonthlyBatch, IllustPartnerApprove, IllustEmbed, IllustResell, IllustAiDocs, IllustSecurity, IllustOnprem, IllustResellFlow, IllustAccountingData, IllustHubTiles, IllustPartnerFlow, IllustSaasWidgets, IllustOnpremDiagram, IllustR2TaxOrder, IllustR2TaxBatch, IllustR2TaxReverse, IllustR2Embed, IllustR2Resell, IllustR3TaxHero, IllustR4HeroA, IllustR4HeroB, IllustR4HeroC, IllustR5HeroD, IllustR5HeroE, IllustR5HeroF, IllustR6HeroD, IllustR6HeroE, IllustR6HeroF, IllustR7HeroG, IllustR7HeroH, IllustR7HeroI, IllustR8TaxHero, IllustR9TaxLaptop, IllustR10Order, IllustR10Batch, IllustR10Reverse, IllustR10Embed, IllustR10Resell, IllustR11Order, IllustR11Batch, IllustR11Reverse, IllustR11Embed, IllustR11Resell, IllustR12Order, IllustR12Batch, IllustR12Reverse, IllustR12Embed, IllustR12Resell, IllustR13Order, IllustR13Batch, IllustR13Reverse, IllustR13Embed, IllustR13Resell, IllustR14Order, IllustR14Batch, IllustR14Reverse, IllustR14Embed, IllustR14Resell, IllustR15Order, IllustR15Batch, IllustR15Reverse, IllustR15Embed, IllustR15Resell, IllustR16Order, IllustR16Batch, IllustR16Reverse, IllustR16Embed, IllustR16Resell, IllustR17Order, IllustR17Batch, IllustR17Reverse, IllustR17Embed, IllustR17Resell, IllustR18Order, IllustR18Batch, IllustR18Reverse, IllustR18Embed, IllustR18Resell, IllustR19Order, IllustR19Batch, IllustR19Reverse, IllustR19Embed, IllustR19Resell, IllustR20Order, IllustR20Batch, IllustR20Reverse, IllustR20Embed, IllustR20Resell, IllustR21CashOrder, IllustR21CashIssue, IllustR21CommonEmbed, IllustR21CommonResell, IllustR21Scene, IllustR22Window, IllustR23Solution, IllustR24Extra, IllustR25Hero, IllustR26ProductHero, IllustR26Scene } from '#components'
import { R22 } from '~/components/illust/r22/scenes'
import { PAGES as R21P, W as R21W } from '~/components/illust/r21/scenes'
import { productIllusts } from '~/data/illustrations'

definePageMeta({ layout: 'default' })
useHead({ title: '이미지 박스 일러스트 · BAROBILL Design Studio' })
const route = useRoute()
const only = computed(() => route.query.p as string | undefined)

const taxItems: { id: string, name: string, where: string, comp: Component, surface?: 'brand' }[] = [
  { id: 'tax-hero', name: 'IllustTaxHero', where: 'Hero', comp: IllustTaxHero },
  { id: 'order', name: 'IllustOrderIssue', where: '02 · 주문·청구 시 바로 발행', comp: IllustOrderIssue },
  { id: 'monthly', name: 'IllustMonthlyBatch', where: '02 · 월말 세금계산서 일괄 발행', comp: IllustMonthlyBatch },
  { id: 'partner', name: 'IllustPartnerApprove', where: '02 · 공급자·공급받는자 정산', comp: IllustPartnerApprove },
  { id: 'embed', name: 'IllustEmbed', where: '02 · 자사 서비스에 넣기 (전 상품 공통 · 상품명만 교체)', comp: IllustEmbed },
  { id: 'resell', name: 'IllustResell', where: '02 · 재판매·리셀 (전 상품 공통 · 상품명만 교체)', comp: IllustResell },
  { id: 'ai-docs', name: 'IllustAiDocs', where: '보안 섹션 카드2 (전 상품 공통)', comp: IllustAiDocs, surface: 'brand' },
  { id: 'security', name: 'IllustSecurity', where: '보안 섹션 카드3 (전 상품 공통)', comp: IllustSecurity, surface: 'brand' }
]
const etcItems = [
  { id: 'onprem', name: 'IllustOnprem', where: '1-13 구축형 · Hero', comp: IllustOnprem },
  { id: 'resell-flow', name: 'IllustResellFlow', where: '솔루션 · 재판매 Hero', comp: IllustResellFlow },
  { id: 'accounting', name: 'IllustAccountingData', where: '솔루션 · 회계 데이터 Hero', comp: IllustAccountingData }
]
/** 피그마 솔루션·구축형 자리(설계서 v64) — 피그마 Figure 크기 그대로 그려 캡처 */
const r2Slots = [
  { id: 'r2-order', where: '카드1 · 주문·거래 내역으로 바로 발행 (REF-138)', comp: IllustR2TaxOrder },
  { id: 'r2-batch', where: '카드2 · 여러 거래처 세금계산서 일괄 발행 (REF-139)', comp: IllustR2TaxBatch },
  { id: 'r2-reverse', where: '카드3 · 공급받는자가 작성하는 역발행 (REF-140)', comp: IllustR2TaxReverse },
  { id: 'r2-embed', where: '카드4 · 서비스에 기능 추가 (REF-141)', comp: IllustR2Embed },
  { id: 'r2-resell', where: '카드5 · API 재판매 (REF-142)', comp: IllustR2Resell }
]
const r2All = Object.entries(r2Cards)
const figmaSlots = [
  { id: 'fs-onprem', where: '1-13 구축형 Hero · REF-095', comp: IllustOnprem, w: 592, h: 370 },
  { id: 'fs-hub', where: '2-1 회계·경비 Hero · REF-128', comp: IllustHubTiles, w: 576, h: 432 },
  { id: 'fs-flow1', where: '2-1 회계·경비 04 연동 구조 · REF-131', comp: IllustPartnerFlow, props: { ratio: 576 / 640 }, w: 576, h: 640 },
  { id: 'fs-saas', where: '2-4 SaaS Hero · REF-191', comp: IllustSaasWidgets, w: 592, h: 412 },
  { id: 'fs-flow4', where: '2-4 SaaS 04 연동 구조 · REF-175', comp: IllustPartnerFlow, props: { multi: true, ratio: 592 / 412 }, w: 592, h: 412 },
  { id: 'fs-resell', where: '2-5 재판매 Hero · REF-188', comp: IllustResellFlow, w: 592, h: 370 },
  { id: 'fs-resell03', where: '2-5 재판매 03 연동 구조 · REF-175', comp: IllustPartnerFlow, props: { multi: true, ratio: 592 / 412, cta: '수익형 파트너 등록' }, w: 592, h: 412 },
  { id: 'fs-opdiag', where: '1-13 구축형 02 구성도 · p-onprem-002', comp: IllustOnpremDiagram, w: 488, h: 380 },
  { id: 'fs-opdiag-w', where: '1-13 구축형 템플릿 구성도 592×380', comp: IllustOnpremDiagram, props: { ratio: 592 / 380 }, w: 592, h: 380 },
  { id: 'c10-order', where: '1-1 02 order 341×213', comp: IllustR10Order, props: {}, w: 341, h: 213 },
  { id: 'c10-batch', where: '1-1 02 batch 341×213', comp: IllustR10Batch, props: {}, w: 341, h: 213 },
  { id: 'c10-reverse', where: '1-1 02 reverse 341×213', comp: IllustR10Reverse, props: {}, w: 341, h: 213 },
  { id: 'c10-embed', where: '1-1 02 embed 341×213', comp: IllustR10Embed, props: {}, w: 341, h: 213 },
  { id: 'c10-resell', where: '1-1 02 resell 341×213', comp: IllustR10Resell, props: {}, w: 341, h: 213 },
  { id: 'c10-order-m', where: 'order 모바일 310×194', comp: IllustR10Order, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c10-batch-m', where: 'batch 모바일 310×194', comp: IllustR10Batch, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c10-reverse-m', where: 'reverse 모바일 310×194', comp: IllustR10Reverse, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c10-embed-pc', where: 'embed PC 264×200', comp: IllustR10Embed, props: { ratio: 264 / 200, units: 24 }, w: 264, h: 200 },
  { id: 'c10-embed-m', where: 'embed 모바일 310×194', comp: IllustR10Embed, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c10-resell-pc', where: 'resell PC 264×176', comp: IllustR10Resell, props: { ratio: 264 / 176, units: 24 }, w: 264, h: 176 },
  { id: 'c10-resell-m', where: 'resell 모바일 310×194', comp: IllustR10Resell, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c11-order', where: 'r11 order 341×213', comp: IllustR11Order, props: {}, w: 341, h: 213 },
  { id: 'c11-batch', where: 'r11 batch 341×213', comp: IllustR11Batch, props: {}, w: 341, h: 213 },
  { id: 'c11-reverse', where: 'r11 reverse 341×213', comp: IllustR11Reverse, props: {}, w: 341, h: 213 },
  { id: 'c11-embed', where: 'r11 embed 264×200', comp: IllustR11Embed, props: { ratio: 264 / 200, units: 24 }, w: 264, h: 200 },
  { id: 'c11-resell', where: 'r11 resell 264×176', comp: IllustR11Resell, props: { ratio: 264 / 176, units: 24 }, w: 264, h: 176 },
  { id: 'c11-order-m', where: 'r11 order m', comp: IllustR11Order, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c11-batch-m', where: 'r11 batch m', comp: IllustR11Batch, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c11-reverse-m', where: 'r11 reverse m', comp: IllustR11Reverse, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c11-embed-m', where: 'r11 embed m', comp: IllustR11Embed, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c11-resell-m', where: 'r11 resell m', comp: IllustR11Resell, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c12-order', where: 'r12 order 341×213', comp: IllustR12Order, props: {}, w: 341, h: 213 },
  { id: 'c12-batch', where: 'r12 batch 341×213', comp: IllustR12Batch, props: {}, w: 341, h: 213 },
  { id: 'c12-reverse', where: 'r12 reverse 341×213', comp: IllustR12Reverse, props: {}, w: 341, h: 213 },
  { id: 'c12-embed', where: 'r12 embed 264×200', comp: IllustR12Embed, props: {}, w: 264, h: 200 },
  { id: 'c12-resell', where: 'r12 resell 264×176', comp: IllustR12Resell, props: {}, w: 264, h: 176 },
  { id: 'c12-order-m', where: 'r12 order m', comp: IllustR12Order, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c12-batch-m', where: 'r12 batch m', comp: IllustR12Batch, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c12-reverse-m', where: 'r12 reverse m', comp: IllustR12Reverse, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c12-embed-m', where: 'r12 embed m', comp: IllustR12Embed, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c12-resell-m', where: 'r12 resell m', comp: IllustR12Resell, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c12-embed-s', where: 'r12 embed 238×150 (Light-2 안쪽 박스)', comp: IllustR12Embed, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c12-resell-s', where: 'r12 resell 238×150 (Light-2 안쪽 박스)', comp: IllustR12Resell, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c13-order', where: 'r13 order', comp: IllustR13Order, props: {}, w: 341, h: 213 },
  { id: 'c13-order-m', where: 'r13 order m', comp: IllustR13Order, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c13-batch', where: 'r13 batch', comp: IllustR13Batch, props: {}, w: 341, h: 213 },
  { id: 'c13-batch-m', where: 'r13 batch m', comp: IllustR13Batch, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c13-reverse', where: 'r13 reverse', comp: IllustR13Reverse, props: {}, w: 341, h: 213 },
  { id: 'c13-reverse-m', where: 'r13 reverse m', comp: IllustR13Reverse, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c13-embed-s', where: 'r13 embed 238', comp: IllustR13Embed, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c13-embed-m', where: 'r13 embed m', comp: IllustR13Embed, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c13-resell-s', where: 'r13 resell 238', comp: IllustR13Resell, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c13-resell-m', where: 'r13 resell m', comp: IllustR13Resell, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c14-order', where: 'r14 order', comp: IllustR14Order, props: {}, w: 341, h: 213 },
  { id: 'c14-order-m', where: 'r14 order m', comp: IllustR14Order, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c14-batch', where: 'r14 batch', comp: IllustR14Batch, props: {}, w: 341, h: 213 },
  { id: 'c14-batch-m', where: 'r14 batch m', comp: IllustR14Batch, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c14-reverse', where: 'r14 reverse', comp: IllustR14Reverse, props: {}, w: 341, h: 213 },
  { id: 'c14-reverse-m', where: 'r14 reverse m', comp: IllustR14Reverse, props: { ratio: 310 / 194 }, w: 310, h: 194 },
  { id: 'c14-embed-s', where: 'r14 embed 238', comp: IllustR14Embed, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c14-embed-m', where: 'r14 embed m', comp: IllustR14Embed, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c14-resell-s', where: 'r14 resell 238', comp: IllustR14Resell, props: { ratio: 238 / 150, units: 18 }, w: 238, h: 150 },
  { id: 'c14-resell-m', where: 'r14 resell m', comp: IllustR14Resell, props: { ratio: 310 / 194, units: 23 }, w: 310, h: 194 },
  { id: 'c15-order', where: 'r15 order', comp: IllustR15Order, props: {}, w: 341, h: 213 },
  { id: 'c15-order-m', where: 'r15 order m', comp: IllustR15Order, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c15-batch', where: 'r15 batch', comp: IllustR15Batch, props: {}, w: 341, h: 213 },
  { id: 'c15-batch-m', where: 'r15 batch m', comp: IllustR15Batch, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c15-reverse', where: 'r15 reverse', comp: IllustR15Reverse, props: {}, w: 341, h: 213 },
  { id: 'c15-reverse-m', where: 'r15 reverse m', comp: IllustR15Reverse, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c15-embed-s', where: 'r15 embed 238', comp: IllustR15Embed, props: { ratio: 238 / 150, units: 19 }, w: 238, h: 150 },
  { id: 'c15-embed-m', where: 'r15 embed m', comp: IllustR15Embed, props: { ratio: 310 / 194, units: 25 }, w: 310, h: 194 },
  { id: 'c15-resell-s', where: 'r15 resell 238', comp: IllustR15Resell, props: { ratio: 238 / 150, units: 19 }, w: 238, h: 150 },
  { id: 'c15-resell-m', where: 'r15 resell m', comp: IllustR15Resell, props: { ratio: 310 / 194, units: 25 }, w: 310, h: 194 },
  { id: 'c16-order', where: 'r16 order', comp: IllustR16Order, props: {}, w: 341, h: 213 },
  { id: 'c16-order-m', where: 'r16 order m', comp: IllustR16Order, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c16-batch', where: 'r16 batch', comp: IllustR16Batch, props: {}, w: 341, h: 213 },
  { id: 'c16-batch-m', where: 'r16 batch m', comp: IllustR16Batch, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c16-reverse', where: 'r16 reverse', comp: IllustR16Reverse, props: {}, w: 341, h: 213 },
  { id: 'c16-reverse-m', where: 'r16 reverse m', comp: IllustR16Reverse, props: { ratio: 310 / 194, units: 28 }, w: 310, h: 194 },
  { id: 'c16-embed-s', where: 'r16 embed 238', comp: IllustR16Embed, props: { ratio: 238 / 150, units: 19 }, w: 238, h: 150 },
  { id: 'c16-embed-m', where: 'r16 embed m', comp: IllustR16Embed, props: { ratio: 310 / 194, units: 25 }, w: 310, h: 194 },
  { id: 'c16-resell-s', where: 'r16 resell 238', comp: IllustR16Resell, props: { ratio: 238 / 150, units: 19 }, w: 238, h: 150 },
  { id: 'c16-resell-m', where: 'r16 resell m', comp: IllustR16Resell, props: { ratio: 310 / 194, units: 25 }, w: 310, h: 194 },
  { id: 'c17-order', where: 'r17 order', comp: IllustR17Order, props: {}, w: 341, h: 213 },
  { id: 'c17-order-m', where: 'r17 order m', comp: IllustR17Order, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c17-batch', where: 'r17 batch', comp: IllustR17Batch, props: {}, w: 341, h: 213 },
  { id: 'c17-batch-m', where: 'r17 batch m', comp: IllustR17Batch, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c17-reverse', where: 'r17 reverse', comp: IllustR17Reverse, props: {}, w: 341, h: 213 },
  { id: 'c17-reverse-m', where: 'r17 reverse m', comp: IllustR17Reverse, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c17-embed-s', where: 'r17 embed 238', comp: IllustR17Embed, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c17-embed-m', where: 'r17 embed m', comp: IllustR17Embed, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c17-resell-s', where: 'r17 resell 238', comp: IllustR17Resell, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c17-resell-m', where: 'r17 resell m', comp: IllustR17Resell, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c18-order', where: 'r18 order', comp: IllustR18Order, props: {}, w: 341, h: 213 },
  { id: 'c18-order-m', where: 'r18 order m', comp: IllustR18Order, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c18-batch', where: 'r18 batch', comp: IllustR18Batch, props: {}, w: 341, h: 213 },
  { id: 'c18-batch-m', where: 'r18 batch m', comp: IllustR18Batch, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c18-reverse', where: 'r18 reverse', comp: IllustR18Reverse, props: {}, w: 341, h: 213 },
  { id: 'c18-reverse-m', where: 'r18 reverse m', comp: IllustR18Reverse, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c18-embed-s', where: 'r18 embed 238', comp: IllustR18Embed, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c18-embed-m', where: 'r18 embed m', comp: IllustR18Embed, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c18-resell-s', where: 'r18 resell 238', comp: IllustR18Resell, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c18-resell-m', where: 'r18 resell m', comp: IllustR18Resell, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c19-order', where: 'r19 order', comp: IllustR19Order, props: {}, w: 341, h: 213 },
  { id: 'c19-batch', where: 'r19 batch', comp: IllustR19Batch, props: {}, w: 341, h: 213 },
  { id: 'c19-reverse', where: 'r19 reverse', comp: IllustR19Reverse, props: {}, w: 341, h: 213 },
  { id: 'c19-embed-s', where: 'r19 embed 238', comp: IllustR19Embed, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c19-resell-s', where: 'r19 resell 238', comp: IllustR19Resell, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c20-order', where: 'r20 order', comp: IllustR20Order, props: {}, w: 341, h: 213 },
  { id: 'c20-order-m', where: 'r20 order m', comp: IllustR20Order, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c20-batch', where: 'r20 batch', comp: IllustR20Batch, props: {}, w: 341, h: 213 },
  { id: 'c20-batch-m', where: 'r20 batch m', comp: IllustR20Batch, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c20-reverse', where: 'r20 reverse', comp: IllustR20Reverse, props: {}, w: 341, h: 213 },
  { id: 'c20-reverse-m', where: 'r20 reverse m', comp: IllustR20Reverse, props: { ratio: 310 / 194, units: 24 }, w: 310, h: 194 },
  { id: 'c20-embed-s', where: 'r20 embed 238', comp: IllustR20Embed, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c20-embed-m', where: 'r20 embed m', comp: IllustR20Embed, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c20-resell-s', where: 'r20 resell 238', comp: IllustR20Resell, props: { ratio: 238 / 150, units: 17 }, w: 238, h: 150 },
  { id: 'c20-resell-m', where: 'r20 resell m', comp: IllustR20Resell, props: { ratio: 310 / 194, units: 22 }, w: 310, h: 194 },
  { id: 'c21-cash1', where: 'r21 1-2 card1', comp: IllustR21CashOrder, props: {}, w: 287, h: 194 },
  { id: 'c21-cash2', where: 'r21 1-2 card2', comp: IllustR21CashIssue, props: {}, w: 335, h: 194 },
  { id: 'c21-embed', where: 'r21 common embed', comp: IllustR21CommonEmbed, props: { product: '현금영수증' }, w: 310, h: 194 },
  { id: 'c21-embed-holder', where: '1-10 02 서비스에 기능 추가', comp: IllustR21CommonEmbed, props: { product: '예금주 조회' }, w: 310, h: 194 },
  { id: 'c21-embed-third', where: '1-11 02 서비스에 기능 추가', comp: IllustR21CommonEmbed, props: { product: '발급사실조회' }, w: 310, h: 194 },
  ...Object.entries(R21P).flatMap(([pg, d]) => [...d.cards.map((spec, i) => ({ id: `c21-${pg.replace('-', '')}-${i + 1}`, where: `r21 ${pg} card${i + 1}`, comp: IllustR21Scene, props: { spec, ratio: R21W[i]! / 194, units: R21W[i]! / 13.1 }, w: R21W[i]!, h: 194, surface: undefined as string | undefined })), { id: `c21-${pg.replace('-', '')}-embed`, where: `r21 ${pg} embed`, comp: IllustR21CommonEmbed, props: { product: d.product }, w: 310, h: 194, surface: undefined as string | undefined }]),
  ...(['cash-receipt', 'hometax', 'card', 'bank-account', 'business-status', 'sms', 'kakao', 'fax', 'account-holder', 'third-party-issuance', 'e-document'] as const).flatMap(slug => [{ id: `c26b-${slug}`, where: `r26 v2 ${slug}`, comp: IllustR26Scene, props: { slug }, w: 592, h: 370, surface: undefined as string | undefined }, { id: `c26bs-${slug}`, where: `r26 v2 ${slug} 정지`, comp: IllustR26Scene, props: { slug, motion: false }, w: 592, h: 370, surface: undefined as string | undefined }]),
  ...(['cash-receipt', 'hometax', 'card', 'bank-account', 'business-status', 'sms', 'kakao', 'fax', 'account-holder', 'third-party-issuance', 'e-document'] as const).flatMap(slug => [{ id: `c26-${slug}`, where: `r26 ${slug}`, comp: IllustR26ProductHero, props: { slug }, w: 592, h: 370, surface: undefined as string | undefined }, { id: `c26s-${slug}`, where: `r26 ${slug} 정지`, comp: IllustR26ProductHero, props: { slug, motion: false }, w: 592, h: 370, surface: undefined as string | undefined }]),
  ...(['issue', 'settle', 'saas', 'resell', 'si'] as const).map(scene => ({ id: `c25-${scene}`, where: `r25 ${scene}`, comp: IllustR25Hero, props: { scene }, w: 1120, h: 467, surface: undefined as string | undefined })),
  ...(['issue', 'settle', 'saas', 'resell', 'si'] as const).map(scene => ({ id: `c25s-${scene}`, where: `r25 ${scene} 정지`, comp: IllustR25Hero, props: { scene, motion: false }, w: 1120, h: 467, surface: undefined as string | undefined })),
  ...([['p-sol-issue-001', 'issue-hero', undefined, 576, 432], ['p-sol-issue-002', 'console', 'issue', 576, 640], ['p-sol-settle-001', 'settle-hero', undefined, 576, 432], ['p-sol-settle-002', 'console', 'settle', 576, 640], ['p-sol-saas-001', 'saas-hero', undefined, 576, 432], ['p-sol-saas-002', 'console-multi', undefined, 576, 640], ['p-resell-001', 'resell-hero', undefined, 520, 432], ['p-sol-si-001', 'si-hero', undefined, 576, 432], ['p-resell-002', 'console-multi', 'resell', 576, 640], ['w-issue', 'issue-wide', undefined, 1120, 467], ['w-settle', 'settle-wide', undefined, 1120, 467], ['w-saas', 'saas-wide', undefined, 1120, 467], ['w-resell', 'resell-wide', undefined, 1120, 467], ['w-si', 'si-wide', undefined, 1120, 467], ['w-hub', 'hub-wide', undefined, 1120, 467], ['onprem-hero', 'onprem-hero', undefined, 592, 370], ['onprem-diagram', 'onprem-diagram', undefined, 592, 380], ['onprem-diagram-m', 'onprem-diagram-m', undefined, 343, 580], ['onprem-diagram-s', 'onprem-diagram-s', undefined, 488, 380], ['resell-002w', 'console-resell-wide', 'resell', 576, 412], ['w-hub2', 'hub-wide-v2', undefined, 1120, 467], ['w-hub3', 'hub-wide-v3', undefined, 1120, 467], ['w-hub2m', 'hub-wide-v2m', undefined, 1120, 467]] as const).map(([id, kind, product, w, h]) => ({ id: `c23-${id}`, where: `r23 ${id}`, comp: IllustR23Solution, props: { kind, product }, w, h, surface: undefined as string | undefined })),
  ...([['sec-ai', 'sec-ai', 401, 421, 'brand'], ['sec-ai-399', 'sec-ai', 399, 419, undefined], ['sec-guard-399', 'sec-guard', 399, 419, undefined], ['sec-ai-325', 'sec-ai', 401, 325, 'brand'], ['sec-guard', 'sec-guard', 401, 421, 'brand'], ['sec-guard-320', 'sec-guard', 401, 320, 'brand'], ['ghost-doc', 'ghost-doc', 307, 176, undefined], ['ghost-bank', 'ghost-bank', 307, 176, undefined], ['ghost-chart', 'ghost-chart', 307, 176, undefined], ['ghost-building', 'ghost-building', 307, 176, undefined], ['docs-structure', 'docs-structure', 784, 200, undefined], ['pay-flow', 'pay-flow', 592, 90, undefined]] as const).map(([id, kind, w, h, surface]) => ({ id: `c24-${id}`, where: `r24 ${id}`, comp: IllustR24Extra, props: { kind, w, h }, w, h, surface: surface as string | undefined })),
  ...Object.entries(R22).map(([k, spec]) => { const w = k.endsWith('-2') ? 335 : k.endsWith('-3') ? 310 : (k === '1-1-1' ? 341 : 287); return { id: `c22-${k}`, where: `r22 ${k}`, comp: IllustR22Window, props: { spec, ratio: w / 194, units: 40, w }, w, h: 194, surface: undefined as string | undefined } }),
  { id: 'c21-resell', where: 'r21 common resell', comp: IllustR21CommonResell, props: {}, w: 273, h: 194 },
  { id: 'fs-r9', where: '1-1 Hero r9 노트북+국세청', comp: IllustR9TaxLaptop, props: {}, w: 592, h: 375 },
  { id: 'fs-r9-m', where: 'r9 모바일', comp: IllustR9TaxLaptop, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r8w', where: '1-1 Hero r8 white', comp: IllustR8TaxHero, props: { variant: 'white' }, w: 592, h: 375 },
  { id: 'fs-r8w-m', where: 'r8 white 모바일', comp: IllustR8TaxHero, props: { variant: 'white', ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r8b', where: '1-1 Hero r8 blue', comp: IllustR8TaxHero, props: { variant: 'blue' }, w: 592, h: 375 },
  { id: 'fs-r8b-m', where: 'r8 blue 모바일', comp: IllustR8TaxHero, props: { variant: 'blue', ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r7g', where: '1-1 Hero 시안 G', comp: IllustR7HeroG, props: {}, w: 592, h: 375 },
  { id: 'fs-r7g-m', where: 'G 모바일', comp: IllustR7HeroG, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r7h', where: '1-1 Hero 시안 H', comp: IllustR7HeroH, props: {}, w: 592, h: 375 },
  { id: 'fs-r7h-m', where: 'H 모바일', comp: IllustR7HeroH, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r7i', where: '1-1 Hero 시안 I', comp: IllustR7HeroI, props: {}, w: 592, h: 375 },
  { id: 'fs-r7i-m', where: 'I 모바일', comp: IllustR7HeroI, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r6d', where: '1-1 Hero 시안 D2', comp: IllustR6HeroD, props: {}, w: 592, h: 375 },
  { id: 'fs-r6d-m', where: 'D2 모바일', comp: IllustR6HeroD, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r6e', where: '1-1 Hero 시안 E2', comp: IllustR6HeroE, props: {}, w: 592, h: 375 },
  { id: 'fs-r6e-m', where: 'E2 모바일', comp: IllustR6HeroE, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r6f', where: '1-1 Hero 시안 F2', comp: IllustR6HeroF, props: {}, w: 592, h: 375 },
  { id: 'fs-r6f-m', where: 'F2 모바일', comp: IllustR6HeroF, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r5d', where: '1-1 Hero 시안 D 중심 오브젝트형', comp: IllustR5HeroD, props: {}, w: 592, h: 375 },
  { id: 'fs-r5e', where: '1-1 Hero 시안 E 노드 연결형', comp: IllustR5HeroE, props: {}, w: 592, h: 375 },
  { id: 'fs-r5f', where: '1-1 Hero 시안 F 목록 포커스형', comp: IllustR5HeroF, props: {}, w: 592, h: 375 },
  { id: 'fs-r5d-m', where: 'D 모바일', comp: IllustR5HeroD, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r5e-m', where: 'E 모바일', comp: IllustR5HeroE, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r5f-m', where: 'F 모바일', comp: IllustR5HeroF, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-r4a', where: '1-1 Hero 시안 A 업무 화면 연결형', comp: IllustR4HeroA, props: {}, w: 592, h: 375 },
  { id: 'fs-r4b', where: '1-1 Hero 시안 B 레이어 스택형', comp: IllustR4HeroB, props: {}, w: 592, h: 375 },
  { id: 'fs-r4c', where: '1-1 Hero 시안 C 허브 흐름형', comp: IllustR4HeroC, props: {}, w: 592, h: 375 },
  { id: 'fs-r3hero', where: '1-1 Hero 592×375 (레퍼런스 3)', comp: IllustR3TaxHero, props: { ratio: 592 / 375 }, w: 592, h: 375 },
  { id: 'fs-r3hero-m', where: '1-1 Hero 모바일 350×219', comp: IllustR3TaxHero, props: { ratio: 350 / 219 }, w: 350, h: 219 },
  { id: 'fs-aidocs', where: '1-1 보안 섹션 카드2 401×421', comp: IllustAiDocs, props: { ratio: 401 / 421, accent: true }, w: 401, h: 421, surface: 'brand' },
  { id: 'fs-security', where: '1-1 보안 섹션 카드3 401×421', comp: IllustSecurity, props: { ratio: 401 / 421, accent: true }, w: 401, h: 421, surface: 'brand' },
  { id: 'fs-aidocs-325', where: '보안 카드2 401×325 (1-2~1-7)', comp: IllustAiDocs, props: { ratio: 401 / 325 }, w: 401, h: 325, surface: 'brand' },
  { id: 'fs-security-320', where: '보안 카드3 401×320 (1-2~1-7)', comp: IllustSecurity, props: { ratio: 401 / 320 }, w: 401, h: 320, surface: 'brand' },
  { id: 'fs-aidocs-m', where: '1-1 모바일 보안 카드2 350×197', comp: IllustAiDocs, props: { ratio: 350 / 197, units: 30 }, w: 350, h: 197, surface: 'brand' },
  { id: 'fs-security-m', where: '1-1 모바일 보안 카드3 350×197', comp: IllustSecurity, props: { ratio: 350 / 197, units: 30 }, w: 350, h: 197, surface: 'brand' },
  { id: 'fs-embed-11', where: '1-11 자사 서비스 탑재 264×165', comp: IllustEmbed, props: { item: '발급 확인', icon: 'i-tabler-file-search', title: '세금계산서 발급 확인', fields: [['승인번호', '2026****1024']], button: '조회하기' }, w: 264, h: 165 },
  { id: 'fs-resell-11', where: '1-11 재판매 264×165', comp: IllustResell, props: { product: '제3자 발급사실 조회' }, w: 264, h: 165 }
]
const show = (code: string) => !only.value || only.value === code
</script>

<template>
  <div class="bb-container py-12">
    <p class="type-eyebrow text-accent">IMAGE BOX ILLUSTRATIONS</p>
    <h1 class="type-h1 mt-3 text-highlighted">상품/이미지 박스 일러스트</h1>
    <p class="type-body mt-3 max-w-[760px] text-toned">모든 상품이 같은 구도입니다. 왼쪽 위에 맥락(업무 화면 · API 콘솔 · 달력), 오른쪽 아래에 결과물을 둡니다. 메인 02 카드처럼 평면 · 1px 선 · 여백 위주, 회색조 + Primary 1색. 회사명 · 금액 · 번호는 모두 가상 예시입니다.</p>

    <section v-if="show('r3')" class="mt-14">
      <h2 class="type-h3 text-highlighted">레퍼런스 3 스타일 · 1-1 카드</h2>
      <ul class="mt-6 flex flex-wrap gap-8">
        <li v-for="c in [...r3Tax, ...r3Common]" :key="c.id">
          <div :id="c.id" class="overflow-hidden rounded-2xl" style="width: 341px; height: 213px"><IllustR3Scene :label="c.title" :scene="c.scene" /></div>
          <p class="type-small mt-3 font-semibold text-highlighted">{{ c.title }}</p>
        </li>
      </ul>
    </section>

    <section v-if="show('r3s')" class="mt-14">
      <h2 class="type-h3 text-highlighted">레퍼런스 3 스타일 · 작은 칸(폭 264) 공통 카드 — 글자 크게</h2>
      <ul class="mt-6 flex flex-wrap gap-8">
        <li v-for="c in r3Common" :key="c.id">
          <div :id="`${c.id}-s`" class="overflow-hidden rounded-2xl" style="width: 264px; height: 165px"><IllustR3Scene :label="c.title" :scene="c.scene" :units="21" /></div>
        </li>
      </ul>
    </section>

    <section v-if="show('r3all')" class="mt-14">
      <h2 class="type-h3 text-highlighted">레퍼런스 3 스타일 · 상품별 02 카드</h2>
      <div v-for="[slug, cards] in Object.entries(r3Cards)" :key="slug" class="mt-8">
        <p class="type-small font-semibold text-muted">{{ slug }}</p>
        <ul class="mt-3 flex flex-wrap gap-6">
          <li v-for="(c, i) in cards" :key="i">
            <div :id="`r3-${slug}-${i}`" class="overflow-hidden rounded-2xl" style="width: 341px; height: 213px"><IllustR3Scene :label="c.title" :scene="c.scene" /></div>
            <p class="type-small mt-2 text-highlighted">{{ c.title }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="show('r2')" class="mt-14">
      <h2 class="type-h3 text-highlighted">레퍼런스 2 스타일 · 1-1 카드</h2>
      <ul class="mt-6 flex flex-wrap gap-8">
        <li v-for="it in r2Slots" :key="it.id">
          <div :id="it.id" class="overflow-hidden rounded-2xl" style="width: 341px; height: 213px"><component :is="it.comp" /></div>
          <p class="type-small mt-3 font-semibold text-highlighted">{{ it.where }}</p>
        </li>
      </ul>
    </section>

    <section v-if="show('r2all')" class="mt-14">
      <h2 class="type-h3 text-highlighted">레퍼런스 2 스타일 · 상품별 02 카드</h2>
      <div v-for="[slug, cards] in r2All" :key="slug" class="mt-8">
        <p class="type-small font-semibold text-muted">{{ slug }}</p>
        <ul class="mt-3 flex flex-wrap gap-6">
          <li v-for="(c, i) in cards" :key="i">
            <div :id="`r2-${slug}-${i}`" class="overflow-hidden rounded-2xl" style="width: 341px; height: 213px"><IllustR2Layers :label="c.label" :layers="c.layers" /></div>
            <p class="type-small mt-2 text-highlighted">{{ c.title }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="show('fs')" class="mt-14">
      <h2 class="type-h3 text-highlighted">피그마 솔루션 · 구축형 자리</h2>
      <ul class="mt-6 flex flex-wrap gap-8">
        <li v-for="it in figmaSlots" :key="it.id">
          <div :id="it.id" class="overflow-hidden rounded-2xl" :class="it.surface === 'brand' ? 'bb-surface-dark bg-brand-surface-raised' : 'bg-muted'" :style="{ width: `${it.w}px`, height: `${it.h}px` }"><component :is="it.comp" v-bind="it.props" /></div>
          <p class="type-small mt-3 font-semibold text-highlighted">{{ it.where }}</p>
        </li>
      </ul>
    </section>

    <section v-if="show('1-1')" class="mt-14">
      <h2 class="type-h3 text-highlighted">1-1 전자세금계산서 <span class="type-small text-muted">· 공통 그림 포함</span></h2>
      <ul class="mt-6 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="it in taxItems" :id="it.id" :key="it.id">
          <div class="overflow-hidden rounded-2xl" :class="it.surface === 'brand' ? 'bb-surface-dark bg-brand-surface-raised' : 'bg-muted'"><div class="aspect-[16/10]"><component :is="it.comp" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">{{ it.where }}</p>
          <p class="type-caption text-muted"><code class="font-mono">{{ it.name }}</code></p>
        </li>
      </ul>
    </section>

    <section v-for="p in productIllusts" v-show="show(p.code)" :key="p.code" :data-product="p.code" class="mt-16">
      <h2 class="type-h3 text-highlighted">{{ p.code }} {{ p.name }} <span class="type-small text-muted">· /api/{{ p.slug }}</span></h2>
      <ul class="mt-6 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <li>
          <div class="overflow-hidden rounded-2xl bg-muted"><div class="aspect-[16/10]"><IllustScene :scene="p.hero" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">Hero</p>
        </li>
        <li v-for="c in p.cards" :key="c.title">
          <div class="overflow-hidden rounded-2xl bg-muted"><div class="aspect-[16/10]"><IllustScene :scene="c.scene" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">02 · {{ c.title }}</p>
        </li>
        <li v-if="p.embed">
          <div class="overflow-hidden rounded-2xl bg-muted"><div class="aspect-[16/10]"><IllustEmbed v-bind="p.embed" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">02 · 자사 서비스에 넣기</p>
        </li>
        <li v-if="p.resell">
          <div class="overflow-hidden rounded-2xl bg-muted"><div class="aspect-[16/10]"><IllustResell :product="p.resell" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">02 · 재판매·리셀</p>
        </li>
      </ul>
    </section>

    <section v-if="show('etc')" class="mt-16">
      <h2 class="type-h3 text-highlighted">구축형 · 솔루션</h2>
      <ul class="mt-6 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="it in etcItems" :id="it.id" :key="it.id">
          <div class="overflow-hidden rounded-2xl bg-muted"><div class="aspect-[16/10]"><component :is="it.comp" /></div></div>
          <p class="type-small mt-3 font-semibold text-highlighted">{{ it.where }}</p>
          <p class="type-caption text-muted"><code class="font-mono">{{ it.name }}</code></p>
        </li>
      </ul>
    </section>
  </div>
</template>
