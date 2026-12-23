import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{localStorage.setItem('cingolo_save_v1',JSON.stringify({tut:2,met:1,best:{0:3},coins:0}));}")
    await pg.reload(); await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(500)
    await ev("()=>{__cg.setPl(%s);document.querySelector('[data-go=pl]').click()}"%sys.argv[1]); await pg.wait_for_timeout(800)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    await pg.mouse.move(200,600); await pg.mouse.down(); window_god=await ev("()=>{window.__god=1}")
    await pg.wait_for_timeout(2000)
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(5000)
    await ev("()=>__cg.bossNow()"); await pg.wait_for_timeout(4000)
    print("perf",await ev("()=>JSON.stringify(__cg.perf())"));print("split",await ev("()=>window.__perfSplit()"))
    try: print('top',(await ev("()=>JSON.stringify(__cg.perfTop())"))[:1500])
    except Exception as e: print('top err',e)
    await pg.screenshot(path='/home/claude/rev/perf.png')
    print('errors',errs[:5])
    await b.close()
asyncio.run(main())
