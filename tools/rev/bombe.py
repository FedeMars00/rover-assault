"""scoppi delle bombe nemiche (e di explode) istante per istante: python3 bombe.py out.jpg voci passi. voce = pianeta:colpo[:z] oppure pianeta:x<colore esadecimale>:grandezza"""
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));ev=pg.evaluate;await pg.wait_for_timeout(700);W=[]
    for t in A[2].split(','):
      v=t.split(':');z=float(v[2]) if len(v)>2 and v[1][0]!='x' else -4
      await ev("""pl=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl('blaster',10);window.__up=1;window.__hold=1;c.passo(150);c.killAll();c.passo(70)}""",int(v[0]))
      if v[1][0]=='x':await ev("([c,s])=>__cg.scoppia(0,.6,-5,c,s,{})",[int(v[1][1:],16),float(v[2])])
      else:await ev("([k,z])=>__cg.bomba(k,0,z)",[v[1],z])
      n=0;S=[]
      for q in [int(x) for x in A[3].split(',')]:
        while n<q:await ev("()=>__cg.passo(1)");n+=1
        f=f'/tmp/bo{os.getpid()}.png';await pg.screenshot(path=f);S.append(Image.open(f).convert('RGB'))
      W.append(S)
    print(er[:3]);await b.close()
  w,h=W[0][0].size;c=(int(w*.15),int(h*.38),int(w*.85),int(h*.76));cw,ch=c[2]-c[0],c[3]-c[1];o=Image.new('RGB',(cw*len(W[0]),ch*len(W)))
  for j,S in enumerate(W):
    for i,x in enumerate(S):o.paste(x.crop(c),(i*cw,j*ch))
  k=min(1,2000/o.width);o.resize((int(o.width*k),int(o.height*k))).save(A[1],quality=88)
asyncio.run(main())
