import numpy as np
from PIL import Image
rng=np.random.default_rng(7)
def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def save(a,p):
    Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(p,optimize=True)
def grain(a,s):
    n=rng.normal(0,s,a.shape[:2])[...,None]; return a+n
def mix(a,c,w): return a*(1-w[...,None])+c*w[...,None]
def grid(W,H):
    y,x=np.mgrid[0:H,0:W].astype(float); return x/W,y/H

def dark_arc(W,H,cx,cy,r,thick,path,flip=False):
    x,y=grid(W,H); X=x*W; Y=y*H
    base=np.zeros((H,W,3))+hexc('#030817')
    # deep blue haze bottom
    d=np.hypot((X-cx)/(W*0.9),(Y-cy)/(H*0.9))
    base=mix(base,hexc('#0A1E6B'),np.clip(1-d,0,1)**2*0.9)
    # luminous arc: distance to circle radius r
    dist=np.abs(np.hypot(X-cx,Y-cy)-r)
    inside=np.hypot(X-cx,Y-cy)<r
    glow=np.exp(-(dist/thick)**2)
    wide=np.exp(-(dist/(thick*5))**2)
    base=mix(base,hexc('#1E48F5'),np.clip(wide*0.75,0,1))
    base=mix(base,hexc('#3B72FF'),np.clip(glow*0.85,0,1))
    core=np.exp(-(dist/(thick*0.18))**2)*(np.clip(1-np.abs(X-cx)/(W*0.45),0,1)**1.5)
    base=mix(base,hexc('#BFE6FF'),np.clip(core*0.9,0,1))
    # inside the arc: luminous blue fill fading
    fill=np.where(inside,np.clip(1-dist/(r*0.55),0,1)**1.6,0)
    base=mix(base,hexc('#123AD8'),fill*0.55)
    # top darken for legibility
    base=mix(base,hexc('#030817'),np.clip(1-y*1.6,0,1)**2*0.6)
    base=grain(base,4.2)
    save(base,path)

def air(W,H,path,seed=0):
    x,y=grid(W,H); X=x*W; Y=y*H
    base=np.zeros((H,W,3))+hexc('#EEF4FF')
    base=mix(base,hexc('#C9DAFF'),np.clip((x*0.6+y*0.7)-0.25,0,1)**1.3*0.9)
    # ribbon: sinus curve band
    cyc=H*(0.62-0.35*x)+H*0.08*np.sin(x*3.1+seed)
    d=(Y-cyc)
    band=np.exp(-(d/(H*0.10))**2)
    edge=np.exp(-((d+H*0.09)/(H*0.012))**2)
    base=mix(base,hexc('#5B8CFF'),band*0.55)
    base=mix(base,hexc('#FFFFFF'),edge*0.85)
    soft=np.exp(-((X-W*0.2)**2+(Y-H*0.15)**2)/(2*(W*0.3)**2))
    base=mix(base,hexc('#FFFFFF'),soft*0.7)
    base=grain(base,2.6)
    save(base,path)

def trust(W,H,path):
    x,y=grid(W,H); X=x*W; Y=y*H
    base=np.zeros((H,W,3))+hexc('#050C22')
    d=np.hypot((X-W*0.85)/W,(Y-H*1.05)/H)
    base=mix(base,hexc('#1238C9'),np.clip(1-d*1.4,0,1)**2.2*0.8)
    d2=np.hypot((X-W*0.05)/W,(Y+H*0.1)/H)
    base=mix(base,hexc('#0B2A7A'),np.clip(1-d2*1.6,0,1)**2*0.6)
    base=grain(base,3.5); save(base,path)

def caseimg(W,H,path):
    x,y=grid(W,H); X=x*W; Y=y*H
    base=np.zeros((H,W,3))+hexc('#0A1A4A')
    dist=np.abs(np.hypot(X-W*0.78,Y-H*1.25)-H*0.95)
    base=mix(base,hexc('#2652C7'),np.exp(-(dist/(H*0.25))**2)*0.9)
    base=mix(base,hexc('#93B4FF'),np.exp(-(dist/(H*0.02))**2)*0.8)
    base=grain(base,3.5); save(base,path)

import os
o=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')+'/'
os.makedirs(o,exist_ok=True)
dark_arc(1440,640,720,1680,1080,46,o+'hero.png')
dark_arc(1440,400,720,-800,1180,38,o+'cta.png')
trust(1440,952,o+'trust.png')
air(696,712,o+'air1.png',0.0)
air(696,712,o+'air2.png',2.2)
caseimg(696,448,o+'case.png')
print('done')

