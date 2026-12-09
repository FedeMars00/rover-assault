import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on("pageerror",lambda x:errs.append(str(x)));pg.on("console",lambda m:errs.append(m.text) if m.type=='error' else None)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1500)
    print(await ev("()=>JSON.stringify(SND._mus())"))
    for pl in range(5):
      for sec in ['menu','run','arena']:
        await ev("(a)=>{SND.music(a[1],{planet:a[0]})}",[pl,sec]);await pg.wait_for_timeout(2600 if sec!='menu' else 1500)
    await ev("()=>SND.music('shop')");await pg.wait_for_timeout(2500);await ev("()=>SND.music('menu',{planet:2})");await pg.wait_for_timeout(1200);print('menu song',await ev("()=>SND._lab().M.song.name"));await ev("()=>SND.overTheme()");await pg.wait_for_timeout(1500)
    print('errs',[e for e in errs if 'GPU' not in e][:5])
    await b.close()
asyncio.run(main())
