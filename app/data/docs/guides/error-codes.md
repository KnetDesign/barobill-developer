# 오류 코드로 찾기

> REST와 SOAP 오류 코드를 읽는 법과 자주 나는 오류 코드별 원인, 확인할 것, 고치는 법을 안내합니다.

## REST 오류 코드

HTTP 상태와 오류 본문의 `code` 읽기. 자주 나는 코드:

| 코드 | HTTP |
|---|---|
| `INVALID_API_KEY` | 401 |
| `API_KEY_ENVIRONMENT_MISMATCH` | 401 |
| `INVALID_USER_ID_HEADER` | 401 |
| `UNLINKED_USER_ID_HEADER` | 403 |
| `CERTIFICATE_NOT_REGISTERED` | 409 |
| `MGT_KEY_DUPLICATED` | 409 |

## SOAP 오류 코드

음수 리턴값과 `GetErrString` 읽기. 자주 나는 코드:

| 코드 | 뜻 |
|---|---|
| `-10001` | SOAP 인증키와 연결된 연계사가 아님 |
| `-10002` | SOAP 인증키를 찾을 수 없음 |
| `-24005` | 사업자번호와 아이디가 맞지 않음 |
| `-26001` | 공동인증서 미등록 |
| `-21002` | 문서 정보 없음 |
| `-11024` | 공급자 관리번호 중복 |
