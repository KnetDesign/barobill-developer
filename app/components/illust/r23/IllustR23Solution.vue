<script setup lang="ts">
/** r23 활용형(2-2~2-6) 이미지 — r22 시안 스타일(흰 카드 · 그라데이션 아이콘 타일 · 연한 파란 배지 · 부드러운 그림자). 구성은 화면설계서 레퍼런스. 배경 투명. */
const props = defineProps<{ kind: 'issue-hero' | 'settle-hero' | 'console' | 'console-multi' | 'saas-hero' | 'resell-hero' | 'si-hero' | 'issue-wide' | 'settle-wide' | 'saas-wide' | 'resell-wide' | 'si-wide' | 'hub-wide' | 'onprem-hero' | 'onprem-diagram' | 'onprem-diagram-m' | 'onprem-diagram-s' | 'console-resell-wide' | 'hub-wide-v2' | 'hub-wide-v2m' | 'hub-wide-v3', product?: 'issue' | 'settle' | 'resell' }>()
const W = { 'hub-wide-v2m': 1120, 'hub-wide-v3': 1120, 'hub-wide-v2': 1120, 'console-resell-wide': 576, 'onprem-diagram-s': 488, 'onprem-diagram': 592, 'onprem-diagram-m': 343, 'onprem-hero': 592, 'hub-wide': 1120, 'issue-wide': 1120, 'settle-wide': 1120, 'saas-wide': 1120, 'resell-wide': 1120, 'si-wide': 1120, 'issue-hero': 576, 'settle-hero': 576, 'console': 576, 'console-multi': 576, 'saas-hero': 576, 'resell-hero': 520, 'si-hero': 576 }
const H = { 'hub-wide-v2m': 467, 'hub-wide-v3': 467, 'hub-wide-v2': 467, 'console-resell-wide': 412, 'onprem-diagram-s': 380, 'onprem-diagram': 380, 'onprem-diagram-m': 580, 'onprem-hero': 370, 'hub-wide': 467, 'issue-wide': 467, 'settle-wide': 467, 'saas-wide': 467, 'resell-wide': 467, 'si-wide': 467, 'issue-hero': 432, 'settle-hero': 432, 'console': 640, 'console-multi': 640, 'saas-hero': 432, 'resell-hero': 432, 'si-hero': 432 }
const calls = computed(() => props.product === 'issue'
  ? [['POST', '/api/v1/taxinvoices/normal/issue'], ['POST', '/api/v1/cashbills/issue']]
  : [['GET', '/api/v1/bank-accounts/{accountNum}/histories'], ['GET', '/api/v1/bank-accounts']])
const callNote = computed(() => props.product === 'issue' ? '// → 주문·결제 정보로 세금계산서·현금영수증 발급' : '// → 계좌 입금 내역을 우리 회사 시스템에 저장')
const multi = [['A COMPANY', 'GET', '/api/v1/bank-accounts/{accountNum}/histories'], ['B COMPANY', 'GET', '/api/v1/cards/{collectTarget}/{cardNum}/histories'], ['C COMPANY', 'GET', '/api/v1/hometax-taxinvoice/purchases']]
const mo = computed(() => props.kind === 'hub-wide-v2m')
const md = (t: number) => (mo.value ? { '--d': t + 's' } : undefined)
const hubRows = [['홈택스', 'i-tabler-file-invoice', '매입 세금계산서', '(주)한빛물산', '1,100,000'], ['계좌', 'i-tabler-building-bank', '입금', '(주)다온유통', '+880,000'], ['카드', 'i-tabler-credit-card', '승인', '업무용 카드 ••7310', '48,000'], ['홈택스', 'i-tabler-file-invoice', '매출 세금계산서', '새봄상사', '2,200,000'], ['계좌', 'i-tabler-building-bank', '출금', '임대료', '-1,500,000']] as const
const hubSrc = [{ t: '홈택스', s: '매입·매출 세금계산서', ic: 'i-tabler-file-invoice', n: '+2', pos: 'top-[8px] left-1/2 w-[272px] -translate-x-1/2', d: 0 }, { t: '계좌', s: '입출금 내역', ic: 'i-tabler-building-bank', n: '+2', pos: 'top-[196px] left-[60px] w-[222px]', d: 1 }, { t: '카드', s: '승인 내역', ic: 'i-tabler-credit-card', n: '+1', pos: 'top-[268px] right-[60px] w-[208px]', d: 2 }]
const hubLinks = [{ id: 't', n: 0, d: 'M560 76 L560 112', end: [560, 112] }, { id: 'l', n: 1, d: 'M282 230 C318 230 318 230 350 230', end: [350, 230] }, { id: 'r', n: 2, d: 'M852 302 C810 302 810 302 770 302', end: [770, 302] }]
const grid = Array.from({ length: 30 }, (_, i) => i)
const bankPos = [[3, 1], [5, 1], [2, 2], [5, 3], [2, 4]]
const wideGrid = Array.from({ length: 12 * 5 }, (_, i) => ({ k: i, x: (i % 12) + 1, y: Math.floor(i / 12) + 1, o: Math.max(0.15, 1 - Math.abs((i % 12) - 5.5) / 6.5) }))
const bankW = [[5, 1], [8, 1], [4, 2], [9, 2], [4, 4], [9, 4], [6, 5]]
const settleCells = wideGrid.filter(c => !(c.x >= 6 && c.x <= 7 && c.y >= 2 && c.y <= 4) && !bankW.some(b => b[0] === c.x && b[1] === c.y))
const opMods = [{ n: '발행 모듈', s: '전자세금계산서 발행', ic: 'i-tabler-file-invoice' }, { n: '전송엔진', s: '국세청 직접 전송', ic: 'i-tabler-send' }, { n: '수집 모듈', s: '홈택스 매입·매출', ic: 'i-tabler-download', opt: true }]
const cells = Array.from({ length: 30 }, (_, i) => ({ k: i, x: (i % 6) + 1, y: Math.floor(i / 6) + 1, o: 1 - Math.abs((i % 6) - 2.5) / 3.6 })).filter(c => !(c.x >= 3 && c.x <= 4 && c.y >= 2 && c.y <= 3) && !bankPos.some(b => b[0] === c.x && b[1] === c.y))
</script>

