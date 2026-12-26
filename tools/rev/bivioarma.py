import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    S=[]
    for (W,F,T,PL) in [(a,int(f),int(t),0) for a,f,t in (x.split(':') for x in os.environ.get('LISTA','blaster:4:5,blaster:9:10,fulmine:4:5,fulmine:9:10').split(','))]:
      b,pg=await page_ctx(p,390,693);ev=pg.evaluate;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.wait_for_timeout(600)
      await ev("([pl,w,l])=>{for(const q of Object.keys(SND))if(typeof SND[q]==='function')SND[q]=()=>0;__cg.lang('it');window.__god=1;window.__gel=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.setLvl(w,l)}",[PL,W,F])
      await pg.wait_for_timeout(500);await ev("(a)=>{__cg.evoGo(a[0],a[1],a[2])}",[W,F,T]);
      for t in (1500,5200):
        await pg.wait_for_timeout(t);await pg.screenshot(path='/tmp/q.png');S.append(Image.open('/tmp/q.png').convert('RGB').resize((390,693),Image.LANCZOS))
      n=await ev("()=>[...document.querySelectorAll('#evoFk button')].map(b=>b.getBoundingClientRect().toJSON()).map(r=>[r.x|0,r.y|0,r.width|0,r.height|0])");print(W,T,n,await ev("()=>__cg.s"))
      if n:
        await pg.mouse.click(n[-1][0]+40,n[-1][1]+40);await pg.wait_for_timeout(300);print(await ev("(w)=>{const f=__cg.flq();return [__cg.s,f.ask&&f.ask.l]}",W))
        q=await ev("()=>[...document.querySelectorAll('#evoFk button')].length&&!document.getElementById('evoFk').hidden");
        if q:
          await pg.wait_for_timeout(500);n=await ev("()=>[...document.querySelectorAll('#evoFk button')].map(b=>b.getBoundingClientRect()).map(r=>[r.x,r.y])");await pg.mouse.click(n[0][0]+40,n[0][1]+40);await pg.wait_for_timeout(500);print('2',await ev("()=>[__cg.s]"))
      print(errs[:2]);await b.close()
  o=Image.new('RGB',(390*4,1386))
  for i,f in enumerate(S):o.paste(f,(i//2*390,i%2*693))
  o.save(''+os.environ.get('OUTF','/tmp/evf.jpg')+'',quality=90)
asyncio.run(main())
