# schermate del roguelite: python3 rgv.py out.png vista,vista... (premio strada strada2 armeria santuario run drawer shop over hub ar) PL=pianeta LANG2=it
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];V=sys.argv[2].split(',');PL=int(os.environ.get('PL','0'));LG=os.environ.get('LANG2','it');W,H=[int(x) for x in os.environ.get('WH','390,693').split(',')]
IT=os.environ.get('IT','prisma,palla,brace,tuono,nocciolo,barattolo,custodi,cuore,sterzata,drone,lacrima,cartello,silenzio,paperella,rugiada').split(',')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1200);await ev("l=>__cg.lang(l)",LG);S=[]
    async def shot():
      f='/tmp/rgv%d.png'%len(S);await pg.screenshot(path=f);S.append(f)
    first=1
    for v in V:
      if v in('hub','ar','ha'):
        await ev("()=>__cg.menu()");await pg.wait_for_timeout(500)
        if v!='hub':await ev("v=>document.querySelector('[data-go='+v+']').click()",v)
        else:
          await ev("()=>{const t=document.getElementById('mvTitle');if(!t.hidden)t.dispatchEvent(new MouseEvent('click'))}")
        await pg.wait_for_timeout(2500);await shot();continue
      if first:await ev("p=>{__cg.setPl(p);__cg.rgStart()}",PL);first=0;await pg.wait_for_timeout(400)
      await ev("()=>{window.__god=1;__cg.rgSet({coins:640,hp:62})}")
      if v=='sfida':
        await ev("()=>{__cg.rgPlayNow();document.getElementById('pick').hidden=true;__cg.rgGive('eco','girasole','fungo','ingranaggio','cactus','tamburo','dado');__cg.rgGive('cannone');__cg.rgArm('ventaglio',10);__cg.rgSfida()}");await pg.mouse.move(200,560);await pg.mouse.down();await pg.wait_for_timeout(5000);await shot();await ev("()=>__cg.rgFull()");await pg.wait_for_timeout(900);await shot();await pg.mouse.up();await ev("()=>__cg.killAll()")
      elif v=='patto':
        await ev("()=>__cg.rgPatto()");await pg.wait_for_timeout(1700);await pg.click('.pkr[data-i="1"]');await pg.wait_for_timeout(900);await shot()
      elif v in('strada','strada2'):
        await ev("v=>{__cg.rgPlayNow();document.getElementById('pick').hidden=true;__cg.killAll();window.__nosp=1;__cg.rgArcs(v==='strada'?['santuario']:['sfida','patto'])}",v);await pg.wait_for_function("()=>__cg.arcs.length&&__cg.arcs[0][2]>-13",timeout=30000);await shot();await ev("()=>{window.__nosp=0;__cg.rgArcs([])}")
      elif v in('premio','armeria','santuario'):
        await ev("v=>{v==='premio'?__cg.rgReward():__cg.rgPlace(v)}",v);await pg.wait_for_timeout(1700);
        if os.environ.get('SEL','1')!='0':await pg.click('.pkr[data-i="1"]')
        await pg.wait_for_timeout(900);await shot()
      elif v.startswith('run'):
        await ev("()=>{__cg.rgPlayNow();document.getElementById('pick').hidden=true}");await ev("i=>__cg.rgGive(...i)",IT);await pg.mouse.move(200,560);await pg.mouse.down();await pg.wait_for_timeout(2500);await pg.mouse.move(260,560,steps=5);await pg.wait_for_timeout(500);await shot();
        if v=='runz':
          await pg.mouse.up();await ev("()=>{__cg.killAll();__cg.rgPlace('armeria');__cg.rgLeave();__cg.rgSet({x:0});for(const k of['wait','hud'])document.getElementById(k).style.visibility='hidden'}");await pg.wait_for_timeout(900)
          for c in([1.8,3,3.1,0,.75,0,34],[-2.4,2.3,2.7,0,.75,0,34],[-1.9,2.2,-3,0,.75,0,34]):
            await ev("c=>{window.__cam=c;window.__still=1}",c);await pg.wait_for_timeout(700);await shot()
          await ev("()=>{window.__cam=null;window.__still=0;for(const k of['wait','hud'])document.getElementById(k).style.visibility='';__cg.rgPlayNow()}")
        await pg.mouse.up()
      elif v=='drawer':
        await ev("()=>{const e=document.getElementById('armTab');for(const t of['pointerdown','pointerup'])e.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:7}))}");await pg.wait_for_timeout(700);await shot();await ev("()=>document.getElementById('armX').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(300)
      elif v=='shop':
        await ev("()=>__cg.shopNow()");await pg.wait_for_timeout(1500);await pg.click('#items .it[data-i="1"]');await pg.wait_for_timeout(1500);await shot()
      elif v=='over':await ev("()=>__cg.rgWin()");await pg.wait_for_timeout(1500);await shot()
      elif v=='dead':await ev("()=>{window.__god=0;__cg.kill()}");await pg.wait_for_timeout(5000);await shot()
    n=len(S);C=min(4,n);I=Image.new('RGB',(W*C,H*((n+C-1)//C)))
    for i,f in enumerate(S):I.paste(Image.open(f),((i%C)*W,(i//C)*H))
    I.save(OUT);print('errs',errs[:4]);await b.close()
asyncio.run(main())
