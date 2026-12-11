<script setup lang="ts">
/**
 * 함수(엔드포인트) 상세 — 왼쪽 파라미터 · 오른쪽 코드 예시(토스 개발자센터 API 레퍼런스 구성).
 * 명세 원문은 dev2 함수 .md(app/data/docs/endpoints). 이관 전 함수는 목차 정보 + 원문 링크.
 */
import { categories, ops, endpointBody, DEV2, type ApiKind } from '~/data/docs'

definePageMeta({ footer: false, validate: r => ['rest', 'soap'].includes(String(r.params.kind)) })
const route = useRoute()
const kind = computed(() => String(route.params.kind) as ApiKind)
const cat = computed(() => categories(kind.value).find(c => c.slug === route.params.cat))
const list = computed(() => cat.value ? ops(kind.value)[cat.value.slug] ?? [] : [])
const op = computed(() => list.value.find(o => o.slug === route.params.op))
if (!cat.value || !op.value) throw createError({ statusCode: 404, statusMessage: '함수를 찾을 수 없습니다' })

const isRest = computed(() => kind.value === 'rest')
const label = computed(() => isRest.value ? 'REST API' : 'SOAP API')
const spec = computed(() => {
  const md = endpointBody(kind.value, cat.value!.slug, op.value!.slug)
  return md ? parseSpec(md) : null
})
const METHOD: Record<string, string> = { GET: 'success', POST: 'primary', PUT: 'warning', DELETE: 'error' }
const sec = (t: string) => spec.value?.sections.find(s => s.title.startsWith(t))

const requestSamples = computed(() => {
  const s = spec.value
  if (!s) return []
  if (isRest.value) {
    const body = sec('Request Body')
    const json = body ? JSON.stringify(toJson(body.params), null, 2) : ''
    const url = (s.url ?? '').replace('open-api.dev.', 'test.open-api.')
    const curl = `curl -X ${s.method} '${url}' \\\n  -H 'Authorization: Bearer {REST API 키}' \\\n  -H 'Barobill-User-Id: barobill_user' \\\n  -H 'Content-Type: application/json'${json ? ` \\\n  -d '${json}'` : ''}`
    const node = `const res = await fetch('${url}', {\n  method: '${s.method}',\n  headers: {\n    Authorization: \`Bearer \${process.env.BAROBILL_API_KEY}\`,\n    'Barobill-User-Id': 'barobill_user',\n    'Content-Type': 'application/json'\n  },\n  body: JSON.stringify(${json.replace(/\n/g, '\n  ')})\n})\nconst { code, data } = await res.json()`
    const py = `import os, requests\n\nres = requests.${(s.method ?? 'post').toLowerCase()}(\n    '${url}',\n    headers={\n        'Authorization': f"Bearer {os.environ['BAROBILL_API_KEY']}",\n        'Barobill-User-Id': 'barobill_user',\n    },\n    json=${json.replace(/\n/g, '\n    ').replace(/\bnull\b/g, 'None').replace(/\bfalse\b/g, 'False').replace(/\btrue\b/g, 'True')},\n)\nprint(res.json()['code'])`
    return [{ label: 'cURL', code: curl }, { label: 'Node.js', code: node }, { label: 'Python', code: py }]
  }
  const p = sec('Parameters')
  return [{ label: 'SOAP XML', code: soapEnvelope(s.soapFn ?? op.value!.slug, p?.params ?? []) }]
})
const responseSample = computed(() => {
  const s = spec.value
  if (!s) return []
  if (isRest.value) {
    const r = sec('Response')
    return r ? [{ label: '200 OK', code: JSON.stringify(toJson(r.params, true), null, 2) }] : []
  }
  return [{ label: '리턴값', code: `<${s.soapFn}Result>1</${s.soapFn}Result>\n<!-- 1: 성공 · 음수: 실패(오류 코드) -->` }]
})
const idx = computed(() => list.value.findIndex(o => o.slug === op.value!.slug))
const near = (i: number) => list.value[i] ? { label: list.value[i]!.title, to: `/docs/${kind.value}/${cat.value!.slug}/${list.value[i]!.slug}` } : undefined
const copied = ref(false)
async function copyUrl() { await navigator.clipboard?.writeText(spec.value?.url ?? spec.value?.soapUrl ?? ''); copied.value = true; setTimeout(() => { copied.value = false }, 1500) }
useSeoMeta({ title: () => `${op.value?.title} · ${cat.value?.title} ${label.value}` })
</script>

