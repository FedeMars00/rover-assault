import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{__cg.setPl(2);__cg.god=1}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await pg.wait_for_timeout(2500)
    await ev("()=>{__cg.killAll();__cg.stA('spine',6);__cg.stA('gelo',6);__cg.stA('fuoco',6);__cg.stA('emp',6)}"); await pg.wait_for_timeout(600)
    await pg.screenshot(path='/tmp/st1.png')
    await ev("()=>{__cg.stA('buio',3)}"); await pg.wait_for_timeout(400); await pg.screenshot(path='/tmp/st2.png')
    await pg.wait_for_timeout(3200)
    await ev("()=>{__cg.stA('cenere',3)}"); await pg.wait_for_timeout(400); await pg.screenshot(path='/tmp/st3.png')
    await pg.wait_for_timeout(3200)
    await ev("()=>{__cg.stA('abbaglio',3)}"); await pg.wait_for_timeout(400); await pg.screenshot(path='/tmp/st4.png')
    print(await ev("()=>__cg.es"))
    await b.close()
  S=Image.new('RGB',(405*4+30,720))
  for i in range(4): S.paste(Image.open(f'/tmp/st{i+1}.png'),(i*415,0))
  S.save('/tmp/st.png')
asyncio.run(main())
