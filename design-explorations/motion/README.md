# 정지 그림 45종 모션 (2026-12-30)

`r27-status-motion.patch`는 `claude/project-thread-9mcmrf`의 `a143282` 위에 적용하는 변경입니다. 이 브랜치에는 해당 그림 컴포넌트(r22·r23·r24)가 없어 패치로 보관합니다.

- 대상: 상품 02 카드 33종(r22), 연동 구조·구축형 8종(r23), 보안 카드·흐름 도식 4종(r24)
- 규칙: 그림 전체는 고정, 상태(배지·체크·스위치·코드 줄·연결선의 점)만 순서대로 · 7초 반복 · 동작 줄이기면 완성 상태로 정지
- 사용: `motion` prop(기본 꺼짐). 스튜디오 `/studio/illustrations`에서 `c22m-*`, `c23m-*`, `c24m-*`
- 제외: 배경 장식(ghost-*), 이전 회차 시안, 피그마에만 있는 메인·1-1 본문 카드

적용: `git apply design-explorations/motion/r27-status-motion.patch`
