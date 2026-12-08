# CHANGELOG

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
