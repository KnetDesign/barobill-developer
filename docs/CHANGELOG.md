# CHANGELOG

## 2026-12-30 · 시안 대조 토큰 정리
- 연동·보안(ProductSecurity) 다크 면: 단색 #101828 → 시안대로 #101828→#061226 세로 그라데이션. 토큰 `navy.950`·`bg.brandSurfaceDeep`(`to-brand-surface-deep`) 추가.
- 카드 라운드 토큰 `rounded-card-lg/md/sm` = 24/20/16 추가(DECISIONS 2026-12-24). 기존 화면 클래스는 아직 바꾸지 않음.
- 강조 글자색은 코드·시안 모두 #2354db로 차이 없음 확인.

## v0.5.8 — 2026-12-15 · 메인 UX 개선 4건(사용자 승인)
- WHY 카드 목업: 근거 글자(유지율 기준일·비용 막대 라벨·문서 노드·200 OK) 13px 이상, 장식용 코드 줄은 회색 막대.
- 고객 사례 피처 카드: 브랜드 다크 면 → 흰 카드(bg-default)+테두리, 로고(현재 워드마크) 원색.
- 02-1~02-3 기능 섹션(BbFeatureSplit): 열린 아코디언 항목에 맞춰 왼쪽 그래픽이 해당 부분을 강조(탭형 연동, 0.3s), 열린 항목은 제목 accent + 왼쪽 2px 선, 트리거 아이콘은 셰브런 하나로 통일. 02-3 그래픽은 설문 카드 → 비용 명세 카드(GraphicFeeSheet, 항목 3개와 1:1).
- 모바일(<lg) 하단 고정 CTA(BbStickyCta) '테스트 시작하기': 스크롤 35%부터 표시, 하단 CTA 섹션 도달 시 숨김. 맨 위로 버튼은 그 위로 이동.

## v0.5.7 — 2026-12-15
- Primary 솔리드 hover 기준을 메인 시작 섹션 버튼으로 확정: Light #2962FF → brand-700 #1d45b2, Dark #6d94ff → brand-300 #a5bdff(active 동일). 라이브러리 `7 - Barobill/color/primary-hover`도 primary-700/300 alias.
- 브랜드 다크 섹션(히어로·하단 CTA)에서 primary-hover가 다크 값으로 바뀌던 문제 수정.

## v0.5.6 — 2026-12-14 · 호버·카드 모션 정리
- 버튼 호버 통일: 솔리드(primary·error)는 라이트/다크 모두 살짝 어두워짐(`primary-hover`·`error-hover` 토큰), outline·ghost·soft는 그레이 틴트, 전환 0.2s ease-out. 다크모드 outline·ghost·텍스트 링크는 대비 때문에 밝은 틴트 유지. 라이브러리 버튼 4세트 Hover 반응 Smart animate 0.2s Ease out.
- 라이브러리↔코드 대조 후 맞춤: Primary Link Hover 글자 = `primary-soft-text`(코드 brand-700/300), Neutral Solid Hover = inverted 90%, Secondary Subtle Focus 면 = elevated, 업무 목적 카드 호버 그라데이션 84% 지점 primary 15%.
- 업무 목적 카드(HomeSolutions): 블루 그라데이션 호버. 물결 글로우 시도는 사용자 요청으로 되돌림(2f49710).
- Why 바로빌 카드 호버 1.0s, 기능 아코디언(FeatureSplit) 제목 상단 고정, 고객 사례 카드 링크·호버, 로고 마퀴(BbLogoMarquee).

## v0.5.5 — 2026-12-14 · 확정 문구 반영(시안)
- 코드는 화면설계서 확정 문구와 이미 일치(재대조).
- Figma 시안: 상품 FAQ 확정 답 21곳 채움, 「7 자주 묻는 질문」 Light·Dark 질문/분류/답 뒤바뀜 22건 수정, 전자문서 '(REST) …' 표기 3곳. 상세 `docs/CONTENT_QA.md`.
- 펼침 문구: 시안 메인 접힌 아코디언 답 53곳·기본구조 '자주 막히는 곳'(Bb/FaqItem 교체) 채움. 코드 SaaS·재판매 FAQ (제안) 답 2건을 확정 전 표시로, 탈퇴 사유 선택지에 확인 태그.

