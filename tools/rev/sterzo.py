import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
RV=(sys.argv[2] if len(sys.argv)>2 else 'telaio').split(',')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[]
    for rv in RV:
      await ev("(r)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.rkWear(r);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],0);c.rgPlayNow();c.killAll&&c.killAll();0}",rv);await pg.wait_for_timeout(500)
      f=await ev("()=>typeof __cg.rig")
      for i,(tx,n) in enumerate([(0,20),(3,3),(3,3),(3,3),(3,5),(3,8),(-3,5),(-3,4)]):
        r=await ev("([tx,n])=>{if(!window.__cd){window.__cd=1;Object.defineProperty(window,'__cam',{get(){const x=__cg.rover().x;return[0,2.9,5.6,0,.4,-1,62]}})}return __cg.rig(tx,n)}",[tx,n]);print(i,r);await pg.wait_for_timeout(80);await pg.screenshot(path='/tmp/z.png');k=Image.open('/tmp/z.png').convert('RGB');q=k.width/390;S.append(k.crop([int(z*q) for z in(0,200,390,500)]).resize((780,600)))
    N=8;o=Image.new('RGB',(780*4,600*((len(S)+3)//4)));[o.paste(f,(i%4*780,i//4*600)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);print(er);await b.close()
asyncio.run(main())
