# testi di Zarko che non entrano (nomi sui cartellini, schede) su tante forniture. WH LG PL
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
W,H=map(int,os.environ.get('WH','390x693').split('x'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(600);bad={}
    print(await pg.evaluate("([l,pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang(l);c.rkUlAll();c.setPl(pl);c.rgStart();c.rgPlayNow();for(const i of['brace','lacrima','palla','cactus','stella','campana','lumaca'])c.rgGive(i,1);c.rgSet({coins:1e8,hp:50});c.shopNow();return[c.rgCheck(),c.langCheck()]}",[os.environ.get('LG','it'),int(os.environ.get('PL','0'))]))
    await pg.wait_for_timeout(900)
    for _ in range(50):
      for r in await pg.evaluate("()=>{const o=[],B=document.getElementById('zBk');document.getElementById('rrB').click();const n=document.querySelectorAll('#shop .zcl').length;for(let i=0;i<n;i++){const t=document.querySelectorAll('#shop .zcl b')[i];if(t.scrollHeight>t.clientHeight+2||t.scrollWidth>t.clientWidth+1)o.push(['nome '+t.textContent,t.scrollHeight-t.clientHeight]);document.querySelectorAll('#shop .zcl')[i].click();const z=document.querySelector('#shop .zx');if(z&&z.scrollHeight>z.clientHeight+2)o.push([z.firstChild.textContent,z.scrollHeight-z.clientHeight]);B.click()}return o}"):bad[r[0]]=max(bad.get(r[0],0),r[1])
    print('non entrano (px):',bad,er[:2]);await b.close()
asyncio.run(main())
