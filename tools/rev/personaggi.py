# 6.4/7.0: scatto di Boreale, speronata di Rottamaia, traguardi, oggetto unico, corsa intera segnata. python3 personaggi.py out.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(700);S=[]
    async def shot(ms=0):
      await pg.wait_for_timeout(ms);await pg.screenshot(path='/tmp/p.png');S.append(Image.open('/tmp/p.png').convert('RGB'))
    async def go(rv,tp='strada',pl=0):
      await ev("([rv,tp,pl])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.setPl(pl);c.cpSet({rs:null,planets:5,powSeen:{}});c.rkWear(rv);window.__god=0;c.rgStart();c.rgPlayNow();c.ptSet([tp,'strada','boss'],0);c.rgPlayNow()}",[rv,tp,pl])
    await go('brina')
    # doppio tocco vero a destra
    for i in range(2):
      await pg.mouse.move(300,560);await pg.mouse.down();await pg.wait_for_timeout(60);await pg.mouse.up();await pg.wait_for_timeout(70)
    print('scatto: x, ward',await ev("()=>{const r=__cg.rover?__cg.rover():null;return r&&[r.x,r.ward]}"));await shot(60);await shot(900)
    await go('rottame');h0=await ev("()=>__cg.hp")
    await ev("()=>{__cg.rgSet({x:0});__cg.spawn('corazzato',0,-3);__cg.spawn('sciame',1.6,-3.2);__cg.spawn('sciame',-1.6,-3.2)}")
    for i in range(12):
      await ev("()=>__cg.rgStep(.08,0)")
      if i==5:await shot(120)
    print('speronata vita',h0,await ev("()=>[__cg.hp,__cg.kl]"))
    await go('telaio');await ev("()=>{__cg.cpSet({armors:{telaio:0}});__cg.rgSet({hp:9});}")
    await ev("()=>{__cg.rkDown()}");print('boss con 9 di vita e zero colpi',await ev("()=>__cg.arW"))
    await ev("()=>{for(let i=0;i<3;i++)__cg.rkStage()}");print('tre tappe pulite',await ev("()=>__cg.arW"))
    await ev("()=>{for(const i of __cg.itemIds().filter(k=>__cg.famOf(k)==='natura').slice(0,3))__cg.rgGive(i,1)}");print('natura',await ev("()=>__cg.arW[1]"))
    await ev("()=>__cg.rgPlace('santuario')");await shot(1600);c0=await ev("()=>__cg.rg.co");await pg.click('#pkX');await pg.wait_for_timeout(700);print('smontato',c0,await ev("()=>[__cg.rg.co,__cg.s]"))
    await ev("()=>__cg.rgPlace('armeria')");await shot(1600)
    await go('velo','boss',4);await ev("()=>{const r=__cg.runO;r.p0=0;r.leg=4;__cg.ptSet(['strada','boss'],1);window.__god=1;__cg.setVar(2);__cg.bossNow()}")
    for i in range(200):
      s=await ev("()=>__cg.s")
      if s=='over':break
      if s=='evo':await ev("()=>__cg.rgEvo()")
      if s=='play' and i%4==3:await ev("()=>{const b=__cg.bsE;if(b&&b.hp>0&&!b.dead&&(b.st||b.mode)!=='enter')__cg.bossKill()}")
      await pg.wait_for_timeout(500)
    await shot(1800);print('corsa intera',await ev("()=>[__cg.s,__cg.saveO.rw]"),er)
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
