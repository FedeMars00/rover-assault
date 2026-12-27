# home, GIOCA sullo stesso pianeta, volo e atterraggio; poi la vista d'insieme. python3 partenza.py out.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(1200);S=[]
    async def sh():
      await pg.screenshot(path='/tmp/e.png');S.append(Image.open('/tmp/e.png').convert('RGB').resize((390,693)))
    await ev("(l)=>{__cg.lang(l);document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}",os.environ.get('LNG','it'));await pg.wait_for_timeout(5000);await sh()
    await ev("()=>document.getElementById('hPlB').click()");await pg.wait_for_timeout(4500);await sh()
    await ev("()=>document.getElementById('mBack').click()");await pg.wait_for_timeout(1500);await ev("()=>{window.__gxT=0;document.getElementById('hGo').click()}")
    t=0
    for q in(.2,.7,1.4,2.4,3.3):
      while t<q:t+=.05;await ev("(x)=>{window.__gxT=x}",t);await pg.wait_for_timeout(40)
      await sh()
    await ev("()=>{window.__gxT=null}")
    for i in range(6):await pg.wait_for_timeout(110);await sh()
    await pg.wait_for_timeout(2500);await sh();print(await ev("()=>document.getElementById('menu').dataset.v"))
    n=7;o=Image.new('RGB',(300*n,533*((len(S)+n-1)//n)));[o.paste(f.resize((300,533)),(i%n*300,i//n*533)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);S[0].save('/tmp/home.png');print(er[:3]);await b.close()
asyncio.run(main())
