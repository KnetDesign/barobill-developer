# TOKEN DECISIONS — Nuxt UI 토큰 확정 목록

> ⚠ 자동 생성 문서 — `npm run tokens`로 갱신. 원본은 `design-tokens/tokens.json`.
> 버전 0.5.0 · Figma 「Nuxt UI x Barobill」 라이브러리(YL3VrIHkmk8NhhXthd7PIH) 변수 + 화면설계서(와이어프레임) 고정 기준

## 작업 원칙
- 디자인이 확정되면 **`design-tokens/tokens.json`의 값만** 바꾸고 `npm run tokens`를 실행합니다. 페이지·컴포넌트 코드는 고치지 않습니다.
- 컬러는 Nuxt UI 변수(`--ui-*`), 라운드는 `--ui-radius` 하나(나머지 rounded-*는 Nuxt UI가 배수로 파생), 타이포·레이아웃은 `--bb-type-*` · `--bb-*` 변수로 나갑니다. Nuxt UI 컴포넌트 슬롯(`app/ui.generated.ts`)도 같은 변수를 참조합니다.
- **fixed** 항목은 화면설계서(와이어프레임) 기준이라 디자인 단계에서 바꾸지 않습니다. 바꾸려면 기획 승인이 먼저입니다.

## 요약
| 상태 | 개수 |
|---|---|
| 확정(와이어프레임·라이브러리) | 38 |
| 라이브러리 값 채택 · 확정 필요 | 21 |
| 디자인 후 확정 | 97 |

## 확정(와이어프레임·라이브러리)
| 그룹 | 토큰 | 현재 값 | CSS 변수 | Figma 변수 | 근거 |
|---|---|---|---|---|---|
| 컬러 팔레트 | `primitive.color.brand` | 50 #f2f6ff · 100 #e5ecff · 200 #ccd9ff · 300 #a5bdff · 400 #6d94ff · 500 #2962ff · 600 #2354db · 700 #1d45b2 · 800 #17378f · 900 #122b70 · 950 #0b1b47 | `--color-brand-*` | 1 - Primary/primary-* | 1 - Primary · Barobill 모드 primary-50~950 |
| 컴포넌트 | `component.radius.cardLg` | 24px | `--bb-radius-card-lg` | — | 2026-12-24 사용자 결정 카드: 크기로 나누기, 큰 24 · 작은 16 |
| 컴포넌트 | `component.radius.cardMd` | 20px | `--bb-radius-card-md` | radius/card-md | 2026-12-30 사용자 요청으로 라이브러리 radius/card-md(20) 추가 |
| 컴포넌트 | `component.radius.cardSm` | 16px | `--bb-radius-card-sm` | — | 2026-12-24 사용자 결정 카드: 크기로 나누기, 큰 24 · 작은 16 |
| 컴포넌트 | `component.header.height` | 64px | `--ui-header-height` | 7 - Barobill/layout/header-height | 와이어프레임 GNB 높이 64 |
| 글꼴 | `font.sans` | "Pretendard Variable" | `--font-sans` | 4 - Font/font-family | Pretendard (라이브러리 4 - Font · Pretendard 모드) |
| 레이아웃 | `layout.content` | 1216px | `--bb-content` | — | 와이어프레임 0. 공통 규칙 |
| 레이아웃 | `layout.contentWide` | 1376px | `--bb-content-wide` | — | 와이어프레임 0. 공통 규칙 |
| 레이아웃 | `layout.gutter` | base: 20px · md: 32px · 1440: 112px | `--bb-gutter` | — | 와이어프레임 0. 공통 규칙 |
| 레이아웃 | `layout.grid.columns` | 12 | `--bb-grid-columns` | — | 와이어프레임 0 |
| 레이아웃 | `layout.grid.gap` | 32px | `--bb-grid-gap` | — | 와이어프레임 0 |
| 레이아웃 | `layout.sectionY` | base: 64px · md: 96px · lg: 120px | `--bb-section-y` | — | 와이어프레임 섹션 치수(120) · md 미만 64. 태블릿 96은 보간(decide) |
| 레이아웃 | `layout.sectionYCompact` | base: 64px · lg: 96px | `--bb-section-y-compact` | — | 와이어프레임 04·05 치수 |
| 레이아웃 | `layout.headerPadX` | 32px | `--bb-header-pad-x` | — | 와이어프레임 GNB |
| 타이포 | `typography.display.size` | base: 28px · sm: 32px · md: 48px | `--bb-type-display-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.display.lineHeight` | base: 36px · sm: 40px · md: 60px | `--bb-type-display-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h1.size` | base: 28px · sm: 30px · md: 40px | `--bb-type-h1-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h1.lineHeight` | base: 36px · sm: 40px · md: 52px | `--bb-type-h1-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h2.size` | base: 28px · md: 32px | `--bb-type-h2-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h2.lineHeight` | base: 36px · md: 40px | `--bb-type-h2-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h3.size` | base: 18px · lg: 22px | `--bb-type-h3-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.h3.lineHeight` | base: 26px · lg: 32px | `--bb-type-h3-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.title.size` | base: 18px | `--bb-type-title-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.title.lineHeight` | base: 28px | `--bb-type-title-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.lead.size` | base: 16px · md: 18px | `--bb-type-lead-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.lead.lineHeight` | base: 24px · md: 28px | `--bb-type-lead-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.body.size` | base: 16px | `--bb-type-body-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.body.lineHeight` | base: 24px | `--bb-type-body-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.small.size` | base: 14px | `--bb-type-small-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.small.lineHeight` | base: 20px | `--bb-type-small-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.caption.size` | base: 12px | `--bb-type-caption-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.caption.lineHeight` | base: 16px | `--bb-type-caption-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.eyebrow.size` | base: 14px | `--bb-type-eyebrow-size` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.eyebrow.lineHeight` | base: 24px | `--bb-type-eyebrow-lh` | — | 와이어프레임 0. 타이포 토큰 |
| 타이포 | `typography.hero.size` | base: 28px · sm: 32px · md: 48px · lg: 58px | `--bb-type-hero-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.hero.lineHeight` | base: 36px · sm: 40px · md: 60px · lg: 75px | `--bb-type-hero-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.hero.weight` | 700 | `--bb-type-hero-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.hero.tracking` | -0.0165em | `--bb-type-hero-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |

