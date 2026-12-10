# v10(클린 데브) 빌드 결과에서 WHY 섹션만 3열 비주얼 카드형으로 교체한 v10w 생성
import sys, re, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
s = src.read_text()
css = """
.w3h{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-bottom:72px}
.w3h small{display:block;font-size:14px;font-weight:700;letter-spacing:.02em;color:#2962ff;margin-bottom:14px}
.w3h h2{font-size:40px;line-height:54px;font-weight:800;letter-spacing:-.03em;color:#171717}
.w3h p{font-size:17px;line-height:28px;color:#6b7280;text-align:right}
.w3g{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}
.w3c{text-align:center}.w3c>b{display:block;font-size:24px;line-height:32px;font-weight:700;color:#262a33;margin-bottom:24px}
.w3v{height:320px;border:1.5px dashed #e3e6ec;border-radius:10px;background:#fafbfd;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden}
.w3c>p{margin-top:22px;font-size:15.5px;line-height:26px;color:#6b7280;padding:0 4px}
.w3n{font-size:76px;line-height:1;font-weight:800;letter-spacing:-.03em;color:#2962ff}
.w3v .lb{margin-top:20px;font-size:14px;color:#374151}
.w3v .bar{margin-top:16px;width:240px;height:8px;border-radius:8px;background:#e8ebf0;overflow:hidden}.w3v .bar i{display:block;height:100%;width:93.3%;background:#2962ff;border-radius:8px}
.w3v .ft{margin-top:16px;font-size:12px;color:#9aa1ad}
.w3w{width:300px;background:#fff;border:1px solid #e6e9ef;border-radius:12px;box-shadow:0 12px 32px rgba(17,24,39,.08);text-align:left}
.w3w .tb{display:flex;align-items:center;gap:6px;padding:12px 14px;border-bottom:1px solid #eef0f4}.w3w .tb i{width:8px;height:8px;border-radius:50%}.w3w .tb span{margin-left:auto;font-size:11px;color:#9aa1ad}
.w3w .bd{padding:16px 16px 14px;display:flex;flex-direction:column;gap:12px}.w3w .r{display:flex;gap:8px}.w3w .r i{height:7px;border-radius:4px;background:#cfd6e2}
.w3w .ok{align-self:flex-end;font-size:11px;font-weight:700;color:#16a34a;background:#e8f7ee;padding:5px 12px;border-radius:999px}
.w3b{width:272px;display:flex;flex-direction:column;align-items:center}.w3b .cap{font-size:12px;color:#9aa1ad;margin-bottom:28px}
.w3b .ch{width:100%;height:176px;display:flex;align-items:flex-end;justify-content:space-around;border-bottom:1px solid #e3e6ec}
.w3b .col{display:flex;flex-direction:column;align-items:center;width:56px}.w3b .col i{display:block;width:56px;border-radius:6px 6px 0 0;background:#d9dde6}
.w3b .col.me i{background:#2962ff}.w3b .col em{font-style:normal;font-size:15px;font-weight:800;color:#2962ff;margin-bottom:8px}
.w3b .xl{width:100%;display:flex;justify-content:space-around;margin-top:10px;font-size:12px;color:#6b7280}.w3b .xl span{width:56px;text-align:center}.w3b .xl span:first-child{color:#2962ff;font-weight:700}
@media(max-width:1024px){.w3h{flex-direction:column;align-items:flex-start;margin-bottom:48px}.w3h p{text-align:left}.w3h h2{font-size:32px;line-height:44px}.w3g{gap:20px}.w3v{height:280px}.w3n{font-size:60px}.w3w,.w3b{transform:scale(.86)}}
@media(max-width:860px){.w3g{grid-template-columns:1fr;gap:44px}.w3v{height:300px}.w3w,.w3b{transform:none}}
@media(max-width:480px){.w3h h2{font-size:26px;line-height:36px}.w3h p{font-size:15px;line-height:24px}.w3c>b{font-size:20px;margin-bottom:16px}.w3v{height:260px}.w3n{font-size:56px}.w3w{width:260px}.w3b{width:240px}.w3v .bar{width:200px}}
"""
r = lambda w,c='#cfd6e2',ml=0: f'<i style="width:{w}px;background:{c};margin-left:{ml}px"></i>'
sec = f'''<section class="sec"><div class="wrap"><div class="w3h" data-rv><div><small>WHY BAROBILL</small><h2>기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지</h2></div><p>바로빌은 2009년부터 쌓아 온 운영 노하우,<br>빠르고 간편한 연동, 합리적인 단가로 선택받습니다.</p></div>
<div class="w3g">
<div class="w3c" data-rv><b>운영 안정성</b><div class="w3v"><div class="w3n">93.3%</div><div class="lb">2009년 연동 고객 유지율</div><div class="bar"><i></i></div><div class="ft">2026년 11월 조사 기준</div></div><p>오랜 운영 경험과 안정적인 처리 환경을 바탕으로 기업의 지속적인 서비스 운영을 지원합니다.</p></div>
<div class="w3c" data-rv><b>연동 편의성</b><div class="w3v"><div class="w3w"><div class="tb"><i style="background:#f05252"></i><i style="background:#f5b70a"></i><i style="background:#22c55e"></i><span>barobill · docs</span></div><div class="bd"><div class="r">{r(44,'#2962ff')}{r(120)}</div><div class="r">{r(72,'#a9bcf5',14)}{r(96,'#e3e7ee')}</div><div class="r">{r(118,'#cfd6e2',14)}</div><div class="r">{r(40,'#2962ff')}{r(76)}</div><div class="r">{r(56,'#e3e7ee')}</div><span class="ok">200 OK</span></div></div></div><p>인증키 즉시 발급부터 무료 테스트, AI 친화적인 개발 문서까지. 개발 부담을 줄이고 효율적인 연동을 지원합니다.</p></div>
<div class="w3c" data-rv><b>비용 경쟁력</b><div class="w3v"><div class="w3b"><div class="cap">기본료 · 도입비 · 유지보수비 비교</div><div class="ch"><div class="col me"><em>0원</em><i style="height:16px"></i></div><div class="col"><i style="height:150px"></i></div><div class="col"><i style="height:166px"></i></div></div><div class="xl"><span>바로빌</span><span>A사</span><span>B사</span></div></div></div><p>합리적인 이용 단가로 초기 도입부터 지속적인 서비스 운영까지 기업의 비용 부담을 줄입니다.</p></div>
</div></div></section>'''
a = s.find('<section class="sec"><div class="wrap"><div class="hd " data-rv><h2>기업이 원하는 API')
assert a > 0
b = s.find('</section>', a) + len('</section>')
s = s[:a] + sec + s[b:]
s = s.replace('</style>', css + '</style>', 1)
out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s); print('wrote', out, len(s))
