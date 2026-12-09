import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>__cg.bxAll(99)"); await pg.click('#bxTab'); await pg.wait_for_timeout(400)
    r=await pg.evaluate("""()=>{const o=[];for(const id of ['boss4','boss0','golem','moscerini','ferrocola']){let t=performance.now();__cg.bxOpen(id);const a=performance.now()-t;t=performance.now();__cg.bxOpen(id);o.push(id+' primo '+a.toFixed(1)+'ms, poi '+(performance.now()-t).toFixed(1)+'ms')}return o}""")
    print("\n".join(r));print(await pg.evaluate("()=>window.__bxmT"))
    await b.close()
asyncio.run(main())
