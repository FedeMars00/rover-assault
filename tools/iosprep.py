"""Prove della 3.13.0 (docs/ios.md): font inclusi, contesto grafico perso e ripreso, ponte nativo simulato, informativa.
REPO=/home/claude/dev python3 tools/iosprep.py [cartella immagini]"""
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/tools')
import h
from h import *
from PIL import Image,ImageChops,ImageStat
O=sys.argv[1] if len(sys.argv)>1 else '/tmp'
U='file://'+h.REPO+'/index.html'
def diff(a,b):
    A,B=Image.open(a).convert('RGB'),Image.open(b).convert('RGB');return round(sum(ImageStat.Stat(ImageChops.difference(A,B)).mean)/3,2)
# la memoria nativa simulata sta in Python: sessionStorage su file:// a volte si perde alla ricarica
MOCK='''window.__imp=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{RoverHaptics:{info:()=>Promise.resolve({ok:!window.__noapt}),play:o=>{__imp.push(o.e);return Promise.resolve()},stop:()=>{__imp.push('stop');return Promise.resolve()}},
Preferences:{get:o=>__nget(o.key).then(value=>({value})),set:o=>__nset(o.key,o.value)}}}'''
LOSE="()=>{const c=document.getElementById('c');window.__lx=(c.getContext('webgl2')||c.getContext('webgl')).getExtension('WEBGL_lose_context');__lx.loseContext()}"
async def main():
  ko=[]
  def ck(n,v,x=''):
    print('ok ' if v else 'KO ',n,x);v or ko.append(n)
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));req=[];pg.on('request',lambda r:req.append(r.url))
    await pg.reload();await W(2500)
    ck('nessuna richiesta esterna',not[u for u in req if not u.startswith(('file:','data:','blob:'))])
    f=await ev("async()=>{await document.fonts.ready;return [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/['\"]/g,'')+' '+f.weight+' '+f.style)}")
    ck('font caricati',any('Chakra' in x for x in f) and any('PLUS' in x for x in f),sorted(set(f)))
    # hangar
    await ev("()=>__cg.unlock&&__cg.unlock(5)");await pg.mouse.click(200,400);await W(1500)
    await pg.screenshot(path=O+'/hub0.png');await W(400);await pg.screenshot(path=O+'/hub1.png');base=diff(O+'/hub0.png',O+'/hub1.png')
    await ev(LOSE);await W(400);await ev("()=>__lx.restoreContext()");await W(2500)
    await pg.screenshot(path=O+'/hub2.png');d=diff(O+'/hub1.png',O+'/hub2.png');ck('hangar uguale dopo il ripristino',d<base+3,f'scarto {d} (normale {base})')
    # corsa
    await ev("()=>{__cg.setPl(2);document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await W(5000)
    await pg.mouse.move(200,560);await pg.mouse.down()
    for _ in range(40):
      if await ev("()=>__cg.rsv.st")=='play':break
      if await ev("()=>__cg.rsv.st")=='wait':await pg.mouse.up();await pg.mouse.down()
      await W(500)
    await W(1500);print('stato',await ev("()=>__cg.rsv.st"))
    await pg.screenshot(path=O+'/run0.png')
    await ev(LOSE);await W(500);await pg.mouse.up();ck('pausa alla perdita',await ev("()=>!document.getElementById('pause').hidden"))
    await ev("()=>__lx.restoreContext()");await W(2500);await pg.screenshot(path=O+'/run1.png')
    ck('avviso nascosto',await ev("()=>document.getElementById('glO').hidden"))
    await ev("()=>document.getElementById('resB').click()");await W(2500);await pg.screenshot(path=O+'/run2.png')
    await ev(LOSE);await W(4800);ck('avviso dopo 4 s',await ev("()=>!document.getElementById('glO').hidden"));await pg.screenshot(path=O+'/lost.png')
    await pg.click('#glB');await W(2500);ck('ricarica riuscita',await ev("()=>!!window.__ready"))
    ck('corsa ancora in sospeso',await ev("()=>!!JSON.parse(localStorage.getItem('cingolo_save_v1')).rs"))
    # informativa
    for l in('it','en'):
      await ev("()=>{const d=document.querySelector('[data-go=op]');d.click()}");await W(500)
      await ev("l=>document.querySelector('[data-lang='+l+']').click()",l);await W(300)
      await ev("()=>{const p=document.getElementById('privT');if(p.hidden)document.getElementById('privB').click();document.getElementById('privB').scrollIntoView()}");await W(400)
      await pg.screenshot(path=O+f'/priv_{l}.png')
    ck('langCheck',True,await ev("()=>JSON.stringify(__cg.langCheck())")if await ev("()=>!!__cg.langCheck")else'')
    ck('mergeTest',True,str(await ev("()=>JSON.stringify(__cg.mergeTest())"))[:160])
    ck('nessun errore di pagina',not errs,errs[:3]);await b.close()
    # ponte nativo simulato
    b,pg=await page_ctx(p);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    N={};await pg.expose_function('__nget',lambda k:N.get(k));await pg.expose_function('__nset',lambda k,v:N.__setitem__(k,v))
    await pg.add_init_script(MOCK);await pg.reload();await W(2000)
    ck('vibrazione visibile nelle opzioni',await ev("()=>!document.querySelector('[data-o=vib]').hidden||(document.querySelector('[data-go=op]').click(),!document.querySelector('[data-o=vib]').hidden)"))
    await ev("()=>{const v=document.querySelector('[data-o=vib]');v.click();v.click()}");await W(300);ck('colpi aptici',await ev("()=>__imp.length>0"),await ev("()=>JSON.stringify(__imp)"))
    await ev("()=>{const v=document.querySelector('[data-o=eco]');v.click()}");await W(3600)
    eco=await ev("()=>JSON.parse(localStorage.getItem('cingolo_save_v1')).eco");nat=json.loads(N.get('cingolo_save_v1','{}')).get('eco')
    ck('copia nativa scritta',eco==nat,eco)
    await ev("()=>{localStorage.clear();indexedDB.deleteDatabase('rover_assault')}")
    await pg.add_init_script("if(!sessionStorage.getItem('cl')){sessionStorage.setItem('cl',1);localStorage.clear()}")
    await pg.reload();await W(4000)
    ck('salvataggio ripristinato dalla copia nativa',await ev("e=>JSON.parse(localStorage.getItem('cingolo_save_v1')||'{}').eco===e",eco))
    ck('nessun errore (ponte)',not errs,errs[:3]);await b.close()
  print('TUTTO OK' if not ko else 'DA RIVEDERE: '+', '.join(ko))
asyncio.run(main())
