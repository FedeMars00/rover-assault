# Caldera (boss di Pyros), a fotogrammi esatti: cd.py out.png "attacco,attacco..." ; ogni attacco = 3 immagini (carica piena, esecuzione +T1, +T2)
# attacchi: - (riposo), gaze, scream, heart, volley, lanes, summon, file, nova, firma, morte. C=numero di boss gia' battuti (varianti), T="0.12,0.45", CAM="x,y,z,lx,ly,lz,fov" relativa al boss, FULL=1 schermo intero
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];ATKS=sys.argv[2].split(',');T=[float(x) for x in os.environ.get('T','0.12,0.45').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.god=true;__cg.dsN(3)}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(800);await pg.mouse.up()
    await ev("()=>{__cg.setCyc(%s);__cg.jump('arena')}"%os.environ.get('C','0'))
    for i in range(80):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    for i in range(80):
      await pg.wait_for_timeout(300)
      if await ev("()=>{const e=__cg.bsE;if(e)e.hp=e.hp0;return !!e&&e.bs.st!=='enter'}"): break
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bst,#sts,.dn%s{visibility:hidden!important}'%('' if os.environ.get('BAR') else ',#bossH'))
    await ev("()=>__cg.freeze(0)");cam=os.environ.get('CAM')
    shots=[]
    await ev("()=>{const e=__cg.bsE;e.hp=e.hp0}")
    async def snap():
      if cam: await ev("(a)=>{const e=__cg.bsE,x=e?e.x:0;window.__cam=[x+a[0],a[1],-16+a[2],x+a[3],a[4],-16+a[5],a[6]]}",[float(x) for x in cam.split(',')]);await ev("()=>{0}")
      await pg.wait_for_timeout(120);f='/tmp/cd_%d_%d.png'%(os.getpid(),len(shots))
      await pg.screenshot(path=f,**({} if os.environ.get('FULL') or cam else {'clip':{'x':25,'y':20,'width':340,'height':340}}));shots.append(f)
    sim=lambda s:ev("(n)=>{for(let i=0;i<n;i++)__cg.step();const e=__cg.bsE;if(e)e.hp=e.hp0*(e.bs.ph>1?.4:1)}",max(1,round(s*60)))
    async def until(js,mx=900,q=6):
      for i in range(mx//q):
        if await ev("()=>{const e=__cg.bsE,b=e&&e.bs;return !!(%s)}"%js): return True
        await ev("(q)=>{for(let i=0;i<q;i++)__cg.step();const e=__cg.bsE;if(e)e.hp=e.hp0*(e.bs.ph>1?.4:1)}",q)
      print('mai:',js);return False
    for a in ATKS:
      if a=='-':
        for k in range(3): await sim(1.1);await snap()
      elif a=='firma':
        await ev("()=>{const b=__cg.bsE.bs;b.q.length=0;b.ph=2;b.sgN=0;b.st='idle'}");await until("b.st==='firma'")
        for s in [float(x) for x in os.environ.get('TF','0.3,0.85,2.9,5.7,6.2,6.7,7.6,7.9,8.3').split(',')]:
          await until("b.ft>=%f"%s,900,1);print(s,await ev("()=>{const e=__cg.bsE,A=e.r.A,b=e.bs;return JSON.stringify([b.ft,b.dv,A.dep,A.fly,A.wf,A.lean,e.r.tor.position.y,e.m.position.y,e.m.visible,b.dup])}"));await snap()
        await until("b.st!=='firma'")
      elif a=='morte':
        await ev("()=>__cg.bossKill()")
        for s in (.12,.35,.4,.35,.25): await sim(s);await snap()
      else:
        await ev("(a)=>{const b=__cg.bsE.bs;b.q.length=0;b.nr=0;b.st='idle';b.cd=.05;b.forced=a;b.sgN=9}",a);await until("b.st==='tele'&&b.atk==='%s'"%a);await until("b.st==='tele'&&__cg.bsE.tchg>.86||b.st==='rec'");await snap()
        await until("b.st==='rec'");t0=0
        for t in T: await sim(t-t0);t0=t;await snap()
        await until("b.st==='idle'")
    ims=[Image.open(f) for f in shots];w,h=ims[0].size;c=int(os.environ.get('COL','6'));n=len(ims);S=Image.new('RGB',(w*min(c,n),h*((n+c-1)//c)))
    for i,m in enumerate(ims):S.paste(m,((i%c)*w,i//c*h))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())
