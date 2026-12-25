import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:'ERROR' in m.text and errs.append(m.text[:300]));await W(1200);S=[]
    async def shot():
      f=f'/tmp/l{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    await ev("()=>{const b=document.querySelector('[data-lang=it]');b&&b.click();window.__noev=1;window.__god=1;__cg.setPl(2);__cg.rgStart();__cg.rgPlayNow()}");await W(700);await ev("()=>__cg.jump('arena')");await W(2500);await ev("()=>__cg.bossNow()");await W(700)
    cur=.5
    for t in(3.2,5.0,6.4,7.7):
      while cur<t:
        cur=min(t,cur+.12);await ev("t=>{window.__vrT=t}",cur);await W(45)
      await W(350);await shot()
    await ev("()=>{window.__vrT=null}");await W(5500)
    async def atk(a,ws):
      await ev("a=>__cg.bossAtk(a)",a)
      for i in range(120):
        if await ev("a=>{const e=__cg.bsE;return e&&e.bs&&e.bs.atk===a&&e.bs.st==='tele'}",a):break
        await W(60)
      for w in ws:await W(w);await shot()
    await shot();await atk('whip',(700,900));await atk('grab',(900,900));await atk('ink',(1300,900))
    await ev("()=>{window.__cam=[0,3.6,-7,0,2.6,-16,44]}");await W(1200);await shot()
    n=len(S);c=6;I=Image.new('RGB',(390*c,693*((n+c-1)//c)))
    for i,f in enumerate(S):I.paste(Image.open(f),(390*(i%c),693*(i//c)))
    I.resize((I.width*6//10,I.height*6//10)).save('/home/claude/work/dl.png');print(n,errs[:4]);await b.close()
asyncio.run(main())
