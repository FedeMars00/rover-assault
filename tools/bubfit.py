import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  W=int(sys.argv[1]);H=int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(W//2,H//2); await pg.wait_for_timeout(1500)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(W//2,H*3//4); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(1500)
    r=await ev("""()=>{const src=__cg.zkAll();const p=document.getElementById('say');let worst=[];const lh=parseFloat(getComputedStyle(p).lineHeight)||19;
      const res={};for(const t of src){p.innerHTML='<span></span><span class="gh"></span>';p.lastChild.textContent=t;p.className='';for(const c of['l2','l3']){const cs=getComputedStyle(p);if(p.offsetHeight<=parseFloat(cs.lineHeight)*2.4)break;p.className=c};const h=p.getBoundingClientRect().height,l=Math.round(h/parseFloat(getComputedStyle(p).lineHeight));res[l]=(res[l]||0)+1;if(l>2)worst.push(t)}return JSON.stringify({res,worst:worst.slice(0,6)})}""")
    print(W,H,r)
    await b.close()
asyncio.run(main())
