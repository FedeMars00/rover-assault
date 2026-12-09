import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  cams=json.loads(sys.argv[1])
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow();window.__zfix=1}"); await pg.wait_for_timeout(2500)
    for c in cams:
      await ev("(c)=>{window.__sc=c}",c); await pg.wait_for_timeout(700)
      r=await ev("""()=>{const T=window.THREE;return 0}""")
      out=await ev("()=>__cg.zcam()")
      print(c,out)
    await b.close()
asyncio.run(main())
