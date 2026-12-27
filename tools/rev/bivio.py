# bivio vero col dito (4.8.0): python3 bivio.py out.jpg pianeta forma(.1|.5|.9) lato(-1|1). Controlla che il gioco resti fermo finche' non si tocca, poi i tempi
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,pl,q,sd=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);W,H=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (390,693)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,W,H);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);S=[]
    async def shot():
      f=f'/tmp/bv{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    await ev("([pl,q])=>{__cg.lang('it');__cg.setPl(pl);window.__god=1;window.__fkq=q;__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'agguato',z:4,n:1,alt:{k:'tempesta',z:5}},{k:'strada',z:0,n:2},{k:'boss',z:0,n:3}],0);__cg.rgPlayNow();document.getElementById('hud').hidden=false;window.__nosp=1}",[pl,q])
    await pg.mouse.move(W/2,H*.85);await pg.mouse.down()
    await ev("()=>{for(let i=0;i<4000&&!__cg.pb.on;i++)__cg.sim(1/60)}")
    # tempo di gioco (non di orologio: qui il disegno e' lento)
    a=await ev("()=>{let n=0;while(__cg.s==='play'&&__cg.pb.z<-45){__cg.sim(1/60);n++}return n/60}");await shot()
    a+=await ev("()=>{let n=0;while(__cg.s==='play'&&n<900){__cg.sim(1/60);n++}return n/60}");print('avvicinamento',round(a,1),'s stato',await ev("()=>[__cg.s,+__cg.pb.z.toFixed(1)]"))
    await pg.wait_for_timeout(900);await shot();z=await ev("()=>__cg.pb.z");await pg.mouse.move(W*.2,H*.85);await pg.mouse.up();await pg.wait_for_timeout(1200)
    print('fermo',await ev("()=>[__cg.s,__cg.pb.z]"),z)
    await pg.click('#pauseB');await pg.wait_for_timeout(300);print('pausa',await ev("()=>__cg.s"));await pg.click('#resB');await pg.wait_for_timeout(300);await pg.mouse.move(W/2,H*.4);await pg.mouse.down();await pg.wait_for_function("()=>__cg.s==='fork'",timeout=20000);await pg.mouse.up();await pg.wait_for_timeout(500);print('dopo la pausa',await ev("()=>__cg.s"))
    r=await pg.evaluate("s=>{const c=document.querySelector('#forkH .fk[data-s=\"'+s+'\"]').getBoundingClientRect();return[c.x+c.width/2,c.y+c.height/2,c.width,c.height]}",sd);print('casella',[round(x) for x in r]);await pg.mouse.click(r[0],r[1])
    print('toccato',await ev("()=>[__cg.s,__cg.pb.s]"));t=0
    for z in(-6,8,26,60,84):
      t+=await ev("z=>{let n=0;while(__cg.pb.on&&__cg.pb.z<z&&n<900){__cg.sim(1/60);n++}return n/60}",z);await pg.wait_for_timeout(250);await shot();print('z',z,'t',round(t,1),await ev("()=>[+__cg.rx.x.toFixed(1),__cg.s]"))
    await pg.wait_for_timeout(1500);print('schede chiuse',await ev("()=>document.getElementById('forkH').hidden"),'errs',er[:4]);await b.close()
  w=300;h=int(H*w/W);o=Image.new('RGB',(w*4,h*2))
  for i,f in enumerate(S):o.paste(Image.open(f).convert('RGB').resize((w,h),1),((i%4)*w,i//4*h))
  o.save(out,quality=88)
asyncio.run(main())
