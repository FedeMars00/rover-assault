# quante volte, prima del PRIMO boss, si e' avuta una scelta (arma, oggetto). python3 offerta.py N pianeti. Il bot non cerca gli archi: conta anche quante volte l'arco dell'armeria e' comparso
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]);PLS=[int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '0').split(',')]
JS="""async([PL,NOV])=>{const c=__cg;c.setPl(PL);window.__god=1;c.rgStart();if(NOV)c.novNew&&c.novNew();let g=0,arc=0,t=0,scr=0,pre=0;const L=c.pt.L.map(s=>s.k),b=L.indexOf('boss');
 while(g++<900){const s=c.s,q=c.pt;if(q&&q.k==='boss')break;
  if(s==='play'){c.rgFull();const st=c.rgStep(.5,.8);t+=st[0];if(c.arcs.some(a=>a[0]==='armeria'))arc=1;if(c.phase==='exit'&&c.ship==='land')c.rgShip()}
  else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro')c.rgPlayNow();
  else if(s==='pick'){scr++;const l=c.rg.list,k=c.rg.kind;if(k==='armeria'){const ok=l.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0){pre=1;c.rgLeave()}else c.rgAuto(ok)}else if(k==='patto')c.rgLeave();else c.rgAuto(0)}
  else if(s==='shop'){scr++;document.getElementById('leaveB').click()}else break;
  if(g%20===0)await new Promise(r=>setTimeout(r,0))}
 const w=c.rg.w.filter(x=>!/^(blaster|drone)/.test(x)).length;return{b,arc,scr,w,it:(c.rg.it||[]).length,t,pre,s:c.s,p:L.slice(0,b+1).join(' ')}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    for pl in PLS:
      R=[await pg.evaluate(JS,[pl,0]) for _ in range(N)]
      f=lambda k:round(100*sum(1 for r in R if k(r))/N)
      print('PL',pl,'arco armeria',f(lambda r:r['arc']),'% | almeno una scelta',f(lambda r:r['scr']),'% | arma o oggetto al boss',f(lambda r:r['w'] or r['it']),'% | niente soldi',f(lambda r:r['pre']),'% | secondi prima del boss',round(sum(r['t'] for r in R)/N),'min',round(min(r['t'] for r in R)),'| posizione boss',sorted(r['b'] for r in R)[0],sorted(r['b'] for r in R)[-1],set(r['s'] for r in R))
      if os.environ.get('V'):[print('  ',r) for r in R]
    print('errs',er[:3]);await b.close()
asyncio.run(main())