<template>
  <div class="r23 relative overflow-hidden font-sans text-[#1f2633]" :style="{ width: W[kind] + 'px', height: H[kind] + 'px' }">
    <!-- ===== 2-2 Hero: 바로빌 가운데 → 세금계산서 · 현금영수증 ===== -->
    <template v-if="kind === 'issue-hero'">
      <div class="absolute inset-0 grid grid-cols-6 content-center gap-[14px] px-[10px] opacity-70"><i v-for="g in grid" :key="g" class="aspect-square rounded-[16px] bg-[#f3f5f9]" :style="{ opacity: 1 - Math.abs((g % 6) - 2.5) / 4 }" /></div>
      <div class="absolute top-1/2 left-1/2 grid size-[104px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[26px] border border-[#e6eaf1] bg-white r23-lift">
        <span class="r23-ic grid size-[60px] place-items-center rounded-[18px] text-white"><UIcon name="i-tabler-code" class="size-[30px]" /></span>
      </div>
      <span class="absolute top-[calc(50%+64px)] left-1/2 -translate-x-1/2 text-[12px] font-bold tracking-[0.08em] text-primary">BAROBILL API</span>
      <i class="absolute top-1/2 left-[190px] h-0 w-[52px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-1/2 right-[190px] h-0 w-[52px] border-t-2 border-dashed border-[#9db6ff]" />
      <div v-for="(c, k) in [{ t: '세금계산서', ic: 'i-tabler-file-invoice', x: 'left-[22px]', s: '발행 · 국세청 전송' }, { t: '현금영수증', ic: 'i-tabler-receipt', x: 'right-[22px]', s: '발급 · 다음 날 전송' }]" :key="k" class="absolute top-1/2 w-[168px] -translate-y-1/2 rounded-[22px] border border-[#e6eaf1] bg-white p-[14px] r23-lift" :class="c.x">
        <div class="rounded-[14px] bg-[#f5f7fb] p-[12px]">
          <template v-if="k === 0"><div class="mb-[8px] flex gap-[6px]"><i class="h-[6px] w-[40px] rounded bg-[#c9d6f7]" /><i class="ml-auto h-[6px] w-[24px] rounded bg-[#e1e6ef]" /></div><div class="grid grid-cols-2 gap-[5px]"><i v-for="n in 6" :key="n" class="h-[12px] rounded-[4px] bg-white ring-1 ring-[#e6eaf1]" /></div><div class="mt-[6px] space-y-[4px]"><i class="block h-[5px] w-full rounded bg-[#e1e6ef]" /><i class="block h-[5px] w-[70%] rounded bg-[#e1e6ef]" /></div></template>
          <template v-else><div class="mx-auto w-[92px] rounded-[8px] bg-white px-[10px] py-[8px] ring-1 ring-[#e6eaf1]"><i class="mx-auto block h-[6px] w-[44px] rounded bg-[#c9d6f7]" /><i v-for="n in 4" :key="n" class="mt-[5px] block h-[4px] rounded bg-[#e1e6ef]" :style="{ width: [100, 80, 90, 60][n - 1] + '%' }" /><i class="mt-[7px] block h-[6px] w-[50%] rounded bg-[#9db6ff]" /></div></template>
        </div>
        <div class="mt-[12px] flex items-center gap-[10px]"><span class="r23-ic grid size-[34px] shrink-0 place-items-center rounded-[10px] text-white"><UIcon :name="c.ic" class="size-[18px]" /></span><div><b class="block text-[15px] leading-[1.2]">{{ c.t }}</b><span class="text-[11px] text-[#6b7487]">{{ c.s }}</span></div></div>
      </div>
    </template>

    <!-- ===== 2-3 Hero: 바로빌 가운데 · 은행 타일 격자 ===== -->
    <template v-else-if="kind === 'settle-hero'">
      <div class="absolute top-[18px] right-[28px] bottom-[18px] left-[28px] grid grid-cols-6 grid-rows-5 gap-[14px]">
        <i v-for="c in cells" :key="c.k" class="rounded-[16px] bg-[#f3f5f9]" :style="{ gridColumn: c.x, gridRow: c.y, opacity: c.o }" />
        <div v-for="(b, k) in bankPos" :key="'b' + k" class="grid place-items-center rounded-[16px] border border-[#e6eaf1] bg-white r23-lift" :style="{ gridColumn: b[0], gridRow: b[1] }"><span class="grid size-[38px] place-items-center rounded-[11px]" :class="k === 0 ? 'r23-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon name="i-tabler-building-bank" class="size-[20px]" /></span></div>
        <div class="relative grid place-items-center rounded-[26px] border-2 border-dashed border-[#bcd0ff] bg-white r23-lift" style="grid-column: 3 / span 2; grid-row: 2 / span 2"><span class="r23-ic grid size-[64px] place-items-center rounded-[18px] text-white"><UIcon name="i-tabler-code" class="size-[32px]" /></span><span class="absolute bottom-[12px] text-[11px] font-bold tracking-[0.08em] text-primary">BAROBILL API</span></div>
      </div>
      <div class="absolute right-[34px] bottom-[26px] flex items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[14px] py-[10px] r23-lift"><span class="grid size-[30px] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[16px] [&_path]:stroke-[3]" /></span><div><b class="block text-[13px]">입금 내역 자동 수집</b><span class="text-[11px] text-[#6b7487]">은행 5곳 · 10분마다</span></div></div>
    </template>

    <!-- ===== 04 연동 구조: 개발자센터 → 회원 사이트 → 파트너 콘솔 → API 호출 ===== -->
    <template v-else-if="kind === 'console' || kind === 'console-multi'">
      <div class="absolute top-[14px] left-[14px] w-[318px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[14px] py-[10px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /><span class="ml-[8px] rounded-full bg-[#f3f5f9] px-[10px] py-[2px] text-[11px] text-[#6b7487]">바로빌 개발자센터</span></div>
        <div class="px-[18px] py-[16px]"><b class="block text-[17px]">바로빌 개발자센터</b><span class="text-[12px] text-[#6b7487]">API 연동 문서 · 개발 도구 · 콘솔</span><div class="r23-ic mt-[14px] w-fit rounded-[10px] px-[16px] py-[8px] text-[13px] font-semibold text-white">{{ product === 'resell' ? '수익형 파트너 등록' : '파트너 등록' }}</div></div>
      </div>
      <div class="absolute top-[14px] right-[14px] w-[214px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[14px] py-[10px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /><span class="ml-[8px] text-[11px] text-[#6b7487]">회원 사이트</span></div>
        <div class="space-y-[6px] px-[14px] py-[12px]">
          <template v-if="kind === 'console'"><div class="flex items-center gap-[8px] rounded-[10px] bg-[#f5f7fb] px-[10px] py-[8px]"><span class="grid size-[24px] place-items-center rounded-full bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-user" class="size-[14px]" /></span><div><b class="block text-[12px]">A COMPANY</b><span class="text-[10px] text-[#6b7487]">회원사 계정</span></div></div><div class="flex items-center justify-center gap-[6px] rounded-[10px] bg-[#eaf0ff] py-[7px] text-[12px] font-semibold text-primary"><UIcon name="i-tabler-link" class="size-[14px]" />파트너와 연결됨</div></template>
          <template v-else><div v-for="c in ['A', 'B', 'C']" :key="c" class="flex items-center gap-[8px] rounded-[10px] bg-[#f5f7fb] px-[10px] py-[7px]"><span class="grid size-[22px] place-items-center rounded-full bg-[#eaf0ff] text-[11px] font-bold text-primary">{{ c }}</span><b class="text-[12px]">{{ c }} COMPANY</b><UIcon name="i-tabler-link" class="ml-auto size-[14px] text-primary" /></div></template>
        </div>
      </div>
      <i class="absolute top-[146px] left-[34px] h-[46px] w-0 border-l-2 border-dashed border-[#bcd0ff]" />
      <i class="absolute top-[168px] right-[110px] h-[24px] w-0 border-l-2 border-dashed border-[#bcd0ff]" />
      <div class="absolute top-[192px] left-[20px] w-[440px] overflow-hidden rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[10px] border-b border-[#eef1f5] px-[16px] py-[12px]"><span class="r23-ic grid size-[30px] place-items-center rounded-[9px] text-white"><UIcon name="i-tabler-layout-dashboard" class="size-[16px]" /></span><b class="text-[15px]">파트너 콘솔</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[8px] py-[2px] text-[11px] font-semibold text-primary">등록 완료</span></div>
        <div class="space-y-[8px] px-[16px] py-[12px]">
          <span class="text-[11px] text-[#8a93a5]">인증키</span>
          <div v-for="k in [['테스트', '••••••••3f2a'], ['운영', '••••••••9c1d']]" :key="k[0]" class="flex items-center gap-[10px]"><span class="w-[44px] rounded-[6px] bg-[#f1f3f7] py-[2px] text-center text-[11px] font-semibold text-[#4a5365]">{{ k[0] }}</span><span class="font-mono text-[12px] text-[#2b3445]">{{ k[1] }}</span><UIcon name="i-tabler-copy" class="ml-auto size-[14px] text-[#a3abb9]" /></div>
          <span class="block pt-[4px] text-[11px] text-[#8a93a5]">회원사</span>
          <div class="flex items-center gap-[10px] rounded-[12px] bg-[#f2f6ff] px-[12px] py-[9px] ring-1 ring-[#d6e2ff]"><span v-if="kind === 'console'" class="grid size-[26px] place-items-center rounded-full bg-white text-primary ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-user" class="size-[14px]" /></span><span v-else class="flex -space-x-[6px]"><span v-for="c in ['A', 'B', 'C']" :key="c" class="grid size-[24px] place-items-center rounded-full bg-white text-[11px] font-bold text-primary ring-1 ring-[#d6e2ff]">{{ c }}</span></span><div><b class="block text-[13px]">{{ kind === 'console' ? 'A COMPANY' : '바로빌 회원사 3곳' }}</b><span class="text-[11px] text-[#6b7487]">{{ kind === 'console' ? '바로빌 회원사' : 'A · B · C COMPANY' }}</span></div><span class="ml-auto flex items-center gap-[4px] text-[11px] font-semibold text-primary"><i class="size-[7px] rounded-full bg-primary" />연결됨</span></div>
        </div>
      </div>
      <div class="absolute right-[14px] bottom-[14px] left-[14px] rounded-[18px] bg-[#141a26] px-[18px] py-[14px] shadow-[0_18px_36px_-16px_rgba(16,24,40,0.55)]">
        <div class="mb-[10px] flex items-center gap-[8px]"><b class="text-[13px] text-white">API 호출</b><span class="rounded-[5px] bg-white/10 px-[6px] py-[1px] text-[10px] font-semibold text-white/70">REST</span><span class="ml-auto font-mono text-[10px] text-white/40">X-Baro-Cert-Key: ••••9c1d</span></div>
        <div v-for="(c, i) in (kind === 'console' ? calls : multi)" :key="i" class="flex items-center gap-[10px] py-[4px] font-mono text-[11px]">
          <span v-if="kind === 'console-multi'" class="w-[78px] shrink-0 rounded-[4px] bg-[#2962ff]/25 py-[1px] text-center font-sans text-[10px] font-bold text-[#a9c1ff]">{{ c[0] }}</span>
          <span class="w-[34px] shrink-0 font-bold text-[#7ea2ff]">{{ kind === 'console' ? c[0] : c[1] }}</span><span class="truncate text-white/85">{{ kind === 'console' ? c[1] : c[2] }}</span><span class="ml-auto rounded-[4px] bg-white/10 px-[6px] text-[10px] text-white/70">200</span>
        </div>
        <span class="mt-[6px] block font-mono text-[10px] text-white/40">{{ kind === 'console' ? callNote : '// → 고객사별 기능을 자사 서비스에서 제공' }}</span>
      </div>
    </template>

    <!-- 2-5 03 연동 구조(576×412 칸 맞춤): 개발자센터 '수익형 파트너 등록' → 계정 연결 → 회원사 1·2·3 → 파트너 콘솔 → API 호출 -->
    <template v-else-if="kind === 'console-resell-wide'">
      <div class="absolute top-[10px] left-[10px] w-[284px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[14px] py-[9px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /><span class="ml-[8px] rounded-full bg-[#f3f5f9] px-[10px] py-[2px] text-[11px] text-[#6b7487]">바로빌 개발자센터</span></div>
        <div class="flex items-end px-[16px] py-[13px]"><div><b class="block text-[16px]">바로빌 개발자센터</b><span class="text-[12px] text-[#6b7487]">API 연동 문서 · 개발 도구 · 콘솔</span></div></div>
        <div class="px-[16px] pb-[14px]"><div class="r23-ic w-fit rounded-[10px] px-[14px] py-[7px] text-[13px] font-semibold text-white">수익형 파트너 등록</div></div>
      </div>
      <div class="absolute top-[10px] right-[10px] w-[236px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[14px] py-[9px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /><span class="ml-[8px] text-[11px] text-[#6b7487]">바로빌 계정 고객사</span></div>
        <div class="space-y-[6px] px-[12px] py-[10px]"><div v-for="c in ['1', '2', '3']" :key="c" class="flex items-center gap-[8px] rounded-[10px] bg-[#f5f7fb] px-[10px] py-[6px]"><span class="grid size-[22px] place-items-center rounded-full bg-[#eaf0ff] text-[11px] font-bold text-primary">{{ c }}</span><b class="text-[12px]">고객사 {{ c }}</b><span class="ml-auto flex items-center gap-[3px] text-[10.5px] font-semibold text-primary"><UIcon name="i-tabler-link" class="size-[13px]" />연결</span></div></div>
      </div>
      <i class="absolute top-[108px] left-[294px] w-[36px] border-t-2 border-dashed border-[#9db6ff]" />
      <span class="absolute top-[97px] left-[280px] z-10 rounded-full bg-white px-[7px] py-[1px] text-[10.5px] font-semibold whitespace-nowrap text-primary ring-1 ring-[#d6e2ff]">계정 연결</span>
      <i class="absolute top-[166px] left-[40px] h-[12px] w-0 border-l-2 border-dashed border-[#bcd0ff]" />
      <div class="absolute top-[178px] left-[10px] w-[372px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[10px] border-b border-[#eef1f5] px-[14px] py-[9px]"><span class="r23-ic grid size-[28px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-layout-dashboard" class="size-[15px]" /></span><b class="text-[14px]">파트너 콘솔</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[8px] py-[1px] text-[11px] font-semibold text-primary">수익형 · 등록 완료</span></div>
        <div class="flex items-center gap-[10px] px-[14px] py-[10px]">
          <div class="flex items-center gap-[6px]"><span class="rounded-[6px] bg-[#f1f3f7] px-[7px] py-[1px] text-[11px] font-semibold text-[#4a5365]">운영 키</span><span class="font-mono text-[12px] text-[#2b3445]">••••9c1d</span></div>
          <div class="ml-auto flex items-center gap-[8px] rounded-[10px] bg-[#f2f6ff] px-[10px] py-[6px] ring-1 ring-[#d6e2ff]"><span class="flex -space-x-[5px]"><span v-for="c in ['1', '2', '3']" :key="c" class="grid size-[20px] place-items-center rounded-full bg-white text-[10px] font-bold text-primary ring-1 ring-[#d6e2ff]">{{ c }}</span></span><b class="text-[12px]">고객사 3곳</b><span class="flex items-center gap-[3px] text-[10.5px] font-semibold text-primary"><i class="size-[6px] rounded-full bg-primary" />연결됨</span></div>
        </div>
      </div>
      <i class="absolute top-[184px] right-[126px] h-[56px] w-0 border-l-2 border-dashed border-[#bcd0ff]" /><i class="absolute top-[240px] left-[382px] w-[70px] border-t-2 border-dashed border-[#bcd0ff]" />
      <div class="absolute right-[10px] bottom-[10px] left-[10px] rounded-[18px] bg-[#141a26] px-[16px] py-[12px] shadow-[0_10px_22px_-12px_rgba(16,24,40,0.5)]">
        <div class="mb-[6px] flex items-center gap-[8px]"><b class="text-[13px] text-white">우리 회사 서비스</b><span class="rounded-[5px] bg-white/10 px-[6px] py-[1px] text-[10px] font-semibold text-white/70">SaaS · ERP · 플랫폼 · 솔루션</span><span class="ml-auto font-mono text-[10px] text-white/40">API 호출</span></div>
        <div v-for="(c, i) in multi" :key="i" class="flex items-center gap-[10px] py-[3px] font-mono text-[11px]">
          <span class="w-[60px] shrink-0 rounded-[4px] bg-[#2962ff]/25 py-[1px] text-center font-sans text-[10px] font-bold text-[#a9c1ff]">고객사 {{ i + 1 }}</span>
          <span class="w-[30px] shrink-0 font-bold text-[#7ea2ff]">{{ c[1] }}</span><span class="truncate text-white/85">{{ c[2] }}</span><span class="ml-auto rounded-[4px] bg-white/10 px-[6px] text-[10px] text-white/70">200</span>
        </div>
      </div>
    </template>

    <!-- ===== 2-4 Hero: SaaS·ERP 대시보드 + 바로빌 API 위젯 ===== -->
    <template v-else-if="kind === 'saas-hero'">
      <div class="absolute top-[62px] left-[118px] w-[340px] rounded-[20px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] px-[14px] pt-[12px]"><i v-for="n in 3" :key="n" class="size-[8px] rounded-full bg-[#dfe4ec]" /></div>
        <div class="flex items-center gap-[8px] px-[14px] py-[10px]"><span class="grid size-[22px] place-items-center rounded-[6px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[12px]" /></span><b class="text-[13px]">SaaS·ERP</b><span class="ml-auto text-[11px] text-[#8a93a5]">기능</span></div>
        <div class="grid grid-cols-3 gap-[8px] px-[12px] pb-[12px]">
          <div v-for="(c, i) in [['주문 관리', 'i-tabler-shopping-bag', ''], ['전자세금계산서', 'i-tabler-file-invoice', '발행 · 국세청 전송'], ['+', '', ''], ['+', '', ''], ['계좌 조회', 'i-tabler-building-bank', '입금 확인'], ['고객 관리', 'i-tabler-users', '']]" :key="i" class="h-[112px] rounded-[14px] p-[10px]" :class="c[0] === '+' ? 'grid place-items-center border-2 border-dashed border-[#c9d6f7] bg-[#f7f9ff] text-[20px] font-light text-[#9db6ff]' : c[2] ? 'border border-[#e6eaf1] bg-white' : 'bg-[#f3f5f9]'">
            <template v-if="c[0] !== '+'"><span class="grid size-[30px] place-items-center rounded-[9px]" :class="c[2] ? 'r23-ic text-white' : 'bg-white text-[#8a93a5]'"><UIcon :name="c[1]" class="size-[16px]" /></span><b class="mt-[8px] block text-[12px] leading-[1.25]" :class="c[2] ? '' : 'text-[#6b7487]'">{{ c[0] }}</b><span v-if="c[2]" class="text-[10px] text-[#6b7487]">{{ c[2] }}</span><span v-if="c[2]" class="mt-[6px] block text-[9px] font-bold tracking-[0.06em] text-primary">BAROBILL API</span></template>
            <template v-else>+</template>
          </div>
        </div>
      </div>
      <div v-for="(w, i) in [['문자', '문자 발송', 'i-tabler-message-2', 'left-[6px] top-[74px]'], ['홈택스 수집', '매입·매출자료', 'i-tabler-home', 'left-[6px] top-[196px]'], ['카카오 알림톡', '자동 안내 발송', 'i-tabler-message-circle', 'right-[6px] top-[74px]'], ['사업자상태 조회', '휴폐업 확인', 'i-tabler-shield-check', 'right-[6px] top-[196px]']]" :key="i" class="absolute w-[104px] rounded-[16px] border border-[#e6eaf1] bg-white r23-lift" :class="w[3]">
        <div class="px-[11px] pt-[11px] pb-[9px]"><span class="grid size-[30px] place-items-center rounded-[9px]" :class="i % 3 === 0 ? 'r23-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon :name="w[2]" class="size-[16px]" /></span><b class="mt-[8px] block text-[12px] leading-[1.25] whitespace-nowrap">{{ w[0] }}</b><span class="text-[10px] text-[#6b7487]">{{ w[1] }}</span></div>
        <div class="border-t border-[#eef1f5] px-[11px] py-[6px] text-[9px] font-bold tracking-[0.06em] text-primary">BAROBILL API</div>
      </div>
      <i class="absolute top-[260px] left-[110px] h-0 w-[20px] border-t-2 border-dashed border-[#9db6ff]" />
      <i class="absolute top-[140px] right-[110px] h-0 w-[20px] border-t-2 border-dashed border-[#9db6ff]" />
      <div class="absolute bottom-[34px] left-1/2 flex -translate-x-1/2 items-center gap-[8px] rounded-full border border-[#e6eaf1] bg-white px-[14px] py-[7px] r23-lift"><span class="grid size-[20px] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[12px] [&_path]:stroke-[3]" /></span><span class="text-[12px] font-semibold">필요한 기능만 API로 붙이기</span></div>
    </template>

    <!-- ===== 2-5 Hero: 바로빌 API → 파트너 서비스 → 고객사 (단가 흐름, 금액 없음) ===== -->
    <template v-else-if="kind === 'resell-hero'">
      <div class="absolute top-[118px] left-[6px] grid w-[92px] justify-items-center"><div class="grid size-[78px] place-items-center rounded-[22px] border border-[#e6eaf1] bg-white r23-lift"><span class="r23-ic grid size-[48px] place-items-center rounded-[14px] text-white"><UIcon name="i-tabler-code" class="size-[24px]" /></span></div><b class="mt-[8px] text-[12px]">바로빌 API</b></div>
      <div class="absolute top-[112px] left-[122px] w-[214px] rounded-[20px] border border-[#e6eaf1] bg-white p-[14px] r23-lift">
        <div class="flex items-center gap-[8px]"><span class="r23-ic grid size-[30px] place-items-center rounded-[9px] text-white"><UIcon name="i-tabler-building-store" class="size-[16px]" /></span><b class="text-[14px]">파트너 서비스</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[6px] py-[1px] text-[10px] font-semibold text-primary">직접 설정</span></div>
        <span class="mt-[12px] block text-[11px] text-[#6b7487]">판매단가</span>
        <div class="relative mt-[8px] h-[6px] rounded-full bg-[#eef1f5]"><i class="r23-ic absolute inset-y-0 left-0 w-[62%] rounded-full" /><i class="absolute top-1/2 left-[62%] size-[16px] -translate-1/2 rounded-full bg-white ring-[3px] ring-primary" /></div>
        <div class="mt-[14px] flex items-center justify-between rounded-[12px] bg-[#f2f6ff] px-[10px] py-[8px] text-[11px] ring-1 ring-[#d6e2ff]"><span class="text-[#4a5365]">판매단가</span><span class="text-[#8a93a5]">-</span><span class="text-[#4a5365]">공급단가</span><span class="text-[#8a93a5]">=</span><b class="text-primary">판매수익</b></div>
      </div>
      <div class="absolute top-[70px] right-[6px] w-[120px] space-y-[8px]"><span class="block text-center text-[11px] text-[#8a93a5]">파트너의 고객사</span><div v-for="c in ['A', 'B', 'C']" :key="c" class="flex items-center gap-[8px] rounded-[12px] border border-[#e6eaf1] bg-white px-[10px] py-[9px] r23-lift"><span class="grid size-[22px] place-items-center rounded-full bg-[#eaf0ff] text-[11px] font-bold text-primary">{{ c }}</span><b class="text-[11px]">{{ c }} COMPANY</b></div></div>
      <div class="absolute top-[150px] left-[96px] w-[28px] border-t-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[126px] left-[84px] rounded-[6px] bg-white px-[4px] text-[10px] font-semibold text-primary">공급단가</span>
      <div class="absolute top-[180px] left-[336px] w-[56px] border-t-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[156px] left-[338px] rounded-[6px] bg-white px-[4px] text-[10px] font-semibold text-primary">판매단가</span>
      <div class="absolute top-[236px] left-[46px] h-[92px] w-0 border-l-2 border-dashed border-[#c9d6f7]" /><div class="absolute top-[328px] left-[46px] w-[414px] border-t-2 border-dashed border-[#c9d6f7]" /><div class="absolute top-[282px] left-[460px] h-[46px] w-0 border-l-2 border-dashed border-[#c9d6f7]" />
      <span class="absolute top-[316px] left-[200px] rounded-full border border-[#e6eaf1] bg-white px-[10px] py-[3px] text-[11px] font-semibold text-[#4a5365]">이용료 결제</span>
      <div class="absolute top-[246px] left-[62px] w-[72px] border-t-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[256px] left-[54px] rounded-full bg-[#eaf0ff] px-[10px] py-[3px] text-[11px] font-semibold text-primary">판매수익 정산</span>
      <span class="absolute bottom-[38px] left-1/2 -translate-x-1/2 text-[13px] font-semibold whitespace-nowrap text-[#4a5365]">고객의 서비스 이용을 새로운 판매수익으로</span>
    </template>

    <!-- ===== 2-6 Hero: 바로빌 API → SI·외주 개발사(파트너) → 회원사 A · B · C ===== -->
    <template v-else-if="kind === 'si-hero'">
      <div class="absolute top-[104px] left-[6px] w-[176px] rounded-[18px] border border-[#e6eaf1] bg-white p-[12px] r23-lift">
        <div class="flex items-center gap-[8px]"><span class="r23-ic grid size-[28px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-code" class="size-[15px]" /></span><b class="text-[13px]">바로빌 API</b></div>
        <span class="mt-[4px] block text-[10px] text-[#8a93a5]">연동 기능</span>
        <div class="mt-[8px] space-y-[5px]"><div v-for="f in [['i-tabler-file-invoice', '세금계산서·현금영수증'], ['i-tabler-credit-card', '계좌·카드 조회'], ['i-tabler-home', '홈택스 매입매출조회'], ['i-tabler-message-2', '문자·알림톡·팩스']]" :key="f[1]" class="flex items-center gap-[6px] rounded-[8px] bg-[#f5f7fb] px-[7px] py-[5px]"><UIcon :name="f[0]" class="size-[13px] shrink-0 text-primary" /><span class="text-[10.5px] whitespace-nowrap text-[#2b3445]">{{ f[1] }}</span></div></div>
        <span class="mt-[8px] block text-[9px] font-bold tracking-[0.06em] text-primary">BAROBILL API</span>
      </div>
      <div class="absolute top-[146px] left-[204px] w-[150px] rounded-[18px] border border-[#d6e2ff] bg-white p-[12px] r23-lift ring-2 ring-[#eaf0ff]">
        <div class="flex items-center gap-[8px]"><span class="r23-ic grid size-[28px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-code-dots" class="size-[15px]" /></span><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[6px] py-[1px] text-[10px] font-semibold text-primary">파트너</span></div>
        <b class="mt-[8px] block text-[13px]">SI·외주 개발사</b><span class="text-[10px] text-[#6b7487]">고객사 시스템 구축</span>
        <div class="mt-[8px] flex items-center gap-[5px] text-[10px]"><span class="text-[#8a93a5]">인증키</span><span class="rounded-[5px] bg-[#f1f3f7] px-[5px] font-semibold text-[#4a5365]">테스트</span><span class="rounded-[5px] bg-[#eaf0ff] px-[5px] font-semibold text-primary">운영</span></div>
        <div class="mt-[6px] flex items-center gap-[5px] text-[10px] font-semibold text-primary"><i class="size-[6px] rounded-full bg-primary" />회원사 3곳 연결됨</div>
      </div>
      <i class="absolute top-[210px] left-[182px] w-[22px] border-t-2 border-dashed border-[#9db6ff]" />
      <i class="absolute top-[210px] left-[354px] w-[42px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-[102px] left-[396px] h-[220px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <span class="absolute top-[199px] left-[346px] rounded-full bg-[#eaf0ff] px-[6px] py-[2px] text-[9.5px] font-semibold whitespace-nowrap text-primary">회원사 연결</span>
      <div v-for="(m, i) in [['A', 'ERP·회계', 'i-tabler-file-analytics', ['세금계산서', '계좌 조회']], ['B', '커머스·정산', 'i-tabler-shopping-cart', ['현금영수증', '알림톡']], ['C', '맞춤형 업무', 'i-tabler-adjustments', ['홈택스 조회', '팩스']]]" :key="m[0] as string" class="absolute right-[6px] w-[164px] rounded-[16px] border border-[#e6eaf1] bg-white p-[11px] r23-lift" :style="{ top: 64 + i * 98 + 'px' }">
        <div class="flex items-center gap-[8px]"><span class="grid size-[28px] place-items-center rounded-[8px] bg-[#eaf0ff] text-primary"><UIcon :name="m[2] as string" class="size-[15px]" /></span><div><b class="block text-[12px]">회원사 {{ m[0] }}</b><span class="text-[10px] text-[#6b7487]">{{ m[1] }}</span></div></div>
        <div class="mt-[8px] flex gap-[5px]"><span v-for="t in (m[3] as readonly string[])" :key="t" class="rounded-[5px] bg-[#f1f3f7] px-[6px] py-[1px] text-[10px] font-medium text-[#4a5365]">{{ t }}</span></div>
      </div>
      <span class="absolute bottom-[22px] left-1/2 -translate-x-1/2 text-[12px] font-semibold whitespace-nowrap text-[#6b7487]">검증된 API를 활용한 효율적인 프로젝트 구축</span>
    </template>
    <!-- 1-13 구축형 Hero: 고객사 내부망(점선 경계) 안 ERP → 자사 서버 발행 모듈 → 국세청 직접 전송 (REF-173·174 축소판) -->
    <template v-else-if="kind === 'onprem-hero'">
      <div class="absolute top-[22px] bottom-[22px] left-[22px] w-[372px] rounded-[24px] border-2 border-dashed border-[#bcd0ff] bg-[#f7f9ff]/70" />
      <span class="absolute top-[34px] left-[38px] flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[4px] text-[12px] font-semibold text-primary ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-lock" class="size-[13px]" />고객사 내부망</span>
      <div class="absolute top-[72px] left-[46px] w-[324px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[8px] border-b border-[#eef1f5] px-[14px] py-[10px]"><span class="grid size-[24px] place-items-center rounded-[7px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[13px]" /></span><b class="text-[14px]">ERP</b><span class="text-[11px] text-[#8a93a5]">주문·정산</span></div>
        <div class="space-y-[7px] px-[14px] py-[10px]"><div v-for="r in [['가나상사', '1,320,000'], ['다온물산', '2,480,000']]" :key="r[0]" class="flex items-center text-[12px]"><span class="text-[#4a5365]">{{ r[0] }}</span><span class="ml-auto font-mono text-[#4a5365]">{{ r[1] }}</span><span class="ml-[10px] rounded-[5px] bg-[#eaf0ff] px-[6px] text-[10.5px] font-semibold text-primary">발행</span></div></div>
      </div>
      <i class="absolute top-[178px] left-[208px] h-[24px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <div class="absolute top-[204px] left-[46px] w-[324px] rounded-[18px] border border-[#d6e2ff] bg-white p-[14px] r23-lift ring-2 ring-[#eaf0ff]">
        <div class="flex items-center gap-[10px]"><span class="r23-ic grid size-[38px] place-items-center rounded-[11px] text-white"><UIcon name="i-tabler-server-2" class="size-[20px]" /></span><div><b class="block text-[15px] leading-[1.25]">자사 서버</b><span class="text-[12px] text-[#6b7487]">전자세금계산서 발행 모듈</span></div><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[8px] py-[2px] text-[11px] font-semibold text-primary">구축형</span></div>
        <div class="mt-[12px] flex gap-[6px]"><span v-for="t in ['발행', '국세청 전송', '데이터 보관']" :key="t" class="flex items-center gap-[4px] rounded-[7px] bg-[#f5f7fb] px-[8px] py-[4px] text-[11.5px] font-medium text-[#2b3445]"><UIcon name="i-tabler-check" class="size-[12px] text-primary" />{{ t }}</span></div>
      </div>
      <i class="absolute top-[262px] left-[370px] w-[86px] border-t-2 border-dashed border-[#9db6ff]" />
      <span class="absolute top-[272px] left-[384px] rounded-full bg-white px-[8px] py-[1px] text-[11px] font-semibold text-primary ring-1 ring-[#d6e2ff]">직접 전송</span>
      <div class="absolute top-[200px] right-[26px] grid w-[118px] justify-items-center rounded-[20px] border border-[#e6eaf1] bg-white py-[16px] r23-lift"><span class="grid size-[46px] place-items-center rounded-[14px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-building-bank" class="size-[24px]" /></span><b class="mt-[8px] text-[14px]">국세청</b><span class="text-[11px] text-[#6b7487]">전자세금계산서</span></div>
      <div class="absolute top-[60px] right-[12px] flex items-center gap-[8px] rounded-[14px] border border-[#e6eaf1] bg-white px-[12px] py-[9px] r23-lift"><span class="grid size-[26px] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[14px] [&_path]:stroke-[3]" /></span><div><b class="block text-[12.5px] leading-[1.3]">국세청 전송 완료</b><span class="text-[11px] text-[#6b7487]">발행 데이터는 내부에 보관</span></div></div>
    </template>
    <!-- 1-13 02 구성도(가로 592×380): 내부망 안 자사 시스템 → 자사 서버(발행 모듈 · 전송엔진 · 수집 모듈 선택) / 밖 국세청 · 홈택스 / 바로빌은 점선 작은 상자 -->
    <template v-else-if="kind === 'onprem-diagram'">
      <div class="absolute top-[16px] bottom-[16px] left-[16px] w-[360px] rounded-[24px] border-2 border-dashed border-[#bcd0ff] bg-[#f7f9ff]/70" />
      <span class="absolute top-[28px] left-[32px] flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[3px] text-[11.5px] font-semibold text-primary ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-lock" class="size-[12px]" />고객사 내부망</span>
      <div class="flex items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[14px] py-[11px] r23-lift" :class="'absolute top-[62px] left-[40px] w-[312px]'"><span class="grid size-[30px] place-items-center rounded-[9px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[16px]" /></span><div class="leading-[1.25]"><b class="block text-[13.5px]">자사 시스템</b><span class="text-[11px] text-[#6b7487]">ERP · 주문 · 정산</span></div></div>
      <i class="absolute top-[120px] left-[196px] h-[22px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <div class="rounded-[18px] border border-[#d6e2ff] bg-white r23-lift ring-2 ring-[#eaf0ff]" :class="'absolute top-[144px] left-[40px] w-[312px]'">
        <div class="flex items-center gap-[8px] border-b border-[#eef1f5] px-[14px] py-[9px]"><span class="r23-ic grid size-[26px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-server-2" class="size-[14px]" /></span><b class="text-[13.5px]">자사 서버</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[7px] py-[1px] text-[10.5px] font-semibold text-primary">구축형</span></div>
        <div v-for="m in opMods" :key="m.n" class="flex h-[46px] items-center gap-[10px] px-[14px]" :class="m.opt ? 'opacity-60' : ''"><span class="grid size-[28px] shrink-0 place-items-center rounded-[8px] bg-[#eaf0ff] text-primary"><UIcon :name="m.ic" class="size-[15px]" /></span><div class="leading-[1.25]"><b class="block text-[13px]">{{ m.n }}</b><span class="text-[11px] text-[#6b7487]">{{ m.s }}</span></div><span v-if="m.opt" class="ml-auto rounded-[6px] border border-[#d5dae3] px-[6px] text-[10.5px] text-[#6b7487]">선택</span></div>
      </div>
      <svg viewBox="0 0 592 380" class="absolute inset-0 size-full" fill="none" aria-hidden="true"><g stroke="#7fa0ff" stroke-width="2" stroke-dasharray="4 4"><path d="M352 257 H392 V150 H426" /><path d="M432 282 H408 V303 H358" /><path d="M376 46 H398" stroke="#c9d0dc" /></g><path d="M426 145 l8 5 -8 5" fill="#7fa0ff" /><path d="M360 298 l-8 5 8 5" fill="#7fa0ff" /></svg>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[98px] left-[434px] w-[146px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-building-bank" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">국세청</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">①</b>전자세금계산서 전송</span></div>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[230px] left-[434px] w-[146px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-home" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">홈택스</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">②</b>매입·매출 수집</span></div>
      <div class="flex items-center gap-[8px] rounded-[14px] border border-dashed border-[#c9d0dc] bg-white px-[12px] py-[8px]" :class="'absolute top-[24px] left-[398px] w-[182px]'"><span class="r23-ic grid size-[24px] place-items-center rounded-[7px] text-white"><UIcon name="i-tabler-code" class="size-[13px]" /></span><div class="leading-[1.25]"><b class="block text-[12px]">바로빌</b><span class="text-[10.5px] whitespace-nowrap text-[#6b7487]">모듈 공급 · 유지보수 지원</span></div></div>
    </template>
    <template v-else-if="kind === 'onprem-diagram-s'">
      <div class="absolute top-[16px] bottom-[16px] left-[16px] w-[300px] rounded-[24px] border-2 border-dashed border-[#bcd0ff] bg-[#f7f9ff]/70" />
      <span class="absolute top-[28px] left-[32px] flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[3px] text-[11.5px] font-semibold text-primary ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-lock" class="size-[12px]" />고객사 내부망</span>
      <div class="flex items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[14px] py-[11px] r23-lift" :class="'absolute top-[62px] left-[32px] w-[268px]'"><span class="grid size-[30px] place-items-center rounded-[9px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[16px]" /></span><div class="leading-[1.25]"><b class="block text-[13.5px]">자사 시스템</b><span class="text-[11px] text-[#6b7487]">ERP · 주문 · 정산</span></div></div>
      <i class="absolute top-[120px] left-[166px] h-[22px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <div class="rounded-[18px] border border-[#d6e2ff] bg-white r23-lift ring-2 ring-[#eaf0ff]" :class="'absolute top-[144px] left-[32px] w-[268px]'">
        <div class="flex items-center gap-[8px] border-b border-[#eef1f5] px-[14px] py-[9px]"><span class="r23-ic grid size-[26px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-server-2" class="size-[14px]" /></span><b class="text-[13.5px]">자사 서버</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[7px] py-[1px] text-[10.5px] font-semibold text-primary">구축형</span></div>
        <div v-for="m in opMods" :key="m.n" class="flex h-[46px] items-center gap-[10px] px-[14px]" :class="m.opt ? 'opacity-60' : ''"><span class="grid size-[28px] shrink-0 place-items-center rounded-[8px] bg-[#eaf0ff] text-primary"><UIcon :name="m.ic" class="size-[15px]" /></span><div class="leading-[1.25]"><b class="block text-[13px]">{{ m.n }}</b><span class="text-[11px] text-[#6b7487]">{{ m.s }}</span></div><span v-if="m.opt" class="ml-auto rounded-[6px] border border-[#d5dae3] px-[6px] text-[10.5px] text-[#6b7487]">선택</span></div>
      </div>
      <svg viewBox="0 0 488 380" class="absolute inset-0 size-full" fill="none" aria-hidden="true"><g stroke="#7fa0ff" stroke-width="2" stroke-dasharray="4 4"><path d="M300 257 H322 V150 H338" /><path d="M344 282 H330 V303 H306" /><path d="M316 46 H334" stroke="#c9d0dc" /></g><path d="M338 145 l8 5 -8 5" fill="#7fa0ff" /><path d="M308 298 l-8 5 8 5" fill="#7fa0ff" /></svg>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[98px] left-[346px] w-[128px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-building-bank" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">국세청</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">①</b>세금계산서 전송</span></div>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[230px] left-[346px] w-[128px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-home" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">홈택스</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">②</b>매입·매출 수집</span></div>
      <div class="flex items-center gap-[8px] rounded-[14px] border border-dashed border-[#c9d0dc] bg-white px-[12px] py-[8px]" :class="'absolute top-[18px] left-[334px] w-[144px]'"><span class="r23-ic grid size-[24px] place-items-center rounded-[7px] text-white"><UIcon name="i-tabler-code" class="size-[13px]" /></span><div class="leading-[1.25]"><b class="block text-[12px]">바로빌</b><span class="block text-[10.5px] whitespace-nowrap text-[#6b7487]">모듈 공급 ·</span><span class="block text-[10.5px] whitespace-nowrap text-[#6b7487]">유지보수 지원</span></div></div>
    </template>
    <!-- 1-13 02 구성도(세로 343×540, 1024 미만): 위 내부망 → 아래 국세청 · 홈택스 -->
    <template v-else-if="kind === 'onprem-diagram-m'">
      <div class="absolute top-[12px] right-[12px] left-[12px] h-[338px] rounded-[22px] border-2 border-dashed border-[#bcd0ff] bg-[#f7f9ff]/70" />
      <span class="absolute top-[24px] left-[26px] flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[3px] text-[11.5px] font-semibold text-primary ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-lock" class="size-[12px]" />고객사 내부망</span>
      <div class="flex items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[14px] py-[11px] r23-lift" :class="'absolute top-[58px] left-[30px] right-[30px]'"><span class="grid size-[30px] place-items-center rounded-[9px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[16px]" /></span><div class="leading-[1.25]"><b class="block text-[13.5px]">자사 시스템</b><span class="text-[11px] text-[#6b7487]">ERP · 주문 · 정산</span></div></div>
      <i class="absolute top-[116px] left-1/2 h-[20px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <div class="rounded-[18px] border border-[#d6e2ff] bg-white r23-lift ring-2 ring-[#eaf0ff]" :class="'absolute top-[138px] left-[30px] right-[30px]'">
        <div class="flex items-center gap-[8px] border-b border-[#eef1f5] px-[14px] py-[9px]"><span class="r23-ic grid size-[26px] place-items-center rounded-[8px] text-white"><UIcon name="i-tabler-server-2" class="size-[14px]" /></span><b class="text-[13.5px]">자사 서버</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[7px] py-[1px] text-[10.5px] font-semibold text-primary">구축형</span></div>
        <div v-for="m in opMods" :key="m.n" class="flex h-[46px] items-center gap-[10px] px-[14px]" :class="m.opt ? 'opacity-60' : ''"><span class="grid size-[28px] shrink-0 place-items-center rounded-[8px] bg-[#eaf0ff] text-primary"><UIcon :name="m.ic" class="size-[15px]" /></span><div class="leading-[1.25]"><b class="block text-[13px]">{{ m.n }}</b><span class="text-[11px] text-[#6b7487]">{{ m.s }}</span></div><span v-if="m.opt" class="ml-auto rounded-[6px] border border-[#d5dae3] px-[6px] text-[10.5px] text-[#6b7487]">선택</span></div>
      </div>
      <svg viewBox="0 0 343 580" class="absolute inset-0 size-full" fill="none" aria-hidden="true"><g stroke="#7fa0ff" stroke-width="2" stroke-dasharray="4 4"><path d="M95 334 V376" /><path d="M248 376 V334" /></g><path d="M90 372 l5 8 5 -8" fill="#7fa0ff" /><path d="M243 338 l5 -8 5 8" fill="#7fa0ff" /></svg>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[382px] left-[12px] w-[154px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-building-bank" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">국세청</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">①</b>세금계산서 전송</span></div>
      <div class="grid justify-items-center rounded-[18px] border border-[#e6eaf1] bg-white px-[10px] py-[14px] text-center r23-lift" :class="'absolute top-[382px] right-[12px] w-[154px]'"><span class="grid size-[36px] place-items-center rounded-[11px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-home" class="size-[19px]" /></span><b class="mt-[7px] block text-[14px] leading-[1.3]">홈택스</b><span class="text-[11px] whitespace-nowrap text-[#6b7487]"><b class="mr-[3px] text-primary">②</b>매입·매출 수집</span></div>
      <div class="flex items-center gap-[8px] rounded-[14px] border border-dashed border-[#c9d0dc] bg-white px-[12px] py-[8px]" :class="'absolute bottom-[14px] left-1/2 -translate-x-1/2 w-[190px]'"><span class="r23-ic grid size-[24px] place-items-center rounded-[7px] text-white"><UIcon name="i-tabler-code" class="size-[13px]" /></span><div class="leading-[1.25]"><b class="block text-[12px]">바로빌</b><span class="text-[10.5px] whitespace-nowrap text-[#6b7487]">모듈 공급 · 유지보수 지원</span></div></div>
    </template>
    <!-- 2-1 넓은 Hero: 바로빌 가운데 · 위 홈택스 · 왼쪽 계좌 묶음 · 오른쪽 카드 묶음 (REF-128) -->
    <!-- 2-1 Hero 모션 시안 v3 (레퍼런스: 한 화면에 시선을 모으고 주변 말풍선이 차례로 떠오르는 구성) — 가운데 회계 시스템 하나가 주인공, 홈택스(위)·계좌(왼쪽)·카드(오른쪽)는 가벼운 말풍선 -->
    <template v-else-if="kind === 'hub-wide-v3'">
      <i class="absolute top-1/2 left-1/2 h-[440px] w-[820px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(41,98,255,0.18),rgba(91,139,255,0.07)_55%,transparent)]" />
      <div class="absolute top-[112px] left-1/2 w-[420px] -translate-x-1/2 overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_30px_60px_-28px_rgba(30,60,140,0.38),0_4px_12px_-4px_rgba(30,41,59,0.08)]">
        <div class="flex items-center gap-[6px] border-b border-[#eef1f5] px-[18px] py-[12px]"><i v-for="n in 3" :key="n" class="size-[9px] rounded-full bg-[#e3e7ee]" /><span class="ml-[8px] text-[12px] text-[#8a93a5]">우리 회사 회계 시스템</span></div>
        <div class="flex items-center px-[20px] pt-[14px] pb-[8px]"><b class="text-[17px]">오늘 수집된 내역</b><span class="ml-auto flex items-center gap-[6px] rounded-full bg-[#eaf0ff] px-[10px] py-[3px] text-[12px] font-semibold text-primary"><i class="r23-pulse size-[7px] rounded-full bg-primary" />자동 수집 중</span></div>
        <div class="px-[12px] pb-[8px]">
          <div v-for="(r, i) in hubRows" :key="i" class="r23-row flex items-center gap-[10px] rounded-[10px] border-t px-[8px] py-[7px] text-[13px]" :class="i === 1 ? 'border-transparent bg-[#f0f4ff] ring-1 ring-[#d6e1ff]' : 'border-[#f1f3f7]'" :style="{ '--d': (0.6 + i * 0.55) + 's' }">
            <span class="flex w-[64px] shrink-0 items-center gap-[4px] rounded-[7px] bg-[#e8eeff] px-[7px] py-[2px] text-[11px] font-semibold text-primary"><UIcon :name="r[1]" class="size-[13px]" />{{ r[0] }}</span>
            <span class="w-[96px] shrink-0 font-semibold text-[#2b3445]">{{ r[2] }}</span><span class="truncate text-[#8a93a5]">{{ r[3] }}</span>
            <b class="ml-auto tabular-nums" :class="r[4].startsWith('+') ? 'text-primary' : 'text-[#1f2633]'">{{ r[4] }}</b>
          </div>
        </div>
        <div class="flex items-center gap-[8px] border-t border-[#eef1f5] bg-[#fafbfd] px-[20px] py-[10px] font-mono text-[11px] text-[#6b7487]"><i class="size-[6px] rounded-full bg-primary" />BAROBILL API<span class="ml-auto rounded-[5px] bg-[#eaf0ff] px-[6px] text-primary">200 OK</span></div>
      </div>
      <svg class="absolute inset-0" width="1120" height="467" viewBox="0 0 1120 467" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="r23g-t" gradientUnits="userSpaceOnUse" x1="560" y1="76" x2="560" y2="112"><stop offset="0" stop-color="#2962ff" stop-opacity=".25" /><stop offset="1" stop-color="#2962ff" /></linearGradient>
          <linearGradient id="r23g-l" gradientUnits="userSpaceOnUse" x1="282" y1="0" x2="350" y2="0"><stop offset="0" stop-color="#2962ff" stop-opacity=".25" /><stop offset="1" stop-color="#2962ff" /></linearGradient>
          <linearGradient id="r23g-r" gradientUnits="userSpaceOnUse" x1="852" y1="0" x2="770" y2="0"><stop offset="0" stop-color="#2962ff" stop-opacity=".25" /><stop offset="1" stop-color="#2962ff" /></linearGradient>
        </defs>
        <path v-for="c in hubLinks" :key="c.id" :d="c.d" :stroke="`url(#r23g-${c.id})`" stroke-width="2.5" stroke-linecap="round" class="r23-pop" :style="{ '--d': (0.2 + c.n * 0.55) + 's' }" />
        <circle v-for="c in hubLinks" :key="'e' + c.id" :cx="c.end[0]" :cy="c.end[1]" r="5" fill="#2962ff" stroke="#fff" stroke-width="2.5" class="r23-pop" :style="{ '--d': (0.2 + c.n * 0.55) + 's' }" />
        <circle v-for="c in hubLinks" :key="'m' + c.id" r="4" fill="#2962ff" class="r23-flow" :style="{ offsetPath: `path('${c.d}')`, '--d': (0.2 + c.n * 0.55) + 's' }" />
      </svg>
      <div v-for="b in hubSrc" :key="b.t" class="r23-pop absolute flex items-center gap-[12px] rounded-[20px] border border-[#dbe4ff] bg-white py-[12px] pr-[16px] pl-[12px] shadow-[0_20px_40px_-20px_rgba(30,60,140,0.45),0_2px_6px_-2px_rgba(30,41,59,0.08)]" :class="b.pos" :style="{ '--d': (0.2 + b.d * 0.55) + 's' }">
        <span class="r23-ic grid size-[44px] shrink-0 place-items-center rounded-[13px] text-white"><UIcon :name="b.ic" class="size-[22px]" /></span>
        <div class="min-w-0"><span class="block text-[12px] font-semibold text-primary">{{ b.t }}</span><b class="block text-[15px] leading-[1.35] whitespace-nowrap">{{ b.s }}</b></div>
        <span class="ml-auto rounded-full bg-primary px-[8px] py-[2px] text-[11px] font-bold text-white tabular-nums">{{ b.n }}</span>
      </div>
    </template>
    <!-- 2-1 Hero 고도화 시안(1-1 히어로와 같은 깊이감): 가운데 API 코드 창 + 홈택스(위)·계좌(왼쪽)·카드(오른쪽) 결과 카드 겹침 -->
    <template v-else-if="kind === 'hub-wide-v2' || kind === 'hub-wide-v2m'">
      <div class="absolute top-[92px] left-[350px] w-[420px] overflow-hidden rounded-[22px] bg-[#111a2e] shadow-[0_24px_48px_-20px_rgba(16,24,40,0.55)]">
        <div class="flex items-center gap-[7px] border-b border-white/8 px-[18px] py-[13px]"><i v-for="n in 3" :key="n" class="size-[10px] rounded-full bg-white/18" /><span class="ml-[10px] font-mono text-[13px] tracking-[0.04em] text-white/75">BAROBILL API</span><span class="ml-auto rounded-full bg-[#163d3a] px-[10px] py-[2px] font-mono text-[12px] text-[#5fe0c1]">200 OK</span></div>
        <div class="space-y-[7px] pt-[16px] pr-[40px] pb-[26px] pl-[60px] font-mono text-[15px] leading-[1.5] text-white/80">
          <div :class="{ 'r23-row': mo }" :style="md(1.90)"><span class="font-bold text-[#7ea2ff]">수집</span>(홈택스 · 계좌 · 카드, {</div>
          <div :class="{ 'r23-row': mo }" :style="md(2.25)" class="pl-[18px]">사업자: <span class="text-[#5fe0c1]">"(주)바로상사"</span></div>
          <div :class="{ 'r23-row': mo }" :style="md(2.60)" class="pl-[18px]">주기: <span class="text-[#c7b3ff]">"매일"</span></div>
          <div :class="{ 'r23-row': mo }" :style="md(2.95)">})</div>
          <div :class="{ 'r23-row': mo }" :style="md(3.30)" class="text-[#9db6ff]">→ 한 번에 수집 완료</div>
        </div>
      </div>
      <div class="absolute top-[22px] left-1/2 flex w-[300px] -translate-x-1/2 items-center gap-[12px] rounded-[20px] border border-[#e6eaf1] bg-white px-[18px] py-[14px] r23-lift" :class="{ 'r23-pop': mo }" :style="md(0.2)">
        <span class="grid size-[44px] place-items-center rounded-[12px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-file-invoice" class="size-[22px]" /></span>
        <div><b class="block text-[17px] leading-[1.3]">홈택스</b><span class="text-[13px] text-[#6b7487]">매출·매입 세금계산서</span></div>
        <span class="ml-auto grid size-[26px] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[15px] [&_path]:stroke-[3]" /></span>
      </div>
      <div v-for="(g, k) in [{ t: '계좌', s: '입출금 내역', ic: 'i-tabler-building-bank', x: 'left-[30px]', rows: [['입금', '3/14', '+1,200,000'], ['출금', '3/14', '-350,000'], ['입금', '3/13', '+88,000']] }, { t: '카드', s: '승인 내역', ic: 'i-tabler-credit-card', x: 'right-[30px]', rows: [['승인', '3/14', '48,000'], ['승인', '3/14', '126,500'], ['승인', '3/13', '9,900']] }]" :key="k" class="absolute top-[176px] w-[340px] rounded-[22px] border border-[#e6eaf1] bg-white r23-lift" :class="[g.x, { 'r23-pop': mo }]" :style="md(0.6 + k * 0.4)">
        <div class="flex items-center gap-[12px] border-b border-[#eef1f5] px-[20px] py-[16px]"><span class="r23-ic grid size-[40px] place-items-center rounded-[11px] text-white"><UIcon :name="g.ic" class="size-[20px]" /></span><div><b class="block text-[17px] leading-[1.3]">{{ g.t }}</b><span class="text-[13px] text-[#6b7487]">{{ g.s }}</span></div><span class="ml-auto rounded-full bg-[#eaf0ff] px-[10px] py-[3px] text-[12px] font-semibold text-primary">자동 수집</span></div>
        <div class="px-[20px] py-[10px]"><div v-for="(r, i) in g.rows" :key="i" class="flex items-center py-[7px] text-[14px]" :class="[i ? 'border-t border-[#f1f3f7]' : '', { 'r23-row': mo }]" :style="md(0.8 + k * 0.4 + i * 0.2)"><span class="w-[44px] font-semibold text-[#4a5365]">{{ r[0] }}</span><span class="text-[#8a93a5]">{{ r[1] }}</span><b class="ml-auto tabular-nums" :class="r[2].startsWith('+') ? 'text-primary' : 'text-[#1f2633]'">{{ r[2] }}원</b></div></div>
      </div>
      <div class="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 items-center gap-[10px] rounded-full bg-primary px-[18px] py-[10px] text-white shadow-[0_10px_20px_-10px_rgba(41,98,255,0.7)]" :class="{ 'r23-pop': mo }" :style="md(3.8)"><UIcon name="i-tabler-circle-check" class="size-[18px]" /><b class="text-[14px] whitespace-nowrap">3곳 데이터 수집 완료</b></div>
    </template>
    <template v-else-if="kind === 'hub-wide'">
      <div class="absolute inset-x-[10px] top-[12px] grid grid-cols-12 gap-[16px]"><i v-for="c in wideGrid" :key="c.k" class="aspect-square rounded-[18px] bg-[#f3f5f9]" :style="{ opacity: c.o * 0.75 }" /></div>
      <div class="absolute top-[26px] left-1/2 flex h-[76px] w-[188px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[20px] border border-[#e6eaf1] bg-white r23-lift"><span class="grid size-[36px] place-items-center rounded-[10px] bg-[#eaf0ff] text-primary"><UIcon name="i-tabler-home" class="size-[19px]" /></span><b class="text-[17px]">홈택스</b></div>
      <div class="absolute top-[178px] left-1/2 grid size-[136px] -translate-x-1/2 place-items-center rounded-[32px] border border-[#e6eaf1] bg-white r23-lift outline-2 outline-offset-[8px] outline-[#bcd0ff] outline-dashed"><span class="r23-ic grid size-[78px] place-items-center rounded-[22px] text-white"><UIcon name="i-tabler-code" class="size-[38px]" /></span></div>
      <span class="absolute top-[336px] left-1/2 -translate-x-1/2 text-[13px] font-bold tracking-[0.08em] text-primary">BAROBILL API</span>
      <i class="absolute top-[106px] left-1/2 h-[62px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <i class="absolute top-[246px] left-[340px] w-[134px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-[246px] right-[340px] w-[134px] border-t-2 border-dashed border-[#9db6ff]" />
      <div v-for="(g, k) in [{ t: '계좌', s: '입출금 내역', ic: 'i-tabler-building-bank', x: 'left-[150px]' }, { t: '카드', s: '승인·매입 내역', ic: 'i-tabler-credit-card', x: 'right-[150px]' }]" :key="k" class="absolute top-[150px] w-[186px] rounded-[24px] border border-[#e6eaf1] bg-white p-[14px] r23-lift" :class="g.x">
        <div class="grid grid-cols-2 gap-[10px]"><span v-for="n in 4" :key="n" class="grid aspect-square place-items-center rounded-[14px]" :class="n === 4 ? 'border-2 border-dashed border-[#c9d6f7] bg-[#f7f9ff] text-[#9db6ff]' : n === 1 ? 'r23-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon :name="n === 4 ? 'i-tabler-plus' : g.ic" class="size-[22px]" /></span></div>
        <div class="mt-[12px] text-center"><b class="block text-[15px]">{{ g.t }}</b><span class="text-[12px] text-[#6b7487]">{{ g.s }}</span></div>
      </div>
      <div class="absolute bottom-[26px] left-1/2 flex -translate-x-1/2 items-center gap-[10px] rounded-full border border-[#e6eaf1] bg-white px-[16px] py-[8px] r23-lift"><i class="size-[8px] rounded-full bg-primary" /><b class="text-[13px] whitespace-nowrap">홈택스·계좌·카드 데이터를 한 번에 수집</b></div>
    </template>
    <!-- ===== 넓은 Hero(12:5 · 1120×467) — 2-1~2-6 가운데 정렬 Hero 공통 ===== -->
    <template v-else-if="kind === 'issue-wide'">
      <div class="absolute inset-x-[10px] top-[12px] grid grid-cols-12 gap-[16px]"><i v-for="c in wideGrid" :key="c.k" class="aspect-square rounded-[18px] bg-[#f3f5f9]" :style="{ opacity: c.o * 0.8 }" /></div>
      <div class="absolute top-1/2 left-1/2 grid size-[124px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[30px] border border-[#e6eaf1] bg-white r23-lift"><span class="r23-ic grid size-[72px] place-items-center rounded-[20px] text-white"><UIcon name="i-tabler-code" class="size-[36px]" /></span></div>
      <span class="absolute top-[calc(50%+76px)] left-1/2 -translate-x-1/2 text-[13px] font-bold tracking-[0.08em] text-primary">BAROBILL API</span>
      <i class="absolute top-1/2 left-[400px] w-[86px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-1/2 right-[400px] w-[86px] border-t-2 border-dashed border-[#9db6ff]" />
      <div v-for="(c, k) in [{ t: '세금계산서', ic: 'i-tabler-file-invoice', x: 'left-[180px]', s: '발행 · 국세청 전송' }, { t: '현금영수증', ic: 'i-tabler-receipt', x: 'right-[180px]', s: '발급 · 다음 날 전송' }]" :key="k" class="absolute top-1/2 w-[220px] -translate-y-1/2 rounded-[24px] border border-[#e6eaf1] bg-white p-[16px] r23-lift" :class="c.x">
        <div class="rounded-[16px] bg-[#f5f7fb] p-[14px]">
          <template v-if="k === 0"><div class="mb-[10px] flex gap-[6px]"><i class="h-[7px] w-[54px] rounded bg-[#c9d6f7]" /><i class="ml-auto h-[7px] w-[30px] rounded bg-[#e1e6ef]" /></div><div class="grid grid-cols-2 gap-[6px]"><i v-for="n in 6" :key="n" class="h-[15px] rounded-[5px] bg-white ring-1 ring-[#e6eaf1]" /></div><div class="mt-[8px] space-y-[5px]"><i class="block h-[6px] w-full rounded bg-[#e1e6ef]" /><i class="block h-[6px] w-[70%] rounded bg-[#e1e6ef]" /></div></template>
          <template v-else><div class="mx-auto w-[118px] rounded-[10px] bg-white px-[12px] py-[10px] ring-1 ring-[#e6eaf1]"><i class="mx-auto block h-[7px] w-[56px] rounded bg-[#c9d6f7]" /><i v-for="n in 4" :key="n" class="mt-[6px] block h-[5px] rounded bg-[#e1e6ef]" :style="{ width: [100, 80, 90, 60][n - 1] + '%' }" /><i class="mt-[8px] block h-[7px] w-[50%] rounded bg-[#9db6ff]" /></div></template>
        </div>
        <div class="mt-[14px] flex items-center gap-[12px]"><span class="r23-ic grid size-[40px] shrink-0 place-items-center rounded-[12px] text-white"><UIcon :name="c.ic" class="size-[20px]" /></span><div><b class="block text-[17px] leading-[1.25]">{{ c.t }}</b><span class="text-[12px] text-[#6b7487]">{{ c.s }}</span></div></div>
      </div>
    </template>

    <template v-else-if="kind === 'settle-wide'">
      <div class="absolute inset-x-[10px] top-[10px] bottom-[10px] grid grid-cols-12 grid-rows-5 gap-[14px]">
        <i v-for="c in settleCells" :key="c.k" class="rounded-[16px] bg-[#f3f5f9]" :style="{ gridColumn: c.x, gridRow: c.y, opacity: c.o * 0.85 }" />
        <div v-for="(b, k) in bankW" :key="'b' + k" class="grid place-items-center rounded-[16px] border border-[#e6eaf1] bg-white r23-lift" :style="{ gridColumn: b[0], gridRow: b[1] }"><span class="grid size-[36px] place-items-center rounded-[11px]" :class="k === 0 ? 'r23-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon name="i-tabler-building-bank" class="size-[19px]" /></span></div>
        <div class="relative grid place-items-center rounded-[26px] border-2 border-dashed border-[#bcd0ff] bg-white r23-lift" style="grid-column: 6 / span 2; grid-row: 2 / span 3"><span class="r23-ic grid size-[70px] place-items-center rounded-[20px] text-white"><UIcon name="i-tabler-code" class="size-[34px]" /></span><span class="absolute bottom-[16px] text-[12px] font-bold tracking-[0.08em] text-primary">BAROBILL API</span></div>
      </div>
      <div class="absolute right-[120px] bottom-[34px] flex items-center gap-[10px] rounded-[16px] border border-[#e6eaf1] bg-white px-[16px] py-[11px] r23-lift"><span class="grid size-[32px] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[17px] [&_path]:stroke-[3]" /></span><div><b class="block text-[14px]">입금 내역 자동 수집</b><span class="text-[12px] text-[#6b7487]">여러 은행 · 계좌별 10분~1일 주기</span></div></div>
    </template>

    <template v-else-if="kind === 'saas-wide'">
      <div class="absolute top-[26px] left-1/2 w-[560px] -translate-x-1/2 rounded-[22px] border border-[#e6eaf1] bg-white r23-lift">
        <div class="flex items-center gap-[6px] px-[16px] pt-[14px]"><i v-for="n in 3" :key="n" class="size-[9px] rounded-full bg-[#dfe4ec]" /></div>
        <div class="flex items-center gap-[8px] px-[16px] py-[12px]"><span class="grid size-[26px] place-items-center rounded-[7px] bg-[#1f2633] text-white"><UIcon name="i-tabler-layout-grid" class="size-[14px]" /></span><b class="text-[15px]">SaaS·ERP</b><span class="ml-auto text-[12px] text-[#8a93a5]">기능</span></div>
        <div class="grid grid-cols-3 gap-[10px] px-[14px] pb-[14px]">
          <div v-for="(c, i) in [['주문 관리', 'i-tabler-shopping-bag', ''], ['전자세금계산서', 'i-tabler-file-invoice', '발행 · 국세청 전송'], ['+', '', ''], ['+', '', ''], ['계좌 조회', 'i-tabler-building-bank', '입금 확인'], ['고객 관리', 'i-tabler-users', '']]" :key="i" class="h-[150px] rounded-[16px] p-[14px]" :class="c[0] === '+' ? 'grid place-items-center border-2 border-dashed border-[#c9d6f7] bg-[#f7f9ff] text-[24px] font-light text-[#9db6ff]' : c[2] ? 'border border-[#e6eaf1] bg-white' : 'bg-[#f3f5f9]'">
            <template v-if="c[0] !== '+'"><span class="grid size-[36px] place-items-center rounded-[10px]" :class="c[2] ? 'r23-ic text-white' : 'bg-white text-[#8a93a5]'"><UIcon :name="c[1]" class="size-[19px]" /></span><b class="mt-[12px] block text-[14px] leading-[1.25]" :class="c[2] ? '' : 'text-[#6b7487]'">{{ c[0] }}</b><span v-if="c[2]" class="text-[12px] text-[#6b7487]">{{ c[2] }}</span><span v-if="c[2]" class="mt-[10px] block text-[10px] font-bold tracking-[0.06em] text-primary">BAROBILL API</span></template>
            <template v-else>+</template>
          </div>
        </div>
      </div>
      <div v-for="(w, i) in [['문자', '문자 발송', 'i-tabler-message-2', 'left-[90px] top-[70px]'], ['홈택스 수집', '매입·매출자료', 'i-tabler-home', 'left-[90px] top-[246px]'], ['카카오 알림톡', '자동 안내 발송', 'i-tabler-message-circle', 'right-[90px] top-[70px]'], ['사업자상태 조회', '휴폐업 확인', 'i-tabler-shield-check', 'right-[90px] top-[246px]']]" :key="i" class="absolute w-[150px] rounded-[18px] border border-[#e6eaf1] bg-white r23-lift" :class="w[3]">
        <div class="px-[14px] pt-[14px] pb-[12px]"><span class="grid size-[36px] place-items-center rounded-[10px]" :class="i % 3 === 0 ? 'r23-ic text-white' : 'bg-[#eaf0ff] text-primary'"><UIcon :name="w[2]" class="size-[19px]" /></span><b class="mt-[10px] block text-[14px] leading-[1.25] whitespace-nowrap">{{ w[0] }}</b><span class="text-[12px] text-[#6b7487]">{{ w[1] }}</span></div>
        <div class="border-t border-[#eef1f5] px-[14px] py-[8px] text-[10px] font-bold tracking-[0.06em] text-primary">BAROBILL API</div>
      </div>
      <i class="absolute top-[318px] left-[240px] w-[156px] border-t-2 border-dashed border-[#9db6ff]" />
      <i class="absolute top-[140px] right-[240px] w-[156px] border-t-2 border-dashed border-[#9db6ff]" />
    </template>

    <template v-else-if="kind === 'resell-wide'">
      <div class="absolute top-[110px] left-[70px] grid w-[120px] justify-items-center"><div class="grid size-[104px] place-items-center rounded-[28px] border border-[#e6eaf1] bg-white r23-lift"><span class="r23-ic grid size-[62px] place-items-center rounded-[18px] text-white"><UIcon name="i-tabler-code" class="size-[30px]" /></span></div><b class="mt-[10px] text-[14px]">바로빌 API</b></div>
      <div class="absolute top-[86px] left-[330px] w-[330px] rounded-[22px] border border-[#e6eaf1] bg-white p-[18px] r23-lift">
        <div class="flex items-center gap-[10px]"><span class="r23-ic grid size-[36px] place-items-center rounded-[10px] text-white"><UIcon name="i-tabler-building-store" class="size-[19px]" /></span><b class="text-[16px]">파트너 서비스</b><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[8px] py-[2px] text-[11px] font-semibold text-primary">판매단가 직접 설정</span></div>
        <span class="mt-[16px] block text-[12px] text-[#6b7487]">판매단가</span>
        <div class="relative mt-[10px] h-[7px] rounded-full bg-[#eef1f5]"><i class="r23-ic absolute inset-y-0 left-0 w-[62%] rounded-full" /><i class="absolute top-1/2 left-[62%] size-[18px] -translate-1/2 rounded-full bg-white ring-[3px] ring-primary" /></div>
        <div class="mt-[18px] flex items-center justify-between rounded-[12px] bg-[#f2f6ff] px-[14px] py-[10px] text-[13px] ring-1 ring-[#d6e2ff]"><span class="text-[#4a5365]">판매단가</span><span class="text-[#8a93a5]">-</span><span class="text-[#4a5365]">공급단가</span><span class="text-[#8a93a5]">=</span><b class="text-primary">판매수익</b></div>
      </div>
      <div class="absolute top-[54px] right-[70px] w-[190px] space-y-[10px]"><span class="block text-center text-[12px] text-[#8a93a5]">파트너의 고객사</span><div v-for="c in ['A', 'B', 'C']" :key="c" class="flex items-center gap-[10px] rounded-[14px] border border-[#e6eaf1] bg-white px-[14px] py-[11px] r23-lift"><span class="grid size-[26px] place-items-center rounded-full bg-[#eaf0ff] text-[12px] font-bold text-primary">{{ c }}</span><b class="text-[13px]">{{ c }} COMPANY</b></div></div>
      <i class="absolute top-[162px] left-[196px] w-[130px] border-t-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[136px] left-[226px] rounded-[6px] bg-white px-[6px] text-[12px] font-semibold text-primary">공급단가</span>
      <i class="absolute top-[162px] left-[664px] w-[196px] border-t-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[136px] left-[728px] rounded-[6px] bg-white px-[6px] text-[12px] font-semibold text-primary">판매단가</span>
      <i class="absolute top-[250px] left-[130px] h-[110px] w-0 border-l-2 border-dashed border-[#c9d6f7]" /><i class="absolute top-[360px] left-[130px] w-[835px] border-t-2 border-dashed border-[#c9d6f7]" /><i class="absolute top-[276px] left-[965px] h-[84px] w-0 border-l-2 border-dashed border-[#c9d6f7]" />
      <span class="absolute top-[346px] left-1/2 -translate-x-1/2 rounded-full border border-[#e6eaf1] bg-white px-[14px] py-[4px] text-[12px] font-semibold text-[#4a5365]">이용료 결제</span>
      <i class="absolute top-[290px] left-[196px] w-[300px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-[262px] left-[494px] h-[30px] w-0 border-l-2 border-dashed border-[#9db6ff]" /><span class="absolute top-[276px] left-[250px] rounded-full bg-[#eaf0ff] px-[12px] py-[4px] text-[12px] font-semibold text-primary">판매수익 정산</span>
      <span class="absolute bottom-[30px] left-1/2 -translate-x-1/2 text-[15px] font-semibold whitespace-nowrap text-[#4a5365]">고객의 서비스 이용을 새로운 판매수익으로</span>
    </template>

    <template v-else-if="kind === 'si-wide'">
      <div class="absolute top-[70px] left-[80px] w-[250px] rounded-[20px] border border-[#e6eaf1] bg-white p-[16px] r23-lift">
        <div class="flex items-center gap-[10px]"><span class="r23-ic grid size-[34px] place-items-center rounded-[10px] text-white"><UIcon name="i-tabler-code" class="size-[18px]" /></span><b class="text-[15px]">바로빌 API</b></div>
        <span class="mt-[6px] block text-[11px] text-[#8a93a5]">연동 기능</span>
        <div class="mt-[10px] space-y-[6px]"><div v-for="f in [['i-tabler-file-invoice', '전자세금계산서·현금영수증'], ['i-tabler-credit-card', '계좌·카드 조회'], ['i-tabler-home', '홈택스 매입매출조회'], ['i-tabler-message-2', '문자·알림톡·팩스']]" :key="f[1]" class="flex items-center gap-[8px] rounded-[10px] bg-[#f5f7fb] px-[10px] py-[7px]"><UIcon :name="f[0]" class="size-[15px] shrink-0 text-primary" /><span class="text-[12.5px] whitespace-nowrap text-[#2b3445]">{{ f[1] }}</span></div></div>
        <span class="mt-[10px] block text-[10px] font-bold tracking-[0.06em] text-primary">BAROBILL API</span>
      </div>
      <div class="absolute top-[118px] left-[440px] w-[230px] rounded-[20px] border border-[#d6e2ff] bg-white p-[16px] r23-lift ring-2 ring-[#eaf0ff]">
        <div class="flex items-center gap-[10px]"><span class="r23-ic grid size-[34px] place-items-center rounded-[10px] text-white"><UIcon name="i-tabler-code-dots" class="size-[18px]" /></span><span class="ml-auto rounded-[6px] bg-[#eaf0ff] px-[8px] py-[2px] text-[11px] font-semibold text-primary">파트너</span></div>
        <b class="mt-[10px] block text-[15px]">SI·외주 개발사</b><span class="text-[12px] text-[#6b7487]">고객사 시스템 구축</span>
        <div class="mt-[10px] flex items-center gap-[6px] text-[11px]"><span class="text-[#8a93a5]">인증키</span><span class="rounded-[5px] bg-[#f1f3f7] px-[6px] font-semibold text-[#4a5365]">테스트</span><span class="rounded-[5px] bg-[#eaf0ff] px-[6px] font-semibold text-primary">운영</span></div>
        <div class="mt-[8px] flex items-center gap-[6px] text-[12px] font-semibold text-primary"><i class="size-[7px] rounded-full bg-primary" />회원사 3곳 연결됨</div>
      </div>
      <i class="absolute top-[200px] left-[330px] w-[110px] border-t-2 border-dashed border-[#9db6ff]" />
      <i class="absolute top-[200px] left-[670px] w-[110px] border-t-2 border-dashed border-[#9db6ff]" /><i class="absolute top-[66px] left-[780px] h-[284px] w-0 border-l-2 border-dashed border-[#9db6ff]" />
      <span class="absolute top-[188px] left-[686px] rounded-full bg-[#eaf0ff] px-[8px] py-[2px] text-[11px] font-semibold whitespace-nowrap text-primary">회원사 연결</span>
      <div v-for="(m, i) in [['A', 'ERP·회계', 'i-tabler-file-analytics', ['세금계산서', '계좌 조회']], ['B', '커머스·정산', 'i-tabler-shopping-cart', ['현금영수증', '알림톡']], ['C', '맞춤형 업무', 'i-tabler-adjustments', ['홈택스 조회', '팩스']]]" :key="m[0] as string" class="absolute left-[810px] w-[230px] rounded-[18px] border border-[#e6eaf1] bg-white p-[13px] r23-lift" :style="{ top: 30 + i * 112 + 'px' }">
        <div class="flex items-center gap-[10px]"><span class="grid size-[32px] place-items-center rounded-[9px] bg-[#eaf0ff] text-primary"><UIcon :name="m[2] as string" class="size-[17px]" /></span><div><b class="block text-[14px]">회원사 {{ m[0] }}</b><span class="text-[12px] text-[#6b7487]">{{ m[1] }}</span></div></div>
        <div class="mt-[9px] flex gap-[6px]"><span v-for="t in (m[3] as readonly string[])" :key="t" class="rounded-[6px] bg-[#f1f3f7] px-[7px] py-[1px] text-[11px] font-medium text-[#4a5365]">{{ t }}</span></div>
      </div>
      <span class="absolute bottom-[24px] left-1/2 -translate-x-1/2 text-[14px] font-semibold whitespace-nowrap text-[#6b7487]">검증된 API를 활용한 효율적인 프로젝트 구축</span>
    </template>
  </div>
</template>


<style scoped>
.r23-lift { box-shadow: 0 16px 32px -14px rgba(30, 41, 59, 0.22), 0 2px 6px -2px rgba(30, 41, 59, 0.08); }
.r23-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 6px 12px -5px rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
.r23-pop, .r23-row { animation: r23-in 7s cubic-bezier(.2, .7, .2, 1) infinite both; animation-delay: var(--d); }
.r23-pop { --y: 10px; }
.r23-row { --y: 6px; }
@keyframes r23-in { 0% { opacity: 0; transform: translateY(var(--y)) } 8%, 86% { opacity: 1; transform: none } 96%, 100% { opacity: 0; transform: none } }

.r23-flow { offset-rotate: 0deg; animation: r23-flow 7s ease-in infinite both; animation-delay: var(--d); }
@keyframes r23-flow { 0% { offset-distance: 0%; opacity: 0 } 3% { opacity: 1 } 12% { offset-distance: 100%; opacity: 1 } 14%, 100% { offset-distance: 100%; opacity: 0 } }
.r23-pulse { animation: r23-pulse 1.6s ease-in-out infinite; }
@keyframes r23-pulse { 50% { opacity: .35 } }
@media (prefers-reduced-motion: reduce) { .r23-flow { display: none; } .r23-pop, .r23-row, .r23-pulse { animation: none; } }
.r23-still .r23-pop, .r23-still .r23-row, .r23-still .r23-pulse { animation: none; }
</style>
