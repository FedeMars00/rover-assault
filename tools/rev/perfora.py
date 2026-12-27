# un'arma dal vero contro una fila: fotogrammi col tempo che scorre. python3 perfora.py out.jpg arma livello pianeta
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);S=[]
    await ev("([pl,w,l,A2])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.lang('it');c.menu();c.cpSet({rs:null});c.setPl(pl);window.__god=1;window.__noev=1;window.__nosp=1;c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__hold=1;c.rgArm(w,l);for(let i=0;i<150;i++)c.sim(1/60);c.killAll();c.passo(60);for(let i=0;i<4;i++)c.spawn('corazzato',0,(+A2||-9)-i*5);c.enHp&&c.enHp(9999)}",[int(A[4]) if len(A)>4 else 0,A[2],int(A[3]) if len(A)>3 else 6,A[5] if len(A)>5 else 0])
    for i in range(10):
      await ev("()=>{for(let i=0;i<3;i++)__cg.stepFire(1/60);__cg.passo(1)}");await pg.screenshot(path='/tmp/z.png');k=Image.open('/tmp/z.png').convert('RGB');q=k.width/390;S.append(k.crop([int(z*q) for z in(60,120,330,560)]).resize((405,660)))
    o=Image.new('RGB',(405*5,1320));[o.paste(f,(i%5*405,i//5*660)) for i,f in enumerate(S)];o.save(A[1],quality=88);print(er);await b.close()
asyncio.run(main())
