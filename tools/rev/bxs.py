import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    await ev("()=>document.querySelector('[data-go=bx]').click()");await pg.wait_for_timeout(1200)
    fs=[]
    await pg.screenshot(path='/tmp/b0.png');fs.append('/tmp/b0.png')
    await ev("()=>document.querySelector('#bxV .tp, #bxV').parentElement.scrollTop=400");await pg.wait_for_timeout(300)
    await ev("()=>{const t=document.querySelector('[data-v=bx] .tp');t.scrollTop=9999}");await pg.wait_for_timeout(400)
    await pg.screenshot(path='/tmp/b1.png');fs.append('/tmp/b1.png')
    for i,id in enumerate((os.environ.get('IDS') or 'boss2').split(',')):
      await ev("(i)=>__cg.bxOpen(i)",id);await pg.wait_for_timeout(1200)
      await pg.screenshot(path=f'/tmp/b{2+i}.png');fs.append(f'/tmp/b{2+i}.png')
      await ev("()=>{const p=document.querySelector('#bxD .pn');p.scrollTop=9999}");await pg.wait_for_timeout(400)
      await pg.screenshot(path=f'/tmp/c{2+i}.png');fs.append(f'/tmp/c{2+i}.png')
    print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*len(fs),693))
  for i,f in enumerate(fs):S.paste(Image.open(f),(i*390,0))
  S.resize((S.width*2//3,S.height*2//3)).save(sys.argv[1])
asyncio.run(main())
