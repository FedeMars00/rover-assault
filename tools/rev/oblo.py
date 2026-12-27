import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));await pg.wait_for_timeout(900);S=[]
    await ev("()=>{__cg.lang('it');__cg.menu();const t=document.getElementById('mvTitle');t&&t.click()}");await pg.wait_for_timeout(2500)
    for i in range(5):
      await ev("i=>{__cg.cpSet({planet:i,rs:null});__cg.stPass(0,[-.55,-.2,-.1,.1,.4][i])}",i);await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/o.png');S.append(Image.open('/tmp/o.png').convert('RGB').crop((0,60,390*Image.open('/tmp/o.png').width//390,400*Image.open('/tmp/o.png').width//390)))
    o=Image.new('RGB',(sum(i.width for i in S),S[0].height));x=0
    for i in S:o.paste(i,(x,0));x+=i.width
    o.save('/tmp/ob.jpg',quality=88);print(er);await b.close()
asyncio.run(main())
