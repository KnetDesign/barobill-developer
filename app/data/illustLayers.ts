/**
 * 상품 이미지 — 화면설계서 v64 기획팀 AI 시안(사용자 제공 REF-119~186) 기준 레이어 장면.
 * 원본 이미지·주석: /mnt/project-files/wireframe-ref/ (pages/p-*.md '이미지 구성').
 * 회사명·번호·금액은 설계서 시안의 가상 예시. 코드 경로는 설계서 주석의 공개 API 목록 표기, 인증키·번호는 가린다.
 * 로고: 국세청 = IllustSeal 대체(공식 파일 대기), 홈택스·은행·카드사 = 로고 없이 일반 타일(허가 미확인).
 */
import type { IllustLayersConfig } from '~/components/illust/types'

export interface LayerIllust { hero?: IllustLayersConfig, cards?: IllustLayersConfig[] }

/** 흐린 ERP 배경 — 카드 장면 공통 위치(박스 밖으로 살짝 잘림) */
const bg = 'top-[7%] left-[5%] h-[100%] w-[100%]'

export const layerIllusts: Record<string, LayerIllust> = {
  'cash-receipt': {
    hero: {
      label: '발급된 현금영수증(소득공제용) 위에 바로빌 API 발급 코드 창이 겹쳐 있는 모습',
      layers: [
        { kind: 'receipt', at: 'top-[4%] right-[8%] w-[40%]', float: true, receipt: { title: '현금영수증', sub: '소득공제용', rows: [['가맹점', '가나상사'], ['사업자번호', '123-45-67890'], ['거래일시', '2026.12.14 10:12'], ['식별번호', '010-****-5678']], item: ['정기 구독 (1개월)', '29,000'], amounts: [['공급가액', '26,364'], ['부가세', '2,636']], total: ['합계', '29,000원'], foot: ['승인번호', '국세청 전송 후 부여'] } },
        { kind: 'code', at: 'bottom-[10%] left-[3%] w-[58%]', float: true, lines: [[['// 현금영수증 발급', 'c']], [['POST', 'k'], [' /api/v1/cashbills/issue', 'p']], [['{ ', 't'], ['"cashbill"', 'm'], [': {', 't']], [['    ', 't'], ['// 용도 · 식별번호 · 거래금액', 'c']], [['} }', 't']]], result: '발급 완료 · 소비자에게 알림톡 전송' }
      ]
    },
    cards: [
      {
        label: '자사 관리자 주문 관리 화면에서 현금 결제 주문을 골라 현금영수증을 발행하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { brand: '관리자', menu: ['대시보드', '주문 관리', '매출', '고객', '상품', '설정'], active: 1, title: '주문 관리', sub: '12월 14일 · 48건', cols: ['주문번호', '주문일시', '결제', '금액', '현금영수증'], rows: [['ORD-24128', '12.14 09:41', '카드', '18,000', '—'], ['ORD-24129', '12.14 09:58', '현금', '42,500', '발행 완료'], ['', '', '', '', ''], ['ORD-24132', '12.14 10:09', '카드', '12,000', '—'], ['ORD-24133', '12.14 10:11', '현금', '16,500', '발행 완료'], ['ORD-24135', '12.14 10:14', '카드', '9,000', '—']] } },
          { kind: 'lift', at: 'top-[40%] left-[20%] w-[76%]', float: true, cells: ['ORD-24134'], sub: '12.14 10:12', tag: ['현금 결제', 'warn'], amount: '29,000원', button: '현금영수증 발행', cursor: true }
        ]
      },
      {
        label: '단말기 없이 관리자 화면의 발급 창에서 현금영수증을 발급하고 국세청 전송을 기다리는 모습',
        layers: [
          { kind: 'path', d: 'M 10 36 V 64', dashed: false, muted: true },
          { kind: 'dot', at: 'top-[36%] left-[10%]' },
          { kind: 'panel', at: 'top-[27%] left-[13%] w-[36%]', float: true, secs: [{ t: 'head', mark: 'barobill', title: '현금영수증 등록·발급', sub: '2026-12-14 10:12:05' }] },
          { kind: 'panel', at: 'top-[55%] left-[13%] w-[36%]', float: true, secs: [{ t: 'head', mark: 'nts', title: '국세청 전송', sub: '대기' }] },
          { kind: 'panel', at: 'top-[5%] right-[4%] w-[46%]', float: true, secs: [{ t: 'head', title: '현금영수증 발급' }, { t: 'seg', opts: ['소득공제용', '지출증빙용'] }, { t: 'fields', rows: [['식별번호', '010-****-5678'], ['거래금액', '29,000원']] }, { t: 'text', text: '공급가액 26,364 · 부가세 2,636', muted: true, box: true }, { t: 'button', label: '발급하기' }] }
        ]
      }
    ]
  },
  hometax: {
    hero: {
      label: '큰 점선 궤도 위에 ERP 매입·매출 내역, 바로빌 API 코드 카드, 홈택스·국세청 타일이 놓인 모습',
      layers: [
        { kind: 'orbit', cx: 50, cy: 52, rx: 30, ry: 46 },
        { kind: 'app', at: 'top-[22%] left-[5%] h-[56%] w-[40%]', float: true, app: { title: '매입·매출 내역', sub: '2026.12', fade: false, cols: ['일자', '구분', '거래처', '금액'], rows: [['12/14', '매입', 'A COMPANY', '1,320,000'], ['12/14', '매출', 'B COMPANY', '860,000'], ['12/13', '매입', 'C COMPANY', '25,000'], ['12/13', '매입', 'D COMPANY', '2,480,000'], ['12/12', '매출', 'E COMPANY', '64,000']] } },
        { kind: 'code', at: 'top-[7%] right-[19%] w-[37%]', float: true, tabs: false, lines: [[['GET', 'k']], [['/api/v1/hometax-taxinvoice', 'p']], [['  /purchases', 'p']], [['// 매입 매출 자료 자동 수집', 'c']]], result: '200 OK' },
        { kind: 'tiles', at: 'bottom-[17%] left-[49%]', size: 'size-[3.4em]', items: [{ label: '홈택스', mark: 'hometax' }, { label: '국세청', mark: 'nts' }] },
        { kind: 'chip', at: 'bottom-[6%] left-[52%]', label: '홈택스 매입·매출 내역', icon: 'i-tabler-point-filled' },
        { kind: 'dot', at: 'top-[6%] left-[50%]' }, { kind: 'dot', at: 'top-[52%] left-[80%]' }, { kind: 'dot', at: 'top-[92%] left-[38%]' }
      ]
    },
    cards: [
      {
        label: 'ERP 매입·매출 내역 위에 홈택스 자동 수집 결과 카드가 떠 있는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '매입·매출', '거래처', '지급 관리', '장부', '설정'], active: 1, title: '매입·매출 내역', sub: '12월 14일 기준', cols: ['일자', '구분', '거래처', '금액'], rows: [['12.14', '매출', 'A COMPANY', '32,000'], ['12.14', '매입', 'B COMPANY', '86,000'], ['12.13', '매입', 'C COMPANY', '29,000'], ['12.13', '매출', 'D COMPANY', '48,000'], ['12.12', '매입', 'E COMPANY', '64,000']] } },
          { kind: 'panel', at: 'top-[13%] left-[38%] w-[48%]', float: true, secs: [{ t: 'head', mark: 'hometax', title: '홈택스 자동 수집', sub: '세금계산서 · 현금영수증' }, { t: 'checks', rows: [['세금계산서 매출', '64건'], ['세금계산서 매입', '41건'], ['현금영수증 매입', '15건']] }, { t: 'banner', label: '새 내역 120건 추가됨' }, { t: 'text', text: '' }] }
        ]
      },
      {
        label: '지급 예정 거래처의 홈택스 매입 세금계산서를 확인하고 지급을 승인하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '매입·매출', '거래처', '지급 관리', '장부', '설정'], active: 3, title: '지급 예정', badge: '12월 3주차', cols: ['지급일', '거래처', '금액', '세금계산서'], rows: [['', '', '', ''], ['12.17', 'E COMPANY', '420,000', '확인'], ['12.18', 'F COMPANY', '96,000', '확인'], ['12.19', 'G COMPANY', '1,250,000', '확인'], ['12.20', 'H COMPANY', '38,000', '확인']] } },
          { kind: 'lift', at: 'top-[20%] left-[13%] w-[78%]', float: true, cells: ['12.16', 'D COMPANY'], amount: '2,728,000', tag: ['세금계산서 확인', 'ok'] },
          { kind: 'panel', at: 'top-[44%] left-[38%] w-[55%]', float: true, secs: [{ t: 'head', title: '홈택스 매입 세금계산서', icon: 'i-tabler-circle-check-filled', tone: 'ok' }, { t: 'kv', rows: [['공급자', 'D COMPANY'], ['작성일자', '2026.12.10'], ['합계금액', '2,728,000']], mono: true }, { t: 'button', label: '지급 승인' }] }
        ]
      },
      {
        label: '12월 마감 때 홈택스 자료와 장부를 대조해 누락된 거래처를 찾는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '매입·매출', '거래처', '지급', '장부', '설정'], active: 4, title: '12월 마감 · 장부 대조', badge: '부가세 2기', cols: ['매출 합계', '매입 합계', '대조 결과'], rows: [['48,215,000', '31,402,000', '1건 확인 필요']] } },
          { kind: 'panel', at: 'top-[34%] left-[20%] w-[76%]', float: true, secs: [{ t: 'head', title: '홈택스 ↔ 장부 대조' }, { t: 'table', cols: ['거래처', '홈택스', '장부', '결과'], rows: [{ c: ['A COMPANY', '1,320,000', '1,320,000', ''], mark: 'ok' }, { c: ['D COMPANY', '2,480,000', '—', ''], mark: 'warn', tag: '누락', hl: true }, { c: ['F COMPANY', '428,000', '428,000', ''], mark: 'ok' }] }, { t: 'text', text: '' }] }
        ]
      }
    ]
  },
  card: {
    hero: {
      label: '큰 점선 궤도 위에 ERP 카드 사용내역, 바로빌 API 코드 카드, 카드 3장이 놓인 모습',
      layers: [
        { kind: 'orbit', cx: 50, cy: 52, rx: 30, ry: 46 },
        { kind: 'app', at: 'top-[22%] left-[5%] h-[56%] w-[40%]', float: true, app: { title: '카드 사용내역', sub: '2026.12', fade: false, cols: ['일자', '구분', '카드', '금액'], rows: [['12/14', '승인', '•• 4821', '48,000'], ['12/14', '매입', '•• 7310', '126,500'], ['12/13', '승인', '•• 4821', '15,000'], ['12/13', '승인', '•• 2096', '330,000'], ['12/12', '매입', '•• 7310', '9,500']] } },
        { kind: 'code', at: 'top-[7%] right-[19%] w-[37%]', float: true, tabs: false, lines: [[['GET', 'k']], [['/api/v1/cards/{collectTarget}', 'p']], [['  /{cardNum}/histories', 'p']], [['// 승인 · 매입 내역 자동 수집', 'c']]], result: '200 OK' },
        { kind: 'tiles', at: 'bottom-[17%] left-[49%]', size: 'h-[2.6em] w-[3.6em]', items: [{ label: '카드1', card: 'bg-slate-800' }, { label: '카드2', card: 'bg-primary' }, { label: '카드3', card: 'bg-teal-400' }] },
        { kind: 'chip', at: 'bottom-[6%] left-[52%]', label: '여러 카드사 데이터 수집', icon: 'i-tabler-point-filled' },
        { kind: 'dot', at: 'top-[6%] left-[50%]' }, { kind: 'dot', at: 'top-[52%] left-[80%]' }, { kind: 'dot', at: 'top-[92%] left-[38%]' }
      ]
    },
    cards: [
      {
        label: '카드 사용내역이 지출결의서에 자동으로 입력되는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '카드 내역', '지출결의', '정산', '장부', '설정'], active: 2, title: '지출결의', cols: ['', '', '금액', '상태'], rows: [['', '', '126,500', '결재 대기'], ['', '', '72,000', '결재 대기'], ['', '', '48,000', '승인'], ['', '', '210,000', '승인']] } },
          { kind: 'panel', at: 'top-[6%] left-[6%] w-[54%]', float: true, secs: [{ t: 'head', title: '지출결의서', badge: '카드 내역 자동 입력' }, { t: 'fields', rows: [['사용일자', '2026.12.13'], ['카드', '•• 2096'], ['이용 내용', '소프트웨어 구독'], ['금액', '330,000']] }, { t: 'button', label: '결의서 상신' }] }
        ]
      },
      {
        label: '월말에 카드 승인·매입 내역과 장부를 대조해 미매입 건을 찾는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '카드 내역', '지출결의', '정산', '장부', '설정'], active: 3, title: '12월 카드 정산', badge: '마감 진행 중', cols: ['월', '화', '수', '목', '금'], rows: [['1', '2', '3', '4', '5']] } },
          { kind: 'panel', at: 'top-[36%] left-[16%] w-[80%]', float: true, secs: [{ t: 'head', title: '카드 승인 ↔ 매입 ↔ 장부 대조' }, { t: 'table', cols: ['카드', '승인', '매입', '장부'], rows: [{ c: ['•• 4821', '273,800', '273,800', ''], mark: 'ok' }, { c: ['•• 7310', '159,800', '—', ''], mark: 'warn', tag: '미매입', hl: true }, { c: ['•• 2096', '402,000', '402,000', ''], mark: 'ok' }] }, { t: 'text', text: '' }] }
        ]
      },
      {
        label: '법인카드 사용 대시보드에서 팀별 사용 현황을 보는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '카드 내역', '지출결의', '정산', '장부', '설정'], active: 1, title: '카드 사용 대시보드', sub: '법인카드 24장 · 12월' } },
          { kind: 'orbit', cx: 44, cy: 62, rx: 9, ry: 15 },
          { kind: 'panel', at: 'top-[18%] right-[4%] w-[50%]', float: true, secs: [{ t: 'head', title: '팀별 사용 현황', right: '12월' }, { t: 'bars', rows: [['영업팀', '2,840,000', 92], ['개발팀', '2,310,000', 75], ['마케팅팀', '1,620,000', 53], ['재무팀', '980,000', 32], ['경영지원팀', '662,300', 22]] }, { t: 'text', text: '' }] }
        ]
      }
    ]
  },
  'bank-account': {
    hero: {
      label: '큰 점선 궤도 위에 ERP 입출금 내역, 바로빌 API 코드 카드, 은행 타일이 놓인 모습',
      layers: [
        { kind: 'orbit', cx: 50, cy: 52, rx: 30, ry: 46 },
        { kind: 'app', at: 'top-[22%] left-[5%] h-[56%] w-[40%]', float: true, app: { title: '입출금 내역', sub: '2026.12', fade: false, cols: ['일자', '구분', '적요', '금액'], rows: [['12/14', '입금', 'A COMPANY', '3,300,000'], ['12/14', '출금', 'B COMPANY', '560,000'], ['12/13', '입금', 'C COMPANY', '1,452,000'], ['12/13', '출금', '급여', '12,800,000'], ['12/12', '입금', 'D COMPANY', '2,728,000']] } },
        { kind: 'code', at: 'top-[7%] right-[19%] w-[37%]', float: true, tabs: false, lines: [[['GET', 'k']], [['/api/v1/bank-accounts', 'p']], [['  /{accountNum}/histories', 'p']], [['// 계좌 입출금 내역 자동 수집', 'c']]], result: '200 OK' },
        { kind: 'tiles', at: 'bottom-[17%] left-[42%]', size: 'size-[2.9em]', items: [{ label: '은행1', icon: 'i-tabler-building-bank', tone: 'bg-amber-100 text-amber-700' }, { label: '은행2', icon: 'i-tabler-building-bank', tone: 'bg-blue-100 text-blue-700' }, { label: '은행3', icon: 'i-tabler-building-bank', tone: 'bg-emerald-100 text-emerald-700' }, { label: '은행4', icon: 'i-tabler-building-bank', tone: 'bg-sky-100 text-sky-700' }, { label: '+17' }] },
        { kind: 'chip', at: 'bottom-[6%] left-[50%]', label: '여러 은행 데이터 수집', icon: 'i-tabler-point-filled' },
        { kind: 'dot', at: 'top-[6%] left-[50%]' }, { kind: 'dot', at: 'top-[52%] left-[80%]' }, { kind: 'dot', at: 'top-[92%] left-[38%]' }
      ]
    },
    cards: [
      {
        label: '무통장 입금 대기 주문이 계좌 입금내역 수집으로 자동 확인되는 모습',
        layers: [
          { kind: 'app', at: bg, app: { crumb: '주문 › 무통장 입금 대기', title: '주문 관리', tabs: [['입금 대기', '5'], ['입금 확인', '3'], ['처리 완료', '12']], tab: 1, cols: ['주문번호', '입금자', '은행', '금액', '처리'], rows: [['', '', '', '', ''], ['2412-0079', '다온유통', '은행', '330,000', '주문 처리'], ['2412-0076', '새솔테크', '은행', '990,000', '주문 처리'], ['2412-0073', 'Meridian Foods', '은행', '550,000', '주문 처리']] } },
          { kind: 'lift', at: 'top-[47%] left-[9%] w-[86%]', float: true, cells: ['2412-0081', '(주)한빛물산'], amount: '1,100,000', button: '주문 처리' },
          { kind: 'toast', at: 'top-[5%] right-[4%] w-[46%]', float: true, dark: true, mark: 'barobill', sub: 'BAROBILL API', title: '계좌 입금내역 수집 완료' },
          { kind: 'chip', at: 'top-[30%] right-[5%]', label: '새 입금 3건 자동 확인', tone: 'soft' }
        ]
      },
      {
        label: '계좌 거래내역에서 입금 한 건으로 전표가 자동 작성되는 모습',
        layers: [
          { kind: 'app', at: bg, app: { crumb: '자금 › 거래내역', title: '계좌 거래내역', cols: ['일자', '', '', '전표'], rows: [['12.14', '', '', '자동 작성'], ['12.14', '', '', '자동 작성'], ['12.13', '', '', '자동 작성'], ['12.12', '', '', '자동 작성'], ['12.12', '', '', '자동 작성']] } },
          { kind: 'panel', at: 'top-[10%] left-[24%] w-[60%]', float: true, secs: [{ t: 'head', icon: 'i-tabler-sparkles', title: '전표 자동 작성', badge: '작성 완료', tone: 'ok' }, { t: 'note', text: '계좌 입금내역 12.14 · (주)한빛물산 1,100,000원', tone: 'accent', icon: 'i-tabler-arrow-down-circle' }, { t: 'table', cols: ['구분', '계정과목', '금액'], rows: [{ c: ['차변', '보통예금', '1,100,000'] }, { c: ['대변', '외상매출금', '1,100,000'] }] }, { t: 'kv', rows: [['적요', '(주)한빛물산 매출대금 입금']] }, { t: 'note', text: '거래처 기준으로 계정과목 자동 분개', tone: 'ok' }] }
        ]
      },
      {
        label: '12월 수납 현황에서 청구·입금·미수를 보고 미입금 거래처를 찾는 모습',
        layers: [
          { kind: 'panel', at: 'top-[6%] left-[5%] w-[90%]', secs: [{ t: 'head', title: '12월 수납 현황', sub: '12.15 09:00 기준', badge: '입금내역 자동 대조', size: 'lg' }, { t: 'stats', rows: [['청구액', '6,050,000원'], ['입금액', '4,400,000원', 'accent'], ['미수액', '1,650,000원', 'warn']] }, { t: 'table', cols: ['거래처', '청구액', '입금액', '수납'], rows: [{ c: ['(주)한빛물산', '3,300,000', '3,300,000', ''], mark: 'ok', tag: '완납' }, { c: ['다온유통', '880,000', '880,000', ''], mark: 'ok', tag: '완납' }, { c: ['Bluepeak Labs', '1,650,000', '0', ''], mark: 'warn', tag: '1,650,000원 미입금', hl: true }, { c: ['새솔테크', '220,000', '220,000', ''], mark: 'ok', tag: '완납' }] }] }
        ]
      }
    ]
  },
  'business-status': {
    hero: {
      label: '거래처 사업자 상태 일괄 조회 표, 바로빌 API 코드 카드, 폐업자 경고 카드가 놓인 모습',
      layers: [
        { kind: 'panel', at: 'top-[22%] left-[3%] w-[68%]', float: true, secs: [{ t: 'head', title: '거래처 사업자 상태 조회', sub: '사업자번호 1,000건 · 일괄 조회' }, { t: 'table', cols: ['사업자번호', '거래처', '사업자 상태', '과세유형'], rows: [{ c: ['123-45-*****', 'A COMPANY', '계속사업자', '일반과세자'] }, { c: ['234-56-*****', 'B COMPANY', '계속사업자', '간이과세자'] }, { c: ['345-67-*****', 'C COMPANY', '휴업자', '—'] }, { c: ['456-78-*****', 'D COMPANY', '폐업자', '—'], hl: true }, { c: ['567-89-*****', 'E COMPANY', '계속사업자', '면세사업자'] }] }, { t: 'text', text: '' }] },
        { kind: 'code', at: 'top-[3%] right-[3%] w-[44%]', float: true, tabs: false, lines: [[['POST', 'k'], [' /api/v1/closed-infos/bulk', 'p']], [['{ ', 't'], ['"bizNums"', 'm'], [': [', 't'], ['"123456****"', 's'], [', ... ] }', 't']]], result: '1,000건 조회 완료 · 휴·폐업 · 과세유형' },
        { kind: 'path', d: 'M 71 73 C 78 73 80 80 80 86' },
        { kind: 'toast', at: 'bottom-[3%] right-[3%] w-[38%]', float: true, mark: 'i-tabler-alert-triangle', title: '세금계산서 발급 전 확인 필요', sub2: 'D COMPANY · 폐업자', check: false }
      ]
    },
    cards: [
      {
        label: '세금계산서 작성 화면에서 공급받는자가 폐업자라 발급 전 확인을 알리는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '세금계산서', '거래처', '매입·매출', '장부', '설정'], active: 1, title: '세금계산서 작성', badge: '정발행' } },
          { kind: 'panel', at: 'top-[12%] left-[38%] w-[54%]', float: true, secs: [{ t: 'head', icon: 'i-tabler-alert-circle-filled', tone: 'bad', title: '발급 전 확인 필요', sub: '공급받는자 사업자 상태' }, { t: 'kv', rows: [['사업자번호', '456-78-*****'], ['상호', 'D COMPANY'], ['사업자 상태', '폐업자', 'bad']] }, { t: 'text', text: '' }] },
          { kind: 'toast', at: 'bottom-[8%] left-[6%] w-[46%]', float: true, dark: true, mark: 'barobill', sub: 'BAROBILL API', title: '사업자 상태 실시간 조회' }
        ]
      },
      {
        label: '거래처 관리 화면에서 사업자 상태가 바뀐 거래처 2곳을 알려 주는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '거래처', '세금계산서', '장부', '설정'], active: 1, title: '거래처 관리', sub: '거래처 248곳 · 매주 상태 확인', cols: ['', '', '사업자 상태', '과세유형'], rows: [['', '', '계속사업자', '일반과세자'], ['', '', '휴업자', '—'], ['', '', '계속사업자', '간이과세자'], ['', '', '계속사업자', '간이과세자'], ['', '', '계속사업자', '면세사업자']] } },
          { kind: 'panel', at: 'top-[12%] left-[5%] w-[60%]', float: true, secs: [{ t: 'head', title: '사업자 상태 변경', badge: '2건', tone: 'warn' }, { t: 'flow', label: 'B COMPANY', from: '계속사업자', to: '휴업자' }, { t: 'flow', label: 'D COMPANY', from: '일반과세자', to: '간이과세자', toTone: 'accent' }, { t: 'text', text: '' }] },
          { kind: 'toast', at: 'bottom-[8%] right-[5%] w-[46%]', float: true, mark: 'i-tabler-bell-ringing', title: '매주 거래처 상태 자동 확인', sub2: '거래처 248곳 · 12.14 09:00' }
        ]
      },
      {
        label: '기업회원 가입 단계에서 사업자등록번호로 영업 상태를 확인하는 모습',
        layers: [
          { kind: 'panel', at: 'top-[6%] left-[5%] w-[90%]', secs: [{ t: 'head', title: '기업회원 가입', sub: '사업자 정보를 입력해 주세요', size: 'lg' }, { t: 'steps', labels: ['약관 동의', '사업자 확인', '계정 정보'], cur: 1 }, { t: 'text', text: '' }] },
          { kind: 'panel', at: 'top-[44%] left-[18%] w-[64%]', float: true, secs: [{ t: 'fields', rows: [['사업자등록번호', '123-45-*****', 'ok']] }, { t: 'flow', from: '계속사업자', to: '일반과세자', toTone: 'muted' }, { t: 'note', text: '확인 완료', tone: 'ok' }] },
          { kind: 'chip', at: 'bottom-[7%] right-[6%]', label: '휴·폐업 사업자는 가입 전 안내', icon: 'i-tabler-shield-check', tone: 'soft' }
        ]
      }
    ]
  },
  sms: {
    hero: {
      label: '바로빌 API 문자 전송 코드 패널과 문자를 받은 휴대폰이 겹친 모습',
      layers: [
        { kind: 'code', at: 'top-[26%] left-[3%] w-[58%]', float: true, lines: [[['POST', 'k'], [' /api/v1/messages/text', 'p']], [['{ ', 't'], ['"senderNum"', 'm'], [': ', 't'], ['"15880000"', 's'], [',', 't']], [['  ', 't'], ['"receiverNum"', 'm'], [': ', 't'], ['"010****5678"', 's'], [',', 't']], [['  ', 't'], ['"content"', 'm'], [':', 't']], [['    ', 't'], ['"전자세금계산서가 발급되었습니다."', 's'], [' }', 't']]], result: '접수 완료 · messageId ••••1024' },
        { kind: 'phone', at: 'top-[6%] right-[12%] h-[94%] w-[30%]', float: true, sender: '1588-0000', bubble: '전자세금계산서가 발급되었습니다.' }
      ]
    },
    cards: [
      {
        label: '주문 관리 화면에서 자동 발송 설정 4개를 켜 둔 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '주문', '고객', '문자 발송', '발송 내역', '설정'], active: 1, title: '주문 관리', sub: '오늘 주문 · 상태별 안내 문자', cols: ['주문번호'], rows: [['2412-0081'], ['2412-0080'], ['2412-0079'], ['2412-0078'], ['2412-0077']] } },
          { kind: 'panel', at: 'top-[13%] left-[38%] w-[52%]', float: true, secs: [{ t: 'head', title: '자동 발송 설정', badge: '4개 사용', tone: 'ok' }, { t: 'toggles', rows: [{ label: '주문 접수', sub: '주문이 들어오면' }, { label: '결제 완료', sub: '결제가 확인되면' }, { label: '배송 시작', sub: '송장이 등록되면' }, { label: '세금계산서 발급', sub: '발급이 완료되면', hl: true }] }, { t: 'text', text: '' }] }
        ]
      },
      {
        label: '고객 목록에서 248명을 골라 LMS 단체 문자를 보내는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '주문', '고객', '문자 발송', '발송 내역', '설정'], active: 2, title: '고객 목록', sub: '248명 선택됨', cols: ['', '고객'], rows: [['☑', 'A COMPANY'], ['☑', 'B COMPANY'], ['☑', 'C COMPANY'], ['☑', 'D COMPANY'], ['☑', 'E COMPANY'], ['☑', 'F COMPANY']] } },
          { kind: 'panel', at: 'top-[8%] left-[44%] w-[50%]', float: true, secs: [{ t: 'head', title: '단체 문자 발송', badge: 'LMS' }, { t: 'fields', rows: [['받는 사람', '선택한 고객 248명', 'active']] }, { t: 'text', text: '[공지] 연말 휴무 안내\n12월 31일은 휴무입니다.', box: true }, { t: 'button', label: '248명에게 발송' }] }
        ]
      },
      {
        label: '발송 일정 화면에서 12월 24일 오전 10시로 문자를 예약하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '주문', '고객', '문자 발송', '발송 일정', '설정'], active: 4, title: '발송 일정', cols: ['월', '화', '수', '목', '금', '토'], rows: [['', '', '3', '4', '5', '6'], ['', '', '10', '11', '12', '13'], ['', '', '17', '18', '19', '20'], ['', '', '24', '25', '26', '27']] } },
          { kind: 'panel', at: 'top-[8%] left-[6%] w-[54%]', float: true, secs: [{ t: 'head', title: '예약 발송', icon: 'i-tabler-clock' }, { t: 'fields', cols: 2, rows: [['날짜', '12.24 (목)'], ['시간', '오전 10:00', 'active']] }, { t: 'fields', rows: [['내용', '[안내] 납부기한이 다가왔습니다.']] }, { t: 'button', label: '예약하기' }] }
        ]
      }
    ]
  },
  kakao: {
    hero: {
      label: '알림톡 전송 코드 패널, 알림톡을 받은 휴대폰, 알림톡·브랜드 메시지 카드가 놓인 모습',
      layers: [
        { kind: 'code', at: 'top-[28%] left-[2%] w-[52%]', float: true, lines: [[['POST', 'k'], [' /api/v1/kakaotalks/alimtalk', 'p']], [['{ ', 't'], ['"channelId"', 'm'], [': ', 't'], ['"••••"', 's'], [',', 't']], [['  ', 't'], ['"templateName"', 'm'], [': ', 't'], ['"발행 안내"', 's'], [',', 't']], [['  ', 't'], ['"receiverNum"', 'm'], [': ', 't'], ['"010****5678"', 's'], [',', 't']], [['  ', 't'], ['"content"', 'm'], [': ', 't'], ['"전자세금계산서가 발행되었습니다."', 's'], [' }', 't']]], result: '200 OK · 접수 완료' },
        { kind: 'phone', at: 'top-[5%] left-[44%] h-[95%] w-[29%]', float: true, sender: 'A COMPANY', secs: [{ t: 'cover', title: '알림톡 도착' }, { t: 'text', text: '전자세금계산서가 발행되었습니다.' }, { t: 'kv', rows: [['공급자', 'A COMPANY'], ['공급받는자', 'B COMPANY'], ['합계금액', '110,000원']] }, { t: 'button', label: '세금계산서 확인하기' }] },
        { kind: 'toast', at: 'top-[18%] right-[2%] w-[27%]', float: true, mark: 'i-tabler-bell', title: '알림톡', sub2: '주문 · 결제 · 예약 안내' },
        { kind: 'toast', at: 'top-[56%] right-[2%] w-[27%]', float: true, mark: 'i-tabler-speakerphone', title: '브랜드 메시지', sub2: '마케팅 메시지 발송' }
      ]
    },
    cards: [
      {
        label: '결제가 끝나면 결제 완료 알림톡이 자동으로 나가는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '주문', '예약', '고객', '메시지 발송', '설정'], active: 1, title: '주문 · 결제', cols: ['주문번호', '', '', '알림톡'], rows: [['2412-0081', '', '', '발송 완료'], ['2412-0080', '', '', '발송 완료'], ['2412-0079', '', '', '발송 완료'], ['2412-0078', '', '', '발송 완료'], ['2412-0077', '', '', '발송 완료']] } },
          { kind: 'panel', at: 'top-[7%] left-[34%] w-[46%]', float: true, secs: [{ t: 'cover', title: '알림톡 도착' }, { t: 'head', title: '결제가 완료되었습니다.' }, { t: 'kv', rows: [['주문번호', '2412-0081'], ['거래처', 'A COMPANY'], ['결제금액', '110,000원']] }, { t: 'button', label: '주문 상세 보기' }] },
          { kind: 'chip', at: 'bottom-[7%] left-[38%]', label: '결제 완료 시 자동 발송', tone: 'soft' }
        ]
      },
      {
        label: '캘린더에서 24일 예약이 확정되면 휴대폰으로 예약 확정 알림톡이 가는 모습',
        layers: [
          { kind: 'calendar', at: 'top-[10%] left-[3%] w-[52%]', days: [{ n: 16, tag: '미팅' }, { n: 17 }, { n: 18, tag: '교육', tone: 'bg-amber-50 text-amber-700' }, { n: 19 }, { n: 23 }, { n: 24 }, { n: 25 }, { n: 26 }], sel: 24, selLabel: '예약 확정' },
          { kind: 'path', d: 'M 30 56 C 45 52 55 58 64 50' },
          { kind: 'phone', at: 'top-[4%] right-[6%] h-[96%] w-[30%]', float: true, sender: 'A COMPANY', secs: [{ t: 'cover', title: '알림톡 도착' }, { t: 'head', title: '예약이 확정되었습니다.' }, { t: 'kv', rows: [['방문일', '12.24 (목)'], ['예약 내용', '방문 상담']] }, { t: 'button', label: '예약 변경하기' }] },
          { kind: 'chip', at: 'top-[4%] left-[4%]', label: '예약 확정 시 자동 발송', tone: 'soft' }
        ]
      },
      {
        label: '마케팅 캠페인 화면에서 쿠폰이 담긴 브랜드 메시지를 보내는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '주문', '예약', '고객', '메시지 발송', '설정'], active: 4, title: '마케팅 캠페인', sub: '브랜드 메시지' } },
          { kind: 'panel', at: 'top-[4%] right-[5%] w-[46%]', float: true, secs: [{ t: 'cover', tone: 'brand', label: '브랜드 메시지', title: '연말 감사 쿠폰\n10% 할인' }, { t: 'text', text: 'A COMPANY 고객님께 드리는\n연말 혜택을 확인하세요.' }, { t: 'button', label: '쿠폰 받기' }] }
        ]
      }
    ]
  },
  fax: {
    hero: {
      label: '팩스 전송 코드 패널, 팩스로 받은 견적서 문서, 보낼 수 있는 파일 형식 타일이 놓인 모습',
      layers: [
        { kind: 'code', at: 'top-[28%] left-[2%] w-[48%]', float: true, lines: [[['POST', 'k'], [' /api/v1/faxes', 'p']], [['multipart/form-data', 'c']], [['fax { ', 't'], ['"senderNum"', 'm'], [': ', 't'], ['"02****5678"', 's'], [',', 't']], [['  ', 't'], ['"receiverNum"', 'm'], [': ', 't'], ['"031****5678"', 's'], [',', 't']], [['  ', 't'], ['"subject"', 'm'], [': ', 't'], ['"견적서"', 's'], [' }', 't']], [['files ', 't'], ['견적서.pdf', 's']]], result: '200 OK · 접수 완료' },
        { kind: 'doc', at: 'top-[10%] left-[40%] w-[38%]', float: true, doc: { title: '견 적 서', icon: 'i-tabler-printer', badge: 'FAX', fields: [['수신', 'A COMPANY'], ['보낸 곳', 'B COMPANY'], ['품목', '사무용품 외 3건']], total: ['합계', '2,420,000원'] } },
        { kind: 'tiles', at: 'top-[4%] right-[3%] w-[18%]', size: 'size-[3em]', justify: 'justify-end', items: [{ label: 'PDF', file: 'PDF' }, { label: 'DOCX', file: 'DOCX' }, { label: 'XLSX', file: 'XLSX' }, { label: 'PPTX', file: 'PPTX' }, { label: 'HWP', file: 'HWP' }, { label: 'JPG', file: 'JPG' }] }
      ]
    },
    cards: [
      {
        label: '문서함에서 서류 3개 파일을 골라 팩스로 제출하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '문서함', '거래처', '팩스 발송', '발송 내역', '설정'], active: 1, title: '문서함', sub: '제출 서류', cols: ['문서명'], rows: [['보험금 청구서'], ['영수증'], ['위임장'], ['금융 신청서'], ['사업자 서류']] } },
          { kind: 'panel', at: 'top-[10%] left-[38%] w-[54%]', float: true, secs: [{ t: 'head', title: '팩스로 제출', badge: '3개 파일' }, { t: 'files', rows: [['PDF', '보험금 청구서.pdf', '2장'], ['JPG', '영수증.jpg', '1장'], ['HWP', '위임장.hwp', '1장']] }, { t: 'button', label: '팩스로 제출 · 4장' }] },
          { kind: 'toast', at: 'bottom-[8%] left-[6%] w-[42%]', float: true, mark: 'i-tabler-printer', title: '팩스 전송 완료', sub2: '수신 02-****-1234 · 4장' }
        ]
      },
      {
        label: '발주서 보내기 메뉴에서 팩스를 선택하고 수신번호를 넣어 보내는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '문서함', '거래처', '팩스 발송', '발송 내역', '설정'], active: 1, title: '발주서 · B COMPANY' } },
          { kind: 'panel', at: 'top-[16%] left-[38%] w-[52%]', float: true, secs: [{ t: 'head', title: '보내기', right: '발주서.pdf' }, { t: 'radios', opts: ['인쇄', '이메일', '팩스'], sel: 2 }, { t: 'fields', rows: [['수신 팩스번호', '031-****-5678', 'active']] }, { t: 'button', label: '발송' }] }
        ]
      },
      {
        label: '발송 내역에서 안내문 1,000건 일괄 팩스 발송 결과를 확인하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { menu: ['대시보드', '문서함', '거래처', '팩스 발송', '발송 내역', '설정'], active: 4, title: '발송 내역', sub: '안내문 일괄 발송', cols: ['', '', '장수', '결과'], rows: [['', '', '2장', '성공'], ['', '', '2장', '성공'], ['', '', '2장', '성공'], ['', '', '2장', '성공'], ['', '', '2장', '성공']] } },
          { kind: 'panel', at: 'top-[10%] left-[6%] w-[54%]', float: true, secs: [{ t: 'head', title: '일괄 발송 결과', badge: '전송 완료', tone: 'ok' }, { t: 'files', rows: [['PDF', '안내문.pdf', '2장 · 동일 문서']] }, { t: 'progress', label: '수신처', value: '1,000건', pct: 100 }, { t: 'note', text: '1,000건 전송 완료', tone: 'ok', right: '결과 확인 ›' }] }
        ]
      }
    ]
  },
  'account-holder': {
    hero: {
      label: 'ERP 지급 등록 화면에서 예금주 성명 조회 버튼이 바로빌 API 코드 패널로 이어지는 모습',
      layers: [
        { kind: 'app', at: 'top-[5%] left-[3%] h-[70%] w-[64%]', float: true, app: { menu: ['대시보드', '거래처', '지급 관리', '회계', '설정'], active: 2, title: '지급 등록', sub: '거래처 송금 정보', fade: false } },
        { kind: 'panel', at: 'top-[18%] left-[18%] w-[46%]', secs: [{ t: 'fields', rows: [['은행', 'KB국민은행'], ['계좌번호', '123-****-5678']] }, { t: 'button', label: '예금주 성명 조회', icon: 'i-tabler-check' }, { t: 'fields', rows: [['예금주', 'A COMPANY', 'ok']] }] },
        { kind: 'path', d: 'M 64 47 H 70 V 62' },
        { kind: 'code', at: 'bottom-[4%] right-[3%] w-[50%]', float: true, lines: [[['POST', 'k'], [' /api/v1/account-holders', 'p']], [['{ ', 't'], ['"bankCode"', 'm'], [': ', 't'], ['"004"', 's'], [',', 't']], [['  ', 't'], ['"accountNum"', 'm'], [': ', 't'], ['"123****5678"', 's'], [' }', 't']]], result: '200 OK · 예금주 A COMPANY' }
      ]
    },
    cards: [
      {
        label: '거래처 계좌를 변경할 때 예금주가 거래처명과 같은지 확인하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { title: '거래처 상세', sub: 'B COMPANY', tabs: [['기본 정보'], ['계좌']] } },
          { kind: 'panel', at: 'top-[14%] left-[26%] w-[66%]', float: true, secs: [{ t: 'head', title: '계좌 변경', right: 'B COMPANY' }, { t: 'kv', rows: [['변경 전', '110-***-123456', 'strike'], ['변경 후', '1002-***-567890', 'accent']], mono: true }, { t: 'note', text: '예금주 B COMPANY · 거래처명과 일치', tone: 'ok' }] },
          { kind: 'toast', at: 'bottom-[8%] left-[8%] w-[46%]', float: true, dark: true, mark: 'barobill', sub: 'BAROBILL API', title: '예금주 성명 조회 완료' }
        ]
      },
      {
        label: '파트너 정산 화면에서 판매자 4명의 정산 계좌 예금주를 확인하고 1명을 다시 확인하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { brand: '파트너 정산', menu: ['입점사', '정산 계좌', '배송', '통계'], active: 1, title: '정산 계좌 관리', cols: ['판매자', '정산 계좌'], rows: [['임*용', '•••'], ['김*지', '•••'], ['박*현', '•••'], ['이*준', '•••']] } },
          { kind: 'panel', at: 'top-[8%] left-[36%] w-[58%]', float: true, secs: [{ t: 'head', title: '정산 계좌 예금주 확인', right: '판매자 4명' }, { t: 'table', cols: ['판매자', '계좌', '결과'], rows: [{ c: ['임*용', '•••-4821', ''], mark: 'ok', tag: '일치' }, { c: ['김*지', '•••-5003', ''], mark: 'ok', tag: '일치' }, { c: ['박*현', '•••-7263', ''], mark: 'warn', tag: '확인 필요', hl: true }, { c: ['이*준', '•••-6154', ''], mark: 'ok', tag: '일치' }] }, { t: 'text', text: '' }] }
        ]
      },
      {
        label: '환불 처리 화면에서 환불 계좌 예금주가 신청자 명의와 같은지 확인하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { title: '환불 처리', sub: '고객 요청 4건' } },
          { kind: 'panel', at: 'top-[12%] left-[16%] w-[58%]', float: true, secs: [{ t: 'head', title: '환불 계좌 확인', badge: '환불 전' }, { t: 'kv', rows: [['은행', 'KB국민은행'], ['계좌번호', '123-****-5678'], ['예금주', '✓ 신청자 명의와 일치', 'ok']] }, { t: 'button', label: '환불 진행' }] },
          { kind: 'toast', at: 'bottom-[7%] right-[4%] w-[40%]', float: true, mark: 'i-tabler-user-check', title: '환불 계좌 확인 완료', sub2: '예금주 · 신청자 명의 일치' }
        ]
      }
    ]
  },
  'third-party-issuance': {
    hero: {
      label: '심사 대상 서류의 세금계산서를 바로빌 API로 조회해 국세청 발급 내역과 맞춰 확인하는 모습',
      layers: [
        { kind: 'code', at: 'top-[2%] left-[16%] w-[52%]', float: true, lines: [[['POST', 'k'], [' /api/v1/taxinvoices/issuance-check', 'p']], [['{ ', 't'], ['"taxinvoices"', 'm'], [': [ ', 't'], ['// 승인번호 · 작성일자 · 금액 …', 'c']], [[']}', 't']]], result: '200 OK · isIssued: true' },
        { kind: 'panel', at: 'top-[36%] left-[2%] w-[30%]', float: true, secs: [{ t: 'head', title: '제3자 세금계산서', sub: '심사 대상 서류' }, { t: 'kv', rows: [['승인번호', '2026****1024'], ['작성일자', '2026.12.10'], ['공급자', '(주)한빛물산'], ['공급받는자', '(주)새솔테크'], ['공급가액', '1,000,000']], mono: true }] },
        { kind: 'doc', at: 'top-[36%] left-[35%] w-[46%]', float: true, doc: { title: '국세청 발급 내역', icon: 'i-tabler-building-bank', badge: '전자세금계산서', fields: [['승인번호', '2026****1024'], ['작성일자', '2026.12.10'], ['공급자', '(주)한빛물산'], ['공급받는자', '(주)새솔테크']], total: ['공급가액', '1,000,000'] } },
        { kind: 'path', d: 'M 32 60 H 35', dashed: false },
        { kind: 'toast', at: 'bottom-[2%] right-[3%] w-[44%]', float: true, mark: 'nts', title: '제3자 세금계산서 발급 사실 확인', sub2: '국세청 발급 내역과 5개 항목 일치' }
      ]
    },
    cards: [
      {
        label: '매출채권 팩토링 심사 단계에서 세금계산서 3건의 발급 사실을 조회하는 모습',
        layers: [
          { kind: 'panel', at: 'top-[6%] left-[6%] w-[88%]', float: true, secs: [{ t: 'head', title: '매출채권 팩토링', right: '(주)한결로지스 · 12,000,000원' }, { t: 'steps', labels: ['채권 양도 신청', '세금계산서 제출', '심사', '대금 지급'], cur: 2 }, { t: 'kv', rows: [['매출채권 3건', '공급받는자 (주)한빛물산 외 2곳']] }, { t: 'button', label: '제3자 발급사실 조회', icon: 'i-tabler-search', cursor: true }] },
          { kind: 'toast', at: 'bottom-[5%] right-[6%] w-[48%]', float: true, mark: 'nts', title: '세금계산서 3건 발급 확인', sub2: '국세청 발급 내역 조회 결과' }
        ]
      },
      {
        label: '입찰 실적 심사에서 민간 납품실적 증빙 세금계산서 3건의 발급을 확인하는 모습',
        layers: [
          { kind: 'panel', at: 'top-[16%] left-[10%] w-[80%]', float: true, secs: [{ t: 'head', title: '입찰 실적 심사', right: 'Northgate Systems' }, { t: 'table', cols: ['민간 납품실적 증빙', '세금계산서 3건'], rows: [{ c: ['(주)한빛물산', ''], mark: 'ok', tag: '발급 확인' }, { c: ['다온유통', ''], mark: 'ok', tag: '발급 확인' }, { c: ['Meridian Foods', ''], mark: 'ok', tag: '발급 확인' }] }, { t: 'note', text: '제3자 발급사실 조회 완료', tone: 'ok', right: '3건 모두 발급 확인' }] }
        ]
      },
      {
        label: '지원금 정산·회계감사에서 전자세금계산서의 국세청 발급을 확인한 모습',
        layers: [
          { kind: 'doc', at: 'top-[5%] left-[22%] w-[56%]', float: true, doc: { title: '전자세금계산서', fields: [['승인번호', '2026****2048'], ['공급자', '다온유통'], ['공급받는자', '(주)한결로지스'], ['작성일자', '2026.12.10']], total: ['합계금액', '1,100,000원'] } },
          { kind: 'seal', at: 'bottom-[8%] right-[18%] aspect-square w-[16%]' },
          { kind: 'chip', at: 'bottom-[10%] left-[24%]', label: '국세청 발급 확인', icon: 'i-tabler-circle-check-filled', tone: 'primary' }
        ]
      }
    ]
  },
  'e-document': {
    hero: {
      label: '전자문서 관리 화면, 거래명세서 미리보기, 위의 바로빌 API 코드 창이 함께 놓인 모습',
      layers: [
        { kind: 'app', at: 'top-[6%] left-[2%] h-[90%] w-[62%]', float: true, app: { brand: '전자문서', menu: ['전체 문서', '보낸 문서', '받은 문서', '거래처'], active: 0, title: '문서 관리', tabs: [['전체'], ['거래명세서'], ['견적서'], ['발주서'], ['청구서'], ['입금표']], fade: false, cols: ['승인 대기', '', '금액'], rows: [['거래명세서 · TS-2412-081', '열람', '3,300,000'], ['청구서 · IV-2412-044', '전송 완료', '1,650,000'], ['발주서 · PO-2412-017', '전송 완료', '880,000'], ['견적서 · QT-2412-102', '승인 완료', '2,200,000']], hl: 0 } },
        { kind: 'code', at: 'top-[2%] right-[3%] w-[44%]', float: true, tabs: false, title: '바로빌 전자문서 API', lines: [[['GET', 'k'], [' /api/v1/edocs/by-mgt-key/{…}', 'p']], [['200 ', 'n'], ['{ ', 't'], ['"receiverOpened"', 'm'], [': ', 't'], ['true', 'n'], [' }', 't']]] },
        { kind: 'panel', at: 'top-[28%] right-[3%] w-[40%]', float: true, secs: [{ t: 'head', title: '거래명세서', sub: 'TS-2412-081 · (주)한빛물산', badge: '열람 · 승인 대기' }, { t: 'kv', rows: [['공급자', '(주)바로상사'], ['공급받는자', '(주)한빛물산'], ['합계금액', '3,300,000원']] }, { t: 'table', cols: ['품목', '수량', '금액'], rows: [{ c: ['원두 블렌드 1kg', '40', '1,000,000'] }, { c: ['종이컵 12oz', '2,000', '600,000'] }] }, { t: 'button', label: '승인 요청 다시 보내기' }] }
      ]
    },
    cards: [
      {
        label: '견적서가 발행·전송·열람을 거쳐 승인되고 발주서 작성으로 이어지는 모습',
        layers: [
          { kind: 'panel', at: 'top-[5%] left-[4%] w-[92%]', secs: [{ t: 'head', title: '견적서 QT-2412-102', sub: 'Meridian Foods · 유효기간 2026.12.31', badge: '승인 완료', tone: 'ok', size: 'lg' }, { t: 'steps', labels: ['발행', '전송', '열람', '승인'], cur: 4, subs: ['12.08', '12.08', '12.09', '12.10'] }, { t: 'table', cols: ['품목', '수량', '단가', '금액'], rows: [{ c: ['원두 블렌드 1kg', '40', '25,000', '1,000,000'] }, { c: ['종이컵 12oz', '2,000', '300', '600,000'] }, { c: ['시럽 1L', '50', '12,000', '600,000'] }] }, { t: 'kv', rows: [['합계', '2,200,000원']] }, { t: 'button', label: '발주서 작성', ghost: 'PDF' }] }
        ]
      },
      {
        label: '출고 관리 표 위에 (주)한빛물산 거래명세서 발행 이력 타임라인이 떠 있는 모습',
        layers: [
          { kind: 'app', at: bg, app: { title: '출고 관리', tabs: [['출고 예정'], ['납품 완료'], ['반품']], tab: 1, cols: ['출고번호', '거래처'], rows: [['OUT-1210-03', '(주)한빛물산'], ['OUT-1209-11', '다온유통'], ['OUT-1208-07', '새솔테크'], ['OUT-1205-02', 'Meridian Foods'], ['OUT-1203-09', '(주)한빛물산'], ['OUT-1202-04', 'Bluepeak Labs']] } },
          { kind: 'panel', at: 'top-[14%] left-[40%] w-[56%]', float: true, secs: [{ t: 'head', title: '(주)한빛물산 발행 이력' }, { t: 'timeline', rows: [{ date: '12.10', title: 'TS-2412-081', sub: '납품 · 3,300,000원', tag: '열람', tone: 'accent', on: true }, { date: '12.03', title: 'TS-2412-064', sub: '납품 · 1,980,000원', tag: '승인 완료' }, { date: '11.26', title: 'TS-2411-152', sub: '납품 · 2,750,000원', tag: '승인 완료' }, { date: '11.19', title: 'TS-2411-131', sub: '납품 · 880,000원', tag: '승인 완료' }] }, { t: 'text', text: '' }] }
        ]
      },
      {
        label: '청구서 열람 현황에서 미열람 3일째인 거래처에 재전송하는 모습',
        layers: [
          { kind: 'app', at: bg, app: { crumb: '청구서 › 12월 발행', title: '청구서 열람 현황', tabs: [['전체', '5'], ['열람', '4'], ['미열람', '1']], cols: ['거래처', '청구서 번호', '청구 금액', '열람 상태'], rows: [['다온유통', 'IV-2412-051', '880,000원', '열람 · 12.11'], ['', '', '', ''], ['새솔테크', 'IV-2412-039', '990,000원', '열람 · 12.09'], ['(주)한빛물산', 'IV-2412-032', '3,300,000원', '열람 · 12.06'], ['Meridian Foods', 'IV-2412-027', '2,200,000원', '열람 · 12.04']] } },
          { kind: 'lift', at: 'top-[44%] left-[4%] w-[92%]', float: true, cells: ['Bluepeak Labs', 'IV-2412-044', '1,650,000원'], tag: ['미열람 · 3일째', 'warn'], button: '재전송' },
          { kind: 'toast', at: 'bottom-[6%] right-[5%] w-[42%]', float: true, mark: 'i-tabler-mail-forward', title: '청구서 재전송 완료', sub2: 'Bluepeak Labs · IV-2412-044' }
        ]
      }
    ]
  }
}
