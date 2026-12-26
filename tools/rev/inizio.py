# inizio 4.8.0: fotogrammi delle quattro inquadrature. python3 inizio.py out.jpg [inquadrature 0123] [tempi]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out=sys.argv[1];K=[int(c) for c in (sys.argv[2] if len(sys.argv)>2 else '0123')];TS=[float(x) for x in (sys.argv[3] if len(sys.argv)>3 else '.8,2,3.2,4.4,6,14').split(',')]
W,H=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (390,844)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:400]));pg.on('console',lambda m:'ERROR' in m.text and er.append(m.text[:500]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1000);S=[]
    await ev("()=>{const b=document.querySelector('[data-lang=it]');b&&b.click();window.__sto=1;window.__stT=.5;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await pg.wait_for_function("()=>__cg.stoS().on===1",timeout=30000)
    for k in K:
      await ev("k=>{window.__stT=0;__cg.stoG(k)}",k)
      for t in TS:
        await ev("t=>{window.__stT=t}",t);n=await ev("()=>window.__ifr=0");await pg.wait_for_timeout(700);f=f'/tmp/in{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    print('errs',er[:4],await ev("()=>JSON.stringify(__cg.stoS())"));await b.close()
  c=len(TS);w=260;h=int(H*w/W);o=Image.new('RGB',(w*c,h*len(K)))
  for i,f in enumerate(S):o.paste(Image.open(f).convert('RGB').resize((w,h),1),((i%c)*w,i//c*h))
  o.save(out,quality=88)
asyncio.run(main())
