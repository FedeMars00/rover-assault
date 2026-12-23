import asyncio,sys,os,time
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];offs=[float(x) for x in sys.argv[2].split(',')]
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    if os.environ.get('INIT'): await ev("(n)=>{const s=JSON.parse(localStorage.getItem('cingolo_save_v1')||'{}');s.vsN=+n;localStorage.setItem('cingolo_save_v1',JSON.stringify(s))}",os.environ['INIT'])
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('it');__cg.unlock&&__cg.unlock(5);__cg.setPl(4);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;window.__nolift=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    print('s',await ev("()=>__cg.s"))
    await ev("()=>__cg.jump('arena')")
    for i in range(40):
      await pg.wait_for_timeout(500)
      r=await ev("()=>__cg.bossNow()")
      if r: break
    print('bossNow',r,i)
    for i in range(300):
      if await ev("()=>!document.getElementById('cin').hidden"):break
      if i%40==0: print(await ev("()=>JSON.stringify(__cg.vs)"))
      await pg.wait_for_timeout(50)
    t0=time.time();shots=[];info=[]
    for k,o in enumerate(offs):
      w=o-(time.time()-t0)
      if w>0:await pg.wait_for_timeout(int(w*1000))
      f=f'/tmp/vsi_{k}.png';await pg.screenshot(path=f);shots.append(f)
      if os.environ.get('TAP') and str(k) in os.environ['TAP'].split(','):
        await pg.mouse.up();await pg.mouse.down();print('tap',k)
    if os.environ.get('MET'):
      await ev("()=>SND.setPrefs(1,0)");await pg.wait_for_timeout(800);ms=[]
      for i in range(10):
        ms.append(await ev("()=>SND._lab().meter()[0].toFixed(4)"));await pg.wait_for_timeout(600)
      print('meter',ms, await ev("()=>JSON.stringify(SND._g())"))
    print('errs',errs[:3])
    await b.close()
  n=len(shots);c=min(n,6);r=(n+c-1)//c;S=Image.new('RGB',(390*c,693*r))
  for i,f in enumerate(shots):S.paste(Image.open(f),((i%c)*390,(i//c)*693))
  S.resize((S.width//2,S.height//2)).save(out)
asyncio.run(main())