## v0.5.4 — 2026-12-11
- 사용자 결정 반영: 메인 히어로 제목 58/75(type-hero: 모바일 28/36 · sm 32/40 · md 48/60 · lg 58/75), FAQ 아이콘 chevron 통일(BbFaqSection icon prop 삭제), 비용 비교 막대 가로형(Figma 시안 PC·모바일 변경, 코드는 기존 가로형 유지).
- 메인 헤더: 히어로(다크 면) 위에서는 투명, 히어로가 헤더 아래로 지나가면 흰 헤더로 0.3초 전환(`data-header-solid-after` 기준). Light/Dark · 1440/390 확인.
- Figma 시안: 로컬 카드형 아코디언 85개 → 라이브러리 Bb/FaqItem 교체.

## v0.5.3 — 2026-12-11
- BbFaqSection: FAQ 답의 정의 목록(defs, 항목별 하위 목록)·글머리 목록(list)·덧붙임(note) 렌더링. 계좌·문자·카카오 FAQ 4건 전체 답 노출. Light/Dark 확인.
- Figma 시안: 메인 모바일 390(「00 메인 · Mobile 390 · Light」) 신규 — 메인 기준 26:2. Light-2(183:22099)는 컨셉 탐색용으로 기준에서 제외.

## v0.5.2 — 2026-12-11 · 내용 검수(화면설계서 12-09 사본 ↔ 코드)
- 상품 FAQ 답 4건 수정: 생성 스크립트가 `<div class="a">`(정의 목록·글머리 목록이 있는 답)를 건너뛰고 다음 답을 끌어오던 버그. 계좌 '계좌를 등록하려면…' · 카카오 '알림톡과 브랜드톡…' · '카카오톡으로 받지 못하면…' · 문자 '안내 문자도 권한·발신번호가 필요한가요?'(빈 답이었음). `scripts/wireframe/products.py` 수정 후 재생성
- FAQ 데이터에 `defs`(정의 목록, 항목별 하위 목록) · `list` · `note` 추가(`FaqItem` 타입). **BbFaqSection 렌더링은 키트 스레드에 요청**(지금은 첫 문장만 보임)
- 기능 칸 앞 REST 전용 표시(ptag)가 글자에 붙던 것 → '(REST) …'로 띄움(전자문서 사양표 3곳, FAQ 2곳)
- 메뉴 이름을 화면설계서와 맞춤(`utils/site.ts`): '예금주 성명 조회' · '재판매로 수익 내기'(설명 '판매가를 정하거나 요율로 매월 정산') · 솔루션 묶음 '기업 내부 업무 효율화' / '고객 서비스 확대·사업 확장'. 레지스트리 이름·MAIN.md 모바일 메뉴 순서도 같이
- 폼·상태 화면: 이용문의(관심 API 버튼 aria-pressed, 업무시간 외 문장·제출 후 화면 확인 태그), 제안서(360에서 표지 숨김, 발송 방식 확인 태그), 회원가입(완료 문구 '테스트 · 운영 인증키', SSO·2택 변경 확인 태그), 탈퇴(로그아웃 상태 안내, 인증키 항목 확인 태그, 확인창을 화면설계서대로 SSO 재인증으로)
- 상세: `docs/CONTENT_QA.md`

## v0.5.1 — 2026-12-11 · tosspayments 에셋 삭제 · Nuxt UI 키트로 일원화
- 시안 파일의 레퍼런스 캡처 잔재 삭제: 변수 컬렉션 `www.tosspayments.com`(2,222개) · 텍스트 스타일 `www.tosspayments.com/Noto Sans KR/*` 108개 · 컬러 스타일 50개. 이제 시안 파일의 로컬 변수·스타일은 0개이고, 모두 라이브러리(Nuxt UI x Barobill)에서 가져온다
- 삭제 전 시안 화면의 tosspayments 바인딩 509건을 라이브러리 변수로 교체: 섹션 상하 120 → 7 - Barobill layout/section-y-desktop, 흰색 → 0 - Nuxt UI Colors/White, 굵기·선 두께는 값으로. 🔍 Reference 페이지 캡처는 연결만 끊고 보이는 값은 그대로
- 칩 135개 → Nuxt UI **Badge** md: 라이트 화면 Neutral Subtle 45 · 브랜드 다크 섹션 Neutral Outline 78(배경 없던 글자형 칩) · Primary Soft 9 · Warning Soft 3
- '○○ 보기 →' 같은 프레임 링크 31개 → **ButtonPrimary Link**(text-sm → md, text-base → xl) + arrow-right, 좌우 패딩 0(코드 `variant="link" class="px-0"`)
- 라이브러리 **Bb/FaqItem** 확장(게시 필요): 질문 글자 Barobill/Title, Leading icon(boolean + 아이콘 교체)·Badge(boolean) 옵션, surface=flush(구분선형) 추가, open↔closed 클릭 토글. 게시 후 시안 로컬 아코디언 31세트(인스턴스 166개)를 이것으로 교체하고 로컬 세트 삭제 예정
- 점검: 시안 글자 폰트는 Pretendard·JetBrains Mono(코드 목업)만 사용. 스크립트 `scripts/figma/kit-cleanup.figma.js`

