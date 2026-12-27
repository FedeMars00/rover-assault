# la regia del suono dentro il gioco: ogni partitura parte senza errori, i volumi non saturano, le voci si liberano; poi il giro vero home -> volo -> strada
import asyncio,sys,json,re,os
sys.path.insert(0,'/home/claude/tools')
from h import *
A=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../audio.js')).read();i=A.index('const FLM={');N=re.findall(r'(?:^ |,|\]\],)([a-zA-Z_0-9]+):\[\[',A[i:A.index('\n};',i)],re.M)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(1200)
    await pg.mouse.click(195,400);await pg.wait_for_timeout(3500);print('contesto',await ev("()=>[SND._ctx?SND._ctx().state:'?',SND._kit&&SND._kit().q]"))
    bad=[];pk={}
    for n in N:
      ok=await ev("(n)=>SND.film(n,{p:1})",n);m=0
      if ok is not True:bad.append(n)
      if not n.startswith('e_'):
        for _ in range(6):await pg.wait_for_timeout(45);r=await ev("()=>SND._meter()");m=max(m,r[1] if r else 0)
        pk[n]=round(m,2)
    print(len(N),'partiture, non partite:',bad);print('picchi',pk);await pg.wait_for_timeout(5000)
    for k in('blaster','x'):pass
    await ev("()=>{for(const n of['bullone','seme','gravita','lamento'])SND.es(n,1,-10);SND.evo.start();SND.evo.clank(1);SND.evo.boom();SND.evo.done();SND.unlock();SND.mk('sold');SND.rg('take');SND.walls(true)}");await pg.wait_for_timeout(500)
    await ev("()=>__cg.menu()");await pg.wait_for_timeout(1500);await ev("()=>document.getElementById('hGo').click()")
    s=[]
    for _ in range(26):await pg.wait_for_timeout(300);s.append(await ev("()=>[__cg.s,SND._voci()]"))
    print('giro',' '.join(f'{a}:{n}' for a,n in s));await pg.wait_for_timeout(3000);print('voci alla fine',await ev("()=>SND._voci()"),'errori',er[:4]);await b.close()
asyncio.run(main())
