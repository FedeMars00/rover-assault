import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];lang=sys.argv[2] if len(sys.argv)>2 else 'en'
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);ims=[]
    async def shot():
      f='/tmp/es_%d.png'%len(ims);await pg.screenshot(path=f);ims.append(f)
    await pg.wait_for_timeout(1200);await ev("(l)=>{__cg.lang(l);__cg.unlock(5);__cg.giveAll(5)}",lang)
    await shot();await pg.mouse.click(200,400);await pg.wait_for_timeout(1500);await shot()
    await ev("()=>document.querySelector('[data-go=op]').click()");await pg.wait_for_timeout(800);await shot()
    await ev("()=>document.getElementById('mBack').click()");await pg.wait_for_timeout(300)
    await ev("()=>document.querySelector('[data-go=pl]').click()");await pg.wait_for_timeout(900);await shot()
    await ev("()=>document.getElementById('goB').click()");await pg.wait_for_timeout(2600);await shot()
    await pg.mouse.move(200,560);await pg.mouse.down();await pg.wait_for_timeout(2600)
    await ev("()=>{__cg.stA('gelo',6);__cg.stA('emp',6)}");await pg.wait_for_timeout(600);await shot()
    await ev("()=>document.getElementById('armTab').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(700);await shot()
    await ev("()=>document.querySelector('#armDr .drBack').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.mouse.up()
    await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(600);await shot()
    await ev("()=>document.getElementById('resB').click()");await pg.wait_for_timeout(300)
    await ev("()=>{__cg.setCoins(9999);__cg.shopNow()}");await pg.wait_for_timeout(3000)
    await ev("()=>document.querySelectorAll('#items .it')[1].click()");await pg.wait_for_timeout(2500);await shot()
    await ev("()=>document.querySelector('#shop .tabs [data-t=of]').click()");await pg.wait_for_timeout(1500);await shot()
    await ev("()=>document.getElementById('leaveB').click()");await pg.wait_for_timeout(500)
    await ev("()=>__cg.evoUp('ventaglio')");await pg.mouse.click(200,560);await pg.wait_for_timeout(6000);await shot()
    await b.close()
  W=415;S=Image.new('RGB',(W*6,1440))
  for i,f in enumerate(ims[:12]):S.paste(Image.open(f),((i%6)*W,(i//6)*720))
  S.resize((S.width*2//3,960)).save(out)
asyncio.run(main())
