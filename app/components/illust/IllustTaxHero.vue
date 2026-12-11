<script setup lang="ts">
/** 1-1 전자세금계산서 Hero — 화면설계서 예시 B: BAROBILL API 패널(뒤, 왼쪽 위) + 세금계산서(앞, 오른쪽 아래) + 전송 완료 인장 + 국세청 인장(연하게, 우측 하단 뒤) */
</script>

<template>
  <IllustStage label="바로빌 API가 전자세금계산서를 발행해 국세청 전송까지 완료하는 모습">
    <IllustSeal class="absolute right-[0%] bottom-[0%] w-[34%]" />
    <IllustCodePanel title="BAROBILL API" status="200 OK" :rows="6" class="absolute top-[7%] left-[5%] w-[54%]" />
    <IllustInvoice stamp="전송 완료" class="absolute top-[30%] left-[36%] w-[52%]" />
  </IllustStage>
</template>
