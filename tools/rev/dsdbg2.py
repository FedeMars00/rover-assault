import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];T=[float(x) for x in sys.argv[2].split(',')];cam=sys.argv[3]
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('it');__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1200)
    await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.mouse.up()
    for i in range(200):
      if await ev("()=>__cg.wf"): break
      await pg.wait_for_timeout(50)
    shots=[];cur=0
    for k,o in enumerate(T):
      while cur<o:
        cur=min(o,cur+1/30);await ev(f"()=>window.__dsT={cur}");await pg.wait_for_timeout(30)
      await ev(f"()=>window.__cam={cam}");await pg.wait_for_timeout(300);print(o,await ev("()=>{const r=__cg.br,v=new THREE.Vector3();const h=r.arms[0].userData.h.getWorldPosition(v).toArray().map(x=>+x.toFixed(2));const t=r.tor.getWorldPosition(new THREE.Vector3()).toArray().map(x=>+x.toFixed(2));return JSON.stringify({h,t,rx:r.arms[0].rotation.x,ty:r.tor.position.y,vis:r.arms[0].visible})}"))
      f=f'/tmp/dd_{k}.png';await pg.screenshot(path=f);shots.append(f);await ev("()=>window.__cam=null")
    n=len(shots);S=Image.new('RGB',(390*n,693))
    for i,f in enumerate(shots):S.paste(Image.open(f),(i*390,0))
    S.resize((S.width*2//3,S.height*2//3)).save(out)
    await b.close()
asyncio.run(main())