# ---- Light Air Blue (pins p02 p04 p14 p17 p20 measured palette) ----
SKY=['#F4F9FE','#E4F3FC','#D2ECFC','#C0E5FC','#97D3FB','#57A8FB','#4C83F0']
def sky_field(W,H,seed,ribbon=True,strength=1.0,base='#F4F9FE'):
    r=np.random.default_rng(seed)
    x,y=grid(W,H); X=x*W; Y=y*H
    a=np.zeros((H,W,3))+hexc(base)
    # diffuse streaks (p04): rotated soft bands
    for i in range(5):
        ang=r.uniform(0.5,0.9); off=r.uniform(-0.3,1.1); wid=r.uniform(0.08,0.22)
        u=(x*np.cos(ang)+y*np.sin(ang)*H/W)-off
        col=hexc(SKY[r.integers(1,5)])
        a=mix(a,col,np.exp(-(u/wid)**2)*r.uniform(0.35,0.7)*strength)
    # deep sky corner (p04 right edge)
    d=np.hypot((X-W*1.05)/W,(Y-H*0.75)/H)
    a=mix(a,hexc('#57A8FB'),np.clip(1-d*1.7,0,1)**2*0.75*strength)
    if ribbon:
        cyc=H*(0.95-0.75*x)+H*0.10*np.sin(x*2.4+seed)
        dd=Y-cyc
        a=mix(a,hexc('#7FBFF8'),np.exp(-(dd/(H*0.12))**2)*0.45*strength)
        a=mix(a,hexc('#4C83F0'),np.exp(-((dd-H*0.05)/(H*0.035))**2)*0.25*strength)
        a=mix(a,hexc('#FFFFFF'),np.exp(-((dd+H*0.06)/(H*0.012))**2)*0.9)
    soft=np.exp(-((X-W*0.18)**2+(Y-H*0.12)**2)/(2*(W*0.32)**2))
    a=mix(a,hexc('#FFFFFF'),soft*0.75)
    return grain(a,3.0)
save(sky_field(696,712,1),o+'air1.png')
save(sky_field(696,712,4),o+'air2.png')
save(sky_field(696,712,9,ribbon=False,strength=0.8),o+'air3.png')
save(sky_field(696,448,6),o+'case.png')
def wash(W,H,seed,path,s=0.5):
    a=sky_field(W,H,seed,ribbon=False,strength=s,base='#F7FBFF')
    save(a,path)
wash(1440,952,11,o+'trust.png',0.45)
# light CTA: centered luminous sky arc on pale field
def cta_light(W,H,path):
    x,y=grid(W,H); X=x*W; Y=y*H
    a=np.zeros((H,W,3))+hexc('#EEF6FE')
    d=np.hypot((X-W*0.5)/(W*0.7),(Y-H*1.3)/(H*1.1))
    a=mix(a,hexc('#C0E5FC'),np.clip(1-d,0,1)**1.4)
    a=mix(a,hexc('#97D3FB'),np.clip(1-d*1.3,0,1)**2*0.8)
    dist=np.abs(np.hypot(X-W*0.5,Y-(H+1000))-1090)
    a=mix(a,hexc('#FFFFFF'),np.exp(-(dist/6)**2)*0.95)
    a=mix(a,hexc('#57A8FB'),np.exp(-((dist-30)/40)**2)*0.25)
    a=mix(a,hexc('#FFFFFF'),np.exp(-((X-W*0.15)**2+(Y)**2)/(2*(W*0.25)**2))*0.6)
    save(grain(a,3.0),path)
cta_light(1440,400,o+'cta.png')
print('air done')

# 히어로 A판(안 C): 다크 그라데이션 면만 — 형태 없음 (Dark Electric Blue 측정 팔레트)
def dark_face(W,H,path):
    x,y=grid(W,H); X=x*W; Y=y*H
    a=np.zeros((H,W,3))+hexc('#030817')
    d=np.hypot((X-W*0.5)/(W*0.75),(Y-H*1.25)/(H*1.05))
    a=mix(a,hexc('#0A2A9E'),np.clip(1-d,0,1)**1.6)
    a=mix(a,hexc('#1E48F5'),np.clip(1-d*1.25,0,1)**2.2*0.9)
    d2=np.hypot((X-W*0.8)/(W*0.4),(Y-H*1.0)/(H*0.6))
    a=mix(a,hexc('#0B6FE8'),np.clip(1-d2,0,1)**2*0.35)
    save(grain(a,4.0),path)
dark_face(1440,640,o+'hero.png')
