import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
G={0:['bullone','tracciante','colata','pungiglione'],1:['zanna','fiocco','scheggia','aurora','grandine'],2:['seme','aculeo','bolla','linfa','sporamadre'],3:['masso','lapillo','cenere','meteora','fuocodrago'],4:['gravita','rifrazione','ombra','lamento','frammento']}
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    ims=[]
    for pl in range(5):
      await ev("(i)=>{__cg.setPl(i);__cg.god=1}",pl)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
      for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
      await pg.wait_for_timeout(1500); await ev("()=>{__cg.killAll()}");await pg.wait_for_timeout(400)
      await ev("()=>__cg.freeze(0)")
      await ev("(k)=>{window.__cam=[0,3.2,1.6,0,1.0,-4,58];return __cg.esGal(k,-4,1.0)}",G[pl]); await pg.wait_for_timeout(400)
      await pg.screenshot(path=f'/tmp/gal{pl}.png'); ims.append(f'/tmp/gal{pl}.png')
      await ev("()=>{__cg.esGalClear();window.__cam=null;__cg.freeze(1);__cg.menu()}"); await pg.wait_for_timeout(800)
    await b.close()
  S=Image.new('RGB',(405*5,270))
  for i,f in enumerate(ims): S.paste(Image.open(f).crop((0,230,405,500)),(i*405,0))
  S=S.resize((405*5,270));S.save('/tmp/gal.png')
asyncio.run(main())
