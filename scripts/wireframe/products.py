# 화면설계서 HTML → API 상품 상세 데이터(JSON). 1-1과 같은 골격(섹션 9개)인 상품만 대상.
# 사용: python3 -I scripts/wireframe/products.py <source.html> app/data/products/generated.json
# 문구는 원문 그대로 가져오고, 링크·아이콘만 사이트 규칙으로 붙인다. 손으로 고치지 말고 화면설계서를 고친 뒤 다시 생성한다.
import sys, json, re
from bs4 import BeautifulSoup

SRC, OUT = sys.argv[1], sys.argv[2]
DOCS = 'https://dev2.dev.barobill.co.kr/docs/guides/introduction'
PAGES = {  # 화면설계서 id → slug (utils/site.ts 라우트와 같게)
  'p-cashbill': 'cash-receipt', 'p-hometax': 'hometax', 'p-card': 'card', 'p-bank': 'bank-account',
  'p-corp': 'business-status', 'p-sms': 'sms', 'p-kakao': 'kakao', 'p-fax': 'fax',
  'p-holder': 'account-holder', 'p-third': 'third-party-issuance', 'p-edoc': 'e-document'
}
PRODUCTS = {  # 상품명 → (경로, 아이콘) — 메뉴(utils/site.ts)와 같게
  '전자세금계산서': ('/api/tax-invoice', 'i-tabler-file-invoice'), '전자세금계산서 구축형': ('/api/tax-invoice-onpremise', 'i-tabler-server-2'),
  '현금영수증': ('/api/cash-receipt', 'i-tabler-receipt'), '전자문서': ('/api/e-document', 'i-tabler-file-certificate'),
  '계좌 통합 조회': ('/api/bank-account', 'i-tabler-building-bank'), '카드 통합 조회': ('/api/card', 'i-tabler-credit-card'),
  '홈택스 매입매출조회': ('/api/hometax', 'i-tabler-report-search'), '사업자등록상태조회': ('/api/business-status', 'i-tabler-id-badge-2'),
  '예금주 성명·실명 조회': ('/api/account-holder', 'i-tabler-user-check'), '예금주 성명 조회': ('/api/account-holder', 'i-tabler-user-check'), '예금주 조회': ('/api/account-holder', 'i-tabler-user-check'),
  '제3자세금계산서발급사실조회': ('/api/third-party-issuance', 'i-tabler-file-search'),
  '카카오 메시지 전송': ('/api/kakao', 'i-tabler-message-chatbot'), '문자 전송': ('/api/sms', 'i-tabler-message-2'), '팩스 전송': ('/api/fax', 'i-tabler-printer')
}
FEATURE_ICONS = ['i-tabler-bolt', 'i-tabler-copy-off', 'i-tabler-history', 'i-tabler-bell', 'i-tabler-users', 'i-tabler-shield-check', 'i-tabler-adjustments', 'i-tabler-clock']
SCENE_ICONS = ['i-tabler-shopping-cart', 'i-tabler-calendar-month', 'i-tabler-arrows-exchange', 'i-tabler-device-desktop']
LINKS = {'signup': '/signup', 'contact': '/support/contact'}

def T(el):
    if el is None: return ''
    el = BeautifulSoup(str(el), 'lxml')
    for lv in el.select('.lv'): lv.decompose()
    return re.sub(r'\s+', ' ', el.get_text(' ')).strip()

def lines(el):
    el = BeautifulSoup(str(el), 'lxml')
    for lv in el.select('.lv'): lv.decompose()
    for br in el.find_all('br'): br.replace_with('\n')
    for tag in el.select('.ptag'): tag.replace_with(f'({tag.get_text().strip()}) ')
    return [re.sub(r'\s+', ' ', x).strip() for x in el.get_text('').split('\n') if x.strip()]

def answer(q):
    """FAQ 한 문항. 답(.a)은 <p> 또는 <div>(정의 목록 dl · 목록 ul · 덧붙임 p 포함)."""
    a = q.find_next_sibling(class_='a')
    if a is None or a.find_previous_sibling(class_='q') is not q: return {'label': T(q), 'content': ''}
    a = BeautifulSoup(str(a), 'lxml').select_one('.a')
    for tag in a.select('.ptag'): tag.replace_with(f'({tag.get_text().strip()}) ')
    it = {'label': T(q)}
    defs = []
    for dt in a.select('dl dt'):
        dd = dt.find_next_sibling('dd'); sub = [T(li) for li in dd.select('li')]
        for u in dd.select('ul'): u.decompose()
        d = {'term': T(dt), 'desc': T(dd)}
        if sub: d['list'] = sub
        defs.append(d)
    lst = [T(li) for u in a.find_all('ul', recursive=False) for li in u.select('li')]
    notes = [T(p) for p in a.find_all('p', recursive=False)]
    for el in a.find_all(['dl', 'ul', 'p'], recursive=False): el.decompose()
    it['content'] = T(a)
    if defs: it['defs'] = defs
    if lst: it['list'] = lst
    if notes: it['note'] = ' '.join(notes)
    return it

def arrow(s): return s.replace('→', '').replace('↗', '').strip()

def product(name):
    for k in sorted(PRODUCTS, key=len, reverse=True):
        if name.startswith(k): return PRODUCTS[k]
    return (None, 'i-tabler-api')

