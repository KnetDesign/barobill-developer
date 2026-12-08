/**
 * Design Lab · 디자인 조각(컴포넌트) 레지스트리
 * 와이어프레임의 슬롯(.mc · .ph · .card …)에 끼워 보는 시각 재료의 정의.
 * - 렌더러: app/components/lab/design/*.vue (스타일은 public/lab/design-components.css)
 * - 카피 기본값은 화면설계서(docs/wireframe/source.html)에서 가져온 문구이며 모두 (제안) 단계.
 */

export type LabFieldType = 'text' | 'textarea' | 'number' | 'toggle' | 'select'

export interface LabField {
  key: string
  label: string
  type: LabFieldType
  default: string | number | boolean
  options?: { label: string, value: string }[]
  hint?: string
  min?: number
  max?: number
}

export interface LabVariant { id: string, label: string }

export interface LabComponentDef {
  id: string
  name: string
  nameKo: string
  category: '지표' | '연동' | '비용' | '흐름' | '근거' | '상품' | '배경' | '도식'
  description: string
  version: string
  updated: string
  /** 와이어프레임에서 주로 쓰이는 자리 */
  fits: string
  variants: LabVariant[]
  defaultTone: LabTone
  fields: LabField[]
}

export type LabTone = 'blue' | 'azure' | 'sky' | 'mist' | 'dusk' | 'navy' | 'white'

export const LAB_TONES: { id: LabTone, label: string, swatch: string, grain: boolean }[] = [
  { id: 'blue', label: 'Blue', swatch: 'linear-gradient(150deg,#2a63cc,#3a95d6)', grain: false },
  { id: 'azure', label: 'Azure', swatch: 'linear-gradient(160deg,#5b9de3,#4f93dd)', grain: false },
  { id: 'sky', label: 'Sky Glass', swatch: 'linear-gradient(120deg,#c3dcf6,#57b2f3)', grain: false },
  { id: 'mist', label: 'Mist Grain', swatch: 'linear-gradient(135deg,#e3ecf8,#7fb0ee)', grain: true },
  { id: 'dusk', label: 'Dusk Grain', swatch: 'linear-gradient(135deg,#2f4f86,#8ba7c7)', grain: true },
  { id: 'navy', label: 'Navy', swatch: 'linear-gradient(135deg,#0b1424,#16336e)', grain: false },
  { id: 'white', label: 'White', swatch: '#ffffff', grain: false }
]

const TITLE = (d: string): LabField => ({ key: 'title', label: '카드 제목', type: 'text', default: d })
const SHOW_TITLE: LabField = { key: 'showTitle', label: '제목 표시', type: 'toggle', default: true }

