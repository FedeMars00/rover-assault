"""ponte aptico simulato: ogni evento di HAPT su iPhone, tempi e valori validi, opzione spenta, iPad senza motore, Android invariato. python3 aptica.py"""
import asyncio,sys,os,json
os.environ.setdefault('REPO','/home/claude/dev');sys.path.insert(0,'/home/claude/tools')
from h import *
def mock(ok):return "window.__h=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{RoverHaptics:{info:()=>Promise.resolve({ok:%s}),play:o=>{__h.push(o.e);return Promise.resolve()},stop:()=>{__h.push('stop');return Promise.resolve()}}}};"%ok
AND="window.__h=[];navigator.vibrate=p=>{__h.push(p);return true};"
GO="()=>{const c=__cg;window.__god=1;window.__noev=1;c.setPl(1);c.vs0();c.rgStart();c.setLvl('blaster',10);c.rgPlayNow()}"
async def main():
  ko=0
  async with async_playwright() as p:
    for nome,init in(('iphone',mock('true')),('ipad',mock('false')),('android',AND)):
      os.environ['INIT']=init;b,pg=await page_ctx(p);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.wait_for_timeout(1500);await ev(GO)
      r=await ev("""async n=>{const H=__cg.HAPT,o={vis:null,ok:H.ok};document.querySelector('[data-go=op]')&&document.querySelector('[data-go=op]').click();o.vis=!document.querySelector('[data-o=vib]').hidden;
        const T={hurtLeggero:()=>H.hurt(4,false,100,false),hurtForte:()=>H.hurt(30,true,100,true),shield:()=>H.shield(),parry:()=>H.parry(),evoCharge:()=>H.evoCharge(),evoBoom:()=>H.evoBoom(1),bossBlow:()=>H.bossBlow(),bossPop:()=>H.bossPop(.7),bossFinal:()=>H.bossFinal(),die:()=>H.die(),tradotto:()=>H.play([40,20,80])};
        for(const k in T){H.until=0;H.last=0;H.lastA=0;__h.length=0;T[k]();o[k]=__h.slice()}
        H.until=0;H.die();__h.length=0;H.shield();o.priorita=__h.length;
        __cg.vib(0);H.until=0;__h.length=0;H.die();H.hurt(30,true,100,true);o.spenta=__h.length;__cg.vib(1);return o}""",nome)
      bad=[]
      if nome=='iphone':
        for k,v in r.items():
          if isinstance(v,list):
            if len(v)!=1 or len(v[0])%5:bad.append(k);continue
            for i in range(0,len(v[0]),5):
              t,d,f,s,c=v[0][i:i+5]
              if t<0 or d<0 or not 0<=f<=1 or not 0<=s<=1 or c not in(-1,0,1):bad.append((k,v[0][i:i+5]))
      if r['priorita'] or r['spenta'] or r['ok']!=(nome!='ipad') or r['vis']!=(nome!='ipad') or er:bad.append(('stato',r['priorita'],r['spenta'],r['ok'],r['vis'],er[:2]))
      if nome=='ipad' and any(isinstance(v,list) and v for v in r.values()):bad.append('iPad riceve colpi')
      print('KO' if bad else 'ok',nome,bad);ko+=len(bad)
      if nome!='ipad':print('  ',{k:(max(v[0][i]+v[0][i+1] for i in range(0,len(v[0]),5)) if nome=='iphone' else v[0]) for k,v in r.items() if isinstance(v,list) and v})
      await b.close()
  print('TUTTO OK' if not ko else 'DA RIVEDERE')
asyncio.run(main())
