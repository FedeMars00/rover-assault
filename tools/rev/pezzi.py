"""quali pezzi di boss, guardiani e creature passano dal disegno di gruppo e quali no: python3 pezzi.py"""
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
JS="""()=>{const out={};for(const e of __cg.ene){const L={};e.m.traverse(o=>{if(!o.isMesh&&!o.isPoints&&!o.isSprite)return;let p=o,v=1;while(p){if(!p.visible)v=0;p=p.parent}const m=o.material,g=o.geometry,t=(g.index?g.index.count:g.attributes.position.count)/3|0;const k=(v?'':'(nascosto) ')+(o.layers.mask!==1?'gruppo':'SOLO '+m.type.replace('Mesh','').replace('Material','')+(m.vertexColors?' vc':'')+(m.transparent?' trasp':'')+(m.blending===2?' add':'')+(o.isInstancedMesh?' inst':'')+(m.map?' map':'')+(m.onBeforeCompile.toString().length>40?' shader':'')+' '+(o.name||m.name||''));L[k]=L[k]||[0,0];L[k][0]++;L[k][1]+=t*(o.isInstancedMesh?o.count:1)});out[e.type]=L}return out}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));ev=pg.evaluate;await pg.wait_for_timeout(600)
    for pl in range(5):
      await ev("pl=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__noev=1;window.__god=1;c.setPl(pl);c.rgStart();c.ptSet(['strada','strada','boss'],2);c.rgPlayNow();window.__hold=1}",pl)
      for i in range(400):
        if await ev("()=>{const c=__cg;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}c.vsSkip&&c.vsSkip();c.passo(4);const q=c.pt&&c.pt.b;return q&&q[0]!=='enter'&&c.s==='play'?1:0}"):break
      r=await ev(JS);await ev("pl=>{const c=__cg;c.killAll();for(const t of['mini'+pl,'caccia'+pl,'crate','rare','nucleo','lume','mini2b','mini4b'])try{c.spawn(t,0,-14,{})}catch(x){console.log(t,x)}c.passo(3)}",pl);r2=await ev(JS)
      for R in(r,r2):
        for t in R:
          print(pl,t)
          for k,v in R[t].items():print('    ',k,v)
    print(er[:3]);await b.close()
asyncio.run(main())
