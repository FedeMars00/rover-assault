# contact sheet delle schermate: home (viste) + HUD in corsa + arena
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
from PIL import Image
async def main():
  out=sys.argv[1];which=sys.argv[2].split(',') if len(sys.argv)>2 else ['hub','pl','ha','ar','bx','op','run','arena']
  async with async_playwright() as p:
    b,pg=await page_ctx(p,int(os.environ.get('VW','405')),int(os.environ.get('VH','720')));ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.add_style_tag(content=CSS);await pg.wait_for_timeout(800)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{__cg.unlock&&__cg.unlock(5);__cg.giveAll&&__cg.giveAll(4);__cg.setCoins&&__cg.setCoins(12480)}")
    shots=[]
    for v in which:
      if v=='pl2':
        await ev("()=>{document.querySelector('#planets').scrollLeft=400}");await pg.wait_for_timeout(1500)
      elif v in('hub','pl','ha','ar','bx','op'):
        await ev("(v)=>{if(v==='hub'){document.getElementById('mBack').click()}else{document.getElementById('mBack').click();document.querySelector('[data-go='+v+']').click()}}",v)
        await pg.wait_for_timeout(int(os.environ.get('WT','900')))
      elif v=='run':
        await ev("()=>{document.getElementById('mBack').click();document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(3800)
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up(); await pg.wait_for_timeout(200); await pg.mouse.down(); await pg.wait_for_timeout(3500)
        await ev("()=>{__cg.god&&(__cg.god=1);__cg.stA&&__cg.stA('fuoco',6);__cg.hurtT&&__cg.hurtT(20)}");await pg.wait_for_timeout(600)
      elif v=='wait':
        await ev("()=>{document.getElementById('mBack').click();document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(3800)
      elif v=='arena':
        await ev("()=>{__cg.jump('arena');}");await pg.wait_for_timeout(6000);await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(4500)
      elif v=='pause':
        await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(700)
      elif v=='over':
        await pg.mouse.up();await pg.wait_for_timeout(100);await pg.mouse.down();await pg.wait_for_timeout(400);await ev("()=>{__cg.god=0;window.__god=0;__cg.kill()}");await pg.wait_for_timeout(7000)
      f=f'/tmp/u_{v}.png';await pg.screenshot(path=f);shots.append(f)
    await pg.mouse.up();await b.close()
  n=len(shots);cols=min(4,n);rows=(n+cols-1)//cols
  VW_=int(os.environ.get('VW','405'));VH_=int(os.environ.get('VH','720'));S=Image.new('RGB',(VW_*cols,VH_*rows))
  for i,f in enumerate(shots):S.paste(Image.open(f),((i%cols)*VW_,(i//cols)*VH_))
  S.resize((S.width*2//3,S.height*2//3)).save(out)
asyncio.run(main())
