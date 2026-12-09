import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on("pageerror",lambda x:errs.append(str(x)))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1500)
    r=await ev("""()=>{const out=[];const es=['bullone','tracciante','colata','seme','masso','lapillo','cenere','meteora','zanna','gravita','scheggia','linfa','pungiglione','grandine','sporamadre','fuocodrago','frammento','abisso','grido','nota','lacrima','baccello','inchiostro','ferraglia','gemma'];
      for(const n of es){try{SND.es(n,0,-8)}catch(e){out.push(n+':'+e.message)}}
      for(let b=0;b<5;b++){SND.bossPl(b);for(const n of['bossShot','bossCall','bossCharge','bossRoar','bossRise','bossPhase','bossDie']){try{SND.ar(n,0,1)}catch(e){out.push(b+n+':'+e.message)}}}
      return out.join('|')||'ok'}""")
    await pg.wait_for_timeout(500);print(r,errs[:3],await ev("()=>JSON.stringify(SND._g())"))
    await b.close()
asyncio.run(main())
