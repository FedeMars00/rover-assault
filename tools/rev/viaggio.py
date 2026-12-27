# 7.0.0: passaggio al pianeta dopo dal vero (boss, decollo, volo, arrivo), pausa e ripresa, oggetto unico, bancone, fine corsa e proposta dell'hangar. WH LG python3 viaggio.py out.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W,H=map(int,os.environ.get('WH','390x693').split('x'));g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(700);S=[]
    async def shot(ms=700):
      await pg.wait_for_timeout(ms);await pg.screenshot(path='/tmp/v.png');S.append(Image.open('/tmp/v.png').convert('RGB'))
    async def boss():
      for i in range(200):
        s=await ev("()=>__cg.s")
        if s in('over','dep','warp'):break
        if s=='evo':await ev("()=>__cg.rgEvo()")
        if s=='play' and i%4==3:await ev("()=>{const b=__cg.bsE;if(b&&b.hp>0&&!b.dead&&(b.st||b.mode)!=='enter')__cg.bossKill()}")
        await pg.wait_for_timeout(500)
    await ev("l=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang(l);c.menu();c.setPl(0);c.cpSet({worn:'telaio',armors:{telaio:0},nu:12,rs:null,planets:5});window.__god=1}",g('LG','it'))
    await ev("()=>{const c=__cg;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],1);for(const i of ['brace','palla','tuono'])c.rgGive(i,1);c.rgArm('ventaglio',6);c.setVar(2);c.bossNow()}");print('prima',await ev("()=>__cg.frI"))
    await boss();print('dopo boss',await ev("()=>[__cg.s,__cg.frI]"),er)
    await shot(1500);await shot(2200)
    for i in range(40):
      if await ev("()=>__cg.s")=='warp':break
      await pg.wait_for_timeout(300)
    await shot(700);await shot(2200)
    for i in range(40):
      if await ev("()=>__cg.s") in('wait','play','intro'):break
      await pg.wait_for_timeout(400)
    await shot(3200);print('arrivo',await ev("()=>[__cg.s,__cg.frI]"),er)
    await ev("()=>{__cg.menu()}");await shot(1500);await ev("()=>{const t=document.getElementById('mvTitle');t&&t.click()}");await shot(1800);await ev("()=>document.getElementById('hGo').click()")
    for i in range(50):
      if await ev("()=>__cg.s") in('wait','play'):break
      await pg.wait_for_timeout(400)
    print('ripresa',await ev("()=>[__cg.s,__cg.frI]"))
    await ev("()=>{const c=__cg;c.rgPlayNow();c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgSet({coins:1500,hp:60})}")
    for _ in range(60):
      if await ev("()=>__cg.s")=='shop':break
      await ev("()=>{__cg.rgStep(.3,1);if(__cg.ship==='land')__cg.rgShip()}")
    await shot(2600);print('merce',await ev("()=>__cg.zlist()"));await pg.click('#leaveB');await pg.wait_for_timeout(600)
    await ev("()=>{window.__god=0;__cg.rgPlayNow();__cg.rkRover('brina')}")
    for i in range(30):
      if await ev("()=>__cg.s")=='over':break
      await ev("()=>{if(__cg.s==='wait')__cg.rgPlayNow();if(__cg.s==='play'){__cg.rgSet({hp:1});__cg.hurtNow(500)}}");await pg.wait_for_timeout(500)
    await shot(1800);await ev("()=>__cg.cpSet({nu:60})");await pg.click('#menuB');await shot(2600);print('fine',await ev("()=>[__cg.s,__cg.arW,document.getElementById('arT').innerText.slice(0,200)]"),er)
    k=(len(S)+1)//2;o=Image.new('RGB',(W*k,H*2));[o.paste(f,(i%k*W,i//k*H)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
