# schede del bestiario di un pianeta (tutte le specie): python3 bxp.py out.jpg pianeta [en]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]);LG=sys.argv[3] if len(sys.argv)>3 else 'it'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(600)
    await ev("(l)=>{__cg.lang(l);__cg.setPl(0);document.querySelector('[data-go=bx]').click()}",LG);await pg.wait_for_timeout(1000)
    await ev("(p)=>{const c=document.querySelectorAll('.bxc');c[p].click()}",PL);await pg.wait_for_timeout(700)
    ids=await ev("()=>[...document.querySelectorAll('.bc[data-id]')].map(x=>x.dataset.id).filter(x=>!x.startsWith('boss'))");print(ids);ims=[]
    f='/tmp/_b%d.png'%os.getpid();await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
    for i in ids:
      await ev("(i)=>{const c=document.getElementById('bxClose')||document.getElementById('bxX');const q=document.querySelector('.bc[data-id=\"'+i+'\"]');q.click()}",i);await pg.wait_for_timeout(900);await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB'))
    n=len(ims);o=Image.new('RGB',(330*min(n,5),586*((n+4)//5)))
    for k,m in enumerate(ims):o.paste(m.resize((330,586),Image.LANCZOS),(k%5*330,k//5*586))
    o.save(sys.argv[1],quality=88);print('errs',errs);await b.close()
asyncio.run(main())