export const LAB_COMPONENTS: LabComponentDef[] = [
  {
    id: 'stat-ring',
    name: 'Stat Ring',
    nameKo: '지표 링',
    category: '지표',
    description: '큰 숫자 하나와 원형 그래프로 운영 근거를 보여 줍니다. 숫자 위치·그래프 크롭을 3가지로 바꿔 볼 수 있습니다.',
    version: 'v0.3',
    updated: '2026. 12.',
    fits: '메인 02 · 운영 안정성 카드(.mc 384×320)',
    variants: [
      { id: 'corner', label: '숫자 상단 · 링 크롭' },
      { id: 'pie', label: '파이 크롭 · 숫자 하단' },
      { id: 'center', label: '가운데 링(원안)' }
    ],
    defaultTone: 'blue',
    fields: [
      TITLE('운영 안정성'), SHOW_TITLE,
      { key: 'value', label: '숫자', type: 'text', default: '93.3' },
      { key: 'unit', label: '단위', type: 'text', default: '%' },
      { key: 'percent', label: '그래프 채움(%)', type: 'number', default: 93.3, min: 0, max: 100 },
      { key: 'label', label: '지표명', type: 'text', default: '2009년 연동 고객 유지율' },
      { key: 'note', label: '출처', type: 'text', default: '2026년 11월 조사 기준' }
    ]
  },
  {
    id: 'integration-stack',
    name: 'Integration Stack',
    nameKo: '연동 스택',
    category: '연동',
    description: '문서·SDK·API 연동 수단을 칩으로 묶고 코드 창으로 연결합니다. 강조 칩 하나로 시선을 모읍니다.',
    version: 'v0.3',
    updated: '2026. 12.',
    fits: '메인 02 · 연동 편의성 이미지 자리(.ph 6:5)',
    variants: [
      { id: 'window', label: '칩 + 코드 창' },
      { id: 'stack', label: '칩만 가운데' }
    ],
    defaultTone: 'sky',
    fields: [
      TITLE('연동 편의성'), SHOW_TITLE,
      { key: 'items', label: '연동 수단(쉼표)', type: 'text', default: 'Docs, OpenAPI, SDK, REST API' },
      { key: 'highlight', label: '강조 칩', type: 'text', default: 'SDK' },
      { key: 'extras', label: '보조 칩(쉼표)', type: 'text', default: 'Sandbox, SOAP API' }
    ]
  },
  {
    id: 'cost-bars',
    name: 'Cost Bars',
    nameKo: '비용 비교 막대',
    category: '비용',
    description: '바로빌과 타사의 고정비를 막대 길이로만 비교합니다. 막대 길이는 연출값이며 금액 숫자는 넣지 않습니다.',
    version: 'v0.3',
    updated: '2026. 12.',
    fits: '메인 02 · 비용 경쟁력 카드(.mc)',
    variants: [
      { id: 'panel', label: '흰 패널 크롭' },
      { id: 'chips', label: '0원 칩(원안)' },
      { id: 'bare', label: '패널 없음' }
    ],
    defaultTone: 'mist',
    fields: [
      TITLE('비용 경쟁력'), SHOW_TITLE,
      { key: 'caption', label: '패널 머리말', type: 'text', default: '기본료·도입비·유지보수비' },
      { key: 'me', label: '바로빌 라벨', type: 'text', default: '바로빌' },
      { key: 'meValue', label: '바로빌 값', type: 'text', default: '0원' },
      { key: 'rivals', label: '비교 대상(쉼표)', type: 'text', default: 'A사, B사' },
      { key: 'lengths', label: '막대 길이 %(쉼표)', type: 'text', default: '29, 57, 100', hint: '연출 길이 · 바로빌 ≈ A사의 1/2 (원안 결정)' },
      { key: 'chips', label: '0원 칩(쉼표)', type: 'text', default: '도입비 0원, 기본료 0원, 유지보수비 0원' }
    ]
  },
  {
    id: 'code-window',
    name: 'Code Window',
    nameKo: '코드 창',
    category: '연동',
    description: '시작 절차·코드 섹션에 쓰는 에디터 창입니다. 언어 탭과 코드를 직접 바꿔 볼 수 있습니다(샘플 코드).',
    version: 'v0.2',
    updated: '2026. 12.',
    fits: 'API 상품 04 시작 절차 · 코드 / 문서 셸',
    variants: [
      { id: 'float', label: '배경 위 크롭 창' },
      { id: 'full', label: '창 가득' }
    ],
    defaultTone: 'navy',
    fields: [
      TITLE('3줄로 시작하는 연동'), SHOW_TITLE,
      { key: 'tabs', label: '언어 탭(쉼표)', type: 'text', default: 'C#, Java, PHP' },
      { key: 'file', label: '파일명', type: 'text', default: 'IssueTaxInvoice.cs' },
      { key: 'code', label: '코드', type: 'textarea', default: '// 샘플 코드 · 실제 SDK 명세로 교체 필요\nvar client = new TaxInvoiceService(CERT_KEY);\nvar result = client.RegistAndIssue(invoice);\nConsole.WriteLine(result); // 1 = 성공' }
    ]
  },
  {
    id: 'step-flow',
    name: 'Step Flow',
    nameKo: '시작 절차',
    category: '흐름',
    description: '가입부터 운영 전환까지의 단계를 한 줄로 보여 줍니다. 현재 단계 강조 위치를 바꿀 수 있습니다.',
    version: 'v0.2',
    updated: '2026. 12.',
    fits: '메인 02-4 시작 절차 · 상품 04 시작 절차',
    variants: [
      { id: 'row', label: '가로 노드' },
      { id: 'column', label: '세로 목록' },
      { id: 'cards', label: '번호 카드' }
    ],
    defaultTone: 'white',
    fields: [
      TITLE('시작 절차'), { ...SHOW_TITLE, default: false },
      { key: 'steps', label: '단계(쉼표)', type: 'text', default: '회원가입, 인증키 발급, 테스트 연동, 운영 전환' },
      { key: 'active', label: '강조 단계(1부터)', type: 'number', default: 2, min: 1, max: 8 }
    ]
  },
  {
    id: 'metric-grid',
    name: 'Metric Grid',
    nameKo: '지표 묶음',
    category: '지표',
    description: '운영 규모 지표 여러 개를 격자로 묶습니다. 한 줄에 "값|설명" 형식으로 입력합니다.',
    version: 'v0.2',
    updated: '2026. 12.',
    fits: '메인 02-1 운영 안정성 · 상품 01 왜 바로빌인가',
    variants: [
      { id: 'grid', label: '2×2 격자' },
      { id: 'row', label: '가로 나열' }
    ],
    defaultTone: 'navy',
    fields: [
      TITLE('운영 안정성'), { ...SHOW_TITLE, default: false },
      { key: 'metrics', label: '지표(줄바꿈)', type: 'textarea', default: '약 700만 건|월 처리 규모 · 2026 상반기 월평균\n93.3%|2009년 연동 고객 유지율\n13종|API 상품\n2009년|서비스 시작' }
    ]
  },
  {
    id: 'proof-card',
    name: 'Proof Card',
    nameKo: '근거 카드',
    category: '근거',
    description: '아이콘·제목·설명·증거 칩으로 이루어진 운영 근거 카드입니다. 선형/상자/유리 3가지 표면.',
    version: 'v0.2',
    updated: '2026. 12.',
    fits: '메인 02-1 근거 4묶음(.rs-pr) · 보안 공통 블록(.card)',
    variants: [
      { id: 'line', label: '위 선' },
      { id: 'boxed', label: '상자' },
      { id: 'glass', label: '유리' }
    ],
    defaultTone: 'navy',
    fields: [
      { key: 'icon', label: '아이콘', type: 'select', default: 'cloud', options: iconOptions() },
      { key: 'title', label: '제목', type: 'text', default: 'AWS 서울 리전 운영' },
      { key: 'desc', label: '설명', type: 'textarea', default: '외부에서 함부로 접근할 수 없도록, 서버를 분리된 내부망에 두고 접근을 통제합니다.' },
      { key: 'chip', label: '증거 칩', type: 'text', default: 'AWS 서울 리전 · 내부망 분리' }
    ]
  },
  {
    id: 'product-card',
    name: 'Product Card',
    nameKo: 'API 상품 카드',
    category: '상품',
    description: 'API 상품을 아이콘·분류·이름·설명으로 소개합니다. 함께 쓰는 API · 상황별 카드에 씁니다.',
    version: 'v0.2',
    updated: '2026. 12.',
    fits: '상품 05 함께 쓰는 API · 메인 03 상황별 솔루션(.card)',
    variants: [
      { id: 'panel', label: '패널' },
      { id: 'tile', label: '큰 아이콘 타일' }
    ],
    defaultTone: 'white',
    fields: [
      { key: 'icon', label: '아이콘', type: 'select', default: 'file-text', options: iconOptions() },
      { key: 'category', label: '분류', type: 'text', default: '문서 발행' },
      { key: 'name', label: '상품명', type: 'text', default: '전자세금계산서 발행' },
      { key: 'desc', label: '설명', type: 'textarea', default: '발행·전송·국세청 신고까지 한 번의 연동으로 처리합니다.' },
      { key: 'tags', label: '태그(쉼표)', type: 'text', default: '발행형, 국세청 전송' }
    ]
  },
  {
    id: 'monitor-bars',
    name: 'Monitor Bars',
    nameKo: '모니터링',
    category: '근거',
    description: '실시간 모니터링·장애 대응 흐름을 시각화합니다. 막대는 샘플 패턴이며 수치를 주장하지 않습니다.',
    version: 'v0.1',
    updated: '2026. 12.',
    fits: '메인 02-1 실시간 모니터링 · 보안 블록',
    variants: [
      { id: 'bars', label: '상태 막대' },
      { id: 'flow', label: '대응 흐름' }
    ],
    defaultTone: 'dusk',
    fields: [
      TITLE('실시간 모니터링'), SHOW_TITLE,
      { key: 'flow', label: '대응 흐름(→ 구분)', type: 'text', default: '감지 → 알림 → 원인 분석 → 조치' },
      { key: 'caption', label: '캡션', type: 'text', default: 'APM 모니터링 · 담당 채널 실시간 알림' }
    ]
  },
  {
    id: 'node-hub',
    name: 'Node Hub',
    nameKo: '연결 허브',
    category: '도식',
    description: '바로빌 API를 가운데 두고 기관·채널을 노드로 연결합니다. 히어로·연동 구조 이미지 자리에 씁니다.',
    version: 'v0.1',
    updated: '2026. 12.',
    fits: '메인 01 Hero 그래픽 · 솔루션 연동 구조(.ph)',
    variants: [
      { id: 'radial', label: '방사형' },
      { id: 'lanes', label: '좌우 레인' }
    ],
    defaultTone: 'navy',
    fields: [
      TITLE('연동 구조'), { ...SHOW_TITLE, default: false },
      { key: 'center', label: '가운데 노드', type: 'text', default: 'BAROBILL API' },
      { key: 'left', label: '왼쪽(레인)', type: 'text', default: 'ERP, 회계 SaaS, 쇼핑몰' },
      { key: 'nodes', label: '연결 대상(쉼표)', type: 'text', default: '국세청, 은행, 카드사, 카카오, 문자, 팩스' }
    ]
  },
  {
    id: 'surface',
    name: 'Surface',
    nameKo: '표면 · 배경',
    category: '배경',
    description: '톤·그레인·광원만으로 이루어진 배경 재료입니다. 섹션 배경이나 빈 이미지 자리의 분위기를 먼저 맞춰 볼 때 씁니다.',
    version: 'v0.1',
    updated: '2026. 12.',
    fits: 'DARK 섹션 배경 · 하단 CTA · 모든 이미지 자리',
    variants: [
      { id: 'glow', label: '광원' },
      { id: 'title', label: '제목 + 문장' },
      { id: 'plain', label: '톤만' }
    ],
    defaultTone: 'dusk',
    fields: [
      TITLE('운영 안정성'), SHOW_TITLE,
      { key: 'text', label: '문장', type: 'textarea', default: '연동 후, 운영은 바로빌이 함께 합니다' }
    ]
  }
]

export function labComponent(id: string) {
  return LAB_COMPONENTS.find(c => c.id === id)
}

export function labDefaults(id: string): Record<string, string | number | boolean> {
  const def = labComponent(id)
  return Object.fromEntries((def?.fields ?? []).map(f => [f.key, f.default]))
}

export function labToneGrain(tone: string) {
  return LAB_TONES.find(t => t.id === tone)?.grain ?? false
}

/* 자체 포함 아이콘 (lucide 경로 · iframe 안에서도 그대로 렌더) */
export const LAB_ICONS: Record<string, string> = {
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  'server': '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
  'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  'landmark': '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="m12 2 8 5H4z"/>',
  'building': '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  'code': '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  'coins': '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  'bell': '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>'
}

function iconOptions() {
  return [
    'shield-check', 'cloud', 'server', 'activity', 'database', 'lock', 'file-text', 'receipt', 'credit-card',
    'landmark', 'building', 'message-square', 'send', 'printer', 'code', 'zap', 'repeat', 'coins', 'bell', 'check'
  ].map(v => ({ label: v, value: v }))
}

export function splitList(s: unknown): string[] {
  return String(s ?? '').split(',').map(x => x.trim()).filter(Boolean)
}
