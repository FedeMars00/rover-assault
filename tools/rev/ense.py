# un nemico comune da vicino, in piu' pose: python3 ense.py out.jpg pianeta tipo [raggio] [alzata]  (tipo = ruolo o creatura speciale); ENV POSA='{"os":"lock"}' = campi in piu' nella posa carica; WARN=1 lascia il segnale rosso
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(sys.argv[2]);TT=sys.argv[3].split(',');RR=[float(x) for x in (sys.argv[4] if len(sys.argv)>4 else '4').split(',')];YY=[float(x) for x in (sys.argv[5] if len(sys.argv)>5 else '.5').split(',')];S=480
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,560,996);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("(p)=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(p);window.__god=1;__cg.rgStart();window.__still=1;window.__nosp=1;__cg.rgPlayNow();document.getElementById('hud').style.display='none'}",PL)
    out=Image.new('RGB',(S*4,S*len(TT)))
    for i,t in enumerate(TT):
      r=RR[i%len(RR)];Y=YY[i%len(YY)]
      await ev("t=>{__cg.killAll();__cg.freeze(1);__cg.spawn(t,0,-12);window.__nowarn=1}",t);await pg.wait_for_timeout(500);await ev("()=>__cg.freeze(0)")
      for k,(o,n) in enumerate([({'chg':0,'tchg':0},25),({'chg':0,'tchg':0},20),(dict({'chg':1,'tchg':1},**json.loads(os.environ.get('POSA','{}'))),30),({'chg':0,'tchg':0},34)]):
        q=await ev("([o,n])=>{const e=__cg.ene[__cg.ene.length-1];e.m.visible=true;return __cg.enPose(o,n)||(()=>{for(let i=0;i<n;i++){Object.assign(e,o);__cg.bxPose(e,.016)}return[e.m.position.x,e.m.position.y,e.m.position.z]})()}",[o,n]);x,y,z=q
        a=[.62,-.62,.15,0][k];import math
        cam=[x+r*1.2*math.sin(a),y+Y+r*.36,z+r*1.2*math.cos(a),x,y+Y,z,36] if k<3 else [x+.2,y+6.6,z+8.4,x,y+Y*.6,z,30]
        await ev("c=>{window.__cam=c}",cam);await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/_e%d.png'%os.getpid(),clip={'x':0,'y':218,'width':560,'height':560});out.paste(Image.open('/tmp/_e%d.png'%os.getpid()).convert('RGB').resize((S,S),Image.LANCZOS),(k*S,i*S))
    out.save(sys.argv[1],quality=90);print('errs',errs);await b.close()
asyncio.run(main())
