"""Gioca davvero (bot, orologio finto a 60 fotogrammi) e scrive ogni chiamata a SND con il suo istante. python3 registra.py scena pianeta secondi [arma livello]"""
import asyncio,sys,os,json
os.environ['INIT']="""{let T=0,q=[],to=[],id=1e6;window.__man=0;const rR=requestAnimationFrame.bind(window),rN=performance.now.bind(performance),rT=setTimeout.bind(window),rC=clearTimeout.bind(window);
window.requestAnimationFrame=f=>window.__man?(q.push(f),1):rR(t=>{if(window.__man)q.push(f);else f(t)});performance.now=()=>window.__man?T:rN();
window.setTimeout=(f,ms,...a)=>{if(!window.__man)return rT(f,ms,...a);const i=id++;to.push([T+(ms||0),f,i,a]);return i};window.clearTimeout=i=>{if(i>=1e6)to=to.filter(o=>o[2]!==i);else rC(i)};
window.__tick=(n,ms)=>{for(let i=0;i<n;i++){T+=ms;const d=to.filter(o=>o[0]<=T).sort((a,b)=>a[0]-b[0]);to=to.filter(o=>o[0]>T);for(const o of d)try{o[1](...o[3])}catch(e){console.error('timeout '+e)}const a=q;q=[];for(const f of a)f(T)}};window.__hold=()=>{T=rN();window.__man=1};
window.__log=[];window.__reg=()=>{const t0=T,L=window.__log,S=window.SND,w=(o,k,p)=>{const f=o[k];o[k]=function(...a){if(p==='tick')return;const t=+(T-t0).toFixed(1);
 if(p==='scene'){const c=Object.assign({},a[1]);for(const j in c)if(typeof c[j]==='number')c[j]=+c[j].toFixed(3);const s=JSON.stringify([a[0],c]);if(s!==w.s&&(t-(w.t||0)>90||s.slice(0,40)!==(w.s||'').slice(0,40))){w.s=s;w.t=t;L.push([t,p,[a[0],c]])}return}
 if(/^(engine|rocket|thruster|charge|spin|flame|forge)$/.test(p)){const s=p+JSON.stringify(a.map(v=>typeof v==='number'?+v.toFixed(2):v));if((w[p]||'')!==s&&t-(w[p+'t']||-99)>60||a[0]===0&&(w[p]||'')!==s){w[p]=s;w[p+'t']=t;L.push([t,p,a])}return}
 let v;try{v=JSON.parse(JSON.stringify(a))}catch(e){v=[]}L.push([t,p,v])}};
 Object.defineProperty(S,'ready',{get:()=>true});for(const k of Object.keys(S)){if(k==='ready'||k==='_'||k==='init'||k==='setPrefs'||k==='setEco'||k==='suspend')continue;if(k==='evo'){for(const j in S.evo)w(S.evo,j,'evo.'+j)}else if(typeof S[k]==='function')w(S,k,k)}}}"""
