# Augura: mare in ogni zona, tsunami in tre momenti, passaggio, bivio, Numen. python3 oceano.py uscita.jpg
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  R=[]
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'net::' not in m.text else 0);ev=pg.evaluate;await pg.wait_for_timeout(500)
    async def shot():
      await ev("()=>{window.__hold=0}");await pg.wait_for_timeout(1300);await pg.screenshot(path='/tmp/ql.png');await ev("()=>{window.__hold=1}");R.append(Image.open('/tmp/ql.png').convert('RGB').resize((390,693)))
    base="for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.lang('it');__cg.menu();__cg.cpSet({rs:null});__cg.setPl(4);__cg.rgStart();__cg.rgPlayNow();"
    await ev("()=>{"+base+"__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__hold=1}")
    for z,t in((0,2.5),(1,6),(2,11),(4,15)):
      await ev("([z,t])=>{__cg.zoneSet(z);for(let i=0;i<240;i++)__cg.sim(1/60);__cg.killAll();__cg.tsuNow(t);__cg.passo(6);for(const q of['hud','banner'])document.getElementById(q).style.opacity=0}",[z,t]);await shot()
    await ev("()=>{window.__hold=0;"+base+"__cg.ptSet([{k:'strada',z:0,n:1},{k:'passo',u:'canyon',z:1,n:3},{k:'boss',z:3,n:8}],1);__cg.rgPlayNow();window.__hold=1;for(let i=0;i<540;i++)__cg.sim(1/60);__cg.passo(6)}");await shot()
    await ev("()=>{window.__hold=0;"+base+"__cg.ptSet(['strada','boss'],1);__cg.bossNow();window.__hold=1;for(let i=0;i<1500;i++){__cg.vsSkip();__cg.sim(1/60)};__cg.passo(6)}");await shot()
    print(er[:4],await ev("()=>[__cg.s,__cg.perf().calls]"));await b.close()
  o=Image.new('RGB',(390*len(R),693));[o.paste(f,(i*390,0)) for i,f in enumerate(R)];o.save(sys.argv[1],quality=90)
asyncio.run(main())
