# Zarko al casino' non deve MAI usare battute del negozio: tocchi in sala, al tavolo, a mano in corso, attesa, congedo, nelle tre lingue. python3 casino_voce.py [out.jpg]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  S=[];tot=0;bad=[]
  async with async_playwright() as p:
    for lg in('it','en','es'):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(700)
      await ev("l=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__cz='bj';c.lang(l);c.menu();c.setPl(0);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();c.rgArm('ventaglio',4);c.rgSet({coins:900,hp:60});c.czDust(200)}",lg)
      for _ in range(60):
        if await ev("()=>__cg.s")=='shop':break
        await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
      await pg.wait_for_timeout(1500);T=[]
      async def tap(n,tag,w=60):
        for _ in range(n):
          await ev("()=>document.querySelector('#shop .bub').click()");await pg.wait_for_timeout(w);T.append((tag,await ev("()=>__cg.czLast()")))
      await tap(6,'sala');await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
      await tap(1,'max');await pg.wait_for_timeout(6000);await tap(3,'offeso')
      for _ in range(12):T.append(('fermo',await ev("()=>{__cg.czIdleNow();return __cg.czLast()}")))
      await ev("()=>__cg.czAct('sit')");await pg.wait_for_timeout(2500);await tap(3,'tavolo')
      await ev("()=>__cg.czAct('go')");await pg.wait_for_timeout(5000);await tap(2,'mano',1500);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
      T.append(('congedo',await ev("()=>__cg.czBye()")))
      K=await ev("()=>__cg.czWho(%s)"%__import__('json').dumps([t for _,t in T]))
      for (g,t),k in zip(T,K):
        tot+=1
        if k!='cz':bad.append((lg,g,t,k))
        if lg=='it':print(g,'|',t)
      print(lg,'errori',er[:2]);await b.close()
  print('battute',tot,'fuori posto',bad)
  if len(sys.argv)>1:
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88)
asyncio.run(main())
