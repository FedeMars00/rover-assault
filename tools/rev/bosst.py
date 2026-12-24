# un boss alla volta col bot: durata e danni subiti divisi per attacco. PL lista, W arma, L livello, I indice boss (0..2)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""async([PL,W,LV,I,SK,N])=>{const c=__cg,out=[];c.setPl(PL);window.__god=0;for(let n=0;n<N;n++){c.rgStart();c.rgPlayNow();const L=I===0?['strada','boss','strada','boss']:I===1?['strada','boss','strada','boss','strada','boss']:['strada','boss'];c.ptSet(I===0?['strada','boss','strada','strada','strada','strada','strada','strada','boss']:I===1?['strada','strada','strada','strada','boss','strada','strada','boss']:['strada','strada','boss'],I===0?1:I===1?4:2);if(W)c.rgArm(W,LV);c.rgPlayNow();c.setBoss&&c.setBoss(I);
 let t=0,t0=0,dm={},h0,g=0,on=0;while(g++<9000){const s=c.s;if(s==='evo'){c.rgEvo();c.rgPlayNow();continue}if(s!=='play')break;c.vsSkip();c.rgFull();c.rgSet({hp:c.hpMax});h0=c.rg.hp;const q=c.pt.b;c.rgStep(.05,SK);t+=.05;if(q&&q[0]!=='enter'){if(!on){on=1;t0=t}const k=q[0]==='firma'?'FIRMA':q[3]||'-';const d=h0-c.rg.hp;if(d>0)dm[k]=(dm[k]||0)+d}if(on&&!c.pt.b)break;if(t>240)break}
 out.push(Math.round(t-t0)+'s danno '+Math.round(Object.values(dm).reduce((a,b)=>a+b,0))+' '+Object.entries(dm).sort((a,b)=>b[1]-a[1]).map(x=>x[0]+':'+Math.round(x[1])).join(' '));await new Promise(r=>setTimeout(r,0))}return out}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);await pg.wait_for_timeout(1000);await pg.evaluate("()=>{__cg.rkUlAll();for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0}")
    for PL in os.environ.get('PL','0,1,2,3,4').split(','):
      for w in os.environ.get('W','blaster:1,ventaglio:3').split(','):
        W,L=w.split(':')
        for I in os.environ.get('I','0').split(','):
          print(PL,w,'boss',int(I)+1,*(await pg.evaluate(JS,[int(PL),W if W!='blaster' else '',int(L),int(I),float(os.environ.get('SK','0.8')),int(sys.argv[1]) if len(sys.argv)>1 else 2])),sep='\n   ')
    await b.close()
asyncio.run(main())
