"""rotazione e finestra ridimensionata durante la corsa e nella mappa: area di gioco, disegno, sterzo. python3 ruota.py"""
import asyncio,sys,os
os.environ.setdefault('REPO','/home/claude/dev');os.environ['MOB']='1';os.environ['SAFE']='24,20';sys.path.insert(0,'/home/claude/tools')
from h import *
Q="()=>{const c=document.getElementById('c').getBoundingClientRect(),a=document.getElementById('app').getBoundingClientRect(),v=__cg.vista();return{c:[c.x,c.y,c.width,c.height].map(Math.round),a:[a.x,a.y,a.width,a.height].map(Math.round),v,s:__cg.s}}"
async def main():
  ko=0
  async with async_playwright() as p:
    b,pg=await page_ctx(p,600,800);er=[];pg.on('pageerror',lambda e:er.append(str(e)));ev=pg.evaluate;W=pg.wait_for_timeout;await W(900)
    await ev("()=>{const c=__cg;window.__god=1;window.__noev=1;c.setPl(0);c.vs0();c.rgStart();c.setLvl('blaster',10);c.rgPlayNow();c.passo(1)}")
    rif=None
    for w,h in((600,800),(800,600),(393,852),(320,900),(375,667),(1000,500),(600,800)):
      await pg.set_viewport_size({'width':w,'height':h});await W(300);await ev("()=>{for(let i=0;i<90;i++)__cg.passo(1)}");r=await ev(Q);a=r['a'];v=r['v']
      q=a[2]/a[3];att=min(.75,max(.42,w/h));bad=[]
      if abs(q-att)>.01:bad.append('proporzioni')
      if a!=r['c'] or a[0]<0 or a[1]<0 or a[2]>w+1 or a[3]>h+1:bad.append('fuori schermo')
      # la strada davanti al rover deve occupare sempre lo stesso riquadro 9:16
      k=[round(x,3) for x in v['q']];rif=rif or k
      if max(abs(x-y) for x,y in zip(k,rif))>.02:bad.append(('inquadratura',k,rif))
      print('KO' if bad else 'ok',(w,h),a,k,v['px'],bad);ko+=len(bad)
    print('errori',er[:3]);await b.close()
  print('TUTTO OK' if not ko and not er else 'DA RIVEDERE')
asyncio.run(main())