## 라이브러리 값 채택 · 확정 필요
| 그룹 | 토큰 | 현재 값 | CSS 변수 | Figma 변수 | 근거 |
|---|---|---|---|---|---|
| 컬러 팔레트 | `primitive.color.neutral` | 50 #f9fafb · 100 #f3f4f6 · 200 #e5e7eb · 300 #d1d5dc · 400 #99a1af · 500 #6a7282 · 600 #4a5565 · 700 #364153 · 800 #1e2939 · 900 #101828 · 950 #030712 | `--color-neutral-*` | 2 - Neutral/neutral-* | 2 - Neutral · Gray 모드(Tailwind gray). 레퍼런스(토스페이먼츠)의 쿨 그레이에 맞춰 Neutral → Gray 선택 |
| 시맨틱 컬러 | `semantic.color.primary` | L #2962ff / D #6d94ff | `--ui-primary` | 3 - Tokens/--ui-primary | 3 - Tokens --ui-primary = primary-500 / dark primary-400 |
| 시맨틱 컬러 | `semantic.color.text.dimmed` | L #99a1af / D #6a7282 | `--ui-text-dimmed` | 3 - Tokens/--ui-text-dimmed | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.text.muted` | L #6a7282 / D #99a1af | `--ui-text-muted` | 3 - Tokens/--ui-text-muted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.text.toned` | L #4a5565 / D #d1d5dc | `--ui-text-toned` | 3 - Tokens/--ui-text-toned | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.text.default` | L #364153 / D #e5e7eb | `--ui-text` | 3 - Tokens/--ui-text | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.text.highlighted` | L #101828 / D #ffffff | `--ui-text-highlighted` | 3 - Tokens/--ui-text-highlighted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.text.inverted` | L #ffffff / D #101828 | `--ui-text-inverted` | 3 - Tokens/--ui-text-inverted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.default` | L #ffffff / D #101828 | `--ui-bg` | 3 - Tokens/--ui-bg | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.muted` | L #f9fafb / D #1e2939 | `--ui-bg-muted` | 3 - Tokens/--ui-bg-muted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.elevated` | L #f3f4f6 / D #1e2939 | `--ui-bg-elevated` | 3 - Tokens/--ui-bg-elevated | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.accented` | L #e5e7eb / D #364153 | `--ui-bg-accented` | 3 - Tokens/--ui-bg-accented | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.inverted` | L #101828 / D #ffffff | `--ui-bg-inverted` | 3 - Tokens/--ui-bg-inverted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.bg.statCardEdge` | L #e2e9fb / D #1c2333 | `--bb-stat-card-edge` | 7 - Barobill/color/stat-card-edge | 다크 대응 신규 · Light는 기존 색 유지 · 라이브러리 게시 대기 |
| 시맨틱 컬러 | `semantic.color.bg.heroImageDim` | L rgba(255, 255, 255, 0) / D rgba(23, 23, 23, 0.9) | `--bb-hero-image-dim` | 7 - Barobill/color/hero-image-dim | 다크 대응 신규 · 라이브러리 게시 대기 |
| 시맨틱 컬러 | `semantic.color.border.default` | L #e5e7eb / D #1e2939 | `--ui-border` | 3 - Tokens/--ui-border | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.border.muted` | L #e5e7eb / D #364153 | `--ui-border-muted` | 3 - Tokens/--ui-border-muted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.border.accented` | L #d1d5dc / D #364153 | `--ui-border-accented` | 3 - Tokens/--ui-border-accented | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 시맨틱 컬러 | `semantic.color.border.inverted` | L #101828 / D #ffffff | `--ui-border-inverted` | 3 - Tokens/--ui-border-inverted | 3 - Tokens (Light/Dark) = Nuxt UI 기본 매핑 |
| 컴포넌트 | `component.focusRing` | L #2962ff / D #6d94ff | `--bb-focus-ring` | 7 - Barobill/color/focus-ring | 라이브러리 focus/primary 효과 스타일 |
| 컴포넌트 | `component.radius.default` | 6px | `--ui-radius` | 7 - Barobill/radius/control | 6 - Radius 0.375rem(6px) 모드. 레퍼런스 버튼 8~10·카드 20에 맞춤 → 버튼 rounded-md 9 · 카드 rounded-xl 18 · 큰 패널 rounded-2xl 24 |

