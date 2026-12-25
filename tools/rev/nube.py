# volo con la nube che fa perdere oggetti, essenze e livelli: python3 nube.py out.jpg [arma] [livello] [da pianeta]; SH=tempi
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W=sys.argv[2] if len(sys.argv)>2 else 'fulmine';L=int(sys.argv[3]) if len(sys.argv)>3 else 7;P0=int(sys.argv[4]) if len(sys.argv)>4 else 0
SH=[float(x) for x in os.environ.get('SH','1.3,1.8,2.4,2.8,3.2,3.7,4.2,4.8,5.3,5.8,6.3,6.8,7.2,8.2,9.4').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:400]))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(500)
    await ev("([w,l,p])=>{__cg.setPl(p);__cg.kw({id:w,l,it:['brace','nocciolo','lacrima','palla','cactus','paperella','stella'],co:240,pl:p})}",[W,L,P0])
    await ev("()=>{window.__gxT=0;__cg.nxGo(%d)}"%(P0+1));await pg.wait_for_timeout(1500)
    f=[];t=0;i=0
    while i<len(SH):
      t=round(t+.04,3);await ev("x=>{window.__gxT=x}",t);await pg.wait_for_timeout(45)
      if t>=SH[i]:await pg.screenshot(path='/tmp/_n%d.png'%i);f.append(i);i+=1
    print('stato',await ev("()=>__cg.s"));await ev("()=>{window.__gxT=99}");await pg.wait_for_timeout(1500);await ev("()=>{window.__gxT=null}")
    print('arrivo',await ev("()=>[__cg.s,__cg.rg.w,__cg.rg.co,__cg.rg.it]"),'errs',errs[:4]);await b.close()
  n=len(f);o=Image.new('RGB',(390*5,693*((n+4)//5)))
  for i in f:o.paste(Image.open('/tmp/_n%d.png'%i).convert('RGB'),((i%5)*390,(i//5)*693))
  o.save(sys.argv[1],quality=86)
asyncio.run(main())
