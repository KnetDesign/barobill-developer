# CHANGELOG

## v0.3 — 2026-12-08
- 2026-12-08 barobill design: 'Nuxt UI' 화면 추가 — 사이트 토큰을 입힌 실제 Nuxt UI 컴포넌트 25종(Vue + @nuxt/ui Vite 빌드, `lab-ui/`)을 속성 전환·코드 조각과 함께 보고, 피그마 「Nuxt UI x Barobill」 라이브러리 노드에 연결(썸네일은 Figma 커넥터). 회색 바탕·흰 카드의 도구 화면 스타일로 전면 정리.
- **BAROBILL Design Lab(`/lab`)** 추가 — 검토 전용, 운영 코드와 분리
  - Workspace: 화면설계 원본(`docs/wireframe/source.html`)을 iframe으로 그대로 띄우고, 슬롯(.mc·.ph·.card·.rs-pr 등)을 골라 디자인 조각을 끼워 봄. 원본 구조·크기·문구는 유지, 조각은 shadow DOM에 마운트
  - 탐색/슬롯 선택(S · Alt+클릭 · Shift+클릭=가장 안쪽 · 상위↑), 디자인 적용/와이어 원본 비교, 페이지 27개 바로가기
  - Dictionary: 디자인 조각 11종(지표 링·연동 스택·비용 막대·코드 창·시작 절차·지표 묶음·근거 카드·상품 카드·모니터링·연결 허브·표면) × 변형 × 톤 7종 · 그레인 · 라운드
  - 조각 상세(`/lab/c/:id`): 슬롯 크기별 미리보기, 변형/톤 매트릭스, 조합(Preset) 저장
  - Board(`/lab/board`): 페이지별 배치 현황, JSON 내보내기/가져오기 (저장 위치: 브라우저 localStorage)
  - 크롬 스타일은 vibedesignlab.net/dictionary 실측값(다크 260° 뉴트럴, Pretendard·Inter·IBM Plex Mono, 3열 448/24, 각진 모서리)
- **claude.ai 링크판** https://claude.ai/artifact/9axScoHxdetDkHikRtxCq4 — 설치 없이 여는 Design Lab(프레임워크 없는 정적판, 소스 `lab-artifact/`, 빌드 `node scripts/lab-artifact.mjs`)
  - 같은 레지스트리·조각 CSS·저장 키 사용. 화면설계서는 게시물에 싣지 않고 사용자가 HTML 파일을 넣으면 브라우저(IndexedDB)에 보관
  - 링크판 제약 대응: 이름 입력은 칸으로, 내보내기는 JSON 복사/붙여넣기로
- `modules/lab-assets.mjs`: 와이어프레임 원본·ref 이미지·Lab 폰트를 `/lab/assets/*`로 서빙(docs의 다른 문서는 노출 안 함)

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

## 2026-12-08 · barobill design (링크판)
- 이름을 BAROBILL Design Lab → **barobill design**으로 변경.
- 패턴 1 확정: **Sidebar Navigation + Canvas (Master–Detail 컴포넌트 익스플로러)** — `#explore`.
  - 왼쪽: 재료(1 Content Data · 2 Product Data 13+6 · 3 Visual Assets · 4 Design Tokens) / 제작(Components · Utilities) / 시안(Workspace · Board · 저장한 조합).
  - 가운데 캔버스에 크게, 오른쪽 인스펙터에서 변형·값 편집. 상품 이미지 = 고정 스타일 + 변동 요소(상품명·표현 대상·핵심 메시지).
- 링크판에 화면설계서 사본 + 레퍼런스 이미지를 실어 `#workspace`가 업로드 없이 바로 열림. REF-052·053(콘솔 실계정·파트너명 노출 가능)은 제외.
- 미확인: Frame 39822 위치(고정 스타일 값은 현 조각 시스템 기준 임시) · 상품 수 ‘20’ vs 화면설계서 13+6.

## 2026-12-08 (2) · barobill design — 작업 현황 중심으로 재구성
- 첫 화면 `#pages`: 화면설계서 27페이지 · 132섹션별 상태(설계/디자인 중/검토/확정) · 담당 · 피그마 연결 · 남은 일 표시 수 · 설계 변경. 검색 · 상태 · 내 작업 · 피그마 미연결 필터.
- 섹션 상세 `#s/<id>`: 와이어프레임 원본(해당 섹션만 잘라 보기) ↔ 피그마 프레임(보는 사람의 Figma 커넥터 get_screenshot), 남은 일(원문 표시 문장), 메모, 이전/다음.
- 저장: 팀 공유(db 컬렉션 `sec`) — 저장소가 없으면 이 브라우저. 설계 변경 = 상태를 정할 때의 섹션 내용 해시와 현재 사본이 다를 때.
- 스타일: 밝게 기본 + 어둡게 전환, Pretendard 단일 서체, vibedesignlab 여백 리듬(좌우 24 · 상단 96). 로고 워드마크 'barobill design'. 설명 문구 축소.
- 빌드: `scripts/lab-wf-index.mjs`가 source.html에서 섹션 인덱스 생성.
