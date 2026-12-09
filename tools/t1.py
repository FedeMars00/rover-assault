import asyncio,json,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate('()=>__cg.bxAll(99)'); await pg.click('#bxTab'); await pg.wait_for_timeout(300)
    r=await pg.evaluate("()=>{const o={};for(let p=0;p<5;p++)for(const id of __cg.bxIds(p)){__cg.bxSet(id,99);o[id]=__cg.bxFit(id)}return o}")
    for k,v in r.items(): print(k,v)
    await b.close()
asyncio.run(main())
