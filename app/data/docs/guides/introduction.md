# 바로빌 API 소개

> 바로빌 API로 할 수 있는 일과 처음 연동 · 기능 찾기 · 문제 해결의 시작점을 안내합니다.

바로빌 API는 세금계산서 · 현금영수증 · 전자문서 발행, 홈택스 · 카드 · 계좌 내역 수집, 문자 · 카카오톡 · 팩스 발송 기능을 파트너 서비스에 연동하는 API. REST와 SOAP 두 방식으로 제공

## REST와 SOAP

두 방식 모두 같은 기능 제공. 인증키는 방식별로 따로 발급. 연동 환경에 맞는 방식 선택

**REST**

- 요청 · 응답 : **JSON(HTTPS)**
- 운영서버 주소 : **`https://open-api.barobill.co.kr`**
- 테스트서버 주소 : **`https://test.open-api.barobill.co.kr`**
- Header : `Authorization` (Bearer REST API 키) · `Barobill-User-Id` (바로빌 회원 아이디)

[REST API 기본 보기](/docs/guides/rest-basics)

**SOAP**

- 요청 · 응답 : **SOAP XML(HTTPS)**
- 운영서버 주소 : **`https://ws.baroservice.com`**
- 테스트서버 주소 : **`https://testws.baroservice.com`**
- 파라미터 : `CERTKEY` (SOAP 인증키) · `CorpNum` (바로빌 회원 사업자번호) · `ID` (바로빌 회원 아이디)

[SOAP API 기본 보기](/docs/guides/soap-basics)

## 제공 서비스

**문서 서비스**

- [세금계산서](/docs/guides/taxinvoice-rules) : 정발행 · 역발행 · 위수탁, 수정세금계산서, 국세청 전송
- [현금영수증](/docs/guides/cashbill) : 소득공제 · 지출증빙, 국세청 전송
- [전자문서](/docs/guides/edoc-issue) : 거래명세서 · 견적서 등 발행

**스크래핑 서비스**

- [홈택스](/docs/guides/hometax-collect) : 매출 · 매입 세금계산서 · 현금영수증 수집
- [카드](/docs/guides/card-collect) : 승인 · 매입 내역 수집
- [계좌](/docs/guides/bankaccount-collect) : 입출금 내역 수집
- [사업자등록 상태](/docs/guides/corpstate-check) : 휴업 · 폐업 여부 조회

**메시징 서비스**

- [문자](/docs/guides/sms-send) : SMS · LMS · MMS 발송, 예약 발송
- [카카오톡](/docs/guides/kakaotalk-send) : 알림톡 · 브랜드톡 발송, 대체 문자 발송, 예약 발송
- [팩스](/docs/guides/fax-send) : 팩스 발송, 예약 발송

**공통**

- [회원](/docs/guides/accounts) : 회원사 등록, 사용자 관리
- [요금 정책](/docs/guides/billing) : 과금 방식, 잔액 · 단가 조회, 충전
- [참고](/docs/guides/mgt-key) : 관리번호, 결과 확인과 재시도, API 처리량
- [공동인증서](/docs/guides/certificate) : 등록, 상태 조회

## 상황별 안내

**처음 사용자인 경우**

[빠른 시작](/docs/guides/quickstart)에서 파트너 가입부터 테스트베드 첫 호출까지 따라 하기. 이후 모든 서비스에 공통으로 필요한 개념 확인

- [계정 준비하기](/docs/guides/accounts) : 파트너 · 회원사 · 인증키
- [운영 전환하기](/docs/guides/go-live) : 개발을 마치고 운영으로 옮길 때
- [방화벽 설정](/docs/guides/firewall) : 나가는 방화벽이 있는 환경
- [공동인증서](/docs/guides/certificate) : 인증서가 필요한 서비스와 등록 방법
- [MCP 서버 연결](/docs/guides/ai-tools) : AI 코딩 도구로 개발하는 경우

**개발 중 기능을 찾는 경우**

- 서비스별 규칙과 방법 : 제공 서비스의 서비스별 가이드
- 함수 · 필드 : 상단 **REST API** · **SOAP API** 탭의 레퍼런스
- 검색(**Ctrl + K**) : 가이드 · API · 필드를 한 번에 검색

**운영 중 문제가 생긴 경우**

- [오류 코드로 찾기](/docs/guides/error-codes) : 오류 코드를 받은 경우
- [증상으로 찾기](/docs/guides/symptoms) : 결과가 예상과 다른 경우
- [연결 문제](/docs/guides/connection-issues) : 바로빌에 연결되지 않는 경우
- [HTTPS 인증서 오류 해결](/docs/guides/https-certificate) : HTTPS 호출에서 인증서 오류가 나는 경우

해결되지 않으면 [기술 문의](/support/contact). 서비스 점검 · 장애 안내는 [공지사항](/support/notices)

## 도입을 검토하는 경우

- [도입 안내](/docs/guides/adoption) : 제공 서비스, 과금 방식, 도입 절차 정리
- [요금 정책](/docs/guides/billing) : 과금 대상, 서비스별 과금, 충전 방법
- [제휴 · 견적 문의](/support/contact) : 단가 및 견적은 상담을 통해 안내받으실 수 있습니다
