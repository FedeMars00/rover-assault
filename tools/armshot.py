import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  out,aid=sys.argv[1],sys.argv[2];lv=int(sys.argv[3]) if len(sys.argv)>3 else 3
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);pg.on("pageerror",lambda x:print("ERR",x))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await ev('(p)=>{window.__PL=p}',int(sys.argv[4]) if len(sys.argv)>4 else 0)
    await ev("()=>{__cg.lang('it');__cg.setPl(+(window.__PL||0));__cg.menu()}"); await pg.wait_for_timeout(300)
    await ev("(a)=>{__cg.armLv(a[0],a[1])}",[aid,lv])
    await ev("()=>document.querySelector('[data-go=ha]').click()"); await pg.wait_for_timeout(900)
    await ev("(a)=>document.querySelector(`#mArm .ar[data-a=${a}]`).click()",aid); await pg.wait_for_timeout(1200)
    shots=[]
    for k,y in enumerate([2.4,1.57,0.6,3.6]):
      await ev("(y)=>{window.__yaw=y}",y);await pg.wait_for_timeout(700)
      f='/tmp/as%d.png'%k;await pg.screenshot(path=f);shots.append(f)
    await b.close()
  from PIL import Image
  S=Image.new('RGB',(4*250,300))
  for i,f in enumerate(shots):
    im=Image.open(f);w,h=im.size;S.paste(im.crop((w//2-125,int(h*.0),w//2+125,300)),(i*250,0))
  S.save(out)
asyncio.run(main())
