/**
 * 명세(Param 트리)에서 요청 · 응답 예시를 만든다. 값은 형식에 맞춘 '예시'이며 실제 응답이 아니다.
 * 원문 예시가 들어오면 그 값으로 바꾼다.
 */
import type { Param } from './docsMarkdown'

const BY_NAME: Record<string, unknown> = {
  bizNum: '1234567890', CorpNum: '1234567890', taxRegNum: null, name: '(주)바로빌상사', CorpName: '(주)바로빌상사', ceo: '홍길동', CEOName: '홍길동',
  mgtKey: 'INV-20261210-0001', MgtNum: 'INV-20261210-0001', writeDate: '2026-12-10', WriteDate: '20261210', purchaseDate: '2026-12-10', PurchaseExpiry: '20261210',
  email: 'tax@example.com', Email: 'tax@example.com', hp: '01012345678', HP: '01012345678', ContactID: 'barobill_user', CERTKEY: '{SOAP 인증키}',
  amount: 100000, tax: 10000, totalAmount: 110000, AmountTotal: '100000', TaxTotal: '10000', TotalAmount: '110000', Amount: '100000', Tax: '10000',
  qty: 1, ChargeableUnit: '1', unitPrice: 100000, UnitPrice: '100000', Name: '소프트웨어 이용료', taxinvoiceId: '20261210TI000000000001', ntsId: '20261210410000220000001',
  code: 'OK', message: null, issueDt: '2026-12-10T10:00:00', submitDt: null, resultCode: null
}

function sample(p: Param): unknown {
  if (p.path === 'status') return 200
  if (p.name in BY_NAME) return BY_NAME[p.name]
  if (p.enums.length) return /^int/.test(p.type) ? Number(p.enums[0]!.value) : p.enums[0]!.value
  if (p.type.startsWith('boolean')) return false
  if (p.type.startsWith('number') || p.type.startsWith('integer') || p.type.startsWith('int')) return 0
  if (p.type.includes('yyyy-MM-dd\'T\'')) return '2026-12-10T10:00:00'
  if (p.type.includes('yyyy-MM-dd')) return '2026-12-10'
  if (p.type.includes('yyyyMMdd')) return '20261210'
  return p.desc.split(/[.:(]/)[0]?.trim().slice(0, 20) || 'string'
}

const isList = (p: Param) => p.type.includes('[]')
const pick = (ps: Param[], all: boolean) => ps.filter(p => all || p.required === '필수' || ['items', 'contacts', 'TaxInvoiceTradeLineItems', 'issue', 'notification', 'email'].includes(p.name))

export function toJson(params: Param[], all = false): Record<string, unknown> {
  const o: Record<string, unknown> = {}
  for (const p of pick(params, all)) {
    if (p.children.length) {
      let v = toJson(p.children, all)
      if (!Object.keys(v).length) v = toJson(p.children.slice(0, 2), true)
      o[p.name] = isList(p) ? [v] : v
    }
    else o[p.name] = sample(p)
  }
  return o
}

function xml(params: Param[], indent: string, all = false): string {
  return pick(params, all).map(p => p.children.length && !pick(p.children, false).length
    ? `${indent}<${p.name}>\n${xml(p.children.slice(0, 3), indent + (isList(p) ? '    ' : '  '), true)}\n${indent}</${p.name}>`
    : !p.children.length && /^[A-Z]/.test(p.type)
      ? `${indent}<${p.name}><!-- ${p.type} 구조 --></${p.name}>`
      : p.children.length
    ? isList(p)
      ? `${indent}<${p.name}>\n${indent}  <${p.type.replace('[]', '')}>\n${xml(p.children, indent + '    ')}\n${indent}  </${p.type.replace('[]', '')}>\n${indent}</${p.name}>`
      : `${indent}<${p.name}>\n${xml(p.children, indent + '  ')}\n${indent}</${p.name}>`
    : `${indent}<${p.name}>${String(sample(p) ?? '')}</${p.name}>`).join('\n')
}

export function soapEnvelope(fn: string, params: Param[]) {
  return `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <${fn} xmlns="http://ws.baroservice.com/">
${xml(params, '      ')}
    </${fn}>
  </soap:Body>
</soap:Envelope>`
}
