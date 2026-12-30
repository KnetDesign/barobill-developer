# 일반(수정)세금계산서 저장 + 발급

- 주소: `https://ws.dev.baroservice.com/TI.asmx`
- 함수: `RegistAndIssueTaxInvoice`

## Parameters

| 이름 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `CERTKEY` | string | 필수 | 연동인증키. 호출하는 쪽을 나타냅니다. |
| `CorpNum` | string · 10 | 필수 | 공급자의 사업자번호. 하이픈(-)을 제외한 숫자만 입력. 호출하는 쪽을 나타냅니다. |
| `Invoice` | TaxInvoice | 필수 | 세금계산서 내용. ("일반세금계산서"와 "수정세금계산서"는 세금계산서의 내용에 따라 결정됩니다.) |
| `Invoice.InvoicerParty` | InvoiceParty | 필수 | 공급자 정보. |
| `Invoice.InvoicerParty.ContactID` | string · ≤ 20 | 조건부 | 바로빌 회원 아이디. 대소문자 구분. 정발급 : 공급자 필수 · 역발행 : 공급자, 공급받는자 필수 · 위수탁 : 수탁자 필수. |
| `Invoice.InvoicerParty.CorpNum` | string | 필수 | 사업자번호. 하이픈(-)을 제외한 숫자만 입력. 사업자 10자리 · 개인 주민등록번호 13자리 · 외국인 "9999999999999" |
| `Invoice.InvoicerParty.MgtNum` | string · ≤ 100 | 조건부 | 관리번호. 연동사에서 세금계산서에 부여하는 고유키 값. 정발급 : 공급자 필수 · 역발행 : 공급받는자 필수 · 위수탁 : 수탁자 필수. / 와 , 는 쓸 수 없습니다. |
| `Invoice.InvoicerParty.CorpName` | string · ≤ 200 | 필수 | 회사명. 특수문자 사용 불가. 예) "㈜" 는 "(주)"로 입력. |
| `Invoice.InvoicerParty.TaxRegID` | string · 4 | 선택 | 종사업장 식별번호. 숫자 4자리. |
| `Invoice.InvoicerParty.CEOName` | string · ≤ 100 | 필수 | 대표자명. |
| `Invoice.InvoicerParty.Addr` | string · ≤ 300 | 선택 | 주소. |
| `Invoice.InvoicerParty.BizClass` | string · ≤ 100 | 선택 | 업종. |
| `Invoice.InvoicerParty.BizType` | string · ≤ 100 | 선택 | 업태. |
| `Invoice.InvoicerParty.ContactName` | string · ≤ 100 | 선택 | 담당자명. |
| `Invoice.InvoicerParty.TEL` | string · ≤ 20 | 선택 | 전화번호. |
| `Invoice.InvoicerParty.HP` | string · ≤ 20 | 선택 | 휴대폰. 문자전송 시 수신번호로 사용. |
| `Invoice.InvoicerParty.Email` | string · ≤ 100 | 선택 | 이메일. 발급 알림 메일을 받을 주소. 비우면 알림 메일을 보내지 않음. |
| `Invoice.InvoiceeParty` | InvoiceParty | 필수 | 공급받는자 정보. 항목은 공급자 정보(InvoicerParty)와 같습니다. |
| `Invoice.BrokerParty` | InvoiceParty | 조건부 | 수탁자 정보. 위수탁 세금계산서의 경우 필수. |
| `Invoice.IssueDirection` | int · enum | 필수 | 발급방향. 값: `1` 정발급, `2` 역발행. |
| `Invoice.TaxInvoiceType` | int · enum | 필수 | 세금계산서 형태. 값: `1` 세금계산서, `2` 계산서, `4` 위수탁세금계산서, `5` 위수탁계산서. |
| `Invoice.TaxType` | int · enum | 필수 | 과세형태. 값: `1` 과세, `2` 영세, `3` 면세. |
| `Invoice.PurposeType` | int · enum | 필수 | 영수/청구형태. 값: `1` 영수, `2` 청구, `0` 해당없음. |
| `Invoice.ModifyCode` | string · enum | 조건부 | 수정사유 코드. 수정세금계산서 작성 시 필수. 값: `1` 기재사항의 착오/정정, `2` 공급가액의 변동, `3` 재화의 환입, `4` 계약의 해제, `5` 내국신용장 사후개설, `6` 착오에 의한 이중발급. |
| `Invoice.Kwon` | string · ≤ 10 | 선택 | 권. 국세청으로 전송되지 않는 값입니다. |
| `Invoice.Ho` | string · ≤ 10 | 선택 | 호. 국세청으로 전송되지 않는 값입니다. |
| `Invoice.SerialNum` | string · ≤ 30 | 선택 | 일련번호. 국세청으로 전송되지 않는 값입니다. |
| `Invoice.Cash` | string | 선택 | 현금. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.ChkBill` | string | 선택 | 수표. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.Note` | string | 선택 | 어음. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.Credit` | string | 선택 | 외상미수금. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.WriteDate` | string · yyyyMMdd | 선택 | 작성일자. 미입력 시 기본값은 현재일자. |
| `Invoice.AmountTotal` | string | 필수 | 공급가액. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.TaxTotal` | string | 필수 | 세액. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.TotalAmount` | string | 필수 | 합계금액. 소수점 불가, 컴마(,)를 제외한 숫자만 입력. |
| `Invoice.Remark1` | string · ≤ 150 | 조건부 | 비고1. 공급받는자가 "외국인" 인 경우 외국인 등록번호 또는 여권번호 · 수정 세금계산서인 경우 원본 세금계산서의 국세청 승인번호. |
| `Invoice.Remark2` | string · ≤ 150 | 선택 | 비고2. |
| `Invoice.Remark3` | string · ≤ 150 | 선택 | 비고3. |
| `Invoice.TaxInvoiceTradeLineItems` | TaxInvoiceTradeLineItem[] | 필수 | 품목 상세 목록. 최대 99개까지 등록 가능. |
| `Invoice.TaxInvoiceTradeLineItems.PurchaseExpiry` | string · yyyyMMdd | 선택 | 공급일자. |
| `Invoice.TaxInvoiceTradeLineItems.Name` | string · ≤ 100 | 선택 | 품목. |
| `Invoice.TaxInvoiceTradeLineItems.Information` | string · ≤ 60 | 선택 | 규격. |
| `Invoice.TaxInvoiceTradeLineItems.ChargeableUnit` | string | 선택 | 수량. 소수점 2자리 허용. |
| `Invoice.TaxInvoiceTradeLineItems.UnitPrice` | string | 선택 | 단가. 소수점 2자리 허용. |
| `Invoice.TaxInvoiceTradeLineItems.Amount` | string | 선택 | 공급가액. 소수점 불가. |
| `Invoice.TaxInvoiceTradeLineItems.Tax` | string | 선택 | 세액. 소수점 불가. |
| `Invoice.TaxInvoiceTradeLineItems.Description` | string · ≤ 100 | 선택 | 비고. |
| `SendSMS` | boolean | 필수 | 문자메세지 전송여부. (공급받는자 정보의 "휴대폰" 항목이 설정되지 않은 경우 전송되지 않습니다.) |
| `ForceIssue` | boolean | 필수 | 가산세 발생이 예상되는 경우에도 발급할지 여부. (`true` 로 설정하더라도 국세청 전송설정의 "지연발급" 설정이 `차단`인 경우 발급이 되지 않습니다.) |
| `MailTitle` | string · ≤ 300 | 선택 | 공급받는자에게 발송되는 이메일의 제목. (입력하지 않은 경우 바로빌에서 지정한 기본 이메일 제목으로 전송됩니다.) |

## Return

| 이름 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `RegistAndIssueTaxInvoiceResult` | int | 리턴값 | 처리 결과. `값 == 1`:성공, `값 < 0`:실패 (오류코드) |
