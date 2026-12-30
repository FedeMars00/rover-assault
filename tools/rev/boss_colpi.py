"""ogni attacco di un boss con il rover fermo: istante e danno di ogni colpo. python3 boss_colpi.py pianeta attacco,attacco ; NR=prove. Un attacco che resta sempre [] non colpisce mai (le raffiche a ventaglio e i raggi possono mancare in qualche prova)"""
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
PL=int(sys.argv[1]);A=sys.argv[2].split(',')
GO="""p=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;const c=__cg;window.__noev=1;window.__god=1;c.setPl(p);let n=0;/* gli oggetti di partenza che parano o rinviano il colpo falserebbero l'esito: si ricomincia finche' un colpo di prova arriva */do{c.rgStart();c.rgPlayNow();c.freeze(0);window.__god=0;c.setSh(0);c.hpSet(90);c.hurtNow(4);window.__god=1}while(c.hp>=90&&n++<20);window.__it=c.rg.it.slice();c.jump('arena');
 const st=()=>c.sim(1/60);/* niente bossNow(): a boss gia' entrato lo elimina */for(let i=0;i<3600;i++){const q=c.bsL();if(q&&!q.iq&&q.st!=='enter')return i;st()}return -1}"""
ONE="""([a,x])=>{const c=__cg,st=()=>c.sim(1/60);let n=0,hits=0,tot=0;window.__god=1;c.bossAtk(a);let q,i=0;for(;i<900;i++){q=c.bsL();if(q&&q.atk===a&&q.st==='tele')break;st()}
 if(!(q&&q.atk===a))return 'non parte '+JSON.stringify(q);const X=x==null?(q.l&&q.l.length?q.l[0]:0):x;c.hitX(X);c.killAll&&0;window.__god=0;let last=9999;c.hpSet(9999);const T=[];
 for(i=0;i<420;i++){c.hitX(X);st();if(c.hp<last-.01){T.push([+(i/60).toFixed(2),+(last-c.hp).toFixed(1),(window.lastHitN||'')]);last=c.hp}q=c.bsL();if(!q||i>235)break}
 window.__god=1;c.hpSet(100);for(i=0;i<60;i++)st();return JSON.stringify({x:X,colpi:T.slice(0,9)})}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(800)
    print(await pg.evaluate(GO,PL))
    for a in A:
      for r in range(int(os.environ.get('NR','3'))):print(a,await pg.evaluate(ONE,[a,None if r==0 else [0,1.6,-1.6,3.2,-3.2,0.8,-0.8,2.4,-2.4][r%9]]),flush=True)
    print(er[:3]);await b.close()
asyncio.run(main())
