# simulazione di corse complete col bot, senza disegno: python3 rgsim.py [corse] (PL pianeta, RV rover, UL=1 tutto sbloccato, SK abilita' 0..1, GOD=1)
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 1;PL=os.environ.get('PL','0');SK=os.environ.get('SK','0.8');GOD=os.environ.get('GOD','0')
JS="""async([PL,SK,GOD,RV,UL])=>{const c=__cg,ev=[];const sl=ms=>new Promise(r=>setTimeout(r,ms));c.setPl(PL);window.__god=GOD;if(UL)c.rkUlAll();if(RV)c.rkWear(RV);const nu0=c.rk.nu;
 c.rgStart();const T0=performance.now();let TF='',g=0,t=0,sh=null,ls=null,lk='';const snap=(l)=>{const r=c.rg;ev.push([l,Math.round(t),r.cyc+1,'hp'+r.hp,'co'+r.co,'tot'+(c.rsv.run||0),'k'+r.k,r.w.join('+'),(r.it||[]).length,'inc'+(r.ne||0)])};
 while(g++<1500){const s=c.s;if(s==='play'){c.vsSkip();c.rgFull();const sf=c.sfida;if(sf!==ls){if(ls&&!sf)ev.push(['sfida',lk]);ls=sf}if(sf)lk=sf;const r=c.rgStep(4,SK);t+=r[0];if(c.phase==='exit'&&c.ship==='land'){c.rgShip()}}
  else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro'){snap('via');c.rgPlayNow()}
  else if(s==='pick'){const L=c.rg.list,k=c.rg.kind;if(k==='armeria'){ev.push(['armi',L.join(' '),c.rg.co]);const ok=L.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0)c.rgLeave();else c.rgAuto(ok)}else if(k==='patto'){const f=c.rg.hp>70;ev.push(['patto',L.join(' '),f]);if(f)c.rgAuto(0);else c.rgLeave()}else c.rgAuto(Math.floor(Math.random()*L.length))}
  else if(s==='shop'){TF=(c.rf.tf||[]).join('+');snap('sosta');c.rgHeal();document.getElementById('leaveB').click()}
  else if(s==='over'){snap('fine '+document.getElementById('oT').textContent+' '+document.getElementById('oDeath').textContent.slice(0,40));ev.push(['nuclei',c.rk.nu-nu0,'tf '+(TF||'-'),JSON.stringify(c.rk.ft),c.rk.arm.join(' ')]);break}else{ev.push(['??',s]);break}
  if(g%8===0)await sl(0)}
 if(g>=1500)ev.push(['BLOCCATO',c.s,c.phase,c.dbgSt&&c.dbgSt()]);
 return ev}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1500)
    print('check',await pg.evaluate("()=>[__cg.rgCheck(),__cg.langCheck()]"))
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")  # suoni spenti: nella simulazione veloce si accumulano e riempiono la memoria
    for i in range(N):
      for e in await pg.evaluate(JS,[int(PL),float(SK),int(GOD),os.environ.get('RV',''),int(os.environ.get('UL','0'))]):print(e)
      print('---',errs[:4])
    await b.close()
asyncio.run(main())
