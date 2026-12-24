# secondi per abbattere il boss con ogni arma da sola (Lv.3, invulnerabile, giro 1)
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""async([P,W])=>{const c=__cg;window.__god=1;c.setPl(P);c.rgStart();let g=0;while(c.s!=='play'&&g++<50)c.rgPlayNow();
 c.rgSet({cyc:0});if(W!=='blaster')c.rgArm(W,3);c.jump('arena');let t=0,ta=0,w=0;
 while(g++<2500){if(!w&&t>150)break;const s=c.s;if(s==='play'){c.vsSkip();const bs=(c.dbgSt().en||[]).some(e=>/^boss/.test(e[0]));const r=c.rgStep(4,.8);t+=r[0];if(bs){ta+=r[0];w=1}else if(w)break;if(ta>150)break}else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro')c.rgPlayNow();else{return [W,'stato '+s,ta]}if(g%10===0)await new Promise(r=>setTimeout(r,0))}
 if(!w)return [W,'g'+g,t,JSON.stringify(c.dbgSt()),c.phase,c.s,c.rg.w.join('+')];return [W,Math.round(ta),w,c.rg.w.join('+')]}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.rkUlAll()}")
    print(await pg.evaluate("()=>Object.keys(__cg).filter(k=>/^rg|give|wear|arm/i.test(k)).join(' ')"))
    if len(sys.argv)>2:
      for P in map(int,sys.argv[1].split(',')):
        for W in sys.argv[2].split(','):print(P,await pg.evaluate(JS,[P,W]),flush=True)
    await b.close()
asyncio.run(main())
