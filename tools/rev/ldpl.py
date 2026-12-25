# apre il gioco da zero su ogni pianeta e ne costruisce tutte le zone (geometrie mancanti = errore): python3 ldpl.py
import asyncio,sys,json,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    for pl in range(5):
      b,pg=await page_ctx(p,200,356);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
      s=await pg.evaluate("()=>{__cg.setPl(0);__cg.rgStart();return localStorage.getItem('cingolo_save_v1')}");j=json.loads(s);j['planet']=pl;j['here']=pl;j['planets']=5;j['rs']=None
      await pg.add_init_script("localStorage.setItem('cingolo_save_v1',%s)"%json.dumps(json.dumps(j)));await pg.reload();await pg.wait_for_timeout(1500);z=await pg.evaluate('''async()=>{const o=[];for(let k=0;k<6;k++){try{__cg.menu();__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:"strada",z:k,n:0},{k:"passo",z:(k+1)%6,n:1,u:"tunnel"},{k:"strada",z:(k+2)%6,n:2},{k:"boss",z:k,n:3}],0)}catch(e){o.push(k+":"+e.stack.slice(0,300))}await new Promise(r=>setTimeout(r,60))}return o}''');print('zone',z);print(pl,await pg.evaluate("()=>window.__cg&&[__cg.s,JSON.parse(localStorage.getItem('cingolo_save_v1')).planet]"),errs);await b.close()
asyncio.run(main())
