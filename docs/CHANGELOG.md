# CHANGELOG

## v0.3 — 2026-12-08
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
