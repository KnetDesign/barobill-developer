# DESIGN TOKENS

> ⚠ 자동 생성 문서 — `npm run tokens`로 갱신. 원본은 `design-tokens/tokens.json`.
> 버전 0.5.0 · 출처: Figma 「Nuxt UI x Barobill」 라이브러리(YL3VrIHkmk8NhhXthd7PIH) 변수 + 화면설계서(와이어프레임) 고정 기준
> status: fixed=와이어프레임·라이브러리로 확정(변경 시 기획 승인) · library=라이브러리 값 채택, 디자인팀 확정 필요 · decide=디자인 후 확정. 디자인 확정 뒤에는 이 파일만 고치고 `npm run tokens`.

## 구조
- **Primitive**: 브랜드/뉴트럴 팔레트, 폰트, 라운드, 간격 단위 → Tailwind `@theme` (`bg-brand-600`, `text-ink-500` …). 페이지 코드에서 직접 쓰는 것은 지양(그래픽 예외).
- **Semantic**: 역할 중심, Light/Dark 모드별 값. Nuxt UI 변수(`--ui-*`)를 그대로 쓰고, 부족한 브랜드 역할만 `--bb-*`로 확장.
- **Component**: 포커스 링, 라운드, 헤더 높이, 콘텐츠 폭.
- **브랜드 다크 섹션(`bg-brand-surface`)과 사이트 다크모드(`.dark`)는 별개**. 라이트 모드에서도 히어로는 어둡다.