sys.path.insert(0,'/home/claude/tools')
from h import *
sc,PL,SEC=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]);AR=sys.argv[4] if len(sys.argv)>4 else None;LV=int(sys.argv[5]) if len(sys.argv)>5 else 6
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,140,250);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("()=>{window.__noev=1;window.__god=1}")
    if sc=='base':
      await ev("()=>__hold()");await pg.wait_for_timeout(300);await ev("()=>__reg()")
      await ev("s=>{for(let i=0;i<s*60;i++){__tick(1,1000/60);if(i===60)document.getElementById('app').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}}",SEC)
    else:
      await ev("([p,a,l])=>{__cg.setPl(p);__cg.rkUlAll();__cg.rgStart();if(a)__cg.setLvl(a,l)}",[PL,AR,LV]);await pg.wait_for_timeout(500);await ev("()=>__hold()");await pg.wait_for_timeout(300);await ev("()=>__reg()")
      if sc=='corsa':
        await ev("()=>{__tick(100,1000/60);const c=document.querySelector('canvas');__cg.rgPlayNow()}")
        r=await ev("""s=>{const c=__cg;let n=0,o=[];const F=s*60;while(n<F){n++;const st=c.s;if(st==='play'){c.freeze(0);c.rgStep(1/60,.85);__tick(1,1000/60)}else{c.freeze(1);__tick(1,1000/60);if(st==='evo'){if((window.__ev=(window.__ev||0)+1)>330){window.__ev=0;c.rgEvo()}}else if(st==='pick'){if((window.__pk=(window.__pk||0)+1)>200){window.__pk=0;c.rgAuto(0)}}else if(st==='shop'){if((window.__sh2=(window.__sh2||0)+1)>420){window.__sh2=0;document.getElementById('leaveB').click()}}else if(st==='wait'||st==='count'||st==='intro'){if((window.__wt=(window.__wt||0)+1)>60){window.__wt=0;c.rgPlayNow()}}else if(st==='over')break}if(n%600===0)o.push(st)}return o.join()}""",SEC);print(r)
      elif sc=='boss':# ingresso completo, scontro, morte
        await ev("()=>{__cg.rgPlayNow();__cg.jump('arena');__tick(30,1000/60)}")
        r=await ev("""s=>{const c=__cg;let n=0,L=[];c.freeze(1);const F=s*60;let v=0;while(n<F){n++;const q=c.bsL();const cine=q&&(c.bsL().st==='enter');if(q&&!cine){if(!v){v=n;L.push('fine ingresso '+(n/60).toFixed(1))}c.freeze(0);const st=c.s;if(st==='play')c.rgStep(1/60,.9);__tick(1,1000/60);if(n===v+Math.round((F-v)*.45))c.bossHp(.49);if(n===F-60*9)c.bossKill()}else{c.freeze(1);if(cine&&n%50===0)window.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));__tick(1,1000/60)}}return L.join()+' '+c.s}""",SEC);print(r)
      elif sc=='zarko':
        await ev("()=>{__cg.rgPlayNow();__tick(20,1000/60);__cg.setCoins(400);__cg.jump('shop');__cg.shopNow()}")
        await ev("s=>{for(let i=0;i<s*60;i++){__tick(1,1000/60)}}",SEC)
      elif sc=='volo':
        await ev("()=>{__cg.rgPlayNow();__cg.jump('arena');__cg.bossNow();for(let i=0;i<200;i++){__cg.sim(1/60);__cg.vsSkip()}__tick(10,1000/60);__cg.bossKill()}")
        r=await ev("s=>{let o='';for(let i=0;i<s*60;i++){__tick(1,1000/60);if(i%60===0)o+=__cg.s+' '}return o}",SEC);print(r)
      elif sc=='casino':
        await ev("()=>{const c=__cg;window.__cz='bj';c.ptSet(['strada','boss','zarko','strada','boss'],2);c.rgPlayNow();c.rgSet({coins:900,hp:60});c.czDust(60);let n=0;while(c.s!=='shop'&&n++<4000){if(c.s==='play'){c.rgStep(1/60,1)}if(c.ship==='land')c.rgShip();__tick(1,1000/60)}}")
        r=await ev("s=>{const c=__cg,b=()=>[...document.querySelectorAll('#czS [data-a]')].filter(e=>!e.disabled).map(e=>e.dataset.a);let o=[c.s],i=0,go=0;for(i=0;i<s*60;i++){__tick(1,1000/60);if(i%70===69){const B=b(),h=x=>B.includes(x);let p=null;if(c.cz.v==='hall')p=h('sit')?'sit':'leave';else if(c.cz.v==='bet')p=go++%2?'go':B.find(x=>x[0]==='r')||'b1';else if(c.cz.v==='play')p=B.find(x=>x[0]==='i');else p=h('again')?'again':'up';o.push(c.cz.v+':'+p);if(p)c.czAct(p)}}return o.join(' ')}",SEC);print(r[:1500])
      elif sc=='finale' or sc=='inizio':
        if sc=='inizio':
          await ev("()=>{window.__man=0;__cg.menu();const t=document.getElementById('mvTitle');t&&t.click()}");await pg.wait_for_timeout(3500);await ev("()=>__hold()");await pg.wait_for_timeout(300);await ev("()=>{window.__log.length=0}")
        await ev("k=>{__cg.sto(k)}",1 if sc=='finale' else 0)
        r=await ev("s=>{let o='';for(let i=0;i<s*60;i++){__tick(1,1000/60);if(i%300===299&&__cg.stoS().i<3&&__cg.stoS().on===1)window.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),document.getElementById('sto').click();if(i%120===0)o+=JSON.stringify(__cg.stoS())+' '}return o}",SEC);print(r[:900])
      elif sc=='morte':
        await ev("()=>{__cg.rgPlayNow();window.__god=0}")
        r=await ev("s=>{const c=__cg;let o=[];for(let i=0;i<s*60;i++){if(i===480){c.hurtNow(9999);c.hurtNow(9999)}if(c.s==='evo'&&i%60===0)c.rgEvo();if(i<480&&c.s!=='play'&&c.s!=='evo'&&i%30===0)c.rgPlayNow();if(c.s==='play'&&i<480){c.freeze(0);c.rgStep(1/60,.9)}else c.freeze(1);__tick(1,1000/60);if(i%60===0)o.push(c.s)}return o.join()}",SEC);print(r)
    L=await ev("()=>window.__log");S_=[e for e in L if e[1]=='scene'];S_ and L.append([max(L[-1][0]+100,SEC*1000)]+S_[-1][1:]);f=f'/home/claude/aud/log/{sc}{PL}{"_"+AR if AR else ""}.json';json.dump(L,open(f,'w'));C={}
    for t,k,a in L:
      if k not in('scene','engine'):q=k+(f'({a[0]})' if a and isinstance(a[0],str) else '');C[q]=C.get(q,0)+1
    print(f,len(L),'eventi',round(L[-1][0]/1000,1) if L else 0,'s; errori',er[:3]);print(' '.join(f'{k}:{v}' for k,v in sorted(C.items(),key=lambda q:-q[1])[:60]));await b.close()
asyncio.run(main())
