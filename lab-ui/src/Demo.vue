<script setup>
/* 실제 Nuxt UI 컴포넌트 예시 — 문구는 바로빌 개발자센터 맥락의 샘플(검토용) */
import { ref } from 'vue'

defineProps({ id: { type: String, required: true }, p: { type: Object, required: true } })

const text = ref('')
const memo = ref('')
const sel = ref('전자세금계산서')
const chk = ref(true)
const radio = ref('test')
const sw = ref(true)
const page = ref(2)
const open = ref(false)
const tabs = [{ label: 'REST', icon: 'i-lucide-square-code' }, { label: 'SOAP' }, { label: 'SDK' }]
const acc = [
  { label: '요금은 어떻게 정해지나요?', content: '상품마다 다릅니다. 사용한 만큼 매월 정산합니다.' },
  { label: '월 기본료나 초기 연동비가 있나요?', content: '월 기본료와 초기 연동비는 없습니다.' },
  { label: '어디까지 테스트할 수 있나요?', content: '테스트 환경에서 발행부터 조회까지 확인할 수 있습니다.' }
]
const crumbs = [{ label: '홈', icon: 'i-lucide-house' }, { label: 'API 상품' }, { label: '전자세금계산서' }]
const steps = [{ title: '회원가입', icon: 'i-lucide-user' }, { title: '테스트 키 발급', icon: 'i-lucide-zap' }, { title: '연동 개발', icon: 'i-lucide-square-code' }, { title: '운영 전환', icon: 'i-lucide-rocket' }]
const menu = [[{ label: 'FAQ', icon: 'i-lucide-message-square' }, { label: '이용문의', icon: 'i-lucide-mail' }], [{ label: 'API 개발 문서', icon: 'i-lucide-file-text' }, { label: '공지사항', icon: 'i-lucide-info' }]]
const rows = [
  { product: '전자세금계산서 발행', unit: '건', note: '사용량 기준' },
  { product: '홈택스 매입매출조회', unit: '사업자', note: '월 단위' },
  { product: '문자 전송', unit: '건', note: '유형별 상이' }
]
const products = ['전자세금계산서', '현금영수증', '홈택스 조회', '계좌 조회']
const radios = [{ label: '테스트', value: 'test' }, { label: '운영', value: 'live' }]
</script>

