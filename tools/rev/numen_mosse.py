# Le mosse nuove di Numen (8.15.0): fermo, giocate bene (atteso []), in movimento. Uso: python3 tools/rev/numen_mosse.py
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
s=open('/home/claude/rev/boss_colpi.py').read();i=s.index('GO="""');j=s.index('ONE="""');exec(s[i:j])
T="""([a,mode,hpf])=>{const c=__cg,st=()=>c.sim(1/60);window.__god=1;if(hpf)c.bossHp(hpf);for(let i=0;i<260;i++)st();let q,i=0;for(;i<2500;i++){q=c.bsL();const N=c.na();if(q&&q.st==='idle'&&!c.vfL().length&&!N.gt.length&&!N.ecl&&!N.eye)break;st()}c.bossAtk(a);i=0;for(;i<1500;i++){q=c.bsL();if(q&&q.atk===a&&q.st==='tele')break;st()}if(!(q&&q.atk===a))return 'non parte';
 window.__god=0;let last=9999,H=[],X=0,n=0;c.hpSet(9999);for(i=0;i<620;i++){const N=c.na();
  if(mode==='fermo')X=0;else if(mode==='giusto'){if(a==='ecl'&&N.ecl)X+=Math.max(-.12,Math.min(.12,N.ecl.x-X));else if(a==='ring'&&N.gt.length){const g=N.gt.filter(g=>g.z<.1).sort((p,q)=>q.z-p.z)[0];if(g)X+=Math.max(-.12,Math.min(.12,g.x1-X))}else if(a==='eye'&&N.eye&&!N.eye.op&&N.eye.t>.25&&N.eye.t<.75){const f=c.vfL().find(f=>!f.hit);const t=f?(f.x>0?f.x-1.6:f.x+1.6):X;X+=Math.max(-.12,Math.min(.12,t-X))}}
  else if(mode==='muovi')X=Math.sin(i*.06)*2.4;c.hitX(X);st();if(c.hp<last-.01){H.push([+(i/60).toFixed(2),+(last-c.hp).toFixed(1)]);last=c.hp}q=c.bsL();if(i>60&&q&&q.st==='idle')break}
 window.__god=1;c.hpSet(100);return JSON.stringify(H)}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(800);print(await pg.evaluate(GO,4))
    for hp in (0,.4,.4):
      for a in ('ecl','eye','ring'):
        for m in ('fermo','giusto','muovi'):print(hp,a,m,await pg.evaluate(T,[a,m,hp]),flush=True)
    print(er[:3]);await b.close()
asyncio.run(main())
