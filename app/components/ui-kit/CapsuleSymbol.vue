<script setup lang="ts">
/** 로고 심볼(캡슐 3획)을 브랜드 조형으로 — 공식 로고 경로 그대로, 그라디언트·글로우만 입힘 */
withDefaults(defineProps<{ size?: number, glow?: boolean, mono?: boolean }>(), { size: 160, glow: true, mono: false })
const uid = `cs${useId().replace(/[^a-zA-Z0-9]/g, '')}`
</script>

<template>
  <svg :width="size" :height="size * 57 / 51" viewBox="0 0 51 57" fill="none" aria-hidden="true" :style="glow ? 'filter:drop-shadow(0 0 24px rgba(0,174,255,.45)) drop-shadow(0 0 60px rgba(41,98,255,.45))' : ''">
    <defs>
      <linearGradient :id="`${uid}a`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" :stop-color="mono ? '#fff' : '#3d6bff'" /><stop offset="1" :stop-color="mono ? '#fff' : '#0033a1'" /></linearGradient>
      <linearGradient :id="`${uid}b`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" :stop-color="mono ? '#fff' : '#00aeff'" /><stop offset="1" :stop-color="mono ? '#fff' : '#7fe0ff'" /></linearGradient>
      <linearGradient :id="`${uid}c`" x1="0" y1="0" x2="1" y2="1"><stop offset="0" :stop-color="mono ? '#fff' : '#6d94ff'" /><stop offset="1" :stop-color="mono ? '#fff' : '#3369e7'" /></linearGradient>
    </defs>
    <path d="M5.61942 36.66C2.40833 36.66 0 33.9841 0 31.0406V5.61941C0 2.40832 2.67592 0 5.61942 0C8.56292 0 11.2388 2.67591 11.2388 5.61941V31.0406C11.2388 34.2517 8.56292 36.66 5.61942 36.66Z" :fill="`url(#${uid}a)`" />
    <path d="M5.61861 56.4619C3.74547 56.4619 1.87233 55.3915 0.801969 53.5184C-0.803578 50.8424 0.266784 47.3638 2.9427 45.7582L25.1528 32.9138C27.8287 31.3083 31.3074 32.3787 32.9129 35.0546C34.5184 37.7305 33.4481 41.2092 30.7722 42.8147L8.5621 55.6591C7.75933 56.1943 6.68897 56.4619 5.61861 56.4619Z" :fill="`url(#${uid}b)`" />
    <path d="M44.955 33.7163C43.8847 33.7163 43.0819 33.7163 42.0115 32.9135L19.8015 20.0691C17.1255 18.4636 16.0552 14.9849 17.6607 12.309C19.2663 9.63309 22.745 8.56272 25.4209 10.1683L47.6309 23.0126C50.3069 24.6182 51.3772 28.0969 49.7717 30.7728C48.7013 32.6459 46.8282 33.7163 44.955 33.7163Z" :fill="`url(#${uid}c)`" />
  </svg>
</template>
