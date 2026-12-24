# flusso vero con i comandi dell'interfaccia: boss -> oggetto -> Zarko -> giro 2 -> ripresa della corsa -> armeria sotto l'arco, morte
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    async def until(js,ms=40000):
      try:await pg.wait_for_function(js,timeout=ms)
      except Exception:print('TIMEOUT',js,await ev("()=>JSON.stringify(__cg.rg)"));raise
    st=lambda:ev("()=>{const r=__cg.rg;return JSON.stringify([r.st,r.ph,r.cyc,r.it,r.w,r.co,r.hp,r.kind,r.rs])}")
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.rgStart();window.__god=1}")
    await until("()=>__cg.s==='wait'");await pg.mouse.move(195,560);await pg.mouse.down();await until("()=>__cg.s==='play'");print('via',await st())
    await ev("()=>{__cg.rgSet({coins:500,hp:55});__cg.jump('arena')}");await pg.wait_for_timeout(1500)
    t=0
    while await ev("()=>__cg.s")!='pick' and t<90:
      s=await ev("()=>__cg.s")
      if s=='evo':
        x=await ev("()=>{const a=performance.now();window.__e0=a;return document.getElementById('evo').classList.contains('x2')}")
        await pg.mouse.up();await pg.mouse.down();await pg.wait_for_timeout(600);print('evo x2',await ev("()=>document.getElementById('evo').classList.contains('x2')"));await until("()=>__cg.evo&&__cg.evo.ready||!document.getElementById('evoGo').hidden",20000);await pg.mouse.up();await pg.wait_for_timeout(200);await pg.mouse.down()
      elif s=='play':await ev("()=>{__cg.killAll();if(__cg.phase==='arena')__cg.bossKill&&__cg.bossKill()}")
      await pg.wait_for_timeout(1000);t+=1
    print('premio',await st());await pg.mouse.up();await pg.click('.pkr[data-i="0"]');await pg.click('#pkB');await until("()=>__cg.s==='play'");print('preso',await st())
    await until("()=>__cg.s==='shop'",60000);await pg.wait_for_timeout(800);print('zarko',await st(),await ev("()=>__cg.zit()"));await pg.click('#leaveB');await until("()=>__cg.s==='wait'");print('nuclei',await ev('()=>__cg.rk'));print('dopo zarko',await st(),await ev("()=>JSON.stringify(__cg.plan)"))
    # chiusura dell'app a inizio giro e ripresa: stesso giro, stessi incontri
    await pg.reload();await pg.wait_for_timeout(2500);print('ricaricato',await ev("()=>JSON.stringify(__cg.rsv)"));await ev("()=>{window.__god=1;__cg.lang('it');document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(900);print('goB',await ev("()=>document.getElementById('goB').textContent"));await ev("()=>document.getElementById('goB').click()")
    await until("()=>__cg.s==='wait'||__cg.s==='play'",30000);print('nuclei dopo ripresa',await ev('()=>__cg.rk'));print('ripresa',await st(),await ev("()=>JSON.stringify(__cg.plan)"))
    # arco dell'armeria preso guidando, con due archi affiancati
    await pg.mouse.move(195,560);await pg.mouse.down();await until("()=>__cg.s==='play'",20000);await ev("()=>{window.__nosp=1;__cg.killAll()}");await pg.wait_for_timeout(1500)
    while await ev("()=>__cg.s")=='evo':await ev("()=>__cg.rgEvo()");await pg.wait_for_timeout(600)
    await ev("()=>{__cg.rgPlayNow();__cg.rgArcs(['caduti','armeria'])}");await until("()=>__cg.arcs.length&&__cg.arcs[0][2]>-25",30000);await pg.screenshot(path='/tmp/fl0.png');await pg.mouse.move(265,560,steps=6);await until("()=>__cg.rg.kind==='armeria'&&__cg.s==='pick'",30000);await pg.mouse.up();await pg.wait_for_timeout(700);print('armeria',await ev("()=>__cg.rg.list"),await st())
    await pg.click('.pkr[data-i="0"]');await pg.click('.pkr[data-i="1"]')
    j=await ev("()=>{const r=__cg.rg;return r.list.findIndex(x=>+x.split(':')[1]<=r.co)}");await pg.click(f'.pkr[data-i="{j}"]');await pg.wait_for_timeout(100)
    if await ev("()=>__cg.s")=='pick':
      try:await pg.click('#pkB',timeout=1500)
      except Exception:pass
    await until("()=>__cg.s==='wait'");await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/fl1.png');print('di nuovo in strada',await st())
    await pg.mouse.move(195,560);await pg.mouse.down();await until("()=>__cg.s==='play'");await pg.wait_for_timeout(1500)
    # oggetto attivo col pulsante vero, poi sfida vinta e scelta del premio
    await pg.mouse.up();await ev("()=>{window.__nosp=0;__cg.rgGive('pulsante')}");await pg.wait_for_timeout(1200);await pg.click('#acB');await pg.wait_for_timeout(200);print('attivo usato',await ev("()=>document.getElementById('acB').classList.contains('rdy')"))
    await ev("()=>{__cg.rgArm('ventaglio',10);__cg.rgSfida()}");await pg.mouse.move(195,560);await pg.mouse.down()
    for _ in range(60):
      await pg.wait_for_timeout(400);await ev("()=>__cg.hitAll(1e5)")
      q=await ev("()=>__cg.s")
      if q=='pick':break
      if q=='evo':await ev("()=>{__cg.rgEvo();__cg.rgPlayNow()}")
    await pg.mouse.up();print('sfida',await st());await pg.click('.pkr[data-i="1"]');await pg.click('#pkB');await until("()=>__cg.s==='wait'");await ev("()=>__cg.rgPatto()");await pg.wait_for_timeout(500);print('patto',await st());await pg.click('.pkr[data-i="0"]');await pg.click('#pkB');await until("()=>__cg.s==='wait'");print('dopo patto',await st());await pg.mouse.move(195,560);await pg.mouse.down();await until("()=>__cg.s==='play'")
    await pg.wait_for_timeout(5000);await ev("()=>{window.__god=0;__cg.kill()}");await pg.mouse.up();await until("()=>__cg.s==='over'");await pg.wait_for_timeout(1300);await pg.screenshot(path='/tmp/fl2.png');print('morte',await st(),await ev('()=>__cg.rk'));await pg.click('#menuB');await pg.wait_for_timeout(1500);print('base',await st(),await ev("()=>JSON.stringify(__cg.rsv)"))
    print('errs',errs[:5]);await b.close()
asyncio.run(main())
