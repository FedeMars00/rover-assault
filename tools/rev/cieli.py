# solo il cielo (meta' alta dello schermo intero, senza HUD) dei pianeti. PLS=0,1 Z=2 python3 cieli.py uscita.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get;Z=int(g('Z','2'))
async def main():
  R=[]
  async with async_playwright() as p:
    for PL in [int(x) for x in g('PLS','0,1,2,3,4').split(',')]:
      b,pg=await page_ctx(p,390,844);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500)
      await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.lang('it');__cg.menu();__cg.cpSet({rs:null});__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__hold=1}",[PL])
      await ev("z=>{__cg.zoneSet(z);__cg.killAll();for(let i=0;i<150;i++)__cg.sim(1/60);__cg.killAll();__cg.passo(28);for(const q of['hud','banner'])document.getElementById(q).style.opacity=0;for(const e of document.querySelectorAll('.toast,#toast,#msgs'))e.style.opacity=0}",Z);await pg.screenshot(path='/tmp/ql.png')
      im=Image.open('/tmp/ql.png').convert('RGB');w,h=im.size;R.append(im.crop((0,0,w,int(h*.42))).resize((585,int(h*.42*585/w))));print(PL,er[:2]);await b.close()
  H=R[0].size[1];o=Image.new('RGB',(585*3,H*((len(R)+2)//3)));[o.paste(f,(i%3*585,i//3*H)) for i,f in enumerate(R)];o.save(sys.argv[1],quality=90)
asyncio.run(main())
