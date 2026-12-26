# ingresso e morte di Numen a passi fissi: OUT=foto T=istanti dell'ingresso (secondi di b.ct) D=istanti della morte
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);S=[]
    async def sh():
      await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    await ev("a=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__noev=1;window.__god=1;__cg.setPl(4);__cg.vs0();__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'boss',z:3,n:4},{k:'strada',z:3,n:6},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl('blaster',1);window.__hold=1;let i=0;while(i++<1500&&!__cg.vst)__cg.sim(1/60)}",1)
    print(await ev("()=>JSON.stringify(__cg.vs)"))
    for t in [float(x) for x in g('T','').split(',') if x]:
      for k in range(1600):
        r=await ev("t=>{const v=__cg.vst;if(!v||v.t>=t)return 1;if(v.t>9.6)__cg.passo(3);else for(let i=0;i<6;i++)__cg.sim(1/60);if(v.w)window.dispatchEvent(new PointerEvent('pointerdown'));return 0}",t)
        if r:break
        await pg.wait_for_timeout(25)
      await ev("()=>__cg.passo(1)");await sh();print(t,await ev("()=>JSON.stringify(__cg.vs)"))
    if g('D'):
      await ev("()=>{for(let i=0;i<1200;i++){__cg.vsSkip();__cg.sim(1/60)}for(let i=0;i<900&&!__cg.nmf;i++){if(i%20==0){__cg.bossHp(.0005);__cg.killB()}__cg.sim(1/60)}}")
      for t in [float(x) for x in g('D').split(',')]:
        await ev("t=>{let i=0;while(i++<400&&__cg.nmf&&__cg.nmf<t)__cg.passo(1);__cg.passo(1)}",t);await sh();print(t,await ev("()=>__cg.nmf"))
    print(er[:3]);await b.close()
    c=min(len(S),6);r=-(-len(S)//c);o=Image.new('RGB',(390*c,693*r));[o.paste(f,(i%c*390,i//c*693)) for i,f in enumerate(S)]
    if len(S)>4:o=o.resize((o.width*2//3,o.height*2//3))
    o.save(g('OUT','/tmp/ni.jpg'),quality=90)
asyncio.run(main())
