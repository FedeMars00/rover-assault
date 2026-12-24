# costo del roguelite: corsa con 0 e con 15 oggetti (draw call, triangoli, tempo di update) + evoluzione x2
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1200)
    for its in([],['stella','anello','lente','brace','lacrima','prisma','ingranaggio','satellite','bussola','piuma','campana','silenzio'],['eco','calamita','rampino','specchio','lumaca','girasole','tamburo','bussola','ombrello','orologio','satellite','stella','cactus','fungo','lente'],['prisma','palla','brace','tuono','nocciolo','barattolo','custodi','cuore','sterzata','drone','lacrima','cartello','silenzio','paperella','rugiada']):
      await ev("()=>{__cg.menu();__cg.rgStart();window.__god=1}");await pg.wait_for_timeout(500)
      await ev("i=>{__cg.rgPlayNow();__cg.rgSet({cyc:3});__cg.rgGive(...i);for(let k=0;k<6;k++){__cg.rgStep(3,.9);if(__cg.s==='evo')__cg.rgEvo();if(__cg.s!=='play')__cg.rgPlayNow()}}",its)
      await pg.wait_for_timeout(300)
      r=await ev("()=>{const a=performance.now();let n=0;for(let k=0;k<4;k++){const q=__cg.rgStep(1,.9);n+=q[0];if(__cg.s==='evo')__cg.rgEvo();if(__cg.s!=='play')__cg.rgPlayNow()}const ms=(performance.now()-a)/(n*60);const p=__cg.perf();return {ms:+ms.toFixed(2),p}}")
      print(len(its),r['ms'],{k:r['p'].get(k) for k in('calls','tri','nemici','geo','tex','prog')} if isinstance(r['p'],dict) else str(r['p'])[:300])
    print('batcher',await ev("()=>JSON.stringify(__cg.btCompare())"))
    await ev("()=>{__cg.rgPlayNow();__cg.evoGo('ventaglio',4,5)}");await pg.wait_for_timeout(400);await pg.mouse.move(200,400);await pg.mouse.down()
    a=await ev("()=>[performance.now(),__cg.evo&&__cg.evo.t]");await pg.wait_for_timeout(900);c=await ev("()=>[performance.now(),__cg.evo&&__cg.evo.t,document.getElementById('evo').className]");await pg.mouse.up();print('evo tenuto premuto',a,c);print('errs',errs[:4]);await b.close()
asyncio.run(main())
