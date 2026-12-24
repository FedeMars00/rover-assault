# schermate di combinazioni e oggetti rifatti: python3 combv.py out.png [it|en]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];LG=sys.argv[2] if len(sys.argv)>2 else 'it'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,360,640);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));S=[]
    async def shot():
      f='/tmp/cv%d.png'%len(S);await pg.screenshot(path=f);S.append(f)
    await pg.wait_for_timeout(1200);await ev("l=>{__cg.lang(l);__cg.rkUlAll();__cg.setPl(0);__cg.rgStart();window.__god=1;__cg.rgSet({coins:640,hp:62})}",LG);await pg.wait_for_timeout(400)
    await ev("()=>{__cg.rgPlayNow();document.getElementById('pick').hidden=true;__cg.rgGive('paperella','rampino','seme','tamburo');__cg.rgPlace('santuario',{L:['ombrello','calamita','fischietto']})}");await pg.wait_for_timeout(1700);await pg.click('.pkr[data-i="2"]');await pg.wait_for_timeout(700);await shot()
    await ev("()=>{__cg.rgAuto(2);__cg.rgPlayNow();document.getElementById('pick').hidden=true;__cg.rgArm('ventaglio',10)}")
    await pg.mouse.move(180,520);await pg.mouse.down();await pg.wait_for_timeout(4000);await ev("()=>__cg.rgFull()");await pg.wait_for_timeout(650);await shot()
    await ev("()=>{__cg.rgGive('custodi','anello','specchio','nocciolo','calamita')}")
    for _ in range(3):await pg.wait_for_timeout(330);await shot()
    await pg.mouse.up();await ev("()=>document.getElementById('armTab').click()");await pg.wait_for_timeout(700);await ev("()=>document.getElementById('rgIt').scrollIntoView({block:'start'})");await pg.wait_for_timeout(400);await shot()
    await ev("()=>{document.getElementById('armX').click();__cg.menu()}");await pg.wait_for_timeout(500);await ev("()=>{const t=document.getElementById('mvTitle');if(!t.hidden)t.dispatchEvent(new MouseEvent('click'))}");await pg.wait_for_timeout(900);await ev("()=>document.querySelector('[data-go=ar]').click()");await pg.wait_for_timeout(1800)
    await ev("()=>{const b=[...document.querySelectorAll('button')].find(b=>/^(TROVATI|FOUND)$/i.test(b.textContent.trim()));b&&b.click()}");await pg.wait_for_timeout(500)
    await ev("()=>{const c=[...document.querySelectorAll('.cth')].find(c=>/COMB/.test(c.textContent));c&&c.scrollIntoView({block:'start'})}");await pg.wait_for_timeout(500);await shot()
    print('errori',errs);await b.close();I=[Image.open(f) for f in S];w,h=I[0].size;o=Image.new('RGB',(w*4,h*((len(I)+3)//4)))
    for i,m in enumerate(I):o.paste(m,(i%4*w,i//4*h))
    o.save(OUT)
asyncio.run(main())
