import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.add_style_tag(content=CSS);await pg.mouse.click(200,400);await pg.wait_for_timeout(1200)
    await ev("()=>{__cg.unlock(5);__cg.lang(window.LG||'it')}");await ev("()=>document.querySelector('[data-go=pl]').click()");await pg.wait_for_timeout(2400)
    fs=[]
    for k in range(5):
      await pg.screenshot(path=f'/tmp/g4_{k}.png');fs.append(f'/tmp/g4_{k}.png')
      await ev("()=>document.getElementById('gxX').click()");await pg.wait_for_timeout(2600)
    await b.close()
  S=Image.new('RGB',(390*5,693))
  for i,f in enumerate(fs):S.paste(Image.open(f),(i*390,0))
  S.resize((S.width*2//3,S.height*2//3)).save(sys.argv[1])
asyncio.run(main())
