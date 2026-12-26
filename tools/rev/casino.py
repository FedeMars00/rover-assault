# casino' di Zarko: python3 casino.py out.jpg ; G=gioco (bj ru da bi sl) S=passi,separati (azione@ms) WH LG PL DS=polvere PLAN=b|a
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W,H=map(int,os.environ.get('WH','390x693').split('x'));g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));ev=pg.evaluate;await pg.wait_for_timeout(700);S=[]
    await ev("([l,pl,gm,ds,pw])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__cz=gm;c.lang(l);c.menu();c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();c.rgArm('ventaglio',4);c.rgSet({coins:900,hp:60});c.czDust(ds)}",[g('LG','it'),int(g('PL','0')),g('G','bj'),int(g('DS','60')),0])
    for _ in range(60):
      if await ev("()=>__cg.s")=='shop':break
      await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
    if g('PLAN') is not None:await ev("p=>{const f=Object.getOwnPropertyDescriptor(__cg.cz,'plan');Object.defineProperty(__cg.cz,'plan',{get:()=>p,set(){}})}",g('PLAN'))
    if g('LK'):await ev("n=>Object.defineProperty(__cg.cz,'lk',{get:()=>n,set(){}})",int(g('LK')))
    for st in g('S','-@2500').split(','):
      a,ms=st.split('@')
      if a=='SEE':
        for _ in range(400):
          if await ev("()=>{if(__cg.cz.ch){__cg.czAct('saw');return 1}return __cg.cz.v!=='play'}"):break
          await pg.wait_for_timeout(40)
      elif a!='-':await ev("a=>__cg.czAct(a)",a)
      sh=not ms.endswith('n');await pg.wait_for_timeout(int(ms.rstrip('n')))
      if sh:await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    print(await ev("()=>[__cg.s,__cg.cz.v,__cg.cz.n,__cg.cz.win,document.getElementById('sD').textContent]"),er[:3])
    c=min(len(S),5);r=-(-len(S)//c);o=Image.new('RGB',(W*c,H*r));[o.paste(f,(i%c*W,i//c*H)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
