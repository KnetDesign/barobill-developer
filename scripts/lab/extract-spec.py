"""화면설계 원본(docs/wireframe/source.html)에서 페이지·섹션·디자이너 주석(기획 의도·동작 명세)을 뽑아
app/data/lab/wireframe-spec.json 으로 저장한다. (Design Lab 워크스페이스의 '설계 기준' 패널용)
실행: python3 scripts/lab/extract-spec.py
"""
import json, re, pathlib
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / 'docs/wireframe/source.html'
OUT = ROOT / 'app/data/lab/wireframe-spec.json'
VOID = {'br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr'}


class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []

    def cls(self):
        return (self.attrs.get('class') or '').split()

    def text(self):
        out = []
        for k in self.kids:
            if isinstance(k, str):
                out.append(k)
            elif k.tag in ('ul', 'ol', 'script', 'style', 'button') or 'vgal' in k.cls() or 'vg-zoom' in k.cls():
                continue
            elif k.tag == 'br':
                out.append(' ')
            else:
                out.append(k.text())
        return re.sub(r'\s+', ' ', ''.join(out)).strip()

    def find_all(self, pred):
        for k in self.kids:
            if isinstance(k, Node):
                if pred(k):
                    yield k
                yield from k.find_all(pred)


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('root', [])
        self.cur = self.root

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


def lines_of(node, depth=0, out=None):
    """dl/ul/ol/h5/p 를 들여쓰기 줄 목록으로."""
    out = [] if out is None else out
    for k in node.kids:
        if not isinstance(k, Node):
            continue
        c = k.cls()
        if k.tag in ('script', 'style') or 'vgal' in c or 'dz-cl' in c and False:
            continue
        if k.tag == 'dt':
            out.append({'d': depth, 't': k.text(), 'k': 1})
        elif k.tag == 'dd':
            t = k.text()
            if t:
                out.append({'d': depth + 1, 't': t})
            lines_of(k, depth + 1, out)
        elif k.tag in ('h5', 'h6'):
            out.append({'d': depth, 't': k.text(), 'k': 1})
        elif k.tag in ('ul', 'ol'):
            for li in [x for x in k.kids if isinstance(x, Node) and x.tag == 'li']:
                t = li.text()
                if t:
                    out.append({'d': depth + (1 if k.parent.tag in ('dd', 'li') else 0), 't': t})
                for sub in [x for x in li.kids if isinstance(x, Node) and x.tag in ('ul', 'ol', 'div')]:
                    lines_of(Node('wrap', [], li) if sub.tag == 'div' else _wrap(sub, li), depth + 1 + (1 if k.parent.tag in ('dd', 'li') else 0), out)
        elif k.tag == 'p' and 'dz-cl' in c:
            out.append({'d': depth, 't': k.text(), 'k': 2})
        elif k.tag in ('dl', 'div', 'p') and 'vgal' not in c:
            if k.tag == 'p' and k.text():
                out.append({'d': depth, 't': k.text()})
            else:
                lines_of(k, depth, out)
    return out


def _wrap(n, parent):
    w = Node('wrap', [], parent)
    w.kids = [n]
    return w


def main():
    p = P()
    p.feed(SRC.read_text(encoding='utf8'))
    pages = []
    for page in p.root.find_all(lambda n: n.tag == 'section' and 'page' in n.cls() and (n.attrs.get('id') or '').startswith('p-')):
        pid = page.attrs['id'][2:]
        secs = []
        idx = 0
        for sec in page.find_all(lambda n: n.tag == 'div' and 'sec' in n.cls()):
            idx += 1
            if not sec.attrs.get('id'):
                sec.attrs['id'] = f'{pid}-s{idx:02d}'
            name_el = next(sec.find_all(lambda n: 'sec-name' in n.cls()), None)
            name = name_el.text().replace('DARK', '').strip() if name_el else sec.attrs['id']
            dz = next(sec.find_all(lambda n: 'dz' in n.cls()), None)
            blocks = []
            if dz:
                for s in [x for x in dz.find_all(lambda n: n.tag == 'section' and next((y for y in n.kids if isinstance(y, Node) and y.tag == 'h4'), None))]:
                    h4 = next(y for y in s.kids if isinstance(y, Node) and y.tag == 'h4')
                    title = re.sub(r'^\d+\s*', '', h4.text())
                    common, by = [], {}
                    for k in s.kids:
                        if not isinstance(k, Node) or k is h4:
                            continue
                        con = k.attrs.get('data-concept')
                        ls = lines_of(_wrap(k, s))
                        if con in ('a', 'b'):
                            by.setdefault(con, []).extend(ls)
                        else:
                            common.extend(ls)
                    blocks.append({'title': title, 'common': common, 'concept': by})
            ann = next((y for y in sec.kids if isinstance(y, Node) and 'ann' in y.cls()), None)
            if not blocks and ann:
                ls = []
                for k in ann.kids:
                    if not isinstance(k, Node) or 'sec-name' in k.cls():
                        continue
                    if k.tag == 'h4':
                        ls.append({'d': 0, 't': k.text(), 'k': 1})
                    elif k.tag == 'details':
                        sm = next((y for y in k.kids if isinstance(y, Node) and y.tag == 'summary'), None)
                        ls.append({'d': 0, 't': sm.text() if sm else '상세', 'k': 1})
                        ls.extend(lines_of(k, 0))
                    else:
                        ls.extend(lines_of(_wrap(k, ann)))
                blocks.append({'title': '설계 주석', 'common': ls, 'concept': {}})
            variants = sorted({v.attrs.get('data-v') for v in sec.find_all(lambda n: 'variant' in n.cls() and n.attrs.get('data-v'))} - {None})
            secs.append({'id': sec.attrs['id'], 'name': name, 'dark': 'dark-tag' in str([c.cls() for c in sec.find_all(lambda n: True)][:400]), 'wireVariants': variants, 'blocks': blocks})
        title_el = next(page.find_all(lambda n: n.tag in ('h2', 'h1')), None)
        pages.append({'id': pid, 'title': title_el.text() if title_el else pid, 'sections': secs})
    OUT.write_text(json.dumps({'source': 'docs/wireframe/source.html', 'pages': pages}, ensure_ascii=False, indent=1), encoding='utf8')
    print('pages', len(pages), 'sections', sum(len(x['sections']) for x in pages), '->', OUT.relative_to(ROOT))


main()
