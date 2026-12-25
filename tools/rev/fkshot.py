# bivio fotogramma per fotogramma: python3 fkshot.py out.jpg pianeta tipo(.1 curva, .5 sinistra sale, .9 destra sale) lato(-1/1) [zona] [larghezza altezza]
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,pl,q,sd=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);zn=int(sys.argv[5]) if len(sys.argv)>5 else 0
W,H=(int(sys.argv[6]),int(sys.argv[7])) if len(sys.argv)>7 else (390,693)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text[:400]) if 'THREE' in m.text or 'shader' in m.text.lower() else None)
    ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("([pl,z,q])=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(pl);window.__god=1;window.__fkq=q;__cg.rgStart();window.__nosp=1;__cg.rgPlayNow();__cg.ptSet([{k:'strada',z,n:0},{k:'mini',z:4,n:1,alt:{k:'caccia',z:5}},{k:'strada',z:0,n:2},{k:'boss',z:0,n:3}],0);__cg.rgPlayNow();__cg.freeze(0)}",[pl,zn,q])
    await ev("()=>{document.getElementById('hud').hidden=false}");n=0;secs=0;Z=[float(x) for x in os.environ.get('ZS','-30,-4,8,18,28,38,48,60,72,92').split(',')];ims=[];tslow=0
    sz=await ev("()=>{for(let i=0;i<4000&&!__cg.pb.on;i++){__cg.sim(1/60)}return __cg.pb.z}")
    for z in Z:
      r=await ev("([z,sd])=>{let n=0,sl=0;while(__cg.pb.on&&__cg.pb.z<z&&n<1500){if(__cg.pb.z>-20)__cg.rx.tx=sd*2.4;__cg.sim(1/60);__cg.cam&&__cg.cam(1/60);n++;if(__cg.pb.sl)sl++}return[n/60,sl/60,__cg.pb.z,__cg.pb.on,__cg.pb.k]}",[z,sd])
      secs+=r[0];tslow+=r[1];await pg.wait_for_timeout(350);await pg.screenshot(path='/tmp/_f.png');ims.append(Image.open('/tmp/_f.png').convert('RGB'));print([round(float(x),2) for x in r])
    k=280/W;w,h=280,int(H*k);o=Image.new('RGB',(w*5,h*2))
    for i,m in enumerate(ims):o.paste(m.resize((w,h),Image.LANCZOS),((i%5)*w,(i//5)*h))
    o.save(out,quality=88);print('durata',round(secs,1),'lento',round(tslow,1),'errs',errs[:6]);await b.close()
asyncio.run(main())
