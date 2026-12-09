import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await ev("()=>{__cg.stA('gelo',6);__cg.stA('fuoco',6)}"); await pg.wait_for_timeout(300)
    await pg.wait_for_timeout(600)
    await pg.screenshot(path='/tmp/ch1.png',clip={'x':0,'y':600,'width':200,'height':120})

    await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/ch2.png',clip={'x':0,'y':600,'width':200,'height':120})

    await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/ch3.png',clip={'x':0,'y':600,'width':200,'height':120})
    print(await ev("()=>{const r=document.querySelector('#sts .sx').getBoundingClientRect();const out=[];for(let dy=0;dy<60;dy+=6){const e=document.elementFromPoint(r.left+12,r.bottom+dy);out.push(dy+':'+(e?e.tagName+'#'+e.id+'.'+e.className:''))}return out.join(' | ')}"))
    print(await ev("()=>document.getElementById('sts').outerHTML.slice(0,600)"))
    print(await ev("()=>{const e=document.querySelector('#sts .tf'),c=getComputedStyle(e);return [c.height,c.top,c.bottom,c.padding,c.border,c.lineHeight,c.fontSize,c.boxSizing,c.minHeight,c.transform,c.position,c.zoom,JSON.stringify(e.getBoundingClientRect())].join(' | ')}"))
    print(await ev("()=>[...document.querySelectorAll('#sts .tb, #sts .tf')].map(e=>e.tagName+' '+JSON.stringify(e.getBoundingClientRect().toJSON())+' '+getComputedStyle(e).display+' '+getComputedStyle(e).position)"))
    await b.close()
asyncio.run(main())
