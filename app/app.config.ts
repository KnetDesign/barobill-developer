import { uiTheme } from './ui.generated'

/**
 * Nuxt UI 테마 — 값은 모두 design-tokens/tokens.json에서 생성(app/ui.generated.ts).
 * 디자인 변경은 tokens.json만 수정하고 `npm run tokens`. 이 파일은 연결만 담당합니다.
 */
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'brand',
      neutral: 'neutral'
    },
    ...uiTheme
  }
})
