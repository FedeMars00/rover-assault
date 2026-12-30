"""video del gioco vero a 30 fotogrammi, con il registro dei suoni: python3 video.py id tipo pianeta zona secondi -> /home/claude/proto/v/<tipo>_<id>.mp4 (muto) e .json
tipo: boss (compreso l'ingresso), strada, tempesta, tunnel, caccia... SK=passi da saltare prima di riprendere. Poi montaggio.py per unire e aggiungere l'audio (8.19.0)"""
import asyncio,sys,os,json,subprocess
os.environ['REPO']=os.environ.get('REPO','/home/claude/dev');ST,W,PL,LV,SEC=int(sys.argv[1]),sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5]);SK=int(os.environ.get('SK','60'));AT=os.environ.get('AT','')
os.environ['INIT']=('window.__it="'+os.environ['IT']+'";' if os.environ.get('IT') else '')+('window.__fk="'+os.environ['FK']+'";' if os.environ.get('FK') else '')+f"let _s=4242;Math.random=()=>{{_s=(_s*16807)%2147483647;return _s/2147483647}};"
os.environ['DPR']='1.5';sys.path.insert(0,'/home/claude/tools')
from h import *
REG="""()=>{window.__T=0;window.__log=[];const L=window.__log,S=window.SND,w=(o,k,p)=>{const f=o[k];o[k]=function(...a){if(p==='tick')return;const t=+window.__T.toFixed(1);
 if(p==='scene'){const c=Object.assign({},a[1]);for(const j in c)if(typeof c[j]==='number')c[j]=+c[j].toFixed(3);const s=JSON.stringify([a[0],c]);if(s!==w.s&&t-(w.t||-99)>90){w.s=s;w.t=t;L.push([t,p,[a[0],c]])}return}
 if(/^(engine|rocket|thruster|charge|spin|flame|forge)$/.test(p)){const s=p+JSON.stringify(a.map(v=>typeof v==='number'?+v.toFixed(2):v));if((w[p]||'')!==s&&t-(w[p+'t']||-99)>60||a[0]===0&&(w[p]||'')!==s){w[p]=s;w[p+'t']=t;L.push([t,p,a])}return}
 let v;try{v=JSON.parse(JSON.stringify(a))}catch(e){v=[]}L.push([t,p,v])}};
 Object.defineProperty(S,'ready',{get:()=>true});for(const k of Object.keys(S)){if(k==='ready'||k==='_'||k==='init'||k==='setPrefs'||k==='setEco'||k==='suspend')continue;if(k==='evo'){for(const j in S.evo)w(S.evo,j,'evo.'+j)}else if(typeof S[k]==='function')w(S,k,k)}}"""
K=W
GO="""([pl,k])=>{const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.setLvl('blaster',10);c.rgPlayNow();const L=[];for(let i=0;i<6;i++)L.push({k:i===2?k:i===5?'boss':'strada',z:0,n:i});c.ptSet(L,k==='boss'?5:2);c.rgPlayNow();window.__hold=1}"""
VIRT="""()=>{const b=performance.now();performance.now=()=>b+window.__T;const Q=window.__Q=[];window.setTimeout=(f,ms,...a)=>{Q.push([window.__T+(ms||0),f,a]);return 1e9+Q.length};window.__run=()=>{for(let i=0;i<Q.length;i++)if(Q[i]&&Q[i][0]<=window.__T){const q=Q[i];Q[i]=0;q[1](...q[2])}}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:400]));await pg.wait_for_timeout(700)
    await ev("([pl,k,z,sk])=>{const c=__cg;c.lang&&c.lang('it');window.__god=1;window.__noev=1;c.setPl(pl);c.vs0();c.rgStart();c.setLvl('blaster',10);c.rgPlayNow();c.ptSet(k==='boss'?[{k:'agguato',z:0,n:3},{k:'boss',z:3,n:8}]:k==='tunnel'?[{k:'passo',u:k,z:0,n:1},{k:'strada',z:1,n:2},{k:'boss',z:3,n:8}]:[{k,z,n:2},{k:'strada',z,n:4},{k:'boss',z:3,n:8}],0);c.rgPlayNow();if(k==='boss'){window.__nosp=1;for(let i=0;i<6000;i++){if(c.aw().n&&c.vst)break;if(c.s==='evo'){c.rgEvo();c.rgPlayNow()}c.sim(1/60);if(c.ph.startsWith('arena'))break}}else for(let i=0;i<sk;i++)c.sim(1/60);c.passo(1)}",[PL,W.split('_')[0],LV,SK])
    await ev(REG);await ev(VIRT)
    await pg.add_style_tag(content="#fly,.toast,#toast,#toasts,#banner{display:none!important}")
    os.makedirs('/home/claude/proto/v',exist_ok=True);d=f'/tmp/fr_{W}_{ST}';subprocess.run(['rm','-rf',d]);os.makedirs(d);F=int(SEC*60)
    for f in range(0,F,2):
      await ev("([f,tl])=>{const t=f/60;if(tl)__cg.rx.tx=Math.sin(t*.9)*2.2;for(let i=0;i<2;i++){__T+=1000/60;__run();__cg.passo(1)}}",[f,1 if W.startswith('boss') and f>780 else 0]);await pg.screenshot(path=f'{d}/{f//2:04d}.jpg',type='jpeg',quality=95)
    L=await ev("()=>window.__log");json.dump(L,open(f'/home/claude/proto/v/{W}_{ST}.json','w'))
    subprocess.run(['ffmpeg','-y','-v','error','-r','30','-i',f'{d}/%04d.jpg','-vf','crop=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p',f'/home/claude/proto/v/{W}_{ST}.mp4']);print(W,ST,len(L),'suoni',er[:3]);await b.close()
asyncio.run(main())
