# 3.12.0: premi (uno o due), armeria e trasformazione dell'arma, conto alla rovescia. python3 newui.py out.jpg [it|en]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
LG=sys.argv[2] if len(sys.argv)>2 else 'it'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1000)
    print(await ev("(l)=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang(l);__cg.rkUlAll();return[__cg.rgCheck(),__cg.langCheck()]}",LG));F=[]
    async def shot(w=500):
      await pg.wait_for_timeout(w);f='/tmp/_u%d.png'%len(F);await pg.screenshot(path=f);F.append(f)
    await ev("()=>{__cg.setPl(0);window.__god=1;__cg.rgStart();__cg.rgPlayNow();window.__nosp=1;__cg.ptSet(['strada','arena','strada','boss'],0);__cg.rgPlayNow();__cg.rgSet({coins:300})}")
    r=Image
    for v in(.1,.9):
      await ev("v=>{window.__r0=Math.random;let n=0;__cg.gift(v)}",v);await shot(1400);print('scelte',await ev("()=>__cg.rg.list"))
      if v<.5:
        await pg.click('#pkX');await pg.wait_for_timeout(500);print('lasciato',await ev("()=>[__cg.s,__cg.rg.it]"))
      else:
        await pg.click('.pkr[data-i="1"]');await pg.wait_for_timeout(200);await pg.click('#pkB');await pg.wait_for_timeout(800);print('preso',await ev("()=>[__cg.s,__cg.rg.it]"))
      await ev("()=>__cg.rgPlayNow()")
    await ev("()=>{__cg.rgArm('blaster',6);__cg.rgPlace('armeria')}");await shot(1300);await pg.click('.pkr[data-i="0"]');await shot(400);await pg.click('#pkB')
    await pg.wait_for_timeout(500);print(await ev("()=>[__cg.s,__cg.rg.w]"))
    for t in(.5,1.5,2.3,2.75,3.3,5.2):
      await ev("t=>{window.__evT=t}",t);await shot(350)
    await ev("()=>{window.__evT=null}");await pg.wait_for_timeout(1500);print('fine evo',await ev("()=>[__cg.s,__cg.rg.w]"))
    await pg.mouse.move(195,560);await pg.mouse.down();await pg.wait_for_timeout(120);print('dopo il tocco',await ev("()=>__cg.s"));await shot(60);await shot(200);await pg.wait_for_timeout(900);print(await ev("()=>__cg.s"));await pg.mouse.up()
    await ev("()=>{__cg.rgPlace('armeria')}");await pg.wait_for_timeout(700);await pg.click('.pkr[data-i="0"]');await shot(400)
    print('errs',errs[:4]);await b.close()
  n=len(F);o=Image.new('RGB',(390*5,693*((n+4)//5)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB'),((i%5)*390,(i//5)*693))
  o.save(sys.argv[1],quality=86)
asyncio.run(main())
