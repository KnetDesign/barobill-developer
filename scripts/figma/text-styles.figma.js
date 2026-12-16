// 시안 텍스트를 라이브러리 텍스트 스타일에 연결 (use_figma, 페이지마다 1회). PAGE_ID만 바꿔 실행.
// 값이 '정확히 같은' 텍스트만: Pretendard · 굵기 · 크기 · 줄높이(px) · 자간 0 → Nuxt UI text-{size}/{weight}. 다른 값은 손대지 않음(재디자인 금지)
// 이미 스타일이 붙은 텍스트(사용자가 고른 것)와 한 텍스트 안에 서식이 섞인 것은 건너뜀
// Barobill/* 스타일(자간 있는 Display·H1 등)은 라이브러리 게시 후 같은 방식으로 추가
const PAGE_ID = __PAGE__
const KEYS = {
  'Regular 12/16': '308422623802b489756cdc27d11d156af8e4269f', 'Regular 14/20': '7c822e4bf092fa00c84a5df4c16f6418bd89acf4', 'Regular 16/24': '28a4c23fa3e2def7233d8c187660791120a86e93', 'Regular 18/28': '5fa89eb0279e0b4ae370e41098a3726d570bafef', 'Regular 20/28': 'e6ebf9dda3d074400850ca467cb8edd4b73bfa33', 'Regular 24/32': '6d4a3e7135efc5894c33f2c82085ea5e2dd1d08c', 'Regular 30/36': '6ebc6b603e5085d6638adbef217c176dc8010362', 'Regular 36/40': '2ff4e41e3347acc13f51007091bd66732a727cb7',
  'Medium 12/16': 'fc878c3c3ca5f521bf53826920211efe412fd35d', 'Medium 14/20': '5436b20ac098fba20782b875aa6bb4773a0b5746', 'Medium 16/24': '8adb81ea4428f3e483d42f971e5ed03b084864fb', 'Medium 18/28': 'c29d685a785560eb8fe0e8eebe443b4a84f60b4c', 'Medium 20/28': 'b14c3d0e353dd009672dc3ca31f0008baa9291cd', 'Medium 24/32': '61fc2b7ec48e763243e5d9299d8957b10c3c39da', 'Medium 30/36': '227c7549b7f55fee9ea3519f44ecab0b95fa175c', 'Medium 36/40': 'c319c105655376a71c269432eee88145c3e204cb',
  'SemiBold 12/16': 'f85777263487e7b7936db0687d850750003fae6c', 'SemiBold 14/20': '4ff23be6076bbce60e3212f4640e644e52a315ce', 'SemiBold 16/24': 'b6fc505e67e93537f727ca555f73dc0afb5d08e0', 'SemiBold 18/28': '513c407ac9557cea1074f81a7f3fc8c86c03c227', 'SemiBold 20/28': '69f702fbb4036fdb526e4f4aebfa4cfbc4a6628c', 'SemiBold 24/32': '450b5748a83780a0ef59cedc1444941cf82016bb', 'SemiBold 30/36': 'bdbc7c0c5da5e1d2d7fedfdf375583ab058d6b2b', 'SemiBold 36/40': '7b54c2fbd5f71d0d12b1ce9713d2f08c09be3611',
  'Bold 12/16': '0aba664352d9e26bd5738e231e1f9069c9eb1d87', 'Bold 14/20': '636420b04728907e00809049fc3ce7b26f3ce49c', 'Bold 16/24': '489f996ff4dd8bd1b70bb73f6d2ba828f7bc164e', 'Bold 18/28': '66adf62637f857d8ef31a2cf7fa5805e750866b4', 'Bold 20/28': '8dd41861734d2de5ac3a4f92dc23be9244dc7120', 'Bold 24/32': '99b3a2470ae698cca80b4e6385da3223983ed5e1', 'Bold 30/36': '601fd6af919a04a4b61076014cc0af2784354476', 'Bold 36/40': '30e481e6d2ae42dbafbaad5cd85c7fc3b88187be'
}
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE_ID))
const styles = {}, M = figma.mixed
const st = { linked: 0, skippedStyled: 0, skippedMixed: 0, noMatch: 0 }, miss = {}
for (const s of ['Regular', 'Medium', 'SemiBold', 'Bold']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
for (const root of figma.currentPage.children.filter(n => n.type === 'FRAME' && !/^TMP/.test(n.name))) {
  for (const t of root.findAll(n => n.type === 'TEXT')) {
    if (t.textStyleId === M || t.textStyleId) { st.skippedStyled++; continue }
    if (t.fontName === M || t.fontSize === M || t.lineHeight === M || t.letterSpacing === M) { st.skippedMixed++; continue }
    if (t.fontName.family !== 'Pretendard' || t.lineHeight.unit !== 'PIXELS' || t.letterSpacing.value !== 0) { st.noMatch++; continue }
    const k = `${t.fontName.style} ${t.fontSize}/${t.lineHeight.value}`
    if (!KEYS[k]) { st.noMatch++; miss[k] = (miss[k] || 0) + 1; continue }
    if (!styles[k]) styles[k] = await figma.importStyleByKeyAsync(KEYS[k])
    await t.setTextStyleIdAsync(styles[k].id); st.linked++
  }
}
return { page: PAGE_ID, ...st, topMiss: Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 8) }
