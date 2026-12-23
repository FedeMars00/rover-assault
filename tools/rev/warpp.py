import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
TO=int(sys.argv[2]) if len(sys.argv)>2 else 2
SH=[float(x) for x in os.environ.get('SH','.3,.9,1.6,2.4,3.1,3.6,4.1,4.45').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(500)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(2500)
    for _ in range(TO): await ev("()=>document.getElementById('gxX').click()"); await pg.wait_for_timeout(900)
    await pg.wait_for_timeout(1200)
    await ev("()=>{window.__gxT=0;window.__nopl=%s;"%os.environ.get('NOPL','0')+"document.getElementById('goB').click()}")
    shots=[];t=0.0;si=0
    while si<len(SH):
      t=round(t+0.04,3); await ev("(x)=>{window.__gxT=x}",t); await pg.wait_for_timeout(45)
      if t>=SH[si]:
        await pg.wait_for_timeout(150); print(t, await ev('()=>{const p=__cg.perf();return JSON.stringify(p).slice(0,160)}')); f=f'/tmp/w{si}.png'; await pg.screenshot(path=f); shots.append(f); si+=1
    print('errs',errs[:3])
    await b.close()
  n=len(shots);S=Image.new('RGB',(390*4,693*((n+3)//4)))
  for i,f in enumerate(shots):S.paste(Image.open(f),((i%4)*390,(i//4)*693))
  S.resize((S.width*2//3,S.height*2//3)).save(sys.argv[1])
asyncio.run(main())
