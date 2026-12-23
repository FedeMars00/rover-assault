import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W,H=[int(x) for x in os.environ.get('WH','390,693').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(500)
    if os.environ.get('LOCK'): await ev("()=>__cg.unlock(2)")
    await ev("()=>{__cg.setPl(1);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(4000)
    sh=[]
    await pg.screenshot(path='/tmp/o0.png');sh.append('/tmp/o0.png')
    await ev("()=>document.getElementById('gxOv').click()"); await pg.wait_for_timeout(700)
    await pg.screenshot(path='/tmp/o1.png');sh.append('/tmp/o1.png')
    await pg.wait_for_timeout(3500)
    await pg.screenshot(path='/tmp/o2.png');sh.append('/tmp/o2.png')
    await ev("()=>document.getElementById('gxX').click()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/tmp/o3.png');sh.append('/tmp/o3.png')
    xy=await ev("()=>{const e=[...document.querySelectorAll('#gxL .gxt')][0];const m=/translate\\(([\\d.]+)px, ?([\\d.]+)px/.exec(e.style.transform);const r=document.getElementById('app').getBoundingClientRect();return [r.left+ +m[1]*r.width/APPW(), r.top+ +m[2]*r.width/APPW()]}".replace('APPW()','390'))
    await pg.mouse.click(xy[0],xy[1]+16); await pg.wait_for_timeout(2500)
    await pg.screenshot(path='/tmp/o4.png');sh.append('/tmp/o4.png')
    print(await ev("()=>{const r=[...document.querySelectorAll('#gxL .gxt')].map(e=>e.style.visibility+':'+e.textContent);return r.join(' | ')}"))
    print('errs',errs[:3])
    await b.close()
  S=Image.new('RGB',(W*len(sh),H))
  for i,f in enumerate(sh):S.paste(Image.open(f),(i*W,0))
  S.resize((S.width*2//3,S.height*2//3)).save(sys.argv[1])
asyncio.run(main())
