import asyncio,sys,os,base64,json
sys.path.insert(0,'/home/claude/tools')
from h import *
IDS=os.environ.get('IDS','blaster,ventaglio,mortaio,ricerca,criogeno,acido,boomerang').split(',')
LV=[int(x) for x in os.environ.get('LV','1,5,9,10').split(',')]
YAW=float(os.environ.get('YAW','2.5'));PIT=float(os.environ.get('PIT','.3'))
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    u=await ev("(a)=>__cg.wpv(a[0],a[1],a[2],a[3],a[4])",[IDS,LV,YAW,PIT,int(os.environ.get('PX','200'))])
    open(sys.argv[1],'wb').write(base64.b64decode(u.split(',')[1]))
    print('errs',errs[:3]);await b.close()
asyncio.run(main())
