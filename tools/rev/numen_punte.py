# le punte della stella di Numen restano intere fino all'atterraggio, poi rientrano (8.18.0): grandezza a ogni fotogramma dell'ingresso, completo (0) e breve (3). Atteso: cali solo dopo 13,9 s (completo) e 4,1 s (breve)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    for n in (0,3):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500)
      r=await pg.evaluate("""(n)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__noev=1;window.__god=1;c.setPl(4);c.vs0(n);c.rgStart();c.rgPlayNow();c.ptSet([{k:'boss',z:3,n:8}],0);c.rgPlayNow();for(let i=0;i<4000&&!c.vst;i++)c.sim(1/60);
       const L=[],o=[];for(let i=0;i<1500;i++){c.passo(1);const v=c.vst;if(!v)break;L.push([v.t,c.star()])}const m=[0,0,0];for(const [t,[f,s]] of L){if(s<m[f]*.995)o.push([+t.toFixed(2),f,+(s/m[f]).toFixed(3)]);m[f]=Math.max(m[f],s)}return JSON.stringify({n:L.length,fine:L.length&&L[L.length-1],cali:o.slice(0,12),tot:o.length,camp:L.filter((_,i)=>i%Math.ceil(L.length/16)===0).map(a=>[+a[0].toFixed(1),a[1][0],+a[1][1].toFixed(3)])})}""",n);print(n,r,er[:2],flush=True);await b.close()
asyncio.run(main())
