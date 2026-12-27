# premi del casino' in corsa: asso (mano di Ventuno a un passo dalla morte), gettone, banco premi, Raccolta. python3 premi.py out.jpg
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W,H=map(int,os.environ.get('WH','390x693').split('x'));g=os.environ.get
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));ev=pg.evaluate;await pg.wait_for_timeout(700);S=[]
    async def sh(ms):
      await pg.wait_for_timeout(ms);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    await ev("l=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang(l);c.menu();c.setPl(0);c.rgStart();c.rgPlayNow();for(const i of ['settimo','ruota','doppio','asso','dado'])c.rgGive(i,1);c.rgArm('ventaglio',4);for(let i=0;i<4;i++)c.rgStep(1,1)}",g('LG','it'))
    await sh(500)
    for i in range(4):
      await ev("()=>{__cg.rgSet({hp:2});__cg.hurtNow(30);__cg.rgStep(.1,1)}");await pg.wait_for_timeout(400)
      if await ev("()=>__cg.s")=='shop':break
    print('asso',await ev("()=>[__cg.s,__cg.cz.v,__cg.rg.hp]"));await sh(1500);await sh(7000)
    for _ in range(12):
      s=await ev("()=>{const c=__cg;if(c.s==='shop'&&c.cz.ask)c.czAct('istand');return c.s}")
      if s!='shop':break
      await pg.wait_for_timeout(1500)
      if _==1:await sh(100)
    await sh(700);print('dopo',await ev("()=>[__cg.s,__cg.rg.hp,document.getElementById('shop').className]"),er[:3])
    if await ev("()=>__cg.s")=='play':
      await ev("()=>{window.__god=1;for(let i=0;i<30;i++)__cg.rgStep(1,1)}");print('gira',await ev("()=>__cg.s"))
    await ev("()=>{Math.random=()=>.3;__cg.cxFlip('paperella')}");await sh(500);await pg.click('#cft [data-f=f]');await sh(700);await sh(2000);await pg.click('#cft [data-f=o]')
    await ev("()=>{Math.random=()=>.8;__cg.cxFlip('cactus')}");await pg.wait_for_timeout(200);await pg.click('#cft [data-f=f]');await sh(2600);await pg.click('#cft [data-f=o]')
    await ev("()=>{__cg.czOwn('asso');__cg.czOwn('dado');__cg.menu();document.querySelector('[data-go=ar]').click()}");await pg.wait_for_timeout(900);await ev("()=>{[...document.querySelectorAll('#ar .tabs button,[data-t]')].find(b=>/TROV|FOUND/.test(b.textContent))?.click();const e=[...document.querySelectorAll('#mArs .ctg')].find(x=>/corsa|runs|partida/.test(x.textContent));e.scrollIntoView({block:'center'})}");await sh(500)
    o=await ev("()=>{let q=7;Math.random=()=>(q=(q*16807)%2147483647)/2147483647;__cg.rgStart();return __cg.pesca(6000)}");print('in corsa',{k:o.get(k,0) for k in('settimo','ruota','dado','doppio','asso')},'oggetti',len(o))
    print(er[:3]);c=min(len(S),5);r=-(-len(S)//c);o=Image.new('RGB',(W*c,H*r));[o.paste(f,(i%c*W,i//c*H)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