soup = BeautifulSoup(open(SRC, encoding='utf-8').read(), 'lxml')
out = {}
for pid, slug in PAGES.items():
    pg = soup.find(id=pid)
    for t in pg.select('.ann,.vgal,.src,.tw,.vg-zoom,.dz,.need,svg'): t.decompose()
    sec = [s.select_one('.body') for s in pg.select('.sec')]
    assert len(sec) == 9, (pid, len(sec))
    title = T(sec[0].select_one('.h1'))
    name = re.sub(r'\s*API$', '', title)
    chip = T(sec[0].select_one('.chip'))
    btn = [arrow(T(b)) for b in sec[0].select('.btns .btn')]
    hero = {'title': title, 'description': T(sec[0].select_one('.p')),
            'primary': {'label': btn[0], 'to': LINKS['contact']},
            'secondary': {'label': btn[1], 'to': DOCS, 'external': True},
            'image': {'caption': '이미지 박스 · 이 API로 하는 일 (내용 미정)', 'icon': product(name)[1]}}
    if chip and chip != 'BAROBILL API': hero['badge'] = {'label': chip, **({'logo': 'nts'} if '국세청' in chip else {})}
    elif chip: hero['eyebrow'] = chip
    logos = {'title': T(sec[1].select_one('p.small')), 'items': [T(x) for x in sec[1].select('.lg5 .slot')], 'review': '고객 로고 공개 동의 확인 전'}
    # 02
    scenes, structures = [], []
    for i, c in enumerate(sec[3].select('.bt6 > .card')):
        ps = c.find_all('p', recursive=False)
        label, h, d = arrow(T(ps[0])), T(c.select_one('.h3')), T(ps[-1])
        cap = T(c.select_one('.bt-v'))
        img = {'caption': re.sub(r'^이미지\s*·?\s*', '', cap) if cap != '이미지 박스' else '이미지 박스', 'icon': SCENE_ICONS[i % 4]}
        m = re.search(r'\((REF-\d+)\)', img['caption'])
        if m: img['ref'] = m.group(1); img['caption'] = img['caption'].replace(m.group(0), '').strip()
        if 'lk' in c.get('class', []):
            to = '/solutions/resell' if ('재판매' in label or '수익' in h) else '/solutions/platform'
            structures.append({'label': label, 'title': h, 'desc': d, 'to': to, 'image': {**img, 'icon': 'i-tabler-chart-arrows-vertical' if 'resell' in to else 'i-tabler-apps'}})
        else:
            scenes.append({'label': label, 'title': h, 'desc': d, 'image': img})
    useCases = {'eyebrow': T(sec[3].select_one('p.small')), 'title': lines(sec[3].select_one('.h2')), 'scenes': scenes, 'structures': structures}
    # 03
    items = [{'title': T(c.select_one('.h3')), 'desc': T(c.select_one('.small')), 'icon': FEATURE_ICONS[i % len(FEATURE_ICONS)]} for i, c in enumerate(sec[4].select('.g > .card'))]
    spec = []
    for tr in sec[4].select('table.tbl tr'):
        td = tr.find_all('td')
        if len(td) != 2: continue
        ls = []
        for ln in lines(td[1]):
            ls.append({'label': arrow(ln), 'to': LINKS['signup']} if ln.endswith('→') else ln)
        spec.append({'label': T(td[0]), 'lines': ls})
    note = sec[4].find('p', class_='small', recursive=False)
    features = {'title': T(sec[4].select_one('.h2')), 'items': items, 'spec': spec,
                'link': {'label': arrow(T(sec[4].select_one('.spec-doc .btn'))), 'to': DOCS, 'external': True}}
    if note: features['note'] = T(note)
    # 05
    stages = []
    for col in sec[7].select('.cw-col'):
        its = []
        for c in col.select('.cw-c'):
            t = T(c.select_one('.cw-t')); to, ic = product(t)
            it = {'title': t, 'desc': T(c.select_one('.cw-d')), 'icon': ic}
            if 'me' in c.get('class', []): it['current'] = True
            else: it['to'] = to or '/api'
            its.append(it)
        stages.append({'label': T(col.select_one('.cw-h')), 'items': its})
    related = {'title': lines(sec[7].select_one('.h2')), 'stages': stages}
    # 06
    qs = sec[8].select('.faq2 .q'); faq = {'title': T(sec[8].select_one('.h2')), 'items': [answer(q) for q in qs]}
    pc = sec[8].select_one('.pcta'); cb = [arrow(T(b)) for b in pc.select('.btns .btn')]
    cta = {'title': lines(pc.select_one('.pcta-h')), 'primary': {'label': cb[0], 'to': LINKS['signup']}, 'secondary': {'label': cb[1], 'to': LINKS['contact']},
           'docs': {'label': arrow(T(pc.select_one('.link'))), 'to': DOCS, 'external': True}, 'checks': [T(li) for li in pc.select('.pcta-chk li')]}
    desc = hero['description']
    out[slug] = {'slug': slug, 'name': name, 'seo': {'title': f'{title} · 바로빌 개발자센터', 'description': desc}, 'hero': hero, 'logos': logos,
                 'useCases': useCases, 'features': features, 'related': related, 'faq': faq, 'cta': cta}
json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=1)
print(len(out), 'products')
