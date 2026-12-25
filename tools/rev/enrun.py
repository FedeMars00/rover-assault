# i nemici comuni in gioco, vista vera: python3 enrun.py out.jpg pianeta "tipo:x:z,tipo:x:z;..." (un fotogramma per gruppo) ; stampa draw call
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]);GR=sys.argv[3].split(';')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("(p)=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(p);window.__god=1;__cg.rgStart();window.__still=1;window.__nosp=1;__cg.rgPlayNow();document.getElementById('hud').hidden=false}",PL)
    await pg.add_style_tag(content='#toasts,#banner,#tutH,.toast{visibility:hidden!important}')
    ims=[]
    for g in GR:
      await ev("(g)=>{__cg.killAll();__cg.freeze(1);for(const q of g.split(',')){const [t,x,z]=q.split(':');__cg.spawn(t,+x,+z)}}",g);await pg.wait_for_timeout(450);await ev("()=>{for(const e of __cg.ene){e.w=1}__cg.step(3);__cg.freeze(0)}");await pg.wait_for_timeout(350)
      f='/tmp/_r%d.png'%os.getpid();await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB'));q=await ev("()=>__cg.perf(4)");print('calls',q['calls'],'tri',q['tri'],'nemici',q['nemici'],'mesh',q['mesh'])
    o=Image.new('RGB',(390*len(ims),693))
    for i,m in enumerate(ims):o.paste(m,(i*390,0))
    o.save(sys.argv[1],quality=90);print('errs',errs);await b.close()
asyncio.run(main())
