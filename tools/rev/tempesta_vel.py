# tempesta: velocita', file di ostacoli, tempo di reazione e danno preso dal bot. PL=0..4; python3 tempesta_vel.py [prove] (8.18.0)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 6
JS="""async([PL,N,SK])=>{const c=__cg,o=[];const sl=ms=>new Promise(r=>setTimeout(r,ms));for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;
 for(let n=0;n<N;n++){c.setPl(PL);window.__noev=1;window.__god=0;c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'tempesta',z:1,n:2},{k:'strada',z:2,n:6},{k:'boss',z:3,n:8}],1,0);let g=0,sp=0,m=0,t=0,h0=c.rg.hp,d=0;
  while(g++<400&&c.pt&&c.pt.k==='tempesta'&&c.s==='play'){const h=c.rg.hp;const r=c.rgStep(.25,SK);t+=r[0];sp+=c.speed?c.speed():0;m++;if(c.rg.hp<h)d+=h-c.rg.hp;if(c.rg.hp<60)c.rg.hp=100;if(g%16===0)await sl(0)}
  o.push([Math.round(d),+t.toFixed(1),c.s])}return o}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(1000)
    for pl in ([int(os.environ['PL'])] if 'PL' in os.environ else range(5)):
      r=await pg.evaluate(JS,[pl,N,float(os.environ.get('SK','.8'))]);print(pl,'danno medio',round(sum(x[0] for x in r)/len(r),1),r,er[:2]);er.clear()
    await b.close()
asyncio.run(main())
