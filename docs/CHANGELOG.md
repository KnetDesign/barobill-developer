# CHANGELOG

## v0.3.4 — 메인 D안(Product Clarity)
- 컨셉 D 추가(#101828 · #2962FF · #667085 · #E5EAF2 · #F5F7FA). 콘텐츠·IA는 content.ts 원문 그대로.
- 다크 히어로+지평선 아크+유리 수치 바, 로고 격자, WHY 벤토(연회색 2 + 파란 0원), 02 다크 개발자 띠, 탭 솔루션 벤토, 파란 사례 띠(탭), 가운데 FAQ, 그라디언트 CTA 배너.

## v0.3.3 — 레퍼런스 톤 · 도식형 6개 페이지 (lab)
- 그래픽 패널 톤 4종(deep/sky/mist/atmos)+그레인, WHY 카드 재디자인(패널 안 제목·도넛 링·필 묶음), 01~03 패널 톤.
- 도식형 페이지 템플릿 `/lab/[c]/s/[slug]` + `app/data/lab/solutions.ts`: 2 기업 내부 업무 효율화 · 3 SaaS·플랫폼에 탑재 · 4 재판매 · 5 문서 기본구조 · 6 요금 안내 · 1-13 구축형. 문구는 시안 v2 원문, 미확정은 점선 자리.
- 1-13 FAQ 3건은 로컬 원본에 답이 없어 '원문 옮기기 전'으로 표시(Figma 596 확인 필요).
- 수정: LabFaq 미확정 답에 'TBD' 글자가 노출되던 문제, LabDiagram figcaption 중첩 경고, SaaS 도식 좁은 칸 깨짐(컨테이너 쿼리).

## v0.3.2 — Design Lab 테마 정리 · 시안 v2 슬롯 그래픽 (2026-12-08)
- 결정: 사이트 다크모드 제거(lab 전 페이지 Light 고정·토글 삭제). 메인 히어로만 다크 면(`--l-night`, `.l-on-dark`), 본문은 라이트. 메인 헤더는 히어로 위에서만 다크.
- Sky 그래픽 스타일(사용자 컨셉) 전면 적용 + 가독성 기준: 하늘색 면 위 글자는 딥 네이비만(`.g-cap`), 의미 있는 글자 12px 이상, 그래픽에만 있는 수치는 role="img"+aria-label.
- 스크롤 인터랙션 `v-reveal`(페이드업 · 막대 채움 · 카드 순차 등장, reduced-motion 대응).
- 시안 v2 슬롯: 1-1 REF-088~092, 1-2~1-12 활용 사례 52칸을 장면 원형 8종(`LabSlotScene`: window·phone·fanout·match·status·gate·hub·doc)으로 제작. 문구는 시안 v2 원문(`app/data/lab/slots.ts`). 1-4 카드 페이지 활용 사례를 시안 v2 5카드로 교체. 검토 페이지 `/lab/{a|b|c}/slots`.
- 구조 도식 8종(`LabDiagram`): ERP 수집 장면(562:72) · 파트너–회원사(562:253) · SaaS 구조(566:126/569:96) · 차액형·요율형 막대(569:112/128) · 문서 기본구조(573:104) · 결제 흐름(574:266) · 구축형 구성도(596:228). 관계선은 반투명 네이비(3:1), 모바일은 세로 흐름.

## v0.3.1 — Design Lab 이미지 자리 재구현 (2026-12-08)
- 확정 메인(Figma 470:10433) 그래픽 문법을 Graphic Kit(lab.css `--g-*`, LabGWindow·LabGNode)로 추출. 컨셉은 라운드·패널 면·그림자만 다름.
- 화면설계서 이미지 자리 반영: WHY 화면 조각 3종, 01 운영 구조 패널+아코디언, 02-2 문서 화면+터미널+고객 인용 노드, 03 설문 노드(6:3:1)+이미지 자리, 고객 사례 피처 이미지(14:9, 그라디언트 글 상자), 상품 히어로 흐름 그래픽, 02 업무 플로우 노드, 03 기능 화면 6종.
- 확정 메인과 화면설계서가 다른 곳은 화면설계서 문구·규칙을 따름(01 도식 내부 구성명 제외, 03 설문 라벨·비율, 터미널 결과 보증 줄 제외).

## v0.3 — 2026-12-08 · Design Lab (시안 비교, 기존 확정 페이지 미변경)
- 새 라우트 `/lab`(컨셉 보드) · `/lab/{a|b|c}`(메인) · `/lab/{a|b|c}/api/{tax-invoice|card}`(상품 상세 템플릿)
- 재료: `app/data/lab/` content(메인 카피) · products(상품 데이터+그래픽 변동 요소) · concepts(비주얼 디렉션 3종) · pins(레퍼런스 URL)
- 컨셉 토큰 `app/assets/css/lab.css`(A Deep Signal · B Clear Ledger · C Blue Atmosphere, Light/Dark)
- 상품 그래픽 시스템 `LabFlowGraphic`(고정 스타일 × 변동 요소)
- 제안서 `docs/design-agent/PROPOSAL.md`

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
