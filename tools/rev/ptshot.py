# immagini delle tappe: python3 ptshot.py nome:pianeta:tappa[:zona]:secondi ...  (tappa = k o k/u; boss@firma = attacco unico)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1000)
    await ev("()=>{__cg.lang&&__cg.lang('it');window.__god=1;__cg.rgStart()}")
    for a in sys.argv[1:]:
      nm,pl,k,z,secs=a.split(':');kk,_,u=k.partition('/');firma=kk.endswith('@firma');kk=kk.replace('@firma','')
      await ev("([pl,k,u,z,f])=>{const c=__cg;c.setPl(+pl);c.rgStart();c.rgPlayNow();const st=k==='bivio'?[{k:'strada',z:+z,n:0},{k:'mini',z:4,n:1,alt:{k:'caccia',z:5}},{k:'strada',z:0,n:2},{k:'boss',z:0,n:3}]:k==='pre'?[{k:'strada',z:+z,n:0},{k:u,z:+z,n:1},{k:'boss',z:0,n:2}]:k==='segr'?[{k:'strada',z:+z,n:0,sec:1},{k:'boss',z:0,n:1}]:[{k:'strada',z:0,n:0},{k,u,z:+z,n:1},{k:'strada',z:0,n:2},{k:'boss',z:0,n:3}];c.ptSet(st,(k==='bivio'||k==='pre'||k==='segr')?0:1);c.rgPlayNow()}",[pl,kk,u,z,firma])
      t=0;done=0
      if firma:
        for _ in range(400):
          st=await ev("()=>{const c=__cg;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}c.vsSkip();c.rgStep(.25,1);const b=c.pt.b;if(b&&b[0]==='idle')c.bossHp(.45);return b}")
          if st and st[0]=='firma':break
      for s in secs.split(','):
        s=float(s)
        while t<s-1e-6:
          d=min(.5,s-t);r=await ev("(d)=>{const c=__cg;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}if(c.s==='play')c.rgStep(d,1);return c.s}",d);t+=d
        await pg.wait_for_timeout(350);await pg.screenshot(path=f'/tmp/pt_{nm}_{s:g}.png')
      print(nm,await ev("()=>JSON.stringify([__cg.pt.k,__cg.pt.zn,__cg.pt.st,__cg.pt.foe,__cg.pt.b,__cg.s])"))
    await b.close()
asyncio.run(main())
