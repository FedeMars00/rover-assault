# danno al secondo per arma con gli oggetti di stile (carica col rilascio: serve una copia dev in cui dps() legge window.__rel, vedi docs/roguelite.md)
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:260]));await pg.wait_for_timeout(1500);ev=lambda s,a=None:pg.evaluate(s,a)
    await ev("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.rkUlAll()}")
    W=[('blaster',3),('ventaglio',5),('gatling',5),('fiamma',5),('criogeno',5),('meteora',5),('prisma',5),('buconero',5),('fulmine',8)]
    print(' '*22,*[w[0][:9].rjust(9) for w in W])
    base=None
    for nm,ids,fl in [('niente',[],''),('corona',['corona'],''),('ancora',['ancora'],''),('sangue',['sangue'],''),('carica fermo dito',['carica'],''),('carica rilascio',['carica'],'__rel'),('carica+corona ril.',['carica','corona'],'__rel'),('scia in moto',['scia'],'__mv'),('niente in moto',[],'__mv'),('scatto',['scatto'],'__ds')]:
      R=[]
      for w,l in W:
        r=await ev("""([ids,fl,w,l])=>{const c=__cg;window.__rel=window.__mv=window.__ds=0;if(fl)window[fl]=1;window.__god=1;window.__noev=1;c.setPl(0);c.rgStart();c.rgPlayNow();for(const i of ids)c.rgGive(i);c.rgPlayNow();return c.dps(w,l,1,14)}""",[ids,fl,w,l]);R.append(r)
      if base is None:base=R
      print(nm.ljust(22),*[f"{r}/{r/max(1,q):.2f}".rjust(9) for r,q in zip(R,base)],errs[:1],flush=True)
    await b.close()
asyncio.run(main())
