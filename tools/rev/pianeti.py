# i cinque pianeti da vicino nella mappa e la striscia della home. python3 pianeti.py out.jpg
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(1200);S=[]
    await ev("()=>{__cg.lang('it');document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await pg.wait_for_timeout(4500);await pg.screenshot(path='/tmp/home.png')
    await ev("()=>document.getElementById('hPlB').click()");await pg.wait_for_timeout(1500);await ev("()=>document.getElementById('gxOv').click()");await pg.wait_for_timeout(5000)
    for k in range(5):
      await pg.screenshot(path='/tmp/e.png');S.append(Image.open('/tmp/e.png').convert('RGB').crop((0,60,390,440)));await ev("()=>document.getElementById('gxX').click()");await pg.wait_for_timeout(4500)
    o=Image.new('RGB',(390*3,760));[o.paste(f,(i%3*390,i//3*380)) for i,f in enumerate(S)];o.paste(Image.open('/tmp/home.png').convert('RGB').crop((0,370,390,693)),(780,400));o.save(sys.argv[1],quality=90);print(er[:3]);await b.close()
asyncio.run(main())
