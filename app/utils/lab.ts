/** BAROBILL Design Lab — 메뉴와 섹션 카드 정의 (검토 도구 전용) */
export interface LabSection { to: string, label: string, title: string, desc: string, scene: string, meta: string, date: string, version: string }

export const LAB = { name: 'BAROBILL DESIGN LAB', project: '바로빌 개발자센터 리뉴얼', phase: '스타일 정의 · 취향 확정' }

export const labSections: LabSection[] = [
  { to: '/lab', label: '워크스페이스', title: 'Workspace', desc: '화면설계서 IA 그대로 페이지·섹션을 고르고, 설계안 A·B와 DNA 제안 C를 폭·테마별로 보고 채택합니다. 시안마다 쓰인 Nuxt UI·재료가 체크됩니다.', scene: 'verify', meta: '27 Pages · 12 Sections · A/B/C', date: '2026. 12.', version: 'v0.2' },
  { to: '/lab/picks', label: '채택함', title: 'Picks', desc: '채택·비채택·보류한 시안과 사유를 모읍니다. 채택안끼리 메인 전체를 조합해 보고, 판정 텍스트를 복사해 넘깁니다.', scene: 'ledger', meta: 'Adopt · Reject · Hold', date: '2026. 12.', version: 'v0.2' },
  { to: '/lab/references', label: '레퍼런스', title: 'Reference Board', desc: 'Pinterest 보드를 핀 단위로 측정하고 주석을 답니다. 핵심·디테일·제외와 좋았던 속성을 고르면 스타일 DNA의 근거가 됩니다.', scene: 'board', meta: '4 Families · 24 Pins', date: '2026. 12.', version: 'v0.1' },
  { to: '/lab/dna', label: '스타일 DNA', title: 'Style DNA', desc: '레퍼런스에서 읽은 것을 색 비율·빛·재질·형태·타이포·밀도의 수치 규칙으로 옮긴 기준서. 모든 화면이 이 문서를 먼저 읽습니다.', scene: 'dna', meta: '8 Axes · 10 Rules', date: '2026. 12.', version: 'v0.1 제안' },
  { to: '/lab/materials', label: '재료', title: 'Materials', desc: '토큰과 빛·재질 레시피, 그래픽 유닛을 실제 렌더링으로 확인합니다. 이름을 부르면 같은 결과가 나오는 재료 목록.', scene: 'materials', meta: 'Tokens · 6 Recipes · Units', date: '2026. 12.', version: 'v0.1' },
  { to: '/lab/probe', label: '비교 실험', title: 'Taste Probe', desc: '한 번에 한 변수만 바꾼 시안을 나란히 놓고 고릅니다. 말로 설명하기 어려운 취향을 시력검사처럼 수치로 확정합니다.', scene: 'probe', meta: '3 Sweeps · 4 Questions', date: '2026. 12.', version: 'v0.1' },
  { to: '/lab/ledger', label: '장부·검증', title: 'Ledger & Review', desc: '채택·반려와 그 이유를 원인 레이어별로 쌓고, 네 개의 검증 문과 8축 루브릭으로 완성도를 판단합니다.', scene: 'ledger', meta: '4 Gates · 8 Axes', date: '2026. 12.', version: 'v0.1' },
  { to: '/studio', label: '시안', title: 'Design Studio', desc: '실제 Nuxt 페이지를 폭·모드·컨셉별로 띄워 비교합니다. Lab에서 확정한 재료가 반영된 결과를 여기서 확인합니다.', scene: 'verify', meta: '27 Pages · 2 Concepts', date: '2026. 11.', version: 'v0.1' }
]

export const labLoop = [
  { icon: 'i-lucide-images', name: '레퍼런스', q: '무엇이 좋았는가', d: '핀·사이트·와이어프레임을 측정하고 주석' },
  { icon: 'i-lucide-dna', name: '스타일 DNA', q: '그것을 수치로 말하면', d: '색 비율·빛·재질·형태 규칙' },
  { icon: 'i-lucide-layers', name: '재료', q: '이름을 부르면 같은 결과', d: '토큰·레시피·그래픽 유닛' },
  { icon: 'i-lucide-layout-template', name: '섹션 조립', q: '기획은 그대로', d: '와이어프레임 + 아키타입 + 레시피' },
  { icon: 'i-lucide-scan-eye', name: '검증', q: '레퍼런스처럼 보이는가', d: '기계 · 비평 · 사람 네 개의 문' },
  { icon: 'i-lucide-notebook-pen', name: '취향 장부', q: '왜 아니었는가', d: '반려 이유를 원인 레이어로 → 원본 수정' }
]
