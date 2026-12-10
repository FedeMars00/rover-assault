# Anteprima dei link (og.png 1200x1200): sfondo di bg.py + titolo catturato da title.py + angoli ciano. Scrive og.png nel repo.
from PIL import Image,ImageDraw
import os
D='/home/claude/work/og/';bg=Image.open(D+'bg.png').convert('RGBA');t=Image.open(D+'tlk.png')
W=1040;H=round(t.height*W/t.width);t=t.resize((W,H),Image.LANCZOS);bg.alpha_composite(t,((1200-W)//2,560-H//2))
d=ImageDraw.Draw(bg);c=(0,229,255,255);L=64;w=6;m=34
for sx,sy in((m,m),(1200-m,m),(m,1200-m),(1200-m,1200-m)):
    dx=1 if sx<600 else -1;dy=1 if sy<600 else -1
    d.rectangle([min(sx,sx+dx*L),min(sy,sy+dy*w),max(sx,sx+dx*L),max(sy,sy+dy*w)],fill=c)
    d.rectangle([min(sx,sx+dx*w),min(sy,sy+dy*L),max(sx,sx+dx*w),max(sy,sy+dy*L)],fill=c)
bg.convert('RGB').quantize(colors=96,method=Image.MEDIANCUT,dither=Image.NONE).save(os.path.dirname(__file__)+'/../../og.png',optimize=True)
