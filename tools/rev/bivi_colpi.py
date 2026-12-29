"""foto dei bivi nel gioco vero: python3 bivi.py out.jpg arma pianeta livello bivi(ab o -) passi hp [corsia: f=cambia corsia a passo f]"""
import asyncio,sys,os
A=sys.argv;os.environ.setdefault('REPO','/home/claude/dev');os.environ['INIT']="let _s=12345;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};"+os.environ.get('INIT','');os.environ.setdefault('DPR','1.5');sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PREP="""([pl,w,l,fk,hp,wm])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl(w,l);if(fk)c.fk(w,+fk[0],+fk[1]);window.__hold=1;c.passo(150);c.killAll();c.passo(wm);
 for(const [t,x,z] of window.__solo?[['corazzato',0,-9],['corazzato',2.2,-12],['sciame',-2,-9]]:[['corazzato',0,-11.5],['sciame',1.6,-10],['sciame',-1.6,-13],['corazzato',1.6,-17],['sciame',-3.2,-16],['sciame',0,-19],['corazzato',-1.6,-21],['corazzato',0,-26]])c.spawn(t,x,z);c.enHp(hp)}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:600]));pg.on('console',lambda m:er.append(m.text[:500]) if m.type=='error' and 'accounts' not in m.text and 'net::' not in m.text else None);await pg.wait_for_timeout(700)
    await ev(PREP,[int(A[3]),A[2],int(A[4]),A[5] if A[5]!='-' else '',float(A[7]),int(os.environ.get('WM','30'))]);S=[];n=0;f=int(A[8]) if len(A)>8 else -1
    for t in [int(v) for v in A[6].split(',')]:
      while n<t:
        if n==f:await ev("()=>{window.__cg.rig(1.75,0)}")
        await ev("()=>__cg.passo(1)");n+=1
      await pg.screenshot(path='/tmp/q_%d.png'%os.getpid());g=Image.open('/tmp/q_%d.png'%os.getpid()).convert('RGB');k=g.width/780;S.append(g.crop(tuple(int(int(v)*k) for v in os.environ.get('CR','130,330,650,1010').split(','))))
    w,h=S[0].size;c=min(len(S),int(os.environ.get('COL','6')));r=-(-len(S)//c);o=Image.new('RGB',(w*c,h*r))
    for i,x in enumerate(S):o.paste(x,(i%c*w,i//c*h))
    o.save(A[1],quality=92);print(A[1],o.size,er[:3]);await b.close()
asyncio.run(main())
