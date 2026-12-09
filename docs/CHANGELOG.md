# CHANGELOG

## 2026-12-09 — 화면설계서 동기화 (12-08 사본)
- `docs/wireframe/source.html` 교체(11-18 → 12-03/12-08판, 27페이지 동일), `source.md` 재생성(pandoc gfm), 레퍼런스 REF-063~096 33장 + 별칭 파일 추가
- 메인: 솔루션 묶음명(기업 내부 업무 효율화 · 고객 서비스 확대·사업 확장), 03 눈썹 "우리 기업에 맞는 API 선택", "재판매로 수익 내기"·설명 문구, "예금주 성명 조회", 비용 막대 라벨 한 줄로
- 레지스트리: 상품 12종 기획 확정, 화면설계서 링크 교체 · PRODUCT.md 낡음 표시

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