## v0.5.0 — 2026-12-11 · 헤더·로고·카드 컴포넌트화 · 메인 화면설계서 대조
- 시안 헤더 30개 → Bb/Header(현재 메뉴 표시, 클릭 이동·GNB 호버 유지), 푸터 로고 28개 → Bb/Logo, 로컬 ThemeToggle 삭제
- 함께 쓰는 API 카드 45개 → Bb/LinkCard, '현재 보고 있는 API' 배지 → Nuxt UI Badge
- 라이브러리: Bb/Footer 추가, Nuxt UI 기본 Logo를 바로빌 로고로 교체, Bb/LinkCard 화살표 오른쪽 고정
- 메인 PC 화면설계서 대조 후 문구 수정: H1 쉼표('기술의 연결,') · WHY 카드 1 '2009년 연동 고객 유지율' · 카드 2 설명(카드 1 문구가 복사돼 있던 것) · 02-1 아코디언 설명 2~4번(모두 1번 문구였던 것, 4번은 열리지 않는 프레임이라 아코디언으로) · 02-3 섹션(02-1 문구가 그대로 복사돼 있던 것 → 03 비용 경쟁력 눈썹·제목·서브·아코디언 3개·단가 안내·요금 안내 보기) · FAQ 답 5개(4개가 '답변 문구 확정 전'), 첫 항목만 열림, 열림/닫힘 아이콘 뒤바뀜 수정
- 메뉴 이름 화면설계서 기준: 예금주 성명 조회 · 재판매로 수익 내기(시안 54곳·Bb/Footer)
- 점검 결과와 남은 일: `docs/COMPONENT_AUDIT.md`

## v0.4.9 — 2026-12-11 · 폰트 스타일 전체 연결
- 시안 전체 글자 4,425개 중 스타일 없는 303개 점검
- Nuxt UI·기존 Barobill 스타일로 되는 것 151개 연결: text-xs/semibold 56(단계 번호·칩) · Barobill/Title 60 · H1/Desktop 5(40/54→40/52) · H3/Desktop 6(22.5→22) · text-lg/regular 6(18.8/32→18/28) · 입력칸 text-sm/base 9 · 기타 9. 수치가 조금 다른 것은 라이브러리 값으로 맞춤
- '현재 보고 있는 API' 배지 13개 → Nuxt UI Badge(Neutral · Subtle · sm) 인스턴스
- 메인 전용 Barobill 텍스트 스타일 7개 라이브러리 추가(게시 필요): Hero 58/75 · Statement 45/62 · Logo Label 15/22 · Compact 13/20 · Compact Label 13/20 · Micro 11/16 · Micro Label 11/16. tokens.json typography에도 같은 이름으로 추가(status decide, 코드 화면은 아직 미적용)
- 게시 후 연결 예정 약 140개(히어로·문장 제목·고객 로고 글자·표 13px·칩 11px). 스크립트 `scripts/figma/text-styles-remaining.figma.js`(PHASE=B)
- 예외로 둔 글자: 그래픽 목업 속 축소 글자(소수점 크기) · 코드 목업(JetBrains Mono) · 로고 이미지 글자(W CONCEPT 등) · 93.3% 수치 · 굵기가 섞인 문단 · 정의 목록의 * 표시 · FAQ 카테고리 태그(10/12)
- 발견: 시안 메인 히어로는 58/75인데 코드 HomeHero는 type-display(48/60) — 메인 확정 시 코드 반영 여부 결정 필요
- 수정: 메인 '개발 문서 자원' 칩 OpenAPI 글자 줄바꿈 → 칩 좌우 여백 8→4

