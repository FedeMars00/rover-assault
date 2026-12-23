# essenze: controlli (langCheck, rgCheck, parole vietate nel testo a schermo IT/EN) + ripresa di una corsa salvata con id vecchi. python3 ess.py
import asyncio,sys,re
sys.path.insert(0,'/home/claude/tools')
from h import *
BAD=re.compile(r"\bmonet[ae]\b|\bcoins?\b|\bd[’']oro\b|\boro\b|\bgold(en)?\b|portafogli|wallet|denaro|\bmoney\b|bronz|argento|silver",re.I)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.wait_for_timeout(1200);print('lang',await ev("()=>__cg.langCheck()"),'rg',await ev("()=>__cg.rgCheck()"))
    for l in('it','en'):
      await ev("l=>__cg.lang(l)",l);await pg.wait_for_timeout(300)
      t=await ev("()=>{const o=[document.body.innerText];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!/SCRIPT|STYLE/.test(n.parentNode.tagName))o.push(n.nodeValue);document.querySelectorAll('[aria-label],[title]').forEach(e=>o.push(e.getAttribute('aria-label')||'',e.title||''));return o.join('\\n')}")
      print(l,'parole vietate:',sorted(set(m.group(0) for m in BAD.finditer(t))))
    await ev("()=>{__cg.lang('it');__cg.setPl(0);__cg.rgStart();window.__god=1}");await pg.wait_for_timeout(400)
    await ev("()=>{__cg.rgGive('prisma');__cg.shopNow()}");await pg.wait_for_timeout(1500)
    r=await ev("()=>{let n=0;const k='cingolo_save_v1',s=JSON.parse(localStorage.getItem(k));const f=s.rs||s.run;if(f&&f.run){f.run.it=['prisma','salvadanaio'];f.run.rt=[{id:'deposito',md:'calmo',v:100}];n=1;window.__sv=JSON.stringify(s)}return n}")
    print('corsa vecchia trovata',r)
    if r:
      sv=await ev("()=>window.__sv")
      await pg.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('cingolo_save_v1',%s)}"%__import__('json').dumps(sv))
      await pg.reload();await pg.wait_for_timeout(2500);await ev("()=>{window.__god=1;document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(900);await ev("()=>document.getElementById('goB').click()")
      await pg.wait_for_function("()=>__cg.s!=='menu'&&__cg.s!=='warp'",timeout=40000);await pg.wait_for_timeout(1500)
      print('ripresa',await ev("()=>JSON.stringify(__cg.rg)"))
    print('errs',errs);await b.close()
asyncio.run(main())
