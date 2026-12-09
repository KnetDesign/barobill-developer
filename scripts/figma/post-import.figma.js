// use_figma 스크립트 원본 — html_to_figma 임포트 직후 실행.
// 1) 누락 폰트 이름 교정: 임포트가 Pretendard 600/800을 "Semi Bold"/"Extra Bold"로 만들지만
//    Figma 설치 이름은 "SemiBold"/"ExtraBold" → 그대로 두면 디자이너에게 누락 폰트 경고가 뜸.
// 2) 프로토타입: GNB 고정(numberOfFixedChildren), 카드·버튼 Hover 변형(State=Default/Hover, Smart animate 0.25s),
//    WHY 카드 클릭 → 해당 섹션 SCROLL_TO(트랜지션은 SCROLL_ANIMATE만 허용, 반응은 인스턴스에 걸어야 함).
// 사용: FRAME_ID를 바꿔 use_figma로 실행. 상세 구현은 이 세션 기록(docs/FIGMA_LINKS.md) 참고.
const FRAME_ID = 'REPLACE_ME'
const map = { 'Semi Bold': 'SemiBold', 'Extra Bold': 'ExtraBold', 'Extra Light': 'ExtraLight' }
for (const s of ['Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
const F = await figma.getNodeByIdAsync(FRAME_ID)
let fixed = 0
for (const t of F.findAllWithCriteria({ types: ['TEXT'] })) {
  if (!t.characters.length) continue
  for (const seg of t.getStyledTextSegments(['fontName'])) if (seg.fontName.family === 'Pretendard' && map[seg.fontName.style]) { t.setRangeFontName(seg.start, seg.end, { family: 'Pretendard', style: map[seg.fontName.style] }); fixed++ }
}
return { fixed }
