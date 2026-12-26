# stati sul rover e coda dei messaggi: un riquadro per stato. PL, OUTF
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(os.environ.get('PL','0'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500);S=[]
    await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1;__cg.killAll();window.__hold=1}",[PL])
    for k in os.environ.get('ST','fuoco,veleno,gelo,torpore,visco,gelarma,emp,buio').split(','):
      await ev("k=>{window.__god=0;__cg.rgSet({hp:100});__cg.stato(k,4);__cg.killAll();__cg.passo(50)}",k);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((390,693),Image.LANCZOS).crop((0,60,390,560)));await ev("()=>{__cg.killAll();for(let i=0;i<290;i++)__cg.sim(1/60)}")
    print(await ev("""()=>{__cg.msg('uno');__cg.msg('due','good');__cg.msg('pericolo','bad');__cg.msg('due','good');const o=[];for(let i=0;i<14;i++){for(let k=0;k<30;k++)__cg.sim(1/60);o.push(__cg.coda()[1]+'|'+__cg.coda()[0].length)}return o}"""),er)
    o=Image.new('RGB',(390*4,1000));[o.paste(f,(i%4*390,i//4*500)) for i,f in enumerate(S)];o.save(os.environ.get('OUTF','/tmp/stati.jpg'),quality=88);await b.close()
asyncio.run(main())
