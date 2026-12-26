import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);S=[]
    await ev("()=>{const ASC=%s;for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;let s=77;Math.random=()=>(s=s*16807%%2147483647)/2147483647;__cg.lang('it');window.__noev=1;window.__god=1;__cg.setPl(4);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'boss',z:3,n:4},{k:'strada',z:3,n:6},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl('blaster',1);if(ASC)__cg.setAsc(1);window.__hold=1;for(let i=0;i<900;i++){if(i>60)__cg.vsSkip();__cg.sim(1/60)}}"%(g('ASC') or '0'))
    if g('CAM'):await ev("c=>{window.__cam=c;document.body.insertAdjacentHTML('beforeend','<style>#toasts,#banner,#hud,#armTab,#sub,#bst,#sts,.dn,#tutH,#bossH{visibility:hidden!important}</style>')}",[float(x) for x in g('CAM').split(',')])
    if g('HP'):await ev("f=>{__cg.bossHp(f)}",float(g('HP')))
    if g('HP'):await ev("()=>{for(let i=0;i<150;i++)__cg.sim(1/60)}")
    for a in g('A').split(','):
      n,t=a.split(':')
      if n!='-':await ev("a=>__cg.bossAtk(a)",n)
      await ev("k=>__cg.passo(k)",int(t));await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    print(er[:3],await ev("()=>[__cg.phase,JSON.stringify(__cg.perf()).slice(0,260)]"));await b.close()
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)]
    if len(S)>4:o=o.resize((o.width*2//3,o.height*2//3))
    o.save(sys.argv[1],quality=90)
asyncio.run(main())
