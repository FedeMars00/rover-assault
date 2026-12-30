# mosse di un boss fotogramma per fotogramma, con le particelle vere: l'orologio della pagina e' comandato da qui (requestAnimationFrame e performance.now finti).
# python3 mosse.py out.jpg mossa tempi [colonne]   PL=pianeta; mossa = chiave di bsPick, firma (colpo unico), idle, entrata, morte, furia; PH=2 seconda meta', X=corsia del rover, ZN=zona, CROP=x0,y0,x1,y1
import asyncio,sys,os
os.environ['INIT']="{let T=0,q=[];window.__man=0;const rR=window.requestAnimationFrame.bind(window),rN=performance.now.bind(performance);window.requestAnimationFrame=f=>window.__man?(q.push(f),1):rR(t=>{if(window.__man){q.push(f)}else f(t)});performance.now=()=>window.__man?T:rN();window.__tick=(n,ms)=>{if(!T)T=rN();for(let i=0;i<n;i++){T+=ms;const a=q;q=[];for(const f of a)f(T)}};window.__hold=()=>{T=rN();window.__man=1}}"
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,mv=sys.argv[1],sys.argv[2];TS=[float(x) for x in sys.argv[3].split(',')];C=int(sys.argv[4]) if len(sys.argv)>4 else 6;PH=int(os.environ.get('PH','1'));X=float(os.environ.get('X','0'));PL=int(os.environ.get('PL','0'));CR=os.environ.get('CROP')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:400]));pg.on('console',lambda m:'ERROR' in m.text and er.append(m.text[:400]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(700);S=[]
    await ev("()=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');window.__noev=1;window.__god=1;__cg.setPl(PLN);__cg.rgStart();__cg.rgPlayNow();__cg.jump('arena');document.getElementById('toasts').style.display='none'}".replace('PLN',str(PL)));await pg.wait_for_timeout(1500)
    if mv=='entrata':
      await ev("()=>window.__hold()");await ev("()=>{let n=0;while(n++<900){__tick(1,17);const q=__cg.bsL();if(q&&q.iq)break}}")
    else:
      await ev("()=>__cg.bossNow()");await ev("()=>{let n=0;while(n++<4000){__cg.sim(1/60);__cg.vsSkip();const q=__cg.bsL();if(q&&!q.iq&&q.st!=='enter')break}}");await pg.wait_for_timeout(500);await ev("()=>window.__hold()");await pg.wait_for_timeout(300)
    if PH==2 and mv not in('firma','furia'):await ev("()=>{__cg.bossHp(.45);for(let i=0;i<30;i++)__tick(1,33);let n=0;while(__cg.bsL().st==='firma'&&n++<900)__cg.sim(1/60)}")
    if mv=='firma':await ev("()=>{__cg.bossHp(.49);let n=0;while(n++<900){__tick(1,17);const q=__cg.bsL();if(q&&q.st==='firma')break}}")
    elif mv=='furia':await ev("()=>__cg.bossHp(.49)")
    elif mv in('idle','entrata'):pass
    elif mv=='morte':await ev("()=>__cg.bossKill()")
    else:await ev("a=>{let n=0;__cg.bossAtk(a);while(n++<900){__tick(1,17);const q=__cg.bsL();if(q&&q.atk===a&&q.st==='tele')break}}",mv)
    t=0
    for q in TS:
      await ev("([n,x])=>{for(let i=0;i<n;i++){__cg.rx.tx=x;__tick(1,1000/30)}}",[round((q-t)*30),X]);t=q;f=f'/tmp/fm{os.getpid()}_{len(S)}.png';await pg.screenshot(path=f);S.append(f)
    print('errs',er[:4],await ev("()=>JSON.stringify(__cg.bsL())"),str(await ev("()=>JSON.stringify(__cg.perf())"))[:230]);await b.close()
  if CR:
    q=[int(v) for v in CR.split(',')]
    for f in S:Image.open(f).convert('RGB').crop(q).save(f)
    w=360;h=int(360*(q[3]-q[1])/(q[2]-q[0]))
  else:w=300;h=533
  o=Image.new('RGB',(w*C,h*((len(S)+C-1)//C)))
  for i,f in enumerate(S):o.paste(Image.open(f).convert('RGB').resize((w,h),1),((i%C)*w,i//C*h))
  o.save(out,quality=86)
asyncio.run(main())
