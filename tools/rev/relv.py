# relitti dei pianeti in azione: relv.py out.png pianeta "a+b:secondi,secondi;c:.." (oggetti + istanti, oppure ?condizione con c=__cg r=RP, a tempo fermo)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));await pg.wait_for_timeout(1500)
    shots=[]
    for g in sys.argv[3].split(';'):
      ids,ts=g.split(':',1);await ev("(P)=>{const c=__cg;window.__god=0;window.__noev=1;c.setPl(P);c.rgStart();c.rgSet({cyc:2});c.rgPlayNow()}",int(sys.argv[2]));await pg.wait_for_timeout(400)
      await ev("(L)=>{for(const i of L)__cg.rgGive(i,1);__cg.freeze(0)}",ids.split('+'))
      await pg.add_style_tag(content='#toasts,#banner,#stCard,#tutH,#cnt,#count,.cnt{visibility:hidden!important}')
      t=0
      for q in ts.split(','):
        cnd=q[1:] if q[0]=='?' else None;q=float(q) if not cnd else t+40
        while t<q:
          if cnd and await ev('()=>{const c=__cg,r=c.rp;return !!(%s)}'%cnd):break
          await ev("()=>{for(let i=0;i<3;i++){const c=__cg;if(c.s==='evo')c.rgEvo();c.freeze(1);c.rgSet({hp:%s});c.rgStep(1/60,.5);c.freeze(0);c.fxStep(1/60)}}"%os.environ.get('HP','90'));t+=.05
        await pg.wait_for_timeout(130);f='/tmp/rl_%d_%d.png'%(os.getpid(),len(shots));await pg.screenshot(path=f);shots.append(f)
    ims=[Image.open(f) for f in shots];c=int(os.environ.get('COL','6'));n=len(ims);S=Image.new('RGB',(390*min(c,n),693*((n+c-1)//c)))
    for i,m in enumerate(ims):S.paste(m,((i%c)*390,i//c*693))
    S.save(sys.argv[1]);print('errs',errs[:3]);await b.close()
asyncio.run(main())
