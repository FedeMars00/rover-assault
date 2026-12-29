"""danno in 10 s su bersagli fermi molto resistenti, stesso caso: REPO=cartella C=arma:z/z:bivi,... python3 danno_colpi.py"""
import asyncio,sys,os
os.environ['INIT']="let _s=777;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};"
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""([w,zs,dr,fk])=>{const c=__cg;c.killAll();c.passo(90);c.setLvl(w,fk?10:6);if(fk)c.fk(w,+fk[0],+fk[1]);if(dr)c.rgGive('drone',1);for(const z of zs)c.spawn('torretta',0,z,{hold:z});c.enHp(1e6);const L=c.ene.filter(e=>!e.d.crate);let d=0;for(let i=0;i<600;i++){c.rgSet({x:0});L.forEach((e,k)=>{e.z=zs[k];e.x=dr?-1.15:0;e.kb=0;e.inv=0;e.stn=0;e.vx=0});c.passo(1)}for(const e of L)d+=1e6-e.hp;return Math.round(d)}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(700)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;window.__god=1;window.__noev=1;window.__nosp=1;__cg.setPl(0);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__hold=1;__cg.passo(150)}")
    for q in os.environ.get('C','gatling:-10,aculei:-10,perforante:-10,ventaglio:-5,ricerca:-10,sonico:-10').split(','):
      w,z,fk=(q.split(':')+[''])[:3];print(w,z,fk,await pg.evaluate(JS,[w,[int(v) for v in z.split('/')],0,fk]))
    print(er[:2]);await b.close()
asyncio.run(main())
