# CHANGELOG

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
