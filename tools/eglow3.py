import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
R1=['bullone','tracciante','colata','zanna','fiocco','seme','aculeo']
R2=['bolla','linfa','masso','lapillo','cenere','gravita','rifrazione']
R3=['ombra','lamento','pungiglione','grandine','sporamadre','fuocodrago','frammento']
async def main():
  out=sys.argv[1];pls=[int(a) for a in sys.argv[2:]];ims=[]
  async with async_playwright() as p:
    for pl in pls:
      b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.wait_for_timeout(1200);await ev("(i)=>{__cg.lang('it');__cg.unlock(5);__cg.setPl(i);__cg.god=true}",pl)
      await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
      await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(2600);await pg.mouse.up();await pg.wait_for_timeout(1500)
      await ev("()=>__cg.freeze(0)")
      await ev("(a)=>{const all=[];for(const [row,z] of a){const g=__cg.esGal(row,z,.8);all.push(...window.__gal)}window.__gal=all}",[[R1,-7],[R2,-10.5],[R3,-14]])
      await pg.wait_for_timeout(400)
      f='/tmp/ei_%d.png'%pl;await pg.screenshot(path=f);ims.append(f)
      await b.close()
  S=Image.new('RGB',(415*len(ims),720))
  for i,f in enumerate(ims):S.paste(Image.open(f),(i*415,0))
  S.save(out)
asyncio.run(main())
