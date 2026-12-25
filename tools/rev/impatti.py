# per ogni boss e mossa di corsia: rover fermo a .72 dal centro della corsia segnata (dentro) e a .88 (fuori, verso una corsia libera): il danno deve scattare solo nel primo caso
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
M={0:['lanes','burrow'],1:['beam','lanes'],2:['whip'],3:['lanes','gaze']}
L=[-3.2,-1.6,0,1.6,3.2]
async def main():
  async with async_playwright() as p:
    S=[]
    for pl in M:
      b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await W(1000)
      await ev("p=>{const b=document.querySelector('[data-lang=it]');b&&b.click();window.__noev=1;window.__god=1;__cg.setPl(p);__cg.rgStart();__cg.rgPlayNow()}",pl);await W(600);await ev("()=>__cg.jump('arena')");await W(2300);await ev("()=>__cg.bossNow()")
      for i in range(200):
        q=await ev("()=>__cg.bsL()")
        if q and not q['iq'] and q['st']!='enter':break
        await W(200)
      for a in M[pl]:
        for off in(.72,.88):
          ok=0
          for tr in range(6):
            await ev("a=>{window.__god=1;__cg.bossAtk(a)}",a)
            for i in range(100):
              q=await ev("()=>__cg.bsL()")
              if q and q['atk']==a and q['st']=='tele':break
              await W(40)
            c=None
            if a=='gaze':
              await ev("()=>{const f=()=>{const q=__cg.bsL();if(q&&q.st==='tele'&&q.c<.8){__cg.hitX(0);requestAnimationFrame(f)}};f()}");c=0
            else:
              for x in q['l']:
                for s in(1,-1):
                  n=x+s*1.6
                  if abs(x+s*off)<=3.5 and not any(abs(n-y)<.1 for y in q['l']):c=x;sg=s
            if c is not None:ok=1;break
            await W(1500)
          if not ok:print('H',pl,a,off,'nessuna corsia adatta');continue
          if a=='gaze':
            for i in range(100):
              q=await ev("()=>__cg.bsL()")
              if q['c']>.79 or q['st']!='tele':break
              await W(16)
            X=q['gz']+off
          else:X=c+sg*off
          await ev("x=>{window.__god=0;__cg.hpSet(9999);window.__hx=x;window.__hn=1;const f=()=>{if(window.__hn){__cg.hitX(window.__hx);requestAnimationFrame(f)}};f()}",X);await W(300)
          if off==.72:
            f=f'/tmp/h{pl}{a}.png';await pg.screenshot(path=f);S.append(f)
          mn=9999
          for i in range(45):
            await W(80);mn=min(mn,await ev("()=>__cg.hp"));q=await ev("()=>__cg.bsL()")
            if q['st']=='idle':break
          await ev("()=>{window.__hn=0;window.__god=1}");print('H',pl,a,off,'danno' if mn<9998 else 'niente',9999-mn);await W(600)
      print('H',pl,er[:2]);await b.close()
    I=Image.new('RGB',(390*len(S),693))
    for i,f in enumerate(S):I.paste(Image.open(f),(390*i,0))
    I.resize((I.width*6//10,416)).save('/home/claude/work/hit.png')
asyncio.run(main())
