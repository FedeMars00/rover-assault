"""Schermata dopo il boss asceso: solo pianeta successivo e hangar (docs/corsa.md).  REPO=/home/claude/dev python3 tools/rev/win.py cartella"""
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
O=sys.argv[1] if len(sys.argv)>1 else '/tmp'
async def one(p,pl,how,go):
    b,pg=await page_ctx(p);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("if(!sessionStorage.getItem('x')){sessionStorage.setItem('x',1);localStorage.setItem('cingolo_save_v1',JSON.stringify({coins:0,weapons:{blaster:{lvl:1,xp:0,cond:100}},sel:'blaster',armors:{telaio:0},worn:'telaio',gadgets:{},bx:{},planets:%d,planet:%d,kills:0,best:{},rgl:1,tut:2,tourD:1,lang:'it',mus:true,sfx:true,fx:true,keys:{},vis:'retino'}))}"%(pl+1,pl))
    await pg.reload();await W(2500);await pg.mouse.click(200,400);await W(1000)
    await ev("()=>document.querySelector('[data-go=pl]').click()");await W(2200);await ev("()=>document.getElementById('goB').click()");await pg.mouse.move(200,560)
    for _ in range(60):
      s=await ev("()=>__cg.rsv.st")
      if s=='play':break
      if s=='wait':await pg.mouse.up();await pg.mouse.down()
      await W(400)
    if how=='win':
      await ev("()=>{window.__god=true;__cg.ptSet([__cg.ptNew()[0].k,'boss'],1);__cg.setVar(2);__cg.bossNow()}")
      for i in range(200):
        s=await ev("()=>__cg.rsv.st")
        if s=='over':break
        if s=='evo':await pg.mouse.up();await pg.mouse.click(200,600);await pg.mouse.down()
        if s=='play' and i%4==3:await ev("()=>{const b=__cg.bsE;if(b&&b.hp>0&&!b.dead&&(b.st||b.mode)!=='enter')__cg.bossKill()}")
        await W(500)
    else:
      await ev("()=>document.getElementById('pauB')?.click()");await ev("()=>{document.getElementById('endRunB').click()}");await W(500)
      await ev("()=>{const y=[...document.querySelectorAll('#ask button')].find(b=>/ABBANDONA/.test(b.textContent));y&&y.click()}")
    await W(1800);await pg.screenshot(path=f'{O}/win_{pl}_{how}.png')
    bt=await ev("()=>[...document.querySelectorAll('#over .btn')].filter(b=>b.offsetParent).map(b=>b.textContent+(b.classList.contains('alt')?'':' [principale]'))")
    print('pianeta',pl,how,await ev("()=>__cg.rsv.st"),bt)
    print('  completamento',await ev("()=>[__cg.cpPct(),document.getElementById('oNext').innerText,localStorage.cingolo_save_v1.match(/\"br\":[^}]*}/)]"))
    if go:
      await pg.mouse.up();await ev("g=>document.getElementById(g).click()",go);await W(3500);print('  dopo',go,'->',await ev("()=>__cg.rsv2.st+' pianeta '+__cg.rsv2.pl+' vista '+__cg.rsv2.mv+' corsa sospesa '+!!__cg.rsv2.rs"))
    await W(2500);await pg.screenshot(path=f'{O}/dopo_{pl}_{how}.png');print('  errori',errs[:3]);await b.close()
async def main():
  async with async_playwright() as p:
    await one(p,1,'win','revB');await one(p,4,'win','menuB');await one(p,1,'quit',None)
asyncio.run(main())
