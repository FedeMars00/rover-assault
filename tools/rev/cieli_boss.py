# cielo dietro i boss e nella tempesta, piu' casa. python3 cieli_boss.py uscita.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  R=[]
  async with async_playwright() as p:
    for PL in range(5):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500)
      async def shot():
        await pg.screenshot(path='/tmp/ql.png');R.append(Image.open('/tmp/ql.png').convert('RGB').resize((390,693)).crop((0,0,390,520)))
      base="for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;__cg.lang('it');__cg.menu();__cg.cpSet({rs:null});__cg.setPl(pl);"
      if PL==0:
        await ev("()=>{__cg.lang('it');__cg.menu()}");await pg.wait_for_timeout(1500);await shot()
      await ev("pl=>{"+base+"__cg.rgStart();__cg.rgPlayNow();__cg.ptSet(['strada','tempesta','boss'],1);__cg.rgPlayNow();window.__hold=1;for(let i=0;i<500;i++)__cg.sim(1/60);__cg.passo(2);window.__hold=0}",PL);await pg.wait_for_timeout(1500);await shot()
      await ev("pl=>{window.__hold=0;"+base+"__cg.rgStart();__cg.rgPlayNow();__cg.ptSet(['strada','boss'],1);__cg.bossNow();window.__hold=1;for(let i=0;i<900;i++)__cg.sim(1/60);__cg.passo(2);window.__hold=0}",PL);await pg.wait_for_timeout(1500);await shot()
      print(PL,er[:2],await ev("()=>[__cg.s,__cg.perf().calls]"));await b.close()
  o=Image.new('RGB',(390*6,1040));[o.paste(f,(i%6*390,i//6*520)) for i,f in enumerate(R)];o.save(sys.argv[1],quality=88)
asyncio.run(main())
