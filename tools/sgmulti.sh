python3 sgshot.py /tmp/p0.png 0 bullone,colata,tracciante 420 >/dev/null 2>&1
python3 sgshot.py /tmp/p1.png 1 zanna,fiocco,aurora 500 >/dev/null 2>&1
python3 sgshot.py /tmp/p2.png 2 seme,aculeo,bolla,linfa 500 >/dev/null 2>&1
python3 sgshot.py /tmp/p3.png 3 masso,lapillo,cenere,meteora 500 >/dev/null 2>&1
python3 sgshot.py /tmp/p4.png 4 gravita,rifrazione,ombra,lamento 600 >/dev/null 2>&1
python3 -c "
from PIL import Image
S=Image.new('RGB',(325*5,300))
for i in range(5):S.paste(Image.open('/tmp/p%d.png'%i).crop((40,230,365,530)),(i*325,0))
S.save('/tmp/pall.png')"
