import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on("pageerror",lambda x:errs.append(str(x)))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{const L=SND._lab();window.__ms=[];setInterval(()=>{const m=L.meter();if(m)__ms.push(m)},50)}")
    for pl,sec,cy,*sk in json.loads(sys.argv[1]):
      await ev("(a)=>{SND.music('none');SND.music(a[1],{planet:a[0],cycle:a[2]});if(a[3]!=null)setTimeout(()=>{SND._lab().seek(a[3]);__ms.length=0},300);__ms.length=0}",[pl,sec,cy,sk[0] if sk else None]);await pg.wait_for_timeout(int(sys.argv[2]) if len(sys.argv)>2 else 6000)
      r=await ev("()=>{const a=__ms.map(x=>x[0]);a.sort((x,y)=>x-y);return [a.reduce((s,x)=>s+x,0)/a.length,a[Math.floor(a.length*.95)],Math.max(...__ms.map(x=>x[1]))].map(v=>+v.toFixed(3))}")
      print(pl,sec,cy,r)
    print(errs[:3]);await b.close()
asyncio.run(main())
