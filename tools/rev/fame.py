# Fameterna da vicino e dalla camera di gioco, fermo e in ogni attacco: python3 fame.py out.jpg (8.18.0)
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
S=420
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,420,746);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500);R=[]
    await pg.evaluate("()=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;__cg.lang('it');__cg.setPl(0);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();for(let i=0;i<3000;i++){__cg.vsSkip&&__cg.vsSkip();__cg.sim(1/60);const q=__cg.bsL();if(q&&q.st==='idle')break}document.getElementById('hud').style.display='none';const s=document.createElement('style');s.textContent='#toasts,.toast,#toast{display:none!important}';document.head.append(s)}")
    for a,n in ((None,30),(None,60),('grind',40),('grind',90),('lanes',60),('volley',50),('volley',110),('summon',60)):
      await pg.evaluate("([a,n])=>{if(a)__cg.bossAtk(a);for(let i=0;i<n;i++)__cg.sim(1/60);const q=__cg.bsL();window.__cam=[q.x||0,3.6,-7.5,q.x||0,2.6,-16,36]}",[a,n]);await pg.wait_for_timeout(450);await pg.screenshot(path='/tmp/_f.png');A=Image.open('/tmp/_f.png').convert('RGB').crop((0,160,420,580))
      await pg.evaluate("()=>{window.__cam=null}");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/_f.png');R.append((A,Image.open('/tmp/_f.png').convert('RGB').crop((0,40,420,460))))
    print(er[:3]);await b.close()
  o=Image.new('RGB',(S*len(R)//2,S*4))
  for i,(A,B) in enumerate(R):o.paste(A,((i%4)*S,(i//4)*S*2));o.paste(B,((i%4)*S,(i//4)*S*2+S))
  o.save(sys.argv[1],quality=92)
asyncio.run(main())
