# bordi da vicino: N fotografie di ogni zona, una ogni ST secondi di strada, solo la parte alta. PL=0..4 Z=0,1.. N=4 python3 luoghi.py out.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get;PL=int(g('PL','0'));N=int(g('N','4'));ZZ=[int(z) for z in g('Z','0,1,2,3,4,5').split(',')];ST=float(g('ST','2.6'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);R=[]
    await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.killAll();document.body.insertAdjacentHTML('beforeend','<style>#toasts,#banner,#hud,#armTab,#sub,#bst,#sts,.dn,#tutH{visibility:hidden!important}</style>')}",[PL]);await pg.wait_for_timeout(3000);await ev("()=>{window.__hold=1}")
    for z in ZZ:
      await ev("z=>{__cg.zoneSet(z);__cg.killAll()}",z);row=[]
      for i in range(N):
        await ev("n=>{for(let i=0;i<n;i++)__cg.sim(1/60);__cg.killAll();__cg.passo(28)}",int(ST*60));await pg.screenshot(path='/tmp/ql.png',clip={'x':0,'y':60,'width':390,'height':300});row.append(Image.open('/tmp/ql.png').convert('RGB'))
      R.append(row)
    print(er[:3],await ev("()=>{const q=__cg.perf();return [q.calls,q.tri]}"));await b.close()
    o=Image.new('RGB',(390*N,300*len(R)));[o.paste(f,(i*390,j*300)) for j,r in enumerate(R) for i,f in enumerate(r)];o.save(sys.argv[1],quality=88)
asyncio.run(main())
