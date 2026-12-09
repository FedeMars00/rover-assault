import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  ims=[]
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200);await ev("()=>__cg.lang('it')");await pg.mouse.click(200,400);await pg.wait_for_timeout(1200)
    await ev("()=>document.querySelector('[data-go=op]').click()");await pg.wait_for_timeout(2600)
    f='/tmp/o0.png';await pg.screenshot(path=f);ims.append(f)
    await ev("()=>document.querySelector('#menu [data-lang=en]').click()");await pg.wait_for_timeout(900)
    f='/tmp/o1.png';await pg.screenshot(path=f);ims.append(f)
    print('lang',await ev("()=>document.documentElement.lang"),await ev("()=>[...document.querySelectorAll('#menu [data-lang]')].map(b=>b.dataset.lang+':'+b.getAttribute('aria-checked')).join(' ')"))
    await ev("()=>document.getElementById('mBack').click()");await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560);await pg.mouse.down();await pg.wait_for_timeout(2700)
    await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(600)
    await ev("()=>document.querySelector('#pause [data-lang=it]').click()");await pg.wait_for_timeout(900)
    f='/tmp/o2.png';await pg.screenshot(path=f);ims.append(f)
    print('prima',0);print('lang',await ev("()=>document.documentElement.lang"),'stato',await ev("()=>JSON.parse(__cg.zs).st"),errs)
    await b.close()
  S=Image.new('RGB',(415*3,720))
  for i,f in enumerate(ims):S.paste(Image.open(f),(i*415,0))
  S.save(sys.argv[1])
asyncio.run(main())
