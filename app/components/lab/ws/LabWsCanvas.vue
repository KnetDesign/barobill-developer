<script setup lang="ts">
/**
 * 캔버스 프레임 — /lab/render 를 지정 폭(frameW)으로 그리고, 칸 폭에 맞춰 축소한다.
 * 같은 출처 iframe이라 내용 높이를 읽어 프레임 높이를 맞춘다(스크롤은 바깥 캔버스가 담당).
 */
import { useElementSize } from '@vueuse/core'

const props = withDefaults(defineProps<{ src: string, frameW: number, fit?: boolean, label?: string, maxH?: number, bare?: boolean }>(), { fit: true })
const box = ref<HTMLElement>()
const frame = ref<HTMLIFrameElement>()
const { width: boxW } = useElementSize(box)
const contentH = ref(800)
const loading = ref(true)
const scale = computed(() => (props.fit && boxW.value ? Math.min(1, boxW.value / props.frameW) : 1))
const shownH = computed(() => Math.min(contentH.value, props.maxH ?? Infinity))

let ro: ResizeObserver | undefined
let timer: ReturnType<typeof setInterval> | undefined
function measure() {
  const doc = frame.value?.contentDocument
  if (!doc?.body) return
  const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight > 0 ? doc.body.firstElementChild?.getBoundingClientRect().height ?? 0 : 0)
  if (h > 0 && Math.abs(h - contentH.value) > 2) contentH.value = Math.ceil(h)
}
function onLoad() {
  loading.value = false
  ro?.disconnect()
  clearInterval(timer)
  const win = frame.value?.contentWindow as (Window & typeof globalThis) | null
  const doc = frame.value?.contentDocument
  if (!win || !doc?.body) return
  try {
    ro = new win.ResizeObserver(measure)
    ro.observe(doc.body)
  } catch {}
  timer = setInterval(measure, 700)
  measure()
}
watch(() => props.src, () => { loading.value = true })
// SSR로 먼저 그려진 iframe은 하이드레이션 전에 load가 끝날 수 있다 → 마운트 시 상태를 직접 확인
onMounted(() => {
  const check = () => {
    const d = frame.value?.contentDocument
    if (d && d.readyState === 'complete' && d.body?.childElementCount && d.location.href !== 'about:blank') onLoad()
  }
  check()
  setTimeout(check, 400)
})
onBeforeUnmount(() => { ro?.disconnect(); clearInterval(timer) })
defineExpose({ reload: () => frame.value?.contentWindow?.location.reload() })
</script>

<template>
  <div ref="box" class="relative w-full">
    <div class="relative mx-auto overflow-hidden bg-white" :class="!bare && 'ring-1 ring-[var(--lab-line-strong)]'" :style="{ width: `${frameW * scale}px`, height: `${shownH * scale}px` }">
      <iframe
        ref="frame" :src="src" :title="label ?? '시안 미리보기'" :tabindex="bare ? -1 : undefined" 
        class="absolute left-0 top-0 origin-top-left border-0" :style="{ width: `${frameW}px`, height: `${contentH}px`, transform: `scale(${scale})` }"
        @load="onLoad"
      />
      <div v-if="loading" class="absolute inset-0 grid place-items-center bg-[var(--lab-panel)]">
        <span class="lab-mono lab-cap lab-dim">rendering · {{ frameW }}px</span>
      </div>
    </div>
    <p v-if="!bare" class="lab-mono lab-cap lab-dim mt-2 text-center">{{ frameW }} × {{ contentH }} · {{ Math.round(scale * 100) }}%</p>
  </div>
</template>
