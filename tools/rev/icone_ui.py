# icone nuove e varchi nei punti veri del gioco. python3 icone_ui.py out.jpg [pianeta]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]) if len(sys.argv)>2 else 0
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));await pg.wait_for_timeout(1500);S=[]
    async def sh(w=700):
      await pg.wait_for_timeout(w);await pg.screenshot(path='/tmp/e.png');S.append(Image.open('/tmp/e.png').convert('RGB').resize((390,693)))
    st="(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],0);c.rgPlayNow();c.killAll&&c.killAll()}"
    for A in(['armeria','santuario'],['patto','sfida'],['caduti','mio']):
      await ev(st,PL);await pg.wait_for_timeout(500);await ev("(A)=>{window.__hold=1;__cg.passo(30);__cg.rgArcs(A);__cg.passo(235)}",A);await sh(150);await ev("()=>{window.__hold=0}")
    await ev(st,PL);await pg.wait_for_timeout(400);await ev("()=>{const c=__cg;c.rgArm('fulmine',5);for(const i of['cuore','paperella','fungo','ancora','cactus','drone'])c.rgGive(i);c.rgSet({coins:900});c.rgPlace('armeria')}");await sh(1600)
    await ev("()=>{__cg.rgLeave&&__cg.rgLeave();__cg.rgPlayNow();__cg.rgPlace('santuario')}");await sh(1600)
    await ev(st,PL);await pg.wait_for_timeout(300);await ev("()=>{__cg.rgPlace('patto')}");await sh(1600)
    await ev("()=>{__cg.menu();document.querySelector('[data-go=ar]').click()}");await sh(900);await ev("()=>document.querySelector('[data-t=fd]').click()");await sh(600)
    n=4;o=Image.new('RGB',(390*n,693*((len(S)+n-1)//n)));[o.paste(f,(i%n*390,i//n*693)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=90);print(er[:3]);await b.close()
asyncio.run(main())
