# collage di immagini, 5 per riga: python3 grid.py out.jpg img...
import sys
from PIL import Image
f=sys.argv[2:];ims=[Image.open(x).convert('RGB') for x in f];w,h=ims[0].size;c=min(5,len(ims));r=-(-len(ims)//c);k=.72 if c>3 else .9;W,H=int(w*k),int(h*k)
o=Image.new('RGB',(W*c,H*r))
for i,m in enumerate(ims):o.paste(m.resize((W,H),Image.LANCZOS),(i%c*W,i//c*H))
o.save(sys.argv[1],quality=88)
