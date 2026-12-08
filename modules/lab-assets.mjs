/**
 * Design Lab 에셋 모듈 (검토 전용 · 운영 코드와 분리)
 * - 화면설계 원본(docs/wireframe/source.html + ref/)과 Lab 폰트를 빌드 폴더로 복사해
 *   /lab/assets/* 로 서빙한다. docs/ 의 다른 문서(MD 등)는 노출하지 않는다.
 * - 원본을 직접 수정하지 않는다. 와이어프레임을 갱신하면 dev 서버 재시작 시 다시 복사된다.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { defineNuxtModule } from '@nuxt/kit'

export default defineNuxtModule({
  meta: { name: 'lab-assets' },
  setup(_options, nuxt) {
    const root = nuxt.options.rootDir
    // buildDir(.nuxt)는 빌드 시작 시 비워지므로 node_modules/.cache 아래에 둔다
    const out = join(root, 'node_modules/.cache/lab-assets')
    rmSync(out, { recursive: true, force: true })
    mkdirSync(join(out, 'fonts'), { recursive: true })

    const wf = join(root, 'docs/wireframe')
    if (existsSync(join(wf, 'source.html'))) {
      cpSync(join(wf, 'source.html'), join(out, 'wireframe/source.html'))
      if (existsSync(join(wf, 'ref'))) cpSync(join(wf, 'ref'), join(out, 'wireframe/ref'), { recursive: true })
    }

    const nm = join(root, 'node_modules')
    const fonts = [
      ['pretendard/dist/web/variable/woff2/PretendardVariable.woff2', 'PretendardVariable.woff2'],
      ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'Inter-latin-wght.woff2'],
      ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 'IBMPlexMono-400.woff2'],
      ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 'IBMPlexMono-500.woff2']
    ]
    for (const [src, name] of fonts) {
      if (existsSync(join(nm, src))) cpSync(join(nm, src), join(out, 'fonts', name))
    }

    nuxt.options.nitro.publicAssets ||= []
    nuxt.options.nitro.publicAssets.push({ dir: out, baseURL: '/lab/assets', maxAge: 60 })
  }
})
