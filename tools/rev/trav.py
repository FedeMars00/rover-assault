# traversata 4.0.0 col bot, senza disegno: python3 trav.py N SK [PL]. Con PL solo quel pianeta (arma del pianeta prima al Lv.1); senza, corse intere dal primo pianeta
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]);SK=float(sys.argv[2]);PL=int(sys.argv[3]) if len(sys.argv)>3 else -1
JS="""async([PL,SK,UL,nu])=>{const c=__cg,sl=()=>new Promise(r=>setTimeout(r,0));if(UL)c.rkUlAll();const legs=[],W=['ventaglio','aculei','ricerca','fulmine','criogeno','acido','perforante','mortaio'];let pl=PL<0?0:PL,go=1;
 window.__tr=PL<0?1:0;if(nu!=null)c.rkSet({nu});
 while(go){let sv=0,cad=0;if(PL>=0){c.setPl(PL);c.rkSet({rs:null,tr:null,kw:PL?{id:W[Math.floor(Math.random()*W.length)],l:5,it:[],co:0,pl:PL-1,to:PL}:null})}
  c.rgStart();pl=c.tr.pl;let t=0,g=0,bl='',last=-1,t0=0,P=c.pt.L.map(s=>s.k+(s.alt?'|'+s.alt.k:'')).join(' '),wl='',it=0;
  while(g++<5000){const s=c.s,q=c.pt;if(q&&q.i!==last){last=q.i;t0=t}
   if(s==='play'){c.vsSkip();c.rgFull();const r=c.rgStep(1,SK);t+=r[0];if(q&&q.k==='boss'){wl=(c.rg.w||[]).join();it=(c.rg.it||[]).length}if(t-t0>220){bl='BLOCCO '+q.k;break}if(c.phase==='exit'&&c.ship==='land')c.rgShip()}
   else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro')c.rgPlayNow();
   else if(s==='pick'){const l=c.rg.list,k=c.rg.kind;if(k==='stiva'){sv++;const n0=c.tr.nu;c.rgAuto(0);await new Promise(r=>setTimeout(r,480));if(c.tr.nu===n0)document.getElementById('pkX').click();await new Promise(r=>setTimeout(r,30))}else if(k==='armeria'){const ok=l.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0)c.rgLeave();else c.rgAuto(ok)}else if(k==='patto'){if(c.rg.hp>70)c.rgAuto(0);else c.rgLeave()}else c.rgAuto(Math.floor(Math.random()*l.length))}
   else if(s==='shop'){c.rgHeal();document.getElementById('leaveB').click()}
   else if(s==='over')break;else{bl='?? '+s;break}
   if(g%16===0)await sl()}
  const won=/SUPERATO|CLEARED|VINTA|WON/.test(document.getElementById('oT').textContent)&&c.s==='over';legs.push({pl,won,t:Math.round(t),P,wl,it,bl,sv,hp:c.rg.hp,cad:!!c.tr.cad});go=PL<0&&won&&!!c.tr.tr&&!bl}
 return legs}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack if hasattr(e,'stack') else e)[:400]));await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    st={}
    for i in range(N):
      L=await pg.evaluate(JS,[PL,SK,int(os.environ.get('UL','1')),int(os.environ['NU']) if 'NU' in os.environ else None])
      for r in L:
        a=st.setdefault(r['pl'],[0,0,0,0]);a[0]+=1;a[1]+=r['won'];a[2]+=r['t'];a[3]+=r['sv']
        if os.environ.get('V') or r['bl'] or errs:print(r,errs[:2],flush=True);errs.clear()
      if PL<0:print('corsa',i+1,'pianeti superati',sum(r['won'] for r in L),'tempo',sum(r['t'] for r in L),flush=True)
    for k,a in sorted(st.items()):print('pianeta',k+1,'superato',a[1],'/',a[0],'tempo medio',round(a[2]/a[0]),'stive',a[3]);
    await b.close()
asyncio.run(main())
