# i rover in corsa, visti da dietro come in partita: REPO=... python3 tools/rev/rovergioco.py out.jpg [id,...] [pianeti]
import sys,asyncio
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out=sys.argv[1];ID=(sys.argv[2] if len(sys.argv)>2 else 'telaio,rottame,brina,corteccia,brace,velo').split(',');PL=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '0,0,1,2,3,4').split(',')]
async def main():
  async with async_playwright() as p:
    S=[]
    for v,pl in zip(ID,PL):
      b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]))
      await pg.evaluate("([v,pl])=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.menu();__cg.cpSet({armors:{telaio:0,rottame:3,brina:3,corteccia:3,brace:3,velo:3},worn:v});window.__noev=1;window.__god=1;__cg.setPl(pl);__cg.rgStart();__cg.rgArm('blaster',10);__cg.rgPlayNow()}",[v,pl])
      await pg.wait_for_timeout(1200);await pg.evaluate("()=>__cg.passo(700)");await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'));print(v,pl,er[:2],(await pg.evaluate("()=>JSON.stringify(__cg.perf())"))[:260]);await b.close()
    w,h=S[0].size;o=Image.new('RGB',(w*len(S),h));[o.paste(f,(i*w,0)) for i,f in enumerate(S)];o.save(out,quality=90)
asyncio.run(main())
