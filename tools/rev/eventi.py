# eventi sonori chiesti dal gioco in una corsa intera del bot: quante volte al minuto di gioco, e quali scene passano da SND.scene. python3 eventi.py ; P0 pianeta di partenza, RV rover, GOD=1 invulnerabile. Il bot salta cinematiche e volo: per quelli vedere docs/audio.md
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 1;g=os.environ.get
JS="""async([P0,SK,GOD,RV,UL,ONE])=>{const c=__cg,sl=ms=>new Promise(r=>setTimeout(r,ms));c.menu();c.setPl(P0);window.__god=GOD;if(UL)c.rkUlAll();c.cpSet({planets:5,rs:null});c.rkWear(RV);c.rgStart();
 let g=0,t=0,t0=0,last=null,L=[],f=0;
 while(g++<30000){const s=c.s,I=c.frI;
  if(I&&s==='play'&&I[2]!==last){if(last!=null)L.push(Math.round(t-t0)+'s');t0=t;last=I[2];L.push('P'+I[2]+' ogg'+I[3]+' '+I[4]+I[5]+' $'+I[6]+' D'+I[8]+'/'+I[9])}
  if(s==='play'){c.vsSkip();c.rgFull();const r=c.rgStep(1,SK);t+=r[0];if(c.phase==='exit'&&c.ship==='land')c.rgShip();if(ONE&&last!==P0)break;if(t-t0>900){L.push('BLOCCO '+JSON.stringify(c.pt));break}}
  else if(s==='evo')c.rgEvo();else if(s==='wait'||s==='count'||s==='intro')c.rgPlayNow();
  else if(s==='pick'){const l=c.rg.list,k=c.rg.kind;if(l.length>1&&k!=='patto'&&k!=='bivio')L.push('!! scelta '+k);if(k==='armeria'){const ok=l.findIndex(x=>+x.split(':')[1]<=c.rg.co);if(ok<0||(c.rg.it||0)&&I[5]>=8)c.rgLeave();else c.rgAuto(ok)}else if(k==='patto'){if(c.rg.hp>70)c.rgAuto(0);else c.rgLeave()}else c.rgAuto(0)}
  else if(s==='shop'){const z=c.zlist?c.zlist():[],i=z.findIndex(x=>x[0]==='item'&&x[3]<=c.rg.co);if(i>=0){c.rgSet({coins:c.rg.co-z[i][3]});c.rgGive(z[i][1],1)}c.rgHeal();document.getElementById('leaveB').click()}
  else if(s==='over'||s==='dep'||s==='warp'||s==='menu'){if(document.getElementById('over').hidden===false)break;f++;await sl(90);c.frSkip();if(f>400){L.push('FERMO '+s);break}}
  else{L.push('?? '+s);break}
  if(g%16===0)await sl(0)}
 L.push(Math.round(t-t0)+'s');return{L:L.join(' | '),t:Math.round(t),o:document.getElementById('oT').textContent,p:last,nu:c.rk.nu,d:document.getElementById('oDeath').textContent.slice(0,40)}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,200,356);er=[];pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:500]));await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{SND.init();window.__sndLog=[];window.__sc={};const f=SND.scene;SND.scene=(n,i)=>{const k=n+(i.pause?'+pausa':'');__sc[k]=(__sc[k]||0)+1;f(n,i)}}")
    r=await pg.evaluate(JS,[int(g('P0','0')),float(g('SK','0.8')),int(g('GOD','1')),g('RV','telaio'),int(g('UL','1')),int(g('ONE','0'))])
    C=await pg.evaluate("()=>{const C={};for(const [k,a] of __sndLog){const q=k+(typeof a[0]==='string'?'('+a[0]+')':'');C[q]=(C[q]||0)+1}return C}");m=r['t']/60
    print(r['o'],'pianeta',r['p'],'minuti di gioco',round(m,1));print('  '.join(f"{k} {v/m:.1f}" for k,v in sorted(C.items(),key=lambda q:-q[1])))
    print('scene',await pg.evaluate("()=>__sc"),'errori',er[:2]);await b.close()
asyncio.run(main())
