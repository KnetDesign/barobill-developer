/**
 * barobill design · Nuxt UI 라이브러리 화면 (Vue + @nuxt/ui Vite 빌드)
 * 사이트와 같은 토큰(design-tokens → tokens.generated.css)과 app.config(ui) 설정으로
 * 실제 Nuxt UI 컴포넌트를 렌더한다. 결과물은 .lab-artifact/ui/ → barobill design의 'Nuxt UI' 화면에 iframe으로 들어간다.
 * 실행: npx vite build --config lab-ui/vite.config.mjs
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'
import { getIcons } from '@iconify/utils'

const root = fileURLToPath(new URL('.', import.meta.url))

// 아이콘은 설치된 lucide 세트에서 쓰는 것만 골라 번들 (외부 아이콘 API 호출 없음)
const ICONS = ['arrow-down', 'arrow-left', 'arrow-right', 'arrow-up', 'arrow-up-right', 'check', 'chevron-down', 'chevron-left', 'chevron-right', 'chevron-up',
  'chevrons-left', 'chevrons-right', 'circle-alert', 'circle-check', 'circle-x', 'copy', 'copy-check', 'ellipsis', 'eye', 'eye-off', 'file', 'file-text', 'info',
  'loader-circle', 'menu', 'minus', 'plus', 'search', 'x', 'triangle-alert', 'receipt', 'settings', 'user', 'log-out', 'mail', 'external-link', 'house', 'rocket',
  'square-code', 'zap', 'shield-check', 'wallet', 'calendar', 'building-2', 'message-square', 'phone', 'credit-card', 'landmark', 'sun', 'moon']
const lucide = JSON.parse(readFileSync(fileURLToPath(new URL('../node_modules/@iconify-json/lucide/icons.json', import.meta.url)), 'utf8'))
const subset = getIcons(lucide, ICONS)

export default defineConfig({
  root,
  base: './',
  define: { __ICONS__: JSON.stringify(subset) },
  plugins: [
    vue(),
    ui({
      router: false,
      colorMode: false,
      theme: { colors: ['primary', 'secondary', 'neutral', 'success', 'info', 'warning', 'error'] },
      // app/app.config.ts 와 같은 값 (사이트와 같은 모습)
      ui: {
        colors: { primary: 'brand', neutral: 'ink' },
        button: { slots: { base: 'font-semibold justify-center' } }
      }
    })
  ],
  build: {
    outDir: fileURLToPath(new URL('../.lab-artifact/ui', import.meta.url)),
    emptyOutDir: true,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 4000
  }
})
