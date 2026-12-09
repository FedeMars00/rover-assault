import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    s=await pg.evaluate("()=>JSON.parse(localStorage.cingolo_save_v1)")
    print('armature',s['armors']); w=s['weapons']; print('armi',len(w),'livelli',sorted(set(v['lvl'] for v in w.values())),'munizioni',sorted(set(v['cond'] for v in w.values())),'monete',s['coins'],'devMax',s.get('devMax'))
    await pg.reload(); await pg.wait_for_timeout(1500)
    s2=await pg.evaluate("()=>JSON.parse(localStorage.cingolo_save_v1)"); print('dopo ricarica monete',s2['coins'])
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await pg.evaluate("()=>document.querySelector('[data-go=ar]').click()"); await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/dm.png')
    await b.close()
asyncio.run(main())
