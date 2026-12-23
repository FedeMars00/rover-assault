import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(800)
    fs=[]
    for i,w in enumerate(['mortaio','gatling','criogeno','doppietta']):
      await ev("(w)=>{const r=document.querySelector('#mArs .wr.pk[data-id='+w+']')||[...document.querySelectorAll('#mArs .wr.pk')].find(e=>e.textContent.toLowerCase().includes(w.slice(0,5)));document.querySelector('[data-go=ar]').click();setTimeout(()=>{const q=document.querySelector('#mArs .wr.pk[data-w='+w+']')||[...document.querySelectorAll('#mArs .wr.pk')].find(e=>(e.dataset.id||e.dataset.w)===w);if(q)q.click();else __cg.sel=w},300)}",w)
      await pg.wait_for_timeout(3500);f=f'/tmp/hw{i}.png';await pg.screenshot(path=f,clip={'x':40,'y':60,'width':310,'height':330});fs.append(f)
    await b.close()
  S=Image.new('RGB',(310*4,330))
  for i,f in enumerate(fs):S.paste(Image.open(f),(i*310,0))
  S.save(sys.argv[1])
asyncio.run(main())
