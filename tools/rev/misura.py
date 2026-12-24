# misura di ogni oggetto: danno/s, uccisioni/s, vita persa e curata al secondo, segnali sonori al minuto. ENV: PLS, N, W (arma), IDS, BASE (oggetti gia' presi)
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
PLS=[int(x) for x in os.environ.get('PLS','0,2').split(',')];N=int(os.environ.get('N','4'));W=os.environ.get('W','');IDS=os.environ.get('IDS','');CY=int(os.environ.get('CY','1'));OUT=os.environ.get('OUT','/tmp/mi.json')
JS="""async([PL,ids,W,CY])=>{const c=__cg;c.setPl(PL);c.rgStart();c.rgSet({cyc:CY});window.__god=0;window.__noev=1;window.__dbgD={};window.__sn={};let g=0,given=0,t=0,ta=0,lost=0,heal=0,k0=0;const M=()=>c.rgMax?c.rgMax():100;
 while(g++<3000&&t<110){const s=c.s;if(c.plan)c.plan.ev.length=0;if(s==='play'){if(!given){if(W)c.rgArm(W,3);for(const id of ids)c.rgGive(id);given=1;const h=ids.includes('candela')?42:60;window.__h=h}
   c.rgFull();c.vsSkip();c.rgSet({hp:window.__h});const r=c.rgStep(.2,.8);t+=r[0];if(c.phase==='arena')ta+=r[0];const d=c.rg.hp-window.__h;if(d<0)lost-=d;else heal+=d}
  else if(s==='evo')c.rgEvo();else if(s==='over'||s==='shop'||s==='pick')break;else c.rgPlayNow();if(g%60==0)await new Promise(r=>setTimeout(r,0))}
 const D=window.__dbgD,o={};let w=0,it=0;for(const k in D)if(k[0]==='@'){o[k]=D[k];it+=D[k]}else w+=D[k];return {t,ta,k:c.rg.k,lost,heal,w,it,o,sn:window.__sn,s:c.s}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;SND.rg=k=>{(window.__sn=window.__sn||{})[k]=(window.__sn[k]||0)+1};__cg.rkUlAll()}")
    allid=await pg.evaluate("()=>__cg.ids");L=[x.split('+') if x!='-' else [] for x in IDS.split(',')] if IDS else [[]]+[[i] for i in allid]
    R={}
    for ids in L:
      a=[]
      for PL in PLS:
        for _ in range(N):a.append(await pg.evaluate(JS,[PL,ids,W,CY]))
      T=sum(r['t'] for r in a) or 1;D={}
      for r in a:
        for k,v in r['o'].items():D[k]=D.get(k,0)+v
      S={}
      for r in a:
        for k,v in r['sn'].items():S[k]=S.get(k,0)+v
      q=dict(T=round(T),arena=round(sum(r['ta'] for r in a)/len(a)),k=round(sum(r['k'] for r in a)/T*60,1),lost=round(sum(r['lost'] for r in a)/T*60,1),heal=round(sum(r['heal'] for r in a)/T*60,1),w=round(sum(r['w'] for r in a)/T),it=round(sum(r['it'] for r in a)/T),src={k:round(v/T,1) for k,v in sorted(D.items(),key=lambda x:-x[1])[:5]},sn={k:round(v/T*60,1) for k,v in S.items()})
      R['+'.join(ids) or '-']=q;print(('+'.join(ids) or '(niente)').ljust(24),json.dumps(q),*errs[-1:],flush=True);json.dump(R,open(OUT,'w'))
    await b.close()
asyncio.run(main())
