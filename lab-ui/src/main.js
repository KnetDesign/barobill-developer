import { createApp } from 'vue'
import ui from '@nuxt/ui/vue-plugin'
import { addCollection } from '@iconify/vue'
import App from './App.vue'
import './style.css'

/* global __ICONS__ */
addCollection(__ICONS__)

// 밝게/어둡게는 barobill design(부모 화면)의 설정을 따른다
function syncTheme() {
  let t = 'light'
  try { t = (window.parent !== window && window.parent.localStorage.getItem('bbl-theme')) || localStorage.getItem('bbl-theme') || 'light' } catch { /* 접근 불가 */ }
  document.documentElement.classList.toggle('dark', t === 'dark')
}
syncTheme()
window.addEventListener('storage', syncTheme)
window.addEventListener('message', (e) => { if (e.data?.type === 'bbl-theme') syncTheme() })

createApp(App).use(ui).mount('#app')
