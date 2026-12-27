import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W=sys.argv[2].split(',');LV=int(sys.argv[3]) if len(sys.argv)>3 else 6;N=int(sys.argv[4]) if len(sys.argv)>4 else 5;PL=int(sys.argv[5]) if len(sys.argv)>5 else 0
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[]
    await ev("(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],0);c.rgPlayNow()}",PL)
    for w in W:
      await ev("([w,l])=>{const c=__cg;c.rgArm(w,l);c.freeze&&c.freeze(0);c.killAll&&c.killAll();for(let i=0;i<4;i++)c.spawn('corazzato',0,-9-i*4);c.enHp&&c.enHp(9999)}",[w,LV]);await pg.wait_for_timeout(500)
      for i in range(N):
        await ev("n=>{const c=__cg;for(let i=0;i<n;i++)c.stepFire(1/60)}",[2,3,3,4,5,6,8][i%7]);await pg.wait_for_timeout(60);await ev("()=>window.__fz=1");await pg.screenshot(path='/tmp/z.png');k=Image.open('/tmp/z.png').convert('RGB');q=k.width/390;S.append(k.crop([int(z*q) for z in(40,120,350,640)]))
    o=Image.new('RGB',(S[0].width*N,S[0].height*len(W)));[o.paste(f,(i%N*f.width,i//N*f.height)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);print(er);await b.close()
asyncio.run(main())
