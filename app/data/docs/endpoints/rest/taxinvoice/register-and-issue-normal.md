# 정발급 세금계산서 등록 + 발급

`POST https://open-api.dev.barobill.co.kr/api/v1/taxinvoices/normal/issue`

## Header

| 이름 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `Authorization` | string · Bearer {REST API 키} | 필수 | REST API 키. 개발자센터에서 발급한 키를 Bearer 방식으로 보냅니다. 호출하는 쪽을 나타냅니다. |
| `Barobill-User-Id` | string · ≤ 20 | 필수 | 회원사 사용자 아이디. 회원사도 이 아이디로 정해집니다. 호출하는 쪽을 나타냅니다. |
| `Barobill-Error-Mode` | string · enum | 선택 | 오류를 HTTP 상태코드로 받을지 본문으로만 받을지. 값: `STATUS` 기본: 헤더를 생략하거나 모르는 값이면 이것입니다. HTTP 상태코드로 받습니다. 오류면 4xx · 5xx, HTTP 상태와 본문의 status 가 같습니다, `BODY` 본문으로만 받습니다. 4xx 오류도 HTTP 200, 판정은 본문의 status 로. 5xx 는 그대로. |

## Request Body (application/json)

| 이름 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `taxinvoice` | object | 필수 | 등록할 문서. 그 종류의 단독 등록과 같은 타입입니다. |
| `taxinvoice.mgtKey` | string · ≤ 100 | 필수 | 등록자가 문서에 붙이는 관리번호. 필수이며 그 회원사 안에서 고유해야 합니다. / 와 , 는 쓸 수 없습니다. 중복이면 MGT_KEY_DUPLICATED. |
| `taxinvoice.taxType` | string · enum | 필수 | 과세 유형: 과세 · 영세 · 면세. 값: `TAX` 과세, `ZERO` 영세, `FREE` 면세. |
| `taxinvoice.purposeType` | string · enum | 필수 | 영수 · 청구 구분. 값: `NONE` 없음, `RECEIPT` 영수, `INVOICE` 청구. |
| `taxinvoice.amendmentCode` | string · enum | 선택 | 수정 사유. 수정세금계산서가 아니면 NONE. 값: `NONE` 없음, `CORRECTION` 기재사항의 착오/정정, `CHANGE_AMOUNT` 공급가액의 변동, `REFUNDS` 환입, `CANCEL_CONTRACT` 계약의 해제, `DOMESTIC_LC` 내국신용장 등 사후 개설, `UNNECESSARY` 착오에 의한 이중발급 등, `UNKNOWN` 알수없음. |
| `taxinvoice.originalNtsId` | string · 24 | 선택 | 당초 세금계산서의 국세청 승인번호. 수정세금계산서에만 씁니다. |
| `taxinvoice.writeDate` | string · yyyy-MM-dd | 필수 | 작성일자. 발급기한 · 가산세 판정의 기준입니다. |
| `taxinvoice.invoicer` | object | 필수 | 공급자. |
| `taxinvoice.invoicer.bizNum` | string | 필수 | 사업자번호 10자리. |
| `taxinvoice.invoicer.taxRegNum` | string · 4 | 선택 | 종사업장 번호. 없으면 null. 형식: 숫자 4 자리. |
| `taxinvoice.invoicer.name` | string · ≤ 200 | 필수 | 상호. |
| `taxinvoice.invoicer.ceo` | string · ≤ 100 | 필수 | 대표자 이름. |
| `taxinvoice.invoicer.addr` | string · ≤ 300 | 선택 | 주소. |
| `taxinvoice.invoicer.bizType` | string · ≤ 100 | 선택 | 업태. |
| `taxinvoice.invoicer.bizClass` | string · ≤ 100 | 선택 | 종목. |
| `taxinvoice.invoicer.contact` | object | 선택 | 담당자. |
| `taxinvoice.invoicer.contact.dept` | string · ≤ 100 | 선택 | 부서명. |
| `taxinvoice.invoicer.contact.name` | string · ≤ 100 | 선택 | 담당자 이름. |
| `taxinvoice.invoicer.contact.tel` | string · ≤ 20 | 선택 | 유선 전화번호. |
| `taxinvoice.invoicer.contact.hp` | string · ≤ 20 | 선택 | 휴대전화번호: 발급 알림 문자가 이 번호로 나갑니다. |
| `taxinvoice.invoicer.contact.fax` | string · ≤ 20 | 선택 | 팩스번호: 발급 알림 팩스가 이 번호로 나갑니다. |
| `taxinvoice.invoicer.contact.email` | string · ≤ 100 | 선택 | 이메일: 발급 알림 메일이 이 주소로 나갑니다. |
| `taxinvoice.invoicee` | object | 필수 | 공급받는자. |
| `taxinvoice.invoicee.bizNum` | string | 필수 | 사업자번호 10자리. 개인은 주민등록번호 13자리, 외국인은 9999999999999 (비고 1 에 외국인등록번호 또는 여권번호) |
| `taxinvoice.invoicee.taxRegNum` | string · 4 | 선택 | 종사업장 번호. 없으면 null. 형식: 숫자 4 자리. |
| `taxinvoice.invoicee.name` | string · ≤ 200 | 필수 | 상호. |
| `taxinvoice.invoicee.ceo` | string · ≤ 100 | 필수 | 대표자 이름. |
| `taxinvoice.invoicee.addr` | string · ≤ 300 | 선택 | 주소. |
| `taxinvoice.invoicee.bizType` | string · ≤ 100 | 선택 | 업태. |
| `taxinvoice.invoicee.bizClass` | string · ≤ 100 | 선택 | 종목. |
| `taxinvoice.invoicee.contacts` | object[] | 선택 | 담당자. 최대 5 명이며 넘으면 ITEM_COUNT_EXCEEDED. 국세청에는 앞의 두 명만 전송됩니다. |
| `taxinvoice.invoicee.contacts.dept` | string · ≤ 100 | 선택 | 부서명. |
| `taxinvoice.invoicee.contacts.name` | string · ≤ 100 | 선택 | 담당자 이름. |
| `taxinvoice.invoicee.contacts.tel` | string · ≤ 20 | 선택 | 유선 전화번호. |
| `taxinvoice.invoicee.contacts.hp` | string · ≤ 20 | 선택 | 휴대전화번호: 발급 알림 문자가 이 번호로 나갑니다. |
| `taxinvoice.invoicee.contacts.fax` | string · ≤ 20 | 선택 | 팩스번호: 발급 알림 팩스가 이 번호로 나갑니다. |
| `taxinvoice.invoicee.contacts.email` | string · ≤ 100 | 선택 | 이메일: 발급 알림 메일이 이 주소로 나갑니다. |
| `taxinvoice.items` | object[] | 선택 | 품목. 최대 99 줄. |
| `taxinvoice.items.purchaseDate` | string · yyyy-MM-dd | 선택 | 거래일자. 생략 시 세금계산서의 작성일자를 따릅니다. |
| `taxinvoice.items.name` | string · ≤ 100 | 선택 | 품목명. |
| `taxinvoice.items.spec` | string · ≤ 60 | 선택 | 규격. |
| `taxinvoice.items.qty` | number · -99999999.99 ~ 999999999.99 | 선택 | 수량. |
| `taxinvoice.items.unitPrice` | number · -99999999999999.99 ~ 999999999999999.99 | 선택 | 단가. |
| `taxinvoice.items.amount` | number · -99999999999999999 ~ 999999999999999999 | 선택 | 공급가액. |
| `taxinvoice.items.tax` | number · -99999999999999999 ~ 999999999999999999 | 선택 | 세액. 영세 · 면세면 0. |
| `taxinvoice.items.remark` | string · ≤ 100 | 선택 | 비고. |
| `taxinvoice.amount` | number · -99999999999999999 ~ 999999999999999999 | 필수 | 공급가액 합계. |
| `taxinvoice.tax` | number · -99999999999999999 ~ 999999999999999999 | 필수 | 세액 합계. 영세 · 면세면 0. |
| `taxinvoice.totalAmount` | number · -99999999999999999 ~ 999999999999999999 | 필수 | 합계금액: amount + tax. |
| `taxinvoice.cash` | number · -999999999999999999 ~ 999999999999999999 | 선택 | 현금. |
| `taxinvoice.check` | number · -999999999999999999 ~ 999999999999999999 | 선택 | 수표. |
| `taxinvoice.note` | number · -999999999999999999 ~ 999999999999999999 | 선택 | 어음. |
| `taxinvoice.credit` | number · -999999999999999999 ~ 999999999999999999 | 선택 | 외상미수금. |
| `taxinvoice.remark1` | string · ≤ 150 | 선택 | 비고 1. |
| `taxinvoice.remark2` | string · ≤ 150 | 선택 | 비고 2. |
| `taxinvoice.remark3` | string · ≤ 150 | 선택 | 비고 3. |
| `taxinvoice.kwon` | string · ≤ 10 | 선택 | 책번호 권. |
| `taxinvoice.ho` | string · ≤ 10 | 선택 | 책번호 호. |
| `taxinvoice.serialNum` | string · ≤ 30 | 선택 | 일련번호. |
| `taxinvoice.memo` | string · ≤ 200 | 선택 | 등록자 역할의 메모. 국세청에 전송되지 않는 내부 기록입니다. |
| `taxinvoice.attachBizRegistration` | boolean | 선택 | 회원사가 등록해 둔 사업자등록증 사본을 이 문서에 붙일지. |
| `taxinvoice.attachBankBook` | boolean | 선택 | 회원사가 등록해 둔 통장 사본을 이 문서에 붙일지. |
| `issue` | object | 선택 | 발급 옵션. 생략 시 발급기한 초과 허용 · 즉시전송은 회원사 설정을 따르고 알림은 보내지 않습니다. |
| `issue.message` | string · ≤ 200 | 선택 | 발급 메모. 이력(TaxinvoiceLog)에 남습니다. |
| `issue.allowOverIssueDueDate` | boolean | 선택 | 발급기한을 넘겨도 발급할지. 넘겨 발급하면 지연발급 가산세 대상이 됩니다. 생략 시 회원사의 지연발급 허용 설정을 따릅니다. |
| `issue.immediateSubmit` | boolean | 선택 | 국세청에 즉시 전송할지. 생략 시 회원사의 전송 방식 설정을 따릅니다. 전송하고 나면 발급취소가 불가능해집니다. |
| `issue.notification` | object | 선택 | 공급받는자에게 나갈 알림: 메일 · 문자 · 팩스 · 알림톡. 생략 시 보내지 않습니다. |
| `issue.notification.email` | object | 선택 | 알림 메일. 생략 시 보내지 않습니다. 담당자 email 로 나갑니다. |
| `issue.notification.email.send` | boolean | 필수 | 보낼지. 블록을 주면 필수입니다. |
| `issue.notification.email.subject` | string | 선택 | 메일 제목. 생략 시 바로빌 기본 제목. |
| `issue.notification.message` | object | 선택 | 알림 문자. 생략 시 보내지 않습니다. 담당자 hp 로 나갑니다. |
| `issue.notification.message.send` | boolean | 필수 | 보낼지. 블록을 주면 필수입니다. 건당 과금되며 본문 앞에 [바로빌] 이 붙습니다. |
| `issue.notification.message.senderNum` | string | 선택 | 발신번호. 회원사에 사전등록되고 호출 계정이 쓸 수 있는 번호여야 합니다. 쓸 수 없는 번호면 문서는 그대로 처리하고 문자만 보내지 않습니다(SKIPPED). 생략 시 바로빌 대표번호. |
| `issue.notification.fax` | object | 선택 | 알림 팩스. 생략 시 보내지 않습니다. 담당자 fax 로 나가며 보내는 내용은 세금계산서 자체입니다. |
| `issue.notification.fax.send` | boolean | 필수 | 보낼지. 블록을 주면 필수입니다. 쪽수만큼 과금됩니다. |
| `issue.notification.fax.senderNum` | string | 선택 | 발신번호. 회원사에 등록된 팩스 발신번호여야 합니다. send 가 true 면 필수. |
| `issue.notification.kakaotalk` | object | 선택 | 알림톡. 생략 시 보내지 않습니다. 담당자 hp 로 나갑니다. |
| `issue.notification.kakaotalk.send` | boolean | 필수 | 보낼지. 블록을 주면 필수입니다. 건당 과금되며 바로빌 채널 · 바로빌 템플릿으로 나갑니다. |

