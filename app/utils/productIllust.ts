/**
 * 상품·솔루션 이미지 박스에 들어갈 코드 일러스트 찾기 (이미지 스레드 작업물 · 사용자 OK 2026-12-11).
 * 내용은 app/data/illustrations.ts, 그림은 app/components/illust/. 찾지 못하면 null → BbImageBox 자리 표시 유지.
 */
import type { Component } from 'vue'
import { productIllusts } from '~/data/illustrations'
import IllustScene from '~/components/illust/IllustScene.vue'
import IllustLayers from '~/components/illust/IllustLayers.vue'
import { layerIllusts } from '~/data/illustLayers'
import IllustTaxHero from '~/components/illust/IllustTaxHero.vue'
import IllustOrderIssue from '~/components/illust/IllustOrderIssue.vue'
import IllustMonthlyBatch from '~/components/illust/IllustMonthlyBatch.vue'
import IllustPartnerApprove from '~/components/illust/IllustPartnerApprove.vue'
import IllustEmbed from '~/components/illust/IllustEmbed.vue'
import IllustResell from '~/components/illust/IllustResell.vue'
import IllustAiDocs from '~/components/illust/IllustAiDocs.vue'
import IllustSecurity from '~/components/illust/IllustSecurity.vue'
import IllustOnprem from '~/components/illust/IllustOnprem.vue'
import IllustResellFlow from '~/components/illust/IllustResellFlow.vue'
import IllustAccountingData from '~/components/illust/IllustAccountingData.vue'

export interface IllustRef { comp: Component, props?: Record<string, unknown> }
type Spot = { at: 'hero' } | { at: 'scene', index: number } | { at: 'structure', to: string } | { at: 'security', ref?: string }

const taxScenes = [IllustOrderIssue, IllustMonthlyBatch, IllustPartnerApprove]

export function productIllust(slug: string, spot: Spot): IllustRef | null {
  // 보안 카드(REF-087 · REF-086)는 전 상품 공통
  if (spot.at === 'security') {
    if (spot.ref === 'REF-087') return { comp: IllustAiDocs }
    if (spot.ref === 'REF-086') return { comp: IllustSecurity }
    return null
  }
  if (slug === 'tax-invoice') {
    if (spot.at === 'hero') return { comp: IllustTaxHero }
    if (spot.at === 'scene') return taxScenes[spot.index] ? { comp: taxScenes[spot.index]! } : null
    if (spot.to === '/solutions/platform') return { comp: IllustEmbed }
    if (spot.to === '/solutions/resell') return { comp: IllustResell }
    return null
  }
  // 설계서 v64 기획팀 AI 시안 기준 레이어 장면이 있으면 먼저 쓴다
  const L = layerIllusts[slug]
  if (L && spot.at === 'hero' && L.hero) return { comp: IllustLayers, props: { ...L.hero } }
  if (L && spot.at === 'scene' && L.cards?.[spot.index]) return { comp: IllustLayers, props: { ...L.cards[spot.index] } }
  const p = productIllusts.find(x => x.slug === slug)
  if (!p) return null
  if (spot.at === 'hero') return { comp: IllustScene, props: { scene: p.hero } }
  if (spot.at === 'scene') { const c = p.cards[spot.index]; return c ? { comp: IllustScene, props: { scene: c.scene } } : null }
  if (spot.to === '/solutions/platform' && p.embed) return { comp: IllustEmbed, props: p.embed }
  if (spot.to === '/solutions/resell' && p.resell) return { comp: IllustResell, props: { product: p.resell } }
  return null
}

/** 상품 외 Hero(구축형 · 솔루션) */
export const pageIllusts = {
  onprem: { comp: IllustOnprem },
  resell: { comp: IllustResellFlow },
  accountingData: { comp: IllustAccountingData }
} satisfies Record<string, IllustRef>
