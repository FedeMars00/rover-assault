import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
PL=int(sys.argv[1])
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,700);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    log=[]
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    if await ev("()=>__cg.s")!='menu': log.append('started-direct')
    await ev("(i)=>{__cg.setPl(i);document.querySelector('[data-go=pl]').click()}",PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    log.append('s:'+await ev("()=>__cg.s"))
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,600); await pg.mouse.down()
    for k in range(5):
      await pg.wait_for_timeout(900); await pg.mouse.move(120 if k%2 else 280,600,steps=4)
    await ev("()=>{__cg.stA('gelo',2);__cg.stA('fuoco',2);__cg.stA('buio',2)}")
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(2500)
    await ev("()=>__cg.bossNow()"); await pg.wait_for_timeout(9000)
    log.append('boss:'+await ev("()=>__cg.phase"))
    try: await ev("()=>__cg.bossKill()")
    except Exception as e: log.append('bk:'+str(e)[:80])
    t=0
    while t<40:
      await pg.wait_for_timeout(1000);t+=1
      s=await ev("()=>__cg.s")
      if s=='evo': await pg.mouse.up();await pg.mouse.click(200,400);await pg.mouse.move(200,600);await pg.mouse.down()
      if s=='shop':break
    log.append('shop:'+await ev("()=>__cg.s")+' t'+str(t))
    await pg.mouse.up()
    await pg.wait_for_timeout(2000)
    for t_ in ['of','am','me']:
      await ev("(t)=>{const b=document.querySelector('#shop .tabs [data-t='+t+']');b&&!b.hidden&&b.click()}",t_); await pg.wait_for_timeout(300)
    await ev("()=>{const b=document.querySelector('#rep .rp:not([disabled])');b&&b.click()}"); await pg.wait_for_timeout(300)
    await ev("()=>document.getElementById('leaveB').click()"); await pg.wait_for_timeout(3500)
    log.append('after:'+await ev("()=>__cg.s"))
    await pg.screenshot(path='/tmp/n0.png')
    await pg.mouse.move(200,600); await pg.mouse.down()
    for k in range(4):
      await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/n{k+1}.png')
    await pg.mouse.up()
    await pg.mouse.move(200,600); await pg.mouse.down(); await pg.wait_for_timeout(2500)
    await pg.mouse.up(); await pg.wait_for_timeout(2200)
    log.append('lift:'+await ev("()=>__cg.s"))
    await pg.keyboard.press(' '); await pg.wait_for_timeout(300)
    log.append('key:'+await ev("()=>__cg.s"))
    await ev("()=>{window.__god=0;__cg.kill()}"); await pg.wait_for_timeout(3500);await pg.screenshot(path='/tmp/n9.png')
    log.append('over:'+await ev("()=>__cg.s"))
    rv=await ev("()=>{const b=document.getElementById('revB');if(!b.hidden){b.click();return 'rev'}return 'norev'}"); await pg.wait_for_timeout(800)
    log.append(rv+':'+await ev("()=>__cg.s"))
    await ev("()=>__cg.lang('it')")
    await ev("()=>__cg.menu()"); await pg.wait_for_timeout(1200)
    for v in ['ha','ar','bx','op','pl']:
      await ev("(v)=>{const b=document.querySelector('[data-go='+v+']');b&&b.click()}",v); await pg.wait_for_timeout(700)
      await ev("()=>document.getElementById('mBack').click()"); await pg.wait_for_timeout(400)
    log.append('bt:'+str(await ev("()=>__cg.btCompare()"))[:60])
    log.append('elog:'+str(await ev("()=>localStorage.getItem('ra_errlog')")))
    print(PL,' | '.join(log)); print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
