# 화면 예외 목록

공통 라이브러리(Nuxt UI x Barobill)·토큰·Bb 컴포넌트를 바꾸지 않고 **한 화면에서만** 다르게 처리한 곳. 규칙: `.claude/skills/sync-library` 2장.
같은 예외가 3곳 이상이면 공통 승격을 검토한다.

| 화면 | 위치 | 내용 | 사유 | 등록일 |
|---|---|---|---|---|
| 메인 · 상품 히어로 | HomeHero · ProductHero | 투명 헤더 위 글자 흰색 | 브랜드 다크 히어로 위 GNB | 2026-12-11 |
| 회원가입 | signup UStepper | 작은 단계 표시 | 가입 폼 폭에 맞춤(size=sm 대체 가능 여부 미확인) | 2026-12-11 |
| 문서 | DocsShell UNavigationMenu | 세로 문서 내비 간격 | 문서 영역 전용 레이아웃 | 2026-12-11 |
