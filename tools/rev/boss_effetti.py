"""Gelo (2) e Ruggine (3) su un boss: python3 boss_effetti.py out.jpg pianeta arma effetto passi. FORZA=1: niente colpi, stati imposti (brina 60%, ruggine 60%, corazza caduta)"""
import asyncio,sys,os
os.environ['INIT']="let _s=777;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};"
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(600);S=[]
    await ev("""([pl,w,fx])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__noev=1;window.__god=1;c.setPl(pl);c.rgStart();c.ptSet(['strada','strada','boss'],2);c.rgPlayNow();c.setLvl(w,6);c.fk(w,fx,0);window.__hold=1}""",[int(A[2]),A[3],int(A[4])])
    for i in range(400):
      if await ev("()=>{const c=__cg;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}c.vsSkip&&c.vsSkip();c.rgFull();c.passo(4);const q=c.pt&&c.pt.b;return q&&q[0]!=='enter'&&c.s==='play'?1:0}"):break
    print('boss dopo',i);n=0
    for t in [int(v) for v in A[5].split(',')]:
      if os.environ.get('FORZA'):
        for st in ({'frz':.6},{'frz':0,'ru':.6},{'ru':0,'ruS':3}):
          await ev("st=>{const B=__cg.ene.find(e=>e.d.boss);B.frD=9;Object.assign(B,st);__cg.killShots&&__cg.killShots();__cg.passo(2);B.fl=0;__cg.passo(1)}",st);await pg.screenshot(path='/tmp/qb.png');S.append(Image.open('/tmp/qb.png').convert('RGB'))
        break
      while n<t:
        k=min(10,t-n);await ev("k=>{const B=__cg.ene.find(e=>e.d.boss);if(B)__cg.rgSet({x:Math.max(-3,Math.min(3,B.x))});__cg.passo(k)}",k);n+=k
      await pg.screenshot(path='/tmp/qb.png');S.append(Image.open('/tmp/qb.png').convert('RGB'));print(t,await ev("()=>{const B=__cg.ene.find(e=>e.d.boss);return B&&[B.type,+(B.frz||0).toFixed(2),+(B.ru||0).toFixed(2),+(B.ruS||0).toFixed(1)]}"))
    print(er[:2]);w,h=S[0].size;o=Image.new('RGB',(w//2*len(S),h//2));[o.paste(x.resize((w//2,h//2)),(i*(w//2),0)) for i,x in enumerate(S)];o.save(A[1],quality=88);await b.close()
asyncio.run(main())