## Response (HTTP 200)

| 이름 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `status` | integer | 필수 | HTTP 상태코드와 같은 값. |
| `code` | string | 필수 | 성공은 `OK`, 실패는 오류 코드. |
| `message` | string | 선택 | 실패 사유. 성공이면 null. |
| `data` | object | 필수 | 응답 값. 실패면 null. |
| `data.taxinvoice` | object | 필수 | 처리한 문서. 요청한 문서 항목(공급자 · 공급받는자 · 품목 · 금액)을 그대로 돌려주고 아래 항목이 더해집니다. |
| `data.taxinvoice.taxinvoiceId` | string | 선택 | 바로빌이 채번한 문서 식별자. 기본 축이며 등록 · 발급 응답에서 받아 두었다가 이후 조작에 씁니다. 이 API 로 만든 문서는 yyyyMMdd + TI + 12 자리(22 자)입니다. |
| `data.taxinvoice.mgtKey` | string | 선택 | 등록자가 붙인 관리번호. 등록자 사업자번호와 짝으로도 문서를 지목합니다. |
| `data.taxinvoice.issueType` | string · enum | 필수 | 발급 방향. 값: `NORMAL` 정발행, `REVERSE` 역발행, `BROKER` 위수탁. |
| `data.taxinvoice.invoiceType` | string · enum | 필수 | 세금계산서 종류. 서버가 정합니다. 값: `TAX` 과세, `ZERO` 영세, `FREE` 면세 외 위수탁 · 수입 · 수정 조합. |
| `data.taxinvoice.nts` | object | 필수 | 국세청: 승인번호와 전송 경과. |
| `data.taxinvoice.nts.ntsId` | string | 선택 | 국세청 승인번호. 발급할 때 바로빌이 채번해 국세청에 넘기는 값으로, 발급 전이면 null입니다. |
| `data.taxinvoice.nts.submitDt` | string · yyyy-MM-dd'T'HH:mm:ss | 선택 | 국세청에 보낸 일시. |
| `data.taxinvoice.nts.resultCode` | string · enum | 선택 | 국세청 처리 결과 코드. 결과를 받기 전이면 null. 값: `SUC001` 성공, `ERR001` 공급사업자사업자번호 오류, `ERR002` 공급받는자사업자번호 오류 외. |
| `data.taxinvoice.progress` | object | 필수 | 진행 상태와 단계별 일시. |
| `data.taxinvoice.progress.status` | string · enum | 필수 | 지금 문서가 어느 상태인가. 값: `TEMP` 임시저장, `ISSUE` 발행, `ISSUE_CANCEL` 발행 취소, `STANDBY` 전송대기, `SUBMIT` 전송중, `SUCCESS` 전송완료, `FAILURE` 전송실패 외. |
| `data.taxinvoice.progress.issueDt` | string · yyyy-MM-dd'T'HH:mm:ss | 선택 | 발급 일시. |
