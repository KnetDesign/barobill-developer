# CHANGELOG

## v0.3 — 2026-12-09
- 레퍼런스 8개 사이트 실측 벤치마크 → `docs/design/MAIN_BENCHMARK.md`
- 메인 시안 v7 A/B(`design-explorations/build-v7.mjs`): 타입·여백·라운드·층 재정의, 결함 3건 수정, 02-3 이미지 제안, WCAG AA 대비 전체 통과
- Figma 작업공간 `gWL2gDtKdFYdEIMMVUre6n`에 v7 A(3:2)·B(4:2) 1440 임포트
- 결정: 사이트 다크모드는 문서 페이지에만 적용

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
