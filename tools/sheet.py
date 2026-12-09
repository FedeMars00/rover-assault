import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out=sys.argv[1]; yaw=float(sys.argv[2]) if len(sys.argv)>2 else None
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    ids=await pg.evaluate("()=>{__cg.bxAll(99);const o=[];for(let p=0;p<5;p++)o.push(...__cg.bxIds(p));return o}")
    await pg.click('#bxTab'); await pg.wait_for_timeout(400)
    ims=[]
    for id in ids:
      await pg.evaluate('(id)=>__cg.bxOpen(id,-0.5)',id)
      await pg.wait_for_timeout(350)
      f='/tmp/bx_'+id+'.png'
      await pg.locator('#bxC').screenshot(path=f); ims.append((id,f))
    await b.close()
  W,H=Image.open(ims[0][1]).size; cols=8; rows=(len(ims)+cols-1)//cols
  S=Image.new('RGB',(W*cols,H*rows))
  for i,(id,f) in enumerate(ims): S.paste(Image.open(f),((i%cols)*W,(i//cols)*H))
  S.save(out); print(len(ims),W,H)
asyncio.run(main())
