import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
W=(sys.argv[2] if len(sys.argv)>2 else 'blaster,fulmine,gatling,perforante,ventaglio,aculei,ricerca,fiamma,sonico').split(',');LV=int(sys.argv[3]) if len(sys.argv)>3 else 6;RV=sys.argv[4] if len(sys.argv)>4 else 'telaio'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));await pg.wait_for_timeout(900);A=[]
    await ev("(r)=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');__cg.menu();__cg.armor&&__cg.armor(r,3);const t=document.getElementById('mvTitle');t&&t.click()}",RV);await pg.wait_for_timeout(2200)
    for w in W:
      await ev("([w,l])=>{__cg.rgArm(w,l)}",[w,LV]);R=[]
      for y in (2.35,.55):
        await ev("y=>{window.__yaw=y}",y);await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/w.png');i=Image.open('/tmp/w.png').convert('RGB');k=i.width/390;R.append(i.crop([int(q*k) for q in(70,170,320,385)]).resize((375,322)))
      A.append(R)
    n=len(W);c=min(n,5);r=(n+c-1)//c;o=Image.new('RGB',(375*c,644*r))
    for i in range(n):
      for j in(0,1):o.paste(A[i][j],(375*(i%c),644*(i//c)+322*j))
    o.save(sys.argv[1],quality=88);print(er);await b.close()
asyncio.run(main())
