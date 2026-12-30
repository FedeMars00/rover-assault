# costo di bivi e arene (8.16.0): REPO=copia python3 tools/rev/bivio_costo.py -> per pianeta: chiamate e triangoli in arena, a meta' curva, e passo piu' lungo (ms) in avvicinamento, scelta e curva
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
A="""([pl,T])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;__cg.lang('it');window.__god=1;window.__noev=1;window.__fkA=1;window.__fkq=.1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet(T,0);__cg.rgPlayNow();window.__nosp=1}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(700)
    P="()=>{const q=[];const o=__cg.perf();return JSON.stringify(o).slice(0,160)}"
    for pl in range(5):
      await pg.evaluate(A,[pl,[{'k':'agguato','z':0,'n':0},{'k':'strada','z':3,'n':1,'alt':{'k':'agguato','z':2}},{'k':'strada','z':1,'n':2},{'k':'boss','z':0,'n':8}]])
      r=await pg.evaluate("""()=>{const m=[0,0,0];let n=0;for(let i=0;i<4000;i++){const a=performance.now(),on=__cg.pb.on,z=__cg.pb.z;__cg.sim(1/60);const d=performance.now()-a;if(!on&&__cg.pb.on)m[0]=d;else if(on&&z<2)m[1]=Math.max(m[1],d);else if(on)m[2]=Math.max(m[2],d);if(on&&__cg.pb.z>18)break}return m.map(x=>+x.toFixed(1))}""");await pg.wait_for_timeout(400);c=await pg.evaluate(P)
      await pg.evaluate(A,[pl,[{'k':'arena','z':2,'n':1},{'k':'strada','z':1,'n':2},{'k':'boss','z':3,'n':8}]]);await pg.evaluate("()=>{for(let i=0;i<150;i++)__cg.sim(1/60)}");await pg.wait_for_timeout(1500);print(pl,'curva',c,'passo ms',r,'| arena',await pg.evaluate(P),flush=True)
    print(er[:2]);await b.close()
asyncio.run(main())
