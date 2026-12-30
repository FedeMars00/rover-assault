"""colpi degli oggetti nel gioco vero: python3 ogg_colpi.py out.jpg pianeta oggetti,separati,da,virgole passi vita. Il rover cambia corsia ogni 45 passi, il dito sta giu' 130 passi e su 60. SOLO=1: arma che non spara"""
import asyncio,sys,os
os.environ.setdefault('INIT',"let _s=4242;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};")
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
PREP="""([pl,ids,hp])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.rkUlAll&&c.rkUlAll();window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl('blaster',2);c.rg.it.length=0;if(ids.length)c.rgGive(...ids);window.__hold=1;c.passo(150);c.killAll();c.passo(40);window.__hp=hp}"""
STEP="""f=>{const c=__cg;if(f%70===0)for(const[t,x,z]of f%140?[['corazzato',-1.6,-22],['sciame',1.6,-20],['sciame',3.2,-23],['sciame',0,-25]]:[['corazzato',1.6,-21],['sciame',-1.6,-20],['corazzato',0,-26],['torretta',-3.2,-24]])c.spawn(t,x,z,{hp:__hp*(t==='sciame'?.4:1)});if(f%45===0)c.rig([0,1.6,0,-1.6][(f/45)%4],0);const h=f%190;window.__up=h>=130;if(f%60===20&&c.act)c.act();c.passo(1)}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));ev=pg.evaluate;await pg.wait_for_timeout(700)
    await ev(PREP,[int(A[2]),[q for q in A[3].split(',') if q!='-'],float(A[5])]);S=[];n=0
    for t in [int(v) for v in A[4].split(',')]:
      while n<t:await ev(STEP,n);n+=1
      f='/tmp/qo_%d.png'%os.getpid();await pg.screenshot(path=f);S.append(Image.open(f).convert('RGB'))
    w,h=S[0].size;C=[S_.crop((int(w*.08),int(h*.2),int(w*.92),int(h*.76))) for S_ in S];w,h=C[0].size;o=Image.new('RGB',(w*len(C),h));[o.paste(x,(i*w,0)) for i,x in enumerate(C)];o.save(A[1],quality=90);print(A[1],o.size,er[:3]);await b.close()
asyncio.run(main())
