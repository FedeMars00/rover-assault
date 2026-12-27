# i sei rover nell'hangar, davanti e dietro: REPO=... DPR=2 python3 tools/rev/rover.py out.jpg [id,id] [yaw,yaw]
import sys,asyncio
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out=sys.argv[1];ID=(sys.argv[2] if len(sys.argv)>2 else 'telaio,rottame,brina,corteccia,brace,velo').split(',');YW=[float(x) for x in (sys.argv[3] if len(sys.argv)>3 else '2.5,-.45').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);S=[];er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]))
    await pg.evaluate("()=>{__cg.lang('it');__cg.menu();__cg.cpSet({armors:{telaio:0,rottame:3,brina:3,corteccia:3,brace:3,velo:3}})}");await pg.wait_for_timeout(800)
    for v in ID:
      await pg.evaluate("()=>{window.__yaw=null;document.querySelector('[data-go=ha]').click()}");await pg.wait_for_timeout(600)
      await pg.evaluate("v=>document.querySelector('#mArm [data-a='+v+']').click()",v)
      await pg.wait_for_timeout(400);await pg.evaluate("()=>document.getElementById('mBack').click()")
      for y in YW:
        await pg.evaluate("y=>{window.__yaw=y}",y);await pg.wait_for_timeout(1700)
        await pg.screenshot(path='/tmp/q.png');i=Image.open('/tmp/q.png').convert('RGB');k=i.width/780;S.append(i.crop([int(q*k) for q in(70,230,710,770)]).resize((640,540)))
    n=len(YW) if len(ID)<3 else len(ID)//2*len(YW)//1 if len(ID)<4 else 4
    o=Image.new('RGB',(640*n,540*((len(S)+n-1)//n)));[o.paste(f,((i%n)*640,(i//n)*540)) for i,f in enumerate(S)];o.save(out,quality=90);print('errori',er[:3],await pg.evaluate("()=>JSON.stringify(__cg.perfRover?__cg.perfRover():0)"))
    await b.close()
asyncio.run(main())
