import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];pl=int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
    await ev("(i)=>{__cg.unlock(5);__cg.setPl(i);__cg.god=true}",pl)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(500); await pg.mouse.up()
    await ev("()=>{__cg.killAll&&__cg.killAll();__cg.land()}")
    ims=[]
    for t in [600,1300,2300,3300]:
      await pg.wait_for_timeout(t-(0 if not ims else [600,1300,2300,3300][len(ims)-1]))
      f=f'/tmp/ld_{len(ims)}.png';await pg.screenshot(path=f);ims.append(f);print(await ev("()=>__cg.spk"))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('leaveB').click()")
    for t in [300,900]:
      await pg.wait_for_timeout(t if len(ims)==4 else 600)
      f=f'/tmp/ld_{len(ims)}.png';await pg.screenshot(path=f);ims.append(f);print(await ev("()=>__cg.spk"))
    await b.close()
  S=Image.new('RGB',(415*len(ims),720))
  for i,f in enumerate(ims): S.paste(Image.open(f),(i*415,0))
  S=S.resize((S.width*2//3,480));S.save(out)
asyncio.run(main())
