import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];LV=int(os.environ.get('LV','5'));PL=os.environ.get('PL','1');N=int(os.environ.get('N','6'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(+(%s));document.querySelector('[data-go=pl]').click()}"%PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(195,560); await pg.mouse.down(); await pg.wait_for_timeout(4500)
    await ev("(w)=>{window.__W=w}",os.environ.get('W','fulmine'));await ev("(l)=>{__cg.setLvl(window.__W||'fulmine',l);__cg.killAll()}",LV)
    await pg.wait_for_timeout(600)
    await ev("()=>{__cg.killAll();for(const [x,z] of [[0,-10],[0,-19],[0,-30],[1.6,-14],[-1.6,-22],[3.2,-12]])__cg.spawn(window.__ST||'corazzato',x,z);window.__frz=1}")
    shots=[]
    for i in range(N):
      await pg.wait_for_timeout(int(os.environ.get('DT','90')))
      f='/tmp/zap_%d.png'%i;await pg.screenshot(path=f);shots.append(f)
    print('zap',await ev("()=>typeof ZAP"),await ev("()=>__cg.s"))
    C=min(N,3);Wd,H=390,693;S=Image.new('RGB',(Wd*C,H*((N+C-1)//C)))
    for i,f in enumerate(shots):S.paste(Image.open(f),((i%C)*Wd,(i//C)*H))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())