## v0.4.8 — 2026-12-11 · 헤더·로고 라이브러리 컴포넌트화
- 라이브러리(Nuxt UI x Barobill · 🔵 Barobill)에 바로빌 전용 컴포넌트 추가: **Bb/Logo**(Tone=Default·Inverse, AppLogo.vue SVG) · **Bb/NavItem**(Surface × State=Default·Hover·Active, Label·Dropdown 속성, 폭 hug) · **Bb/ThemeToggle**(Surface × Theme × State, Nuxt UI Ghost lg Square 래퍼, 36×36) · **Bb/Header**(Device=Desktop·Mobile × Surface=Default·Inverse)
- Bb/Header 안의 로그인 · 테스트 시작하기 · 모바일 메뉴는 Nuxt UI Button(Neutral Ghost lg / Primary Solid lg) 그대로 사용 — 새 버튼 만들지 않음
- Default = bg-default 85% + 배경 블러 16 + 하단 border(코드 AppHeader solid), Inverse = 투명(브랜드 다크 히어로 위)
- 다음: 사용자 라이브러리 게시 → 시안 헤더 28개 + 모바일 헤더를 Bb/Header 인스턴스로 교체, 화면별 활성 메뉴 지정, GNB 호버 메뉴 재연결, 시안 로컬 Bb/ThemeToggle 폐기

