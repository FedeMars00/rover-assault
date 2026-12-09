import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.add_style_tag(content=CSS)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(2000)
    await ev("""()=>{const pc=document.querySelector('.pc');const mk=(f,x,y)=>{const c=f(pc);c.style.cssText+=';position:fixed;left:'+x+'px;top:'+y+'px;z-index:99;height:170px';document.body.appendChild(c)};
      mk(p=>{const c=p.cloneNode(true);c.className='pc';return c},0,0);
      mk(p=>{const d=document.createElement('div');d.className=p.className;d.innerHTML=p.innerHTML;return d},200,0);
      mk(p=>{const c=p.cloneNode(true);c.querySelectorAll('*').forEach(e=>{e.style.textShadow='none';e.style.letterSpacing='0'});return c},0,175);
      mk(p=>{const c=p.cloneNode(true);c.querySelector('.pvw').remove();return c},200,175);}""")
    await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/pZ.png',clip={'x':0,'y':0,'width':405,'height':330})
    await b.close()
asyncio.run(main())
