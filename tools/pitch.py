import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
ids=sys.argv[2].split(','); pitches=[0.02,0.78]; yaws=[-0.5,1.07]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>__cg.bxAll(99)"); await pg.click('#bxTab'); await pg.wait_for_timeout(400)
    ims=[]
    for id in ids:
      for pt in pitches:
        for y in yaws:
          await pg.evaluate('([id,y,p])=>__cg.bxOpen(id,y,p)',[id,y,pt]); await pg.wait_for_timeout(450)
          f=f'/tmp/p_{id}_{pt}_{y}.png'; await pg.locator('#bxC').screenshot(path=f); ims.append(f)
    await b.close()
  W,H=Image.open(ims[0]).size; cols=8; rows=(len(ims)+cols-1)//cols
  S=Image.new('RGB',(W*cols,H*rows))
  for i,f in enumerate(ims): S.paste(Image.open(f),((i%cols)*W,(i//cols)*H))
  S.save(sys.argv[1])
asyncio.run(main())
