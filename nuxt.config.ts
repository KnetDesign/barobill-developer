// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css', '@fontsource-variable/inter/wght.css', '@fontsource/ibm-plex-mono/latin-400.css', '@fontsource/ibm-plex-mono/latin-500.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  ui: {
    // 외부 폰트 CDN 대신 로컬 Pretendard 패키지를 사용
    fonts: false,
    theme: { colors: ['primary', 'secondary', 'neutral', 'success', 'info', 'warning', 'error'] }
  },
  icon: {
    mode: 'svg',
    // 아이콘은 설치된 @iconify-json 패키지에서 번들 (외부 API 호출 없음)
    serverBundle: 'local',
    clientBundle: {
      scan: true,
      // .ts 데이터 배열·JSON(app/data/content/main.json)에서 문자열로만 쓰는 아이콘(스캔 누락분) — 정적 패키지(SPA)에서 외부 API 호출 방지
      icons: [
        'lucide:check',
        'lucide:dna',
        'lucide:images',
        'lucide:layers',
        'lucide:layout-template',
        'lucide:notebook-pen',
        'lucide:pause',
        'lucide:scan-eye',
        'lucide:x',
        'tabler:activity-heartbeat',
        'tabler:apps',
        'tabler:arrows-split-2',
        'tabler:building-bank',
        'tabler:chart-arrows-vertical',
        'tabler:cloud-lock',
        'tabler:coins',
        'tabler:credit-card',
        'tabler:database-export',
        'tabler:database-import',
        'tabler:file-certificate',
        'tabler:file-export',
        'tabler:file-invoice',
        'tabler:file-search',
        'tabler:flask',
        'tabler:id-badge-2',
        'tabler:key',
        'tabler:message-2',
        'tabler:message-chatbot',
        'tabler:printer',
        'tabler:receipt',
        'tabler:report-search',
        'tabler:server-2',
        'tabler:switch-horizontal',
        'tabler:tool',
        'tabler:user-check'
      ]
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      title: '바로빌 개발자센터',
      meta: [{ name: 'description', content: '바로빌 API로 전자세금계산서 발행부터 홈택스·계좌·카드 조회, 메시지·팩스 발송까지 연동하세요.' }]
    }
  },
  runtimeConfig: {
    public: { labLocalPins: false, labArtifact: false }
  },
  // Design Lab 정적 패키지 — `npm run lab:artifact` (해시 라우팅 · 상대 경로 · 로컬 이미지)
  $env: {
    artifact: {
      ssr: false,
      router: { options: { hashMode: true } },
      runtimeConfig: { public: { labLocalPins: true, labArtifact: true } }
    }
  },
  colorMode: { preference: 'system', fallback: 'light', storageKey: 'bb-color-mode' },
  typescript: { strict: true }
})