<template>
  <div class="demo">
    <template v-if="id === 'button'">
      <UButton :color="p.color" :variant="p.variant" :size="p.size">테스트 시작하기</UButton>
      <UButton :color="p.color" :variant="p.variant" :size="p.size" trailing-icon="i-lucide-arrow-right">API 문서 보기</UButton>
      <UButton :color="p.color" :variant="p.variant" :size="p.size" icon="i-lucide-copy" aria-label="복사" />
      <UButton :color="p.color" :variant="p.variant" :size="p.size" loading>처리 중</UButton>
      <UButton :color="p.color" :variant="p.variant" :size="p.size" disabled>비활성</UButton>
    </template>

    <template v-else-if="id === 'badge'">
      <UBadge :color="p.color" :variant="p.variant" :size="p.size">신규</UBadge>
      <UBadge :color="p.color" :variant="p.variant" :size="p.size" icon="i-lucide-circle-check">운영 중</UBadge>
      <UBadge :color="p.color" :variant="p.variant" :size="p.size">출시 예정</UBadge>
    </template>

    <template v-else-if="id === 'alert'">
      <UAlert :color="p.color" :variant="p.variant" icon="i-lucide-info" title="테스트 환경입니다" description="여기서 보낸 요청은 실제로 발행되지 않습니다." class="w-full max-w-xl" />
    </template>

    <template v-else-if="id === 'avatar'">
      <UAvatar :size="p.size" alt="바로빌" />
      <UAvatar :size="p.size" alt="Kim Design" />
      <UAvatar :size="p.size" icon="i-lucide-user" />
    </template>

    <template v-else-if="id === 'kbd'">
      <UKbd :variant="p.variant" :size="p.size">⌘</UKbd>
      <UKbd :variant="p.variant" :size="p.size">K</UKbd>
      <UKbd :variant="p.variant" :size="p.size">Esc</UKbd>
    </template>

    <template v-else-if="id === 'progress'">
      <UProgress :model-value="62" :color="p.color" :size="p.size" class="w-full max-w-md" />
    </template>

    <template v-else-if="id === 'separator'">
      <div class="w-full max-w-md flex flex-col gap-4">
        <USeparator :type="p.type" :size="p.size" />
        <USeparator :type="p.type" :size="p.size" label="또는" />
      </div>
    </template>

    <template v-else-if="id === 'card'">
      <UCard :variant="p.variant" class="w-full max-w-sm">
        <template #header><b>전자세금계산서</b></template>
        발행·전송·조회를 API 하나로 연동합니다.
        <template #footer><UButton size="sm" variant="link" trailing-icon="i-lucide-arrow-right" class="px-0">자세히</UButton></template>
      </UCard>
    </template>

    <template v-else-if="id === 'input'">
      <UInput v-model="text" :color="p.color" :variant="p.variant" :size="p.size" placeholder="사업자등록번호" icon="i-lucide-search" class="w-72" />
      <UInput :color="p.color" :variant="p.variant" :size="p.size" placeholder="비활성" disabled class="w-48" />
    </template>

    <template v-else-if="id === 'textarea'">
      <UTextarea v-model="memo" :variant="p.variant" :size="p.size" placeholder="문의 내용을 적어 주세요" class="w-full max-w-md" />
    </template>

    <template v-else-if="id === 'select'">
      <USelect v-model="sel" :items="products" :variant="p.variant" :size="p.size" class="w-60" />
    </template>

    <template v-else-if="id === 'checkbox'">
      <UCheckbox v-model="chk" :color="p.color" :size="p.size" label="이용약관에 동의합니다" />
    </template>

    <template v-else-if="id === 'radio'">
      <URadioGroup v-model="radio" :items="radios" :color="p.color" :size="p.size" orientation="horizontal" />
    </template>

    <template v-else-if="id === 'switch'">
      <USwitch v-model="sw" :color="p.color" :size="p.size" label="이메일 알림" />
    </template>

    <template v-else-if="id === 'tabs'">
      <UTabs :items="tabs" :color="p.color" :variant="p.variant" :size="p.size" :content="false" class="w-full max-w-md" />
    </template>

    <template v-else-if="id === 'accordion'">
      <UAccordion :items="acc" class="w-full max-w-xl" />
    </template>

    <template v-else-if="id === 'breadcrumb'">
      <UBreadcrumb :items="crumbs" />
    </template>

    <template v-else-if="id === 'pagination'">
      <UPagination v-model:page="page" :total="90" :color="p.color" :variant="p.variant" :size="p.size" />
    </template>

    <template v-else-if="id === 'stepper'">
      <UStepper :items="steps" :color="p.color" :size="p.size" :default-value="1" class="w-full max-w-2xl" />
    </template>

    <template v-else-if="id === 'tooltip'">
      <UTooltip text="화면설계서 확인 필요" :delay-duration="0">
        <UButton variant="outline" color="neutral">마우스를 올려 보세요</UButton>
      </UTooltip>
    </template>

    <template v-else-if="id === 'dropdown'">
      <UDropdownMenu :items="menu">
        <UButton variant="outline" color="neutral" trailing-icon="i-lucide-chevron-down">고객지원</UButton>
      </UDropdownMenu>
    </template>

    <template v-else-if="id === 'modal'">
      <UModal v-model:open="open" title="운영 전환" description="운영 키로 바꾸면 실제로 발행됩니다.">
        <UButton>모달 열기</UButton>
        <template #footer>
          <div class="flex gap-2 justify-end w-full"><UButton color="neutral" variant="outline" @click="open = false">취소</UButton><UButton @click="open = false">전환</UButton></div>
        </template>
      </UModal>
    </template>

    <template v-else-if="id === 'table'">
      <UTable :data="rows" class="w-full max-w-2xl" />
    </template>

    <template v-else-if="id === 'pagehero'">
      <UPageHero :orientation="p.orientation" title="연동은 바로빌 하나로" description="전자세금계산서부터 계좌·카드 조회까지, 필요한 API를 한곳에서." :links="[{ label: '테스트 시작하기', trailingIcon: 'i-lucide-arrow-right' }, { label: 'API 문서', color: 'neutral', variant: 'outline' }]" class="w-full" />
    </template>

    <template v-else-if="id === 'pagecard'">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
        <UPageCard :variant="p.variant" icon="i-lucide-receipt" title="전자세금계산서" description="발행·전송·조회" />
        <UPageCard :variant="p.variant" icon="i-lucide-landmark" title="계좌 통합 조회" description="여러 은행 내역을 한 번에" />
        <UPageCard :variant="p.variant" icon="i-lucide-credit-card" title="카드 통합 조회" description="법인카드 승인 내역" />
      </div>
    </template>

    <template v-else-if="id === 'pagecta'">
      <UPageCTA :variant="p.variant" title="연동을 시작해 보세요" description="테스트 환경에서 먼저 확인할 수 있습니다." :links="[{ label: '테스트 시작하기' }]" class="w-full" />
    </template>
  </div>
</template>

<style scoped>
.demo { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; width: 100%; }
</style>
