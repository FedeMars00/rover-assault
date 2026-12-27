# nessun oggetto del bordo deve mai finire sulla strada, nemmeno per un fotogramma. python3 bordo_strada.py
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    for PL in range(5):
      b,pg=await page_ctx(p,390,693);ev=pg.evaluate;await pg.wait_for_timeout(500)
      await ev("pl=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.lang('it');__cg.menu();__cg.cpSet({rs:null});__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__hold=1}",PL)
      print(PL,await ev("()=>{const R=[];for(let z=0;z<6;z++){__cg.zoneSet(z);let f=__cg.edBad(),t=f;for(let i=0;i<900;i++){__cg.sim(1/60);const n=__cg.edBad();if(n)f++;t+=n}R.push([z,f,t])}return JSON.stringify(R)}"));await b.close()
asyncio.run(main())
