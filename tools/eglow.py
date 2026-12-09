import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];pls=[int(a) for a in sys.argv[2:]];ims=[]
  async with async_playwright() as p:
    for pl in pls:
      b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.wait_for_timeout(1200);await ev("(i)=>{__cg.lang('it');__cg.unlock(5);__cg.setPl(i);__cg.god=true}",pl)
      await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
      await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(2600);await pg.mouse.up()
      await ev("()=>{for(const[k,x,z] of [['eb',-2.4,-9],['eb',0,-12],['ei',2.4,-8],['ea',-1.2,-15],['el',1.2,-6],['ev',0,-5],['es',-2.4,-13]])__cg.eshot(k,x,z)}")
      await pg.wait_for_timeout(120)
      await ev("()=>__cg.freeze&&__cg.freeze(0)")
      f='/tmp/eg_%d.png'%pl;await pg.screenshot(path=f);ims.append(f)
      await b.close()
  S=Image.new('RGB',(415*len(ims),720))
  for i,f in enumerate(ims):S.paste(Image.open(f),(i*415,0))
  S.save(out)
asyncio.run(main())