## v0.4.7 — 2026-12-11 · 라이브러리 게시 후 전체 반영 점검
- 라이브러리 게시 확인: 호버(alpha/--ui-primary-75)가 #2962FF로 바뀜, 7 - Barobill · Barobill/* · ButtonSecondary 사용 가능
- 다크 전환 점검: 모드에 반응하지 않던 색을 시맨틱 토큰으로 — accent(7 - Barobill) 846 · accent-soft 70 · --ui-bg 45(헤더 반투명 흰 배경 포함, 투명도 유지) · elevated/accented/highlighted 5
- 브랜드 다크 섹션 62곳에 7 - Barobill도 Dark 지정, 라이트/다크 전환 버튼이 3 - Tokens와 7 - Barobill을 함께 전환
- 흰 보조버튼 40개 → ButtonSecondary · Solid · xl (+호버)
- 텍스트: Barobill/* 스타일 788개 연결(값이 같은 것), 푸터 14/22 글자 56개는 Barobill/Small(14/20)로 맞춤
- 남은 예외: 단계 번호(12/20)·고객 로고 자리(13/19.5)·그래픽 목업 글자는 맞는 스타일이 없어 유지. 앞쪽 아이콘 버튼 4개 · 빨간 탈퇴 버튼 · 브랜드 다크 헤더 흰 로그인 유지
- 스크립트: `scripts/figma/text-styles-barobill.figma.js`, `buttons-library.figma.js`(SECONDARY 키 추가)

## v0.4.6 — 2026-12-11 · 라이브러리 설정 우선 · primary #2962FF
- 시안 버튼 176개(헤더 55개 포함 총 231개) → 라이브러리 Button 인스턴스(크기·간격·상태는 라이브러리 값): ButtonPrimary Solid xl/lg · Link, ButtonNeutral Outline · Link · Ghost. 뒤쪽 화살표는 IconTrailing(arrow-right), 호버 시 State=Hover. 높이 50 히어로 버튼도 코드와 같은 xl(40)
- 브랜드 다크 섹션: primary를 #2962FF로 고정(코드 bb-surface-dark와 같음). 사이트 다크모드는 그대로 brand-400
- raw 색 994곳을 라이브러리 팔레트에 연결(값이 정확히 같은 것만: primary-600·300·50, Gray 300·900, Red 500)
- 호버 초록: 라이브러리 `1 - Primary/alpha/500-75`(Barobill 모드)가 게시본에선 초록 #00C16A. 라이브러리 원본은 이미 #2962FF@75로 고쳐져 있어 **게시하면 해결**
- 흰 보조버튼(secondary) 35곳은 라이브러리 --ui-secondary(White) 게시 후 ButtonSecondary로 교체 예정(게시 전엔 파랗게 보여 보류)
- 라이트/다크 전환: 화면 프레임 30개에 고정돼 있던 3 - Tokens=Light 지정을 해제(기본값이 Light라 모양은 같음) → 헤더 전환 버튼의 모드 변경이 화면 전체에 적용. 브랜드 다크 섹션은 Dark 지정 유지
- 스크립트: `scripts/figma/buttons-library.figma.js`, `brand-dark-primary.figma.js`

## v0.4.5 — 2026-12-11 · 시안 프로토타입 · 라이브러리 연결
- Figma 시안 화면을 페이지 「시안 · 전체」 한 곳에 섹션별로 모음(페이지 사이 이동 프로토타입이 같은 페이지에서만 동작하기 때문). 시작점 = 메인 PC
- 프로토타입: 메뉴·카드·버튼 글자 → 해당 화면 이동 862곳 + 로고 27곳, GNB 호버 메뉴(Bb/GNB/Mega · Bb/GNB/Support), 라이트/다크 전환 버튼(Bb/ThemeToggle, 3 - Tokens 모드 전환), 아코디언 19개 목록(Bb/Accordion/<화면>, 클릭하면 열림/닫힘)
- 아코디언 답: 시안에 없던 답은 화면설계서(source.md)와 맞는 것만 채움(27개), 나머지는 '답변 문구 확정 전'(코드 faq.vue와 같음)
- 헤더 버튼 55개(로그인 · 테스트 시작하기) → 라이브러리 ButtonNeutral·Ghost·lg / ButtonPrimary·Solid·lg 인스턴스 + 호버 시 Hover 변형. 화면 루트에 `6 - Radius` = 0.375rem(6px) 모드 지정 → 버튼 라운드 9(코드 --ui-radius 6px와 같음)
- 텍스트 3,605개를 Nuxt UI 텍스트 스타일에 연결(값이 정확히 같은 것만). 자간 있는 글자 약 1,300개는 Barobill/* 스타일 게시 후 연결
- 헤더 전폭 늘어남, 🎨 Foundations · 토큰 페이지(시맨틱 Light/Dark · 팔레트 · 타이포 · 간격 · 라운드)
- 스크립트: `scripts/figma/merge-pages · proto-links · proto-gnb · proto-accordion · header-buttons · header-stretch · text-styles · foundations-page .figma.js`
- 남은 일(사용자 게시 필요): 라이브러리의 Barobill/* 텍스트 스타일 · 7 - Barobill 변수 · --ui-secondary White 게시. 48px CTA 버튼은 라이브러리에 맞는 크기가 없어 유지(EXCEPTIONS.md)
- 발견: `app/data/products/generated.json` FAQ 답 3개가 화면설계서와 다름(계좌를 등록하려면… · 알림톡과 브랜드톡… · 카카오톡으로 받지 못하면…) — 코드 수정 필요

## v0.4.4 — 2026-12-11 · 서브 시안 반응형 · 보조버튼
- Figma 시안 01~05 페이지 28개 프레임(PC·Mobile)에 메인과 같은 처리: 라이브러리 색 연결(값이 같은 색만), 반응형(FILL · 그리드 FLEX · 최대폭 1600 가운데 · 높이 HUG), 텍스트 보정, 넘치는 컨테이너 HUG
- 파란 버튼 옆 보조버튼 35개를 secondary 규칙으로: 흰 면 + neutral-900 글자, 밝은 면에서만 neutral-300 테두리(히어로 'API 개발가이드 보기' · '견적 문의' 등, 다크 CTA '도입 상담받기' 등)
- 버튼이 아닌 재판매 도식 막대(공급단가)는 원래 색 유지
- 스크립트: `scripts/figma/screen-pipeline.figma.js`(한 번에 처리), `secondary-buttons.figma.js`
- 남은 한계: 수동 줄바꿈(U+2028)은 많이 좁히면 줄이 더 생길 수 있음, 그래픽 목업(절대 배치)은 늘거나 줄지 않음, 라이브러리 미게시 변수(7 - Barobill)는 게시 후 다시 연결

## v0.4.3 — 2026-12-11 · 시안 프레임 반응형
- Figma 시안 `00 메인` PC·Mobile: 섹션 배경은 프레임 폭 전체, 콘텐츠는 1440에서 1216 · 넓으면 최대 1376 가운데(코드 bb-container와 같음). 그리드 열은 같은 비율로 늘고 줄고, 헤더는 전폭, 프레임 높이는 내용에 맞춤
- 1440 배치는 그대로(전환 전후 화면 비교), 1920·1280 복제본으로 동작 확인 후 삭제
- 텍스트: 미설치 스타일 이름(Pretendard "Semi Bold"/"Extra Bold" → SemiBold/ExtraBold) 교정, 한 줄 라벨은 HUG, 여러 줄은 단어 단위 줄바꿈
- 넘치던 컨테이너 높이 HUG(모바일 시작 단계 겹침 등), 고객사 로고 줄 양끝 정렬
- 시안 보조버튼(히어로 견적 문의 · CTA 2개, PC·Mobile)을 흰 면 + neutral-900 글자로
- 스크립트: `scripts/figma/responsive-frame.figma.js`, `text-fit.figma.js`, `bind-library.figma.js`

## v0.4.2 — 2026-12-11 · 보조버튼 = secondary(흰색)
- `secondary`를 흰색 보조버튼 색으로 확정: 블루 주버튼 옆 버튼은 `UButton color="secondary"`(Solid). 흰 면 · neutral-900 글자 · 라이트 면에서만 neutral-300 테두리 · hover neutral-100
- 코드: tokens.json `semantic.color.secondary*` 4종 → `--ui-secondary`·`--bb-secondary-*`, `uiTheme.button` compoundVariant. 적용 6곳(메인 히어로 · SubHero · ProductHero · SubCta · ProductCta · 404)
- 라이브러리: `3 - Tokens/--ui-secondary` Light/Dark → White, `7 - Barobill/color/secondary-foreground·hover·line` 추가, `ButtonSecondary` Solid 80개 변형 글자·아이콘·테두리·hover 연결 (게시는 사용자)
- 메인 하단 CTA(문의하기 · 소개자료 요청하기)도 secondary로 — 적용 7곳
- secondary는 Solid 전용(Outline·Soft 등은 흰 글자가 되어 쓰지 않음)

## v0.4.1 — 2026-12-11 · 프로토타입 동작 · 반응형 · 다크
- GNB 라이트/다크 전환 아이콘(데스크톱·모바일 메뉴), 로그인 Mock 흐름: /login(SSO 중간 화면) → 프로필(정보수정 /account · 로그아웃) · 콘솔 바로가기(파트너 목록 / 없으면 등록 안내, `?partners=0`)
- 폼 검증·완료 상태: 문의 · 제안서 · 가입 2단계(사업자번호 자동 하이픈) · 정보수정, 탈퇴는 동의 체크 + 확인창
- 기본 반응: 맨 위로 버튼, 앵커 이동 헤더 여백, 상단 로딩 바, 404 화면(error.vue)
- 반응형 점검 36개 경로 × 6개 폭: 상품 사양표·문서 상세 가로 넘침 수정 / 다크: 파트너 도식 칩·고객사례 이미지 면 수정

## v0.4.0 — 2026-12-11 · 공통 라이브러리 정리
- Figma Nuxt UI x Barobill: 변수 컬렉션 `7 - Barobill`(20개, Light/Dark) 추가, Primary Barobill 알파 계열 색 오류 수정, 텍스트 스타일 `Barobill/*` 17개, `🔵 Barobill` 페이지에 Bb 컴포넌트 8종 등록
- `tokens.json` Figma 매핑을 실제 라이브러리 변수 ID·텍스트 스타일 이름으로 교체, 스냅샷 `design-tokens/figma-library.json` 추가
- 작업 규칙: `sync-library` 스킬(매 작업 최신 라이브러리 확인 · 공통/예외 구분), `docs/EXCEPTIONS.md`

## v0.3.3 — 2026-12-10
- 시안 뷰어 v7: 시안이 페이지 스크롤로 끝까지 이어짐(라이브 시안도 전체 높이), 왼쪽 메뉴·오른쪽 목록 고정
- 편집 모드: 시안·재료 삭제/복원, 제목·설명·재료명·컨셉 문구 수정, 시안 목록 드래그 순서 변경(공유 저장 + 브라우저 저장)
- 재료: 슬라이드 라벨·화살표·시안에 적용 버튼·중복·제외 토글 제거, ‘전체 보기’로 세로 연속 보기 추가
- 헤더 로고타입 + ‘개발자센터 Design’, 폰트 약 8% 확대, 상세 오브 제거, 히어로 보드 3분할 + 모션
- 시안 추가: B · 클린 데브 · WHY 3열(v10w, `design-explorations/build-v10w.py`), A-3 오션 텍스처 WHY 카드 교체(아티팩트 전용 이미지)

## v0.3.2 — 2026-12-10
- 시안·재료 뷰어(Artifact v6, 같은 URL) 개편
  - 라이트 테마 고정, 홈 화면과 '브리핑' 표기 제거 → 첫 화면은 컨셉 정리
  - 시안 재구성: 컨셉 A 11(라이브 3 + 피그마 8) · 컨셉 B 6(라이브 3 + 피그마 3) · 보관 시안 19(결이 다른 지난 탐색). 피그마 이름 대신 화면 기준 이름으로 재작명
  - 같은 히어로가 반복되던 완성 시안 3개(15:11380 · 15:13500 · 44:3268)는 히어로만 재료(보케 · 블루 커브 · 사선 오로라)로 합성해 표시, '원래 히어로 보기' 토글. 피그마 원본은 수정하지 않음
  - 피그마 PC 30프레임 재내보내기(86:5382는 피그마에서 삭제되어 제외)
  - 재료 101개(중복·빈 프레임 33개는 '중복·제외'로 분리), 3가지 가치 아코디언 12세트(02-1·02-2·02-3 슬라이드)
  - 재료 적용 모드: 라이브 시안에서 영역 클릭 → 재료 선택 → 해당 섹션 교체(브라우저에 저장)
- `design-explorations/brief/`: `shell.html`(템플릿) + `materials.json` + `build.py` → `index.html`

## v0.3.1 — 2026-12-10
- 보고용 브리핑 사이트(Artifact): https://claude.ai/artifact/4Fours1UzFW5Fj2ZoxWAYb
  - 컨셉 A(v2 · v3 딥네이비 · v2 오션 스킨) / 컨셉 B(v3 브라이트 · v10 클린 데브 · v11 커넥트) 각 시안 3개
  - PC/모바일 보기 분리, 클릭 시 전체화면, ← → 로 6개 시안 순환, Esc 닫기
- `design-explorations/build-v11.mjs`(컨셉 B 와이어프레임 B판 구조), `brief-lib.mjs`(공통 인터랙션), `brief/index.html`(브리핑 셸)
- 브리핑에 피그마 PC 시안 탭 추가: 완성 시안 8 · 레퍼런스 5 · 정리 필요 18 (Page 2 1440 프레임을 12/10 상태로 이미지 내보내기)
- Figma Page 2: 섹션 1·2를 'PC · Desktop 1440' 줄과 '태블릿 · 모바일 (768 / 360)' 줄로 분리, 섹션 3 제목에 PC 표기 → 이후 PC 섹션 1·2·3(116:5614 · 116:5644 · 116:5665)과 모바일 섹션 1·2·3(132:6109 · 132:6112 · 132:6115)으로 완전 분리
- v10: 청록·아쿠아 보조색, 아코디언·코드 탭·햄버거 메뉴·반응형

## v0.3 — 2026-12-09
- 메인을 Figma type1 고도화 디자인으로 실구현 (SplitFeature·MeshPanel·GlassCard 공통 컴포넌트 추가)
- 토큰 v0.3.0: brand = Figma 기준 보드 color/primary(#2962FF), navy 군청 #1A2E7A
- type1 오류 수정: 02-1 리드 문구, 히어로 CTA 문구, WHY 비용 막대, 하단 CTA 중복
- 테마 쿼리 플러그인 적용 시점 수정(다크모드 미적용 버그)
- Figma 도구 항상 허용(.claude/settings.json)

## v0.2 — 2026-11-27
- 공식 barobill developers 로고 SVG 적용(Figma 사이트리뉴얼 파일 Cover)
- 브랜드 팔레트를 공식 로고 컬러 기반으로 교체(tokens v0.2.0)
- 메인 컨셉 A·B를 Figma Page 4에 편집 가능 레이어로 임포트(4:2, 5:2)
- 아이콘 렌더링 SVG 모드(Figma 전송 시 벡터 유지)
- `scripts/figma/serialize.cjs` 추가

## v0.1 — 2026-11-27
- Nuxt 4 + Nuxt UI v4 + Tailwind v4 프로젝트 초기화, Pretendard 로컬 적용
- 화면설계서(27개 페이지 식별자) 보관 및 빌드 스펙 추출
- 공통 헤더/메가메뉴/모바일 서랍/푸터, 메인 01~06 컨셉 A·B
- 디자인 토큰 파이프라인, Light/Dark/System, 페이지 레지스트리
- BAROBILL Design Studio, 디자인 가이드
- QA 스모크 테스트, CI, Skills 7종
