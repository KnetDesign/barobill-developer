<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { CATALOG, GROUPS, snippet } from './catalog'
import Demo from './Demo.vue'
import { figmaUrl, fileKey, parseFileKey, saveFileKey, shotFor } from './figma'

const q = ref('')
const startId = (location.hash.slice(1) || 'button')
const cur = ref(CATALOG.find(c => c.id === startId) || CATALOG[0])
const p = reactive({ ...cur.value.defaults })

function pick(item) {
  cur.value = item
  for (const k of Object.keys(p)) delete p[k]
  Object.assign(p, item.defaults)
  history.replaceState(null, '', `#${item.id}`)
  try { window.parent.postMessage({ type: 'bbl-ui', id: item.id }, '*') } catch { /* noop */ }
}
window.addEventListener('hashchange', () => { const it = CATALOG.find(c => c.id === location.hash.slice(1)); if (it && it !== cur.value) pick(it) })
const groups = computed(() => GROUPS.map(g => ({ ...g, items: CATALOG.filter(c => c.group === g.id && (!q.value || c.name.toLowerCase().includes(q.value.toLowerCase()) || c.desc.includes(q.value))) })).filter(g => g.items.length))
const figma = computed(() => cur.value.figma(p))
const code = computed(() => snippet(cur.value, p))
const copied = ref(false)
async function copy() {
  try { await navigator.clipboard.writeText(code.value); copied.value = true; setTimeout(() => { copied.value = false }, 1200) } catch { /* 복사 불가 */ }
}

/* 피그마 */
const key = ref(fileKey())
const linkIn = ref('')
const linkErr = ref('')
function saveLink() {
  const k = parseFileKey(linkIn.value)
  if (!k) { linkErr.value = '피그마 파일 링크가 아닙니다'; return }
  saveFileKey(k); key.value = k; linkIn.value = ''; linkErr.value = ''
}
const shots = reactive({})
watch([figma, key], () => {
  if (!key.value) return
  for (const f of figma.value) if (!shots[f.node]) { shots[f.node] = { loading: true }; shotFor(key.value, f.node).then((r) => { shots[f.node] = r }) }
}, { immediate: true })
</script>

<template>
  <UApp>
    <div class="lab">
      <!-- 목록 -->
      <nav class="side">
        <div class="side-q"><UInput v-model="q" icon="i-lucide-search" placeholder="컴포넌트 검색" size="sm" variant="outline" class="w-full" /></div>
        <div v-for="g in groups" :key="g.id" class="side-g">
          <h4>{{ g.label }}</h4>
          <button v-for="c in g.items" :key="c.id" type="button" :class="['side-i', { on: c.id === cur.id }]" @click="pick(c)">
            <span>{{ c.name }}</span><i v-if="c.usedIn" title="사이트에서 사용" />
          </button>
        </div>
      </nav>

      <!-- 미리보기 -->
      <main class="canvas">
        <header class="head">
          <div>
            <h1>{{ cur.name }}</h1>
            <p>{{ cur.desc }}<template v-if="cur.usedIn"> · <b>{{ cur.usedIn }}</b></template></p>
          </div>
        </header>

        <section class="stage">
          <Demo :id="cur.id" :p="p" />
        </section>

        <section v-if="Object.keys(cur.props).length" class="ctrl">
          <div v-for="(opts, k) in cur.props" :key="k" class="ctrl-row">
            <span class="ctrl-k">{{ k }}</span>
            <div class="ctrl-v">
              <button v-for="o in opts" :key="o" type="button" :class="['chip', { on: p[k] === o }]" @click="p[k] = o">
                <i v-if="k === 'color'" class="dot" :style="{ background: `var(--ui-${o === 'neutral' ? 'text' : o})` }" />{{ o }}
              </button>
            </div>
          </div>
        </section>

        <section class="code">
          <code>{{ code }}</code>
          <UButton size="xs" color="neutral" variant="ghost" :icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'" @click="copy">{{ copied ? '복사됨' : '복사' }}</UButton>
        </section>
      </main>

      <!-- 피그마 -->
      <aside class="fig">
        <h4>Figma <span>Nuxt UI x Barobill</span></h4>
        <div v-if="!key" class="fig-set">
          <p>라이브러리 파일 링크를 한 번 넣으면 모든 컴포넌트가 피그마와 연결됩니다.</p>
          <UInput v-model="linkIn" size="sm" placeholder="https://www.figma.com/design/…" class="w-full" @keydown.enter="saveLink" />
          <UButton size="sm" block @click="saveLink">연결</UButton>
          <small v-if="linkErr" class="err">{{ linkErr }}</small>
        </div>
        <div v-for="f in figma" :key="f.node" class="fig-c">
          <div class="fig-img">
            <img v-if="shots[f.node]?.src" :src="shots[f.node].src" :alt="f.name">
            <span v-else>{{ !key ? '파일 링크를 넣으면 썸네일이 보입니다' : shots[f.node]?.err || '불러오는 중…' }}</span>
          </div>
          <div class="fig-meta">
            <b>{{ f.name }}</b><small>{{ f.node }}</small>
          </div>
          <UButton v-if="key" :to="figmaUrl(key, f.node)" target="_blank" size="sm" color="neutral" variant="outline" trailing-icon="i-lucide-external-link" block>피그마에서 열기</UButton>
        </div>
        <button v-if="key" type="button" class="fig-reset" @click="saveFileKey(''); key = ''">파일 링크 바꾸기</button>
      </aside>
    </div>
  </UApp>
