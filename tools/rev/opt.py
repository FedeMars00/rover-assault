import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(500)
    await ev("()=>document.querySelector('[data-go=op]').click()"); await pg.wait_for_timeout(800)
    sc=await ev("()=>{const i=document.getElementById('oInfo');let e=i;while(e&&!(e.scrollHeight>e.clientHeight+4&&getComputedStyle(e).overflowY!='visible'))e=e.parentElement;if(e){e.scrollTop=e.scrollHeight}return e?e.className||e.id:'none'}")
    print('scroller',sc); await pg.wait_for_timeout(400)
    await pg.screenshot(path='/home/claude/rev/o1.png')
    await ev("()=>{document.getElementById('judB').click();document.getElementById('judB').click()}");await pg.wait_for_timeout(600)
    print('judge',await ev("()=>JSON.stringify({pl:JSON.parse(localStorage.getItem('cingolo_save_v1')).planets,v:document.getElementById('verT').textContent})"))
    await ev("()=>document.getElementById('expB').click()");await pg.wait_for_timeout(300)
    code=await ev("()=>document.getElementById('saveTx').value.length")
    print('export len',code)
    await ev("()=>__cg.menu&&document.getElementById('mBack').click()");await pg.wait_for_timeout(500)
    await ev("()=>document.querySelector('[data-go=pl]').click()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/home/claude/rev/o2.png')
    print('errors',errs[:5])
    await b.close()
asyncio.run(main())
