import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  ims=[]
  async with async_playwright() as p:
    for lang,W,H in [('it',415,720),('en',415,720),('it',360,640)]:
      b,pg=await page_ctx(p,W,H);ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.wait_for_timeout(1200);await ev("(l)=>{__cg.lang(l)}",lang)
      await pg.mouse.click(W//2,H//2);await pg.wait_for_timeout(1500)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2900)
      for k in range(3):
        f='/tmp/w_%s_%d_%d.png'%(lang,W,k);await pg.screenshot(path=f);ims.append(f);await pg.wait_for_timeout(330)
      await b.close()
  S=Image.new('RGB',(415*3,720))
  for i,f in enumerate([ims[0],ims[3],ims[6]]):S.paste(Image.open(f),(i*415,0))
  S.save(sys.argv[1])
  # dettaglio ingrandito della riga comandi (3 fotogrammi, it)
  D=Image.new('RGB',(330*3,170))
  for i in range(3):
    im=Image.open(ims[i]).crop((40,240,375,325));D.paste(im.resize((330,85),Image.NEAREST).resize((330,170)) if False else im.resize((330,170),Image.NEAREST),(i*330,0))
  D.save(sys.argv[2])
asyncio.run(main())
