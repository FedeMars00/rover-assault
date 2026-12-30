"""tutto schermo: python3 schermi.py cartella 393x852:59:34,834x1194:24:20 [scene]   scene: title hub pl hg bx op run boss shop over pause
telefono simulato (tocco), con tacca e indicatore finti. Segnala errori, testi fuori schermo e pulsanti sotto la tacca"""
import asyncio,sys,os
os.environ.setdefault('REPO','/home/claude/dev');os.environ['MOB']='1';sys.path.insert(0,'/home/claude/tools')
from h import *
O=sys.argv[1];os.makedirs(O,exist_ok=True);K=sys.argv[3].split(',') if len(sys.argv)>3 else ['title','hub','pl','op','run','boss','shop','pause','over']
OUT="""()=>{const a=document.getElementById('app').getBoundingClientRect(),cs=getComputedStyle(document.documentElement),pt=parseFloat(cs.getPropertyValue('--sat'))-a.y||0,o=[];
 for(const e of document.querySelectorAll('#app button,#app .btn')){const r=e.getBoundingClientRect();if(!r.width||!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;let p=e.parentElement,sc=0;while(p&&p.id!=='app'){if(/auto|scroll/.test(getComputedStyle(p).overflowY)||/auto|scroll/.test(getComputedStyle(p).overflowX))sc=1;p=p.parentElement}if(sc)continue;
  if(r.left<a.left-1||r.right>a.right+1||r.bottom>a.bottom+1||r.top<a.top+pt-1)o.push((e.id||e.className)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round))}return o}"""
RUN="([L,sim])=>{const c=__cg;c.lang&&c.lang('it');window.__god=1;window.__noev=1;c.setPl(0);c.vs0();c.rgStart();c.setLvl('blaster',10);c.rgPlayNow();c.ptSet(L,0);c.rgPlayNow();for(let i=0;i<sim;i++)c.sim(1/60);c.passo(1)}"
async def main():
  async with async_playwright() as p:
    for d in sys.argv[2].split(','):
      n,t,bo=(d.split(':')+['0','0'])[:3];w,h=map(int,n.split('x'));os.environ['SAFE']=f'{t},{bo}'
      for k in K:
        b,pg=await page_ctx(p,w,h);er=[];pg.on('pageerror',lambda e:er.append(str(e)));ev=pg.evaluate;W=pg.wait_for_timeout;await W(900)
        ev0=ev
        if k!='title':await pg.touchscreen.tap(w/2,h/2);await W(2200)
        if k in('pl','hg','op','bx','ar'):await ev("k=>{const e=document.querySelector('[data-go='+k+']');e&&e.click()}",k);await W(1300)
        if k in('run','pause'):
          await ev(RUN,[[{'k':'strada','z':0,'n':2},{'k':'strada','z':0,'n':4},{'k':'boss','z':3,'n':8}],240]);
          for _ in range(3):await ev("()=>{for(let i=0;i<60;i++)__cg.passo(1)}")
          if k=='pause':await ev("()=>document.getElementById('pauseB').click()");await W(500)
        if k=='boss':
          await ev(RUN,[[{'k':'agguato','z':0,'n':3},{'k':'boss','z':3,'n':8}],0]);await ev("()=>{window.__nosp=1;for(let i=0;i<9000;i++){const c=__cg;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}c.sim(1/60);if(c.aw&&c.ph.startsWith('arena')&&document.querySelector('#bossH:not([hidden])'))break}for(let i=0;i<500;i++)__cg.passo(1)}")
        if k=='shop':await ev(RUN,[[{'k':'strada','z':0,'n':2},{'k':'strada','z':0,'n':4},{'k':'boss','z':3,'n':8}],30]);await ev("()=>__cg.shopNow()");await W(3500)
        if k=='over':await ev(RUN,[[{'k':'strada','z':0,'n':2},{'k':'strada','z':0,'n':4},{'k':'boss','z':3,'n':8}],200]);await ev("()=>{window.__god=0;__cg.kill();for(let i=0;i<400&&__cg.s!=='over';i++)__cg.passo(1)}");await W(1500)
        if k in('boss','run'):await ev("()=>{document.getElementById('hud').hidden=false}");await W(300)
        await pg.screenshot(path=f'{O}/{n}_{k}.png');bad=await ev(OUT);print(n,k,await ev("()=>__cg.s"),'KO '+str(bad[:6]) if bad else 'ok',er[:2]);await b.close()
asyncio.run(main())
