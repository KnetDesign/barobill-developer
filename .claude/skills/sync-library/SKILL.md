---
name: sync-library
description: 모든 디자인·화면 작업을 시작할 때 먼저 실행한다. 공통 라이브러리 「Nuxt UI x Barobill」의 최신 변수·텍스트 스타일·Bb 컴포넌트를 확인하고, 바뀐 것만 코드(tokens.json·Bb 컴포넌트)와 라이브러리에 함께 반영한다. "라이브러리 반영", "컴포넌트 갱신", 화면 수정·신규 페이지 작업 전.
---
# sync-library

공통 라이브러리: Figma `YL3VrIHkmk8NhhXthd7PIH` (Nuxt UI x Barobill). 스냅샷: `design-tokens/figma-library.json`. 토큰 원본: `design-tokens/tokens.json`.
전제: `use_figma` 전 `figma:figma-use`, 라이브러리 자산을 만들거나 고칠 때 `figma:figma-generate-library` 스킬 로드.

## 1. 최신 확인 (매 작업 시작, 읽기만)
1. `create_session` → `use_figma`(읽기)로 아래만 가져온다. 큰 응답 금지 — 이름·ID·값만.
   - `7 - Barobill` 컬렉션 변수 값(Light/Dark), `1 - Primary` Barobill 모드 500·600, `3 - Tokens` 시맨틱 별칭
   - `Barobill/*` 텍스트 스타일(크기·행간·굵기)
   - `🔵 Barobill` 페이지(7505:1536)의 `Bb/*` 컴포넌트 세트 이름·variant 목록·description
2. `figma-library.json`·`tokens.json`과 비교해 **추가 / 변경 / 삭제**만 표로 정리한다. 차이가 없으면 "변경 없음" 한 줄로 끝.
3. 작업 대상 시안(BwnalgNTmqhpjy9uGIZGt8 등)이 라이브러리 인스턴스가 아닌 떼어 낸(detached) 요소를 쓰면 목록에 적는다.

## 2. 반영 — 공통과 예외를 먼저 가른다
| 판단 | 기준 | 반영 위치 |
|---|---|---|
| **공통 변경** | 라이브러리 변수·스타일·Bb 컴포넌트 자체가 바뀜, 또는 같은 변형이 2개 화면 이상에서 반복 | Figma 라이브러리 + `tokens.json`(→ `npm run tokens`) 또는 `app/components/bb/*` + `figma-library.json` |
| **화면 예외** | 한 화면에서만 필요한 조정(카피 길이·특수 배치·캠페인 색 등) | 그 페이지 파일 안에서만 `:ui`/클래스로 처리 + 코드 주석 `<!-- 예외: 사유 -->` + `docs/EXCEPTIONS.md` 한 줄. Figma는 인스턴스 오버라이드로만(라이브러리 원본 수정 금지) |
| **판단 보류** | 디자인 의도가 공통인지 불분명 | 예외로 먼저 처리하고 사용자에게 공통 승격 여부를 묻는다 |

- 공통 변경은 영향 화면을 `node scripts/components/scan.mjs`(사용 집계)로 찾아 함께 검수한다. 영향 화면이 확정 페이지면 반영 전 사용자 확인.
- 예외를 3곳 이상 쓰게 되면 공통 승격을 제안한다.
- 값 변경은 CSS를 직접 고치지 않는다 → `tokens.json` → `npm run tokens`.
- Nuxt UI로 되는 것은 Nuxt UI 그대로(❖ 페이지 컴포넌트). Bb 컴포넌트는 Nuxt UI 조합으로 해결 못 하는 바로빌 전용 패턴만.

## 3. 라이브러리 갱신 규칙 (Figma 쓰기)
- 변수: 새 값은 `7 - Barobill`에. 시맨틱은 원시값 별칭, 스코프 지정, Code syntax WEB = `var(--코드변수)`.
- 텍스트 스타일: `Barobill/{Name}[/Mobile|/Tablet|/Desktop]`, Pretendard, `font-family` 변수 바인딩.
- 컴포넌트: `🔵 Barobill` 페이지, 이름 `Bb/{Name}`, variant는 코드 props 이름 그대로, 색·라운드는 변수 바인딩, description에 코드 경로.
- 기존 노드는 ID를 유지한 채 수정(재생성 금지). 수정 후 `figma-library.json`의 node/key 갱신.
- 라이브러리 **게시(Publish)는 사용자가** Figma에서 한다 — 끝에 게시 필요 여부를 알린다.

## 4. 마무리
`npm run check` → `docs/COMPONENT_MAPPING.md`·`docs/CHANGELOG.md`에 변경 한 줄 → 사용자에게 공통/예외 구분과 게시 필요 여부만 짧게 보고.
