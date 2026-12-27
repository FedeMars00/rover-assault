# finale 7.1.0: fotogrammi. python3 finale.py out.jpg [it|en|es] [tempi]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
T=[float(x) for x in (sys.argv[3].split(',') if len(sys.argv)>3 else '1.5,3.4,5.8,7.6,8.8,10.2,11.6,13.2,14.8,16.6,17.6,19.6,20.4,21.2,22.1'.split(','))]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));await pg.wait_for_timeout(900);S=[]
    await ev("l=>{__cg.lang(l);__cg.menu();const t=document.getElementById('mvTitle');t&&t.click()}",sys.argv[2] if len(sys.argv)>2 else 'it');await pg.wait_for_timeout(2500)
    await ev("()=>{window.__stT=.5;__cg.sto(1)}");await pg.wait_for_timeout(900)
    for t in T:
      await ev("t=>{window.__stT=t}",t);await pg.wait_for_timeout(1500);await ev("()=>{document.getElementById('stoL').className='all'}");await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/f.png');S.append(Image.open('/tmp/f.png').convert('RGB').resize((273,485)))
    await ev("()=>{window.__stT=null}");await pg.wait_for_timeout(4000);print('fine',await ev("()=>__cg.s"),er)
    n=8;o=Image.new('RGB',(273*n,485*((len(S)+n-1)//n)));[o.paste(f,(i%n*273,i//n*485)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88);await b.close()
asyncio.run(main())
