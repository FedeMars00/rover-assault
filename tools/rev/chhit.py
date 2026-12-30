# collisione esatta: rover fermo a distanza d dal centro del segno rosso; colpito solo se lo scafo (mezza larghezza .42) tocca la zona
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""([pl,mv,d,lock])=>{const c=__cg;window.__god=1;window.__fom=mv;c.setPl(pl);c.rgStart();window.__nosp=1;c.rgPlayNow();c.ptSet([{k:'caccia',z:0,n:0},{k:'boss',z:0,n:1}],0);c.rgPlayNow();c.rx.tx=c.rx.x=0;let i=0;for(;i<900&&c.foSt()!=='mv';i++)c.sim(1/60);const e=c.foE();window.__hurtN=0;for(i=0;i<240;i++){if(e.mp===0&&e.mt>.6){const s=e.tx>0?-1:1;c.rx.tx=c.rx.x=e.tx+s*d}else if(e.mp===1)c.rx.x=c.rx.tx;c.sim(1/60);if(c.foSt()!=='mv')break}return window.__hurtN}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);await pg.wait_for_timeout(1000);await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    for nm,pl,mv,w in(('rimbalzo',0,0,1.27),('balzo',3,0,1.5),('volo radente',4,0,1.7),('trenata',2,0,.68)):
      print(nm,'limite',round(w+.42,2),[(d,await pg.evaluate(JS,[pl,mv,d,0])) for d in (0,w,w+.36,w+.48,w+.8)])
    await b.close()
asyncio.run(main())
