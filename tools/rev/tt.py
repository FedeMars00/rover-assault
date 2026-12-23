import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    sh=[]
    async def snap():
      f=f'/tmp/tt{len(sh)}.png';await pg.screenshot(path=f);sh.append(f)
    await pg.wait_for_timeout(2500);await snap()
    await pg.wait_for_timeout(2500);await snap()
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(1500);await snap()
    print('hub back',await ev("()=>[document.getElementById('mBack').hidden,document.getElementById('menu').dataset.v]"))
    await ev("()=>document.getElementById('mBack').click()");await pg.wait_for_timeout(300);await snap()
    await pg.wait_for_timeout(2500);await snap()
    print('v',await ev("()=>document.getElementById('menu').dataset.v"))
    await pg.keyboard.press('Escape');print('esc on title',await ev("()=>document.getElementById('menu').dataset.v"))
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(500)
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(300);print('esc on hub',await ev("()=>document.getElementById('menu').dataset.v"))
    print('perf',await ev("()=>__cg.perf? JSON.stringify(__cg.perf()).slice(0,200):''"))
    print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*len(sh),693))
  for i,f in enumerate(sh):S.paste(Image.open(f),(i*390,0))
  S.save(sys.argv[1])
asyncio.run(main())
