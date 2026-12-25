# ogni combinazione: si attiva, si vede nella Raccolta, nessun errore in 25 s di corsa simulata + un colpo subito
import asyncio,sys,json,os
sys.path.insert(0,'/home/claude/tools')
from h import *
PL={k:i for i,L in enumerate(['ruggine rottami trivella pressa alveare','ecogelo pattini sottile carillon bufera','contagio semina nettare liana muta','caldaia magma ossidiana fenice zanna','marea debito buio rosario travaso']) for k in L.split()}
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:260]));await pg.wait_for_timeout(1500)
    print(await pg.evaluate("()=>[__cg.rgCheck(),__cg.langCheck()]"))
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.rkUlAll()}")
    C=(await pg.evaluate("()=>__cg.rgcs"))[int(os.environ.get("DA","0")):];bad=0# DA=44: solo quelle dei relitti
    for a,x,n in C:
      k=len(errs)
      r=await pg.evaluate("""async([a,b,P])=>{const c=__cg;c.setPl(P);c.rgStart();c.rgSet({cyc:2});window.__dbgD={};let g=0,giv=0,t=0;while(g++<400&&t<32){const s=c.s;if(c.plan)c.plan.ev.length=0;if(s==='play'){if(!giv){c.rgGive(a);c.rgGive(b);giv=1}c.rgFull();c.rgSet({hp:80});t+=c.rgStep(.2,.5)[0]}else if(s==='evo')c.rgEvo();else if(s==='over'||s==='shop'||s==='pick')break;else c.rgPlayNow();if(g%40==0)await new Promise(r=>setTimeout(r,0))}
       const o={};for(const k in __dbgD)if(k[0]==='@')o[k]=Math.round(__dbgD[k]/t);return [Math.round(t),c.rg.cb,o]}""",[a,x,PL.get(a,0)])
      ok=n in r[1] and len(errs)==k;bad+=not ok;print('ok ' if ok else 'NO ',n.ljust(24),a+'+'+x,r[0],json.dumps(r[2]),*errs[k:k+1],flush=True)
    print('combinazioni',len(C),'difettose',bad,await pg.evaluate("()=>Object.keys(JSON.parse(localStorage.cingolo_save_v1||'{}').cbd||{}).length"));await b.close()
asyncio.run(main())
