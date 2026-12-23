# simulazione di corse complete col bot, senza disegno: python3 rgsim.py [corse] (PL pianeta, SK abilita' 0..1, GOD=1)
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 1;PL=os.environ.get('PL','0');SK=os.environ.get('SK','0.8');GOD=os.environ.get('GOD','0')
JS="""async([PL,SK,GOD])=>{const c=__cg,ev=[];const sl=ms=>new Promise(r=>setTimeout(r,ms));c.setPl(PL);window.__god=GOD;
 c.rgStart();const T0=performance.now();let g=0,t=0,sh=null;const snap=(l)=>{const r=c.rg;ev.push([l,Math.round(t),r.cyc+1,'hp'+r.hp,'co'+r.co,'tot'+(c.rsv.run||0),'k'+r.k,r.w.join('+'),(r.it||[]).length])};
 while(g++<1500){const s=c.s;if(s==='play'){if(PL===4)document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const r=c.rgStep(4,SK);t+=r[0];if(c.phase==='exit'&&c.ship==='land'){c.rgShip()}}
  else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro'){snap('via');c.rgPlayNow()}
  else if(s==='pick'){const L=c.rg.list,k=c.rg.kind;if(k==='bivio'){let i=L.findIndex(x=>x.startsWith(c.rg.w.length<2?'armeria':'santuario'));if(i<0)i=0;ev.push(['strada',L.join(' ')]);c.rgAuto(i)}else if(k==='armeria'){ev.push(['armi',L.join(' '),c.rg.co]);const ok=L.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0)c.rgLeave();else c.rgAuto(ok)}else c.rgAuto(Math.floor(Math.random()*L.length))}
  else if(s==='shop'){snap('sosta');c.rgHeal();document.getElementById('leaveB').click()}
  else if(s==='over'){snap('fine '+document.getElementById('oT').textContent+' '+document.getElementById('oDeath').textContent.slice(0,40));break}else{ev.push(['??',s]);break}
  if(g%8===0)await sl(0)}
 return ev}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1500)
    print('check',await pg.evaluate("()=>[__cg.rgCheck(),__cg.langCheck()]"))
    for i in range(N):
      for e in await pg.evaluate(JS,[int(PL),float(SK),int(GOD)]):print(e)
      print('---',errs[:4])
    await b.close()
asyncio.run(main())
