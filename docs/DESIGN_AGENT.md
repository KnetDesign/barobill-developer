# 디자인 에이전트 구축 제안 (검토 대기)

- 제안서: https://claude.ai/artifact/VUPhAnH6haP1UFyLHuC6hb (2026-12-08, 비공개 · 소유자만 열람)
- 상태: **제안** — 구조 승인과 취향 확인 4문항 답변 대기. 승인 전에는 아래 구조를 구현하지 않는다.

## 요약
- 근본 원인: 레퍼런스(이미지) → 추상어 압축 손실 / 토큰에 빛·재질 차원 없음(그림자·그라디언트·블러·글로우 0개) / 스타일 검증 단계 부재 / 피드백 휘발 / 와이어프레임·Nuxt UI 기본 블록의 중력 / 레퍼런스 위계 부재.
- 구조: 디렉터(메인 세션) + 방법론 Skill 7종(read-references, style-dna, taste-probe, compose-section, make-graphic, visual-review, learn-feedback) + 필요 시 서브에이전트(레퍼런스 분석가, 비평가) + Design Lab(`/studio` 확장).
- 검증: 설계 문 → 기계 문(하드코딩·Slop·대비·색 비율 측정) → 비평 문(레퍼런스 나란히 8축 채점, 최대 2회) → 사람 문(결정·취향 장부).
- 재사용: 전역 키트(플러그인)와 프로젝트(스타일 DNA·토큰·레시피) 2층. 바로빌 메인 확정 후 분리.

## 레퍼런스 보드 (Pinterest RSS, 24장 확인)
- 페이지 본문은 로그인 벽으로 읽히지 않음. RSS(`.../바로빌개발자센터.rss`)로 최신 26개 중 이미지 24장 확보.
- 가족: A 딥 블루 그라디언트 필드(7) · B 글래스·아크릴 오브젝트(4) · C 밝은 B2B UI·큰 숫자(6) · D 다크 그린 글로우·컬러 아웃라이어(7).
- 측정 팔레트(A·B): 네이비 #010946·#030751·#04107c, 코발트 #0e22a0~#1559cc, 시안 #1fbbed. 현재 brand-600 #3369E7은 보드보다 밝고 채도 낮음.

## 미확인
- 새 와이어프레임 링크 https://claude.ai/artifact/65Q314p6XRUUnDYX2jsXEM — 이 세션 권한으로 not found. 저장소 사본은 11-21 반응형 2회차 기준.
- Vibe Design Lab: 유튜브 영상 본문, 회원 전용 영역, UX·Generative Image·Commercial Photographic 택소노미 상세 미확인.
