# 화면 예외 목록

공통 라이브러리(Nuxt UI x Barobill)·토큰·Bb 컴포넌트를 바꾸지 않고 **한 화면에서만** 다르게 처리한 곳. 규칙: `.claude/skills/sync-library` 2장.
같은 예외가 3곳 이상이면 공통 승격을 검토한다.

| 화면 | 위치 | 내용 | 사유 | 등록일 |
|---|---|---|---|---|
| 메인 · 상품 히어로 | HomeHero · ProductHero | 투명 헤더 위 글자 흰색 | 브랜드 다크 히어로 위 GNB | 2026-12-11 |
| 회원가입 | signup UStepper | 작은 단계 표시 | 가입 폼 폭에 맞춤(size=sm 대체 가능 여부 미확인) | 2026-12-11 |
| 문서 | DocsShell UNavigationMenu | 세로 문서 내비 간격 | 문서 영역 전용 레이아웃 | 2026-12-11 |
| 메인 PC 시안 | Figma 26:2 헤더 '로그인' | 브랜드 다크 헤더 위 흰 글자 → 라이브러리 ButtonNeutral·Ghost로 바꾸지 않고 원래 레이어 유지 | Ghost 글자색(--ui-text)과 다름. 코드도 투명 헤더 예외와 같은 이유 | 2026-12-11 |
| 시안 전체 | Figma `Bb/Accordion/<화면>` 19종 | 화면마다 아코디언 모양(배지·카드·구분선)이 달라 화면별 컴포넌트로 둠. 프로토타입 전용 | 공통 Bb/Accordion으로 합치면 다른 화면 모양이 바뀜. 코드는 모두 UAccordion | 2026-12-11 |
| 시안 전체 | 48px CTA 버튼(히어로·CTA·카드 '자세히') | 라이브러리 Button 최대(xl)가 40px라 인스턴스로 바꾸지 않음 | 높이·굵기(SemiBold)가 달라 바꾸면 디자인이 바뀜. 공통화하려면 라이브러리에 Barobill 크기 추가 필요(제안) | 2026-12-11 |
| 시안 · 브랜드 다크 섹션 | Figma 3 - Tokens=Dark 지정 섹션 | --ui-primary 연결 색을 1 - Primary/primary-500(#2962FF)로, 파란 Solid 버튼은 인스턴스에 3 - Tokens=Light 지정 | 코드 bb-surface-dark는 primary를 바꾸지 않음(#2962FF). 사이트 다크모드(.dark)의 brand-400과 구분 | 2026-12-11 |
| 시안 전체 | 앞쪽 아이콘 버튼(이전 공지 · md로 저장 등) | 라이브러리 Button으로 바꾸지 않음 | 원본 아이콘이 벡터라 아이콘 종류를 특정할 수 없음 | 2026-12-11 |
