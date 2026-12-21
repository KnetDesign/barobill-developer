/* ⚠ 자동 생성 파일 — 직접 수정하지 마세요. 원본: design-tokens/tokens.json (componentDefaults · typography · layout) · 생성: npm run tokens
 * Nuxt UI 컴포넌트의 기본 Variant/Size/Color와, 토큰 CSS 변수를 참조하는 슬롯 클래스. app.config.ts에서 병합합니다. */
export const uiTheme = {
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
  "pageCard": {
    "slots": {
      "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    },
    "defaultVariants": {
      "variant": "soft"
    }
  },
  "pageFeature": {
    "slots": {
      "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    }
  },
  "button": {
    "slots": {
      "base": "duration-200 ease-out"
    },
    "variants": {
      "size": {
        "xl": {
          "base": "px-8 py-3.5 text-base/6 gap-2",
          "leadingIcon": "size-6",
          "trailingIcon": "size-6"
        }
      }
    },
    "compoundVariants": [
      {
        "color": "primary",
        "variant": "solid",
        "class": "hover:bg-primary-hover active:bg-primary-hover aria-[expanded=true]:bg-primary-hover"
      },
      {
        "color": "error",
        "variant": "solid",
        "class": "hover:bg-error-hover active:bg-[color-mix(in_oklab,var(--ui-error)_76%,black)]"
      },
      {
        "color": "primary",
        "variant": "link",
        "class": "hover:text-brand-700 active:text-brand-800 dark:hover:text-brand-300 dark:active:text-brand-200 in-[.bb-surface-dark]:text-brand-300 in-[.bb-surface-dark]:hover:text-brand-200"
      },
      {
        "color": "primary",
        "variant": "soft",
        "class": "text-brand-700 dark:text-brand-300"
      },
      {
        "color": "primary",
        "variant": [
          "outline",
          "soft",
          "subtle",
          "ghost"
        ],
        "class": "in-[.bb-surface-dark]:text-brand-300"
      },
      {
        "color": "secondary",
        "variant": "solid",
        "class": "text-secondary-foreground bg-secondary ring ring-inset ring-secondary-line hover:bg-secondary-hover active:bg-secondary-hover disabled:bg-secondary aria-disabled:bg-secondary focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!"
      },
      {
        "color": "secondary",
        "variant": "outline",
        "class": "ring ring-inset ring-accented text-default bg-transparent hover:bg-elevated active:bg-elevated disabled:bg-transparent aria-disabled:bg-transparent focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70! focus-visible:ring-inverted"
      },
      {
        "color": "secondary",
        "variant": "soft",
        "class": "text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 focus-visible:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!"
      },
      {
        "color": "secondary",
        "variant": "subtle",
        "class": "ring ring-inset ring-accented text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70! focus-visible:ring-inverted"
      },
      {
        "color": "secondary",
        "variant": "ghost",
        "class": "text-default hover:bg-elevated active:bg-elevated focus-visible:bg-elevated disabled:bg-transparent aria-disabled:bg-transparent focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!"
      },
      {
        "color": "secondary",
        "variant": "link",
        "class": "text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!"
      }
    ],
    "defaultVariants": {
      "size": "lg",
      "color": "primary",
      "variant": "solid"
    }
  },
  "accordion": {
    "slots": {
      "label": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
      "body": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
    }
  },
  "stepper": {
    "slots": {
      "trigger": "bg-accent-soft text-accent ring-0",
      "separator": "bg-accented"
    },
    "variants": {
      "size": {
        "md": {
          "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
          "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned"
        },
        "lg": {
          "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking) text-highlighted",
          "description": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking) text-toned",
          "wrapper": "mt-4"
        }
      },
      "orientation": {
        "horizontal": {
          "description": "max-w-[320px] mx-auto"
        }
      }
    },
    "defaultVariants": {
      "size": "lg"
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
      "variant": "soft"
    }
  }
}

/** Nuxt UI `ui` prop에 넣는 타이포 클래스(tailwind-merge가 기본 text-sm 등을 올바르게 대체). 예: :ui="{ title: type.title }" */
export const type = {
  "display": "text-(length:--bb-type-display-size) leading-(--bb-type-display-lh) font-(--bb-type-display-weight) tracking-(--bb-type-display-tracking)",
  "h1": "text-(length:--bb-type-h1-size) leading-(--bb-type-h1-lh) font-(--bb-type-h1-weight) tracking-(--bb-type-h1-tracking)",
  "h2": "text-(length:--bb-type-h2-size) leading-(--bb-type-h2-lh) font-(--bb-type-h2-weight) tracking-(--bb-type-h2-tracking)",
  "h3": "text-(length:--bb-type-h3-size) leading-(--bb-type-h3-lh) font-(--bb-type-h3-weight) tracking-(--bb-type-h3-tracking)",
  "title": "text-(length:--bb-type-title-size) leading-(--bb-type-title-lh) font-(--bb-type-title-weight) tracking-(--bb-type-title-tracking)",
  "lead": "text-(length:--bb-type-lead-size) leading-(--bb-type-lead-lh) font-(--bb-type-lead-weight) tracking-(--bb-type-lead-tracking)",
  "body": "text-(length:--bb-type-body-size) leading-(--bb-type-body-lh) font-(--bb-type-body-weight) tracking-(--bb-type-body-tracking)",
  "small": "text-(length:--bb-type-small-size) leading-(--bb-type-small-lh) font-(--bb-type-small-weight) tracking-(--bb-type-small-tracking)",
  "caption": "text-(length:--bb-type-caption-size) leading-(--bb-type-caption-lh) font-(--bb-type-caption-weight) tracking-(--bb-type-caption-tracking)",
  "eyebrow": "text-(length:--bb-type-eyebrow-size) leading-(--bb-type-eyebrow-lh) font-(--bb-type-eyebrow-weight) tracking-(--bb-type-eyebrow-tracking)",
  "hero": "text-(length:--bb-type-hero-size) leading-(--bb-type-hero-lh) font-(--bb-type-hero-weight) tracking-(--bb-type-hero-tracking)",
  "statement": "text-(length:--bb-type-statement-size) leading-(--bb-type-statement-lh) font-(--bb-type-statement-weight) tracking-(--bb-type-statement-tracking)",
  "logoLabel": "text-(length:--bb-type-logoLabel-size) leading-(--bb-type-logoLabel-lh) font-(--bb-type-logoLabel-weight) tracking-(--bb-type-logoLabel-tracking)",
  "compact": "text-(length:--bb-type-compact-size) leading-(--bb-type-compact-lh) font-(--bb-type-compact-weight) tracking-(--bb-type-compact-tracking)",
  "compactLabel": "text-(length:--bb-type-compactLabel-size) leading-(--bb-type-compactLabel-lh) font-(--bb-type-compactLabel-weight) tracking-(--bb-type-compactLabel-tracking)",
  "micro": "text-(length:--bb-type-micro-size) leading-(--bb-type-micro-lh) font-(--bb-type-micro-weight) tracking-(--bb-type-micro-tracking)",
  "microLabel": "text-(length:--bb-type-microLabel-size) leading-(--bb-type-microLabel-lh) font-(--bb-type-microLabel-weight) tracking-(--bb-type-microLabel-tracking)",
  "code": "text-(length:--bb-type-code-size) leading-(--bb-type-code-lh) font-(--bb-type-code-weight) tracking-(--bb-type-code-tracking)",
  "codeSmall": "text-(length:--bb-type-codeSmall-size) leading-(--bb-type-codeSmall-lh) font-(--bb-type-codeSmall-weight) tracking-(--bb-type-codeSmall-tracking)",
  "codeLabel": "text-(length:--bb-type-codeLabel-size) leading-(--bb-type-codeLabel-lh) font-(--bb-type-codeLabel-weight) tracking-(--bb-type-codeLabel-tracking)",
  "codeSmallLabel": "text-(length:--bb-type-codeSmallLabel-size) leading-(--bb-type-codeSmallLabel-lh) font-(--bb-type-codeSmallLabel-weight) tracking-(--bb-type-codeSmallLabel-tracking)",
  "smallLabel": "text-(length:--bb-type-smallLabel-size) leading-(--bb-type-smallLabel-lh) font-(--bb-type-smallLabel-weight) tracking-(--bb-type-smallLabel-tracking)",
  "captionLabel": "text-(length:--bb-type-captionLabel-size) leading-(--bb-type-captionLabel-lh) font-(--bb-type-captionLabel-weight) tracking-(--bb-type-captionLabel-tracking)",
  "bodyLabel": "text-(length:--bb-type-bodyLabel-size) leading-(--bb-type-bodyLabel-lh) font-(--bb-type-bodyLabel-weight) tracking-(--bb-type-bodyLabel-tracking)",
  "bodyLarge": "text-(length:--bb-type-bodyLarge-size) leading-(--bb-type-bodyLarge-lh) font-(--bb-type-bodyLarge-weight) tracking-(--bb-type-bodyLarge-tracking)",
  "logoWordmark": "text-(length:--bb-type-logoWordmark-size) leading-(--bb-type-logoWordmark-lh) font-(--bb-type-logoWordmark-weight) tracking-(--bb-type-logoWordmark-tracking)"
} as const
