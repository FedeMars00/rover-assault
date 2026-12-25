# distribuzione di colpi presi e tappe ripulite, luoghi usciti e vittorie: PL N SK
import asyncio,sys,re,json
sys.path.insert(0,'/home/claude/tools')
import h
from h import *
src=open(''+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/ptsim.py').read();JS=re.search(r'JS="""(.*?)"""',src,re.S).group(1)
async def main():
  PL,N,SK=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3])
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:260]));await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;window.__rsL=[]}")
    W=0;runs=[]
    for i in range(N):
      await pg.evaluate("()=>{__rsL.length=0}");r=await pg.evaluate(JS,[PL,SK,0,'telaio',1]);W+=r['w'];runs.append((await pg.evaluate("()=>__rsL.slice()"),r['pc'],r['s'],'BLOCCO' in r['L'] or '??' in r['L']))
    L=[x for r in runs for x in r[0]];bo=[x[1] for x in L if x[0]=='boss']
    print('PL',PL,'SK',SK,'vinte',W,'/',N,'| colpi prima del boss',sorted(bo),'| patti a corsa',sum(x[3]=='patto' for x in L)/N,'santuari',sum(x[3]=='santuario' for x in L)/N,'| tappe ripulite',sorted(x[2] for x in L),'| blocchi',sum(r[3] or r[2]!='over' for r in runs),errs[:2],flush=True);await b.close()
asyncio.run(main())
