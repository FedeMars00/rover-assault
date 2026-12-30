# KIND=caccia: creature dell'inseguimento
# guardiani della strada, fotogrammi di una mossa: python3 gushot.py out.jpg pianeta mossa(-1 = entrata, 9 = attesa, 8 = morte) [passo s] [tappa 0..4] ; ENV: N fotogrammi, FERMO=1 rover fermo, HP=.4 vita, Z=1 inquadra da vicino
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
KD=os.environ.get('KIND','mini');out,pl,mv=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);st=float(sys.argv[4]) if len(sys.argv)>4 else .33;idx=int(sys.argv[5]) if len(sys.argv)>5 else 2;N=int(os.environ.get('N','10'));Z=os.environ.get('Z')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("([pl,mv,idx,KIND])=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(pl);window.__god=1;if(mv>=0&&mv<8)window.__fom=mv;__cg.rgStart();window.__nosp=1;__cg.rgPlayNow();const L=[];for(let i=0;i<6;i++)L.push({k:i===idx?KIND:i===5?'boss':'strada',z:0,n:i});__cg.ptSet(L,idx);__cg.rgPlayNow();__cg.freeze(0);document.getElementById('hud').hidden=false;const st=()=>{const e=__cg.ene.find(e=>!e.dead&&e.d.mid);return e?e.fs:null};const want=mv===-1?'in':mv===9||mv===8?'idle':'mv';for(let i=0;i<1300&&st()!==want;i++)__cg.step(1);window.__st=st}",[pl,mv,idx,KD])
    await pg.add_style_tag(content='#toasts,#banner,#tutH,.toast{visibility:hidden!important}')
    if os.environ.get('HP'):await ev("(h)=>{const e=__cg.ene.find(e=>!e.dead&&e.d.mid);e.hp=e.hp0*h}",float(os.environ['HP']))
    if mv==8:await ev("()=>{const e=__cg.ene.find(e=>!e.dead&&e.d.mid);e.hp=1;e.rage=1;e.n=e.n||0;if(e.type==='mini2')e.type='mini2';__cg.hitAll(1e6);__cg.step(2);__cg.freeze(0)}")
    ims=[]
    for i in range(N):
      await pg.wait_for_timeout(200);f='/tmp/_g%d.png'%os.getpid();await pg.screenshot(path=f);m=Image.open(f).convert('RGB')
      if Z=='2':m=m.crop((85,85,305,325)).resize((660,720),Image.NEAREST)
      elif Z:m=m.crop((45,60,345,440)).resize((392,497),Image.LANCZOS)
      else:m=m.resize((280,497),Image.LANCZOS)
      ims.append(m);await ev("(n)=>{__cg.step(n);__cg.freeze(0)}",round(st*60))
    w,H=ims[0].size;c=int(os.environ.get('COL','10'));o=Image.new('RGB',(w*min(c,N),H*((N+c-1)//c)))
    for i,m in enumerate(ims):o.paste(m,(i%c*w,i//c*H))
    o.save(out,quality=85);print('colpi',await ev("()=>window.__hurtN||0"),errs);await b.close()
asyncio.run(main())
