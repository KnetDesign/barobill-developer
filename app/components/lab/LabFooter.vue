<script setup lang="ts">
/**
 * 푸터(와이어프레임 12, 사이트 공통) — 연한 회색 면, 4묶음 사이 가는 선, 4열 격자. 주 CTA 없음.
 * ⚠ 사업자 정보·인증 줄은 배포 전 법무·운영 확인 대상(원문 표기).
 */
const lineup = [
  { g: '문서 발행', items: ['전자세금계산서 발행', '전자세금계산서 구축형', '현금영수증 발행', '전자문서'] },
  { g: '데이터 조회·수집', items: ['계좌 통합 조회', '카드 통합 조회', '홈택스 매입매출조회', '사업자등록상태조회', '예금주 성명·실명 조회', '제3자세금계산서발급사실조회'] },
  { g: '메시지·팩스 전송', items: ['카카오 메시지 전송', '문자 전송', '팩스 전송'] }
]
const sitemap = [
  { g: '상황별 솔루션', items: ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산', 'SaaS·플랫폼에 탑재', '재판매로 수익화', 'SI·외주 구축'] },
  { g: '개발자 문서', items: ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', 'SOAP API 레퍼런스', '오류코드 조회', '샘플 다운로드'] },
  { g: '요금·고객지원', items: ['요금 안내', '이용문의', 'FAQ', '고객사례', '공지사항', '소개자료 요청'] },
  { g: '약관·정책', items: ['이용약관', '파트너 이용약관', '개인정보처리방침'] }
]
</script>

<template>
  <footer class="border-t l-line bg-[#f5f6f8]">
    <div class="bb-container divide-y divide-[var(--l-line)] py-16">
      <!-- 1 라인업 -->
      <div class="pb-12">
        <p class="text-[18px] font-bold leading-[28px] l-ink">바로빌 API 라인업</p>
        <div class="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="g in lineup" :key="g.g">
            <p class="text-[14px] font-bold leading-5 l-ink">{{ g.g }}</p>
            <ul class="mt-2"><li v-for="it in g.items" :key="it"><a href="#" class="block whitespace-nowrap py-1.5 text-[14px] l-ink-2 hover:text-[var(--l-ink)] hover:underline">{{ it }}</a></li></ul>
          </div>
        </div>
      </div>
      <!-- 2 사이트맵 -->
      <div class="py-12">
        <p class="text-[18px] font-bold leading-[28px] l-ink">사이트맵</p>
        <div class="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="g in sitemap" :key="g.g">
            <p class="text-[14px] font-bold leading-5 l-ink">{{ g.g }}</p>
            <ul class="mt-2"><li v-for="it in g.items" :key="it"><a href="#" class="block whitespace-nowrap py-1.5 text-[14px] hover:underline" :class="it === '개인정보처리방침' ? 'font-bold l-ink' : 'l-ink-2 hover:text-[var(--l-ink)]'">{{ it }}</a></li></ul>
          </div>
        </div>
      </div>
      <!-- 3 회사 소개 + 고객센터 -->
      <div class="grid gap-8 py-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <AppLogo class="h-5 w-auto l-ink" />
          <p class="mt-5 max-w-[600px] text-[16px] leading-6 l-ink-2">바로빌은 ERP·솔루션·쇼핑몰 등 사내 시스템에 전자세금계산서·현금영수증·홈택스 수집·계좌·카드 조회를 연결하는 비즈니스 데이터 API 서비스입니다.</p>
          <p class="mt-4 text-[14px] leading-5 l-ink-3">국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · 2009년부터 API 제공</p>
          <div class="mt-5 flex gap-2">
            <a href="#" target="_blank" rel="noopener" class="rounded-full border l-line bg-white px-4 py-1.5 text-[13px] font-semibold l-ink-2">바로빌 블로그</a>
            <a href="#" target="_blank" rel="noopener" class="rounded-full border l-line bg-white px-4 py-1.5 text-[13px] font-semibold l-ink-2">유튜브</a>
          </div>
        </div>
        <div class="rounded-[16px] bg-white p-7 lg:col-span-5">
          <p class="text-[14px] font-bold l-ink-3">고객센터</p>
          <a href="tel:1544-9256" class="l-num mt-2 block text-[32px] font-extrabold leading-10 tracking-[-0.02em] l-ink">1544-9256</a>
          <p class="mt-3 text-[14px] leading-6 l-ink-2">이메일 barobill@knetbiz.com</p>
          <p class="text-[14px] leading-6 l-ink-2">운영시간 평일 09:00~18:00(점심 12:00~13:00) / <span class="inline-block">주말·공휴일 제외</span></p>
        </div>
      </div>
      <!-- 4 사업자 정보 -->
      <div class="pt-12 text-[14px] leading-[22px] l-ink-3">
        <p>(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호</p>
        <p>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903 (오룡동, 와이어스파크(지식산업센터))</p>
        <p class="mt-3 text-[12px] leading-4">© 2026 BAROBILL (KNET Co., Ltd.) All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
