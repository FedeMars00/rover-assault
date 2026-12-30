# bivio fotogramma per fotogramma: python3 bivio2.py out.jpg pianeta forma(.1|.5|.9) lato(-1|1) z1,z2,... [colonne]   (z = metri dal bivio, negativo = prima)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,pl,q,sd=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);Z=[float(v) for v in sys.argv[5].split(',')];C=int(sys.argv[6]) if len(sys.argv)>6 else 6
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:'ERROR' in m.text and er.append(m.text[:500]));ev=lambda s,a=None:pg.evaluate(s,a);S=[];await pg.wait_for_timeout(700)
    await ev("([pl,q,sd])=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(pl);window.__god=1;window.__fkq=q;window.__fkA=sd;__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'agguato',z:0,n:0},{k:'agguato',z:4,n:1,alt:{k:'passo',z:5,u:'ponte'}},{k:'strada',z:0,n:2},{k:'boss',z:0,n:3}],0);__cg.rgPlayNow();window.__nosp=1}",[pl,q,sd])
    await ev("()=>{for(let i=0;i<4000&&!__cg.pb.on;i++)__cg.sim(1/60)}");t=0
    for z in Z:
      t+=await ev("z=>{let n=0;while(__cg.pb.on&&__cg.pb.z<z&&n<900){__cg.sim(1/60);n++}return n/60}",z);await pg.wait_for_timeout(260);f=f'/tmp/b2{pl}_{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    print('t',round(t,1),'errs',er[:3],await ev("()=>JSON.stringify(__cg.perf())")[:200] if False else '');await b.close()
  h=533;o=Image.new('RGB',(300*C,h*((len(S)+C-1)//C)))
  for i,f in enumerate(S):o.paste(Image.open(f).convert('RGB').resize((300,h),1),((i%C)*300,i//C*h))
  o.save(out,quality=88)
asyncio.run(main())
