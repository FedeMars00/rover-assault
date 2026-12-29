"""per ogni pianeta e tipo di nemico: quota di triangoli che si dissolve (il resto sparisce subito), modelli costruiti, errori"""
import asyncio,sys,os
os.environ.setdefault('REPO','/home/claude/dev');os.environ['INIT']='';sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""async(pl)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg,sc=c.scn(),out=[];window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;window.__hold=1;c.setLvl('blaster',3);c.passo(20);
 for(const t of ['scarabeo','sciame','corazzato','torretta','bombarda']){c.killAll();c.passo(80);const pre=new Set();sc.traverse(o=>pre.add(o));let e;try{e=c.spawn(t,2.4,-9,{hp:1e6})}catch(x){out.push([t,'no '+x.message]);continue}c.passo(40);
  const roots=new Set();sc.children.forEach(o=>{if(!pre.has(o)&&o.userData&&o.userData.b)roots.add(o)});let std=0,al=0;for(const g of roots)g.traverse(m=>{if(!m.isMesh||!m.visible)return;const n=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3;al+=n;if(m.layers.mask!==1&&m.material.blending!==2)std+=n});out.push([t,roots.size,Math.round(al),al?+(std/al).toFixed(2):0])}
 return out}"""
async def main():
  async with async_playwright() as p:
    for pl in range(5):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(500);print(pl,await pg.evaluate(JS,pl),er[:2]);await b.close()
asyncio.run(main())