## Semantic · Component 매핑
| 토큰 | Figma 변수 | CSS 변수 | Tailwind | Light | Dark | 용도 |
|---|---|---|---|---|---|---|
| `semantic.color.primary` | 3 - Tokens/--ui-primary | `--ui-primary` | `bg-primary / text-primary` | {primitive.color.brand.500}<br>#2962ff | {primitive.color.brand.400}<br>#6d94ff | 주 행동(CTA)·강조 채움 |
| `semantic.color.secondary` | 3 - Tokens/--ui-secondary | `--ui-secondary` | `bg-secondary` | {primitive.color.white}<br>#ffffff | {primitive.color.white}<br>#ffffff | 보조버튼 면(블루 주버튼 옆) — 흰색. Solid 전용 |
| `semantic.color.secondaryForeground` | 7 - Barobill/color/secondary-foreground | `--bb-secondary-foreground` | `text-secondary-foreground` | {primitive.color.neutral.900}<br>#101828 | {primitive.color.neutral.900}<br>#101828 | 보조버튼 글자·아이콘(흰 면 위라 모드 무관) |
| `semantic.color.primaryHover` | 7 - Barobill/color/primary-hover | `--bb-primary-hover` | `bg-primary-hover` | {primitive.color.brand.700}<br>#1d45b2 | {primitive.color.brand.300}<br>#a5bdff | 주버튼(primary solid) hover 면 — Light brand-700(진해짐) / Dark brand-300(다크 글자 대비 유지). 기준: 메인 시작 섹션 버튼 |
| `semantic.color.errorHover` | 7 - Barobill/color/error-hover | `--bb-error-hover` | `bg-error-hover` | #d3232c<br>#d3232c | #d85356<br>#d85356 | 위험 버튼(error solid) hover 면 — 기본색에서 살짝 어둡게(oklab 검정 12%) |
| `semantic.color.secondaryHover` | 7 - Barobill/color/secondary-hover | `--bb-secondary-hover` | `bg-secondary-hover` | {primitive.color.neutral.100}<br>#f3f4f6 | {primitive.color.neutral.100}<br>#f3f4f6 | 보조버튼 hover 면 |
| `semantic.color.secondaryLine` | 7 - Barobill/color/secondary-line | `--bb-secondary-line` | `ring-secondary-line` | {primitive.color.neutral.300}<br>#d1d5dc | {primitive.color.white}<br>#ffffff | 보조버튼 테두리 — 라이트 면에서만 보이고 다크 면에선 면과 같은 흰색 |
| `semantic.color.text.dimmed` | 3 - Tokens/--ui-text-dimmed | `--ui-text-dimmed` | `text-dimmed` | {primitive.color.neutral.400}<br>#99a1af | {primitive.color.neutral.500}<br>#6a7282 | 가장 약한 글자 |
| `semantic.color.text.muted` | 3 - Tokens/--ui-text-muted | `--ui-text-muted` | `text-muted` | {primitive.color.neutral.500}<br>#6a7282 | {primitive.color.neutral.400}<br>#99a1af | 보조 글자·캡션 |
| `semantic.color.text.toned` | 3 - Tokens/--ui-text-toned | `--ui-text-toned` | `text-toned` | {primitive.color.neutral.600}<br>#4a5565 | {primitive.color.neutral.300}<br>#d1d5dc | 본문 설명 |
| `semantic.color.text.default` | 3 - Tokens/--ui-text | `--ui-text` | `text-default` | {primitive.color.neutral.700}<br>#364153 | {primitive.color.neutral.200}<br>#e5e7eb | 기본 글자 |
| `semantic.color.text.highlighted` | 3 - Tokens/--ui-text-highlighted | `--ui-text-highlighted` | `text-highlighted` | {primitive.color.neutral.900}<br>#101828 | {primitive.color.white}<br>#ffffff | 제목·강조 글자 |
| `semantic.color.text.inverted` | 3 - Tokens/--ui-text-inverted | `--ui-text-inverted` | `text-inverted` | {primitive.color.white}<br>#ffffff | {primitive.color.neutral.900}<br>#101828 | 반전 면 위 글자 |
| `semantic.color.text.accent` | 7 - Barobill/color/accent | `--bb-accent` | `text-accent` | {primitive.color.brand.600}<br>#2354db | {primitive.color.brand.300}<br>#a5bdff | 브랜드 글자·링크·눈썹·아이콘 |
| `semantic.color.bg.default` | 3 - Tokens/--ui-bg | `--ui-bg` | `bg-default` | {primitive.color.white}<br>#ffffff | {primitive.color.neutral.900}<br>#101828 | 페이지 배경 |
| `semantic.color.bg.muted` | 3 - Tokens/--ui-bg-muted | `--ui-bg-muted` | `bg-muted` | {primitive.color.neutral.50}<br>#f9fafb | {primitive.color.neutral.800}<br>#1e2939 | 연한 면(섹션 구분) |
| `semantic.color.bg.elevated` | 3 - Tokens/--ui-bg-elevated | `--ui-bg-elevated` | `bg-elevated` | {primitive.color.neutral.100}<br>#f3f4f6 | {primitive.color.neutral.800}<br>#1e2939 | 떠 있는 면·칩 |
| `semantic.color.bg.accented` | 3 - Tokens/--ui-bg-accented | `--ui-bg-accented` | `bg-accented` | {primitive.color.neutral.200}<br>#e5e7eb | {primitive.color.neutral.700}<br>#364153 | 더 진한 면 |
| `semantic.color.bg.inverted` | 3 - Tokens/--ui-bg-inverted | `--ui-bg-inverted` | `bg-inverted` | {primitive.color.neutral.900}<br>#101828 | {primitive.color.white}<br>#ffffff | 반전 면 |
| `semantic.color.bg.accentSoft` | 7 - Barobill/color/accent-soft | `--bb-accent-soft` | `bg-accent-soft` | {primitive.color.brand.50}<br>#f2f6ff | #132045<br>#132045 | 브랜드 연한 면(아이콘 배경 등) |
| `semantic.color.bg.statCardEdge` | 7 - Barobill/color/stat-card-edge | `--bb-stat-card-edge` | — | #e2e9fb<br>#e2e9fb | #1c2333<br>#1c2333 | 운영 안정성 통계 카드 그라데이션 양끝 색(가운데는 --ui-bg) |
| `semantic.color.bg.heroImageDim` | 7 - Barobill/color/hero-image-dim | `--bb-hero-image-dim` | — | rgba(255, 255, 255, 0)<br>rgba(255, 255, 255, 0) | rgba(23, 23, 23, 0.9)<br>rgba(23, 23, 23, 0.9) | 히어로 배경 이미지 위 덮개. Light 투명, Dark에서 이미지를 --ui-bg 톤으로 누름 |
| `semantic.color.bg.brandSurface` | 7 - Barobill/color/surface-brand | `--bb-surface-brand` | `bg-brand-surface` | {primitive.color.neutral.900}<br>#101828 | {primitive.color.neutral.950}<br>#030712 | 브랜드 다크 섹션 면(히어로·02-1·하단 CTA). 사이트 다크모드와 별개로 라이트에서도 어두움 |
| `semantic.color.bg.brandSurfaceRaised` | 7 - Barobill/color/surface-brand-raised | `--bb-surface-brand-raised` | `bg-brand-surface-raised` | {primitive.color.neutral.800}<br>#1e2939 | {primitive.color.neutral.900}<br>#101828 | 브랜드 다크 섹션 안의 패널 |
| `semantic.color.bg.brandSurfaceDeep` | 7 - Barobill/color/surface-brand-deep | `--bb-surface-brand-deep` | `to-brand-surface-deep` | {primitive.color.navy.950}<br>#061226 | {primitive.color.navy.950}<br>#061226 | 브랜드 다크 면 그라데이션 끝색. bg-linear-to-b from-brand-surface to-brand-surface-deep |
| `semantic.color.border.default` | 3 - Tokens/--ui-border | `--ui-border` | `border-default` | {primitive.color.neutral.200}<br>#e5e7eb | {primitive.color.neutral.800}<br>#1e2939 | 기본 테두리·구분선 |
| `semantic.color.border.muted` | 3 - Tokens/--ui-border-muted | `--ui-border-muted` | `border-muted` | {primitive.color.neutral.200}<br>#e5e7eb | {primitive.color.neutral.700}<br>#364153 | 약한 구분선 |
| `semantic.color.border.accented` | 3 - Tokens/--ui-border-accented | `--ui-border-accented` | `border-accented` | {primitive.color.neutral.300}<br>#d1d5dc | {primitive.color.neutral.700}<br>#364153 | 강한 테두리·hover |
| `semantic.color.border.inverted` | 3 - Tokens/--ui-border-inverted | `--ui-border-inverted` | `border-inverted` | {primitive.color.neutral.900}<br>#101828 | {primitive.color.white}<br>#ffffff | 반전 테두리 |
| `semantic.color.border.accent` | 7 - Barobill/color/accent-line | `--bb-accent-line` | `border-accent-line` | {primitive.color.brand.300}<br>#a5bdff | {primitive.color.brand.700}<br>#1d45b2 | 브랜드 테두리(hover·선택) |
| `component.focusRing` | 7 - Barobill/color/focus-ring | `--bb-focus-ring` | — | {primitive.color.brand.500}<br>#2962ff | {primitive.color.brand.400}<br>#6d94ff | 키보드 포커스 링 |
| `component.radius.default` | 7 - Barobill/radius/control | `--ui-radius` | — | 6px<br>6px | —<br> | Nuxt UI --ui-radius. rounded-xs(×0.5)·sm(×1)·md(×1.5)·lg(×2)·xl(×3)·2xl(×4)·3xl(×6)이 모두 여기서 파생 |
| `component.radius.cardLg` | — | `--bb-radius-card-lg` | — | 24px<br>24px | —<br> | 큰 카드(폭 360 이상·높이 200 이상) — rounded-card-lg |
| `component.radius.cardMd` | — | `--bb-radius-card-md` | — | 20px<br>20px | —<br> | 중간 카드(1-1 사례 카드 등 결정된 예외) — rounded-card-md |
| `component.radius.cardSm` | — | `--bb-radius-card-sm` | — | 16px<br>16px | —<br> | 작은 카드(문제 칸·효과 띠·배너·높이 200 미만) — rounded-card-sm |
| `component.header.height` | 7 - Barobill/layout/header-height | `--ui-header-height` | — | 64px<br>64px | —<br> |  |

