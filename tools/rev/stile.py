# punti stile (SV.br), segno del colpo alla ripresa e contatori dei premi. Boss abbattuti col comando di debug. REPO=cartella del gioco (progressione normale)
import asyncio,sys,json,os
sys.path.insert(0,'/home/claude/tools')
from h import *
SETUP="""()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;
 window.__sv=()=>{for(const k of Object.keys(localStorage)){try{const o=JSON.parse(localStorage[k]);if(o&&o.br)return o}catch(e){}}return null};
 window.__toBoss=()=>{const c=__cg;let g=0;window.__god=1;while(g++<3000&&!(c.ph==='arena:1'&&c.pt.b)){if(c.s!=='play')c.rgPlayNow();c.sim(.05)}return c.ph};
 window.__win=(pl,hit)=>{const c=__cg;let g=0;__toBoss();if(hit){/* l'oggetto di partenza e' a caso e puo' parare: si insiste finche' la vita cala */window.__god=0;c.setSh(0);c.rg.it.length=0;/* Debito e simili fanno pagare il colpo in altro modo */const h=c.hp;let k=0;while(c.hp>=h&&k++<12){c.hurtNow(4);c.setSh(0)}window.__god=1;if(c.hp>=h)return false}c.bossKill();while(c.s==='play'&&g++<400&&!((__sv().imp||{})[pl]&&g>200))c.sim(.05);return true}}"""
RUN="([pl,hit])=>{const c=__cg;c.setPl(pl);let asc,n=0;/* se l'oggetto di partenza para il colpo si ricomincia con un altro */do{c.rgStart();c.ptNew();asc=/imptrue/.test(c.pls);c.ptSet(['strada','boss'],1,asc)}while(!__win(pl,hit)&&n++<8);return [asc?'ascesa':'normale',hit?'colpito':'pulita',Object.keys(__sv().br).sort().join()]}"
ok=[];
def chk(n,a,b):ok.append(a==b);print('OK ' if a==b else 'NO ',n,a,'' if a==b else 'atteso '+str(b),flush=True)
async def fresh(p,sv):
  b,pg=await page_ctx(p,200,356);await pg.evaluate("o=>{__cg.cpSet(Object.assign({planets:5,imp:{},ascW:{},br:{},tut:2},o))}",sv);await re(pg);return b,pg
async def re(pg):
  await pg.wait_for_timeout(300);await pg.reload();await pg.wait_for_timeout(1500);await pg.evaluate(SETUP)
async def go(pg):
  await pg.evaluate("()=>{window.__god=1;document.getElementById('hGo').click()}");await land(pg)
async def land(pg):
  for i in range(120):
    await pg.wait_for_timeout(700)
    if await pg.evaluate("()=>__cg.s") in('intro','play','wait','count'):return
    if i%4==3:await pg.mouse.click(100,150)
async def main():
  async with async_playwright() as p:
    for pl in range(5):
      b,pg=await fresh(p,{});r=[]
      for hit in(1,1,0):r.append((await pg.evaluate(RUN,[pl,hit]))[::2]);await re(pg)
      chk(f'pianeta {pl}: normale colpito, asceso colpito, asceso pulito',r,[['normale',''],['ascesa',''],['ascesa',f'a{pl},b{pl}']]);await b.close()
    b,pg=await fresh(p,{});chk('prima vittoria pulita',(await pg.evaluate(RUN,[0,0]))[2],'b0');await b.close()
    b,pg=await fresh(p,{'imp':{'0':1,'1':1,'2':1},'ascW':{'0':1,'1':1},'br':{'a0':1,'b2':1}})
    chk('vecchio salvataggio',await pg.evaluate("()=>{__cg.cpSet({});return Object.keys(__sv().br).sort().join()}"),'a0,b0,b2');await b.close()
    b,pg=await fresh(p,{})
    await pg.evaluate("()=>{const c=__cg;c.setPl(0);c.rgStart();c.ptSet(['strada','boss'],1,false);__toBoss();window.__god=0;for(let k=0,h=c.hp;c.hp>=h&&k<12;k++){c.setSh(0);c.hurtNow(4)}window.__god=1;if(c.cx){c.cx.h=5;c.cx.w=2}document.getElementById('quitB').click()}")
    await go(pg);chk('ripresa: contatori',await pg.evaluate("()=>[__cg.pt.i,__cg.cx.h,__cg.cx.w]"),[1,0,-1])
    await pg.evaluate("()=>{__cg.rgPlayNow();__win(0,0)}");chk('ripresa nella stessa sessione, poi pulita',await pg.evaluate("()=>Object.keys(__sv().br).join()"),'b0');await b.close()
    b,pg=await fresh(p,{});chk('nuova corsa: contatori',await pg.evaluate("()=>{const c=__cg;c.cx.h=5;c.cx.w=2;c.setPl(0);c.rgStart();return[c.cx.h,c.cx.w]}"),[0,-1])
    await pg.evaluate("()=>{const c=__cg;c.ptSet(['strada','boss'],1,false);__win(0,0);c.cx.h=5;c.cx.w=2}")
    for _ in range(80):
      if await pg.evaluate("()=>{const c=__cg;if(c.s==='pick')c.rgPick?c.rgPick():0;if(c.s==='play')c.sim(.3);return c.s!=='play'&&c.s!=='pick'}"):break
      await pg.wait_for_timeout(60)
    await land(pg);chk('cambio pianeta: contatori',await pg.evaluate("()=>[(__sv().rs||{}).pl,__cg.cx.h,__cg.cx.w]"),[1,0,-1]);await b.close()
    # danni nel tempo (veleno, senza colpi diretti): [vita persa, colpi per i traguardi, colpi per il patto, punti]
    DOT="""([boss,sh])=>{const c=__cg;c.cpSet({br:{},imp:{}});c.setPl(0);c.rgStart();c.freeze(0);c.ptSet(['strada','boss'],boss?1:0,false);c.setSh(0);
     if(boss){__toBoss();for(let i=0;i<900&&c.bsL().st==='enter';i++)c.sim(1/60)}else{window.__god=1;window.__nosp=1;c.rgPlayNow();c.killAll();c.sim(.2)}
     c.setSh(sh);const a=c.hp,q=c.arW[4][0],h=c.rs.ht||0;window.__god=0;for(let n=0;n<60;n++){if(n%20===0)c.stato('acido',4);c.sim(1/60)}const o=[c.hp<a,c.arW[4][0]-q>0,(c.rs.ht||0)-h];window.__god=1;
     if(boss){c.bossKill();for(let i=0;i<20;i++)c.sim(.05);o.push(Object.keys(__sv().br).join())}else{c.rkStage();o.push('tappe pulite '+c.arW[4][1])}window.__nosp=0;return o}"""
    b,pg=await fresh(p,{})
    chk('veleno contro il boss',await pg.evaluate(DOT,[1,0]),[True,True,0,''])
    chk('veleno assorbito dallo scudo',await pg.evaluate(DOT,[1,50]),[False,False,0,'b0'])
    chk('veleno in strada',await pg.evaluate(DOT,[0,0]),[True,True,0,'tappe pulite 0']);chk('strada con lo scudo',await pg.evaluate(DOT,[0,50]),[False,False,0,'tappe pulite 1']);await b.close()
    print(f'{sum(ok)} su {len(ok)}')
if __name__=='__main__':asyncio.run(main())
