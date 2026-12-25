import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));await W(1200);S=[]
    async def shot():
      f=f'/tmp/s{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    await ev("()=>{const b=document.querySelector('[data-lang=it]');b&&b.click();window.__sto=1;window.__stT=2.6;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await W(4200);await shot()
    for t in(6.6,9.6,12.6,14.6,15.6,17.2):
      await ev("t=>{window.__stT=t}",t);await W(1900 if t<13 else 700);await shot()
    await ev("()=>{window.__stT=null}")
    for i in range(4):
      await ev("i=>__cg.stPass(i,i==3?-.75:-.75)",i);await W(900);await shot()
    await ev("()=>{window.__stT=.9;__cg.sto(1)}");await W(900);await shot()
    for t in(2.6,4.4,6.3,7.6,8.1):
      await ev("t=>{window.__stT=t}",t);await W(700);await shot()
    await ev("()=>{window.__stT=9}");await W(400);await ev("()=>{window.__stT=14}");await W(2800);await shot()
    await ev("()=>{window.__stT=19}");await W(500);await ev("()=>{window.__stT=null}");await W(1500);await shot()
    n=len(S);c=7;I=Image.new('RGB',(390*c,693*((n+c-1)//c)))
    for i,f in enumerate(S):I.paste(Image.open(f),(390*(i%c),693*(i//c)))
    I.resize((I.width*6//10,I.height*6//10)).save('/home/claude/work/st.png');print(n,errs[:4]);await b.close()
asyncio.run(main())
