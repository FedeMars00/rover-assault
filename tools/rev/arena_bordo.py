# bordo delle arene (8.16.0) dall'avvicinamento all'uscita: PL=0..4 python3 tools/rev/arena_bordo.py out.jpg   (colonne: arrivo, arco che sale, combattimento, arena superata, uscita)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=[int(c) for c in os.environ.get('PL','01234')];OUT=sys.argv[1]
A="""(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'agguato',z:0,n:0},{k:'arena',z:2,n:1},{k:'strada',z:1,n:2},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1}"""
async def main():
  async with async_playwright() as p:
    F=[]
    for pl in PL:
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500);await pg.evaluate(A,pl);R=[];info=[]
      async def st(fn,mx=3000):return await pg.evaluate("([f,m])=>{const g=eval(f);let i=0;for(;i<m&&!g();i++)__cg.sim(1/60);return i}",[fn,mx])
      for fn,ex in (("()=>__cg.aw().n&&__cg.aw().z<999",150),("()=>__cg.ph.startsWith('toArena')",30),("()=>__cg.ph.startsWith('arena')",22),("()=>0",0),("()=>0",0),("()=>0",0)):
        k=len(R)
        if k<3:await st(fn);await pg.evaluate("n=>{for(let i=0;i<n;i++)__cg.sim(1/60)}",ex)
        elif k==3:await pg.evaluate("()=>{for(let i=0;i<140;i++)__cg.sim(1/60)}")
        elif k==4:info.append(await pg.evaluate("()=>{let i=0;for(;i<6000&&__cg.ph.startsWith('arena');i++){__cg.killAll&&__cg.killAll();__cg.sim(1/60)}for(let j=0;j<20;j++)__cg.sim(1/60);return i}"))
        else:info.append(await pg.evaluate("()=>{let i=0;for(;i<1200&&!__cg.ph.startsWith('run');i++)__cg.sim(1/60);for(let j=0;j<170;j++)__cg.sim(1/60);return JSON.stringify([i,__cg.ph,__cg.aw()])}"))
        await pg.wait_for_timeout(350);f=f'/tmp/ab_{pl}{k}.png';await pg.screenshot(path=f);R.append(f)
      print(pl,er[:2],info,flush=True);await b.close();F.append(R)
  o=Image.new('RGB',(300*6,533*len(F)))
  for i,r in enumerate(F):
    for j,f in enumerate(r):o.paste(Image.open(f).convert('RGB').resize((300,533)),(j*300,i*533))
  o.save(OUT,quality=86)
asyncio.run(main())
