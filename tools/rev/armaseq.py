# sequenza ravvicinata di un'arma su un pianeta: W PL LV FK(0/1 scelte) N fotogrammi
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W=os.environ.get('W','blaster');PL=int(os.environ.get('PL','0'));LV=int(os.environ.get('LV','5'));FK=os.environ.get('FK','');N=int(os.environ.get('N','5'));DT=int(os.environ.get('DT','40'));WAIT=int(os.environ.get('WAIT','200'))
async def main():
  async with async_playwright() as p:
      b,pg=await page_ctx(p,390,693);await pg.wait_for_timeout(400);ev=pg.evaluate;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      print(await ev("([pl,w,lv,fk])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'strada',z:1,n:2},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl(w,lv);const o=fk!==''?__cg.fk(w,+fk[0],+(fk[1]||0)):'';__cg.killAll();window.__nosp=1;for(const [x,z] of [[0,-13],[0,-22],[1.6,-16],[-1.6,-25],[3.2,-14],[-3.2,-18],[1.6,-28]])__cg.spawn('corazzato',x,z);return [__cg.enHp(400),o]}",[PL,W,LV,FK]))
      await pg.wait_for_timeout(200);await pg.mouse.move(195,520);await pg.mouse.down();await pg.wait_for_timeout(WAIT)
      S=[]
      for j in range(N):
        await pg.screenshot(path=f'/tmp/q{j}.png');S.append(Image.open(f'/tmp/q{j}.png').convert('RGB').resize((390,693),Image.LANCZOS));await pg.wait_for_timeout(DT)
      await b.close();print(errs[:3])
  o=Image.new('RGB',(390*N,693))
  for i,f in enumerate(S):o.paste(f,(i*390,0))
  o.save(os.environ.get('OUTF','/tmp/g9.jpg'),quality=92)
asyncio.run(main())
