"""la lava lasciata dal Bue vulcano (Favilla) quando muore non deve bloccare la corsa: python3 lava_bue.py nome ; atteso 0 errori e nessuna ECCEZIONE"""
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:260]));ev=pg.evaluate;await pg.wait_for_timeout(700)
    await ev("()=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__god=1;window.__noev=1;c.setPl(3);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.passo(60);c.killAll();c.spawn('golem',0,-12,{});c.passo(5);const e=c.ene.find(e=>!e.dead&&e.type==='golem');c.uccidi(e)}")
    
    for _ in range(12):
      await pg.wait_for_timeout(120);print(await ev("()=>{try{__cg.passo(6);return [__cg.s,__cg.ph||'',__cg.ene.length]}catch(e){return 'ECCEZIONE '+(e.stack||e).slice(0,300)}}"))
    print(sys.argv[1],len(er),er[:1]);await b.close()
asyncio.run(main())
