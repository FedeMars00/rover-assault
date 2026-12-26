# un'arma a passi controllati (tempo fermo tra una foto e l'altra): W PL LV FK (due cifre, 2 = Gelo) P=passi alle foto, X=corsie nel tempo "passo:x,...", HP vita dei nemici, T tipo, OUTF
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
g=os.environ.get
async def main():
  async with async_playwright() as p:
    R=[]
    for job in g('J','ricerca:00').split(','):
      W,FK=job.split(':')[:2];PL=int(job.split(':')[2]) if job.count(':')>1 else int(g('PL','0'));P=[int(v) for v in g('P','20,40,50,60,80').split(',')];X=[(int(a.split('/')[0]),float(a.split('/')[1])) for a in g('X','0/0').split(',')]
      b,pg=await page_ctx(p,390,693);ev=pg.evaluate;pg.on('pageerror',lambda e:print('E',(e.stack or str(e))[:300]));await pg.wait_for_timeout(400)
      await ev("([pl,w,lv,fk,hp,ty])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1;__cg.setLvl(w,lv);__cg.fk(w,+fk[0],+fk[1]);window.__hold=1;for(let i=0;i<80;i++)__cg.sim(1/60);__cg.killAll();for(const [x,z] of [[0,-14],[0,-22],[1.6,-17],[-1.6,-16],[3.2,-20],[-3.2,-19],[1.6,-26],[-1.6,-25]])__cg.spawn(ty,x,z);__cg.enHp(hp)}",[PL,W,int(g('LV','10')),FK,float(g('HP','60')),g('T','corazzato')])
      S=[];n=0
      for t in P:
        while n<t:
          for a,x in X:
            if a==n:await ev("x=>__cg.rgSet({x})",x)
          k=min([t]+[a for a,x in X if a>n])-n;await ev("k=>__cg.passo(k)",k);n+=k
        await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((390,693),Image.LANCZOS).crop((0,130,390,560)))
      await b.close();o=Image.new('RGB',(390*len(S),430))
      for i,f in enumerate(S):o.paste(f,(i*390,0))
      R.append(o)
    o=Image.new('RGB',(max(r.width for r in R),430*len(R)))
    for i,r in enumerate(R):o.paste(r,(0,i*430))
    o.save(g('OUTF','/tmp/ap.jpg'),quality=91)
asyncio.run(main())
