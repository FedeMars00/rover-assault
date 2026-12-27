# sterzate viste con la camera VERA del gioco, ingrandite attorno al rover. python3 sterzo_gioco.py out.jpg [rover] [pianeta]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[]
    await ev("([pl,r])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.setPl(pl);c.rkWear(r);window.__god=1;window.__noev=1;window.__nosp=1;c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__hold=1;for(let i=0;i<150;i++)c.sim(1/60);c.killAll();c.passo(60);c.rig(-1.8,40);c.passo(20)}",[int(A[3]) if len(A)>3 else 0,A[2] if len(A)>2 else 'telaio'])
    for tx,n in [(-1.8,1),(1.8,3),(1.8,3),(1.8,3),(1.8,4),(1.8,5),(1.8,8),(-1.8,3),(-1.8,4),(-1.8,4),(-1.8,6),(-1.8,10)]:
      await ev("([tx,n])=>{__cg.rig(tx,n);__cg.passo(1)}",[tx,n]);await pg.screenshot(path='/tmp/z.png');k=Image.open('/tmp/z.png').convert('RGB');q=k.width/390
      x=await ev("()=>{const r=__cg.rover();return r.x}");cx=195+x*46;S.append(k.crop([int(z*q) for z in(cx-75,420,cx+75,570)]).resize((390,390),0))
    o=Image.new('RGB',(390*6,780));[o.paste(f,(i%6*390,i//6*390)) for i,f in enumerate(S)];o.save(A[1],quality=90);print(er);await b.close()
asyncio.run(main())
