import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    v=lambda: ev("()=>document.getElementById('menu').dataset.v")
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(800)
    R=[]
    for go in ['ha','ar','bx','op']:
      await ev("(g)=>document.querySelector('[data-go='+g+']').click()",go); await pg.wait_for_timeout(700)
      a=await v()
      await pg.mouse.move(195,170);await pg.mouse.down();await pg.mouse.move(260,175,steps=5);await pg.mouse.up();await pg.wait_for_timeout(400)
      d=await v()
      await pg.mouse.click(195,170);await pg.wait_for_timeout(700)
      R.append(f'{go}: in={a} drag={d} tap={await v()}')
    # dossier del bestiario: tocco fuori e trascinamento in giu'
    await ev("()=>document.querySelector('[data-go=bx]').click()"); await pg.wait_for_timeout(700)
    await ev("()=>__cg.bxOpen('boss0')"); await pg.wait_for_timeout(600)
    r=await ev("()=>{const r=document.querySelector('#bxD .pn').getBoundingClientRect();return [r.top,r.height]}")
    await pg.mouse.click(195,max(5,r[0]/2)); await pg.wait_for_timeout(400)
    R.append(f'bxD bk tap -> hidden={await ev("()=>document.getElementById(`bxD`).hidden")} top={r[0]:.0f}')
    await ev("()=>__cg.bxOpen('boss0')"); await pg.wait_for_timeout(600)
    y=r[0]+2
    await pg.mouse.move(195,y+3);await pg.mouse.down();await pg.mouse.move(60,y+200,steps=8);await pg.mouse.up();await pg.wait_for_timeout(500)
    R.append(f'bxD swipe -> hidden={await ev("()=>document.getElementById(`bxD`).hidden")} view={await v()}')
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(500);R.append(f'esc -> {await v()}')
    # pausa: tocco fuori dal pannello
    await ev("()=>{document.querySelector('[data-go=pl]')&&0}")
    await pg.screenshot(path='/tmp/o_bx.png')
    print('\n'.join(R));print('errs',errs[:3]);await b.close()
asyncio.run(main())
