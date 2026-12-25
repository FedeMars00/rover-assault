# ritratti dei nemici standard di un pianeta: python3 enshot.py out.jpg [pianeta]; righe = pose (cammino, carica, dopo il colpo, dall'alto come in gioco)
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]) if len(sys.argv)>2 else 0;S=360
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,560,996);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("(p)=>{__cg.lang('it');__cg.setPl(p);window.__god=1;__cg.rgStart();window.__still=1;window.__nosp=1;__cg.rgPlayNow();document.getElementById('hud').style.display='none'}",PL)
    T=['scarabeo','sciame','corazzato','torretta','bombarda'];R=[3.1,2.7,4.3,4.1,4.2];Y=[-.05,0,.5,.75,.05]
    if PL==1:R=[3.3,2.2,4.3,5.4,4.9];Y=[0,0,.75,1.25,.1]
    out=Image.new('RGB',(S*5,S*4))
    for i,t in enumerate(T):
      await ev("t=>{__cg.killAll();__cg.spawn(t,0,-12)}",t);await pg.wait_for_timeout(700);await ev("()=>__cg.freeze(0)")
      for k,(o,n) in enumerate([({'chg':0,'dsT':None,'fl':0},25),({'chg':.95,'dsT':.2,'dv0':1,'dsh':0},30),({'chg':0,'rc':{'x':.75,'v':0},'dv0':0,'dsh':1},2),({'chg':0,'rc':{'x':0,'v':0},'dsh':0},30)]):
        q=await ev("([o,n])=>__cg.enPose(o,n)",[o,n]);x,y,z=q;r=R[i]
        cam=[x+r*.72,y+Y[i]+r*.42,z+r*1.05,x,y+Y[i],z,38] if k<3 else [x+.2,y+7.2,z+8.6,x,y+.25,z,27]
        if k==1:cam[0]=x-r*.55
        await ev("c=>{window.__cam=c}",cam);await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/_e.png',clip={'x':0,'y':218,'width':560,'height':560});out.paste(Image.open('/tmp/_e.png').convert('RGB').resize((S,S),Image.LANCZOS),(i*S,k*S))
      await ev("()=>__cg.freeze(1)")
    out.save(sys.argv[1],quality=90);print('errs',errs);await b.close()
asyncio.run(main())
