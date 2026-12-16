/**
 * API 개발 문서 데이터 — 원문: dev2.dev.barobill.co.kr (2026-12-10 수집)
 * - 가이드 목차·요약: /llms.txt · 본문: 가이드 .md (현재 일부만 이관, 나머지는 요약 + 원문 링크)
 * - REST/SOAP 목차: 각 서비스 페이지의 메뉴 · 대표 명세: 함수 .md
 * 원문이 바뀌면 같은 형식으로 덮어쓰면 된다(텍스트·마크다운 그대로 import).
 */
import restIndex from './rest-index.txt?raw'
import soapIndex from './soap-index.txt?raw'

export const DEV2 = 'https://dev2.dev.barobill.co.kr'

export interface GuideMeta { title: string, desc: string }
export const guides: Record<string, GuideMeta> = {
  'introduction': { title: '바로빌 API 소개', desc: '바로빌 API로 할 수 있는 일과 처음 연동 · 기능 찾기 · 문제 해결의 시작점을 안내합니다.' },
  'adoption': { title: '도입 안내', desc: '바로빌 API 도입 방식(연동형 · 구축형)과 연동형의 요금과 제휴, 도입 절차, 서비스별 도입 안내, 보안, 운영 시간을 안내합니다.' },
  'billing': { title: '요금 정책', desc: '과금 방법(파트너 과금 · 회원사 과금)과 정산, 서비스별 과금 단위와 시점, 충전 방법, 잔액이 모자랄 때 일어나는 일, 단가와 견적을 안내합니다.' },
  'quickstart': { title: '빠른 시작', desc: '테스트베드에서 파트너 가입, 인증키 확인, 테스트서버 주소와 테스트베드에서 다르게 동작하는 것, 첫 호출과 화면 띄우기까지 따라 하고 쓰려는 서비스별로 다음에 할 일을 안내합니다.' },
  'accounts': { title: '계정 준비하기', desc: '파트너 가입부터 인증키, 인증키 보관, 회원사 등록과 연결, 바로빌 아이디, 회원사 해지까지 연동에 필요한 계정을 준비하는 순서를 안내합니다.' },
  'firewall': { title: '방화벽 설정', desc: 'Outbound 방화벽에서 허용할 바로빌 API 서버 · FTP 서버의 IP · 도메인과 포트, 허용 뒤 확인 방법을 안내합니다.' },
  'go-live': { title: '운영 전환하기', desc: '테스트베드에서 마친 연동을 운영으로 옮길 때 전환 전 확인, 운영에서 다시 할 일, 인증키와 주소 바꾸기, 전환 뒤 확인을 안내합니다.' },
  'rest-basics': { title: 'REST API 기본', desc: 'REST API의 주소, 인증 헤더, 요청과 응답, 날짜와 금액, 목록과 페이지, 오류 응답, SOAP에서 옮기기를 안내합니다.' },
  'soap-basics': { title: 'SOAP API 기본', desc: 'SOAP API의 WSDL과 클라이언트 만들기, 인증 파라미터, 리턴값과 오류 판정, 구버전 함수, 언어별 설정을 안내합니다.' },
  'mgt-key': { title: '관리번호(MgtKey) 사용 방법', desc: '문서와 메시징 전송 건을 다루는 관리번호(MgtKey)의 규칙과 쓰는 방법, 관리번호가 없는 문서, 관리번호를 다시 쓰는 경우를 안내합니다.' },
  'result-and-retry': { title: '결과 확인과 재시도', desc: '처리 결과를 받는 방법, 상태 조회 주기, 응답을 못 받았을 때 확인과 중복 없는 재시도를 안내합니다.' },
  'api-performance': { title: 'API 처리량과 동시 호출', desc: '서비스별 주요 API의 대략적인 처리량(TPS)과 평균 응답 시간, 동시 호출과 과금 API의 잠금 경합, 많이 보낼 때 주의할 점을 안내합니다.' },
  'file-attachment': { title: '파일 첨부(FTP)', desc: '세금계산서 · 전자문서 첨부와 팩스 · 이미지 문자에 쓰는 파일을 FTP · SFTP로 올리고 첨부하는 방법과 파일 조건을 안내합니다.' },
  'certificate': { title: '공동인증서', desc: '공동인증서가 필요한 서비스, 회원사 공동인증서 등록 방법, 갱신과 만료 처리를 안내합니다.' },
  'taxinvoice-rules': { title: '세금계산서 규칙', desc: '세금계산서 발행 방식과 방식별로 할 일, 문서 상태의 흐름, 매출 · 매입 목록 조회, 취소와 삭제, 발행예정을 안내합니다.' },
  'taxinvoice-issue': { title: '세금계산서 발행하기', desc: '정발행 · 역발행 · 위수탁발행 요청과 여러 건 발행, 받는 쪽에 알림을 보내는 방법을 안내합니다.' },
  'taxinvoice-amendment': { title: '수정세금계산서 발행하기', desc: '수정 사유별로 발행 장수와 발행 방법이 다른 수정세금계산서를 바르게 발행하는 방법을 안내합니다.' },
  'taxinvoice-nts': { title: '국세청 전송', desc: '발행한 세금계산서의 국세청 전송 시점, 국세청 전송방법 설정, 전송 결과 확인과 전송 실패 처리를 안내합니다.' },
  'cashbill': { title: '현금영수증 발행하기', desc: '현금영수증의 거래용도와 거래방법, 발행과 취소, 국세청 전송 시점과 결과 확인, 전송 실패 처리를 안내합니다.' },
  'edoc-issue': { title: '전자문서 발행하기', desc: '전자문서(거래명세서 · 청구서 · 견적서 등)의 양식 고르기, 발행과 받는 쪽의 승인 · 반려, 문서 상태를 안내합니다.' },
  'scraping-basics': { title: '스크래핑 서비스 공통', desc: '홈택스 · 카드 · 계좌 수집의 신청과 연장, 해지, 수집 주기, 처음 수집 범위, 자동 해지를 안내합니다.' },
  'hometax-collect': { title: '홈택스 매입매출 수집하기', desc: '회원사의 홈택스 매입 · 매출 세금계산서와 현금영수증을 수집하기 위한 준비와 신청, 조회 방법을 안내합니다.' },
  'card-collect': { title: '카드 사용내역 수집하기', desc: '회원사 카드를 등록해 승인 · 매입 내역을 수집하고, 카드사별 차이와 조회 권한을 안내합니다.' },
  'bankaccount-collect': { title: '계좌 입출금내역 수집하기', desc: '회원사 계좌를 등록해 입출금 내역을 수집하고, 은행별 필수 항목과 즉시 조회, 중복 거래 처리를 안내합니다.' },
  'corpstate-check': { title: '사업자등록 상태 조회하기', desc: '거래처의 휴업 · 폐업과 과세유형 상태를 조회하는 방법과 결과 값의 뜻을 안내합니다.' },
  'sms-send': { title: '문자 보내기', desc: '문자(SMS · LMS · MMS)의 종류와 단건 · 다건 · 동보 발송, 예약과 취소, 결과 확인, 문자 권한을 안내합니다.' },
  'sender-number': { title: '문자 발신번호 등록', desc: '문자 발송 전에 필요한 발신번호 사전 등록과 등록 방법, 테스트베드와 운영의 차이를 안내합니다.' },
  'kakaotalk-send': { title: '카카오톡 보내기', desc: '카카오톡 채널과 템플릿 준비, 변수와 버튼, 알림톡 · 브랜드톡 발송, 대체 문자, 결과 확인을 안내합니다.' },
  'fax-send': { title: '팩스 보내기', desc: '팩스로 보낼 파일 조건, 단건 · 다건 · 동보 발송과 재전송, 결과와 실패 사유, 과금 · 환불을 안내합니다.' },
  'error-codes': { title: '오류 코드로 찾기', desc: 'REST와 SOAP 오류 코드를 읽는 법과 자주 나는 오류 코드별 원인, 확인할 것, 고치는 법을 안내합니다.' },
  'symptoms': { title: '증상으로 찾기', desc: '오류 코드 없이 결과가 예상과 다를 때 증상별 원인 후보와 확인할 곳, 바로빌 장애인지 확인하는 방법을 안내합니다.' },
  'connection-issues': { title: '연결 문제', desc: '바로빌에 연결되지 않을 때 방화벽과 IP, 프록시 · 내부망, TLS, SSL 루트 인증서 순서로 원인을 찾아 고치는 방법을 안내합니다.' },
  'https-certificate': { title: 'HTTPS 인증서 오류 해결', desc: 'HTTPS 호출에서 인증서 오류가 날 때 Amazon Root CA를 Java · Windows · Linux 신뢰 저장소에 등록해 고치는 방법을 안내합니다.' }
}

