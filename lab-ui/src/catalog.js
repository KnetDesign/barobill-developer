/**
 * Nuxt UI 컴포넌트 목록 — 웹에서 실제로 렌더 + 피그마 「Nuxt UI x Barobill」 노드 연결
 * figma.node 는 라이브러리 원본 파일의 노드 id (search_design_system, 2026-12-08 확인)
 * usedIn 은 docs/COMPONENT_MAPPING.md 기준. 비어 있으면 아직 사이트에서 쓰는 곳이 없음.
 */
export const COLORS = ['primary', 'secondary', 'neutral', 'success', 'info', 'warning', 'error']

export const GROUPS = [
  { id: 'action', label: '액션' },
  { id: 'form', label: '입력' },
  { id: 'show', label: '표시' },
  { id: 'nav', label: '탐색' },
  { id: 'overlay', label: '오버레이' },
  { id: 'data', label: '데이터' },
  { id: 'page', label: '페이지 블록' }
]

const BUTTON_FIGMA = { primary: '7509:407890', secondary: '7509:420811', neutral: '7509:408851', success: '7509:421292', info: '7509:421773', warning: '7509:422254', error: '7509:422735' }
const cap = s => s[0].toUpperCase() + s.slice(1)

export const CATALOG = [
  {
    id: 'button', name: 'Button', group: 'action', desc: '링크 또는 동작 버튼',
    props: { color: COLORS, variant: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'], size: ['xs', 'sm', 'md', 'lg', 'xl'] },
    defaults: { color: 'primary', variant: 'solid', size: 'md' },
    figma: p => [{ name: `Button${cap(p.color)}`, node: BUTTON_FIGMA[p.color] }, { name: 'ButtonGroup', node: '7509:435069' }],
    usedIn: '전 페이지 CTA'
  },
  {
    id: 'badge', name: 'Badge', group: 'show', desc: '짧은 상태·분류 표시',
    props: { color: COLORS, variant: ['solid', 'outline', 'soft', 'subtle'], size: ['sm', 'md', 'lg'] },
    defaults: { color: 'primary', variant: 'soft', size: 'md' },
    figma: () => [{ name: 'Badge', node: '7509:409831' }], usedIn: '상태 표시'
  },
  {
    id: 'alert', name: 'Alert', group: 'show', desc: '안내·경고 메시지',
    props: { color: COLORS, variant: ['solid', 'outline', 'soft', 'subtle'] },
    defaults: { color: 'info', variant: 'subtle' },
    figma: () => [{ name: 'Alert', node: '7509:434983' }], usedIn: 'Mock 안내'
  },
  {
    id: 'avatar', name: 'Avatar', group: 'show', desc: '사용자 이미지·이니셜',
    props: { size: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] }, defaults: { size: 'md' },
    figma: () => [{ name: 'Avatar', node: '7509:407600' }], usedIn: '로그인 후 프로필'
  },
  {
    id: 'kbd', name: 'Kbd', group: 'show', desc: '키보드 키',
    props: { variant: ['solid', 'outline', 'soft', 'subtle'], size: ['sm', 'md', 'lg'] }, defaults: { variant: 'outline', size: 'md' },
    figma: () => [{ name: 'Kbd', node: '7509:418382' }], usedIn: ''
  },
  {
    id: 'progress', name: 'Progress', group: 'show', desc: '진행 막대',
    props: { color: COLORS, size: ['xs', 'sm', 'md', 'lg', 'xl'] }, defaults: { color: 'primary', size: 'md' },
    figma: () => [{ name: 'Progress', node: '7509:419809' }], usedIn: ''
  },
  {
    id: 'separator', name: 'Separator', group: 'show', desc: '구분선',
    props: { type: ['solid', 'dashed', 'dotted'], size: ['xs', 'sm', 'md', 'lg'] }, defaults: { type: 'solid', size: 'xs' },
    figma: () => [{ name: 'Separator', node: '7509:411577' }], usedIn: ''
  },
  {
    id: 'card', name: 'Card', group: 'show', desc: '머리·본문·꼬리 카드',
    props: { variant: ['outline', 'soft', 'subtle', 'solid'] }, defaults: { variant: 'outline' },
    figma: () => [{ name: 'Card', node: '7509:419522' }], usedIn: ''
  },
  {
    id: 'input', name: 'Input', group: 'form', desc: '한 줄 입력',
    props: { color: COLORS, variant: ['outline', 'soft', 'subtle', 'ghost', 'none'], size: ['xs', 'sm', 'md', 'lg', 'xl'] },
    defaults: { color: 'primary', variant: 'outline', size: 'md' },
    figma: p => [{ name: p.variant === 'soft' ? 'InputSoft' : p.variant === 'none' ? 'InputNone' : 'InputOutline', node: p.variant === 'soft' ? '7509:415218' : p.variant === 'none' ? '7509:417200' : '7509:413236' }],
    usedIn: '이용문의·회원가입 (Phase 4)'
  },
  {
    id: 'textarea', name: 'Textarea', group: 'form', desc: '여러 줄 입력',
    props: { variant: ['outline', 'soft', 'subtle', 'ghost', 'none'], size: ['sm', 'md', 'lg'] }, defaults: { variant: 'outline', size: 'md' },
    figma: () => [{ name: 'TextArea', node: '7509:409928' }], usedIn: '이용문의 (Phase 4)'
  },
  {
    id: 'select', name: 'Select', group: 'form', desc: '목록에서 고르기',
    props: { variant: ['outline', 'soft', 'subtle', 'ghost', 'none'], size: ['sm', 'md', 'lg'] }, defaults: { variant: 'outline', size: 'md' },
    figma: p => [{ name: p.variant === 'soft' ? 'SelectSoft' : p.variant === 'none' ? 'SelectNone' : 'SelectOutline', node: p.variant === 'soft' ? '7509:412089' : p.variant === 'none' ? '7509:412902' : '7509:411818' }],
    usedIn: '이용문의 (Phase 4)'
  },
  {
    id: 'checkbox', name: 'Checkbox', group: 'form', desc: '체크 상자',
    props: { color: COLORS, size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', size: 'md' },
    figma: () => [{ name: 'Checkbox', node: '7509:419524' }], usedIn: '약관 동의 (Phase 4)'
  },
  {
    id: 'radio', name: 'RadioGroup', group: 'form', desc: '하나만 고르기',
    props: { color: COLORS, size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', size: 'md' },
    figma: () => [{ name: 'RadioGroup', node: '7509:434737' }], usedIn: ''
  },
  {
    id: 'switch', name: 'Switch', group: 'form', desc: '켜기·끄기',
    props: { color: COLORS, size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', size: 'md' },
    figma: () => [{ name: 'Switch', node: '7509:411221' }], usedIn: ''
  },
  {
    id: 'tabs', name: 'Tabs', group: 'nav', desc: '탭 전환',
    props: { color: COLORS, variant: ['pill', 'link'], size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', variant: 'pill', size: 'md' },
    figma: () => [{ name: 'Tabs', node: '7509:410199' }], usedIn: '상품 상세 코드 탭'
  },
  {
    id: 'accordion', name: 'Accordion', group: 'nav', desc: '접고 펼치는 목록',
    props: {}, defaults: {},
    figma: () => [{ name: 'Accordion', node: '7509:407562' }], usedIn: '메인 02-1·02-2·02-3·05 FAQ'
  },
  {
    id: 'breadcrumb', name: 'Breadcrumb', group: 'nav', desc: '현재 위치 경로',
    props: {}, defaults: {},
    figma: () => [{ name: 'Breadcrumb', node: '7509:435048' }], usedIn: '하위 페이지'
  },
  {
    id: 'pagination', name: 'Pagination', group: 'nav', desc: '페이지 번호',
    props: { color: COLORS, variant: ['solid', 'outline', 'soft', 'subtle', 'ghost'], size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', variant: 'solid', size: 'md' },
    figma: () => [{ name: 'Pagination', node: '7509:434789' }], usedIn: '공지사항 목록'
  },
  {
    id: 'stepper', name: 'Stepper', group: 'nav', desc: '단계 표시',
    props: { color: COLORS, size: ['sm', 'md', 'lg'] }, defaults: { color: 'primary', size: 'md' },
    figma: () => [{ name: 'Stepper', node: '7509:432616' }], usedIn: '메인 02-4 (정적 마크업)'
  },
  {
    id: 'tooltip', name: 'Tooltip', group: 'overlay', desc: '마우스를 올리면 뜨는 설명',
    props: {}, defaults: {},
    figma: () => [{ name: 'Tooltip', node: '7509:419967' }], usedIn: '검토 태그'
  },
  {
    id: 'dropdown', name: 'DropdownMenu', group: 'overlay', desc: '눌러서 여는 메뉴',
    props: {}, defaults: {},
    figma: () => [{ name: 'DropdownMenu', node: '7509:434881' }], usedIn: 'GNB 고객지원·리소스, 프로필 메뉴'
  },
  {
    id: 'modal', name: 'Modal', group: 'overlay', desc: '가운데 대화 상자',
    props: {}, defaults: {},
    figma: () => [{ name: 'Modal', node: '7509:418370' }], usedIn: ''
  },
  {
    id: 'table', name: 'Table', group: 'data', desc: '표',
    props: {}, defaults: {},
    figma: () => [{ name: 'Table', node: '7509:435428' }], usedIn: '요금 안내 (Phase 4)'
  },
  {
    id: 'pagehero', name: 'PageHero', group: 'page', desc: '페이지 첫 화면',
    props: { orientation: ['vertical', 'horizontal'] }, defaults: { orientation: 'vertical' },
    figma: () => [{ name: 'PageHero', node: '7509:435563' }], usedIn: '메인 01 (현재 커스텀)'
  },
  {
    id: 'pagecard', name: 'PageCard', group: 'page', desc: '제목·설명·링크 카드',
    props: { variant: ['outline', 'soft', 'subtle', 'solid', 'ghost', 'naked'] }, defaults: { variant: 'outline' },
    figma: () => [{ name: 'PageCard', node: '7509:432706' }, { name: 'PageGrid', node: '7509:435547' }], usedIn: '메인 03 (현재 커스텀)'
  },
  {
    id: 'pagecta', name: 'PageCTA', group: 'page', desc: '행동 유도 띠',
    props: { variant: ['outline', 'soft', 'subtle', 'solid', 'naked'] }, defaults: { variant: 'soft' },
    figma: () => [{ name: 'PageCTA', node: '7509:435621' }], usedIn: '메인 06 (현재 커스텀)'
  }
]

/* 코드 조각: 기본값과 다른 속성만 */
export function snippet(item, p) {
  const tag = { radio: 'URadioGroup', dropdown: 'UDropdownMenu', pagehero: 'UPageHero', pagecard: 'UPageCard', pagecta: 'UPageCTA' }[item.id] || `U${item.name}`
  const attrs = Object.entries(p).filter(([k, v]) => v !== undefined && v !== '' && !(k === 'size' && v === 'md')).map(([k, v]) => `${k}="${v}"`)
  return `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''} />`
}