<template>
  <DocsShell :crumb="[label, cat!.title, op!.title]" layout="reference" :cta="false" :prev="near(idx - 1)" :next="near(idx + 1)">
    <div class="flex flex-wrap items-center gap-2">
      <UBadge v-if="op!.method" :label="op!.method" :color="(METHOD[op!.method] as any) ?? 'neutral'" variant="soft" class="font-mono" />
      <UBadge :label="cat!.title" color="neutral" variant="outline" />
      <UBadge v-if="!isRest" label="SOAP" color="neutral" variant="outline" class="font-mono" />
    </div>
    <h1 class="mt-3">{{ op!.title }}</h1>

    <template v-if="spec">
      <div class="mt-5 flex items-center gap-2 rounded-xl bg-muted py-2 pr-2 pl-4">
        <code class="min-w-0 flex-1 truncate bg-transparent! px-0! font-mono text-[13px]/[20px]">
          <template v-if="spec.url"><span class="font-semibold text-accent">{{ spec.method }}</span> {{ spec.url }}</template>
          <template v-else>{{ spec.soapUrl }} · <span class="font-semibold text-accent">{{ spec.soapFn }}</span></template>
        </code>
        <UButton size="xs" color="neutral" variant="ghost" :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'" aria-label="주소 복사" @click="copyUrl" />
      </div>
      <p class="type-small mt-2 text-muted">주소는 개발자센터(dev2) 표기 그대로입니다. 테스트서버 · 운영서버 주소는 <NuxtLink :to="isRest ? '/docs/guides/rest-basics' : '/docs/guides/soap-basics'">{{ label }} 기본</NuxtLink>을 따릅니다.</p>

      <div class="mt-4 grid grid-cols-[minmax(0,1fr)] gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
        <div class="min-w-0">
          <section v-for="s in spec.sections" :key="s.id">
            <h2 :id="s.id" class="mt-12!">{{ s.title }}</h2>
            <div class="mt-4"><ApiParamList :params="s.params" /></div>
          </section>
        </div>
        <div class="xl:sticky xl:top-[calc(var(--ui-header-height)+4.5rem)] xl:self-start space-y-4 xl:mt-12">
          <ApiCodePanel title="요청 예시" :samples="requestSamples" note="필수 항목 위주로 만든 예시 값입니다." />
          <ApiCodePanel title="응답 예시" :samples="responseSample" />
          <ConfirmTag label="예시 값은 명세에서 자동 생성 — 원문 예시로 교체 필요" />
        </div>
      </div>
    </template>

    <div v-else class="mt-8 rounded-2xl border border-dashed border-accented p-6">
      <p class="type-title text-highlighted">상세 명세 이관 대기</p>
      <p class="type-small mt-2 text-toned">파라미터와 응답 명세는 현재 개발자센터(dev2)에 있습니다. 시안에서는 대표 함수만 상세 화면으로 옮겨 두었습니다.</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <UButton size="sm" color="neutral" variant="outline" :to="`${DEV2}/docs/${kind}/${cat!.slug}/${op!.slug}`" target="_blank" trailing-icon="i-lucide-external-link" label="원문 명세 보기" />
        <UButton size="sm" color="neutral" variant="ghost" :to="isRest ? '/docs/rest/taxinvoice/register-and-issue-normal' : '/docs/soap/ti/RegistAndIssueTaxInvoice'" label="상세 화면 예시 보기" trailing-icon="i-lucide-arrow-right" />
      </div>
      <ConfirmTag label="전체 함수 명세 이관: dev2 help JSON으로 자동 생성 예정(개발팀 확인)" />
    </div>
  </DocsShell>
</template>
