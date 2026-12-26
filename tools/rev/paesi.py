# paesaggi: python3 paesi.py out.jpg ; PL=0..4 ; M=nomi (ritratti dal lato strada) oppure vuoto = viste di gioco per zona Z=0,1,2,3
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get;PL=int(g('PL','0'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);S=[]
    await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;let s=+(new URLSearchParams(location.search).get('s')||5);Math.random=()=>(s=s*16807%2147483647)/2147483647;window.__god=1;window.__noev=1;window.__nosp=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.killAll();document.body.insertAdjacentHTML('beforeend','<style>#toasts,#banner,#hud,#armTab,#sub,#bst,#sts,.dn,#tutH{visibility:hidden!important}</style>')}",[PL]);await pg.wait_for_timeout(3500);await ev("()=>{window.__hold=1}")
    if g('M'):
      for m in g('M').split(','):
        await ev("m=>{window.__cam=null;__cg.killAll();for(let i=0;i<40;i++)__cg.sim(1/60);__cg.killAll();const a=__cg.wmAt(m);if(a)a[1]+=7,window.__cam=[a[0]-a[2]*11,5.4,a[1]+9,a[0]+a[2]*2.6,4,a[1],58];__cg.passo(34)}",m);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    else:
      for z in g('Z','0,1,2,3').split(','):
        await ev("z=>{window.__cam=null;__cg.zoneSet(z);__cg.killAll();for(let i=0;i<100;i++)__cg.sim(1/60);__cg.killAll();__cg.passo(28)}",int(z));await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    print(er[:3],await ev("()=>{const q=__cg.perf();return [q.calls,q.tri]}"));await b.close()
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88)
asyncio.run(main())
