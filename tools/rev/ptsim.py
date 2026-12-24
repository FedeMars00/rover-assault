# corse complete a tappe col bot, senza disegno. PL, SK, UL, RV, GOD; stampa il percorso, i tempi di ogni tappa e la durata dei boss
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 1;PL=os.environ.get('PL','0');SK=os.environ.get('SK','0.8');GOD=os.environ.get('GOD','0');Q=os.environ.get('Q','0')=='1'
JS="""async([PL,SK,GOD,RV,UL])=>{const c=__cg,ev=[];const sl=ms=>new Promise(r=>setTimeout(r,ms));c.setPl(PL);window.__god=GOD;if(UL)c.rkUlAll();if(RV)c.rkWear(RV);const nu0=c.rk.nu;
 c.rgStart();let t=0,g=0,last=-1,t0=0,bt=0,L=[],pk='',stuck=0,lt=-1;const P=c.pt.L.map(s=>s.k+(s.u?':'+s.u:'')+(s.alt?'|'+s.alt.k:'')+(s.sec?'*':'')).join(' ');
 const close=()=>{if(last>=0)L.push(pk+' '+Math.round(t-t0)+'s'+(bt?' (boss '+Math.round(bt)+'s)':''));t0=t;bt=0};
 while(g++<6000){const s=c.s;const q=c.pt;if(q&&s!=='over'&&(q.i!==last||q.k!==pk)){close();last=q.i;pk=q.k;L.push('['+Math.round(c.rg.hp)+'pv '+(c.rg.it||[]).length+'ogg]')}
  if(s==='play'){c.vsSkip();c.rgFull();const r=c.rgStep(1,SK);t+=r[0];if(q&&q.b&&q.b[0]!=='enter')bt+=r[0];if(t-t0>200){L.push('BLOCCO '+JSON.stringify(c.pt)+' '+c.ph+' '+c.blk);break}if(c.phase==='exit'&&c.ship==='land')c.rgShip()}
  else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro')c.rgPlayNow();
  else if(s==='pick'){const l=c.rg.list,k=c.rg.kind;if(k==='armeria'){const ok=l.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0)c.rgLeave();else c.rgAuto(ok)}else if(k==='patto'){if(c.rg.hp>70)c.rgAuto(0);else c.rgLeave()}else c.rgAuto(Math.floor(Math.random()*l.length))}
  else if(s==='shop'){c.rgHeal();document.getElementById('leaveB').click()}
  else if(s==='over')break;else{L.push('?? '+s);break}
  if(g%16===0)await sl(0)}
 close();const o=document.getElementById('oT').textContent;return{P,L:L.join(' > '),t:Math.round(t),o,d:document.getElementById('oDeath').textContent.slice(0,60),pc:(c.save||{}).bp,nu:c.rk.nu-nu0,g,w:o==='CORSA VINTA'||o==='RUN WON',s:c.s,it:(c.rg&&c.rg.it||[]).length}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack if hasattr(e,'stack') else e)[:500]))
    await pg.wait_for_timeout(1200)
    print('check',await pg.evaluate("()=>[__cg.rgCheck(),__cg.langCheck()]"))
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    W=0;TT=[];NU=[]
    for i in range(N):
      rv=(os.environ.get('RV') or 'telaio').split(',');rv=rv[i%len(rv)]
      r=await pg.evaluate(JS,[int(PL),float(SK),int(GOD),rv,int(os.environ.get('UL','0'))]);W+=r['w'];TT.append(r['t']);NU.append(r['nu'])
      r['w']=r['w'] and r['s']=='over'
      if not Q or r['s']!='over':print(r['P']);print(' ',r['L']);print('   NON FINITA' if r['s']!='over' else '',r['s'])
      print('  ',r['o'],r['t'],'s nuclei',r['nu'],r['d'],errs[:3]);errs.clear()
    print('PL',PL,'vinte',W,'/',N,'durata media',round(sum(TT)/N),'nuclei',NU);await b.close()
asyncio.run(main())
