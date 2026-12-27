# cio' che cade dall'alto su ogni pianeta, con la camera del gioco. python3 cadute.py out.jpg
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[]
    for pl in range(5):
      await ev("(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],0);c.rgPlayNow()}",pl);await pg.wait_for_timeout(600);await ev("()=>{window.__hold=1;__cg.passo(120);__cg.killAll&&__cg.killAll();__cg.passo(2);__cg.cade(1.7);__cg.cade(-1.7,.25)}")
      n=0
      for t in(42,52,60,66,72,84):
        await ev("(n)=>__cg.passo(n)",t-n);n=t;await pg.wait_for_timeout(90);await pg.screenshot(path='/tmp/e.png');S.append(Image.open('/tmp/e.png').convert('RGB').resize((390,693)).crop((0,60,390,600)).resize((260,360)))
    o=Image.new('RGB',(260*6,360*5));[o.paste(f,(i%6*260,i//6*360)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);print(er[:3]);await b.close()
asyncio.run(main())
