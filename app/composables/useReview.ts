/**
 * 검토(Design Studio)용 상태 — 운영 코드와 분리.
 * concept : 디자인 컨셉 A/B  (?concept=a|b, 쿠키 유지)
 * auth    : 로그인 상태 Mock (?auth=1)  — 실제 인증과 연결되지 않음
 */
export type Concept = 'a' | 'b'

export function useConcept() {
  const route = useRoute()
  const cookie = useCookie<Concept>('bb-concept', { default: () => 'a', sameSite: 'lax' })
  const q = route.query.concept
  if (q === 'a' || q === 'b') cookie.value = q
  return computed<Concept>(() => {
    const v = route.query.concept
    return v === 'a' || v === 'b' ? v : cookie.value
  })
}

const authCookie = () => useCookie<'0' | '1'>('bb-auth', { default: () => '0', sameSite: 'lax' })
/** 로그인 상태 공유값(쿠키와 동기화) */
function useAuthState() {
  const state = useState<'0' | '1'>('bb-auth', () => authCookie().value)
  const set = (v: '0' | '1') => { state.value = v; authCookie().value = v }
  return { state, set }
}

export function useMockAuth() {
  const route = useRoute()
  const { state, set } = useAuthState()
  if (route.query.auth === '1' || route.query.auth === '0') set(route.query.auth)
  return computed(() => (route.query.auth ?? state.value) === '1')
}

/**
 * 로그인 Mock 동작 — 로그인 · 로그아웃 · 파트너 유무(?partners=0 이면 '연동된 파트너 없음' 상태).
 * 실제 인증(바로빌 SSO)과 연결되지 않는다. 운영 전환 시 이 함수만 실제 세션으로 바꾼다.
 */
export function useMockSession() {
  const route = useRoute()
  const authed = useMockAuth()
  const { set } = useAuthState()
  const toast = useToast()
  const user = { email: 'user@company.com', company: '(주)회사명', initial: '회' }
  const partners = computed(() => route.query.partners === '0' ? [] : [
    { name: '(주)파트너A', id: 'PARTNER_A01' },
    { name: '(주)파트너B', id: 'PARTNER_B02' }
  ])
  async function login(redirect?: string) {
    set('1')
    toast.add({ title: '로그인했습니다', description: '시안용 로그인 상태입니다.', icon: 'i-tabler-circle-check', color: 'success' })
    await navigateTo({ path: redirect || '/', query: {} })
  }
  async function logout() {
    set('0')
    toast.add({ title: '로그아웃했습니다', icon: 'i-tabler-logout' })
    await navigateTo({ path: route.path, query: { ...route.query, auth: undefined } })
  }
  function openConsole(name?: string) {
    toast.add({ title: name ? `${name} 콘솔로 이동` : '파트너 콘솔로 이동', description: '콘솔은 별도 서비스라 시안에서는 연결하지 않습니다.', icon: 'i-tabler-external-link' })
  }
  /** 화면 이동 없이 로그인 상태만 바꾼다(가입 1단계 SSO 등) */
  const signIn = () => set('1')
  return { authed, user, partners, login, logout, openConsole, signIn }
}
