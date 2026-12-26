# ruggine: nemici che arrugginiscono, corazza che cade, piastre raccolte, boss, scheda d'evoluzione. python3 ruggine.py out.jpg ; PL W
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
PL=int(os.environ.get('PL','1'));W=os.environ.get('W','blaster')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300]));ev=pg.evaluate;await pg.wait_for_timeout(500);S=[]
    async def shot():await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB'))
    await ev("([pl,w])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__noev=1;window.__god=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k:'strada',z:0,n:4},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();window.__nosp=1;__cg.setLvl(w,6);__cg.fk(w,3,null);__cg.killAll()}",[PL,W]);await pg.wait_for_timeout(3000)
    await ev("()=>{window.__hold=1;__cg.killAll();for(const [x,z,t] of [[0,-20,'corazzato'],[1.7,-24,'torretta'],[-1.7,-22,'bombarda'],[-3.3,-26,'corazzato']])__cg.spawn(t,x,z);__cg.enHp(260);__cg.rgSet({x:0})}")
    for x,n in((0,22),(0,16),(0,20),(1.7,30),(1.7,30),(-1.7,40)):
      await ev("([x,n])=>{__cg.rgSet({x});for(let i=0;i<n-3;i++)__cg.sim(1/60);__cg.passo(3)}",[x,n]);await shot();print(await ev("()=>__cg.rug"))
    await ev("()=>{window.__god=0;__cg.hitT(6);__cg.passo(6)}");await shot();print('colpito',await ev("()=>__cg.rug"),er[:2]);await b.close()
    o=Image.new('RGB',(390*len(S),693));[o.paste(f,(i*390,0)) for i,f in enumerate(S)];o.save(sys.argv[1],quality=88)
asyncio.run(main())
