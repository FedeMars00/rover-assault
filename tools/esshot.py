import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image,ImageDraw
SHOOT={0:['corazzato','torretta','bombarda'],1:['corazzato','torretta','bombarda'],2:['corazzato','torretta','bombarda','carnivora'],3:['corazzato','torretta','bombarda','golem'],4:['corazzato','torretta','bombarda','spettro']}
WAIT={'torretta':[450,750]}
async def run(p,pl,out):
    b,pg=await page_ctx(p)
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("(i)=>{__cg.setPl(i);__cg.god=1}",pl)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await pg.wait_for_timeout(600)
    for t in SHOOT[pl]:
        await ev("()=>{__cg.killAll()}"); await pg.wait_for_timeout(700)
        await ev("(t)=>__cg.spawn(t,1.6,-15)",t); await pg.wait_for_timeout(600)
        await ev("()=>{for(const s of [])0}")
        await ev("(t)=>__cg.efire(t)",t)
        for j,w in enumerate(WAIT.get(t,[350,700])):
            await pg.wait_for_timeout(w if j==0 else w-WAIT.get(t,[350,700])[0])
            await ev("()=>__cg.freeze(0)"); await pg.wait_for_timeout(120)
            f=f'/tmp/es_{pl}_{t}_{j}.png'; await pg.screenshot(path=f); out.append((f'{pl} {t} {j}',f))
            await ev("()=>__cg.freeze(1)")
        await pg.wait_for_timeout(1500)
    await b.close()
async def main():
  out=[]
  async with async_playwright() as p:
    for pl in [int(a) for a in sys.argv[2:]]: await run(p,pl,out)
  W,H=365,420;cols=6;rows=(len(out)+cols-1)//cols
  S=Image.new('RGB',(W*cols,H*rows))
  for i,(lab,f) in enumerate(out):
    im=Image.open(f).crop((20,150,385,570));d=ImageDraw.Draw(im);d.rectangle([0,0,200,18],fill=(0,0,0));d.text((4,3),lab,fill=(255,255,0));S.paste(im,((i%cols)*W,(i//cols)*H))
  S.save(sys.argv[1]);print(len(out))
asyncio.run(main())
