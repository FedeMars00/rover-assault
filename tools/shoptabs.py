import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];pl=int(sys.argv[2]);W=int(sys.argv[3]) if len(sys.argv)>3 else 415;H=int(sys.argv[4]) if len(sys.argv)>4 else 720
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(W//2,H//2); await pg.wait_for_timeout(1800)
    await ev("(i)=>{__cg.unlock(5);__cg.setPl(i);__cg.giveAll(3)}",pl)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(W//2,H*3//4); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(3200)
    ims=[]
    for t in ['me','of','am']:
      await ev("(t)=>document.querySelector('#shop .tabs [data-t='+t+']').click()",t); await pg.wait_for_timeout(1400)
      f=f'/tmp/st_{t}.png';await pg.screenshot(path=f);ims.append(f)
    await b.close()
  S=Image.new('RGB',(W*3,H))
  for i,f in enumerate(ims): S.paste(Image.open(f),(i*W,0))
  S.save(out)
asyncio.run(main())
