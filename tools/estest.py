import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
SHOOT={0:['corazzato','torretta','bombarda'],1:['corazzato','torretta','bombarda'],2:['corazzato','torretta','bombarda','carnivora'],3:['corazzato','torretta','bombarda','golem'],4:['corazzato','torretta','bombarda','spettro']}
async def run(p,pl):
    b,pg=await page_ctx(p)
    errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("(i)=>{__cg.setPl(i);__cg.god=1}",pl)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await pg.wait_for_timeout(400)
    res={}
    for t in SHOOT[pl]:
        await ev("()=>{__cg.killAll();window.__stLog=[]}"); await pg.wait_for_timeout(200)
        await ev("(t)=>__cg.spawn(t,0,-13)",t); await pg.wait_for_timeout(500)
        n=await ev("(t)=>__cg.efire(t)",t)
        await pg.wait_for_timeout(120)
        s1=await ev("()=>__cg.es")
        await pg.wait_for_timeout(2600)
        s2=await ev("()=>__cg.es")
        log=await ev("()=>window.__stLog")
        res[t]=dict(state=await ev("()=>__cg.dbg"),fired=n,shots=sorted(set(s1['shots'])),zones=s2['zones'],stlog=log,steer=s2['steer'],jam=s2['jam'])
    await b.close()
    return res,errs
async def main():
  async with async_playwright() as p:
    for pl in [int(a) for a in sys.argv[1:]] or range(5):
      r,e=await run(p,pl)
      print('PIANETA',pl,'errori:',e)
      for k,v in r.items(): print('  ',k,v)
asyncio.run(main())
