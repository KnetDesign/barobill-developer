---
name: build-page
description: 확정된 메인·공통 디자인 시스템을 기준으로 다음 페이지를 화면설계서에서 분석해 Nuxt로 구현한다. "다음 페이지 진행해 줘", "○○ 페이지 만들어 줘".
---
# build-page

1. 대상 선정: 사용자가 지정한 페이지, 없으면 레지스트리에서 `기획 확정` & 개발 `미착수` 중 우선순위(Phase 3: 1-1 → 1-4/1-5).
2. 스펙 읽기: `docs/wireframe/PRODUCT.md`/`SUBPAGES.md` 해당 블록 + 필요 시 `docs/wireframe/source.html`을 브라우저로 열어 해당 `#p-…` 섹션 스크린샷 확인. 레퍼런스 `docs/wireframe/ref/`.
3. 품질 기준 먼저 적기(콘텐츠 누락 0, 반응형 360~1920, Light/Dark, AA 대비, 키보드 탐색).
4. 재료 먼저: 화면설계서 목업 문구를 `app/data/content/<page>.json`(섹션 키 단위, 컨셉별 차이는 `a`/`b`)에 옮겨 적는다. 컴포넌트는 `import content from '~/data/content/<page>.json'` → `content.<key>`로만 읽는다(문구 하드코딩 금지 · `ConfirmTag` 라벨은 예외). JSON에만 있는 아이콘은 `nuxt.config.ts` `icon.clientBundle.icons`에 추가.
5. 조립: 기존 컴포넌트·`SectionHead`·시맨틱 클래스·토큰만 사용. 상품 상세처럼 반복되는 골격은 공통 컴포넌트로 분리(`app/components/product/`). 미확정 카피는 `ConfirmTag`. 라우트는 레지스트리 `route`.
6. 문구 대조: `scripts/lab/copy-check.py`의 MAP에 페이지 섹션을 추가하고 `npm run lab:copy` → '다름·구현에 없음'은 고치거나 사유를 DECISIONS에 남긴다. 빈 곳은 화면이 아니라 설계서·문구 데이터에서 먼저 채운다.
7. 레지스트리 상태 `개발 구현`, components 목록 기록 → `npm run registry`.
8. `npm run lab:scan`(재료 인덱스) 후 `design-qa` 실행 후 결과와 확인 필요 항목 보고.
