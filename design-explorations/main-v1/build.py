import base64,io,sys
from PIL import Image
import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
o=d+'out/'
t=open(d+'main.tpl.html').read()
for k,f in [('HERO','hero'),('TRUST','trust'),('AIR1','air1'),('AIR2','air2'),('CASE','case'),('CTA','cta'),('AIR3','air3'),('TILE1','tile1'),('TILE2','tile2'),('TILE3','tile3'),('SKY1','sky1'),('SKY2','sky2'),('SKY3','sky3')]:
    b=io.BytesIO(); Image.open(o+f+'.png').convert('RGB').save(b,'JPEG',quality=88)
    t=t.replace('/*%s*/'%k,'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode())
fd=os.environ.get('PRETENDARD_WOFF2', d+'../../node_modules/pretendard/dist/web/static/woff2/')
ff=''.join("@font-face{font-family:Pretendard;font-weight:%d;src:url(file://%sPretendard-%s.woff2)}"%(w,fd,n) for w,n in [(400,'Regular'),(500,'Medium'),(600,'SemiBold'),(700,'Bold'),(800,'ExtraBold')])
open(o+'main.local.html','w').write(t.replace('/*FONTFACE*/',ff))
open(o+'main.figma.html','w').write(t.replace('/*FONTFACE*/',''))
dk=open(d+'dark.css').read()
td=t.replace('</head>','<style>'+dk+'</style></head>',1).replace('<body','<body class="sd"',1)
open(o+'main.dark.local.html','w').write(td.replace('/*FONTFACE*/',ff))
open(o+'main.dark.figma.html','w').write(td.replace('/*FONTFACE*/',''))
print(len(t)//1024,'KB')
