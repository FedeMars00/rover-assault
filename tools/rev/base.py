# tappa 3: hangar, scheda rover, Raccolta (SBLOCCA/TROVATI), base, acquisto vero, corsa col rover, nuclei a fine corsa. python3 base.py out.png
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];S=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    async def shot():
      f='/tmp/bs%d.png'%len(S);await pg.screenshot(path=f);S.append(f)
    await pg.wait_for_timeout(1200);print('controlli',await ev("()=>[__cg.langCheck(),__cg.rgCheck()]"))
    await ev("()=>{__cg.lang('%s');__cg.menu();__cg.rkSet({nu:15,runs:3,wins:0,tut:1,tourD:1})}"%(sys.argv[2] if len(sys.argv)>2 else 'it'));await pg.wait_for_timeout(500)
    nav=lambda v: ev("v=>{const b=document.querySelector('[data-go='+v+']');b.click()}",v)
    back=lambda: ev("()=>document.getElementById('mBack').click()")
    if await ev("()=>document.getElementById('menu').dataset.v")=='title':
      await pg.click('.tstart');await pg.wait_for_timeout(2500)
    await shot();print('rk',await ev("()=>__cg.rk"))
    await nav('ar');await pg.wait_for_timeout(900);await shot()
    await pg.click('#mUl .ubt >> nth=0');await pg.wait_for_timeout(500);print('comprato',await ev("()=>__cg.rk"))
    await pg.click('.mv[data-v=ar] .tabs button[data-t=fd]');await pg.wait_for_timeout(400);await shot();await back();await pg.wait_for_timeout(400)
    await nav('ha');await pg.wait_for_timeout(900);await shot();await pg.click('.ar[data-a=brina]');await pg.wait_for_timeout(800);await shot();await pg.click('#arX')
    await ev("()=>{__cg.rkFeat('k',1000);__cg.rkFeat('sf',3)}");await back();await pg.wait_for_timeout(600);await shot();await nav('ha');await pg.wait_for_timeout(600)
    await pg.click('.ar[data-a=brace]');await pg.wait_for_timeout(1500);await shot();print('indossato',await ev("()=>__cg.rk"))
    await back();await pg.wait_for_timeout(400);await nav('pl');await pg.wait_for_timeout(900);await ev("()=>document.getElementById('goB').click()");await pg.wait_for_function("()=>__cg.s==='wait'",timeout=40000);await pg.wait_for_timeout(600);await shot();print('corsa',await ev("()=>[__cg.rg.it,__cg.rg.hp,__cg.rk]"))
    await ev("()=>{window.__god=1;__cg.rgPlayNow();__cg.rkFallen()}");await pg.wait_for_timeout(700);await shot()
    await ev("()=>{window.__god=0;__cg.kill()}");await pg.wait_for_function("()=>__cg.s==='over'",timeout=40000);await pg.wait_for_timeout(2500);await shot();print('fine',await ev("()=>__cg.rk"))
    print('errs',errs);await b.close()
    I=Image.new('RGB',(390*5,693*((len(S)+4)//5)))
    for i,f in enumerate(S):I.paste(Image.open(f),((i%5)*390,i//5*693))
    I.save(sys.argv[1])
asyncio.run(main())
