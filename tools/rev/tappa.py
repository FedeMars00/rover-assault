# una tappa fotogramma per fotogramma, con le particelle vere (orologio della pagina comandato come in mosse.py).
# python3 tappa.py out.jpg k tempi [colonne]   PL=pianeta, k=mini|caccia|tempesta|strada..., ASC=1 corsa ascesa, X=corsia; tempi in secondi dall'inizio della tappa
import asyncio,sys,os,re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mosse.py')).read();os.environ['INIT']=re.search(r"os\.environ\['INIT'\]=\"(.*)\"\n",src).group(1)
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,k=sys.argv[1],sys.argv[2];TS=[float(x) for x in sys.argv[3].split(',')];C=int(sys.argv[4]) if len(sys.argv)>4 else 6;PL=int(os.environ.get('PL','0'));X=float(os.environ.get('X','0'));ASC=int(os.environ.get('ASC','0'));GOD=int(os.environ.get('GOD','1'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:400]));pg.on('console',lambda m:'ERROR' in m.text and er.append(m.text[:400]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(700);S=[]
    await ev("([pl,k,asc,god])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__noev=1;window.__god=god;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k,z:1,n:k==='caccia'?5:2},{k:'strada',z:2,n:6},{k:'boss',z:3,n:8}],1,asc)}",[PL,k,ASC,GOD]);await pg.wait_for_timeout(900);await ev("()=>window.__hold()")
    t=0
    for q in TS:
      await ev("([n,x])=>{for(let i=0;i<n;i++){__cg.rx.tx=x;__tick(1,1000/30)}}" if os.environ.get('HOLD','1')=='1' else "([n,x])=>{__tick(n,1000/30)}",[round((q-t)*30),X]);t=q;f=f'/tmp/tp{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    print(k,PL,'errs',er[:4],str(await ev("()=>JSON.stringify([__cg.pt,__cg.perf()])"))[:420]);await b.close()
  o=Image.new('RGB',(300*C,533*((len(S)+C-1)//C)))
  for i,f in enumerate(S):o.paste(Image.open(f).convert('RGB').resize((300,533),1),((i%C)*300,i//C*533))
  o.save(out,quality=86)
asyncio.run(main())
