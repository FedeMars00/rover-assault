# trasformazioni: aspetto da vicino e in gioco, scheda di scelta con la famiglia, Raccolta. python3 forms.py out.png [PL]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
S3={'natura':['girasole','cactus','fungo'],'giochi':['yoyo','dado','palla'],'tempesta':['brace','lacrima','prisma'],'astri':['stella','anello','lente'],'macchine':['ingranaggio','satellite','bussola'],'luce':['piuma','campana','silenzio'],'ombra':['corona','falce','eco']}
PL=int(sys.argv[2]) if len(sys.argv)>2 else 0
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);S=[];errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    async def shot():
      f='/tmp/ff%d.png'%len(S);await pg.screenshot(path=f);S.append(f)
    await pg.wait_for_timeout(1200);print(await ev("()=>[__cg.langCheck(),__cg.rgCheck(),__cg.ids.length]"))
    for f,L in S3.items():
      await ev("([PL,L])=>{__cg.lang('it');__cg.setPl(PL);__cg.rgStart();window.__god=1;__cg.rgPlayNow();document.getElementById('hud').hidden=false;window.__nosp=1;__cg.killAll();__cg.rgArm('ventaglio',10);window.__cam=[1.7,2.7,3.9,0,.95,0,44];__cg.rgGive(L[0],L[1]);if(L[2])__cg.rgGive(L[2])}",[PL,L]);await pg.wait_for_timeout(1700);await ev("()=>{document.getElementById('stCard').hidden=true}");print(f,await ev("()=>JSON.stringify(__cg.rf)"));await shot()
      await ev("()=>{window.__cam=null;window.__nosp=0;for(const x of [-1.6,0,1.6,3.2])__cg.spawn('corazzato',x,-9-Math.abs(x)*2)}");await pg.mouse.move(195,560);await pg.mouse.down();await pg.wait_for_timeout(2600);await shot();await pg.mouse.up();await ev("()=>{document.getElementById('stCard').hidden=true}")
    I=Image.new('RGB',(390*7,693*2))
    for i,f in enumerate(S):I.paste(Image.open(f),((i//2)*390,(i%2)*693))
    I.save(sys.argv[1]);print('errs',errs);await b.close()
asyncio.run(main())
