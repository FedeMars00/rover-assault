# scie di monete: python3 soul.py out.jpg (fotogrammi dopo un'uccisione), PL
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.wait_for_timeout(1200);await ev("p=>{__cg.lang('it');__cg.setPl(p);__cg.rgStart();window.__god=1;window.__nosp=1}",int(os.environ.get('PL','0')))
    await ev("()=>{__cg.rgPlayNow();__cg.killAll()}");await pg.wait_for_timeout(1500)
    print('prima',await ev("()=>__cg.rg.co"))
    await ev("()=>{window.__still=1;for(const [t,x,z] of [['corazzato',-1.6,-11],['scarabeo',1.6,-9],['scarabeo',0,-14]])__cg.spawn(t,x,z)}");await pg.wait_for_timeout(900)
    await ev("()=>__cg.hitAll(1e5)");S=[]
    for i in range(6):
      f='/tmp/so%d.png'%i;await pg.screenshot(path=f);S.append(f);await pg.wait_for_timeout(20)
    await pg.wait_for_timeout(1500);print('dopo',await ev("()=>[__cg.rg.co,document.getElementById('hC').textContent]"))
    I=Image.new('RGB',(390*6,693))
    for i,f in enumerate(S):I.paste(Image.open(f),(i*390,0))
    I.save(sys.argv[1]);print(errs[:3]);await b.close()
asyncio.run(main())
