// 프로토타입 페이지 이동 연결 (use_figma). '시안 · 전체' 페이지의 PC 화면(폭 1440)에서 메뉴·버튼·링크 글자가 아래 표와 '정확히 같으면'
// 그 글자만 감싼 가장 바깥 링크/버튼 프레임에 클릭 → 해당 화면으로 이동을 건다. 이미 다른 반응이 있는 노드는 건너뜀. 화면 ID가 바뀌면 DEST만 고친다.
const PAGE = '시안 · 전체'
const DEST = {
  '26:2': ['홈', '바로빌 개발자센터 홈'],
  '28:2': ['전자세금계산서 발행', '전자세금계산서'], '37:2': ['현금영수증 발행', '현금영수증'], '37:1058': ['홈택스 매입매출조회'], '37:2124': ['카드 통합 조회'], '37:3179': ['계좌 통합 조회'],
  '37:4279': ['사업자등록상태조회'], '37:5292': ['문자 전송'], '37:6370': ['카카오 메시지 전송'], '37:7447': ['팩스 전송'], '37:8514': ['예금주 성명·실명 조회', '예금주 성명 조회'],
  '37:9506': ['제3자세금계산서발급사실조회'], '37:10444': ['전자문서'], '37:11528': ['전자세금계산서 구축형'],
  '38:2': ['회계·경비 데이터 수집'], '38:764': ['SaaS·플랫폼에 탑재'], '38:1420': ['재판매로 수익화', '재판매로 수익 내기'],
  '39:2': ['API 개발 문서', 'API 개발가이드 보기', '개발 문서 보기', '연동에 필요한 문서를 한곳에서'], '39:391': ['AI 에이전트 연결'],
  '40:2': ['요금 안내', '요금 보기'], '40:674': ['FAQ', '자주 묻는 질문', '고객지원·리소스'], '40:1181': ['고객사례'],
  '40:1589': ['이용문의', '문의하기', '연동 문의하기', '견적 문의', '견적 문의 (등록 없이)', 'API 도입 상담받기', '연동 상담'],
  '40:2049': ['제안서 다운로드', '소개자료 요청하기', '소개자료 요청'], '40:2434': ['공지사항'],
  '41:2': ['테스트 시작하기', '무료 연동 테스트 시작하기', '회원가입', '가입하기', '파트너 등록하기']
}
const byLabel = {}; for (const [id, labels] of Object.entries(DEST)) for (const l of labels) byLabel[l] = id
const page = figma.root.children.find(p => p.name === PAGE); await figma.setCurrentPageAsync(page)
const screens = page.findAll(n => n.type === 'FRAME' && n.parent.type === 'SECTION' && Math.round(n.width) === 1440)
const st = { screens: screens.length, linked: 0, skippedExisting: 0, self: 0 }, labels = {}
for (const root of screens) {
  for (const t of root.findAll(n => n.type === 'TEXT' && n.visible)) {
    const key = t.characters.replace(/\s+/g, ' ').trim(); const dest = byLabel[key]; if (!dest) continue
    if (dest === root.id) { st.self++; continue }
    let hot = t
    for (let a = t.parent; a && a !== root && a.type !== 'SECTION'; a = a.parent) { if (a.height > 120 || a.findAll(n => n.type === 'TEXT').length !== 1) break; hot = a }
    if (hot.reactions && hot.reactions.length) { st.skippedExisting++; continue }
    await hot.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: dest, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }, preserveScrollPosition: false }] }])
    st.linked++; labels[key] = (labels[key] || 0) + 1
  }
}
page.flowStartingPoints = [{ nodeId: '26:2', name: '바로빌 개발자센터 · PC' }]
return { ...st, labels }
