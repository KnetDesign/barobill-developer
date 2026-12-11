# 상품/이미지 박스 일러스트 (2026-12-11 · 1차 시안)

이미지 스레드 작업물. 라이브러리 원본(Bb/ImageBox)은 건드리지 않았고, 박스 안에 들어갈 그림만 `app/components/illust/`에 만들었다. 미리보기: `/studio/illustrations` (검토 전용, `?theme=dark`).

## 스타일 기준 (화면설계서 1-1 Hero 예시 B + 메인 02 카드 시각 언어)
- 구도: 뒤에 '맥락'(업무 화면 창 또는 백엔드 코드 패널) → 앞에 '결과물'(세금계산서·모듈 카드)이 어긋나게 겹침 → 상태 칩(전송 완료·승인)이 모서리에 걸침.
- 색: 회색조 + Primary 1색. 백엔드 패널만 짙은 남색(brand-950) + 청록·파랑·보라 코드 막대. 실제 API 경로·필드 이름·금액·요율 숫자는 그리지 않음.
- 형태: 창·카드 라운드 0.875em, 1px 테두리 + 떠 있는 그림자(다크는 검정 그림자). 글줄은 막대(스켈레톤). 아이콘은 Tabler.
- 크기: 박스 크기와 무관하게 16:10 캔버스를 contain으로 맞추고 1em = 캔버스 폭/37.5. 시맨틱 토큰만 써서 Light/Dark·브랜드 다크 면(`bb-surface-dark`) 자동 대응.
- 국세청 인장(`IllustSeal`)은 공식 엠블럼 승인 전 대체 도형.

## 매핑 (화면 연결은 키트 스레드 담당)
| 컴포넌트 | 자리 |
|---|---|
| IllustTaxHero | 1-1 Hero |
| IllustOrderIssue · IllustMonthlyBatch · IllustPartnerApprove | 1-1 02 scenes (REF-088~090) |
| IllustEmbed · IllustResell | 1-1 02 structures (REF-091·092) |
| IllustAiDocs · IllustSecurity | 1-1 03 보안 카드2·3 (REF-087·086, tone=inverse) |
| IllustOnprem | 1-13 구축형 Hero |
| IllustResellFlow | 솔루션 재판매 Hero |
| IllustAccountingData | 솔루션 회계 데이터 Hero |

제외: 고객사례 인터뷰 사진, 제안서 표지(실물 자료 필요).
