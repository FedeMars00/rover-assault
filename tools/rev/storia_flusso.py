# flusso vero di inizio e finale (4.8.0): l'inizio non va mai avanti da solo, avanza al tocco, monitor, fine; SALTA; finale
import asyncio,sys,time
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await W(1200)
    st=lambda:ev("()=>JSON.stringify(__cg.stoS())")
    inf=lambda:ev("()=>JSON.stringify(__cg.glInfo?__cg.glInfo():0)")
    await ev("()=>{const b=document.querySelector('[data-lang=en]');b&&b.click();window.__sto=1;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await pg.wait_for_function("()=>__cg.stoS().on===1",timeout=20000);print('parte',await st(),await inf())
    await W(9000);print('fermo sulla prima (i deve essere 0)',await st(),await inf())
    for i in range(3):
      await pg.mouse.click(195,300);await W(900);a=await st();await pg.mouse.click(195,300);await W(300);print('tocco',i,a,'| secondo tocco completa il testo',await st(),await ev("()=>document.getElementById('stoL').className"));await W(5000);print('   ',await inf())
    await pg.screenshot(path='/tmp/fi0.png');await pg.mouse.click(195,300);await W(250);print('monitor',await st())
    for k in range(1,5):await W(700);await pg.screenshot(path=f'/tmp/fi{k}.png')
    await pg.wait_for_function("()=>__cg.stoS().on===0",timeout=30000);await W(1200);await pg.screenshot(path='/tmp/fi5.png');print('fine',await st(),await inf(),await ev("()=>[document.getElementById('sto').hidden,document.getElementById('app').className]"))
    await ev("()=>__cg.sto(0)");await W(1200);await pg.click('#stoS');await W(900);print('salta',await st(),await inf())
    await ev("()=>{window.__noev=1;__cg.setPl(4);__cg.rgStart();__cg.rgPlayNow()}");await W(1500);await ev("()=>__cg.win()");await W(2500);await pg.click('#menuB');await W(1500);print('finale',await st())
    t0=time.time()
    while time.time()-t0<90:
      if '"on":0' in await st():break
      await W(300)
    print('finale chiuso dopo',round(time.time()-t0,1));await W(1500);print('errs',er,await ev("()=>JSON.stringify(__cg.langCheck())"));await b.close()
  from PIL import Image
  I=Image.new('RGB',(390*6,693))
  for i in range(6):I.paste(Image.open(f'/tmp/fi{i}.png'),(390*i,0))
  I.resize((1560,462)).save('/home/claude/work/flusso.png')
asyncio.run(main())
