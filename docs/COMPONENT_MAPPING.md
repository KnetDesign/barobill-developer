# 토큰 · 컴포넌트 개발 전달서

> 2026-12-10 기준. 집계 원본 `app/data/component-usage.json`(자동: `node scripts/components/scan.mjs`) · 토큰 원본 `design-tokens/tokens.json` · 연결 `design-tokens/mapping.json`.
> Figma 라이브러리: **Nuxt UI x Barobill** (YL3VrIHkmk8NhhXthd7PIH) · 시안 파일 BwnalgNTmqhpjy9uGIZGt8.
> 표기: **확정** / **검증된 사실**(코드·라이브러리에서 직접 확인) / **제안**(디렉터 판단, 확정 전) / **미확인**.

## 1. 원칙 (확정)

1. 디자인 값은 `tokens.json` 하나에서 시작한다 → `npm run tokens` → CSS 변수 · Nuxt UI 테마(`app/ui.generated.ts`) · Figma 변수 매핑이 함께 생성된다. 생성물은 손으로 고치지 않는다.
2. 페이지 코드는 팔레트(`text-gray-500`, `bg-blue-600`)가 아니라 시맨틱 클래스만 쓴다. 다크모드는 변수만 바뀌고 클래스는 그대로다.
3. Nuxt UI 컴포넌트는 **① 그대로 → ② 공식 props(variant/color/size) → ③ 테마 기본값(tokens.json `componentDefaults`/`uiTheme`) → ④ 바로빌 조합 컴포넌트(Bb*)** 순서로 해결하고, 페이지에서 `:ui`·스타일 class로 덮어쓰는 것은 마지막 수단이다.
4. 브랜드 다크 섹션(`bg-brand-surface`)에는 `.bb-surface-dark`를 함께 붙인다. 안쪽 컴포넌트가 자동으로 밝은 글자로 바뀌므로 `text-white` 같은 덮어쓰기가 필요 없다. Figma에서는 그 프레임에 `3 - Tokens` 컬렉션을 **Dark 모드로 지정**하는 것과 같다(primary·버튼 글자색은 라이트 값 유지).

## 2. 토큰 ↔ 라이브러리 변수

### 2-1. 컬러 (시맨틱)
| 코드 클래스 | CSS 변수 | Light | Dark | 라이브러리 변수 | 상태 |
|---|---|---|---|---|---|
| `bg-primary` `text-primary` | `--ui-primary` | #2962FF (brand 500) | #6D94FF (400) | 3-Tokens `--ui-primary` → 1-Primary **Barobill** 모드 | 확정 |
| `text-highlighted` | `--ui-text-highlighted` | gray 900 | white | 3-Tokens `--ui-text-highlighted` | 라이브러리 그대로 |
| `text-default` | `--ui-text` | gray 700 | gray 200 | `--ui-text` | 〃 |
| `text-toned` | `--ui-text-toned` | gray 600 | gray 300 | `--ui-text-toned` | 〃 |
| `text-muted` | `--ui-text-muted` | gray 500 | gray 400 | `--ui-text-muted` | 〃 |
| `text-dimmed` | `--ui-text-dimmed` | gray 400 | gray 500 | `--ui-text-dimmed` | 〃 |
| `text-inverted` | `--ui-text-inverted` | white | gray 900 | `--ui-text-inverted` | 〃 |
| `bg-default` / `bg-muted` / `bg-elevated` / `bg-accented` / `bg-inverted` | `--ui-bg*` | white / gray 50 / gray 100 / gray 200 / gray 900 | gray 900 / 800 / 800 / 700 / white | `--ui-bg*` | 〃 |
| `border-default` / `border-muted` / `border-accented` | `--ui-border*` | gray 200 / 200 / 300 | gray 800 / 700 / 700 | `--ui-border*` | 〃 |
| `text-accent` | `--bb-accent` | brand 600 #2354DB | brand 300 | `7 - Barobill/color/accent` ✓ | 확정(접근성: 흰 배경 위 링크·눈썹 글자 대비 4.5:1 확보용) |
| `bg-accent-soft` | `--bb-accent-soft` | brand 50 | #132045 | `7 - Barobill/color/accent-soft` ✓ | 확정 |
| `border-accent-line` | `--bb-accent-line` | brand 300 | brand 700 | `7 - Barobill/color/accent-line` ✓ | 확정 |
| `bg-brand-surface` | `--bb-surface-brand` | gray 900 #101828 | gray 950 | `7 - Barobill/color/surface-brand` ✓ | 확정 |
| `bg-brand-surface-raised` | `--bb-surface-brand-raised` | gray 800 | gray 900 | `7 - Barobill/color/surface-brand-raised` ✓ | 확정 |
| (focus ring) | `--bb-focus-ring` | brand 500 | brand 400 | `7 - Barobill/color/focus-ring` ✓ | 확정 |

