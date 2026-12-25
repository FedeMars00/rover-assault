# quanto spesso esce ogni arma come prima arma (armeria e Zarko), con e senza sblocchi: python3 armi.py [n]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 4000
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    for ul in(0,1):
      r=await ev("([u,n])=>{const c=__cg;if(u)c.rkUlAll();c.setPl(0);c.rgStart();c.rgSet({coins:120});return c.armDraw(n)}",[ul,N])
      print('TUTTO SBLOCCATO' if ul else 'NESSUNO SBLOCCO')
      for k in('armeria','zarko'):
        t=sum(r[k].values());print(' ',k,len(r[k]),'armi',{a:'%.1f%%'%(100*v/t) for a,v in sorted(r[k].items(),key=lambda x:-x[1])})
      print('  armi alla portata su 3:',r['alla_portata'])
    await b.close()
asyncio.run(main())
