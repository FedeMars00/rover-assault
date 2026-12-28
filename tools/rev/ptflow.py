# flusso vero 3.0.0 con dita e tempo reale: conto alla rovescia, tappe, doppio tocco sull'evoluzione, bivio, ripresa, salvataggio vecchio, fine corsa
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    async def until(js,ms=60000):
      try:await pg.wait_for_function(js,timeout=ms)
      except Exception:print('TIMEOUT',js,await ev("()=>JSON.stringify([__cg.s,__cg.ph,__cg.pt])"))
    st=lambda:ev("()=>JSON.stringify([__cg.s,__cg.ph,__cg.pt&&[__cg.pt.i,__cg.pt.k,__cg.pt.pc,__cg.pt.zn],__cg.rg.it,Math.round(__cg.rg.hp)])")
    await ev("()=>{__cg.lang('it');__cg.setPl(0);window.__god=1;__cg.rgStart()}");await until("()=>__cg.s==='wait'")
    await pg.mouse.move(195,560);await pg.mouse.down();t=await ev("()=>performance.now()");await until("()=>__cg.s==='play'");print('conto ms',round(await ev("()=>performance.now()")-t),await st());await pg.wait_for_timeout(700);print('via nascosto',await ev("()=>document.getElementById('count').hidden"))
    await ev("()=>__cg.ptSet([{k:'strada',z:0,n:0},{k:'mini',z:4,n:1},{k:'zarko',z:4,n:2},{k:'strada',z:5,n:2},{k:'boss',z:1,n:3}],1)");await until("()=>__cg.pt.foe||__cg.s==='evo'",30000);await pg.wait_for_timeout(2500);await pg.screenshot(path='/tmp/fl_mini.png')
    for _ in range(140):
      s=await ev("()=>__cg.s")
      if s=='pick':break
      if s=='evo':
        a=await ev("()=>performance.now()");await pg.mouse.up();await pg.wait_for_timeout(300)
        for _ in range(2):await pg.mouse.down();await pg.wait_for_timeout(40);await pg.mouse.up();await pg.wait_for_timeout(60)
        await until("()=>!document.getElementById('evoGo').hidden||__cg.s!=='evo'",20000);print('evoluzione: salto in ms',round(await ev("()=>performance.now()")-a));await pg.screenshot(path='/tmp/fl_evo.png');await pg.wait_for_timeout(500);await pg.mouse.down();await pg.wait_for_timeout(900)
      else:await ev("()=>__cg.hitAll(900)");await pg.wait_for_timeout(500)
    print('bottino',await st());await pg.mouse.up();await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/fl_bott.png');await pg.click('.pkr[data-i="0"]');await pg.click('#pkB');await pg.wait_for_timeout(2500);await ev("()=>{if(__cg.s==='pick')__cg.rgLeave()}");await until("()=>['wait','shop'].includes(__cg.s)||__cg.pt.k==='zarko'");await pg.mouse.move(195,560);await pg.mouse.down()
    await until("()=>__cg.s==='shop'",90000);await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/fl_shop.png');print('zarko',await st());await pg.mouse.up()
    # chiusura durante la sosta e ripresa
    await pg.reload();await pg.wait_for_timeout(2500);print('sospesa',await ev("()=>JSON.stringify([JSON.parse(localStorage.cingolo_save_v1).rs.pc,JSON.parse(localStorage.cingolo_save_v1).rs.nx,JSON.parse(localStorage.cingolo_save_v1).rs.run.si])"));await ev("()=>{window.__god=1;__cg.lang('it');document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(900);print('tasto',await ev("()=>document.getElementById('goB').textContent"));await pg.screenshot(path='/tmp/fl_map.png');await ev("()=>document.getElementById('goB').click()");await until("()=>__cg.s==='wait'||__cg.s==='play'");print('ripresa',await st())
    await pg.mouse.move(195,560);await pg.mouse.down();await until("()=>__cg.s==='play'");await pg.wait_for_timeout(1500);await ev("()=>{window.__god=0;__cg.kill()}");await pg.mouse.up();await until("()=>__cg.s==='over'");await pg.wait_for_timeout(1400);await pg.screenshot(path='/tmp/fl_over.png');print('morte',await st(),await ev("()=>document.getElementById('oSub').textContent"));await pg.click('#menuB');await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/fl_menu.png')
    # salvataggio della 2.1.0 a meta' corsa: va scartato tenendo i nuclei
    await pg.add_init_script("{const s=JSON.parse(localStorage.getItem('cingolo_save_v1')||'{}');s.rgl=1;s.lang='it';s.earned=100;s.nu=3;s.rs={pl:0,cyc:2,nx:0,hp:50,run:{coins:0,kills:3,t:80,it:['palla'],nu:7},w:{blaster:{lvl:1,xp:0,cond:100}},sel:'blaster',co:50};s.best=[3,0,0,0,0];delete s.bp;localStorage.setItem('cingolo_save_v1',JSON.stringify(s))}")
    await pg.reload();await pg.wait_for_timeout(2200);await ev("()=>document.querySelector('[data-go=pl]').click()");await pg.wait_for_timeout(500);print('vecchio salvataggio (atteso 10 nuclei, atterra, 60%)',await ev("()=>[document.getElementById('goB').textContent,__cg.rk.nu,document.getElementById('gxD').textContent.slice(0,40)]"))
    print('errs',errs[:5]);await b.close()
asyncio.run(main())
