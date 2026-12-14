import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];W=os.environ.get('W','blaster');F,TO=[int(x) for x in os.environ.get('L','4,5').split(',')]
TS=[float(x) for x in os.environ.get('TS','.2,.8,1.6,2.2,2.5,2.9,3.6,5').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(+(%s));document.querySelector('[data-go=pl]').click()}"%os.environ.get('PL','0')); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(800);await pg.mouse.up()
    await ev("(a)=>{window.__evT=0;__cg.evoGo(a[0],a[1],a[2])}",[W,F,TO]);await pg.wait_for_timeout(500)
    if os.environ.get('EX'):print(await ev(os.environ['EX']))
    shots=[]
    for t in TS:
      await ev("(t)=>{window.__evT=t}",t);await pg.wait_for_timeout(350)
      f='/tmp/evs_%d.png'%len(shots);await pg.screenshot(path=f);shots.append(f)
    C=4;Wd,H=390,693;S=Image.new('RGB',(Wd*C//2*1,1));n=len(shots);S=Image.new('RGB',(Wd*min(n,C)//1,H*((n+C-1)//C)))
    for i,f in enumerate(shots):S.paste(Image.open(f),((i%C)*Wd,(i//C)*H))
    S=S.resize((S.width*2//3,S.height*2//3));S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())
