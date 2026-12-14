import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];PL=int(os.environ.get('PL','0'));IT=[int(x) for x in os.environ.get('IT','-1,0,2').split(',')]
WH=[int(x) for x in os.environ.get('WH','390,693').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,WH[0],WH[1]);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("(p)=>{__cg.setPl(p);document.querySelector('[data-go=pl]').click()}",PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.shopNow()}"); await pg.wait_for_timeout(4000)
    if os.environ.get('CSS'): await pg.add_style_tag(content=os.environ['CSS'])
    SCS=[eval(x) for x in os.environ.get('SC','').split(';') if x]
    shots=[]
    for sc in (SCS or [None]):
     if sc: await ev("(c)=>{window.__sc=c}",sc); await pg.wait_for_timeout(900); print(sc,await ev("()=>JSON.stringify(__cg.zcam())"))
     for i in IT:
        if i>=100:
          await ev("(i)=>{document.querySelector(`#items .it[data-i='${i-100}'] .buy`).click()}",i);await pg.wait_for_timeout(int(os.environ.get('BW','500')))
        elif i>=0:
          await ev("(i)=>{const c=document.querySelector(`#items .it[data-i='${i}']`);if(c)c.querySelector('b').click()}",i);await pg.wait_for_timeout(1400)
        f='/tmp/zsh_%d.png'%len(shots);await pg.screenshot(path=f);shots.append(f)
    if os.environ.get('ZC'):print(await ev("()=>JSON.stringify(__cg.zcam())"))
    n=len(shots);S=Image.new('RGB',(WH[0]*n,WH[1]))
    for i,f in enumerate(shots):S.paste(Image.open(f),(i*WH[0],0))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())
