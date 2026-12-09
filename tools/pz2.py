import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ctx=await br.new_context(viewport={'width':405,'height':720},has_touch=True,is_mobile=True)
    pg=await ctx.new_page()
    async def r3(route): await route.fulfill(body=THREE, content_type='application/javascript')
    await pg.route('**/three.min.js', r3); await pg.route('**/fonts.g*/**', lambda r: r.abort())
    errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto('file://'+REPO+'/index.html'); await pg.wait_for_timeout(1500)
    ev=lambda s,a=None: pg.evaluate(s,a)
    cdp=await ctx.new_cdp_session(pg)
    async def touch(typ,pts): await cdp.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':pts})
    async def tap(x,y):
        await touch('touchStart',[{'x':x,'y':y,'id':1}]); await pg.wait_for_timeout(60); await touch('touchEnd',[])
    await tap(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await tap(200,560); await pg.wait_for_timeout(500)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await pg.wait_for_timeout(800)
    print('stato',await ev("()=>JSON.parse(__cg.dbg).state"))
    # dito 1 premuto sulla pista (spara), dito 2 tocca pausa
    await touch('touchStart',[{'x':200,'y':560,'id':1}]); await pg.wait_for_timeout(400)
    await touch('touchMove',[{'x':230,'y':560,'id':1}]); await pg.wait_for_timeout(200)
    await touch('touchStart',[{'x':230,'y':560,'id':1},{'x':369,'y':34,'id':2}]); await pg.wait_for_timeout(80)
    await touch('touchEnd',[{'x':230,'y':560,'id':1}]); await pg.wait_for_timeout(300)
    print('dopo tocco con due dita:',await ev("()=>JSON.parse(__cg.dbg).state"))
    await touch('touchEnd',[]); await pg.wait_for_timeout(300)
    await ev("()=>document.getElementById('resB').click()"); await pg.wait_for_timeout(300)
    for k in range(8):
        await tap(200,560); await pg.wait_for_timeout(500)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await tap(369,34); await pg.wait_for_timeout(300)
    print('dopo tocco singolo:',await ev("()=>JSON.parse(__cg.dbg).state"),'errori',errs)
    await br.close()
asyncio.run(main())
