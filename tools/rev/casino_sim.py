# probabilita' misurate del casino' (stesso codice del gioco, senza attese): python3 casino_sim.py [mani]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  n=int(sys.argv[1]) if len(sys.argv)>1 else 20000
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);pg.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:500]));await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{__cg.setPl(0);__cg.rgStart();__cg.rgPlayNow()}")
    for g,s in(('bj',None),('ru','c'),('ru','s1'),('ru','7'),('da',None),('bi',None),('sl',None)):
      print(s or '',await pg.evaluate("([g,n,s])=>JSON.stringify(__cg.czSim(g,n,s))",[g,n,s]))
    await b.close()
asyncio.run(main())
