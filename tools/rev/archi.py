# archi sopra la strada e gallerie, dalla camera di gioco: python3 tools/rev/archi.py out.jpg   (T = passi di simulazione, default 150,190)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
L=[(0,'strada',4),(0,'strada',5),(1,'strada',5),(2,'strada',4),(2,'strada',5),(1,'tunnel',0),(2,'tunnel',0)]
if os.environ.get('L'):L=[(int(a),b,int(c)) for a,b,c in (x.split(':') for x in os.environ['L'].split(','))]
TT=[int(x) for x in os.environ.get('T','150,190').split(',')]
async def main():
  async with async_playwright() as p:
    F=[]
    for pl,k,z in L:
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(400);R=[]
      await pg.evaluate("([pl,k,z])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet(k==='strada'?[{k,z,n:1},{k:'strada',z,n:2},{k:'boss',z:3,n:8}]:[{k:'passo',u:k,z,n:1},{k:'strada',z:1,n:2},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1}",[pl,k,z]);t=0
      for x in TT:
        x=x if k=='strada' else x+330
        await pg.evaluate("n=>{for(let i=0;i<n;i++)__cg.sim(1/60)}",x-t);t=x;await pg.wait_for_timeout(700);f=f'/tmp/arc_{pl}{k}{z}_{x}.png';await pg.screenshot(path=f);R.append(f)
      print(pl,k,z,er[:2],flush=True);await b.close();F.append(R)
  o=Image.new('RGB',(340*len(F),604*len(TT)))
  for i,r in enumerate(F):
    for j,f in enumerate(r):o.paste(Image.open(f).convert('RGB').resize((340,604)),(i*340,j*604))
  o.save(sys.argv[1],quality=86)
asyncio.run(main())
