import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=bx]').click()}");await pg.wait_for_timeout(1200)
    fs=[];R=[]
    async def shot(n):
      f=f'/tmp/n{n}.png';await pg.screenshot(path=f);fs.append(f)
    await shot(0)
    act=lambda: ev("()=>document.querySelector('.bxc.on').textContent")
    # swipe left on list
    await pg.mouse.move(300,450);await pg.mouse.down();await pg.mouse.move(120,460,steps=6);await pg.mouse.up();await pg.wait_for_timeout(700)
    R.append('swipe sx -> '+await act());await shot(1)
    await pg.mouse.move(100,450);await pg.mouse.down();await pg.mouse.move(300,455,steps=6);await pg.mouse.up();await pg.wait_for_timeout(500)
    R.append('swipe dx -> '+await act())
    await pg.mouse.move(100,450);await pg.mouse.down();await pg.mouse.move(300,455,steps=6);await pg.mouse.up();await pg.wait_for_timeout(500)
    R.append('swipe dx al bordo -> '+await act())
    await ev("()=>document.querySelector('.bc[data-id]').click()");await pg.wait_for_timeout(900)
    tag=lambda: ev("()=>document.querySelector('#bxT .bxTag').textContent+' | '+document.querySelector('#bxT h3').textContent")
    R.append('apre: '+await tag())
    await ev("()=>document.getElementById('bxNext').click()");await pg.wait_for_timeout(700);R.append('freccia >: '+await tag());await shot(2)
    r=await ev("()=>{const r=document.getElementById('bxT').getBoundingClientRect();return [r.top,r.bottom]}")
    y=r[0]+60
    await pg.mouse.move(320,y);await pg.mouse.down();await pg.mouse.move(80,y+5,steps=6);await pg.mouse.up();await pg.wait_for_timeout(700)
    R.append('swipe testo: '+await tag())
    await pg.keyboard.press('ArrowLeft');await pg.wait_for_timeout(600);R.append('tasto <-: '+await tag())
    await ev("()=>__cg.bxOpen('boss0')");await pg.wait_for_timeout(1000)
    await ev("()=>{const p=document.querySelector('#bxD .pn');const v=document.querySelector('.bxVar');p.scrollTop=v.offsetTop-200}");await pg.wait_for_timeout(400);await shot(3)
    for k in ['blindato','imp']:
      await ev("(k)=>document.querySelector('.bxVb[data-var='+k+']').click()",k);await pg.wait_for_timeout(1200)
      await ev("()=>document.querySelector('#bxD .pn').scrollTop=0");await pg.wait_for_timeout(700);await shot(4 if k=='blindato' else 5)
    R.append('etichetta variante: '+await ev("()=>document.getElementById('bxVt').textContent"))
    print('\n'.join(R));print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*len(fs),693))
  for i,f in enumerate(fs):S.paste(Image.open(f),(i*390,0))
  S.resize((S.width*2//3,S.height*2//3)).save(sys.argv[1])
asyncio.run(main())
