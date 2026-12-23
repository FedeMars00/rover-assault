import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200); await pg.mouse.click(200,400); await pg.wait_for_timeout(1500)
    print(await ev("()=>SND.ready"))
    await ev("()=>{SND.music('none');SND.dread(1)}"); await pg.wait_for_timeout(5000)
    m=[]
    for i in range(6):
      m.append(await ev("()=>SND._lab().meter()")); await pg.wait_for_timeout(700)
    print('dread',m)
    await ev("()=>{SND.dread(0)}"); await pg.wait_for_timeout(300)
    for n,a in [('vsHushIn',None),('vsCall',3.5),('vsBeat',1),('vsSnap',None),('vsType',{'d':[.1,.2,.3,.45],'j':[0,1,0,0]}),('vsPlunge',2),('vsImpact',None),('vsRing',None),('vsEye',3),('vsOpen',None),('vsGaze',None),('vsName',None)]:
      await ev("([n,a])=>SND.ar(n,0,a)",[n,a]); await pg.wait_for_timeout(400)
      print(n, await ev("()=>SND._lab().meter()"))
    await pg.wait_for_timeout(5000); print('ctx',await ev("()=>JSON.stringify(SND._g())"))
    print('errs',errs[:3]);await b.close()
asyncio.run(main())
