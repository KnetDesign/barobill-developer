<script setup lang="ts">
import { LAB } from '~/utils/lab'

const route = useRoute()
const artifact = useRuntimeConfig().public.labArtifact
const { theme: labTheme, isDark, toggle: toggleTheme, overlay } = useLabTheme()
const nav = [
  { to: '/lab', label: '워크스페이스' },
  { to: '/lab/assembly', label: '조립도' },
  { to: '/lab/picks', label: '채택함' },
  { to: '/lab/about', label: '개요' },
  { to: '/lab/references', label: '레퍼런스' },
  { to: '/lab/dna', label: '스타일 DNA' },
  { to: '/lab/materials', label: '재료' },
  { to: '/lab/probe', label: '비교 실험' },
  { to: '/lab/ledger', label: '장부·검증' }
]
const open = ref(false)
watch(() => route.path, () => (open.value = false))
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <div class="lab min-h-dvh" :data-theme="labTheme">
    <a href="#lab-main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--lab-tag-bg)] focus:px-4 focus:py-2 focus:text-[var(--lab-tag-ink)]">본문 바로가기</a>
    <header class="sticky top-0 z-40 border-b border-[var(--lab-line)] bg-[color-mix(in_srgb,var(--lab-bg)_88%,transparent)] backdrop-blur-md">
      <div class="lab-wrap flex h-16 items-center gap-6">
        <NuxtLink to="/lab" class="flex items-baseline gap-2 font-bold tracking-[-.01em]">
          <span class="text-[15px]">{{ LAB.name }}</span>
        </NuxtLink>
        <nav class="ml-auto hidden items-center gap-7 lg:flex" aria-label="Lab 메뉴">
          <NuxtLink v-for="n in nav" :key="n.to" :to="n.to" class="text-[14.5px] text-[var(--lab-mute)] transition-colors hover:text-[var(--lab-ink)]" :class="route.path === n.to && '!text-[var(--lab-ink)] font-semibold'">{{ n.label }}</NuxtLink>
          <NuxtLink v-if="!artifact" to="/studio" class="flex items-center gap-1 text-[14.5px] text-[var(--lab-mute)] hover:text-[var(--lab-ink)]">시안 보기<UIcon name="i-lucide-arrow-up-right" class="size-3.5" /></NuxtLink>
        </nav>
        <button type="button" class="ml-auto grid size-10 place-items-center text-[var(--lab-mute)] hover:text-[var(--lab-ink)] lg:ml-0" :aria-label="isDark ? '라이트 모드로' : '다크 모드로'" @click="toggleTheme">
          <UIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-[18px]" />
        </button>
        <button type="button" class="grid size-10 place-items-center lg:hidden" aria-label="메뉴" :aria-expanded="open" @click="open = !open">
          <UIcon :name="open ? 'i-lucide-x' : 'i-lucide-menu'" class="size-5" />
        </button>
      </div>
      <nav v-if="open" class="lab-wrap grid border-t border-[var(--lab-line)] py-2 lg:hidden" aria-label="Lab 메뉴(모바일)">
        <NuxtLink v-for="n in (artifact ? nav : [...nav, { to: '/studio', label: '시안 보기' }])" :key="n.to" :to="n.to" class="py-3 text-[15px]" :class="route.path === n.to ? 'font-semibold' : 'text-[var(--lab-mute)]'">{{ n.label }}</NuxtLink>
      </nav>
    </header>
    <main id="lab-main">
      <slot />
    </main>
    <footer class="mt-24 overflow-hidden border-t border-[var(--lab-line)]">
      <div class="lab-wrap py-14">
        <p aria-hidden="true" class="select-none text-center text-[clamp(40px,9vw,128px)] font-black leading-none tracking-[-.04em] text-[var(--lab-panel)]">BAROBILL DESIGN LAB</p>
        <p class="lab-cap lab-dim mt-8 text-center">검토 전용 도구 · 운영 사이트와 분리 · 주석과 선택은 이 브라우저에만 저장됩니다</p>
      </div>
    </footer>
  </div>
</template>
