# fotogrammi del rover colpito: python3 colpito.py out.jpg [pianeta] [danno]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]) if len(sys.argv)>2 else 0;D=float(sys.argv[3]) if len(sys.argv)>3 else 12
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500)
    await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1;__cg.killAll()}",[PL]);await pg.wait_for_timeout(700)
    r=await ev("d=>{const a=__cg.hitT(d),b=__cg.hitT(d);return [a,b,__cg.hiV]}",D);print('primo e secondo colpo, protezione',r);S=[]
    for h in (.5,.35,.25,0):
      await ev("([h,k])=>{window.__hiF=h;const v=document.getElementById('vig');v.style.animation='none';v.style.opacity=k}",[h,h*2*min(1,.5+D/50)]);await pg.wait_for_timeout(350);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((390,693),Image.LANCZOS))
    print(er);await b.close()
  o=Image.new('RGB',(1560,693))
  for i,f in enumerate(S):o.paste(f,(i%4*390,i//4*693))
  o.save(sys.argv[1],quality=88)
asyncio.run(main())
