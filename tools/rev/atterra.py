# primo atterraggio di Zarko in tempo reale: fotogrammi disegnati ed errori dal momento in cui la nave appare all'apertura. REPO=cartella del gioco
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{const c=__cg;window.__god=1;window.__nosp=1;c.setPl(0);c.rgStart();c.ptSet(['strada','zarko','strada','boss'],1,false);c.rgPlayNow();window.__q=[0,0];const f=()=>{if(c.s==='play'&&c.ship==='land'){__q[0]++;if(window.__l!==undefined&&window.__fr>window.__l)__q[1]++}window.__l=window.__fr;requestAnimationFrame(f)};requestAnimationFrame(f)}")
    for _ in range(150):
      if await pg.evaluate("()=>__cg.s")=='shop':break
      await pg.wait_for_timeout(200)
    q=await pg.evaluate("()=>[...__q,__cg.s]");print(f'atterraggio: {q[0]} fotogrammi, {q[1]} disegnati, stato {q[2]}, errori {len(er)}');await b.close()
asyncio.run(main())
