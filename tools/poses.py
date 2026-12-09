import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(2600)
    await ev("()=>{document.getElementById('shop').style.visibility='hidden';window.__sc=[0.2,3.25,-15.2,0,2.55,-20,40]}")
    ims=[]
    for a in ['idle','polish','lean','drum','m:think','m:show','m:sad','m:laugh','m:happy','m:wave']:
      if a.startswith('m:'): await ev("(m)=>{window.__zfix=1;__cg.zmood(m)}",a[2:])
      else: await ev("(a)=>{window.__zfix=a}",a)
      await pg.wait_for_timeout(1300)
      f=f'/tmp/po_{len(ims)}.png';await pg.screenshot(path=f,clip={'x':40,'y':120,'width':335,'height':400});ims.append(f)
      if a.startswith('m:'): await pg.wait_for_timeout(100)
    await b.close()
  S=Image.new('RGB',(335*5,800))
  for i,f in enumerate(ims): S.paste(Image.open(f),((i%5)*335,(i//5)*400))
  S.resize((S.width*3//4,600)).save(out)
asyncio.run(main())
