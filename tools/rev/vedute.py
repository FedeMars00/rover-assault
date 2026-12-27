# una veduta intera per zona, come si gioca. PLS=0,1 ZS=0,..5 python3 vedute.py cartella_o_prefisso
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get;ZZ=[int(z) for z in g('ZS','0,1,2,3,4,5').split(',')]
async def main():
  async with async_playwright() as p:
    for PL in [int(x) for x in g('PLS','0,1,2,3,4').split(',')]:
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);R=[]
      await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.lang('it');__cg.menu();__cg.cpSet({rs:null});__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__hold=1}",[PL])
      for z in ZZ:
        await ev("z=>{__cg.zoneSet(z);__cg.killAll();for(let i=0;i<150;i++)__cg.sim(1/60);__cg.killAll();__cg.passo(28)}",z);await pg.screenshot(path='/tmp/ql.png');R.append(Image.open('/tmp/ql.png').convert('RGB').resize((390,693)).crop((0,60,390,560)))
      print(PL,er[:2],await ev("()=>__cg.perf().calls"));await b.close();o=Image.new('RGB',(390*len(R),500));[o.paste(f,(i*390,0)) for i,f in enumerate(R)];o.save(f'{sys.argv[1]}{PL}.jpg',quality=88)
asyncio.run(main())