- Primary 팔레트 50~950은 라이브러리 `1-Primary / Barobill` 모드와 같은 값이어야 한다(500 = #2962FF). **검증된 사실:** 라이브러리 Barobill 모드의 `alpha/400-*`, `alpha/500-*` 계열이 아직 Nuxt 기본 초록색으로 남아 있다 → 라이브러리 수정 필요.
- Neutral은 Tailwind **gray** = 라이브러리 `2-Neutral / Gray` 모드.
- secondary·success·info·warning·error는 라이브러리 기본값을 그대로 쓴다(시안에서는 UAlert error/warning만 사용).

### 2-2. 라운드 · 간격 · 레이아웃
| 항목 | 값 | 라이브러리 | 상태 |
|---|---|---|---|
| 기본 라운드 `--ui-radius` | 6px | `6-Radius` 컬렉션 **6px 모드** | 확정(v0.5) |
| 카드 라운드 | rounded-2xl(16px) | `7 - Barobill/radius/card` | 확정(2026-12-11 사용자) |
| 간격 | Tailwind 4px 단위 | `Spacing` 그대로 | 라이브러리 그대로 |
| 콘텐츠 폭 `bb-container` | 1440에서 1216 · 넓을 때 최대 1376 · 좌우 여백 20 / 32(md) / 112(1440) | `7 - Barobill/layout/*` ✓ | 확정(화면설계 기준) |
| 섹션 상하 `bb-section` | 64 / 96(md) / 120(lg) · 촘촘한 섹션 64 / 96 | `layout/section-y-*` ✓ | 확정 |
| 그리드 | 12단 · gap 32 | `layout/grid-gap` ✓ | 확정 |
| 헤더 높이 | 64 | `--ui-header-height` | 확정 |

### 2-3. 타이포 (Pretendard)
| 코드 클래스 | 모바일 | md | lg | 굵기 | 라이브러리 |
|---|---|---|---|---|---|
| `text-display` | 28/36 | 32/40 | 48/60 | 700 | `4-Font` 사이즈 조합 → `Barobill/Display/Mobile·Tablet·Desktop` ✓ |
| `text-h1` | 28/36 | 30/40 | 40/52 | 700 | `Barobill/H1` ✓ |
| `text-h2` | 28/36 | — | 32/40 | 700 | `Barobill/H2` ✓ |
| `text-h3` | 18/26 | — | 22/32 | 700 | `Barobill/H3` ✓ |
| `text-title` | 18/28 | | | 700 | `Barobill/Title` ✓ |
| `text-body` | 16/24 | | | 400 | `Barobill/Body` ✓ |
| `text-small` | 14/20 | | | 400 | `Barobill/Small` ✓ |
| `text-caption` | 12/16 | | | 400 | `Barobill/Caption` ✓ |
| `text-eyebrow` | 14/24 | | | 600 | `Barobill/Eyebrow` ✓ |

- Nuxt UI `ui` prop 안에서는 커스텀 유틸 대신 `~/ui.generated`의 `type.*`(임의값 클래스)을 쓴다. tailwind-merge가 `text-h1`을 색상 클래스로 오인해 지우기 때문(검증된 사실).

## 3. Nuxt UI 컴포넌트 분류 (자동 집계, 63개 파일)

| 분류 | 컴포넌트 | 라이브러리 이름 · 매핑 |
|---|---|---|
| **그대로** | UFormField(14) · UInput(10/11) · UBreadcrumb(9) · UCheckbox(6) · UTextarea(2) · USelect · UPagination · UTooltip · UKbd · UPage · UPageAside · UPageBody · UPageGrid · UApp · UIcon(45, 색은 시맨틱 클래스) | 라이브러리 컴포넌트 그대로. 입력류 기본 size **lg**(componentDefaults) |
| **props 변형** | UButton(59/67) · UBadge(15/18) · UAlert(subtle error/warning) · UTabs(link) · URadioGroup(variant card) · UStepper(vertical md) | `UButton color=primary variant=solid size=xl` → **ButtonPrimary · Variant=Solid · Size=xl**. neutral은 ButtonNeutral. Badge도 같은 규칙(BadgePrimary/BadgeNeutral · Variant · Size) |
| **테마 기본값으로 흡수** | UStepper(size lg, 아이콘 원 accent-soft, 선 accented, 설명 최대폭 320) · UButton(lg/primary/solid) · UBadge(md/primary/soft) · UInput(lg) · UTabs(md/link) · Card/PageCard(soft) | tokens.json `componentDefaults` · `uiTheme`. 라이브러리 컴포넌트의 **기본 variant를 같은 값으로 맞춰야 함** |
| **덮어쓰기 남음(20곳)** | 아래 4장 | |

자주 쓰는 Button 조합(집계 상위): `size=xl`(히어로·CTA 주버튼) ×12 · `link/neutral`(텍스트 링크 →) ×10 · `secondary`(보조 버튼, 흰 면 Solid → **ButtonSecondary · Variant=Solid**) ×6 · `outline/neutral` ×1 · `size=lg` ×5.

## 4. 남은 덮어쓰기와 처리안

| 위치 | 현재 | 처리안 | 상태 |
|---|---|---|---|
| ProductCta · SubCta 보조 링크 버튼 | `link/neutral` + `text-toned hover:text-highlighted` | 다크 면 링크 버튼 공통 → `componentDefaults.button` compoundVariant(link+neutral)를 `text-toned`로 | 제안 |
| support/faq 탭 버튼 3 · 검색 UInput | `bg-default`, `:ui` | 화면설계 "칩형 카테고리 탭" — UTabs `variant=pill`로 교체 검토 | 제안 |
| HomeHero · ProductHero 배지 | `rounded-full` (+bg-muted) | 히어로 칩 공통 → **Bb/Chip** 또는 badge variant `pill` 추가 | 제안 |
| HomeSolutions UBadge · UPageCard | `bg-default`, `:ui` | **BbIconCard**로 통일(이미 4곳 적용) | 제안 |
| AppHeader(UButton 2 · UDropdownMenu 2 · USlideover · UAvatar 2) | 히어로 위 투명 헤더 · 메뉴 폭 · 아바타 색 | 헤더 전용 `uiTheme` 슬롯으로 이동, 투명 모드는 AppHeader prop | 제안 |
| DocsShell UNavigationMenu | 세로 문서 내비 간격 | `uiTheme.navigationMenu`로 이동 | 제안 |
| signup UStepper | 가입 단계 작은 크기 | `size=sm` props로 대체 가능한지 확인 | 미확인 |
| BbFeatureSplit UAccordion | 큰 제목 아코디언 | Bb 컴포넌트 내부라 허용(외부 노출 없음) | 유지 |

## 5. 바로빌 조합 컴포넌트 (Bb*)

| 코드 | Figma 이름(제안) | 구성(Nuxt UI) | 주요 props | 사용 |
|---|---|---|---|---|
| `BbSectionHeader` | Bb/SectionHeader — align=split·stack·center | (마크업) | eyebrow, title, lead, align | 30 |
| `BbImageBox` | Bb/ImageBox — tone=default·inverse | (자리표시) | label, ratio, tone | 9 |
| `BbFaqSection` | Bb/FaqSection — icon=chevron·plus | UAccordion | eyebrow, title, items, link, icon, tone | 6 (메인·상품·솔루션·지원) |
| `BbIconCard` | Bb/IconCard — surface=muted·default · iconTone=soft·plain | UIcon | icon, title, desc, label, surface | 4 |
| `BbLinkCard` | Bb/LinkCard — state=default·hover·current | UBadge | to, icon, title, desc, current | 상품 관련 API |
| `AppHeader` · `AppLogo` · `UColorModeButton` | Bb/Header — Device=Desktop·Mobile × Surface=Default·Inverse · Bb/Logo · Bb/NavItem · Bb/ThemeToggle | UButton(Neutral Ghost · Primary Solid) | label, dropdown, state(active) | 전 화면 헤더 |
| `BbStartSection` | Bb/StartSection | UStepper · UButton | — | 메인·상품 |
| `BbFeatureSplit` | Bb/FeatureSplit | UAccordion · UButton | — | 메인 |
| `SubHero` · `SubSteps` · `SubCta` · `SubPartnerDiagram` | Sub/* | UBreadcrumb · UButton | — | 서브 페이지 |
| `Product*` 9종 | Product/* | 위 Bb 조합 | `data` 1개 | 상품 상세 13종 공통 템플릿 |
| `DocsShell` | Docs/Shell | UPage · UNavigationMenu · UTabs | — | 문서 2종 |
| `ConfirmTag` | (검토 전용, 운영 제외) | UTooltip | — | `?clean=1`이면 숨김 |

### 5-1. 라이브러리 Bb 컴포넌트 ↔ Nuxt UI ↔ 코드 대응표 (2026-12-24, 검증된 사실)

라이브러리 `🔵 Barobill` 페이지의 Bb 세트 38개 기준. 「메인」은 시안 `00 메인 · PC 1440 · Light`에 인스턴스로 들어갔는지, 「코드」는 `app/components`에서 쓰는지를 직접 확인한 결과다.
읽는 법: Nuxt UI로 되는 건 Nuxt 컴포넌트를 그대로 쓰고, Bb는 그걸 감싼 바로빌 패턴이다. 그래서 겹쳐 보여도 개발은 한 번만 만든다.

| Figma (Bb) | 기반 Nuxt UI | 코드 | 상태 |
|---|---|---|---|
| Bb/FaqItem · Bb/FaqAccordion | Accordion | `BbFaqSection` (UAccordion) | 메인 적용 |
| Bb/FeatureAccordion | Accordion | `BbFeatureSplit` (UAccordion) + `Graphic*` | 메인 적용 |
| Bb/StepItem | Stepper_Item | `BbStartSection` | 메인 적용 |
| Bb/SolutionCard | — | `home/*` 안 마크업 | 메인 적용 |
| Bb/InverseButton | Button | UButton + `.bb-surface-dark` (별도 컴포넌트 없음) | 메인 적용 |
| Bb/Header · NavItem · ThemeToggle · Logo | Button · ColorModeButton | `AppHeader` · `AppLogo` · `UColorModeButton` | 메인 적용 |
| Bb/GNB · MegaLink · GNBDocsCard | — | `AppHeader` 메가메뉴 | 메인 적용 |
| Bb/Footer · FooterLink | — | `AppFooter` | 메인 적용 |
| Bb/MobileMenu | — | `AppHeader` 모바일 | 서브만 적용 |
| Bb/LinkCard | Badge · Icon | `BbLinkCard` | 서브만 적용 |
| Bb/IconCard | Icon | `BbIconCard` | 코드만 (시안 미연결) |
| Bb/SectionHeader | — | `BbSectionHeader` | 코드만 |
| Bb/ImageBox | Icon | `BbImageBox` | 코드만 |
| Bb/LogoMarquee | — | `BbLogoMarquee` | 코드만 (메인 로고 띠는 일반 프레임) |
| Bb/StickyCta | Button | `BbStickyCta` | 코드만 |
| Bb/CaseCard | — | `HomeCases` 안 마크업(`data-component="BbCaseCard"`) | 코드만 (메인 도입 사례는 일반 프레임) |
| Bb/Chip | Badge와 비슷하나 별도 | 없음 | 예정 |
| Bb/MethodBadge | Badge | 없음 | 예정 (개발 문서) |
| Bb/ConsoleButton · HeaderProfile · Header Auth=True | Button · DropdownMenu | 없음 | 예정 (로그인 상태) |
| Bb/DocsSubnav · EndpointBar · ParamField · DocsFeedback · SpecRow · SpecTable · CodePanel | Tabs · Badge 등 | `DocsShell` 일부 | 예정 (개발 문서) |
| Bb/ConfirmModal | Modal | 없음 | 예정 |
| Bb/WhyCard | — | 그래픽만 `GraphicRetention` · `GraphicCostBars`에 남음 | 예전 작업 (FeatureAccordion으로 대체) |
| Bb/StartSteps | Stepper | 없음 | 예전 작업 (StepItem 조합으로 대체) |
| Bb/SceneLinkCard | — | 없음 | 예전 작업 (SolutionCard로 대체) |
| Icon/Object/* 66 · Icon/Line/* 17 | — | 변수 `--bb-icon-{hue}-{role}` · `--bb-icon-line-{hue}` | 신규 (게시 대기) |

헷갈리기 쉬운 쌍: StepItem↔Stepper_Item, FaqItem↔Accordion, Chip↔Badge, InverseButton↔ButtonNeutral. 앞쪽(Bb)이 뒤쪽(Nuxt)을 감싸거나 다크 배경용으로 바꾼 것이다. 라이브러리 각 세트 설명 첫 줄 「Nuxt UI 관계」에도 같은 내용이 있다.

## 6. 라이브러리 작업 현황 (2026-12-11 반영)

1. ✓ Barobill 확장 변수 `7 - Barobill` 20개(color 6 · graphic 2 · layout 10 · radius 2), Light/Dark, 스코프·Code syntax 지정.
2. ✓ `1-Primary / Barobill` 알파 계열 초록색 → 브랜드 블루(400 #6D94FF · 500 #2962FF)로 수정.
3. ✓ 텍스트 스타일 `Barobill/*` 17개(10종, 반응형 단계별) — Pretendard, `font-family` 변수 바인딩.
4. ✓ `🔵 Barobill` 페이지에 Bb 컴포넌트 8종: SectionHeader · IconCard · LinkCard · ImageBox · FaqItem · MethodBadge(Badge 인스턴스) · Chip(Badge 인스턴스) · CodePanel(3-Tokens Dark 모드 예시). 노드·키는 `design-tokens/figma-library.json`.
5. 남은 것: 라이브러리 **게시(Publish)** — 사용자. 기본 variant 맞추기(Button lg · Badge md soft · Input lg)는 라이브러리 원본을 바꾸는 공통 변경이라 디자인팀 확인 후. `2 - Neutral` 기본 모드(Neutral)·`6 - Radius` 기본 모드(4px)는 코드(Gray·6px)와 달라 시안 파일에서 모드 지정으로 맞춘다.
6. 다음 후보: Bb/StartSection · Bb/FeatureSplit · Sub/Hero · GNB(로그인/비로그인 상태).

## 7. Code Connect
Figma 계정은 Code Connect 사용 조건 충족(2026-11-27 확인). Vue/Nuxt 공식 지원 범위는 **미확인** → 그 전까지 이 문서 + Figma 변수 Code syntax로 대체.
