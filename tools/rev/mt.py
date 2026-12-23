import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(800)
    out={}
    for w in ['mortaio','gatling','criogeno']:
      out[w]=await ev("(w)=>{__cg.sel=w;return JSON.stringify(__cg.mergeTest()).slice(0,200)}",w)
    out['perf']=await ev("()=>JSON.stringify(__cg.perf()).slice(0,200)")
    print(out);print('errs',errs[:3]);await b.close()
asyncio.run(main())
