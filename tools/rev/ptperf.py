# draw call e costo di update/disegno per tappa e per zona: python3 ptperf.py [pianeti]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(1200)
    await ev("()=>{window.__god=1;for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;for(let i=0;i<5;i++)__cg.setPl(i)}")
    for pl in (sys.argv[1] if len(sys.argv)>1 else '0,1,2,3,4').split(','):
      for nm,L,i,sec in [('zona0',"[{k:'strada',z:0,n:0},{k:'boss',z:0,n:1}]",0,6),('zona4',"[{k:'strada',z:4,n:0},{k:'boss',z:0,n:1}]",0,6),('zona5',"[{k:'strada',z:5,n:0},{k:'boss',z:0,n:1}]",0,6),('cambio',"[{k:'agguato',z:4,n:0},{k:'agguato',z:5,n:1},{k:'boss',z:0,n:2}]",0,11),('tunnel',"[{k:'strada',z:0,n:0},{k:'passo',u:'tunnel',z:0,n:1},{k:'boss',z:0,n:2}]",1,12),('canyon',"[{k:'strada',z:0,n:0},{k:'passo',u:'canyon',z:0,n:1},{k:'boss',z:0,n:2}]",1,12),('ponte',"[{k:'strada',z:0,n:0},{k:'passo',u:'ponte',z:0,n:1},{k:'boss',z:0,n:2}]",1,12),('caccia',"[{k:'strada',z:0,n:0},{k:'caccia',z:0,n:1},{k:'boss',z:0,n:2}]",1,6),('mini',"[{k:'strada',z:0,n:0},{k:'mini',z:0,n:1},{k:'boss',z:0,n:2}]",1,8),('firma',"[{k:'strada',z:0,n:0},{k:'boss',z:0,n:1}]",1,-1)]:
        r=await ev("async([pl,L,i,sec])=>{const c=__cg;c.setPl(+pl);c.rgStart();c.rgPlayNow();c.ptSet(eval(L),i);c.rgPlayNow();let mx=0,sum=0,n=0;const go=d=>{if(c.s==='evo'||c.s==='wait'){if(c.s==='evo')c.rgEvo();c.rgPlayNow()}if(c.s==='pick')c.rgAuto(0);c.vsSkip();const a=performance.now();c.rgStep(d,1);const t=performance.now()-a;sum+=t;n+=d*60;if(t>mx)mx=t};if(sec<0){for(let k=0;k<900;k++){go(.1);const b=c.pt.b;if(b&&b[0]==='idle')c.bossHp(.45);if(b&&b[0]==='firma')break}for(let k=0;k<30;k++)go(.1)}else for(let k=0;k<sec*30;k++)go(1/30);c.rgPlayNow();await new Promise(r=>setTimeout(r,250));const p=c.perf();return[p.calls,Math.round((p.tri||0)/1000),+(sum/n).toFixed(2),+mx.toFixed(1)]}",[pl,L,i,sec])
        print(pl,nm,'draw',r[0],'ktri',r[1],'update ms',r[2],'picco ms',r[3])
    print(await ev("()=>JSON.stringify(__cg.perf())"));await b.close()
asyncio.run(main())
