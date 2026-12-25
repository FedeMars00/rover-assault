# solo guardiani col bot: python3 gusim.py N pianeti ; danno medio subito, creature abbattute, mosse viste
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]);PLS=[int(x) for x in sys.argv[2].split(',')]
JS="""async([pl,idx,SK,FM])=>{const c=__cg,sl=ms=>new Promise(r=>setTimeout(r,ms));window.__god=0;if(FM!=null)window.__fom=FM;c.setPl(pl);c.rgStart();c.rgPlayNow();c.lvW&&c.lvW(4);const L=[];for(let i=0;i<6;i++)L.push({k:i===idx?'mini':i===5?'boss':'strada',z:0,n:i});c.ptSet(L,idx);c.rgPlayNow();
 let loss=0,g=0,kill=0,mv={},t=0,h0=c.hpNow();while(g++<900){const s=c.s;if(s==='evo'){c.rgEvo();continue}if(s!=='play'){if(s==='wait'||s==='count'||s==='intro'){c.rgPlayNow();continue}if(s==='pick'){kill=1}break}
  if(c.pt.k!=='mini'||c.pt.st>0)break;c.hpSet(1e4);const r=c.rgStep(.1,SK);t+=r[0];loss+=Math.max(0,1e4-c.hpNow());const m=c.foMv&&c.foMv();if(m!=null)mv[m]=(mv[m]||0)+1;if(g%80===0)await sl(0)}
 return[loss,kill,t,mv]}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:400]));await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    for pl in PLS:
      for idx in (1,3):
        A=[];K=0;MV={};TT=[]
        for _ in range(N):
          r=await pg.evaluate(JS,[pl,idx,float(os.environ.get('SK','.8')),int(os.environ['FOM']) if 'FOM' in os.environ else None]);A.append(r[0]);K+=r[1];TT.append(r[2])
          for k,v in r[3].items():MV[k]=MV.get(k,0)+v
        print('PL',pl,'tappa',idx,'danno medio',round(sum(A)/N,1),'max',round(max(A)),'durata',round(sum(TT)/N,1),'abbattute',K,'/',N,MV,errs[:2]);errs.clear()
    await b.close()
asyncio.run(main())