/** 화면설계서 전용 페이지(별도 .vue) — 가이드 목차에 함께 노출 */
export const wireframeGuides: Record<string, GuideMeta> = {
  'structure': { title: '연동 기본구조', desc: '파트너, 회원사, 인증키가 무엇이고 어떻게 이어지는지 한 장으로 설명합니다.' },
  'ai-tools': { title: 'MCP 서버 연결', desc: 'AI 코딩 도구에 바로빌 문서를 연결하는 MCP 서버의 주소와 도구별 연결 방법, AI용 문서를 안내합니다.' }
}

type G = string | { label: string, children: string[] }
/** dev2 가이드 메뉴 구성 그대로 · '연동 기본구조'만 화면설계서 추가 */
export const guideNav: { label?: string, items: G[] }[] = [
  { items: ['introduction', 'adoption', 'billing', 'ai-tools'] },
  { label: '시작하기', items: ['quickstart', 'structure', 'accounts', 'firewall', 'go-live'] },
  { label: 'REST API', items: ['rest-basics'] },
  { label: 'SOAP API', items: ['soap-basics'] },
  { label: '참고', items: ['mgt-key', 'result-and-retry', 'api-performance', 'file-attachment', 'certificate'] },
  { label: '서비스별 가이드', items: [
    { label: '세금계산서', children: ['taxinvoice-rules', 'taxinvoice-issue', 'taxinvoice-amendment', 'taxinvoice-nts'] },
    { label: '현금영수증', children: ['cashbill'] },
    { label: '전자문서', children: ['edoc-issue'] },
    { label: '스크래핑 서비스', children: ['scraping-basics', 'hometax-collect', 'card-collect', 'bankaccount-collect', 'corpstate-check'] },
    { label: '메시징', children: ['sms-send', 'sender-number', 'kakaotalk-send', 'fax-send'] }
  ] },
  { label: '문제 해결', items: ['error-codes', 'symptoms', 'connection-issues', 'https-certificate'] }
]

