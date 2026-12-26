# Zarko da vicino, umori: python3 zk.py out.jpg ; MO=idle,show,... CAM=x,y,z,lx,ly,lz,fov
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(600);S=[]
    await ev("([pl,c])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.rgSet({coins:420});__cg.shopNow();if(c)window.__sc=c;if(c)document.getElementById('shop').style.visibility='hidden'}",[int(g('PL','0')),[float(x) for x in g('CAM','').split(',')] if g('CAM') else None])
    await pg.wait_for_timeout(1500)
    for m in g('MO','idle,show,sad,laugh,think,happy').split(','):
      await ev("m=>{window.__zfix=m==='idle'?1:['polish','lean','drum'].includes(m)?m:1;if(!['idle','polish','lean','drum'].includes(m))m==='rage'?__cg.zrage():__cg.zmood(m)}",m);await pg.wait_for_timeout(1100 if m!='happy' else 350);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=90);print(er[:3]);await b.close()
asyncio.run(main())
