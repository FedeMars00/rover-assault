import asyncio,sys,re,json
sys.path.insert(0,'/home/claude/tools')
from h import *
IT=re.compile(r"\b(il|lo|gli|della|dello|delle|degli|che|per|con|non|una|uno|sono|più|tocca|monete|giro|corsa|salute|difesa|munizioni|nemici|nemico|armatura|armature|arma|armi|scarica|carica|livello|livelli|pianeta|pianeti|sblocca|bloccato|potere|origine|ancora|anche|quando|dove|tutto|tutte|tutti|questo|questa|ricarica|ricarichi|varco|corsia|corsie|cingolato|mercante|nuova|nuovo|colpi|colpo|danno|cadenza|consumo|vita|scudo|droni|indossa|indossata|ondata|sosta|zona|bestiario|opzioni|musica|suoni|effetti|vibrazione|lingua|pausa|riprendi|riparti|torna|esplora|record|esemplari|specie|avvistat\w*|velocità|resistenza|taglia|trascina|ruotare|appoggia|dito|partire|spara|sposta|abbandona|finita|prossimo|presa|preso|offerta|merce|scorta|accessorio|chiave|evoluzione|completa\w*|bassa|media|alta|da|di|del|al|alla|ai|sul|sulla|nel|nella|ma|se|ed|è|ti|si|mi)\b",re.I)
SNAP="""()=>{const out=[];const w=document.createTreeWalker(document.getElementById('app')||document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;let e=n.parentElement,vis=true;while(e){const cs=getComputedStyle(e);if(e.hidden||cs.display==='none'||cs.visibility==='hidden'){vis=false;break}e=e.parentElement}if(vis&&!n.parentElement.closest('.gh'))out.push(t)}
 document.querySelectorAll('[aria-label]').forEach(e=>out.push('aria:'+e.getAttribute('aria-label')));return out}"""
found={};ALL={}
async def snap(pg,tag):
  for t in await pg.evaluate(SNAP):
    if re.search(r"[A-Za-z]",t):ALL.setdefault(t,tag)
    if re.search(r"[A-Za-z]",t) and IT.search(t):found.setdefault(t,tag)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200);await ev("()=>{window.__txtLog=[];__cg.lang('en');__cg.unlock(5);__cg.giveAll(5);__cg.bxAll&&__cg.bxAll(99)}")
    await snap(pg,'title');await pg.mouse.click(200,400);await pg.wait_for_timeout(1200);await snap(pg,'hub')
    for v in ['pl','ha','ar','bx','op']:
      await ev("(v)=>{document.querySelector('[data-go='+v+']')?document.querySelector('[data-go='+v+']').click():0}",v);await pg.wait_for_timeout(700);await snap(pg,v)
      if v=='ha':
        await ev("()=>{const b=document.querySelector('#mArm .ai');b&&b.click()}");await pg.wait_for_timeout(500);await snap(pg,'arD');await ev("()=>document.getElementById('arX').click()")
      if v=='bx':
        for id in ['ferrocola','trivellone','boss0','occhio','golem','zannagelo']:
          await ev("(id)=>__cg.bxOpen(id)",id);await pg.wait_for_timeout(300);await snap(pg,'bx:'+id)
        await ev("()=>document.getElementById('bxX').click()")
      await ev("()=>document.getElementById('mBack').click()");await pg.wait_for_timeout(400)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600);await snap(pg,'wait')
    await pg.mouse.move(200,560);await pg.mouse.down();await pg.wait_for_timeout(2500);await snap(pg,'play')
    await ev("()=>{__cg.say&&0}");await ev("()=>document.getElementById('armTab').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(500);await snap(pg,'armDr')
    await ev("()=>document.querySelector('#armDr .drBack').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.mouse.up()
    for k in ['gelo','emp','acido','buio']:await ev("(k)=>__cg.stA(k,5)",k)
    await pg.wait_for_timeout(500);await snap(pg,'stati')
    await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(400);await snap(pg,'pause')
    await ev("()=>document.getElementById('resB').click()");await pg.wait_for_timeout(300)
    await ev("()=>{__cg.setCoins(99999);__cg.shopNow()}");await pg.wait_for_timeout(2500)
    for t in ['me','of','am']:
      await ev("(t)=>document.querySelector('#shop .tabs [data-t='+t+']').click()",t);await pg.wait_for_timeout(500);await snap(pg,'shop:'+t)
    n=await ev("()=>document.querySelectorAll('#items .it').length")
    for i in range(n):
      await ev("(i)=>document.querySelectorAll('#items .it')[i].click()",i);await pg.wait_for_timeout(2600);await snap(pg,'item%d'%i)
    for i in range(3):
      await ev("()=>document.getElementById('rrB').click()");await pg.wait_for_timeout(300)
      n=await ev("()=>document.querySelectorAll('#items .it').length")
      for j in range(n):
        await ev("(i)=>document.querySelectorAll('#items .it')[i].click()",j);await pg.wait_for_timeout(300);await snap(pg,'rr')
    await ev("()=>document.querySelector('#items .buy:not([disabled])')&&document.querySelector('#items .buy:not([disabled])').click()");await pg.wait_for_timeout(600);await snap(pg,'buy')
    await ev("()=>document.getElementById('leaveB').click()");await pg.wait_for_timeout(800);await snap(pg,'leave')
    await ev("()=>{__cg.evoUp('ventaglio')}");await pg.mouse.click(200,560);await pg.wait_for_timeout(5500);await snap(pg,'evo')
    log=await ev("()=>window.__txtLog");open('/tmp/en_log.txt','w').write('\n'.join(log))
    allt=await ev(SNAP)
    print('ZK EN:',await ev("()=>__cg.zkAll().filter(t=>/\\b(il|che|per|non|sono|della|ti|mi)\\b/.test(t)).slice(0,5)"))
    print('errori',errs)
    await b.close()
  for t,tag in found.items():print(tag,'|',t[:150])
  open('/tmp/en_all.txt','w').write('\n'.join(k+'   ['+v+']' for k,v in ALL.items()))
  open('/tmp/en_found.txt','w').write('\n'.join(found.keys()))
asyncio.run(main())
