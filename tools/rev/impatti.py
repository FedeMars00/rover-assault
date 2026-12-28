# per ogni boss e mossa di corsia: rover fermo a .72 dal centro della corsia segnata (dentro) e a .88 (fuori, verso una corsia libera): il danno deve scattare solo nel primo caso.
# Il tempo del gioco e' fermo e avanza a passi di 1/60 s: l'esito non dipende dalla velocita' del rendering
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
M={0:['lanes','burrow'],1:['beam','lanes'],2:['whip'],3:['lanes','gaze']}
GO="""p=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;const c=__cg;window.__noev=1;window.__god=1;c.setPl(p);let n=0;/* gli oggetti di partenza che parano o rinviano il colpo falserebbero l'esito: si ricomincia finche' un colpo di prova arriva */do{c.rgStart();c.rgPlayNow();c.freeze(0);window.__god=0;c.setSh(0);c.hpSet(90);c.hurtNow(4);window.__god=1}while(c.hp>=90&&n++<20);window.__it=c.rg.it.slice();c.jump('arena');
 const st=()=>c.sim(1/60);/* niente bossNow(): a boss gia' entrato lo elimina */for(let i=0;i<3600;i++){const q=c.bsL();if(q&&!q.iq&&q.st!=='enter')return i;st()}return -1}"""
ONE="""([a,off])=>{const c=__cg,st=()=>c.sim(1/60);for(let tr=0;tr<12;tr++){window.__god=1;c.bossAtk(a);let q,i=0;for(;i<300;i++){q=c.bsL();if(q&&q.atk===a&&q.st==='tele')break;st()}
  let X=null;if(q&&q.atk===a&&q.st==='tele'){if(a==='gaze'){for(i=0;i<300;i++){q=c.bsL();if(q.st!=='tele'||q.c>=.8)break;c.hitX(0);st()}q=c.bsL();X=q.gz+off}
   else for(const x of q.l)for(const s of[1,-1])if(Math.abs(x+s*off)<=3.5&&!q.l.some(y=>Math.abs(x+s*1.6-y)<.1))X=x+s*off}
  if(X==null){for(i=0;i<120;i++)st();continue}
  window.__god=0;c.hpSet(9999);let mn=9999;for(i=0;i<400;i++){c.hitX(X);st();mn=Math.min(mn,c.hp);q=c.bsL();if(!q||q.st==='idle')break}window.__god=1;c.hpSet(100);for(i=0;i<40;i++)st();return +(9999-mn).toFixed(1)}return null}"""
async def main():
  ok=n=0
  async with async_playwright() as p:
    for pl in M:
      b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(800)
      if await pg.evaluate(GO,pl)<0:print('NO  boss',pl,'non parte')
      for a in M[pl]:
        for off in(.72,.88):
          d=await pg.evaluate(ONE,[a,off]);n+=1;g=d is not None and (d>0)==(off==.72);ok+=g;print('OK ' if g else 'NO ',pl,await pg.evaluate('()=>window.__it.join()'),a,off,'nessuna corsia adatta' if d is None else 'danno %s'%d if d else 'niente',flush=True)
      if er:print('errori',er[:2])
      await b.close()
  print(f'{ok} su {n}')
asyncio.run(main())
