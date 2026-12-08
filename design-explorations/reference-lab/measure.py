# 레퍼런스 vs 재현 이미지 시각 지표 비교 (numpy + PIL 만 사용)
import sys, json, numpy as np
from PIL import Image, ImageFilter
def load(p, size):
    return Image.open(p).convert('RGB').resize(size, Image.LANCZOS)
def srgb2lab(a):
    a=a/255.0; a=np.where(a>0.04045,((a+0.055)/1.055)**2.4,a/12.92)
    M=np.array([[0.4124,0.3576,0.1805],[0.2126,0.7152,0.0722],[0.0193,0.1192,0.9505]])
    xyz=a@M.T/np.array([0.95047,1,1.08883])
    f=np.where(xyz>0.008856,np.cbrt(xyz),7.787*xyz+16/116)
    return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
def feats(im):
    a=np.asarray(im,dtype=float); lab=srgb2lab(a); L=lab[...,0]
    blur=np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(3)),dtype=float)
    hf=np.asarray(im.convert('L'),dtype=float)-blur
    small=srgb2lab(np.asarray(im.resize((24,24),Image.BOX),dtype=float))
    return dict(lab=lab,L=L,grain=float(hf.std()),small=small,
      Lp=[float(np.percentile(L,q)) for q in (5,25,50,75,95)],
      chroma=float(np.hypot(lab[...,1],lab[...,2]).mean()))
def palette(lab,k=5,it=12):
    x=lab.reshape(-1,3)[::7]; rng=np.random.default_rng(0); c=x[rng.choice(len(x),k,replace=False)]
    for _ in range(it):
        d=((x[:,None]-c[None])**2).sum(-1); l=d.argmin(1)
        c=np.array([x[l==i].mean(0) if (l==i).any() else c[i] for i in range(k)])
    w=np.bincount(l,minlength=k)/len(l); return c,w
def compare(ref,rep,size):
    A=feats(load(ref,size)); B=feats(load(rep,size))
    ca,wa=palette(A['lab']); cb,wb=palette(B['lab'])
    # 가중 팔레트 거리: 레퍼런스 각 색에 대해 가장 가까운 재현 색의 ΔE
    d=np.sqrt(((ca[:,None]-cb[None])**2).sum(-1)).min(1); pal=float((d*wa).sum())
    layout=float(np.sqrt(((A['small']-B['small'])**2).sum(-1)).mean())  # 24x24 구도 ΔE
    return dict(palette_dE=round(pal,1), layout_dE=round(layout,1),
      grain_ref=round(A['grain'],2), grain_rep=round(B['grain'],2),
      L_pct_ref=[round(v) for v in A['Lp']], L_pct_rep=[round(v) for v in B['Lp']],
      chroma_ref=round(A['chroma'],1), chroma_rep=round(B['chroma'],1))
if __name__=='__main__':
    ref,rep,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
    print(json.dumps(compare(ref,rep,(w,h)),ensure_ascii=False))

def edge_profile(p,size):
    # 경계 선명도 분포: 명도 기울기의 50/90/99 백분위. 99가 높으면 날카로운 경계가 존재
    im=load(p,size).convert('L').filter(ImageFilter.GaussianBlur(1.5)); a=np.asarray(im,dtype=float)
    g=np.hypot(np.diff(a,axis=1)[:-1,:],np.diff(a,axis=0)[:,:-1])
    return [round(float(np.percentile(g,q)),2) for q in (50,90,99,99.9)]