</template>

<style>
.lab { display: grid; grid-template-columns: 232px minmax(0, 1fr) 300px; height: 100vh; background: var(--lab-bg); }
.side { overflow: auto; padding: 12px 8px 24px; background: var(--lab-surf); border-right: 1px solid var(--lab-line); }
.side-q { padding: 0 4px 8px; }
.side-g h4 { margin: 16px 8px 6px; font-size: 12px; font-weight: 600; color: var(--lab-tx3); }
.side-i { display: flex; align-items: center; justify-content: space-between; width: 100%; height: 34px; padding: 0 10px; border: 0; border-radius: 8px; background: none; font: inherit; font-size: 14px; color: var(--ui-text-toned); cursor: pointer; text-align: left; }
.side-i:hover { background: var(--lab-hover); color: var(--ui-text-highlighted); }
.side-i.on { background: var(--lab-hover); color: var(--ui-text-highlighted); font-weight: 600; }
.side-i i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-primary); }
.canvas { overflow: auto; padding: 24px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.head h1 { margin: 0; font-size: 22px; line-height: 30px; font-weight: 700; color: var(--ui-text-highlighted); }
.head p { margin: 4px 0 0; font-size: 13px; color: var(--lab-tx3); }
.head p b { font-weight: 600; color: var(--ui-text-toned); }
.stage { display: flex; align-items: center; justify-content: center; min-height: 260px; padding: 40px 32px; background: var(--lab-surf); border-radius: 16px; }
.ctrl { padding: 8px 20px; background: var(--lab-surf); border-radius: 16px; }
.ctrl-row { display: flex; align-items: center; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--lab-line2); }
.ctrl-row:last-child { border-bottom: 0; }
.ctrl-k { width: 64px; flex: none; font-size: 12px; font-weight: 600; color: var(--lab-tx3); }
.ctrl-v { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid var(--lab-line); border-radius: 10px; background: var(--lab-surf); font: inherit; font-size: 12px; font-weight: 600; color: var(--ui-text-toned); cursor: pointer; }
.chip:hover { background: var(--lab-hover); }
.chip.on { background: var(--ui-text-highlighted); border-color: var(--ui-text-highlighted); color: var(--lab-surf); }
.dot { width: 8px; height: 8px; border-radius: 50%; }
.code { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px 10px 20px; background: var(--lab-surf); border-radius: 16px; }
.code code { font-family: var(--font-mono); font-size: 13px; color: var(--ui-text-toned); overflow-x: auto; white-space: nowrap; }
.fig { overflow: auto; padding: 20px 16px; background: var(--lab-surf); border-left: 1px solid var(--lab-line); display: flex; flex-direction: column; gap: 12px; }
.fig h4 { margin: 0; font-size: 15px; font-weight: 700; color: var(--ui-text-highlighted); }
.fig h4 span { margin-left: 6px; font-size: 12px; font-weight: 400; color: var(--lab-tx3); }
.fig-set { display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: 12px; background: var(--lab-bg); }
.fig-set p { margin: 0; font-size: 13px; line-height: 1.55; color: var(--ui-text-toned); }
.fig-set .err { color: var(--ui-error); }
.fig-c { display: flex; flex-direction: column; gap: 8px; }
.fig-img { display: grid; place-items: center; min-height: 140px; padding: 12px; border-radius: 12px; background: var(--lab-bg); font-size: 12px; color: var(--lab-tx3); text-align: center; }
.fig-img img { max-width: 100%; max-height: 320px; display: block; }
.fig-meta { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.fig-meta b { font-size: 14px; color: var(--ui-text-highlighted); }
.fig-meta small { font-family: var(--font-mono); font-size: 11px; color: var(--lab-tx3); }
.fig-reset { align-self: flex-start; border: 0; background: none; padding: 0; font: inherit; font-size: 12px; color: var(--lab-tx3); text-decoration: underline; cursor: pointer; }
@media (max-width: 960px) { .lab { grid-template-columns: 180px minmax(0, 1fr); } .fig { grid-column: 1 / -1; border-left: 0; border-top: 1px solid var(--lab-line); } }
</style>
