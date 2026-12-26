# decollo dalla strada dopo il boss: python3 decollo.py out.jpg [pianeta] ; SH = tempi, BOSS=1 battendo davvero il boss, WS = tempi del volo dopo il passaggio
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
O=sys.argv[1];PL=int(sys.argv[2]) if len(sys.argv)>2 else 0
SH=[float(x) for x in os.environ.get('SH','.1,.7,1.3,1.8,2.2,2.6,2.85,3.2,3.6,4,4.4,4.8,5.2').split(',')];WS=[float(x) for x in os.environ.get('WS','.78,1,1.3').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:400]));await pg.wait_for_timeout(500)
    await ev("([pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl('fulmine',7);for(let i=0;i<200;i++)__cg.sim(1/60)}",[PL])
    if os.environ.get('BOSS'):
      await ev("()=>{__cg.bossNow();let n=0;while(n++<9000&&__cg.s!=='over'){__cg.vsSkip();if(n>900&&n%60===0)__cg.bossHp(.0001);if(__cg.s==='pick')__cg.rgAuto(0);else if(__cg.s==='evo')__cg.rgEvo();else if(__cg.s==='wait'||__cg.s==='count')__cg.rgPlayNow();else{__cg.rgStep&&__cg.rgStep(1/60,1)}}}")
    else: await ev("()=>__cg.win()")
    print('dopo',await ev("()=>[__cg.s,document.getElementById('revB').hidden,document.getElementById('revB').textContent]"));await pg.wait_for_timeout(2500);S=[]
    async def shot():
      await pg.screenshot(path='/tmp/q.png');import shutil;shutil.copy('/tmp/q.png',f'/tmp/qd{len(S)}.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((300,533),Image.LANCZOS))
    await shot();await ev("()=>{const q=window.requestAnimationFrame.bind(window);window.__st=[];document.getElementById('revB').click()}")
    for t in SH:
      for _ in range(400):
        d=await ev("()=>__cg.dp")
        if d['s']!='dep' or d['t']>=t:break
        await pg.wait_for_timeout(15)
      print(d,end=' ');await shot()
    for t in WS:
      for _ in range(400):
        d=await ev("()=>__cg.dp")
        if d['w'] is not None and d['w']>=t:break
        await pg.wait_for_timeout(15)
      print(d,end=' ');await shot()
    print('\nerr',er[:4]);await b.close()
  C=6;o=Image.new('RGB',(300*C,533*((len(S)+C-1)//C)))
  for i,f in enumerate(S):o.paste(f,(i%C*300,i//C*533))
  o.save(O,quality=88)
asyncio.run(main())