export const guideTitle = (slug: string) => guides[slug]?.title ?? wireframeGuides[slug]?.title ?? slug
export const guideOrder: string[] = guideNav.flatMap(g => g.items.flatMap(i => typeof i === 'string' ? [i] : i.children))
/** 가이드 목차 순서 기준 이전(-1)/다음(+1) 링크 */
export const guideLink = (slug: string, step: -1 | 1) => {
  const s = guideOrder[guideOrder.indexOf(slug) + step]
  return s ? { label: guideTitle(s), to: `/docs/guides/${s}` } : undefined
}

const guideFiles = import.meta.glob('./guides/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
export const guideBody = (slug: string) => guideFiles[`./guides/${slug}.md`]

/* ---------- 레퍼런스 ---------- */
export type ApiKind = 'rest' | 'soap'
export interface ApiCategory { slug: string, title: string, group: '공통' | '문서' | '스크래핑' | '메시징', desc: string, icon: string }
export interface ApiOp { slug: string, title: string, method?: string }

export const restCategories: ApiCategory[] = [
  { slug: 'member', title: '회원', group: '공통', icon: 'i-lucide-users', desc: '회원사 정보를 등록·조회·수정하고 대표 관리자를 변경합니다. 회원사 아래 사용자 계정도 추가·수정·조회합니다.' },
  { slug: 'billing', title: '과금', group: '공통', icon: 'i-lucide-wallet', desc: '회원사와 파트너의 잔여 캐시, 과금 항목별 단가를 조회하고 캐시 충전 화면 주소를 받습니다.' },
  { slug: 'certificate', title: '인증서', group: '공통', icon: 'i-lucide-key-round', desc: '등록한 공동인증서의 상태를 조회하고, 등록·갱신 화면 주소를 받습니다.' },
  { slug: 'taxinvoice', title: '세금계산서', group: '문서', icon: 'i-lucide-receipt-text', desc: '세금계산서를 등록·발급·수정·삭제하고 국세청에 전송합니다. 역발행요청·발급예정·위수탁을 모두 지원하며, 제3자 발급사실도 조회합니다.' },
  { slug: 'cashbill', title: '현금영수증', group: '문서', icon: 'i-lucide-receipt', desc: '현금영수증을 등록·발급·수정·삭제하고, 발급분을 전액이나 일부 취소합니다. 처리 결과는 메일·문자·팩스·알림톡으로 안내합니다.' },
  { slug: 'edoc', title: '전자문서', group: '문서', icon: 'i-lucide-file-text', desc: '전자문서를 등록·발급하고 수정·삭제합니다. 받는 쪽은 승인하거나 반려할 수 있으며, 첨부파일 관리와 양식 조회도 지원합니다.' },
  { slug: 'hometax-taxinvoice', title: '홈택스', group: '스크래핑', icon: 'i-lucide-landmark', desc: '홈택스 세금계산서·현금영수증 수집을 신청하고 정지·재개·즉시수집을 요청하며, 수집한 매출·매입 문서를 조회합니다.' },
  { slug: 'card', title: '카드', group: '스크래핑', icon: 'i-lucide-credit-card', desc: '회원사의 카드를 등록·수정하고 승인·매입 내역을 수집합니다. 수집 정지·재개, 즉시 수집 요청, 조회 권한 관리도 지원합니다.' },
  { slug: 'bank-account', title: '계좌', group: '스크래핑', icon: 'i-lucide-banknote', desc: '회원사의 계좌를 등록·수정하고 입출금내역을 수집합니다. 수집 정지·재개, 즉시 수집 요청, 조회 권한 관리도 지원합니다.' },
  { slug: 'closed-info', title: '사업자등록상태', group: '스크래핑', icon: 'i-lucide-building-2', desc: '사업자번호로 휴업·폐업 여부를 포함한 사업자등록상태를 단건이나 다건으로 조회합니다.' },
  { slug: 'message', title: '문자', group: '메시징', icon: 'i-lucide-message-square', desc: '문자를 단건·다건·동보로 전송합니다. 텍스트와 이미지(MMS)를 모두 지원하고, 예약 취소·전송 결과 조회·발신번호 관리도 가능합니다.' },
  { slug: 'kakaotalk', title: '카카오톡', group: '메시징', icon: 'i-lucide-message-circle', desc: '카카오톡 알림톡과 브랜드톡(친구톡)을 단건·다건·동보로 전송합니다. 채널·템플릿 조회, 예약 취소, 전송 결과 조회도 지원합니다.' },
  { slug: 'fax', title: '팩스', group: '메시징', icon: 'i-lucide-printer', desc: '팩스를 단건·다건·동보로 전송하고 재전송·예약 취소를 지원합니다. 전송 결과 조회와 발신번호 관리도 가능합니다.' },
  { slug: 'mail', title: '메일', group: '메시징', icon: 'i-lucide-mail', desc: '바로빌을 통해 발송한 메일을 목록으로 조회하거나 단건으로 확인합니다. 메일은 문서를 발급하거나 알림을 보낼 때 나가며, 그 응답의 mailId 로 찾습니다.' }
]

export const soapCategories: ApiCategory[] = [
  { slug: 'standard', title: '바로빌 공통', group: '공통', icon: 'i-lucide-users', desc: '회원사 가입·조회·수정과 계정 관리, 잔여 캐시·단가 조회를 비롯한 바로빌 공통 기능을 제공합니다. 공동인증서 상태 조회도 포함합니다.' },
  { slug: 'ti', title: '세금계산서', group: '문서', icon: 'i-lucide-receipt-text', desc: '세금계산서를 등록·발급·수정·삭제하고 국세청에 전송합니다. 역발행요청·발급예정·위수탁을 모두 지원하며, 제3자 발급사실도 조회합니다.' },
  { slug: 'cashbill', title: '현금영수증', group: '문서', icon: 'i-lucide-receipt', desc: '현금영수증을 등록·발급·수정·삭제하고, 발급분을 전액이나 일부 취소합니다. 처리 결과는 메일·문자·팩스로 안내합니다.' },
  { slug: 'edoc', title: '전자문서', group: '문서', icon: 'i-lucide-file-text', desc: '전자문서를 등록·발급하고 수정·삭제·취소합니다. 파일 첨부와 메일·문자·팩스 알림 전송도 지원합니다.' },
  { slug: 'card', title: '카드조회', group: '스크래핑', icon: 'i-lucide-credit-card', desc: '회원사의 카드를 등록·수정·해지하고 승인·매입 내역을 조회합니다. 즉시 수집 요청과 조회 권한 관리도 지원합니다.' },
  { slug: 'bankaccount', title: '계좌조회', group: '스크래핑', icon: 'i-lucide-banknote', desc: '회원사의 계좌를 등록·수정·해지하고 입출금내역을 조회합니다. 즉시 수집 요청과 조회 권한 관리도 지원합니다.' },
  { slug: 'corpstate', title: '사업자등록 상태조회', group: '스크래핑', icon: 'i-lucide-building-2', desc: '사업자번호로 휴업·폐업 여부를 포함한 사업자등록상태를 단건이나 대량으로 조회합니다.' },
  { slug: 'sms', title: '문자', group: '메시징', icon: 'i-lucide-message-square', desc: '문자를 단건·대량으로 전송합니다. SMS·LMS·MMS 를 모두 지원하고, 예약 취소와 전송 결과 조회도 가능합니다.' },
  { slug: 'fax', title: '팩스', group: '메시징', icon: 'i-lucide-printer', desc: '팩스를 전송하고 재전송·예약 취소를 지원합니다. 전송 결과 조회와 파일 다운로드 주소 제공도 가능합니다.' },
  { slug: 'kakaotalk', title: '카카오톡', group: '메시징', icon: 'i-lucide-message-circle', desc: '카카오톡 알림톡과 브랜드톡(친구톡)을 단건·대량으로 전송합니다. 채널·템플릿을 조회하고 예약 취소도 지원합니다.' }
]

function parseIndex(src: string): Record<string, ApiOp[]> {
  const out: Record<string, ApiOp[]> = {}
  let cur = ''
  for (const line of src.split('\n')) {
    if (line.startsWith('## ')) { cur = line.slice(3).trim(); out[cur] = []; continue }
    if (!line.trim() || !cur) continue
    const [slug, title, method] = line.split('|')
    out[cur]!.push({ slug: slug!, title: title!, method })
  }
  return out
}
export const restOps = parseIndex(restIndex)
export const soapOps = parseIndex(soapIndex)

export const categories = (k: ApiKind) => k === 'rest' ? restCategories : soapCategories
export const ops = (k: ApiKind) => k === 'rest' ? restOps : soapOps
export const opCount = (k: ApiKind) => Object.values(ops(k)).reduce((n, l) => n + l.length, 0)

const endpointFiles = import.meta.glob('./endpoints/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
export const endpointBody = (k: ApiKind, cat: string, op: string) => endpointFiles[`./endpoints/${k}/${cat}/${op}.md`]
/** 상세 명세를 이관한 함수(대표 시안) */
export const sampleOps = Object.keys(endpointFiles).map(p => p.replace('./endpoints/', '').replace('.md', ''))
