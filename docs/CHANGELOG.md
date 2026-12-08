# CHANGELOG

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
