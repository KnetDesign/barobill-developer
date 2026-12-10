/* ⚠ 자동 생성 파일 — 직접 수정하지 마세요. 원본: design-tokens/tokens.json (componentDefaults · typography · layout) · 생성: npm run tokens
 * Nuxt UI 컴포넌트의 기본 Variant/Size/Color와, 토큰 CSS 변수를 참조하는 슬롯 클래스. app.config.ts에서 병합합니다. */
export const uiTheme = {
  "button": {
    "defaultVariants": {
      "size": "lg",
      "color": "primary",
      "variant": "solid"
    }
  },
  "badge": {
    "defaultVariants": {
      "size": "md",
      "color": "primary",
      "variant": "soft"
    }
  },
  "input": {
    "defaultVariants": {
      "size": "lg",
      "color": "primary",
      "variant": "outline"
    }
  },
  "tabs": {
    "defaultVariants": {
      "size": "md",
      "color": "primary",
      "variant": "link"
    }
  },
  "card": {
    "defaultVariants": {
      "variant": "outline"
    }
  },
  "pageCard": {
    "slots": {
      "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    }
  },
  "container": {
    "base": "bb-container"
  },
  "pageSection": {
    "slots": {
      "container": "py-(--bb-section-y) gap-8 sm:gap-12",
      "title": "text-(length:--bb-type-h2-size) leading-(--bb-type-h2-lh) font-(--bb-type-h2-weight) tracking-(--bb-type-h2-tracking) text-highlighted",
      "description": "text-(length:--bb-type-lead-size) leading-(--bb-type-lead-lh) font-(--bb-type-lead-weight) tracking-(--bb-type-lead-tracking) text-toned",
      "headline": "text-(length:--bb-type-eyebrow-size) leading-(--bb-type-eyebrow-lh) font-(--bb-type-eyebrow-weight) tracking-(--bb-type-eyebrow-tracking) text-accent"
    }
  },
  "pageHero": {
    "slots": {
      "container": "py-(--bb-section-y)",
      "title": "text-(length:--bb-type-display-size) leading-(--bb-type-display-lh) font-(--bb-type-display-weight) tracking-(--bb-type-display-tracking) text-highlighted",
      "description": "text-(length:--bb-type-lead-size) leading-(--bb-type-lead-lh) font-(--bb-type-lead-weight) tracking-(--bb-type-lead-tracking) text-toned",
      "headline": "text-(length:--bb-type-eyebrow-size) leading-(--bb-type-eyebrow-lh) font-(--bb-type-eyebrow-weight) tracking-(--bb-type-eyebrow-tracking) text-accent"
    }
  },
  "pageHeader": {
    "slots": {
      "title": "text-(length:--bb-type-h1-size) leading-(--bb-type-h1-lh) font-(--bb-type-h1-weight) tracking-(--bb-type-h1-tracking) text-highlighted",
      "description": "text-(length:--bb-type-lead-size) leading-(--bb-type-lead-lh) font-(--bb-type-lead-weight) tracking-(--bb-type-lead-tracking) text-toned",
      "headline": "text-(length:--bb-type-eyebrow-size) leading-(--bb-type-eyebrow-lh) font-(--bb-type-eyebrow-weight) tracking-(--bb-type-eyebrow-tracking) text-accent"
    }
  },
  "pageCTA": {
    "slots": {
      "title": "text-(length:--bb-type-h2-size) leading-(--bb-type-h2-lh) font-(--bb-type-h2-weight) tracking-(--bb-type-h2-tracking) text-highlighted",
      "description": "text-(length:--bb-type-lead-size) leading-(--bb-type-lead-lh) font-(--bb-type-lead-weight) tracking-(--bb-type-lead-tracking) text-toned"
    }
  },
  "pageFeature": {
    "slots": {
      "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    }
  },
  "accordion": {
    "slots": {
      "label": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "body": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    }
  }
} as const
