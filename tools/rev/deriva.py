import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:'ERROR' in m.text and errs.append(m.text[:400]));await W(1200);S=[]
    async def shot():
      f=f'/tmp/v{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    await ev("()=>{const b=document.querySelector('[data-lang=it]');b&&b.click();window.__noev=1;window.__god=1;__cg.setPl(3);__cg.rgStart();__cg.rgPlayNow()}");await W(700);await ev("()=>__cg.jump('arena')");await W(2500);await ev("()=>__cg.bossNow()");await W(600)
    cur=.3
    for t in(1.2,4.6,5.9,6.8,7.9,8.4,8.9):
      while cur<t:
        cur=min(t,cur+.12);await ev("t=>{window.__dsT=t}",cur);await W(40)
      await W(300);await shot()
    await ev("()=>{window.__dsT=null}");await W(6000);await shot()
    await ev("()=>{window.__cam=[0,5.4,-3.5,0,4,-16,46]}");await W(900);await shot();await W(2500);await shot();await ev("()=>{window.__cam=null}")
    async def atk(a,ws):
      await ev("a=>__cg.bossAtk(a)",a)
      for i in range(120):
        if await ev("a=>{const e=__cg.bsE;return e&&e.bs&&e.bs.atk===a&&e.bs.st==='tele'}",a):break
        await W(60)
      for w in ws:await W(w);await shot()
    await atk('gaze',(1000,500));await atk('scream',(1700,));await atk('heart',(900,1500));await atk('volley',(1500,));await atk('lanes',(900,))
    await ev("()=>__cg.bossHp(.0001)");await W(300);await ev("()=>{window.__cam=[0,5.4,-1,0,4,-16,50]}")
    n=len(S);c=8;I=Image.new('RGB',(390*c,693*((n+c-1)//c)))
    for i,f in enumerate(S):I.paste(Image.open(f),(390*(i%c),693*(i//c)))
    I.resize((I.width//2,I.height//2)).save('/home/claude/work/dv.png');print(n,errs[:4]);await b.close()
asyncio.run(main())
