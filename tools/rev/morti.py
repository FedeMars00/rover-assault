"""casse, nuclei, creature e guardiani che muoiono, un modello per riga: python3 morti.py out.jpg pianeta tipi passi"""
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
A=sys.argv
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));ev=pg.evaluate;await pg.wait_for_timeout(700);W=[]
    await ev("""pl=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl('blaster',10);window.__up=1;window.__hold=1;c.passo(150)}""",int(A[2]))
    for t in A[3].split(','):
      if t[:4] in('cacc','mini'):
        await ev("([pl,k])=>{const c=__cg;c.setPl(pl);window.__nosp=0;window.__up=0;c.rgStart();c.setLvl('blaster',10);c.rgPlayNow();const L=[];for(let i=0;i<6;i++)L.push({k:i===2?k:i===5?'boss':'strada',z:0,n:i});c.ptSet(L,2);c.rgPlayNow()}",[int(A[2]),t[:-1]])
        for i in range(500):
          if await ev("()=>{__cg.stepFire(1/60);__cg.passo(3);const e=__cg.ene.find(e=>!e.dead&&e.d.mid);return e&&e.fs&&e.fs!=='in'&&!e.inv?1:0}"):break
        print(t,i);await ev("()=>{window.__up=1}")
      else:await ev("t=>{const c=__cg;c.killAll();c.passo(70);window.__up=1;if(t==='crate'||t==='rare'||t==='nucleo'||t==='lume'){c.spawn(t,-1.6,-8,{});c.spawn(t,1.6,-13,{})}else c.spawn(t,0,-13,{y:0});c.passo(10)}",t)
      n=0;S=[]
      for q in [int(v) for v in A[4].split(',')]:
        if n==0 and q>0:await ev("()=>{for(const e of [...__cg.ene])if(!e.dead){e.inv=false;__cg.uccidi(e)}}")
        while n<q:await ev("()=>__cg.passo(1)");n+=1
        f=f'/tmp/mo{os.getpid()}.png';await pg.screenshot(path=f);S.append(Image.open(f).convert('RGB'))
      W.append(S)
    print(er[:3]);await b.close()
  w,h=W[0][0].size;c=(int(w*.05),int(h*.2),int(w*.95),int(h*.74));cw,ch=c[2]-c[0],c[3]-c[1];o=Image.new('RGB',(cw*len(W[0]),ch*len(W)))
  for j,S in enumerate(W):
    for i,x in enumerate(S):o.paste(x.crop(c),(i*cw,j*ch))
  k=min(1,2300/o.width);o.resize((int(o.width*k),int(o.height*k))).save(A[1],quality=88)
asyncio.run(main())
