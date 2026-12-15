# FIGMA LINKS

| 용도 | 파일 / 노드 | 상태 |
|---|---|---|
| Nuxt UI v4 공식 Kit (Community) | https://go.nuxt.com/figma-ui · https://www.figma.com/community/file/1544369209862884086/nuxt-ui-v4 | 참조 전용 — 원본 수정 금지, 사본/라이브러리로 사용 |
| 디자인팀 탐색 파일 「바로빌개발자센터-Design System」 | `e6m1Ho9axKVvw8uR70Nx3D` (Cover · Change Log · Documentation · Concept · 01 Foundations · 02 Patterns · 03 Core Components · 04 Dev Components · 05 Templates · Handoff) | 탐색 자료 — 읽기 전용 분석(`docs/figma/DS_ANALYSIS.md`), 원본 수정 없음 |
| **사이트 리뉴얼 작업 파일** 「261127_바로빌개발자센터_사이트리뉴얼」 | `ajX49szVrasTlY1awTMPD6` — Cover(공식 로고 1:6) · Change Log · Concept · Page 4(1:34) | Claude 작업 페이지 = **Page 4** (사용자 지정) |
| 메인 컨셉 A | `ajX49szVrasTlY1awTMPD6` node `4:2` | 코드→Figma 임포트(1280, Light), 편집 가능 레이어 · 변수 미연결 |
| 메인 컨셉 B | `ajX49szVrasTlY1awTMPD6` node `5:2` | 동일 |

## 연결 상태 (2026-11-27 확인)
- Figma MCP: 연결됨 · 계정 `knet` · (주)케이넷 Organization · Full seat · admin
- Variables 쓰기: MCP `use_figma`(Plugin API)로 가능 — Variables REST API(Enterprise 전용) 없이도 MCP 경유로 읽기·쓰기
- 레지스트리 연동: 페이지별 `figma.fileKey/nodeId`를 `app/data/page-registry.json`에 기록하면 Studio에 Figma 바로가기 표시

## Code → Figma 전송 방법 (검증됨 2026-11-27)
`node scripts/figma/serialize.cjs <url> <out.html> [width]` → MCP `html_to_figma`(대상 nodeId=1:34) submitUrl에 POST. 네트워크 허용 호스트 `mcp.figma.com`, `www.figma.com` 필요(환경에 추가됨). 결과는 픽셀 정확한 일반 레이어 — 변수·컴포넌트 연결은 별도(use_figma).
- 확인된 제약: 임포트 폭이 1280으로 고정되어 들어옴(1440 지정 무시). 1440/모바일 프레임은 후속 확인.

## 메인 v3 프로토타입 (2026-12-09)
| 프레임 | 노드 | 인터랙션 |
|---|---|---|
| Main v3 · Dark | `yGYhaCA4xRfoqc9znPgsff` 52:3454 | 플로우 시작점 '메인 v3 · Dark' · GNB 고정 · WHY 카드/솔루션 카드/버튼 Hover(Smart animate) · WHY 카드 클릭 → 02-1/02-2/02-3 스크롤 |
| Main v3 · Light | 58:3774 | 동일 (플로우 '메인 v3 · Light') |
| Hover 변형 컴포넌트 | 같은 페이지 오른쪽 `Proto/Dark/*`, `Proto/Light/*` | State=Default / State=Hover |

임포트 후처리(누락 폰트 교정 등): `scripts/figma/post-import.figma.js`. 주의: html_to_figma는 Pretendard 600/800을 "Semi Bold"/"Extra Bold"로 만들어 누락 폰트가 됨 → 반드시 교정.

## 메인 v7 베리에이션 (보관 · 컨셉 이탈로 재작업, y+11000으로 이동)
생성기: `design-explorations/build-v7.mjs` → html_to_figma (페이지 10:2)
| 시안 | 노드 | 요지 |
|---|---|---|
| D1 Graphite (Dark) | 60:3774 | 그래파이트+라임·에메랄드, 블루프린트 그리드, 아웃라인·코너틱 카드, API 콘솔 히어로 |
| D2 Aurora (Dark) | 61:3774 | 인디고+바이올렛·코랄, 글로우 오브, 글래스 카드, 궤도 연결 히어로 |
| L1 Paper (Light) | 62:3774 | 웜 페이퍼+오렌지·틸·버터, 플랫 기하, 컬러 블록 카드, 9타일 모자이크 히어로 |
| L2 Bento (Light) | 63:3774 | 화이트+민트·스카이·앰버, UI 위젯 콜라주, 소프트 섀도 카드, 벤토 히어로 |

