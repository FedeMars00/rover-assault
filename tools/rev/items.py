# ogni oggetto da solo in una corsa simulata: errori, danno fatto dall'oggetto, uccisioni. python3 items.py [PL]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
PL=int(sys.argv[1]) if len(sys.argv)>1 else 0
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1500);print('check',await pg.evaluate("()=>[__cg.rgCheck(),__cg.langCheck(),__cg.ids.length]"))
    for id in await pg.evaluate("()=>['']. concat(__cg.ids)"):
      n=len(errs)
      r=await pg.evaluate("""async([PL,id])=>{const c=__cg;c.setPl(PL);c.rgStart();c.rgSet({cyc:1});window.__god=0;window.__noev=1;window.__dbgD={};let g=0,given=0,t=0;const h0=c.rg.hp;while(g++<70&&t<45){const s=c.s;if(s==='play'){if(!given){if(id)c.rgGive(id);given=1}c.rgFull();c.vsSkip();t+=c.rgStep(1,.8)[0]}else if(s==='evo')c.rgEvo();else if(s==='over'||s==='shop')break;else if(s==='pick')break;else c.rgPlayNow();if(g%8==0)await new Promise(r=>setTimeout(r,0))}
        const D=window.__dbgD,o={};let w=0;for(const k in D)if(k[0]==='@')o[k]=Math.round(D[k]);else w+=D[k];return [Math.round(t),c.phase,'k'+c.rg.k,'hp'+c.rg.hp,'arma '+Math.round(w),JSON.stringify(o)]}""",[PL,id])
      print((id or '(niente)').ljust(13),*r,*(errs[n:n+1]))
    await b.close()
asyncio.run(main())
