# v1.4 레퍼런스 스타일(사용자 제공 시안 5장) 소재: 히어로 지평선 호 · WHY 타일 3종 · 7:5 패널 하늘 면
import os, numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(11)
o=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')+'/'
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def mix(a,c,w): return a*(1-w[...,None])+hx(c)*w[...,None]
def grain(a,s): return a+rng.normal(0,s,a.shape[:2])[...,None]
def save(a,p): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(p)
def g(W,H): y,x=np.mgrid[0:H,0:W].astype(float); return x,y
def blob(X,Y,cx,cy,rx,ry,p=2.0): return np.clip(1-np.hypot((X-cx)/rx,(Y-cy)/ry),0,1)**p

def hero(W=1440,H=640):
    X,Y=g(W,H); a=np.zeros((H,W,3))+hx('#040A1F')
    a=mix(a,'#0B1A4E',blob(X,Y,W*.5,H*.2,W*.7,H*.9,1.5)*.55)
    cx,cy,rx,ry=720,792,760,340
    r=np.hypot((X-cx)/rx,(Y-cy)/ry); d=(r-1)*ry          # 호까지의 대략 픽셀 거리(+ 바깥, - 안쪽)
    side=np.clip(1-np.abs(X-cx)/(W*.62),0,1)
    halo=np.exp(-np.clip(d,0,None)/95)*np.where(d>0,1,0)
    a=mix(a,'#1E48F5',np.clip(halo*.9,0,1))
    inner=np.exp(-np.clip(-d,0,None)/38)*np.where(d<=0,1,0)
    a=mix(a,'#2A5BFF',np.clip(inner*.8,0,1))
    a=mix(a,'#071443',np.where(d<-40,np.clip((-d-40)/120,0,1)*.85,0))   # 행성 안쪽은 다시 어둡게
    a=mix(a,'#7FB2FF',np.clip(np.exp(-(d/6)**2)*.9,0,1))
    a=mix(a,'#EAF4FF',np.clip(np.exp(-(d/1.6)**2)*(.55+.45*side),0,1))
    save(grain(a,3.5),o+'hero.png')

def tile(kind,W=768,H=640):  # 2배 크기로 만들어 선명하게
    X,Y=g(W,H)
    if kind==1:
        a=np.zeros((H,W,3))+hx('#1F5FD4')
        a=mix(a,'#4C97F2',blob(X,Y,W*.05,H*.0,W*1.1,H*1.2,1.4))
        a=mix(a,'#1A4FC0',blob(X,Y,W*1.0,H*1.0,W*.7,H*.7,1.6)*.7)
        a=grain(a,3)
    elif kind==2:
        a=np.zeros((H,W,3))+hx('#7CC2F8')
        a=mix(a,'#E3F2FE',blob(X,Y,W*.0,H*.0,W*1.0,H*1.1,1.3))
        a=mix(a,'#45A6F3',blob(X,Y,W*1.0,H*.05,W*.6,H*.7,1.8)*.8)
        a=grain(a,3)
    else:
        a=np.zeros((H,W,3))+hx('#E6EEF8')
        a=mix(a,'#6E9FEA',blob(X,Y,W*.95,H*.0,W*.55,H*.55,1.6)*.9)
        a=mix(a,'#D9CBF2',blob(X,Y,W*.55,H*.1,W*.35,H*.35,2)*.5)
        a=grain(a,9)
    save(a,o+'tile%d.png'%kind)

def sky(name,W=696,H=712,flip=False):
    X,Y=g(W,H)
    if flip: X=W-X
    t=Y/H
    a=np.zeros((H,W,3))
    top,mid,bot=hx('#8FC4F8'),hx('#B4D3F6'),hx('#0B3FB0')
    w1=np.clip(t/.55,0,1)[...,None]; w2=np.clip((t-.55)/.45,0,1)[...,None]**1.4
    a=top*(1-w1)+mid*w1; a=a*(1-w2)+bot*w2
    a=mix(a,'#CDB9F4',blob(X,Y,W*.02,H*.55,W*.45,H*.3,1.6)*.85)
    a=mix(a,'#EAF5FF',blob(X,Y,W*.55,H*.42,W*.55,H*.22,1.8)*.6)
    a=mix(a,'#1E5BD8',blob(X,Y,W*.9,H*.95,W*.6,H*.35,1.4)*.5)
    save(grain(a,5),o+name+'.png')

hero()
for k in (1,2,3): tile(k)
sky('sky1'); sky('sky2',flip=True); sky('sky3')
print('ok')
