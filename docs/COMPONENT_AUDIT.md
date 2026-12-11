# 컴포넌트화 점검 (2026-12-11)

시안(BwnalgNTmqhpjy9uGIZGt8 · 시안 · 전체)과 라이브러리(Nuxt UI x Barobill)를 함께 점검한 결과. 원칙: Nuxt UI로 되는 것은 Nuxt UI 그대로, 바로빌 전용만 `Bb/*`.

## 반영 완료
| 항목 | 내용 | 수 |
|---|---|---|
| 헤더 | 프레임 → 라이브러리 **Bb/Header** 인스턴스(PC Default · 메인 Inverse · 모바일). 화면별 현재 메뉴 NavItem=Active(상품·솔루션 = API 소개, 문서 = API 개발 문서, 요금 = 요금 안내). 로고·메뉴·CTA 클릭 이동, GNB 호버(Bb/GNB/Mega·Support)는 화면 루트로 옮겨 유지 | 30 |
| 로고 | 푸터 로고 프레임 → **Bb/Logo** | 28 |
| 테마 버튼 | 시안 로컬 Bb/ThemeToggle 삭제(헤더 안 라이브러리 Bb/ThemeToggle 사용) | — |
| 함께 쓰는 API 카드 | 프레임 → **Bb/LinkCard**(default/current), 아이콘은 라이브러리 Lucide 아이콘 | 45 |
| 배지 | '현재 보고 있는 API' → Nuxt UI **Badge** Neutral Subtle sm | 13 |
| 라이브러리 Logo | Nuxt UI 기본 `Logo`(Header · DashboardSidebar 등이 사용) → 바로빌 로고(Full = Bb/Logo, Icon = 심볼) | 13곳 자동 |
| 라이브러리 신규 | **Bb/Footer**(Desktop·Mobile), Bb/Header·Logo·NavItem·ThemeToggle, Barobill 텍스트 스타일 7개 | — |
| 라이브러리 수정 | Bb/LinkCard 위 줄 폭 채움 + ↗ 오른쪽 고정(카드 폭을 늘려도 화살표가 오른쪽 끝) | — |
| tosspayments 에셋 | 시안 파일 로컬 변수 컬렉션·텍스트 스타일 108·컬러 스타일 50 삭제(바인딩 509건은 라이브러리 변수로) | — |
| 칩 | 프레임 칩 → Nuxt UI Badge md(Neutral Subtle · 다크 섹션 Neutral Outline · Primary/Warning Soft) | 135 |
| 링크 버튼 | 글자+화살표 프레임 → ButtonPrimary Link + arrow-right(좌우 패딩 0) | 31 |
| 라이브러리 Bb/FaqItem | Leading icon·Badge 옵션, surface=flush, 클릭 토글 추가 | — |

## 게시 후 이어서 할 것 (라이브러리 게시 필요)
| 항목 | 대상 | 수(대략) |
|---|---|---|
| 푸터 | 화면 푸터 프레임 → Bb/Footer (시안 푸터의 회사 소개 문장이 고객센터 카드 밑으로 잘리는 문제도 함께 해결) | 29 |
| 아이콘 카드 | 기능 카드 `List Item`(아이콘·제목·설명) → Bb/IconCard | 약 95 |
| 섹션 머리말 | 눈썹·제목·리드 묶음 → Bb/SectionHeader | 화면마다 2~6 |
| 텍스트 스타일 | Barobill/Hero · Statement · Logo Label · Compact · Micro 연결 | 약 140 |
| 아코디언 | 시안 로컬 Bb/Accordion/* 31세트 → 라이브러리 Bb/FaqItem(flush·Leading icon·Badge), 로컬 세트 삭제. 메인 FAQ의 +/× 아이콘은 다른 화면과 같은 chevron으로 통일 | 166 |

## 남겨 둔 것 (이유)
- 단계 번호 원(1·2·3, 47개) · 다크 그래픽 속 '바로빌 연결' 라벨(4) · ⌘K 키 표시(2): 그래픽·장식 요소라 프레임 유지
- Bb/GNB/Mega · Support(시안 로컬, 각 28곳): 헤더 호버 메뉴. 라이브러리로 옮기려면 다시 그려야 해서 Bb/Header 게시·교체가 끝난 뒤 진행 제안
- 🔍 Reference 페이지: tosspayments 캡처(참고용). Noto Sans KR 글자는 원본 그대로 두고 스타일 연결만 끊음

## 확인이 필요한 것 (결정)
- 메인 히어로 제목: 시안 58/75 vs 코드 type-display 48/60.
- 메인 WHY 비용 카드: 화면설계서는 **가로 막대**(사용자 결정 2026-11-27) + 제목 '월 이용 비용 비교', 시안은 세로 막대.
- 메인 헤더: 시안은 히어로 위 투명(Inverse), 코드 AppHeader는 모든 페이지 흰 헤더(transparent 미사용).
- 메뉴 이름: 화면설계서(12-09) '예금주 성명 조회' · '재판매로 수익 내기' — 시안·라이브러리는 맞춤, 코드 `app/utils/site.ts`는 아직 '예금주 성명·실명 조회' · '재판매로 수익화'.
- 아이콘 세트: 라이브러리는 Lucide, 코드는 Tabler.
