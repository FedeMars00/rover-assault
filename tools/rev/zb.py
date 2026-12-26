# bancone 5.7.0: aperto, scelto, trattativa, sfuriata, acquisto, pacco. python3 zb.py out.jpg ; WH LG PL
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W,H=map(int,os.environ.get('WH','390x693').split('x'));g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(700);S=[]
    async def shot(ms=700):
      await pg.wait_for_timeout(ms);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    async def shop(it,wp,co,hp):
      await ev("([l,pl,it,wp,co,hp])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang(l);c.menu();c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();for(const i of it)c.rgGive(i,1);if(wp)c.rgArm(wp,4);c.rgSet({coins:co,hp})}",[g('LG','it'),int(g('PL','0')),it,wp,co,hp])
      for _ in range(60):
        if await ev("()=>__cg.s")=='shop':break
        await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
    await shop(['brace','nocciolo'],'ventaglio',int(g('CO','900')),48);await shot(2600);print(await ev("()=>__cg.zlist()"),await ev("()=>JSON.stringify(__cg.zcam())"))
    tap=lambda i:pg.click(f'#shop .zcl[data-i="{i}"] .tg')
    await tap(1);await shot(1300);await ev("()=>__cg.zlim(3)")
    for i in range(3):
      await pg.click('#zHg');await pg.wait_for_timeout(500)
      if i:await shot(900)
    print('trattativa',await ev("()=>[__cg.zhg,__cg.zlist()[1]]"));await ev("()=>{window.__mr=Math.random;Math.random=()=>.9}");await pg.click('#zHg');await ev("()=>{Math.random=window.__mr}");await shot(900);await shot(1500);print('rotta',await ev("()=>[__cg.zhg,__cg.zlist()[1]]"))
    c0=await ev("()=>__cg.rg.co");await pg.wait_for_timeout(3200);await pg.click('#zBuy');await shot(170);await shot(1000);print('comprato',c0,await ev("()=>__cg.rg.co"))
    n=await ev("()=>__cg.zlist().findIndex(x=>x[0]==='box')")
    if n>=0:
      await tap(n);await shot(900);await pg.click('#zBuy');await shot(1100);print('pacco',await ev("(n)=>__cg.zlist()[n]",n));await pg.click('#zBk')
    await pg.click('#rrB');await shot(1500);await pg.click('#leaveB');await pg.wait_for_timeout(500);print(await ev("()=>__cg.s"),er)
    k=(len(S)+1)//2;o=Image.new('RGB',(W*k,H*2));[o.paste(f,(i%k*W,i//k*H)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
