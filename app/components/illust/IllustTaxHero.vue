<script setup lang="ts">
/** 1-1 전자세금계산서 Hero — 화면설계서 예시 B: BAROBILL API 패널(뒤, 왼쪽 위) + 세금계산서(앞, 오른쪽 아래) + 전송 완료 인장 + 국세청 인장(연하게, 우측 하단 뒤) */
const lines: [string, ('k' | 's' | 'n' | 'm' | 'o' | 't')?][][] = [
  [['발행 ', 'k'], ['전자세금계산서', 't']],
  [['{', 'm']],
  [['  공급자: ', 't'], ['"(주)바로상사"', 's']],
  [['  공급받는자: ', 't'], ['"(주)한빛유통"', 's']],
  [['  합계금액: ', 't'], ['1100000', 'n']],
  [['}', 'm']]
]
</script>

<template>
  <IllustStage label="바로빌 API로 전자세금계산서를 발행하고 국세청 전송까지 완료한 모습">
    <IllustSeal class="absolute right-[1%] bottom-[2%] w-[30%]" />
    <IllustCodePanel title="BAROBILL API" :lines="lines" status="200 OK" class="absolute top-[6%] left-[4%] w-[50%]" />
    <IllustInvoice stamp="국세청 전송 완료" class="absolute top-[24%] left-[40%] w-[52%]" />
  </IllustStage>
</template>
