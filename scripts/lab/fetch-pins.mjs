#!/usr/bin/env node
/**
 * Lab 레퍼런스 이미지 로컬 사본 받기 → public/lab-pins/ (gitignore — 저장소에 커밋하지 않음)
 * 정적 패키지(아티팩트) 빌드처럼 외부 이미지를 불러올 수 없는 환경에서 사용.
 * 사용: node scripts/lab/fetch-pins.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const refs = JSON.parse(readFileSync(resolve(root, 'app/data/lab/references.json'), 'utf8'))
const out = resolve(root, 'public/lab-pins')
mkdirSync(out, { recursive: true })
let ok = 0
for (const p of refs.pins) {
  const file = resolve(root, 'public' + p.local)
  if (existsSync(file)) { ok++; continue }
  const res = await fetch(p.src)
  if (!res.ok) { console.warn(`✗ ${p.id} ${res.status}`); continue }
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  ok++
}
console.log(`✓ 레퍼런스 이미지 ${ok}/${refs.pins.length} → public/lab-pins/`)
