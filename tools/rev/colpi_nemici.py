# ogni colpo nemico accanto a chi lo lancia, in gioco. python3 colpi_nemici.py out.jpg
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
L=[(0,'bullone','trivellone'),(0,'tracciante','sentinella'),(0,'colata','zavorra'),(1,'zanna','zannagelo'),(1,'fiocco','guglia'),(1,'scheggia','guglia'),(1,'aurora','aurelia'),(2,'seme','testuggine'),(2,'aculeo','spinarola'),(2,'bolla','vescicola'),(2,'linfa','carnivora'),(3,'masso','basaltoide'),(3,'lapillo','fumarola'),(3,'cenere','cenerario'),(3,'meteora','golem'),(4,'gravita','monolite'),(4,'rifrazione','prisma'),(4,'ombra','ombra'),(4,'lamento','spettro')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[];cur=-1
    for pl,k,w in L:
      if pl!=cur:
        cur=pl;await ev("(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.setPl(pl);window.__god=1;c.rgStart();c.rgPlayNow();c.ptSet(['strada','boss'],0);c.rgPlayNow()}",pl);await pg.wait_for_timeout(600);await ev("()=>{window.__hold=1;__cg.passo(120)}")
      r=await ev("([k])=>{window.__hold=1;__cg.killAll&&__cg.killAll();__cg.passo(3);return __cg.esShow(k)}",[k]);await pg.wait_for_timeout(90);await pg.screenshot(path='/tmp/e.png');i=Image.open('/tmp/e.png').convert('RGB');q=i.width/390;S.append(i.crop([int(z*q) for z in(70,300,320,520)]).resize((375,330)))
    n=5;o=Image.new('RGB',(375*n,330*((len(S)+n-1)//n)));[o.paste(f,(i%n*375,i//n*330)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);print(er[:3]);await b.close()
asyncio.run(main())
