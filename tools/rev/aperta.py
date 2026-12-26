import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(os.environ.get('PL','0'))
async def main():
  async with async_playwright() as p:
    S=[]
    for k in ['strada','inseguimento','tempesta','mini','boss','bivio']:
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await pg.wait_for_timeout(500)
      await pg.evaluate("([pl,k])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;let s=11;Math.random=()=>(s=s*16807%2147483647)/2147483647;__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();const T=k==='bivio'?[{k:'strada',z:0,n:0,alt:{k:'agguato'}},{k:'strada',z:1,n:1}]:k==='mini'?[{k:'guardiano',z:0,n:3},{k:'strada',z:1,n:4}]:k==='inseguimento'?[{k:'caccia',z:1,n:3},{k:'strada',z:1,n:4}]:[{k,z:0,n:1},{k:'strada',z:1,n:2}];__cg.ptSet(T.concat([{k:'boss',z:3,n:8}]),0);__cg.rgPlayNow();try{for(let i=0;i<420;i++){if(__cg.vsSkip&&i>100)__cg.vsSkip();__cg.sim(1/60)}}catch(e){}}",[PL,k])
      await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((390,693),Image.LANCZOS));print(k,er[:2],await pg.evaluate("()=>JSON.stringify([__cg.pt&&__cg.pt.k,__cg.ph])"));await b.close()
  o=Image.new('RGB',(390*3,1386))
  for i,f in enumerate(S):o.paste(f,(i%3*390,i//3*693))
  o.save('/tmp/opn.jpg',quality=90)
asyncio.run(main())
