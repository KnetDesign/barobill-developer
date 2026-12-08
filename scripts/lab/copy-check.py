"""화면설계서 목업 문구 ↔ 구현 문구(app/data/content/main.json) 대조.
결과: app/data/lab/copy-check.json — 워크스페이스 '설계 기준' 탭의 문구 대조 패널용.
실행: python3 scripts/lab/copy-check.py   (--check: 결과가 최신인지만 확인)

판정 (단위 = 목업의 텍스트 조각, <br> 기준으로 나눔)
- match  : 구현 문구에 그대로 있음(공백·문장부호 무시)
- differ : 그대로는 없고 비슷한 구현 문구가 있음(유사도 0.55 이상) → 어느 쪽이 맞는지 판단 필요
- missing: 구현에 없음 → 의도적 생략인지, 빠뜨린 것인지 판단 필요
- extra  : 구현에만 있는 문구 → 설계서에 먼저 적어 둘 대상
"""
import json, re, sys, pathlib, difflib
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / 'docs/wireframe/source.html'
CONTENT = ROOT / 'app/data/content/main.json'
OUT = ROOT / 'app/data/lab/copy-check.json'
VOID = {'br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr'}
SKIP_CLS = {'lv', 'rs-fold', 'ann', 'dz', 'sec-name', 'cap', 'vg-zoom', 'vgal'}
# 워크스페이스 섹션 id → (화면설계 섹션 id, content 키)
MAP = {'m01': 'hero', 'm02': 'why', 'm02-1': 'stability', 'm02-2': 'integration', 'm02-3': 'cost',
       'm02-4': 'start', 'm03': 'solutions', 'm04': 'cases', 'main-s10': 'faq', 'main-s11': 'cta'}


class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []

    def cls(self):
        return set((self.attrs.get('class') or '').split())


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.cur = Node('root', [])

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_endtag(self, tag):
        c = self.cur
        while c is not None and c.tag != tag:
            c = c.parent
        if c is not None and c.parent is not None:
            self.cur = c.parent

    def handle_data(self, d):
        self.cur.kids.append(d)


def walk(n):
    for k in n.kids:
        if isinstance(k, Node):
            yield k
            yield from walk(k)


def units(n, out):
    """요소별 직접 텍스트를 <br> 기준으로 나눠 조각 목록으로."""
    if n.tag in ('style', 'script') or n.cls() & SKIP_CLS:
        return
    # 이미지·도식 자리표시(내용 설명·제작 사양) — 고객 로고 칸(span.ph, 사양 없음)은 문구로 본다
    if n.cls() & {'ph', 'ph-a', 'mimg'} and (n.tag == 'div' or 'data-dim' in n.attrs or n.cls() & {'ph-a', 'mimg'}):
        return
    buf = []
    def flush():
        t = re.sub(r'\s*[−+→›]$', '', re.sub(r'\s+', ' ', ''.join(buf)).strip())
        if len(norm(t)) >= 2 and not re.fullmatch(r'\d+', norm(t)):
            out.append(t)
        buf.clear()
    for k in n.kids:
        if isinstance(k, str):
            buf.append(k)
        elif k.tag == 'br':
            flush()
        else:
            flush()
            units(k, out)
    flush()


def norm(s):
    return re.sub(r'[\s·,.\'"“”‘’!?:()\[\]·\-–—/]+', '', s)


def leaves(o, out):
    if isinstance(o, str):
        if not re.match(r'^(i-|/|#|https?:)', o):
            out.append(o)
    elif isinstance(o, list):
        for x in o:
            leaves(x, out)
    elif isinstance(o, dict):
        for x in o.values():
            leaves(x, out)


def impl_strings(sec, concept):
    out = []
    leaves({k: v for k, v in sec.items() if k not in ('a', 'b')}, out)
    if concept in sec:
        leaves(sec[concept], out)
    seen, res = set(), []
    for s in out:
        if s not in seen:
            seen.add(s)
            res.append(s)
    return res


def covered(w, impl, corpus):
    """'도입 시기 2012년'처럼 구현에서 라벨·값이 나뉘어 있어도, 조각들이 모두 구현에 있으면 일치로 본다."""
    for i in sorted(impl, key=len, reverse=True):
        if len(i) >= 2 and i in w:
            rest = [x for x in w.split(i) if x]
            if rest and all(x in corpus for x in rest):
                return True
    return False


def compare(wire, impl):
    corpus = norm(' '.join(impl))
    wcorpus = norm(' '.join(wire))
    rows, seen = [], set()
    for w in wire:
        if norm(w) in seen:
            continue
        seen.add(norm(w))
        if norm(w) in corpus or covered(norm(w), [norm(i) for i in impl], corpus):
            rows.append({'s': 'match', 'w': w})
            continue
        best, score = None, 0.0
        for i in impl:
            r = difflib.SequenceMatcher(None, norm(w), norm(i)).ratio()
            if r > score:
                best, score = i, r
        rows.append({'s': 'differ', 'w': w, 'i': best, 'r': round(score, 2)} if score >= 0.55 else {'s': 'missing', 'w': w})
    for i in impl:
        if norm(i) not in wcorpus and not any(r.get('i') == i for r in rows):
            rows.append({'s': 'extra', 'i': i})
    return rows


def main():
    p = P()
    p.feed(SRC.read_text(encoding='utf8'))
    page = next(n for n in walk(p.root) if n.tag == 'section' and n.attrs.get('id') == 'p-main')
    secs, idx = {}, 0
    for n in walk(page):
        if n.tag == 'div' and 'sec' in n.cls():
            idx += 1
            secs[n.attrs.get('id') or f'main-s{idx:02d}'] = n
    content = json.loads(CONTENT.read_text(encoding='utf8')) if CONTENT.exists() else {}
    result = {}
    for sid, key in MAP.items():
        sec = secs.get(sid)
        body = next((k for k in sec.kids if isinstance(k, Node) and 'body' in k.cls()), None) if sec else None
        if body is None or key not in content:
            continue
        variants = [n for n in walk(body) if 'variant' in n.cls()]
        pick = [v for v in variants if 'data-pick' in v.attrs]
        ca = [v for v in variants if v.attrs.get('data-concept') == 'a'] or pick
        cb = [v for v in variants if v.attrs.get('data-concept') == 'b'] or [v for v in pick if v not in ca] or ca
        entry = {}
        for c, roots in (('a', ca), ('b', cb)):
            wire = []
            for root in (roots or ([body] if not variants else [])):
                units(root, wire)
            if not wire:
                continue
            rows = compare(wire, impl_strings(content[key], c))
            entry[c] = {'rows': rows, 'count': {k: sum(1 for r in rows if r['s'] == k) for k in ('match', 'differ', 'missing', 'extra')}}
        result[sid] = entry
    out = json.dumps({'generatedBy': 'scripts/lab/copy-check.py', 'sections': result}, ensure_ascii=False, indent=1) + '\n'
    if '--check' in sys.argv:
        if not OUT.exists() or OUT.read_text(encoding='utf8') != out:
            print('copy-check.json 이 최신이 아닙니다 → npm run lab:copy', file=sys.stderr)
            sys.exit(1)
        print('copy-check ok')
        return
    OUT.write_text(out, encoding='utf8')
    for sid, e in result.items():
        print(sid, {c: v['count'] for c, v in e.items()})


main()
