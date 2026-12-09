import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{__cg.giveAll(4);__cg.unlock(5);__cg.menu()}"); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>document.querySelector('[data-go=ar]').click()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/tmp/ar0.png')
    for i,w in enumerate(sys.argv[1].split(',')):
      await pg.evaluate("(w)=>document.querySelector(`#mArs .wr[data-w=${w}]`).scrollIntoView({block:'center'})",w)
      await pg.click(f'#mArs .wr[data-w={w}]'); await pg.wait_for_timeout(1400)
      await pg.screenshot(path=f'/tmp/ar{i+1}.png')
    print(await pg.evaluate("()=>[__cg.sel, document.getElementById('hAr').textContent]"))
    await b.close()
asyncio.run(main())
