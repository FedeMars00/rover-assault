# momenti affollati uguali prima e dopo (seme fisso): PLS=0,1.. K=strada|boss|caccia, N0 passi senza disegno, T=passi alle foto, W arma, OUTF
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get
async def main():
  async with async_playwright() as p:
    R=[]
    for pl in [int(x) for x in g('PLS','0,1,2,3,4').split(',')]:
      b,pg=await page_ctx(p,390,693);ev=pg.evaluate;pg.on('pageerror',lambda e:print('E',(e.stack or str(e))[:300]));await pg.wait_for_timeout(400)
      print(pl,await ev("""([pl,k,n0,w,lv])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;let s=77;Math.random=()=>(s=s*16807%2147483647)/2147483647;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.setCyc(1);
        __cg.ptSet([{k,z:k==='boss'?3:2,n:4},{k:'strada',z:3,n:6},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl(w,lv);window.__hold=1;for(let i=0;i<n0;i++){if(__cg.vsSkip&&i>60)__cg.vsSkip();__cg.sim(1/60)}return [__cg.s,__cg.phase]}""",[pl,g('K','strada'),int(g('N0','500')),g('W','blaster'),int(g('LV','4'))]))
      S=[];n=0
      for t in [int(x) for x in g('T','40,70,100').split(',')]:
        await ev("k=>__cg.passo(k)",t-n);n=t;await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((585,1040),Image.LANCZOS))
      await b.close();o=Image.new('RGB',(585*len(S),1040))
      for i,f in enumerate(S):o.paste(f,(i*585,0))
      o.save(g('OUTF','/tmp/folla')+f'{pl}.jpg',quality=92)
asyncio.run(main())