## 디자인 후 확정
| 그룹 | 토큰 | 현재 값 | CSS 변수 | Figma 변수 | 근거 |
|---|---|---|---|---|---|
| 컬러 팔레트 | `primitive.color.navy` | 700 #1a2e7a · 800 #111c4a · 900 #0a1236 · 950 #061226 | `--color-navy-*` | — | 브랜드 다크 섹션 면(히어로·CTA). 라이브러리에 없음 — 디자인 후 확정 |
| 컬러 팔레트 | `primitive.color.sky` | 500 #00aeff | `--color-sky-*` | — | 로고 심볼 스카이. 그래픽 포인트 전용 |
| 시맨틱 컬러 | `semantic.color.text.accent` | L #2354db / D #a5bdff | `--bb-accent` | 7 - Barobill/color/accent | 바로빌 확장(--bb-*) · 라이브러리에 없음 |
| 시맨틱 컬러 | `semantic.color.bg.accentSoft` | L #f2f6ff / D #132045 | `--bb-accent-soft` | 7 - Barobill/color/accent-soft | 바로빌 확장(--bb-*) · 라이브러리에 없음 |
| 시맨틱 컬러 | `semantic.color.bg.brandSurface` | L #101828 / D #030712 | `--bb-surface-brand` | 7 - Barobill/color/surface-brand | DARK 섹션 면(히어로·02-1·CTA). 레퍼런스 다크 면(#191F28)에 맞춰 gray-900 단색 — 그라데이션 없음 |
| 시맨틱 컬러 | `semantic.color.bg.brandSurfaceRaised` | L #1e2939 / D #101828 | `--bb-surface-brand-raised` | 7 - Barobill/color/surface-brand-raised | DARK 섹션 안 패널 면 |
| 시맨틱 컬러 | `semantic.color.bg.brandSurfaceDeep` | L #061226 / D #061226 | `--bb-surface-brand-deep` | 7 - Barobill/color/surface-brand-deep | Figma 1-1 연동·보안 다크 면 #101828→#061226 (2026-12-30 시안 대조). 라이브러리 변수는 아직 없음 — 다음 라이브러리 작업 때 추가 |
| 시맨틱 컬러 | `semantic.color.border.accent` | L #a5bdff / D #1d45b2 | `--bb-accent-line` | 7 - Barobill/color/accent-line | 바로빌 확장(--bb-*) · 라이브러리에 없음 |
| 글꼴 | `font.mono` | "JetBrains Mono" | `--font-mono` | 4 - Font/font-family | 코드 블록 글꼴 — 라이브러리에 없음 |
| 타이포 | `typography.display.weight` | 700 | `--bb-type-display-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.display.tracking` | -0.02em | `--bb-type-display-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h1.weight` | 700 | `--bb-type-h1-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h1.tracking` | -0.015em | `--bb-type-h1-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h2.weight` | 700 | `--bb-type-h2-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h2.tracking` | -0.015em | `--bb-type-h2-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h3.weight` | 700 | `--bb-type-h3-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.h3.tracking` | -0.01em | `--bb-type-h3-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.title.weight` | 700 | `--bb-type-title-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.title.tracking` | -0.01em | `--bb-type-title-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.lead.weight` | 500 | `--bb-type-lead-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.lead.tracking` | 0em | `--bb-type-lead-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.body.weight` | 400 | `--bb-type-body-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.body.tracking` | 0em | `--bb-type-body-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.small.weight` | 400 | `--bb-type-small-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.small.tracking` | 0em | `--bb-type-small-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.caption.weight` | 400 | `--bb-type-caption-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.caption.tracking` | 0em | `--bb-type-caption-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.eyebrow.weight` | 600 | `--bb-type-eyebrow-weight` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.eyebrow.tracking` | 0em | `--bb-type-eyebrow-tracking` | — | 레퍼런스(토스페이먼츠) 실측: 제목 700 · 리드 500 · 자간 거의 없음 |
| 타이포 | `typography.statement.size` | base: 45px | `--bb-type-statement-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.statement.lineHeight` | base: 62px | `--bb-type-statement-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.statement.weight` | 700 | `--bb-type-statement-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.statement.tracking` | -0.013em | `--bb-type-statement-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.logoLabel.size` | base: 15px | `--bb-type-logoLabel-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.logoLabel.lineHeight` | base: 22px | `--bb-type-logoLabel-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.logoLabel.weight` | 700 | `--bb-type-logoLabel-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.logoLabel.tracking` | -0.01em | `--bb-type-logoLabel-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compact.size` | base: 13px | `--bb-type-compact-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compact.lineHeight` | base: 20px | `--bb-type-compact-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compact.weight` | 400 | `--bb-type-compact-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compact.tracking` | 0em | `--bb-type-compact-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compactLabel.size` | base: 13px | `--bb-type-compactLabel-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compactLabel.lineHeight` | base: 20px | `--bb-type-compactLabel-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compactLabel.weight` | 600 | `--bb-type-compactLabel-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.compactLabel.tracking` | 0em | `--bb-type-compactLabel-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.micro.size` | base: 11px | `--bb-type-micro-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.micro.lineHeight` | base: 16px | `--bb-type-micro-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.micro.weight` | 400 | `--bb-type-micro-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.micro.tracking` | 0em | `--bb-type-micro-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.microLabel.size` | base: 11px | `--bb-type-microLabel-size` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.microLabel.lineHeight` | base: 16px | `--bb-type-microLabel-lh` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.microLabel.weight` | 600 | `--bb-type-microLabel-weight` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.microLabel.tracking` | 0em | `--bb-type-microLabel-tracking` | — | Figma 시안 메인(v0.4.9) · 라이브러리 Barobill/* 텍스트 스타일 |
| 타이포 | `typography.code.size` | base: 13px | `--bb-type-code-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.code.lineHeight` | base: 20px | `--bb-type-code-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.code.weight` | 400 | `--bb-type-code-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.code.tracking` | 0em | `--bb-type-code-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmall.size` | base: 12px | `--bb-type-codeSmall-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmall.lineHeight` | base: 16px | `--bb-type-codeSmall-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmall.weight` | 400 | `--bb-type-codeSmall-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmall.tracking` | 0em | `--bb-type-codeSmall-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeLabel.size` | base: 14px | `--bb-type-codeLabel-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeLabel.lineHeight` | base: 20px | `--bb-type-codeLabel-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeLabel.weight` | 600 | `--bb-type-codeLabel-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeLabel.tracking` | 0em | `--bb-type-codeLabel-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmallLabel.size` | base: 12px | `--bb-type-codeSmallLabel-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmallLabel.lineHeight` | base: 16px | `--bb-type-codeSmallLabel-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmallLabel.weight` | 600 | `--bb-type-codeSmallLabel-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.codeSmallLabel.tracking` | 0em | `--bb-type-codeSmallLabel-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.smallLabel.size` | base: 14px | `--bb-type-smallLabel-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.smallLabel.lineHeight` | base: 20px | `--bb-type-smallLabel-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.smallLabel.weight` | 600 | `--bb-type-smallLabel-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.smallLabel.tracking` | 0em | `--bb-type-smallLabel-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.captionLabel.size` | base: 12px | `--bb-type-captionLabel-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.captionLabel.lineHeight` | base: 16px | `--bb-type-captionLabel-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.captionLabel.weight` | 600 | `--bb-type-captionLabel-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.captionLabel.tracking` | 0em | `--bb-type-captionLabel-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLabel.size` | base: 16px | `--bb-type-bodyLabel-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLabel.lineHeight` | base: 24px | `--bb-type-bodyLabel-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLabel.weight` | 600 | `--bb-type-bodyLabel-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLabel.tracking` | 0em | `--bb-type-bodyLabel-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLarge.size` | base: 18px | `--bb-type-bodyLarge-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLarge.lineHeight` | base: 28px | `--bb-type-bodyLarge-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLarge.weight` | 400 | `--bb-type-bodyLarge-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.bodyLarge.tracking` | 0em | `--bb-type-bodyLarge-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.logoWordmark.size` | base: 15px · lg: 17px | `--bb-type-logoWordmark-size` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.logoWordmark.lineHeight` | base: 26px | `--bb-type-logoWordmark-lh` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.logoWordmark.weight` | 700 | `--bb-type-logoWordmark-weight` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 타이포 | `typography.logoWordmark.tracking` | -0.01em | `--bb-type-logoWordmark-tracking` | — | 라이브러리 Barobill/* 텍스트 스타일 (2026-12-16 감사 정리) |
| 컴포넌트 기본값 | `componentDefaults.button` | size: lg · color: primary · variant: solid | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.badge` | size: md · color: primary · variant: soft | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.input` | size: lg · color: primary · variant: outline | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.tabs` | size: md · color: primary · variant: link | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.accordion` | (Nuxt UI 기본) | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.card` | variant: soft | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.pageCard` | variant: soft | `app/ui.generated.ts` | — | 디자인 후 확정 |
| 컴포넌트 기본값 | `componentDefaults.stepper` | size: lg | `app/ui.generated.ts` | — | 디자인 후 확정 |
