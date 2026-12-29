# prova di resistenza: ogni arma rifatta, tutte le combinazioni di bivi, cambiando corsia di continuo contro ondate; stampa errori, nemici distrutti e costo per passo
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""([w,a,b])=>{let g=0;while(__cg.s!=='play'&&g++<30){if(__cg.s==='evo')__cg.rgEvo();else __cg.rgPlayNow()}__cg.setLvl(w,10);__cg.fk(w,a,b);const k0=__cg.kl[0];let mx=0,sm=0;const t0=performance.now();
 for(let i=0;i<900;i++){if(i%45===0)for(const x of[-3.2,-1.6,0,1.6,3.2])__cg.spawn(i%90?'sciame':'corazzato',x,-26);if(i%40===0)__cg.rgSet({x:[-3.2,-1.6,0,1.6,3.2][(i/40*2)%5|0]});const q=performance.now();__cg.stepFire(1/60);mx=Math.max(mx,performance.now()-q);sm=Math.max(sm,__cg.kl[2]);if(__cg.s!=='play')break}
 const kk=__cg.kl;__cg.killAll();return [w,a,b,'uccisi '+(kk[0]-k0),'colpi insieme '+sm,kk[3],__cg.s,((performance.now()-t0)/900).toFixed(2)+'ms','max '+mx.toFixed(1)]}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.setPl(0);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow()}")
    for w in os.environ.get('W','blaster,fulmine,gatling,perforante,ventaglio,aculei,ricerca,fiamma,sonico').split(','):
      for a in(0,1,2,3):
        for c in(0,1) if a>1 else(0,1,2,3):
          try:print(await pg.evaluate(JS,[w,a,c]))
          except Exception as e:print(w,a,c,'ERR',str(e)[:500])
    print('errori',er[:5]);await b.close()
asyncio.run(main())
