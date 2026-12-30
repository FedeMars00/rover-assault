"""ogni oggetto da solo e ogni combinazione nello stesso scenario: danno per tipo di effetto, errori, quadri VX massimi. REPO=cartella python3 ogg_forza.py [passi] > file; IDS=a,b sceglie"""
import asyncio,sys,os
os.environ['INIT']="window.__seed=n=>{let s=n;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}};__seed(777);"
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 400
RUN="""([ids,N])=>{const c=__cg;__seed(4242);c.killAll();c.rg.it.length=0;window.__up=0;c.passo(40);c.rgGive(...ids);window.__dbgD={};for(let f=0;f<N;f++){if(f%70===0)for(const[t,x,z]of f%140?[['corazzato',-1.6,-22],['sciame',1.6,-20],['sciame',3.2,-23],['sciame',0,-25]]:[['corazzato',1.6,-21],['sciame',-1.6,-20],['corazzato',0,-26],['torretta',-3.2,-24]])c.spawn(t,x,z,{hp:200*(t==='sciame'?.4:1)});if(f%45===0)c.rig([0,1.6,0,-1.6][(f/45)%4],0);window.__up=f%190>=130;if(f%60===20){c.act()}c.stepFire(1/60);if(c.s!=='play'){if(c.s==='evo')c.rgEvo();c.rgPlayNow()}}
 const D=window.__dbgD,o={};for(const k in D)if(k[0]==='@')o[k]=Math.round(D[k]);return JSON.stringify(o)}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));ev=pg.evaluate;await pg.wait_for_timeout(700)
    await ev("""()=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;c.rkUlAll&&c.rkUlAll();window.__god=1;window.__noev=1;c.setPl(0);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl('blaster',2);window.__hold=1;c.passo(150)}""")
    L=[[k] for k in await ev("()=>__cg.sprIds().item")]
    if os.environ.get('IDS'):L=[q.split('+') for q in os.environ['IDS'].split(',')]
    for ids in L:
      n=len(er)
      try:r=await ev(RUN,[ids,N])
      except Exception as e:r='ERR '+str(e)[:300]
      print('+'.join(ids),r,er[n:n+1] or '',flush=True)
    print('errori',len(er));await b.close()
asyncio.run(main())