## 메인 v8 베리에이션 (2026-12-09 · 팀 컨셉 유지, 컬러·아이콘만 변경)
생성기: `design-explorations/build-v8.mjs` · 구성/레이아웃 = 팀 type4(15:11900)·v3 · 아이콘 = 듀오톤 칩
| 시안 | 노드 | 컬러 근거 |
|---|---|---|
| DA Horizon (Dark) | 67:3774 | 팀 type4 호라이즌 히어로 + WHY 블루·틸·코랄 |
| DB Violet (Dark) | 68:3774 | 레퍼런스 PortOne(REF-003)·clobe(REF-008) 바이올렛 |
| LA Pastel (Light) | 69:3774 | clobe 히어로(REF-050) 데이터 카드 콜라주 + 블루·민트·앰버 |
| LB Sky (Light) | 70:3774 | 라이트 호라이즌 + 블루·스카이·라일락 |

> v8은 "AI 느낌" 피드백으로 보관(y+22000 이동).

## 메인 v9 베리에이션 (2026-12-09 · 팀 type1 원본 복제 + 팀 그레인 텍스처로 컬러만 교체)
방식: Figma에서 팀 `type1`(15:13500)을 복제 → 레이아웃·컴포넌트·사진·로고 유지 → 팀 파일에 이미 있던 텍스처 이미지(수정2·type2·type4)로 히어로·WHY·02-4·CTA 교체, 패널 이미지는 색온도/채도 보정만.
| 시안 | 노드 | 요지 |
|---|---|---|
| V1 Ocean (Dark) | 77:4146 | 수정2 「깊은 네이비와 푸른 구름 언덕」 히어로 · 딥블루 그레인 |
| V2 Dusk (Dark) | 77:4910 | 네이비→피치 해 질 녘 히어로 · 블루→골드·스틸 · 패널 따뜻하게 |
| V3 Mist (Light) | 77:5674 | 크림-블루 그레인 라이트 히어로 · 밝은 타일+진한 텍스트 · 라벤더 02-4 |
| V4 Steel (Light) | 77:6438 | 화이트→블루 라이트 히어로 · 스틸 그레이 · 패널 채도 낮춤 · #F5F5F5 02-4 |

## Nuxt 구현 화면 Figma 이관 (2026-12-10 · 페이지 10:2, y 57000 행)
생성: `scripts/figma/serialize.cjs <url> <width>` → html_to_figma. 폭별 미디어쿼리만 남기고 vw를 px로 환산해 실제 브라우저 렌더와 일치시킴. 인덱스 보드: **90:5382**.
| 화면 | 노드 |
|---|---|
| Main v3 Dark · Tablet 768 | 81:5382 |
| Main v3 Dark · Mobile 360 | 82:5382 |
| Main v3 Light · Tablet 768 | 83:5382 |
| Main v3 Light · Mobile 360 | 84:5382 |
| Main v3 Dark · 사이트 다크모드 1440 | 85:5382 |
| Main v3 Light · 사이트 다크모드 1440 | 86:5382 |
| Design Guide (/studio/guide) 1440 | 87:5382 |

## 메인 v10 · Clean Dev (2026-12-10 · 사용자 제공 레퍼런스 화면 타입 적용)
생성기: `design-explorations/build-v10.mjs` → html_to_figma · 노드 **98:5382** (y 57000 행, 가이드 오른쪽)
타입만 차용(흰 배경·중앙 섹션 헤더·배지·코드 윈도 히어로·얇은 보더 카드·회색 교차 섹션·다크 코드 탭·단순 CTA), 구성·카피는 와이어프레임 메인 그대로. 히어로/02-2 코드는 화면 예시용, 02-1 상태 수치는 실데이터 확정 전 목업.

## 레퍼런스 인터랙션 시안 · 모션 (2026-12-15 · 검토용, 코드·라이브러리 미반영)
파일 `BwnalgNTmqhpjy9uGIZGt8` · 페이지 「시안 · 전체」(106:2) · 섹션 **419:16871** 「검토 · 03 레퍼런스 인터랙션 모션」. 레퍼런스 outsidetheboxtemplate.framer.website의 모션 방식만 차용, 「00 메인 · 최종안」(409:16319)·「Hero · 최종안」(411:16551) 복제본 위에 Figma Motion(타임라인 ▶).
| 프레임 | 노드 | 모션 |
|---|---|---|
| M1 히어로 | 419:16876 | 제목 단어 blur-in(TextStagger) · 버튼 페이드업 · 포인터 스포트라이트 · 커서 링 |
| M2 WHY | 419:17223 | 제목 blur-in · 카드 3장 시차(28px, 90ms) |
| M3 연동 편의성 | 419:17247 | 비주얼 스케일 인(108→100%) · 텍스트 좌측 40px 슬라이드 |
| M4 시작 절차 | 419:17389 | 단계 카드 시차 |
| M5 고객 사례 | 419:17441 | 좌/우 40px 슬라이드 인 |
| M6 FAQ | 419:17504 | Sticky 제목(스크롤 시뮬레이션) |
| M7 하단 CTA | 419:17527 | 커스텀 커서 링(버튼 위 확대) · 가변 굵기 ExtraBold→Black 크로스페이드 |
코드 초안은 `claude/project-thread-b7mf3f` 브랜치에 보류(디자인 결정 후 키트 스레드와 함께 반영).
