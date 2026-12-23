import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]) if len(sys.argv)>2 else 0
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{window.__nolift=1;window.__bmods=['blindato'];document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}"); await pg.wait_for_timeout(600)
    await ev("(i)=>{__cg.setPl(i);document.querySelector('[data-go=pl]').click()}",PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,600); await pg.mouse.down()
    for k in range(6):
      if await ev("()=>__cg.s")=='play': break
      await pg.mouse.up(); await pg.wait_for_timeout(500); await pg.mouse.down(); await pg.wait_for_timeout(700)
    await ev("()=>__cg.setCyc(1)")
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(2500)
    await pg.mouse.up()
    await ev("()=>{__cg.bossNow()}")
    for i in range(80):
      await pg.wait_for_timeout(250)
      if await ev("()=>__cg.bossInfo()")!='none': break
      if i%8==7: await ev("()=>__cg.bossNow()")
    for i in range(80):
      await pg.wait_for_timeout(250)
      if 'enter' not in await ev("()=>__cg.bossInfo()"): break
    await pg.wait_for_timeout(2200)
    print('boss',await ev("()=>__cg.bossInfo()"))
    await ev("()=>__cg.bossHp(.6)")
    shots=[];T=[.15,.35,.7,1.6]
    t0=0
    for t in T:
      await pg.wait_for_timeout(int((t-t0)*1000));t0=t
      f=f'/tmp/eg{len(shots)}.png';await pg.screenshot(path=f);shots.append(f)
      print(t,json.dumps(await ev("()=>__cg.eg")))
    # fire at shield
    await pg.mouse.move(195,600); await pg.mouse.down(); await pg.wait_for_timeout(900)
    f=f'/tmp/eg{len(shots)}.png';await pg.screenshot(path=f);shots.append(f); await pg.mouse.up()
    print('fire',json.dumps(await ev("()=>__cg.eg")))
    await ev("()=>__cg.egKill(0)"); await pg.wait_for_timeout(250)
    f=f'/tmp/eg{len(shots)}.png';await pg.screenshot(path=f);shots.append(f)
    print('k1',json.dumps(await ev("()=>__cg.eg")))
    await pg.wait_for_timeout(800)
    await ev("()=>__cg.egKill(0)"); await pg.wait_for_timeout(500)
    await ev("()=>__cg.egKill(0)"); await pg.wait_for_timeout(200)
    f=f'/tmp/eg{len(shots)}.png';await pg.screenshot(path=f);shots.append(f)
    print('k3',json.dumps(await ev("()=>__cg.eg")))
    await pg.wait_for_timeout(1200)
    f=f'/tmp/eg{len(shots)}.png';await pg.screenshot(path=f);shots.append(f)
    print('after',json.dumps(await ev("()=>__cg.eg")))
    await pg.wait_for_timeout(4000)
    print('later',json.dumps(await ev("()=>__cg.eg")))
    await ev("()=>__cg.bossHp(.3)"); await pg.wait_for_timeout(1500)
    print('2nd',json.dumps(await ev("()=>__cg.eg")))
    await ev("()=>__cg.bossKill()"); await pg.wait_for_timeout(2500)
    print('dead',await ev("()=>__cg.bossInfo()"), await ev("()=>document.getElementById('bossH').className+'|'+document.getElementById('bossSh').hidden"))
    print('errs',errs[:3])
    await b.close()
  S=Image.new('RGB',(390*4,693*((len(shots)+3)//4)))
  for i,f in enumerate(shots):S.paste(Image.open(f),((i%4)*390,(i//4)*693))
  S.save(sys.argv[1])
asyncio.run(main())
