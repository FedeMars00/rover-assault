# giro delle schermate in una lingua (LANG=es): cerca testi mancanti, tagliati, e fotografa
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
LG=os.environ.get('LG','es')
OV="""()=>[...document.querySelectorAll('button,.btn,b,span,small,h2,h3,p,em')].filter(e=>e.offsetParent&&e.children.length<3&&e.textContent.trim()&&getComputedStyle(e).display!=='inline'&&(e.scrollWidth>e.clientWidth+3||e.scrollHeight>e.clientHeight+6)).map(e=>(e.id||e.className||e.tagName)+':'+e.textContent.trim().slice(0,50))"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));S=[];seen=set()
    async def shot(n):
      f=f'/tmp/q{len(S)}.png';await pg.screenshot(path=f);S.append(f)
      o=[x for x in await ev(OV) if x not in seen];seen.update(o)
      if o:print('T taglio',n,json.dumps(o[:9],ensure_ascii=False))
    await pg.add_init_script("window.__esT=1");await pg.reload();await W(1500);await ev("l=>__cg.lang(l)",LG);await W(1200)
    await ev("()=>{__cg.rkUlAll();document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await W(2500)
    for v in('op','bx','pl'):
      await ev("v=>document.querySelector('[data-go='+v+']').click()",v);await W(2300);await shot(v)
      if v=='bx':
        await ev("()=>document.querySelectorAll('.bxc')[2].click()");await W(1500);await shot('scheda')
        await ev("()=>{const x=document.querySelector('#bxX,.bxv .x,[id*=bxC]');x&&x.click()}");await W(500)
      await ev("()=>__cg.menu()");await W(900)
    async def shop(items,pl=0):
      await ev("([it,pl])=>{const c=__cg;c.menu();c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();for(const i of it)c.rgGive(i,1);c.rgArm('ventaglio',4);c.rgSet({coins:420,hp:48})}",[items,pl])
      for _ in range(60):
        if await ev("()=>__cg.s")=='shop':break
        await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
      await W(1800)
    await shop(['brace','nocciolo']);await shot('zarko');await pg.click('#shop .zcl[data-i="1"]');await W(700);await shot('zarko2')
    await ev("()=>{const c=__cg;c.menu();c.setPl(3);window.__god=1;window.__noev=1;c.rgStart();c.rgPlayNow()}");await W(1500);await shot('gioco')
    await ev("()=>{__cg.rgSet({coins:300})}")
    for k in('santuario','patto','armeria'):
      ok=await ev("k=>{try{__cg.rgOpen?__cg.rgOpen(k):__cg.rgPlace(k);return 1}catch(e){return String(e).slice(0,90)}}",k)
      await W(1700);await shot(k)
      if ok!=1:print('T',k,ok);break
      await ev("()=>{const b=document.getElementById('pkX')||document.getElementById('pkL');b&&b.click()}");await W(900)
    await ev("()=>{const c=__cg;c.menu();c.setPl(0);window.__god=1;c.rgStart();c.rgPlayNow()}");await W(1000);await ev("()=>document.getElementById('pauseB')&&document.getElementById('pauseB').click()");await W(1000);await shot('pausa')
    await ev("()=>__cg.win&&__cg.win()");await W(2500);await shot('fine')
    print('T mancanti',json.dumps(await ev("()=>__cg.esMiss()"),ensure_ascii=False)[:1800],er)
    n=len(S);c=7;I=Image.new('RGB',(390*c,693*((n+c-1)//c)))
    for i,f in enumerate(S):I.paste(Image.open(f),(390*(i%c),693*(i//c)))
    I.resize((I.width*7//10,I.height*7//10)).save('/home/claude/work/es2.png');await b.close()
asyncio.run(main())
