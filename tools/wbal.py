import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400);await pg.wait_for_timeout(1000)
    await ev("()=>{__cg.unlock(5);__cg.setPl(0);__cg.god=1;window.__god=1;__cg.drop('drone')}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(11000)
    await pg.mouse.move(195,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up(); await pg.wait_for_timeout(200); await pg.mouse.down(); await pg.wait_for_timeout(4500)
    r=await ev("""()=>{const o={};const ids=Object.keys(__cg.W||{});return 0}""")
    ids=await ev("()=>window.__WIDS||null")
    res=await ev(sys.argv[1] if len(sys.argv)>1 else """()=>{const out={};for(const id of ['blaster','ventaglio','perforante','drone','mortaio','ricerca','criogeno','fulmine','acido','boomerang','aculei','mine','fiamma','meteora','doppietta','gatling','buconero','prisma','sonico','cristallo']){out[id]=[__cg.dps(id,1,1,6),__cg.dps(id,1,5,6)]}
      out.bl=[1,3,5,7,10].map(L=>[L,__cg.dps('blaster',L,1,6),__cg.dps('blaster',L,5,6)]);return JSON.stringify(out)}""")
    print(res)
    await b.close()
asyncio.run(main())
