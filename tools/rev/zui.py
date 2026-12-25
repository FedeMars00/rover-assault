# bancone di Zarko (3.1.0): immagini e prove di acquisto col dito. WH=390x693 LANG=it
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
W,H=map(int,os.environ.get('WH','390x693').split('x'));LG=os.environ.get('LG','it')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1000)
    print(await ev("(l)=>{__cg.lang(l);__cg.rkUlAll();return[__cg.rgCheck(),__cg.langCheck()]}",LG))
    async def shop(items,wp,co,hp,pl=0):
      await ev("([it,wp,co,hp,pl])=>{const c=__cg;c.menu();c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();for(const i of it)c.rgGive(i,1);if(wp)c.rgArm(wp,4);c.rgSet({coins:co,hp})}",[items,wp,co,hp,pl])
      for _ in range(60):
        if await ev("()=>__cg.s")=='shop':break
        await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
      await pg.wait_for_timeout(1600)
    n=0
    async def shot():
      nonlocal n;await pg.wait_for_timeout(500);await pg.screenshot(path=f'/tmp/zu{n}.png');n+=1
    async def over():return await ev("()=>[...document.querySelectorAll('#shop .zcl b,#shop .zdt .zx,#zBuy,#zBk,#shop .zow,#shop .zgr')].filter(e=>e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().right>innerWidth).map(e=>[e.className||e.tagName,e.textContent.slice(0,40),e.scrollHeight,e.clientHeight,e.scrollWidth,e.clientWidth])")
    await shop(['brace','nocciolo'],'ventaglio',420,48);await shot();print('taglio',await over())
    N=await ev("()=>document.querySelectorAll('#shop .zcl').length");print('pezzi',N)
    for i in range(N):
      await pg.click(f'#shop .zcl[data-i="{i}"]');await pg.wait_for_timeout(250);o=await over()
      if o:print(' scheda',i,o)
      if i in(0,1):await pg.wait_for_timeout(900);await shot()
    c0=await ev("()=>__cg.rg.co");await pg.click('#shop .zcl[data-i="0"]');await pg.wait_for_timeout(200);c1=await ev("()=>[__cg.rg.co,__cg.rg.hp]");await pg.click('#zBuy');await pg.wait_for_timeout(900);print('essenze: prima',c0,'dopo il primo tocco',c1,'dopo COMPRA',await ev("()=>[__cg.rg.co,__cg.rg.hp]"));await shot()
    await pg.click('#shop .zcl[data-i="0"]');await pg.wait_for_timeout(200);await pg.click('#zBk');await pg.wait_for_timeout(200);print('richiusa',await ev("()=>!document.querySelector('.zdt')"));await pg.click('#rrB');await pg.click('#sLoy');await shot()
    if os.environ.get('ALL'):
      bad={}
      await ev("()=>__cg.rgSet({coins:1e7})")
      for _ in range(45):
        await ev("()=>document.getElementById('rrB').click()")
        for r in await ev("()=>{const o=[];for(let i=0;i<document.querySelectorAll('#shop .zcl').length;i++){for(const e of document.querySelectorAll('#shop .zcl b'))if(e.scrollHeight>e.clientHeight+2)o.push(['nome '+e.textContent,e.scrollHeight-e.clientHeight]);document.querySelectorAll('#shop .zcl')[i].click();const z=document.querySelector('#shop .zx');if(z.scrollHeight>z.clientHeight+2)o.push([z.firstChild.textContent,z.scrollHeight-z.clientHeight]);document.querySelectorAll('#shop .zcl')[i].click()}return o}"):bad[r[0]]=max(bad.get(r[0],0),r[1])
      print('testi che non entrano (px):',bad);await b.close();return
    await shop([],'',300,100);print('solo blaster',await ev("()=>[...document.querySelectorAll('#shop .zcl')].map(e=>e.innerText.replace(/\\n+/g,' '))"));await shot();i=await ev("()=>[...document.querySelectorAll('#shop .zcl')].findIndex(e=>/Lv\\./.test(e.innerText))");await pg.click(f'#shop .zcl[data-i="{i}"]');await pg.wait_for_timeout(900);await shot();await pg.click('#zBuy');await pg.wait_for_timeout(500);print('arma',await ev("()=>[__cg.rg.w,__cg.rg.co]"))
    await shop(['brace','lacrima','palla','prisma','cactus','lumaca','stella','paperella','campana'],'gatling',90,30,3);await shot();await pg.click('#shop .zcl[data-i="2"]');await pg.wait_for_timeout(900);await shot();print('taglio',await over());await pg.click('#zBuy');await pg.wait_for_timeout(300)
    if await ev("()=>document.getElementById('leaveB').hidden"):await pg.click('#zBk')
    await pg.click('#leaveB');await pg.wait_for_timeout(600);print('riparti',await ev("()=>__cg.s"),'errs',errs);await b.close()
asyncio.run(main())
