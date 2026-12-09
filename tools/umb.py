import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1] if len(sys.argv)>1 else None
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.setPl(4);__cg.god=true}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(400);await pg.mouse.up();await ev("()=>__cg.fire(false)")
    shots=[]
    for k in range(4):
      await pg.wait_for_timeout(1800)
      z=await ev("()=>__cg.dbg");pf=await ev("()=>{const r=__cg.perf();return r.calls+' tri '+r.tri+' ent '+r.ent+' bt '+r.btMs}")
      print(k,pf)
      if out:
        await ev("()=>__cg.killAll()");await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub{visibility:hidden!important}')
        await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(200);f='/tmp/j%d.png'%k;await pg.screenshot(path=f);shots.append(f);await ev("()=>__cg.freeze(1)")
      await ev("()=>__cg.nextCyc()")
    await b.close()
  if out:
    S=Image.new('RGB',(4*250,400))
    for i,f in enumerate(shots):S.paste(Image.open(f).crop((0,60,405,700)).resize((250,395)),(i*250,0))
    S.save(out)
asyncio.run(main())
