# CHANGELOG

## v0.3 — 2026-12-08 (Design Lab)
- 워크스페이스(`/lab`): 화면설계 IA GNB · 재료 LNB · 섹션 시안 캔버스 · 판정(채택함)
- 조립도(`/lab/assembly`): 문구·토큰 → Nuxt UI → 부품 → 섹션 시안 → 페이지 관계 지도
- 메인 문구 데이터 분리 `app/data/content/main.json`(렌더 결과 동일 · 96장 픽셀 비교)
- 설계서↔구현 문구 대조 `scripts/lab/copy-check.py` → 워크스페이스 '설계 기준' 탭 · 섹션 띠 `!n` 표시
- C안(DNA 제안) 영문 Inter 혼용 실험(`bb-r-type-mix`)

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
