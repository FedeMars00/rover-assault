# acquisti da Zarko e al casino', gioco chiuso al bancone, ripresa: cio' che si aveva deve ritrovarsi. REPO=cartella del gioco
import asyncio,sys,json,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'/home/claude/tools')
from h import *
from stile import SETUP
START="""(cz)=>{const c=__cg;window.__god=1;window.__cz=cz;c.rkUlAll();c.setPl(0);c.rgStart();c.rgPlayNow();c.ptSet(['strada','mini','zarko','strada','mini','strada','boss'],1,false);c.rgPlayNow();c.ptSet(c.pt.L.map(s=>s.k),2,false);c.rgPlayNow();c.rgSet({coins:90000,hp:30});c.czDust(5000);return c.s}"""
OP="()=>{const c=__cg;c.rgStep(.3,1);if(c.ship==='land')c.rgShip();return c.s}"
# stato in memoria e stato del punto di ripresa
CMP="""()=>{const c=__cg,r=__sv().rs,g=c.rg,bad=[];const eq=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))bad.push(n+': '+JSON.stringify(a)+' salvato '+JSON.stringify(b))};
 eq('essenze',g.co,r.co);eq('vita',g.hp,r.hp);eq('oggetti',g.it,r.run.it);eq('armi',g.w,Object.keys(r.w).map(k=>k+r.w[k].lvl));return bad}"""
BUY="""(k)=>{const c=__cg,q=s=>document.getElementById(s);for(let n=0;n<150;n++){c.rgSet({coins:90000});const L=[...document.querySelectorAll('#shop .zcl')];
  for(const e of L){if(e.classList.contains('done'))continue;const i=c.shopL[+e.dataset.i];if((i.k==='boost'||i.k==='gadget'?i.id:i.k)===k){e.click();const a=c.rg.co;q('zBuy').click();return c.rg.co!==a||i.done?i.name:'NON COMPRATO '+i.name}}
  if(!q('zBk').hidden)q('zBk').click();q('rrB').click()}return 0}"""
AFT="()=>{const c=__cg,g=c.rg,r=__sv().rs;return {tappa:c.pt.i,hp:g.hp,co:g.co,it:g.it,w:g.w,scudo:c.rug[2],attivi:Object.keys(r.zb),chiavi:r.keys}}"
async def resume(pg):
  await pg.reload();await pg.wait_for_timeout(1500);await pg.evaluate(SETUP)
  await pg.evaluate("()=>{window.__god=1;window.__nosp=1;document.getElementById('hGo').click()}")
  for i in range(90):
    await pg.wait_for_timeout(700);st=await pg.evaluate("()=>__cg.s")
    if st in('intro','play','wait','count'):break
    if i%4==3:await pg.mouse.click(100,150)
  return await pg.evaluate(AFT)
async def main():
  async with async_playwright() as p:
    for cz in ('','bj'):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.evaluate(SETUP);await pg.evaluate(START,cz or 0)
      for _ in range(80):
        if await pg.evaluate(OP)=='shop':break
      print('== '+('casino' if cz else 'negozio'),await pg.evaluate("()=>[__cg.s,__cg.cz.on]"),flush=True)
      if not cz:
        for k in ('heal','weapon','item','chiave','scudo','over','box','reroll'):
          if k=='reroll':r=await pg.evaluate("()=>{document.getElementById('rrB').click();return 'cambio merce'}")
          else:r=await pg.evaluate(BUY,k)
          print(k,r,'| differenze:',await pg.evaluate(CMP),flush=True)
          for _ in range(40):
            if await pg.evaluate("()=>__cg.s")=='shop':break
            await pg.evaluate("()=>{if(__cg.s==='evo')__cg.rgEvo();document.querySelector('#evo:not([hidden]) .btn')?.click()}");await pg.wait_for_timeout(300)
        print('prima ',await pg.evaluate("()=>{const g=__cg.rg;return [g.hp,g.co,g.it,g.w]}"));print('ripresa',await resume(pg),flush=True)
      else:
        for k in ('scudo','over','heal'):
          ds=await pg.evaluate("(k)=>{const c=__cg;c.rgSet({hp:30});c.czAct('shop');const a=__cg.cz.ds0=JSON.parse(document.getElementById('sD').textContent.replace(/\D/g,''));c.czAct('$'+k);return [a,__sv().ds,c.rg.hp]}",k)
          print(k,'polvere prima e dopo, vita',ds,'ripresa',await resume(pg),flush=True)
          await pg.evaluate(START,cz)
          for _ in range(80):
            if await pg.evaluate(OP)=='shop':break
      print('errori',er);await b.close()
if __name__=='__main__':asyncio.run(main())
