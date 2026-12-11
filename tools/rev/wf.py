import asyncio,sys,os,time,json
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
# uso: wf.py out.png tempi (orologio della cinematica fissato con __wfT, a passi di 1/30 s per far partire gli eventi)
async def main():
  out=sys.argv[1];offs=[float(x) for x in sys.argv[2].split(',')]
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('it');__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1200)
    if os.environ.get('CYC'): await ev(f"()=>__cg.setCyc({os.environ['CYC']})")
    if os.environ.get('SHORT'): await ev('()=>__cg.wfN(3)')
    await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      r=await ev("()=>__cg.bossNow()")
      if r: break
    await pg.mouse.up()
    pass
    for i in range(200):
      w=await ev("()=>__cg.wf")
      if w: break
      await pg.wait_for_timeout(50)
    print('start',w)
    if os.environ.get('REAL'):
      t0=time.time()
      for i in range(int(float(os.environ['REAL'])*4)):
        await pg.wait_for_timeout(250);print(round(time.time()-t0,2),json.dumps(await ev("()=>__cg.wf")))
    else:
      shots=[];cur=0.0
      for k,o in enumerate(offs):
        while cur<o:
          cur=min(o,cur+1/30);await ev(f"()=>window.__wfT={cur}");await pg.wait_for_timeout(35)
        await pg.wait_for_timeout(250)
        f=f'/tmp/wf_{k}.png';await pg.screenshot(path=f);shots.append(f)
      await ev("()=>window.__wfT=null")
      await pg.wait_for_timeout(2500);print('end',await ev("()=>__cg.wf"))
      n=len(shots);c=min(n,5);r=(n+c-1)//c;S=Image.new('RGB',(390*c,693*r))
      for i,f in enumerate(shots):S.paste(Image.open(f),((i%c)*390,(i//c)*693))
      S.resize((S.width*2//3,S.height*2//3)).save(out)
    print('errs',errs[:3])
    await b.close()
asyncio.run(main())
