"""레퍼런스 카드 생성 + 스타일 계열 군집.
사용: python3 -I cards.py <이미지 폴더> <출력 폴더> [k]
출력: cards.json(핀별 측정값), families.json(군집), family-*.jpg(계열별 대표 시트)
"""
import sys, os, json, glob, numpy as np
from PIL import Image, ImageFilter, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from measure import srgb2lab, palette

def card(path):
    im = Image.open(path).convert('RGB'); W, H = im.size
    s = im.resize((256, max(1, int(256 * H / W))), Image.LANCZOS)
    a = np.asarray(s, dtype=float); lab = srgb2lab(a); L = lab[..., 0]
    C = np.hypot(lab[..., 1], lab[..., 2]); hue = (np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) + 360) % 360
    hh = np.histogram(hue, bins=12, range=(0, 360), weights=C * (C > 12))[0]; hh = hh / (hh.sum() + 1e-9)
    g = np.asarray(s.convert('L').filter(ImageFilter.GaussianBlur(1.5)), dtype=float)
    gm = np.hypot(np.diff(g, axis=1)[:-1], np.diff(g, axis=0)[:, :-1])
    hf = np.asarray(s.convert('L'), dtype=float) - np.asarray(s.convert('L').filter(ImageFilter.GaussianBlur(3)), dtype=float)
    c, w = palette(lab, k=5)
    def hexof(l):  # Lab → 근사 sRGB hex (가장 가까운 픽셀 색 사용)
        d = ((lab.reshape(-1, 3) - l) ** 2).sum(1).argmin(); r, gg, b = a.reshape(-1, 3)[d].astype(int); return '#%02x%02x%02x' % (r, gg, b)
    order = np.argsort(-w)
    return dict(file=os.path.basename(path), w=W, h=H,
        palette=[dict(hex=hexof(c[i]), weight=round(float(w[i]), 3)) for i in order],
        L_pct=[round(float(np.percentile(L, q)), 1) for q in (5, 25, 50, 75, 95)],
        chroma=round(float(C.mean()), 1), hue_hist=[round(float(x), 3) for x in hh],
        grain=round(float(hf.std()), 2), edge99=round(float(np.percentile(gm, 99)), 2),
        dark_ratio=round(float((L < 15).mean()), 3), light_ratio=round(float((L > 90).mean()), 3))

def vec(cd):
    return np.array(cd['L_pct'] + [cd['chroma'], cd['grain'] * 3, cd['edge99'], cd['dark_ratio'] * 100, cd['light_ratio'] * 100] + [x * 60 for x in cd['hue_hist']])

def kmeans(X, k, seed=0, it=50):
    rng = np.random.default_rng(seed); c = X[rng.choice(len(X), k, replace=False)]
    for _ in range(it):
        l = ((X[:, None] - c[None]) ** 2).sum(-1).argmin(1)
        c = np.array([X[l == i].mean(0) if (l == i).any() else c[i] for i in range(k)])
    return l, c

def silhouette(X, l):
    D = np.sqrt(((X[:, None] - X[None]) ** 2).sum(-1)); s = []
    for i in range(len(X)):
        same = l == l[i]; same[i] = False
        if not same.any(): s.append(0); continue
        a = D[i, same].mean(); b = min(D[i, l == j].mean() for j in set(l) if j != l[i])
        s.append((b - a) / max(a, b))
    return float(np.mean(s))

def sheet(files, folder, out, cols=6, cw=200):
    cols = min(cols, len(files)); rows = (len(files) + cols - 1) // cols; S = Image.new('RGB', (cols * cw, rows * cw), (12, 16, 28)); d = ImageDraw.Draw(S)
    for k, f in enumerate(files):
        im = Image.open(os.path.join(folder, f)).convert('RGB'); w, h = im.size; m = min(w, h)
        im = im.crop(((w - m) // 2, (h - m) // 2, (w - m) // 2 + m, (h - m) // 2 + m)).resize((cw - 4, cw - 4))
        x, y = (k % cols) * cw + 2, (k // cols) * cw + 2; S.paste(im, (x, y)); d.rectangle((x, y, x + 44, y + 16), fill=(0, 0, 0)); d.text((x + 4, y + 2), f[:-4], fill=(255, 255, 255))
    S.save(out, quality=84)

if __name__ == '__main__':
    src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
    files = sorted(f for f in glob.glob(os.path.join(src, '*')) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')))
    cards = [card(f) for f in files]; json.dump(cards, open(os.path.join(out, 'cards.json'), 'w'), ensure_ascii=False, indent=1)
    X = np.array([vec(c) for c in cards]); X = (X - X.mean(0)) / (X.std(0) + 1e-9)
    ks = [int(sys.argv[3])] if len(sys.argv) > 3 else range(3, min(9, len(X) - 1))
    best = max(((silhouette(X, kmeans(X, k, s)[0]), k, s) for k in ks for s in range(5)))
    l, _ = kmeans(X, best[1], best[2])
    fams = []
    for i in range(best[1]):
        mem = [cards[j]['file'] for j in range(len(cards)) if l[j] == i]
        if not mem: continue
        fams.append(dict(id=i, size=len(mem), files=mem)); sheet(mem, src, os.path.join(out, f'family-{i}.jpg'))
    json.dump(dict(k=best[1], silhouette=round(best[0], 3), families=sorted(fams, key=lambda f: -f['size'])), open(os.path.join(out, 'families.json'), 'w'), ensure_ascii=False, indent=1)
    print('cards', len(cards), 'k', best[1], 'silhouette', round(best[0], 3)); [print(f['id'], f['size'], f['files']) for f in fams]
