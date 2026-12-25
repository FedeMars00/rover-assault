# costo dei guardiani: draw call, triangoli, ms per aggiornamento durante la tappa (REPO = copia da misurare)
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1200);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await ev("()=>{window.__god=1;window.__nosp=1;for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    for pl in range(5):
      r=await ev("async(pl)=>{const c=__cg;c.setPl(pl);c.rgStart();c.rgPlayNow();const L=[];for(let i=0;i<6;i++)L.push({k:i===2?'mini':i===5?'boss':'strada',z:0,n:i});c.ptSet(L,2);c.rgPlayNow();const A=[];let pk=0,sum=0,n=0;for(let i=0;i<30*60;i++){const e=enemies0();if(e)e.hp=e.hp0;const t=performance.now();c.sim(1/60);const d=performance.now()-t;if(i>60){pk=Math.max(pk,d);sum+=d;n++}if(i>300&&i%240===0){await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const q=c.perf(2);A.push(q)}}function enemies0(){return (c.ene||[]).find(e=>!e.dead&&e.d.mid)}return [A.slice(0,5).map(q=>JSON.stringify(q).slice(0,230)),+(sum/n).toFixed(2),+pk.toFixed(1)]}",pl)
      print(pl,'media ms',r[1],'picco',r[2]);print('  ',r[0][-1],errs[:2])
    await b.close()
asyncio.run(main())
