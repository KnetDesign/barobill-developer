---
name: make-graphic
description: 캡처본·화면·설명을 받아 바로빌 그래픽 키트 스타일(제품 UI 목업 일러스트)로 투명 배경 PNG·Figma용 SVG·모션용 HTML을 만든다. "이 캡처 그래픽으로 만들어 줘", "이 스타일로 이미지 만들어 줘", "그래픽 만들어 줘".
---
# make-graphic

기준: `graphics/README.md`(스타일 규칙), `graphics/kit/kit.css`(유일한 색·그림자·타이포 원천), 스타일 기준 원본 `graphics/src/docs-ai.html`.

1. 입력 분석: 캡처본에서 **핵심 메시지 1개**와 남길 실제 텍스트(제목·메뉴·활성 상태·핵심 카피)를 고르고, 나머지는 스켈레톤으로 바꿀 영역으로 분류한다. 고객사명·개인정보·실데이터·단가는 가린다(`**`, 스켈레톤). 캡처에 없는 수치·문구는 만들지 않는다.
2. 구도 결정: 주인공 흰 카드 1장 + 겹치는 다크 패널/보조 카드 최대 2장. 사용 위치(히어로 6:6, 카드 썸네일 등)와 크기를 사용자가 줬으면 따르고, 없으면 808×700 기준.
3. 품질 기준: 키트 변수 외 색 0개 · 그림자 3종만 · 텍스트 겹침/잘림 0 · 그림자 잘림 0 · SVG 일치율 99% 이상 · `?motion=1` 재생·콘솔 오류 0.
4. 제작: `graphics/src/<name>.html`(kebab-case). `docs-ai.html`의 구조를 복사해 시작하고, 텍스트는 `.t` + `--cy`(세로 중심) 좌표, 레이어마다 `data-layer`(Figma 레이어명), 모션 순서대로 `data-motion`/`data-delay`. 로고는 `docs-ai.html`의 logo svg를 그대로 재사용.
5. `npm run graphics -- <name>` → `graphics/out/<name>/` 4종 생성. 2x PNG를 직접 열어 캡처본과 나란히 비교, 일치율·잘림 확인 후 미달이면 수정 반복.
6. `graphics/README.md` 그래픽 목록에 추가. 2x PNG·SVG·HTML을 사용자에게 전달하고, 캡처와 달라진 점(가린 정보·생략한 요소)과 미확인 사항을 함께 알린다.