## Primitive
| 토큰 | 값 |
|---|---|
| `primitive.color.brand.50` | #f2f6ff |
| `primitive.color.brand.100` | #e5ecff |
| `primitive.color.brand.200` | #ccd9ff |
| `primitive.color.brand.300` | #a5bdff |
| `primitive.color.brand.400` | #6d94ff |
| `primitive.color.brand.500` | #2962ff |
| `primitive.color.brand.600` | #2354db |
| `primitive.color.brand.700` | #1d45b2 |
| `primitive.color.brand.800` | #17378f |
| `primitive.color.brand.900` | #122b70 |
| `primitive.color.brand.950` | #0b1b47 |
| `primitive.color.white` | #ffffff |
| `primitive.color.navy.700` | #1a2e7a |
| `primitive.color.navy.800` | #111c4a |
| `primitive.color.navy.900` | #0a1236 |
| `primitive.color.navy.950` | #061226 |
| `primitive.color.sky.500` | #00aeff |
| `primitive.color.neutral.50` | #f9fafb |
| `primitive.color.neutral.100` | #f3f4f6 |
| `primitive.color.neutral.200` | #e5e7eb |
| `primitive.color.neutral.300` | #d1d5dc |
| `primitive.color.neutral.400` | #99a1af |
| `primitive.color.neutral.500` | #6a7282 |
| `primitive.color.neutral.600` | #4a5565 |
| `primitive.color.neutral.700` | #364153 |
| `primitive.color.neutral.800` | #1e2939 |
| `primitive.color.neutral.900` | #101828 |
| `primitive.color.neutral.950` | #030712 |
| `primitive.font.family.sans` | "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif |
| `primitive.font.family.mono` | "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace |
| `primitive.space.unit` | 8px |

## 대비 검사 (WCAG 2.1 AA, 본문 4.5:1)
| 모드 | 글자 | 배경 | 대비 | 결과 |
|---|---|---|---|---|
| light | semantic.color.text.default | semantic.color.bg.default | 10.3 | 통과 |
| light | semantic.color.text.toned | semantic.color.bg.default | 7.56 | 통과 |
| light | semantic.color.text.muted | semantic.color.bg.default | 4.84 | 통과 |
| light | semantic.color.text.accent | semantic.color.bg.default | 6.25 | 통과 |
| light | semantic.color.text.accent | semantic.color.bg.muted | 5.98 | 통과 |
| light | semantic.color.text.muted | semantic.color.bg.muted | 4.63 | 통과 |
| light | button label | semantic.color.primary | 4.9 | 통과 |
| dark | semantic.color.text.default | semantic.color.bg.default | 14.33 | 통과 |
| dark | semantic.color.text.toned | semantic.color.bg.default | 12.05 | 통과 |
| dark | semantic.color.text.muted | semantic.color.bg.default | 6.82 | 통과 |
| dark | semantic.color.text.accent | semantic.color.bg.default | 9.57 | 통과 |
| dark | semantic.color.text.accent | semantic.color.bg.muted | 7.91 | 통과 |
| dark | semantic.color.text.muted | semantic.color.bg.muted | 5.64 | 통과 |
| dark | button label | semantic.color.primary | 6.19 | 통과 |
| any | #ffffff | brandSurface | 17.75 | 통과 |
