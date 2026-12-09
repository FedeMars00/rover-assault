import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
K=['bullone','tracciante','colata','zanna','fiocco','seme','aculeo','bolla','linfa','masso','lapillo','cenere','meteora','gravita','rifrazione','ombra','lamento','pungiglione','grandine','sporamadre','fuocodrago','frammento','aurora']
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.unlock(5);__cg.setPl(0);__cg.god=true}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(2000);await pg.mouse.up();await pg.wait_for_timeout(800)
    for k in K:
      r=await ev("(k)=>{try{__cg.esTest(k,0,-14);return 1}catch(e){return 0}}",k)
      if not r: continue
      await pg.wait_for_timeout(450)
      print(k, 'sg',await ev("()=>__cg.sg"), 'tails',await ev("()=>__cg.sgR.slice(0,6)"), await ev("()=>__cg.es.shots.length"))
    print(await ev("()=>__cg.bsT('boss1')"));await pg.wait_for_timeout(300);print('boss sg',await ev("()=>__cg.sg"),await ev("()=>__cg.sgR.slice(0,8)"))
    print(await ev("()=>{const r=__cg.perf();return JSON.stringify(r).slice(0,400)}"))
    await b.close()
asyncio.run(main())
