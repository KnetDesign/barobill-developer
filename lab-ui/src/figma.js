/**
 * 피그마 연결 — 라이브러리 「Nuxt UI x Barobill」 파일 키 + 노드 id
 * 썸네일: 보는 사람의 Figma 커넥터(get_screenshot)를 barobill design 아티팩트 런타임으로 호출.
 * 파일 키는 이 브라우저에 저장(localStorage). 기본값 FIGMA_FILE 이 있으면 그것을 씀.
 */
export const FIGMA_FILE = ''
const KEY = 'bbl-nuxtui-figma'

export function fileKey() {
  try { return localStorage.getItem(KEY) || FIGMA_FILE } catch { return FIGMA_FILE }
}
export function saveFileKey(k) {
  try { if (k) localStorage.setItem(KEY, k); else localStorage.removeItem(KEY) } catch { /* 저장 불가 */ }
}
export function parseFileKey(url) {
  try {
    const u = new URL(String(url).trim())
    if (!/(^|\.)figma\.com$/.test(u.hostname)) return null
    const parts = u.pathname.split('/').filter(Boolean)
    const bi = parts.indexOf('branch')
    return (bi > -1 ? parts[bi + 1] : parts[1]) || null
  } catch { return null }
}
export const figmaUrl = (key, node) => `https://www.figma.com/design/${key}/?node-id=${node.replace(':', '-')}`

function findImage(o, depth = 0) {
  if (!o || depth > 6) return null
  if (typeof o === 'string') return o.startsWith('data:image/') ? o : null
  if (Array.isArray(o)) { for (const x of o) { const f = findImage(x, depth + 1); if (f) return f } return null }
  if (typeof o === 'object') {
    if (o.type === 'image' && typeof o.data === 'string') return `data:${o.mimeType || 'image/png'};base64,${o.data}`
    for (const v of Object.values(o)) { const f = findImage(v, depth + 1); if (f) return f }
  }
  return null
}

let mcpP = null
function mcp() {
  if (!mcpP) {
    let claude = null
    try { claude = window.claude || window.parent?.claude } catch { /* 다른 출처 */ }
    mcpP = claude?.use ? claude.use('mcp').catch(() => null) : Promise.resolve(null)
  }
  return mcpP
}

const cache = new Map()
export async function shotFor(key, node) {
  const id = `${key}|${node}`
  if (cache.has(id)) return cache.get(id)
  const m = await mcp()
  if (!m) return { err: 'claude.ai에서 열면 피그마 썸네일이 보입니다' }
  try {
    const res = await m.callTool('Figma', 'get_screenshot', { fileKey: key, nodeId: node, maxDimension: 800, enableBase64Response: true })
    const src = findImage(res?.payload) || findImage(res)
    const r = src ? { src } : { err: '썸네일을 받지 못했습니다' }
    cache.set(id, r)
    return r
  } catch (e) {
    const c = e?.code
    return { err: c === 'server_not_connected' ? 'claude.ai 설정 › 커넥터에서 Figma를 연결하세요'
      : c === 'needs_reauth' ? 'Figma 커넥터를 다시 연결하세요'
        : c === 'approval_required' || c === 'not_in_manifest' ? 'Figma 사용을 허용하면 썸네일이 보입니다'
          : c === 'tool_error' ? '이 노드를 찾지 못했습니다 (파일 링크 확인)' : '피그마에서 불러오지 못했습니다' }
  }
}
