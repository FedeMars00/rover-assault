import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await pg.mouse.click(200,400);await pg.wait_for_timeout(700)
    await ev("()=>document.querySelector('[data-go=op]').click()");await pg.wait_for_timeout(500)
    async def setv(k,v):
      await ev("([k,v])=>{const i=document.querySelector('#menu .vol[data-vol='+k+'] input');i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}",[k,v])
      await pg.wait_for_timeout(500)
      return await ev("()=>JSON.stringify(SND._g())"),await ev("(k)=>document.querySelector('#menu .vol[data-vol='+k+'] .vv').textContent",k)
    print('start',await ev("()=>JSON.stringify(SND._g())"))
    print('mus50',await setv('mus',50));print('sfx30',await setv('sfx',30));print('mus0',await setv('mus',0));print('sfx0',await setv('sfx',0))
    await pg.mouse.click(30,30);await pg.wait_for_timeout(400);print('after click',await ev("()=>JSON.stringify(SND._g())"))
    print('sfx100',await setv('sfx',100))
    print('saved',await ev("()=>{const s=JSON.parse(localStorage.getItem('cingolo_save_v1'));return [s.mvol,s.svol]}"))
    await pg.set_viewport_size({'width':405,'height':720});await pg.screenshot(path='/tmp/vol.png')
    await b.close()
asyncio.run(main())
