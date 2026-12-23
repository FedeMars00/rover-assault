import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]);IMP=os.environ.get('IMP')=='1'
TS=[float(x) for x in os.environ.get('TS','0,.08,.15,.24,.35,.5,.66,.9,1.2,1.5,1.82,1.9,2.0,2.2,2.6').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{window.__nolift=1;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}"); await pg.wait_for_timeout(600)
    await ev("(i)=>{__cg.setPl(i);document.querySelector('[data-go=pl]').click()}",PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,600); await pg.mouse.down()
    for k in range(6):
      if await ev("()=>__cg.s")=='play': break
      await pg.mouse.up(); await pg.wait_for_timeout(500); await pg.mouse.down(); await pg.wait_for_timeout(700)
    if IMP: await ev("()=>{__cg.setCyc(4);window.__impS=1.3}")
    for k in range(5):
      await pg.wait_for_timeout(900); await pg.mouse.move(120 if k%2 else 280,600,steps=4)
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(2500)
    print('ph',await ev("()=>__cg.ph+' '+__cg.s"))
    await pg.mouse.up()
    await ev("()=>{window.__bhT=-1;__cg.bossNow()}")
    for i in range(80):
      await pg.wait_for_timeout(250)
      if await ev("()=>__cg.bossInfo()")!='none': break
      if i%8==7: await ev("()=>__cg.bossNow()")
    print('boss',await ev("()=>__cg.bossInfo()+' '+__cg.ph"))
    for i in range(120):
      await pg.wait_for_timeout(250)
      if 'enter' not in await ev("()=>__cg.bossInfo()"): break
    print('boss2',await ev("()=>__cg.bossInfo()"))
    shots=[]
    for i,t in enumerate(TS):
      await ev("(x)=>{window.__bhT=x}",t); await pg.wait_for_timeout(200)
      await ev("(x)=>{const t2=1.89*(window.__impS||1);for(const a of document.getElementById('bossH').getAnimations({subtree:true})){const n=a.animationName||'';a.pause();a.currentTime=/bhSh|bhLk|bhNm/.test(n)?Math.max(0,(x-t2)*1000):/bhQ/.test(n)?120:x*1000}}",t); await pg.wait_for_timeout(60)
      f=f'/tmp/bh{i}.png'; await pg.screenshot(path=f,clip={'x':0,'y':60,'width':390,'height':150}); shots.append(f)
    await ev("()=>{window.__bhT=null}")
    print('errs',errs[:3])
    await b.close()
  S=Image.new('RGB',(390*3,150*((len(shots)+2)//3)))
  for i,f in enumerate(shots):S.paste(Image.open(f),((i%3)*390,(i//3)*150))
  S.save(sys.argv[1])
asyncio.run(main())
