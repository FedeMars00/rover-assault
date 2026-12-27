/* Rover Assault · motore audio procedurale (Web Audio): mixer, loop, musica adattiva, effetti */
/* REGOLA DELL'UTENTE, definitiva (25 dicembre 2026): NESSUNA MELODIA PRINCIPALE in tutto il gioco. Le partiture soliste dei temi, dei boss, di Zarko, della home e della
   sconfitta sono state CANCELLATE, insieme all'interruttore che le spegneva e al laboratorio che le riaccendeva. Non riscriverle, nemmeno in altra forma (motivi fissi, richiami,
   frasi di uno strumento solista). La musica e' fatta di accordi, bassi, pad, bordoni, arpeggi e percussioni. Controllo: tools/rev/nolead.py */
(function(){
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
let FBP=0,ECO=false,MG=1,mCrunch=null,VM=1,ctx=null,master,comp,busS,busM,busA,musLP,revIn,dlyIn,revS,revM,dlyS,dlyM,crunch,nBuf,ready=false;
/* volumi 0..1 (musica, effetti). Curva percettiva v^2. Effetti e ambiente: busS/busA; musica: busM. Anche le mandate di riverbero e delay
   passano da un guadagno per bus (revS/revM, dlyS/dlyM): con un volume a zero niente di quel bus arriva all'uscita. Entrambi a zero = contesto sospeso. */
const prefs={mv:1,sv:1},vc=v=>v*v,MUSL=.34;let musK=1;
const lastT={};
const mf=m=>440*Math.pow(2,(m-69)/12);
const P=x=>clamp((x||0)/5,-1,1)*.75;
const att=z=>z==null?1:clamp(1-(-z-6)/48,.22,1);
function ok(k,ms){const t=performance.now();if(lastT[k]&&t-lastT[k]<ms)return false;lastT[k]=t;return true}
function G(v,dest){const g=ctx.createGain();g.gain.value=v;if(dest)g.connect(dest);return g}

function init(){
 if(ctx){if((ctx.state==='suspended'||ctx.state==='interrupted')/* iOS: telefonata, Siri */&&(prefs.mv>0||prefs.sv>0))ctx.resume().catch(()=>{});return true}
 try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
 comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.25;
 master=G(.9);master.connect(comp);comp.connect(ctx.destination);
 busS=G(vc(prefs.sv),master);busW=G(1,busS);busA=G(vc(prefs.sv),master);
 musLP=ctx.createBiquadFilter();musLP.type='lowpass';musLP.frequency.value=20000;musLP.Q.value=.7;mDuck=G(1,master);musLP.connect(mDuck);
 busM=G(MUSL*vc(prefs.mv),musLP);
 const conv=ctx.createConvolver();const l=ctx.sampleRate*2.6,b=ctx.createBuffer(2,l,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l,2.6)*(i<ctx.sampleRate*.01?i/(ctx.sampleRate*.01):1)}
 conv.buffer=b;revIn=G(1);revIn.connect(conv);conv0=conv;convG=G(.3,master);conv.connect(convG);revS=G(vc(prefs.sv),revIn);revM=G(vc(prefs.mv),revIn);
 const dly=ctx.createDelay(1.2);dly.delayTime.value=.33;const fb=G(.34),dlf=ctx.createBiquadFilter();dlf.type='lowpass';dlf.frequency.value=2600;
 dlyIn=G(1);dlyIn.connect(dly);dly.connect(dlf);dlf.connect(fb);fb.connect(dly);dlf.connect(G(.55*MUSL,master));dlyS=G(vc(prefs.sv),dlyIn);dlyM=G(vc(prefs.mv),dlyIn);
 crunch=ctx.createWaveShaper();const n=1025,cv=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cv[i]=Math.tanh(x*3.2)}crunch.curve=cv;crunch.connect(busS);mCrunch=ctx.createWaveShaper();mCrunch.curve=cv;const mcg=G(.7,busM);mCrunch.connect(mcg);
 const nl=ctx.sampleRate*2;nBuf=ctx.createBuffer(1,nl,ctx.sampleRate);const nd=nBuf.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
 ready=true;kWarm();space(M.planet|0);return true;
}
function env(g,t,a,d,v,hold){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(hold)g.gain.setValueAtTime(v,t+a+hold);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,a+(hold||0)+.01))}
function route(g,o,t,d){
 let out=g;
 if(o.pan&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=clamp(o.pan,-1,1);g.connect(p);out=p}
 if(o.dst)out.connect(o.bus==='m'?mCrunch:crunch);else out.connect(o.bus==='m'?busM:o.bus==='a'?busA:busS);
 if(o.rev){const s=G(o.rev);out.connect(s);s.connect(o.bus==='m'?revM:revS)}
 if(o.dl){const s=G(o.dl);out.connect(s);s.connect(o.bus==='m'?dlyM:dlyS)}
}
function filt(node,o,t,d){if(!o.q)return node;const f=ctx.createBiquadFilter();f.type=o.q[0];f.frequency.setValueAtTime(o.q[1],t);if(o.q[2])f.frequency.exponentialRampToValueAtTime(Math.max(30,o.q[2]),t+(o.qt||d));f.Q.value=o.q[3]||1;node.connect(f);return f}
function T(o){
 if(!ready)return;const t=o.at!=null?o.at:ctx.currentTime+(o.t||0),d=o.d||.2,os=ctx.createOscillator(),g=ctx.createGain();
 os.type=o.type||'square';os.frequency.setValueAtTime(o.f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+(o.ft||d));if(o.det)os.detune.value=o.det;
 if(o.vib){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+d+.05)}
 const n=filt(os,o,t,d);env(g,t,o.a||.002,d,(o.v||.1)*(o.bus==='m'?MG:VM),o.hold);n.connect(g);route(g,o,t,d);os.start(t);os.stop(t+d+.06);
}
function N(o){
 if(!ready)return;const t=o.at!=null?o.at:ctx.currentTime+(o.t||0),d=o.d||.2,s=ctx.createBufferSource(),g=ctx.createGain();
 s.buffer=nBuf;s.loop=true;if(o.rate)s.playbackRate.value=o.rate;
 const n=filt(s,o,t,d);env(g,t,o.a||.002,d,(o.v||.1)*(o.bus==='m'?MG:VM),o.hold);n.connect(g);route(g,o,t,d);s.start(t,Math.random()*1.5);s.stop(t+d+.06);
}

/* ================= BOTTEGA DEI SUONI (5.2.0, richiesta utente: tutto generato nel gioco, ma ricco e pieno di dettagli) =================
   Ogni suono e' composto a strati (schiocco, corpo, timbro del materiale, coda) campione per campione, in 4 versioni diverse, una volta sola e a tempo perso
   (KIT.warm); quando serve si suona la versione gia' pronta: un nodo solo invece di 6-12 oscillatori, quindi piu' ricco E piu' leggero di prima.
   play(): intonazione che varia, posizione, riverbero del pianeta, priorita' pr (0 riempitivo, 1 armi, 2 pericolo e rover colpito) e tetto alle voci. */
const KSR=32000,KIT={b:{},q:[],n:0,i:{},busy:0};
const kExp=(x,k)=>Math.exp(-k*x);
/* rumore filtrato: f0->f1 taglio che scorre, m 'l'|'h'|'b', q risonanza, a attacco, k rapidita' della coda, g densita' (1 pieno, <1 granuli) */
function kN(B,o){const t0=(o.t||0)*KSR|0,n=Math.min(B.length-t0,o.d*KSR|0),f0=o.f0||1000,f1=o.f1||f0,R=1/(o.q||.7),a=(o.a||.001)*KSR,k=o.k||6,v=o.v,m=o.m||'l',g=o.g==null?1:o.g;let s1=0,s2=0,h=0;
 for(let i=0;i<n;i++){const x=i/n;if(!(i&15))h=Math.tan(Math.PI*Math.min(.47,f0*Math.pow(f1/f0,x)/KSR));let w=Math.random()*2-1;if(g<1&&Math.random()>g)w=0;else if(g<1)w*=2.2;
  const hp=(w-(R+h)*s1-s2)/(1+R*h+h*h),bp=h*hp+s1,lp=h*bp+s2;s1=h*hp+bp;s2=h*bp+lp;B[t0+i]+=(m==='l'?lp:m==='h'?hp:bp*R)*v*(i<a?i/a:kExp(x,k)*(1-x))}}
/* oscillatore: f->f2 con caduta esponenziale pc, w onda, fm [rapporto, indice, indice finale] */
function kO(B,o){const t0=(o.t||0)*KSR|0,n=Math.min(B.length-t0,o.d*KSR|0),f=o.f,f2=o.f2||f,pc=o.pc||5,a=(o.a||.001)*KSR,k=o.k||5,w=o.w||'s',fm=o.fm;let p=Math.random(),pm=0,lp=0;const c=o.lp?1-Math.exp(-2*Math.PI*o.lp/KSR):1;
 for(let i=0;i<n;i++){const x=i/n,fr=f2+(f-f2)*kExp(x,pc);let q=0;if(fm){pm+=fr*fm[0]/KSR;q=Math.sin(pm*6.2832)*(fm[2]+(fm[1]-fm[2])*kExp(x,4))/6.2832}p+=fr/KSR;const u=p+q,z=u-Math.floor(u);
  let y=w==='s'?Math.sin(z*6.2832):w==='w'?2*z-1:w==='q'?(z<.5?.8:-.8):1-4*Math.abs(z-.5);lp+=(y-lp)*c;B[t0+i]+=lp*o.v*(i<a?i/a:kExp(x,k)*(1-x))}}
/* pezzo di materia: rumore stretto attorno a p [frequenza, durata, forza], si spegne subito. 5.2.1 (richiesta utente: "sembra una lattina vuota", "una campana"):
   MAI toni puri che restano a vibrare negli impatti, e ogni colpo ha un corpo che cade tra 100 e 600 Hz, la zona piena che un telefono riesce a rendere */
function kP(B,o){for(const [f,d,g] of o.p)kN(B,{t:o.t,d:d*2.6,v:o.v*g*1.5,m:'b',f0:f*(o.r||1)*1.15,f1:f*(o.r||1)*.8,q:1.5,k:5})}
/* scoppiettio: n schiocchi sparsi in d secondi, piu' fitti all'inizio */
function kC(B,o){for(let i=0;i<o.n;i++){const u=Math.pow(Math.random(),o.e||1.8);kN(B,{t:(o.t||0)+u*o.d,d:rnd(.004,o.l||.014),v:o.v*rnd(.35,1)*(1-u*.7),m:o.m||'b',f0:rnd(o.f0,o.f1),q:o.q||1.6,k:5})}}
const kS=(B,d)=>{const g=1/Math.tanh(d);for(let i=0;i<B.length;i++)B[i]=Math.tanh(B[i]*d)*g};
/* finitura: s alza le frequenze sopra i ~600 Hz (gli altoparlanti dei telefoni non rendono i bassi: senza, i colpi sparirebbero), poi porta al picco voluto */
const kFin=(B,pk,s)=>{let m=0;if(s){let l=0;const c=1-Math.exp(-6.2832*600/KSR);for(let i=0;i<B.length;i++){l+=(B[i]-l)*c;B[i]+=(B[i]-l)*s}for(let i=0;i<B.length;i++)m=Math.max(m,Math.abs(B[i]));for(let i=0;i<B.length;i++)B[i]=Math.tanh(B[i]/m*1.6);m=0}for(let i=0;i<B.length;i++)m=Math.max(m,Math.abs(B[i]));const g=m>0?pk/m:0,f=KSR*.012|0;for(let i=0;i<B.length;i++)B[i]*=g*(i>B.length-f?(B.length-i)/f:1)};
const KSH={l_ht:2.2,l_gu:1.6,l_gw:.6,l_thB:2.4,l_sub:2.8,l_hm:2,l_th:.9,l_sv:1.4,gatV:.8,perforante:.5,perfH:.6,ventaglio:.6,ricerca:.5,ricB:.8,ricH:1.2,ricX:2,fiaW:1.4,fiaX:1.3,sonico:3.4,sonB:2.8,sonR:1.2,ign:.8,boost:1.4,land:.6,blaster:.5,blasterC:.8,blasterH:.9,fulmine:1.4,hit3:2.5,boomS:1.6,boomB:2.4,hurt:.9,hurtH:1.1,die3:.8};
/* LASER (7.4.0, richiesta utente: chi spara luce deve suonare come un laser, niente di metallico). Il segno di un laser e' UNA nota che precipita (o sale) in un attimo: due onde piene quasi uguali
   che scendono insieme da f a f2, un corpo tondo sotto, un filo d'aria. Mai scatti secchi, mai toni che restano a vibrare, rapporti fm solo interi (gli altri danno il timbro di lamiera) */
function kL(B,o){const t=o.t||0,d=o.d,f=o.f,f2=o.f2,v=o.v||1,pc=(o.pc||6)*(f>f2?.55:1),k=(o.k||4)*.85,a=o.a||.002,lp=o.lp||4200;/* pc: caduta non troppo svelta, altrimenti la nota sparisce prima di sentirsi e resta solo il tonfo */kO(B,{t,d,f,f2,pc,v:v*.95,w:'w',lp,k,a});kO(B,{t,d,f:f*1.011,f2:f2*1.006,pc,v:v*.8,w:'w',lp,k,a});kO(B,{t,d,f:f*.5,f2:f2*.5,pc,v:v*.5,w:'s',k,a,fm:[1,1.6,0]});
 if(o.b)kO(B,{t,d:d*1.1,f:o.b,f2:o.b*.35,pc:5,v:v*.28,k:k+1.5,a});if(o.n)kN(B,{t,d:d*.9,v:o.n,m:'b',f0:Math.min(6000,f*1.3),f1:Math.max(300,f2*1.6),q:1.1,a:.004,k:k+.5})}
/* RICETTE: [secondi, picco, compositore(B, variazione), priorita', riverbero] */
const KR={
 /* BLASTER: schiocco morbido, corpo pieno che cade, botta bassa, sbuffo */
 /* STRATI (7.6.0): mattoni corti della regia (FLM), senza note. Due varianti l'uno */
 l_wS:[.2,.5,(B,r)=>kN(B,{d:.2,v:1,m:'b',f0:1500*r,f1:3800,q:.7,a:.09,k:2.6}),1,.06],
 l_wM:[.5,.55,(B,r)=>{kN(B,{d:.5,v:1,m:'b',f0:480*r,f1:2500,q:.7,a:.22,k:2.2});kN(B,{d:.48,v:.8,m:'l',f0:950,f1:260,a:.2,k:2.4})},1,.12],
 l_wL:[1.3,.6,(B,r)=>{kN(B,{d:1.3,v:1,m:'b',f0:260*r,f1:1700,q:.6,a:.5,k:1.9});kN(B,{d:1.25,v:1.1,m:'l',f0:620,f1:150,a:.5,k:1.8})},1,.22],
 l_wR:[.56,.6,(B,r)=>{kN(B,{d:.55,v:1,m:'b',f0:420*r,f1:3400,q:.7,a:.53,k:.2});kN(B,{d:.55,v:.8,m:'l',f0:200,f1:1100,a:.53,k:.2})},1,.05],
 l_wRL:[1.31,.62,(B,r)=>{kN(B,{d:1.3,v:1,m:'l',f0:160*r,f1:2600,a:1.26,k:.2});kN(B,{d:1.3,v:.9,m:'b',f0:300,f1:1900,q:.7,a:1.26,k:.2})},1,.08],
 l_air:[.95,.35,(B)=>kN(B,{d:.95,v:1,m:'h',f0:5200,a:.4,k:2}),1,.3],
 l_tk:[.05,.5,(B,r)=>{kN(B,{d:.012,v:1.2,m:'b',f0:1700*r,q:.7});kP(B,{v:.7,r,p:[[900,.01,1],[1700,.006,.6]]})},1,.04],
 l_tk2:[.12,.6,(B,r)=>{kP(B,{v:1,r,p:[[420,.02,1],[950,.012,.6]]});kO(B,{d:.06,f:250*r,f2:140,v:.5,w:'t',k:5})},1,.05],
 l_lk:[.2,.6,(B,r)=>{for(const t of[0,.055])kP(B,{t,v:t?.9:.6,r:r*(t?.85:1.1),p:[[520,.016,1],[1300,.01,.7]]});kO(B,{t:.055,d:.09,f:170*r,f2:80,v:.7,w:'t',k:5})},1,.06],
 l_pf:[.3,.55,(B,r)=>{kN(B,{d:.28,v:1,m:'l',f0:1200*r,f1:200,a:.02,k:3.6});kO(B,{d:.1,f:150,f2:80,v:.25,k:5})},1,.08],
 l_th:[.36,.8,(B,r)=>{kO(B,{d:.26,f:200*r,f2:48,pc:6,v:1.1,w:'t',k:4.2});kN(B,{d:.2,v:1.3,m:'l',f0:1600,f1:170,k:4.4});kS(B,1.6)},1,.08],
 l_thB:[1.2,.9,(B,r)=>{kN(B,{d:.03,v:1,m:'l',f0:2600,k:4});kO(B,{d:.8,f:118*r,f2:26,pc:5,v:1.5,k:3.4});kN(B,{d:1.1,v:1,m:'l',f0:1100,f1:70,k:3.4});kC(B,{t:.03,n:16,d:.6,v:.3,f0:380,f1:1900,l:.026});kS(B,2)},1,.3],
 l_sub:[.95,.8,(B,r)=>{kO(B,{d:.92,f:82*r,f2:32,pc:3,v:1,a:.03,k:2.6});kO(B,{d:.5,f:164*r,f2:70,pc:4,v:.22,w:'t',a:.02,k:3.4})},1,.1],
 l_gr:[.6,.62,(B)=>kC(B,{n:28,d:.56,v:1,f0:450,f1:2600,l:.018,e:1.5}),1,.08],
 l_grL:[1.45,.62,(B)=>kC(B,{n:54,d:1.4,v:1,f0:380,f1:3200,l:.02,e:1.7}),1,.16],
 l_sh:[.85,.5,(B)=>kC(B,{n:44,d:.8,v:1,f0:3800,f1:7600,l:.006,e:1,q:1.1}),1,.35],
 l_cl:[.42,.5,(B,r)=>{for(let i=0;i<9;i++)kN(B,{t:i*.042,d:.045,v:(i%2?.6:1)*(1-i*.08),m:'b',f0:(i%2?1300:760)*r,q:.8,a:.012,k:3})},1,.1],
 l_sv:[.42,.45,(B,r)=>{kO(B,{d:.4,f:88*r,f2:165,pc:2,v:.8,w:'t',lp:700,a:.08,k:1.8});kN(B,{d:.38,v:.5,m:'b',f0:480,f1:900,q:1,a:.1,k:2})},1,.05],
 l_br:[1.25,.4,(B,r)=>{kN(B,{d:1.2,v:1,m:'b',f0:420*r,f1:640,q:1.6,a:.5,k:1.5});kN(B,{d:1.2,v:.4,m:'b',f0:1150*r,f1:900,q:1.6,a:.5,k:1.7})},1,.4],
 l_wt:[1.45,.55,(B)=>{kN(B,{d:1.4,v:1,m:'l',f0:300,f1:1200,a:.55,k:1.4});kN(B,{d:1.3,v:.5,m:'b',f0:700,f1:1700,q:.7,a:.7,k:1.4});for(let i=0;i<9;i++)kO(B,{t:rnd(.2,1.2),d:.09,f:rnd(260,420),f2:rnd(520,760),pc:2,v:.16,a:.01,k:4})},1,.24],
 l_bb:[.15,.5,(B,r)=>kO(B,{d:.14,f:300*r,f2:760*r,pc:2.4,v:1,a:.008,k:3.6}),1,.12],
 l_cr:[.55,.55,(B,r)=>{kN(B,{d:.03,v:1.2,m:'b',f0:2100,f1:1100,q:.6,k:5});for(let i=0;i<7;i++)kP(B,{t:Math.pow(i/7,1.4)*.34,v:.9*(1-i*.1),r:r*rnd(.8,1.5),p:[[560,.035,1],[1250,.025,.7],[2300,.014,.35]]});kC(B,{n:22,d:.45,v:.6,f0:1300,f1:4400,l:.01})},1,.14],
 l_wd:[.5,.6,(B,r)=>{for(let i=0;i<6;i++){const t=Math.pow(i/6,.75)*.4;kP(B,{t,v:1-i*.11,r:r*rnd(.75,1.35),p:[[360,.04,1],[840,.026,.7],[1580,.016,.4]]});kO(B,{t,d:.05,f:rnd(220,360),f2:120,v:.25,w:'t',k:6})}},1,.08],
 l_em:[.95,.58,(B)=>{kC(B,{n:40,d:.9,v:.8,f0:1400,f1:6000,l:.008,e:1.1});kN(B,{d:.8,v:.6,m:'b',f0:300,f1:950,q:.7,a:.2,k:2.4})},1,.1],
 l_ru:[.7,.62,(B,r)=>{let t=0;for(let i=0;i<17&&t<.62;i++){kN(B,{t,d:.026,v:.5+.5*Math.sin(i/17*3.14),m:'b',f0:(420+i*24)*r*rnd(.9,1.1),q:1.5,k:3.4});t+=.06-.0024*i+rnd(0,.008)}},1,.12],
 l_hs:[.65,.45,(B,r)=>{kN(B,{d:.62,v:1,m:'b',f0:3400*r,f1:1300,q:.6,a:.025,k:2.8});kN(B,{d:.3,v:.5,m:'l',f0:900,f1:300,a:.01,k:4})},1,.08],
 l_zp:[.15,.45,(B,r)=>kL(B,{d:.13,f:1900*r,f2:380,pc:5,k:3.6}),1,.08],
 l_kn:[1,.5,(B)=>{for(let i=0;i<10;i++)kP(B,{t:rnd(0,.85),v:rnd(.4,1),r:rnd(.7,1.2),p:[[290,.035,1],[680,.022,.6]]})},1,.14],
 l_hm:[1.05,.45,(B,r)=>{for(const f of[57,59.3,114.6])kO(B,{d:1,f:f*r,f2:f*r*1.12,pc:1,v:f>100?.35:.8,w:'t',lp:320,a:.45,k:1.6})},1,.14],
 /* gole e corpi (7.7.0): ringhio = treno di colpi, urlo e coro = aria in una gola, mai note */
 l_gw:[1.35,.6,(B,r)=>{let t=0;while(t<1.25){const e=Math.sin(Math.min(1,t/.3)*1.57)*(1-t/1.3);kN(B,{t,d:.05,v:e*rnd(.7,1),m:'b',f0:rnd(230,300)*r,f1:180,q:1.8,k:4});kN(B,{t,d:.04,v:e*.5,m:'b',f0:rnd(620,900)*r,q:2,k:5});t+=rnd(.026,.04)}kS(B,1.6)},1,.2],
 l_sc:[1.1,.5,(B,r)=>{for(let i=0;i<26;i++){const x=i/26,f=(900+1500*Math.sin(Math.min(1,x*1.7)*1.57)*(1-x*.6))*r;kN(B,{t:x,d:.06,v:Math.min(1,x*8)*(1-x)*rnd(.7,1),m:'b',f0:f,f1:f*.92,q:2.2,a:.01,k:2});kN(B,{t:x,d:.06,v:.4*Math.min(1,x*8)*(1-x),m:'b',f0:f*2.1,q:2,a:.01,k:2})}},1,.3],
 l_ch:[2.3,.45,(B,r)=>{for(const [f,v] of[[300,1],[640,.8],[1180,.45],[2300,.16]])kN(B,{d:2.25,v,m:'b',f0:f*r,f1:f*r*1.05,q:3.4,a:.95,k:1.1})},1,.6],
 l_mc:[1.45,.55,(B,r)=>{let t=0,g=.1;while(t<1.35){kP(B,{t,v:.6+.4*t,r:r*(.85+t*.3),p:[[340,.02,1],[820,.012,.5]]});kO(B,{t,d:.05,f:130*r,f2:70,v:.4,w:'t',k:5});t+=g;g=Math.max(.03,g*.9)}},1,.1],
 l_gl:[1.4,.5,(B,r)=>{kN(B,{d:1.3,v:1,m:'b',f0:760*r,f1:340*r,q:2.4,a:.3,k:1.6});kN(B,{d:1.2,v:.6,m:'b',f0:1500*r,f1:900,q:2.4,a:.4,k:1.8});for(let i=0;i<8;i++)kP(B,{t:rnd(.05,1.1),v:rnd(.4,.9),r:rnd(.8,1.5),p:[[900,.016,1],[2100,.01,.6]]})},1,.35],
 l_gu:[1,.5,(B,r)=>{for(let i=0;i<13;i++){const f=rnd(110,230)*r;kO(B,{t:rnd(0,.85),d:rnd(.07,.13),f,f2:f*rnd(1.7,2.4),pc:2,v:rnd(.4,1),a:.012,k:3.4})}kN(B,{d:.9,v:.35,m:'l',f0:500,f1:260,a:.2,k:2})},1,.16],
 l_fl:[.4,.6,(B,r)=>{kN(B,{d:.3,v:1.2,m:'l',f0:1300*r,f1:240,a:.012,k:3.6});kO(B,{d:.16,f:260*r,f2:110,pc:3,v:.6,k:4});for(let i=0;i<5;i++)kN(B,{t:rnd(.02,.24),d:.022,v:.5,m:'b',f0:rnd(500,1300),q:1.4,k:4})},1,.1],
 l_bn:[.65,.55,(B,r)=>{for(let i=0;i<12;i++)kP(B,{t:Math.pow(i/12,1.2)*.5+rnd(0,.02),v:1-i*.06,r:r*rnd(.8,1.3),p:[[620,.016,1],[1350,.01,.6]]})},1,.12],
 l_ht:[.5,.85,(B,r)=>{for(const [t,v] of[[0,1],[.2,.6]]){kO(B,{t,d:.2,f:150*r,f2:46,pc:5,v:1.2*v,w:'t',k:4});kN(B,{t,d:.1,v:.7*v,m:'l',f0:600,f1:150,k:4})}},1,.14],
 /* cose che cadono dall'alto (7.4.0): legno che si pianta e foglie; masso con la brace; penna che si pianta, quasi solo aria */
 cad2:[.8,.75,(B,r)=>{kO(B,{d:.2,f:190*r,f2:62,pc:5,v:1.3,w:'t',k:4.5});kN(B,{d:.09,v:1.4,m:'b',f0:900*r,f1:380,q:.9,k:4});kN(B,{d:.3,v:1,m:'l',f0:1800,f1:200,k:4.5});kC(B,{t:.05,n:22,d:.6,v:.45,f0:1200,f1:4200,l:.012,e:1.4});kS(B,1.7)},1,.12],
 cad3:[1.2,.88,(B,r)=>{kO(B,{d:.45,f:130*r,f2:30,pc:5,v:1.6,w:'t',k:3.8});kN(B,{d:.5,v:1.8,m:'l',f0:2600*r,f1:120,k:4});kC(B,{t:.06,n:30,d:1,v:.6,f0:500,f1:2600,l:.02,e:1.3});kN(B,{t:.08,d:1,v:.35,m:'h',f0:3200,a:.05,k:3});kS(B,2)},1,.18],
 cad4:[1.1,.7,(B,r)=>{kO(B,{d:.4,f:150*r,f2:44,pc:5,v:1.2,k:4});kN(B,{d:.28,v:1.1,m:'b',f0:3400*r,f1:700,q:.7,k:4});kN(B,{t:.05,d:.95,v:.6,m:'b',f0:1200,f1:3600,q:.7,a:.12,k:2.6});kS(B,1.4)},1,.26],
 blaster:[.26,.52,(B,r)=>{kL(B,{d:.2,f:2700*r,f2:210,pc:7,b:260,n:.18,k:4.2});kS(B,1.3)},1,.07],
 blasterC:[1,.9,(B,r)=>{kL(B,{d:.62,f:3600*r,f2:90,pc:5,b:230,n:.4,k:3.2,lp:5200});kL(B,{t:.03,d:.5,f:1500*r,f2:70,pc:5,v:.5,k:3.6});kN(B,{t:.05,d:.85,v:.35,m:'l',f0:1500,f1:120,a:.05,k:3});kS(B,1.7)},1,.18],
 blasterH:[.6,.72,(B,r)=>{kL(B,{d:.32,f:1700*r,f2:70,pc:6,b:200,n:.5,k:4});kN(B,{d:.24,v:.8,m:'l',f0:3200,f1:240,k:5});kS(B,1.6)},1,.12],
 blasterR:[.36,.32,(B,r)=>{kL(B,{d:.3,f:380*r,f2:1900,pc:3,v:.8,a:.05,k:1.8,lp:3600});kL(B,{t:.24,d:.1,f:2200*r,f2:1100,pc:4,v:.5,k:4})},1,.08],
 /* FULMINE: strappo, treno di scariche, tuono che rotola */
 fulmine:[1.5,.8,(B,r)=>{kN(B,{d:.012,v:1.4,m:'h',f0:1900});for(let i=0,t=.004;i<18;i++){kN(B,{t,d:rnd(.006,.024),v:rnd(.5,1.2)*(1-i/20),m:'b',f0:rnd(1100,4200),q:.7,k:6});t+=rnd(.004,.02)+i*.0016}
   kN(B,{d:.26,v:1,m:'l',f0:6000,f1:500,k:5});kO(B,{d:.2,f:300*r,f2:60,pc:7,v:.8,w:'t',k:5});kO(B,{d:.34,f:130,f2:36,pc:6,v:1.1,k:4.5});
   kN(B,{t:.06,d:1.4,v:.42,m:'l',f0:950,f1:70,a:.05,k:3.2});for(let i=0;i<4;i++)kN(B,{t:.16+i*rnd(.13,.2),d:.3,v:.24*(1-i*.2),m:'l',f0:rnd(340,620),f1:90,a:.05,k:4});kS(B,2)},1,.24],
 fulmineS:[.2,.45,(B,r)=>{for(let i=0,t=0;i<7;i++){kN(B,{t,d:rnd(.006,.016),v:rnd(.6,1.2),m:'b',f0:rnd(1300,4600),q:.8,k:5});t+=rnd(.004,.016)}kO(B,{d:.08,f:340*r,f2:110,v:.78,w:'t',k:5});kN(B,{d:.12,v:.52,m:'l',f0:3800,f1:700,k:6})},0,.08],
 /* GATLING, PERFORANTE, VENTAGLIO, ACULEI (5.4.0) */
 gatling:[.15,.46,(B,r)=>{kL(B,{d:.115,f:3100*r,f2:420,pc:6,b:300,n:.12,k:4.6,lp:4600});kS(B,1.2)},1,.04],
 gatV:[1.3,.8,(B,r)=>{kL(B,{d:.9,f:1900*r,f2:60,pc:3,b:150,n:.5,k:2.6});kN(B,{t:.02,d:1.1,v:.8,m:'l',f0:2600,f1:200,a:.05,k:2.8});kS(B,1.5)},1,.16],
 perforante:[.95,.9,(B,r)=>{kL(B,{d:.6,f:4600*r,f2:130,pc:6.5,b:210,n:.35,k:3,lp:6200});kL(B,{t:.012,d:.42,f:2300*r,f2:95,pc:6,v:.55,k:3.4});kO(B,{t:.02,d:.5,f:150,f2:60,v:.22,a:.02,k:4});kN(B,{t:.03,d:.8,v:.3,m:'b',f0:3800,f1:500,q:.8,a:.04,k:3});kS(B,1.6)},1,.2],
 perfH:[.34,.72,(B,r)=>{kL(B,{d:.2,f:1500*r,f2:110,pc:6,b:190,n:.5,k:4.2});kN(B,{d:.16,v:.9,m:'l',f0:3000,f1:300,k:5});kS(B,1.5)},1,.08],
 perfR:[.5,.5,(B,r)=>{kL(B,{d:.4,f:240*r,f2:2600,pc:2.6,a:.12,k:1.5,n:.2});kL(B,{t:.36,d:.13,f:2600*r,f2:700,pc:5,v:.7,k:4})},1,.14],
 ventaglio:[.6,.88,(B,r)=>{for(const [t,f] of[[0,2900],[.014,2250],[.03,3500],[.046,1800]])kL(B,{t,d:.26,f:f*r,f2:f*.055,pc:6.5,v:.55,n:.14,k:4});kO(B,{d:.3,f:230*r,f2:58,pc:5,v:.4,k:4.5});kN(B,{t:.03,d:.45,v:.4,m:'l',f0:2600,f1:260,a:.03,k:3.6});kS(B,1.6)},1,.14],
 aculei:[.13,.4,(B,r)=>{kL(B,{d:.095,f:3800*r,f2:950,pc:5,n:.12,k:4.6,lp:5200})},1,.03],
 acuH:[.12,.36,(B,r)=>{kL(B,{d:.08,f:1300*r,f2:260,pc:6,n:.3,b:240,k:5})},0,.03],
 acuB:[.6,.7,(B,r)=>{for(let i=0;i<8;i++)kL(B,{t:i*.02+rnd(0,.014),d:.12,f:rnd(2600,4200)*r,f2:rnd(500,900),pc:5,v:rnd(.4,.7),n:.1,k:4.4});kO(B,{d:.2,f:260*r,f2:70,v:.7,k:4.5});kS(B,1.4)},1,.1],
 acuR:[.5,.6,(B,r)=>{for(let i=0;i<4;i++)kL(B,{t:i*.05,d:.12,f:(700+i*330)*r,f2:(1500+i*520)*r,pc:2.6,v:.5,a:.02,k:3});kL(B,{t:.24,d:.16,f:2900*r,f2:420,pc:6,b:260,k:4.2})},1,.07],
 /* RICERCA, LANCIAFIAMME, ONDA SONICA, GELO (5.5.0): niente toni puri, solo aria, colpi sordi e materia */
 ricerca:[.6,.66,(B,r)=>{kL(B,{d:.12,f:620*r,f2:2500,pc:2.4,a:.01,k:1.6,b:210,v:.8});kL(B,{t:.09,d:.42,f:2500*r,f2:520,pc:3.2,v:.62,k:3,n:.18});kS(B,1.3)},1,.12],
 ricB:[1.1,.9,(B,r)=>{kL(B,{d:.2,f:320*r,f2:1700,pc:2.4,a:.02,k:1.4,b:190});kL(B,{t:.16,d:.85,f:1900*r,f2:110,pc:3.4,b:170,n:.4,k:2.8});kS(B,1.6)},1,.18],
 ricL:[.09,.3,(B,r)=>{kL(B,{d:.075,f:1250*r,f2:1900*r,pc:3,v:.8,a:.004,k:3.4,lp:3600})},0,.02],
 ricF:[.2,.38,(B,r)=>{for(const [t,f] of[[0,1500],[.06,2200]])kL(B,{t,d:.075,f:f*r,f2:f*1.25*r,pc:3,v:.8,a:.004,k:3.2,lp:3800})},1,.03],
 ricH:[.5,.68,(B,r)=>{kL(B,{d:.26,f:1300*r,f2:70,pc:6,b:200,n:.5,k:4.2});kN(B,{d:.3,v:1,m:'l',f0:3000*r,f1:180,k:4.6});kS(B,1.6)},0,.14],
 ricX:[1.7,.97,(B,r)=>{kN(B,{d:.02,v:1.6,m:'h',f0:1500});kN(B,{d:.7,v:1.7,m:'l',f0:5200*r,f1:110,k:5});kO(B,{d:.7,f:150*r,f2:28,pc:5,v:1.5,k:4});kN(B,{t:.08,d:1.4,v:.55,m:'l',f0:620,f1:80,a:.07,k:3});kC(B,{t:.05,n:28,d:1.1,v:.32,f0:450,f1:3200,l:.03});kS(B,2.5)},1,.3],
 fiaC:[.34,.4,(B,r)=>{kN(B,{d:.3,v:1.2,m:'b',f0:420*r,f1:1700,q:.6,a:.06,k:3});kC(B,{t:.06,n:8,d:.2,v:.4,f0:1200,f1:3800,l:.01})},0,.04],
 fiaX:[.8,.75,(B,r)=>{kN(B,{d:.4,v:1.8,m:'l',f0:2800*r,f1:200,a:.012,k:4.5});kO(B,{d:.26,f:190*r,f2:44,pc:5,v:1,w:'t',k:4.5});kN(B,{t:.03,d:.6,v:.8,m:'b',f0:700,f1:1500,q:.6,a:.05,k:3});kC(B,{t:.05,n:20,d:.5,v:.5,f0:900,f1:4200,l:.012});kS(B,1.8)},1,.12],
 fiaW:[1.1,.75,(B,r)=>{kN(B,{d:1,v:1.7,m:'b',f0:300*r,f1:820,q:.6,a:.1,k:2.4});kN(B,{d:.7,v:1.1,m:'l',f0:1900,f1:260,a:.03,k:3.4});kO(B,{d:.3,f:150,f2:48,v:.7,w:'t',k:4});kC(B,{t:.08,n:24,d:.8,v:.4,f0:900,f1:4000,l:.012,e:1.2});kS(B,1.6)},1,.12],
 fiaB:[.7,.6,(B,r)=>{kN(B,{d:.5,v:1.5,m:'b',f0:700*r,f1:3200,q:.8,a:.05,k:3});kO(B,{d:.14,f:280*r,f2:80,v:.8,w:'t',k:5});kN(B,{t:.02,d:.3,v:1,m:'l',f0:4200,f1:700,k:4});kS(B,1.7)},1,.08],
 sonico:[1.1,.92,(B,r)=>{kN(B,{d:.016,v:1.2,m:'b',f0:1100,q:.6});kO(B,{d:.5,f:210*r,f2:34,pc:6,v:1.3,w:'t',k:4});kO(B,{d:.6,f:96*r,f2:30,v:1.1,k:3.4});kN(B,{d:.34,v:1.7,m:'l',f0:2600,f1:180,k:4.5});for(let i=0;i<9;i++)kN(B,{t:.04+i*.028,d:.03,v:.85*(1-i/10),m:'b',f0:640*r,f1:360,q:.8,k:4});kS(B,2.1)},1,.2],
 sonB:[2.2,.98,(B,r)=>{kN(B,{d:.03,v:1.6,m:'h',f0:1200});kO(B,{d:1,f:190*r,f2:24,pc:5,v:1.8,w:'t',k:3.4});kO(B,{d:1.2,f:74,f2:24,v:1.4,k:3});kN(B,{d:.9,v:2,m:'l',f0:4600,f1:90,k:4});for(let i=0;i<16;i++)kN(B,{t:.06+i*.034,d:.04,v:.9*(1-i/17),m:'b',f0:520*r,f1:260,q:.8,k:4});kN(B,{t:.15,d:1.8,v:.7,m:'l',f0:560,f1:60,a:.1,k:2.6});kS(B,2.6)},1,.36],
 sonC:[.16,.42,(B,r)=>{kN(B,{d:.1,v:1.3,m:'b',f0:2200*r,f1:500,q:.7,k:5});kO(B,{d:.06,f:320*r,f2:130,v:.5,w:'t',k:6})},0,.06],
 sonR:[.8,.8,(B,r)=>{kO(B,{d:.26,f:280*r,f2:52,pc:6,v:1,w:'t',k:4.5});kN(B,{d:.2,v:1.6,m:'l',f0:3800,f1:320,k:5});for(let i=0;i<7;i++)kP(B,{t:i*.035,v:.8*(1-i*.1),r:r*rnd(.7,1.3),p:[[420,.05,1],[980,.03,.6]]});kC(B,{n:22,d:.5,v:.6,f0:700,f1:3200,l:.018});kS(B,1.9)},1,.14],
 gelF:[.5,.42,(B,r)=>{kN(B,{d:.2,v:.7,m:'b',f0:3400*r,f1:1300,q:.7,a:.05,k:3.5});kC(B,{n:22,d:.34,v:.95,f0:1100,f1:4200,l:.01,e:1.1});kP(B,{t:.1,v:.7,r,p:[[620,.03,1],[1400,.02,.6]]})},0,.12],
 gelS:[.8,.75,(B,r)=>{kN(B,{d:.03,v:1.7,m:'b',f0:2100,f1:1000,q:.6,k:5});kO(B,{d:.16,f:260*r,f2:62,pc:6,v:.8,w:'t',k:5});for(let i=0;i<7;i++)kP(B,{t:Math.pow(i/7,1.4)*.32,v:.95*(1-i*.1),r:r*rnd(.8,1.6),p:[[560,.04,1],[1250,.03,.7],[2300,.016,.35]]});kC(B,{n:32,d:.5,v:.75,f0:1200,f1:4600,l:.012});kS(B,1.7)},1,.16],
 /* ruggine: crosta che si sbriciola e tonfo sordo (mai lattina); piastra che si aggancia */
rugF:[.6,.6,(B,r)=>{kC(B,{n:30,d:.34,v:.95,f0:380,f1:1500,l:.022,e:1.3});kN(B,{d:.09,v:1.3,m:'l',f0:900*r,f1:260,k:5});kO(B,{t:.01,d:.2,f:150*r,f2:58,pc:5,v:.85,w:'t',k:5});for(let i=0;i<4;i++)kP(B,{t:.05+i*.055,v:.6*(1-i*.18),r:r*rnd(.7,1.1),p:[[240,.05,1],[470,.03,.6]]});kS(B,1.5)},1,.16],
rugP:[.22,.4,(B,r)=>{kN(B,{d:.03,v:1,m:'l',f0:1300*r,f1:420,k:6});kO(B,{d:.1,f:210*r,f2:120,pc:4,v:.8,w:'t',k:6});kC(B,{t:.02,n:6,d:.1,v:.6,f0:500,f1:1500,l:.014})},0,.1],
gelC:[.24,.3,(B,r)=>{kC(B,{n:12,d:.18,v:1,f0:900,f1:3600,l:.012});kP(B,{v:.6,r,p:[[520,.03,1]]})},0,.05],
 /* A SEGNO, un materiale per pianeta: rottame, pietra e ghiaccio, legno, cenere, vetro */
 hit0:[.24,.6,(B,r)=>{kO(B,{d:.09,f:330*r,f2:95,pc:6,v:.55,w:'t',k:5});kN(B,{d:.09,v:1.8,m:'l',f0:3000,f1:380,k:4.5});kP(B,{v:1,r,p:[[380,.06,1],[820,.04,.7],[1500,.025,.4]]});kC(B,{t:.01,n:7,d:.13,v:.68,f0:600,f1:2300,l:.018})},0,.04],
 hit1:[.26,.55,(B,r)=>{kO(B,{d:.08,f:290*r,f2:85,pc:6,v:.45,w:'t',k:5});kN(B,{d:.04,v:1.8,m:'b',f0:1900,f1:900,q:.6,k:5});kP(B,{v:.8,r,p:[[640,.04,1],[1400,.03,.7]]});kC(B,{n:12,d:.18,v:.72,f0:1500,f1:4200,l:.01})},0,.08],
 hit2:[.24,.58,(B,r)=>{kO(B,{d:.08,f:310*r,f2:120,pc:6,v:.55,w:'t',k:6});kN(B,{d:.02,v:1.4,m:'b',f0:1300,q:.8});kP(B,{v:1.2,r,p:[[430,.035,1],[930,.022,.6]]});kC(B,{n:5,d:.1,v:.6,f0:700,f1:2200,l:.016})},0,.04],
 hit3:[.3,.4,(B,r)=>{kN(B,{d:.09,v:.8,m:'l',f0:1900,f1:320,k:6});kO(B,{d:.08,f:150*r,f2:62,v:.9,k:6});kC(B,{n:12,d:.24,v:.36,f0:1500,f1:6200,l:.008})},0,.06],
 hit4:[.3,.52,(B,r)=>{kO(B,{d:.08,f:360*r,f2:110,pc:6,v:.38,w:'t',k:5});kN(B,{d:.03,v:1.33,m:'b',f0:2600,f1:1300,q:.7,k:5});kC(B,{n:14,d:.2,v:.76,f0:1900,f1:5200,l:.009,q:2.4})},0,.14],
 /* DISTRUTTI: scoppio (piccolo, grande) e il materiale che cade a pezzi */
 boomS:[.9,.66,(B,r)=>{kN(B,{d:.012,v:1.2,m:'h',f0:2200});kN(B,{d:.42,v:1.1,m:'l',f0:4200*r,f1:130,k:6});kO(B,{d:.36,f:170*r,f2:36,pc:6,v:1.25,k:5});kN(B,{t:.05,d:.8,v:.2,m:'b',f0:420,f1:160,q:.8,a:.04,k:4});kC(B,{t:.04,n:14,d:.6,v:.24,f0:900,f1:4200});kS(B,2.1)},1,.26],
 boomB:[1.9,.95,(B,r)=>{kN(B,{d:.02,v:1.5,m:'h',f0:1500});kN(B,{d:.8,v:1.2,m:'l',f0:5200*r,f1:80,k:5});kO(B,{d:.9,f:125*r,f2:24,pc:5,v:1.7,k:4});kN(B,{t:.03,d:.09,v:.8,m:'l',f0:2600,f1:300,k:5});kN(B,{t:.1,d:1.7,v:.42,m:'l',f0:520,f1:60,a:.08,k:3});kC(B,{t:.06,n:34,d:1.3,v:.3,f0:500,f1:3600,l:.03});kS(B,2.7)},1,.4],
 die0:[.9,.75,(B,r)=>{kN(B,{d:.16,v:1.52,m:'l',f0:2600,f1:260,k:5});for(let i=0;i<7;i++){const t=Math.pow(i/7,1.3)*.5+rnd(0,.03),q=1-i*.1;kP(B,{t,v:1.14*q,r:r*rnd(.6,1.15),p:[[340,.07,1],[760,.05,.7],[1450,.03,.45]]});kO(B,{t,d:.07,f:rnd(190,300),f2:80,v:.28*q,w:'t',k:5})}kC(B,{n:26,d:.6,v:.8,f0:450,f1:2400,l:.026})},0,.1],
 die1:[1,.72,(B,r)=>{kN(B,{d:.14,v:1.8,m:'l',f0:3600,f1:400,k:4});kO(B,{d:.2,f:240*r,f2:60,v:.4,w:'t',k:5});for(let i=0;i<9;i++)kP(B,{t:Math.pow(i/9,1.4)*.6,v:.9*(1-i*.08),r:r*rnd(.7,1.4),p:[[620,.05,1],[1350,.035,.7],[2500,.02,.4]]});kC(B,{n:40,d:.7,v:.81,f0:1100,f1:4600,l:.014})},0,.14],
 die2:[.8,.7,(B,r)=>{for(let i=0;i<6;i++){const t=Math.pow(i/6,1.3)*.4;kP(B,{t,v:1.36*(1-i*.12),r:r*rnd(.7,1.4),p:[[360,.045,1],[840,.03,.7],[1580,.02,.5]]});kO(B,{t,d:.05,f:rnd(230,380),f2:120,v:.3*(1-i*.12),w:'t',k:6})}kC(B,{n:22,d:.34,v:1.02,f0:600,f1:2600,l:.02});kN(B,{d:.18,v:.85,m:'b',f0:900,f1:400,q:1,g:.2,k:4})},0,.08],
 die3:[1.1,.42,(B,r)=>{kN(B,{d:.8,v:.7,m:'b',f0:1400,f1:260,q:.7,a:.03,k:4});kC(B,{n:46,d:.95,v:.6,f0:1300,f1:6400,l:.008,e:1.3});kO(B,{d:.4,f:190*r,f2:44,v:.6,k:5})},0,.14],
 die4:[1.2,.68,(B,r)=>{kN(B,{d:.2,v:1.52,m:'l',f0:4200,f1:400,k:5});kO(B,{d:.36,f:230*r,f2:50,v:.41,w:'t',k:5});kC(B,{n:44,d:.8,v:1.04,f0:1500,f1:5600,l:.012,q:2.6});kN(B,{t:.05,d:.9,v:.38,m:'b',f0:900,f1:300,q:.8,a:.08,k:3})},0,.26],
 /* ROVER COLPITO: botta sorda, terra e pezzi pesanti; forte = piu' lunga e profonda */
 hurt:[.6,.9,(B,r)=>{kN(B,{d:.03,v:2,m:'l',f0:3600,f1:900,k:4});kO(B,{d:.24,f:300*r,f2:52,pc:7,v:.93,w:'t',k:4.5});kO(B,{d:.32,f:120*r,f2:38,pc:5,v:.81,k:4.5});kN(B,{d:.24,v:2.2,m:'l',f0:2400,f1:200,k:5});kP(B,{t:.012,v:1.2,r,p:[[290,.09,1],[610,.06,.7],[1150,.035,.4]]});kC(B,{t:.04,n:12,d:.32,v:.68,f0:380,f1:1700,l:.03});kS(B,2.4)},2,.05],
 hurtH:[1.1,.98,(B,r)=>{kN(B,{d:.05,v:2.28,m:'l',f0:4200,f1:800,k:4});kO(B,{d:.42,f:340*r,f2:40,pc:7,v:1.04,w:'t',k:4});kO(B,{d:.62,f:105*r,f2:27,pc:5,v:1.04,k:3.8});kN(B,{d:.5,v:2.47,m:'l',f0:3000,f1:130,k:4.5});kP(B,{t:.015,v:1.33,r:r*.85,p:[[250,.14,1],[540,.1,.8],[1050,.06,.5]]});kC(B,{t:.05,n:28,d:.7,v:.76,f0:300,f1:1600,l:.04});kN(B,{t:.1,d:.9,v:.57,m:'l',f0:460,f1:80,a:.06,k:3});kS(B,2.7)},2,.09],
 /* MOTORE E RAZZI (5.3.0) */
 skid:[.42,.5,(B,r)=>{kN(B,{d:.3,v:.9,m:'b',f0:900*r,f1:420,q:.7,a:.03,k:3.5});kC(B,{n:16,d:.3,v:.7,f0:380,f1:1900,l:.02,e:1.2})},0,.04],
 ign:[1.5,.8,(B,r)=>{for(const t of[0,.07]){kP(B,{t,v:.5,r,p:[[300,.05,1],[720,.03,.6]]});kO(B,{t,d:.06,f:210,f2:90,v:.35,w:'t',k:5})}kN(B,{t:.1,d:.27,v:.5,m:'b',f0:2600,f1:1100,q:.8,a:.18,k:1.5});
   kN(B,{t:.35,d:.7,v:2,m:'l',f0:3200,f1:260,a:.012,k:4});kO(B,{t:.35,d:.4,f:210*r,f2:48,pc:5,v:1,w:'t',k:4.5});kN(B,{t:.36,d:1.1,v:1,m:'b',f0:520,f1:300,q:.7,a:.04,k:2.6});kC(B,{t:.36,n:14,d:.4,v:.5,f0:500,f1:2200,l:.02});kS(B,1.7)},1,.12],
 boost:[2.3,.97,(B,r)=>{kN(B,{d:.05,v:1.6,m:'l',f0:5200,f1:1800,k:3});kN(B,{d:1.1,v:2.4,m:'l',f0:5600,f1:300,a:.008,k:3.6});kO(B,{d:.8,f:190*r,f2:34,pc:5,v:1.3,w:'t',k:3.6});kO(B,{d:1.2,f:80,f2:30,v:1.1,k:3});kN(B,{t:.05,d:2.2,v:1.5,m:'b',f0:700,f1:260,q:.6,a:.06,k:2.4});kC(B,{t:.02,n:24,d:.8,v:.5,f0:380,f1:1900,l:.035});kS(B,2.2)},1,.2],
 entry:[2.2,.9,(B)=>{kN(B,{d:2.2,v:1.5,m:'l',f0:260,f1:3600,a:1.35,k:.5});kN(B,{d:2.1,v:1.2,m:'b',f0:380,f1:1100,q:.6,a:1.2,k:.6});kO(B,{d:2.1,f:44,f2:70,v:.5,a:1.1,k:.6});for(let i=0;i<40;i++)kN(B,{t:.3+Math.sqrt(Math.random())*1.6,d:rnd(.01,.04),v:rnd(.3,1),m:'b',f0:rnd(500,2600),q:1,k:5});kS(B,1.5)},1,.1],
 land:[1.1,.8,(B,r)=>{kN(B,{d:.26,v:1.2,m:'l',f0:1800,f1:200,k:4.5});kO(B,{d:.24,f:230*r,f2:50,v:.9,w:'t',k:4.5});kC(B,{t:.03,n:16,d:.4,v:.6,f0:400,f1:1900,l:.025});kN(B,{t:.16,d:.8,v:.6,m:'b',f0:1300,f1:420,q:.7,a:.1,k:3})},1,.08],
 /* STATI SUL ROVER: brucia, rallenta, acceca */
 stFire:[.9,.5,(B)=>{kN(B,{d:.3,v:.9,m:'b',f0:300,f1:1800,q:.8,a:.05,k:4});kN(B,{t:.06,d:.8,v:.5,m:'b',f0:2600,f1:900,q:.7,a:.05,k:3,g:.35});kC(B,{t:.05,n:30,d:.75,v:.7,f0:1600,f1:6000,l:.008,e:1.2})},2,.1],
 stSlow:[.9,.5,(B,r)=>{kO(B,{d:.26,f:230*r,f2:62,pc:3,v:.41,w:'t',k:3});kN(B,{d:.5,v:1.44,m:'l',f0:1500,f1:160,k:4});kC(B,{t:.03,n:20,d:.55,v:.9,f0:500,f1:1900,l:.03,e:1.2})},2,.1],
 stBlind:[1,.45,(B,r)=>{kN(B,{d:.22,v:1.8,m:'b',f0:3200,f1:900,q:.6,k:4});kO(B,{d:.34,f:320,f2:58,v:.5,w:'t',k:4.5});kN(B,{t:.06,d:.9,v:.81,m:'l',f0:900,f1:200,a:.12,k:3})},2,.18],
};
const KV=4;
function kBake(n){const L=KR[n],k=KIT.b[n]||(KIT.b[n]=[]);const B=new Float32Array(L[0]*KSR|0);L[2](B,1+rnd(-.045,.045));kFin(B,L[1],KSH[n]);const b=ctx.createBuffer(1,B.length,KSR);b.copyToChannel?b.copyToChannel(B,0):b.getChannelData(0).set(B);k.push(b);return b}
function kWarm(){if(KIT.busy||!ready)return;KIT.busy=1;const first=['blaster','hurt','boomS','hit0','fulmine','fulmineS','boomB'];for(let v=0;v<KV;v++)for(const n of first.concat(Object.keys(KR).filter(x=>!first.includes(x))))KIT.q.push(n);
 const step=()=>{let n;do n=KIT.q.shift();while(n&&(KIT.b[n]||[]).length>=(n[1]==='_'?2:KV));if(!n)return;kBake(n);setTimeout(step,28)};setTimeout(step,300)}
/* o: v volume, x posizione, z distanza, r intonazione, pr forza la priorita' */
function kPlay(n,o){if(!ready||!prefs.sv||ctx.state!=='running')return;const L=KR[n];o=o||{};const pr=o.pr!=null?o.pr:L[3];if(pr===0&&KIT.n>9||pr===1&&KIT.n>14||KIT.n>20)return;
 const K=KIT.b[n]&&KIT.b[n].length?KIT.b[n]:[kBake(n)];let i=Math.random()*K.length|0;if(i===KIT.i[n]&&K.length>1)i=(i+1)%K.length;KIT.i[n]=i;
 const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+(o.t||0),z=o.z==null?1:att(o.z);s.buffer=K[i];s.playbackRate.value=(o.r||1)*rnd(.965,1.035);g.gain.value=(o.v==null?1:o.v)*z*(VM===1?1:Math.min(1.25,VM/1.5))*.82;
 let out=g;if(z<.75){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=1800+z*9000;s.connect(f);f.connect(g)}else s.connect(g);
 if(ctx.createStereoPanner&&o.x!=null){const p=ctx.createStereoPanner();p.pan.value=P(o.x);g.connect(p);out=p}
 out.connect(pr===2?busS:busW);const w=L[4]*(ECO?.5:1);if(w>.05){const q=G(w*(1.5-z*.5));out.connect(q);q.connect(revS)}
 KIT.n++;s.onended=()=>{KIT.n--;try{out.disconnect();g.disconnect()}catch(e){}};s.start(t);if(pr===2)duck(.45,.28)}
/* quando il rover viene colpito tutto il resto si abbassa un istante */
let busW=null,mDuck=null;
function duck(k,d){if(!busW)return;const t=ctx.currentTime;for(const [g,m] of[[busW,k],[mDuck,.35+k*.65]]){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(m,t);g.gain.linearRampToValueAtTime(1,t+d+.25)}}
/* RIVERBERO DEL PIANETA, generato: d durata, l quanto si scurisce la coda, p ritardo, e echi separati [secondi, forza], w quanto ce n'e' */
const SPACE=[{d:1.5,l:.12,p:.03,e:[[.24,.14]],w:.2},{d:3.2,l:.62,p:.03,e:[],w:.28},{d:.9,l:.12,p:.012,e:[],w:.22},{d:2.1,l:.1,p:.03,e:[[.26,.12]],w:.24},{d:4.2,l:.4,p:.06,e:[],w:.38,sw:.18}];
let conv0=null,convG=null,spc=-1;
function space(i){FBP=clamp(M.pendPlanet!=null?M.pendPlanet:M.planet|0,0,4);if(!ready||!conv0||spc===i)return;spc=i;const S0=SPACE[i]||SPACE[0],sr=ctx.sampleRate,n=sr*S0.d|0,b=ctx.createBuffer(2,n,sr),pd=S0.p*sr|0;
 for(let c=0;c<2;c++){const D=b.getChannelData(c);let lp=0;for(let j=pd;j<n;j++){const x=(j-pd)/(n-pd),al=1-(1-S0.l)*Math.min(1,.35+x*1.1);lp+=((Math.random()*2-1)-lp)*Math.max(.03,al);D[j]=lp*Math.pow(1-x,2.8)*(S0.sw?Math.min(1,x/S0.sw):Math.min(1,(j-pd)/(sr*.004)))*(.6+.9*(1-S0.l))}
  for(const [t,v] of S0.e){const o=(t*(1+(c?.03:-.03))*sr)|0;let q=0;for(let j=0;j<sr*.02&&o+j<n;j++){q+=((Math.random()*2-1)-q)*.3;D[o+j]+=q*v*(1-j/(sr*.02))*2.2}}}
 conv0.buffer=b;convG.gain.value=S0.w}

/* metallo: parziali inarmonici; fm: laser sci-fi */
/* 5.2.1: i colpi "di lamiera" (parziali stonati sotto i 2 kHz, senza grande eco) diventano una botta sorda: corpo che cade piu' rumore stretto. Restano intonate solo le
   campane volute (musica, menu, vetro e ghiaccio acuti, rintocchi lontani con molta eco) */
function MT(o){const f=o.f,rat=o.rat||[1,2.76,5.4,8.93],v=o.v||.03,d=o.d||.3;
 if(o.bus!=='m'&&f<2000&&(o.rev||0)<.55&&Math.abs(rat[1]-Math.round(rat[1]))>.05){const b=clamp(f*.7,140,520),e=Math.min(d,.16);T({at:o.at,t:o.t,type:'triangle',f:b*1.5,f2:b*.5,d:e*.8,v:v*1.7,pan:o.pan});N({at:o.at,t:o.t,d:e,v:v*2,q:['bandpass',Math.min(1500,f*1.3),Math.min(900,f*.7),1.2],pan:o.pan});return}
 rat.forEach((r,i)=>T({at:o.at,t:o.t,type:'sine',f:f*r,d:d/(1+i*.6),v:v/(1+i*.8),pan:o.pan,rev:o.rev,bus:o.bus}))}
function FM(o){if(!ready)return;const t=o.at!=null?o.at:ctx.currentTime+(o.t||0),d=o.d||.2,c=ctx.createOscillator(),m=ctx.createOscillator(),mg=ctx.createGain(),g=ctx.createGain();
 c.type=o.type||'sine';c.frequency.setValueAtTime(o.f,t);if(o.f2)c.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+d);
 m.frequency.setValueAtTime(o.f*(o.ratio||2),t);if(o.f2)m.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2*(o.ratio||2)),t+d);
 mg.gain.setValueAtTime(o.f*(o.idx||3),t);mg.gain.exponentialRampToValueAtTime(Math.max(1,o.f*(o.idx2||.2)),t+d);
 m.connect(mg);mg.connect(c.frequency);const n=filt(c,o,t,d);env(g,t,o.a||.002,d,(o.v||.05)*(o.bus==='m'?MG:VM),o.hold);n.connect(g);route(g,o,t,d);c.start(t);m.start(t);c.stop(t+d+.06);m.stop(t+d+.06)}
const rp=(k)=>1+rnd(-(k||.06),k||.06);
function grains(n,span,o){for(let i=0;i<n;i++)N(Object.assign({},o,{t:(o.t||0)+Math.random()*span,d:o.d||.02,pan:(o.pan||0)+rnd(-.4,.4),q:o.q||['bandpass',rnd(1500,4500),0,4]}))}
function tinkle(n,span,pan,v){if(M.planet!==1&&M.planet!==4){grains(n,span,{t:.06,v:(v||.012)*2,pan,q:['bandpass',rnd(700,1500),0,1.4],d:.03});return}for(let i=0;i<n;i++)MT({t:.08+Math.random()*span,f:rnd(1800,3600),d:.18,v:(v||.012)*rnd(.6,1),pan:(pan||0)+rnd(-.5,.5),rat:[1,2.4,4.1]})}

/* ---------- loop continui: motore, ambiente, propulsori, carica nemica ---------- */
const L={};
function loopOsc(type,f){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.start();return o}
function loopNoise(){const s=ctx.createBufferSource();s.buffer=nBuf;s.loop=true;s.start();return s}
function bq(type,f,q){const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q||1;return b}
/* MOTORE DEL ROVER (5.3.0, richiesta utente: resti leggero come un soffio, ma diverso da fermo, in accelerata, in marcia e di lato).
   Quattro strati, tutti di rumore o quasi: respiro (il soffio di prima, segue il suolo del pianeta), cingoli (giro di maglie composto una volta, gira piu' svelto con la
   velocita'), motore elettrico (ronzio sordo sotto i 400 Hz, niente fischio), sforzo (aria che si apre solo quando accelera o cambia corsia).
   Piu' leggero di prima: due oscillatori invece di quattro, parametri scritti ogni 3 fotogrammi */
function trackBuf(){const n=KSR*1.2|0,B=new Float32Array(n),W=new Float32Array(n+KSR*.2|0),K=9;for(let i=0;i<K;i++){const t=(i+rnd(-.05,.05)+.08)/K*1.2,v=i%3?rnd(.55,.8):1;
  kN(W,{t,d:.09,v:1.1*v,m:'b',f0:rnd(330,460),f1:210,q:1.1,a:.006,k:4.5});kN(W,{t:t+.012,d:.05,v:.5*v,m:'b',f0:rnd(900,1300),f1:600,q:.8,a:.004,k:5});kC(W,{t:t+.02,n:3,d:.07,v:.3*v,f0:700,f1:2300,l:.012})}
 for(let i=0;i<W.length;i++)B[i%n]+=W[i];let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(B[i]));for(let i=0;i<n;i++)B[i]*=.8/m;const b=ctx.createBuffer(1,n,KSR);b.getChannelData(0).set(B);return b}
function engineMake(){
 if(L.eng||!ready)return;const e={n:0,s:0,ac:0,lt:0,sk:0,off:1};e.out=G(1);if(ctx.createStereoPanner){e.pn=ctx.createStereoPanner();e.out.connect(e.pn);e.pn.connect(busS)}else e.out.connect(busS);
 e.ns=loopNoise();e.bp=bq('bandpass',surf*.7,.55);e.bg=G(0,e.out);e.ns.connect(e.bp);e.bp.connect(e.bg);/* respiro */
 e.ap=bq('bandpass',600,.7);e.ag=G(0,e.out);e.ns.connect(e.ap);e.ap.connect(e.ag);/* sforzo */
 e.tr=ctx.createBufferSource();e.tr.buffer=trackBuf();e.tr.loop=true;e.tr.playbackRate.value=.5;e.tr.start();e.tl=bq('lowpass',1500,.5);e.tg=G(0,e.out);e.tr.connect(e.tl);e.tl.connect(e.tg);/* cingoli */
 e.o=loopOsc('triangle',90);e.hl=bq('lowpass',300,.6);e.hg=G(0,e.out);e.o.connect(e.hl);e.hl.connect(e.hg);/* motore */
 e.lf=loopOsc('sine',6.5);e.lg=G(0);e.lf.connect(e.lg);e.lg.connect(e.hg.gain);/* il minimo che pulsa piano */
 L.eng=e;
}
let surf=1500;
function surface(k){surf={dust:1500,snow:2400,spore:950,ember:800,spark:1900}[k]||1500}
/* speed m/s, rev 0..1 (via!), on, lat velocita' di lato con segno (- sinistra) */
function engine(speed,rev,on,lat){
 if(!ready)return;engineMake();const e=L.eng;if(!on&&e.off)return;const d=speed-e.s;e.s=speed;e.ac+=(Math.max(-1,Math.min(1.4,d*9+rev*.9))-e.ac)*.07;const al=Math.min(1,Math.abs(lat)/9);e.lt+=(al-e.lt)*.3;
 /* appena parte uno spostamento deciso: ghiaia smossa sotto i cingoli */
 if(al>.42&&!e.sk){e.sk=1;if(on)kPlay('skid',{v:.34+al*.2,x:lat>0?2.4:-2.4,r:rnd(.9,1.12)})}else if(al<.16)e.sk=0;
 if(e.n++%3&&on)return;e.off=!on;const t=ctx.currentTime,k=on?1:0,v=Math.min(1.7,speed/8),mv=Math.min(1,speed/1.5),up=Math.max(0,e.ac),lt=e.lt,p=(q,x,c)=>q.setTargetAtTime(x,t,c);
 p(e.bp.frequency,surf*(.5+.32*v+.12*lt),.12);p(e.bg.gain,k*(.03+.085*mv*(.6+.4*v)),.14);
 p(e.ap.frequency,420+900*up+500*lt+160*v,.09);p(e.ag.gain,k*(.2*up+.13*lt*mv),.07);
 p(e.tr.playbackRate,.45+.62*v+.12*lt,.12);p(e.tl.frequency,1000+900*v+700*lt,.12);p(e.tg.gain,k*mv*(.13+.07*v+.06*lt),.1);
 p(e.o.frequency,72+46*v+70*up+24*lt,.13);p(e.hl.frequency,240+160*v+420*up,.12);p(e.hg.gain,k*(.034+.006*mv+.03*up),.12);p(e.lg.gain,k*.015*(1-mv),.2);
 if(e.pn)p(e.pn.pan,Math.max(-.35,Math.min(.35,lat*.035)),.08);
}
let snowT=0;
const AMB={
 dust:{n:['bandpass',480,.6],v:.014,lfo:[.09,300]},
 snow:{n:['bandpass',1300,.8],v:.012,lfo:[.13,500]},
 spore:{n:['highpass',3800,.7],v:.012,lfo:[7,1200]},
 ember:{n:['lowpass',140,1.2],v:.12,lfo:[.3,40]},
 spark:{n:['highpass',6000,.5],v:.008,lfo:[.2,800],drone:[55,82.6]}
};
function ambience(kind){
 if(!ready)return;surface(kind);
 if(L.amb){const a=L.amb,t=ctx.currentTime;a.g.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{try{a.n.stop();a.lfo.stop();a.ds&&a.ds.forEach(d=>d.stop())}catch(e){}},2500);L.amb=null}
 const p=AMB[kind];if(!p)return;const a={kind};
 a.n=loopNoise();a.f=bq(p.n[0],p.n[1],p.n[2]);a.g=G(0,busA);a.n.connect(a.f);a.f.connect(a.g);
 a.lfo=loopOsc('sine',p.lfo[0]);const lg=G(p.lfo[1]);a.lfo.connect(lg);lg.connect(a.f.frequency);
 if(p.drone){a.ds=p.drone.map((f,i)=>{const o=loopOsc('sine',f);o.detune.value=i?-7:7;const og=G(.03,a.g);o.connect(og);return o})}
 a.g.gain.setTargetAtTime(p.v,ctx.currentTime,1.2);L.amb=a;
}
let ambNext=0;
/* Tappeto d'angoscia (arena di Augura, al posto della musica): due sub che battono, vento che respira, aria acuta; eventi rari (campane stonate, sussurri, coro a cluster, scricchiolii, battiti lontani). Bus musica: segue il volume della musica. */
const DRD={k:0,tk:0,n:null,next:0,off:0};
function dread(k,fast){if(!ready)return;k=Math.max(0,+k||0);if(Math.abs(k-DRD.tk)<.01&&!fast)return;const t=ctx.currentTime,up=k>DRD.tk;DRD.tk=k;
 if(k>0&&!DRD.n){const g=G(0,busM),lp=bq('lowpass',130,.7);lp.connect(g);const o1=loopOsc('sine',36.7),o2=loopOsc('sine',37.35),o3=loopOsc('sine',77.8),g1=G(.1,lp),g2=G(.085,lp),g3=G(.045,g);o1.connect(g1);o2.connect(g2);o3.connect(g3);const o4=loopOsc('triangle',146.8),f4=bq('lowpass',420,.7),g4=G(.03,g),tr=loopOsc('sine',.21),tg=G(.02);o4.connect(f4);f4.connect(g4);tr.connect(tg);tg.connect(g4.gain);
  const nz=loopNoise(),bf=bq('bandpass',380,1.6),ng=G(.2,g),lf=loopOsc('sine',.047),lg=G(240);nz.connect(bf);bf.connect(ng);lf.connect(lg);lg.connect(bf.frequency);
  const hf=bq('bandpass',5400,9),hg=G(.02,g),lf2=loopOsc('sine',.13),lg2=G(900);nz.connect(hf);hf.connect(hg);lf2.connect(lg2);lg2.connect(hf.frequency);
  DRD.n={g,src:[o1,o2,o3,o4,tr,nz,lf,lf2]};DRD.next=t+2}
 if(DRD.n){const gg=DRD.n.g.gain;gg.cancelScheduledValues(t);gg.setValueAtTime(gg.value,t);gg.setTargetAtTime(k*.9,t,fast?.025:up?1.1:.45)}
 DRD.k=k;if(k===0&&DRD.n){const n=DRD.n,id=++DRD.off;setTimeout(()=>{if(DRD.tk===0&&DRD.off===id&&DRD.n===n){n.src.forEach(o=>{try{o.stop()}catch(e){}});try{n.g.disconnect()}catch(e){}DRD.n=null}},fast?1500:4500)}}
function dreadTick(){if(!DRD.n||DRD.tk<.15)return;const t=ctx.currentTime;if(t<DRD.next)return;const k=DRD.tk,r=Math.random(),pn=rnd(-.9,.9);DRD.next=t+rnd(2.4,6)/Math.min(1.6,k);
 if(r<.2){const f=mf(rint(44,56));MT({f,d:4.5,v:.022*k,rev:.95,bus:'m',pan:pn,rat:[1,2.76,5.4]});MT({f:f*1.013,d:4.2,v:.015*k,rev:.95,bus:'m',pan:-pn,rat:[1,2.76]})}
 else if(r<.42){const d=rnd(.8,1.5);N({d,v:.045*k,a:d*.35,q:['bandpass',rnd(500,800),rnd(1700,2600),10],bus:'m',pan:pn,rev:.5});N({t:.05,d:d*.9,v:.03*k,a:d*.4,q:['bandpass',rnd(2200,2800),rnd(900,1300),12],bus:'m',pan:pn*.7,rev:.5})}
 else if(r<.6){const b=rint(58,66);[0,1,2].forEach((s,i)=>T({t:i*.2,type:'triangle',f:mf(b+s),d:3.6,v:.009*k,a:1.7,vib:[3+i*.7,mf(b+s)*.01],q:['lowpass',1300],rev:.95,bus:'m',pan:pn*(i-1)}))}
 else if(r<.75){const f=rnd(65,105);T({type:'sawtooth',f,f2:f*.72,d:rnd(.9,1.6),v:.012*k,a:.2,q:['bandpass',rnd(700,1100),0,14],bus:'m',pan:pn,rev:.4})}
 else if(r<.9){[0,.3].forEach((d,i)=>T({t:d,type:'sine',f:52-i*4,f2:30,d:.3,v:(.15-i*.05)*k,bus:'m'}))}
 else{N({d:2,v:.035*k,a:1.85,q:['highpass',2200],bus:'m',rev:.3,pan:pn})}}
function ambTick(){
 if(ready)dreadTick();
 if(!ready||!L.amb)return;const t=ctx.currentTime;if(t<ambNext)return;const k=L.amb.kind;
 if(k==='snow'){ambNext=t+rnd(1.2,3.5);const m=[84,88,91,95,96][Math.floor(Math.random()*5)];T({type:'sine',f:mf(m),d:1.4,v:.012,bus:'a',rev:.7,pan:rnd(-.8,.8)})}
 else if(k==='spore'){ambNext=t+rnd(.4,1.4);if(Math.random()<.6)for(let i=0;i<rint(3,6);i++)N({t:i*.07,d:.04,v:.012,q:['bandpass',rnd(4000,6500),0,8],bus:'a',pan:rnd(-1,1)});else T({type:'sine',f:rnd(180,260),f2:rnd(120,160),d:.12,v:.02,bus:'a',pan:rnd(-1,1)})}
 else if(k==='ember'){ambNext=t+rnd(.3,1.2);N({d:.03,v:.03,q:['highpass',2500],bus:'a',pan:rnd(-1,1)});if(Math.random()<.2)T({type:'sine',f:70,f2:40,d:.6,v:.05,bus:'a'})}
 else if(k==='dust'){ambNext=t+rnd(3,7);N({d:1.6,v:.008,a:.6,q:['bandpass',rnd(700,1400),300,2],bus:'a',pan:rnd(-1,1)})}
 else{ambNext=t+rnd(2,5);T({type:'sine',f:mf(rnd(70,90)|0),d:2,v:.01,a:.4,bus:'a',rev:.8,pan:rnd(-1,1),vib:[3,8]})}
}
const rint=(a,b)=>Math.floor(rnd(a,b+1));
/* canne della gatling che girano: soffio che sale coi giri, k 0..1 */
function spin(k){if(!ready||!k&&!L.gt)return;if(!L.gt){const e={n:loopNoise(),b:bq('bandpass',400,1.1),g:G(0,busW),o:loopOsc('triangle',60),l:bq('lowpass',420,.6),h:G(0,busW),v:-1};e.n.connect(e.b);e.b.connect(e.g);e.o.connect(e.l);e.l.connect(e.h);L.gt=e}
 const e=L.gt;if(Math.abs(k-e.v)<.02&&k)return;if(!k&&!e.v)return;e.v=k;const t=ctx.currentTime;e.b.frequency.setTargetAtTime(300+1300*k,t,.06);e.g.gain.setTargetAtTime(k*.11,t,.06);e.o.frequency.setTargetAtTime(55+95*k,t,.06);e.h.gain.setTargetAtTime(k*.06,t,.06)}
/* lanciafiamme (5.5.0): un soffio continuo con lo sfarfallio del fuoco; k 0..1 acceso, b 0..1 fiamma azzurra (piu' stretta e tesa) */
function flameS(k,b){if(!ready||!k&&!L.fm)return;if(!L.fm){const e={n:loopNoise(),lo:bq('lowpass',620,.6),lg:G(0,busW),hi:bq('bandpass',1500,.5),hg:G(0,busW),fl:loopNoise(),fp:bq('lowpass',14,.5),fg:G(0),v:-1,b:-1};e.n.connect(e.lo);e.lo.connect(e.lg);e.n.connect(e.hi);e.hi.connect(e.hg);e.fl.connect(e.fp);e.fp.connect(e.fg);e.fg.connect(e.lg.gain);e.fg.connect(e.hg.gain);L.fm=e}
 const e=L.fm;b=b||0;if(k===e.v&&Math.abs(b-e.b)<.1)return;if(!k&&!e.v)return;const on=k&&!e.v;e.v=k;e.b=b;const t=ctx.currentTime,p=(q,x,c)=>q.setTargetAtTime(x,t,c);if(on)kPlay('fiaC',{v:.9,pr:1});
 p(e.lo.frequency,560+b*500,.08);p(e.hi.frequency,1250+b*1500,.08);p(e.lg.gain,k*(.2-.05*b),k?.04:.09);p(e.hg.gain,k*(.12+.05*b),k?.04:.07);p(e.fg.gain,k*(.5-.35*b),.05)}
/* RAZZI DEL ROVER (5.3.0): un solo suono continuo dall'accensione sulla strada all'arrivo sul pianeta dopo. level 0..1.2 potenza, air 1 = nell'aria (soffio pieno),
   0 = nello spazio (resta solo la vibrazione dello scafo). Tutto rumore piu' un sub: niente note */
function rocket(level,air){if(!ready||!level&&!L.rk)return;if(!L.rk){const e={n:loopNoise(),lo:bq('lowpass',300,.6),lg:G(0,busS),hi:bq('bandpass',1500,.45),hg:G(0,busS),mid:bq('bandpass',420,.8),mg:G(0,busS),fl:loopNoise(),fp:bq('lowpass',9,.5),fg:G(1.6),o:loopOsc('sine',41),og:G(0,busS)};
  e.n.connect(e.lo);e.lo.connect(e.lg);e.n.connect(e.hi);e.hi.connect(e.hg);e.n.connect(e.mid);e.mid.connect(e.mg);e.fl.connect(e.fp);e.fp.connect(e.fg);e.fg.connect(e.mg.gain);e.fg.connect(e.lg.gain);e.o.connect(e.og);L.rk=e}
 level*=.8;const e=L.rk;if(!level){if(!e.on)return;e.on=0}else e.on=1;const t=ctx.currentTime,p=(q,x,c)=>q.setTargetAtTime(x,t,c),a=air==null?1:air;
 p(e.lo.frequency,140+level*(260+520*a),.1);p(e.lg.gain,level*(.3+.1*a),level?.09:.25);p(e.mid.frequency,300+level*240*(.5+.5*a),.1);p(e.mg.gain,level*(.1+.16*a),level?.09:.25);
 p(e.hi.frequency,1100+level*900,.12);p(e.hg.gain,level*a*.085,level?.1:.3);p(e.og.gain,level*.12,level?.1:.25);p(e.fg.gain,Math.min(1,level)*.9,.1)}
/* momenti dei razzi: 'ign' ugelli e accensione (la vampata e' 0,35 s dopo), 'boost' spinta, 'entry' ingresso nell'aria, 'land' arrivo */
function rocketAt(k,t){kPlay(k,{v:k==='land'?.8:.85,t:t||0,pr:1});if(k==='boost')duck(.8,.2)}
function thruster(level){
 if(!ready)return;if(!L.thr){const n=loopNoise(),f=bq('lowpass',300,1),g=G(0,busS),o=loopOsc('sawtooth',55),og=G(.25);o.connect(og);og.connect(f);n.connect(f);f.connect(g);L.thr={n,f,g,o}}
 const t=ctx.currentTime;L.thr.f.frequency.setTargetAtTime(200+level*1400,t,.1);L.thr.g.gain.setTargetAtTime(level*.09,t,.1);L.thr.o.frequency.setTargetAtTime(45+level*30,t,.1);
}
function charge(level){
 if(!ready)return;if(!L.chg){const o=loopOsc('triangle',400),o2=loopOsc('square',403),f=bq('lowpass',2000,2),g=G(0,busS);o.connect(f);const g2=G(.25);o2.connect(g2);g2.connect(f);f.connect(g);L.chg={o,o2,g}}
 const t=ctx.currentTime;L.chg.o.frequency.setTargetAtTime(380+level*1500,t,.03);L.chg.o2.frequency.setTargetAtTime(383+level*1500,t,.03);L.chg.g.gain.setTargetAtTime(level>0?.004+level*level*.03:0,t,.03);
}
function silenceLoops(){if(!ready)return;engine(0,0,false,0);thruster(0);charge(0);rocket(0);spin(0);flameS(0)}

/* ---------- colonne sonore procedurali: un tema per pianeta (intro/corsa/arena) + bazar del mercante ---------- */
const SCALES={dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],min:[0,2,3,5,7,8,10],phr:[0,1,3,5,7,8,10],mix:[0,2,4,5,7,9,10],hmin:[0,2,3,5,7,8,11],minp:[0,3,5,7,10]};
let CMIX=null;/* CMIX: mixer del tema in corso ({strumento:guadagno}, 0 = muto): campi mix (menu/corsa) e bmix (boss) dei temi, mix del mercante *//* laboratorio musicale: battute da ripetere [da,a] */
const M={sec:'none',pend:null,planet:0,pendPlanet:null,step:0,bar:0,loop:0,next:0,tempo:120,cycle:0,swing:0,song:null,prev:null};
const hit=(pat,s)=>pat[s]==='x'||pat[s]==='X';
const acc=(pat,s)=>pat[s]==='X'?1:pat[s]==='x'?.75:pat[s]==='o'?.35:0;
/* scala/tonica: la canzone corrente se le definisce, altrimenti quella del mercante (le canzoni dei pianeti usano la notazione ad accordi) */
function deg(d,oct){const so=M.song&&SCALES[M.song.scale]?M.song:SHOPK,sc=SCALES[so.scale],n=sc.length,o=Math.floor(d/n),i=((d%n)+n)%n;return so.root+sc[i]+12*(o+(oct||0))}
const SHOPK={scale:'dor',root:62};
function chord(c,o){return[deg(c,o),deg(c+2,o),deg(c+4,o)]}
const MI={
 kick:(at,v)=>{T({at,type:'sine',f:150,f2:44,ft:.08,d:.32,v:.6*v,bus:'m'});N({at,d:.012,v:.12*v,q:['highpass',3000],bus:'m'})},
 bkick:(at,v)=>{T({at,type:'sine',f:120,f2:38,ft:.12,d:.45,v:.7*v,bus:'m',dst:true})},
 snare:(at,v)=>{N({at,d:.18,v:.24*v,q:['bandpass',1900,0,.7],bus:'m',rev:.16});T({at,type:'triangle',f:240,f2:150,d:.09,v:.13*v,bus:'m'})},
 bsnare:(at,v)=>{N({at,d:.5,v:.22*v,q:['bandpass',1500,0,.6],bus:'m',rev:.45});T({at,type:'triangle',f:200,f2:120,d:.12,v:.14*v,bus:'m'})},
 clap:(at,v)=>{for(let i=0;i<3;i++)N({at:at+i*.011,d:.07+i*.03,v:.13*v,q:['bandpass',1500,0,1.3],bus:'m',rev:.25})},
 hat:(at,v,open)=>N({at,d:open?.22:.035,v:.06*v,q:['highpass',8200],bus:'m'}),
 ride:(at,v)=>{MT({at,f:3200,d:.5,v:.012*v,bus:'m',rat:[1,1.47,2.09,2.56],rev:.2});N({at,d:.3,v:.02*v,q:['highpass',7000],bus:'m'})},
 shaker:(at,v)=>N({at,d:.06,a:.02,v:.035*v,q:['highpass',6000],bus:'m'}),
 rim:(at,v)=>T({at,type:'square',f:1750,d:.025,v:.05*v,q:['bandpass',2500,0,3],bus:'m'}),
 conga:(at,hi,v)=>{T({at,type:'sine',f:hi?330:220,f2:hi?300:190,d:.22,v:.22*v,bus:'m'});N({at,d:.02,v:.06*v,q:['bandpass',hi?2200:1500,0,2],bus:'m'})},
 tom:(at,m,v)=>T({at,type:'sine',f:mf(m),f2:mf(m)*.55,d:.32,v:.3*v,bus:'m',rev:.2}),
 log:(at,m,v)=>{T({at,type:'sine',f:mf(m),f2:mf(m)*.92,d:.28,v:.16*v,bus:'m'});T({at,type:'triangle',f:mf(m)*3.01,d:.05,v:.03*v,bus:'m'})},
 crash:(at,v)=>N({at,d:1.6,v:.08*v,q:['highpass',5000],bus:'m',rev:.45}),
 ohit:(at,ms,v)=>{ms.forEach(m=>{T({at,type:'sawtooth',f:mf(m),d:.55,v:.03*v,q:['lowpass',4000,900],bus:'m',rev:.55});T({at,type:'sawtooth',f:mf(m+12),d:.4,v:.018*v,q:['lowpass',5000,1200],bus:'m',rev:.55,det:9})});N({at,d:.25,v:.12*v,q:['lowpass',3000,400],bus:'m',rev:.6});T({at,type:'sine',f:mf(ms[0]-12),f2:mf(ms[0]-24),d:.5,v:.25*v,bus:'m'})},
 wah:(at,m,d,v)=>{T({at,type:'sawtooth',f:mf(m),d,v:.12*v,hold:d*.5,q:['bandpass',350,2200,5],qt:d*.6,bus:'m'});T({at,type:'sine',f:mf(m),d,v:.12*v,hold:d*.5,bus:'m'})},
 sub:(at,m,d,v)=>T({at,type:'sine',f:mf(m),d,v:.22*v,a:.01,hold:d*.6,bus:'m'}),
 reese:(at,m,d,v)=>{[-14,14].forEach(dt=>T({at,type:'sawtooth',f:mf(m),d,v:.07*v,a:.02,hold:d*.7,det:dt,q:['lowpass',900,300,3],qt:d,bus:'m',dst:true}));T({at,type:'sine',f:mf(m-12),d,v:.18*v,hold:d*.7,bus:'m'})},
 bell:(at,m,d,v)=>FM({at,type:'sine',f:mf(m),d,v:.05*v,ratio:3.5,idx:2.5,idx2:.1,bus:'m',dl:.35,rev:.35}),
 theremin:(at,m,d,v,from)=>T({at,type:'sine',f:mf(from!=null?from:m),f2:mf(m),ft:.12,d,v:.06*v,a:.08,hold:d*.6,vib:[6,mf(m)*.03],bus:'m',rev:.5,dl:.3}),
 chime:(at,m,v)=>MT({at,f:mf(m),d:1.4,v:.03*v,bus:'m',rev:.7,rat:[1,2.01,3.02,4.2]}),
 pad:(at,ms,d,v,cut)=>ms.forEach(m=>{[-8,8].forEach(dt=>T({at,type:'sawtooth',f:mf(m),d,v:.011*v,a:d*.3,hold:d*.35,det:dt,q:['lowpass',cut||1400],bus:'m',rev:.45}))}),
 stab:(at,ms,v,dst)=>ms.forEach(m=>T({at,type:'sawtooth',f:mf(m),d:.14,v:.026*v,q:['lowpass',3200,700],bus:'m',dst})),
 glitch:(at,v)=>N({at,d:rnd(.008,.03),v:.06*v,q:['bandpass',rnd(800,6000),0,6],bus:'m'}),
 vibe:(at,ms,v)=>ms.forEach(m=>{T({at,type:'sine',f:mf(m),d:1.1,v:.035*v,vib:[5.5,1.5],bus:'m',rev:.3});T({at,type:'sine',f:mf(m+24),d:.2,v:.008*v,bus:'m'})}),
 brush:(at,v)=>N({at,d:.12,a:.03,v:.03*v,q:['bandpass',3000,0,.8],bus:'m'}),
 walk:(at,m,d,v)=>{T({at,type:'triangle',f:mf(m),d,v:.15*v,hold:d*.4,bus:'m'});T({at,type:'sine',f:mf(m),d,v:.1*v,hold:d*.4,bus:'m'})},
};
/* ---------- notazione per comporre: note per nome, accordi per sigla, melodie con durate in step ---------- */
const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function nm(s){const m=/^([A-G])([#b]?)(-?\d)$/.exec(s);if(!m)throw new Error('nota '+s);return NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)}
const CQ={'':[0,4,7],m:[0,3,7],'5':[0,7,12],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],sus2:[0,2,7],sus4:[0,5,7],'7sus4':[0,5,7,10],dim:[0,3,6],aug:[0,4,8],
 add9:[0,4,7,14],m9:[0,3,7,10,14],'9':[0,4,7,10,14],'6':[0,4,7,9],m6:[0,3,7,9],'7#9':[0,4,7,10,15],'7b9':[0,4,7,10,13],m7b5:[0,3,6,10],'maj7#11':[0,4,7,11,18]};
/* "Dm7/16 Bb/8 C/8": ogni step sa in che accordo si trova */
function CH(str){const out=[];let t=0;for(const tk of str.trim().split(/\s+/)){if(tk==='|')continue;const[n,dd]=tk.split('/'),m=/^([A-G])([#b]?)(.*)$/.exec(n),d=+dd;
 const iv=CQ[m[3]];if(!iv)throw new Error('accordo '+n);const r=NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);for(let i=0;i<d;i++)out.push({r,iv,d,first:i===0,n});t+=d}out.src=str;return out}
/* "A4/2 D5/3 r/2 C5+E5/4 ~/2": durata in step (r = pausa, ~ = prolunga la nota precedente, + = bicordo) */
const cn=(c,i,o)=>{const n=c.iv.length,k=Math.floor(i/n),j=((i%n)+n)%n;return 12*(o+1)+c.r+c.iv[j]+12*k};
const chT=(c,o)=>c.iv.slice(0,4).map((x,j)=>cn(c,j,o));
/* accordo a voci ferme: le stesse note raccolte sempre nella stessa ottava, cosi' cori e archi cambiano armonia senza che la voce alta disegni una melodia */
const chH=(c,o)=>c.iv.slice(0,4).map(x=>12*(o+1)+4+((c.r+x-4)%12+12)%12).sort((a,b)=>a-b);
/* forma di ogni brano (32 battute): intro 4, tema A 8, tema B 8, ripresa A' 8, ponte 4 */
const SECB=b=>b<4?'I':b<12?'A':b<20?'B':b<28?'C':'R';
const FILL=b=>b===3||b===11||b===19||b===27||b===31;
/* strumenti in più per i temi */
Object.assign(MI,{
 fbass:(at,m,d,v)=>{T({at,type:'sawtooth',f:mf(m),d:Math.min(d,.5),v:.1*v,hold:d*.3,q:['lowpass',1800,260,7],qt:.16,bus:'m'});T({at,type:'sine',f:mf(m),d:Math.min(d,.6),v:.16*v,hold:d*.4,bus:'m'})},
 pluck:(at,m,v,pan)=>{T({at,type:'sawtooth',f:mf(m),d:.45,v:.035*v,q:['lowpass',3400,500,2],qt:.3,bus:'m',rev:.22,pan});T({at,type:'triangle',f:mf(m+12),d:.12,v:.02*v,bus:'m',pan})},
 harp:(at,m,v,pan)=>{T({at,type:'triangle',f:mf(m),d:1.1,v:.05*v,bus:'m',rev:.45,pan});T({at,type:'sine',f:mf(m+12),d:.25,v:.015*v,bus:'m',pan})},
 choir:(at,ms,d,v)=>ms.forEach(m=>[-6,6].forEach(dt=>T({at,type:'sawtooth',f:mf(m),d,v:.012*v,a:Math.min(d*.25,.7),hold:d*.55,det:dt,vib:[4.8,mf(m)*.006],q:['bandpass',850,0,1.6],bus:'m',rev:.6}))),
 gtr:(at,m,d,v,mute)=>{[0,7,12].forEach((iv,j)=>[-7,7].forEach(dt=>T({at,type:'sawtooth',f:mf(m+iv),d:mute?.11:d,v:(j===2?.02:.032)*v,hold:mute?0:d*.6,det:dt,q:['lowpass',mute?850:2600,mute?500:0,1.2],bus:'m',dst:true})));if(!mute)T({at,type:'sine',f:mf(m-12),d,v:.12*v,hold:d*.6,bus:'m'})},
 arp:(at,m,v)=>T({at,type:'square',f:mf(m),d:.09,v:.022*v,q:['lowpass',3200,900],bus:'m',dl:.25}),
 anvil:(at,v)=>{/* 5.2.1: non piu' incudine che suona, un colpo di legno e terra */T({at,type:'triangle',f:310,f2:120,d:.12,v:.09*v,bus:'m'});N({at,d:.07,v:.07*v,q:['bandpass',900,500,1.2],bus:'m',rev:.2})},
 tamb:(at,v)=>{N({at,d:.09,v:.05*v,q:['bandpass',7000,0,1.5],bus:'m'});MT({at,f:5200,d:.08,v:.006*v,bus:'m',rat:[1,1.5]})},
 conch:(at,m,d,v)=>{const f=mf(m);T({at,type:'sawtooth',f:f*.94,f2:f,ft:.35,d:d+.3,v:.05*v,a:.18,hold:d*.7,vib:[3.5,f*.01],q:['bandpass',f*2.2,0,1.6],bus:'m',rev:.55,dl:.2});T({at,type:'triangle',f:f*.94,f2:f,ft:.35,d:d+.3,v:.05*v,a:.18,hold:d*.7,bus:'m',rev:.4});N({at,d:d*.6,v:.012*v,a:.1,q:['bandpass',f*3,0,3],bus:'m',rev:.4})},
 skull:(at,v)=>{N({at,d:1.1,v:.055*v,a:.05,q:['bandpass',2900,1300,7],qt:1,bus:'m',rev:.6});T({at,type:'sawtooth',f:2300,f2:1250,ft:1,d:1.1,v:.012*v,a:.05,vib:[9,40],q:['bandpass',2000,0,3],bus:'m',rev:.6})},
 scrape:(at,v)=>{N({at,d:1.3,v:.05*v,a:.25,hold:.7,q:['bandpass',260,700,9],qt:1.3,bus:'m',rev:.35});N({at,d:1.1,v:.02*v,a:.2,q:['bandpass',1500,1100,14],qt:1.1,bus:'m',rev:.3})},
 vsyn:(at,m,d,v,op,ec)=>{const f=mf(m),c=500+2600*(op||0);[-9,9].forEach(dt=>T({at,type:'sawtooth',f,f2:f*.985,ft:d,d:d+.25,v:.03*v,a:.04,hold:d*.6,det:dt,q:['lowpass',c*.5,c,5],qt:d*.5,bus:'m',rev:ec?.6:.35,dl:ec?.3:.15,pan:ec?.6:-.2}));T({at,type:'sine',f:f/2,d:d+.2,v:.04*v,a:.03,hold:d*.6,bus:'m'})},
 bird:(at,v)=>{const f=rnd(1900,3300),k=rnd(1.15,1.6),p=rnd(-.9,.9),n=Math.random()<.5?2:3;for(let i=0;i<n;i++)T({at:at+i*.11,type:'sine',f:i%2?f*k:f,f2:i%2?f:f*k,ft:.07,d:.09,v:.018*v,bus:'m',rev:.45,pan:p})},
 croak:(at,v)=>{T({at,type:'square',f:rnd(140,190),f2:rnd(90,120),d:.12,v:.04*v,q:['bandpass',600,0,4],bus:'m',pan:rnd(-.8,.8)});T({at:at+.13,type:'square',f:rnd(140,190),f2:rnd(90,120),d:.1,v:.03*v,q:['bandpass',600,0,4],bus:'m',pan:rnd(-.8,.8)})},
 swell:(at,d,v)=>N({at,d,a:d*.9,v:.05*v,q:['bandpass',800,6000,1.2],qt:d,bus:'m',rev:.4}),
});
function drumFill(at,s,v){if(s>=12){MI.snare(at,(.35+(s-12)*.18)*v);if(s===14)MI.tom(at,50,.6*v);if(s===15)MI.tom(at,45,.7*v)}}

/* Augura only: synthetic orchestral voices, limited layers and slow releases. */
const UMI={
 strings(at,notes,d,v,bright){for(let i=0;i<notes.length;i++){const m=notes[i],pan=(i-1.5)*.24;
  T({at,type:'sawtooth',f:mf(m),d,a:Math.min(.48,d*.18),hold:d*.55,v:.021*v,det:i%2?7:-7,q:['lowpass',bright?1900:1000],bus:'m',rev:.33,pan});
  T({at,type:'triangle',f:mf(m),d,a:Math.min(.34,d*.14),hold:d*.6,v:.016*v,det:i%2?-5:5,bus:'m',rev:.26,pan:-pan})}},
 choir(at,notes,d,v){notes.forEach((m,i)=>{
  T({at,type:'sawtooth',f:mf(m),d,a:Math.min(.56,d*.22),hold:d*.53,v:.022*v,q:['bandpass',820,0,1.3],bus:'m',rev:.48,pan:i%2?.28:-.28});
  T({at,type:'triangle',f:mf(m+12),d,a:Math.min(.65,d*.25),hold:d*.48,v:.009*v,q:['lowpass',2400],bus:'m',rev:.42})})},
 organ(at,m,d,v){[0,12,19].forEach((iv,i)=>T({at,type:'sine',f:mf(m+iv),d,a:.18,hold:d*.62,v:[.10,.044,.014][i]*v,bus:'m',rev:.28}))},
 horn(at,m,d,v){const f=mf(m);T({at,type:'sawtooth',f,d:d+.12,a:.075,hold:d*.60,v:.053*v,q:['lowpass',1700,1050],qt:d,bus:'m',rev:.27});T({at,type:'triangle',f,d:d+.10,a:.045,hold:d*.65,v:.045*v,det:5,bus:'m',rev:.24});T({at,type:'sine',f:mf(m-12),d:d+.08,a:.08,hold:d*.5,v:.022*v,bus:'m',rev:.18})},
 voice(at,m,d,v){T({at,type:'sine',f:mf(m),d:d+.18,a:.095,hold:d*.65,v:.054*v,vib:[4.1,mf(m)*.009],bus:'m',rev:.56,dl:.12});T({at,type:'triangle',f:mf(m),d:d+.12,a:.11,hold:d*.6,v:.021*v,q:['bandpass',1350,0,.8],bus:'m',rev:.44})},
 drum(at,v){T({at,type:'sine',f:125,f2:53,ft:.17,d:.64,v:.29*v,bus:'m',rev:.19});N({at,d:.21,v:.068*v,q:['lowpass',1200,220],bus:'m',rev:.32})},
 bell(at,m,v){MT({at,f:mf(m),d:1.75,v:.025*v,rat:[1,2.01,3.02,4.2],bus:'m',rev:.5})}
};

/* =============== COLONNA SONORA (riscritta da zero) ===============
   Nessuna melodia principale (regola in cima al file): ogni mondo si riconosce da accordi, ritmo e timbri.
   Un tema per pianeta piu' un accompagnamento del boss (8 battute, usato in arena) con armonia propria. Mercante: exotica alla bossa nova. */
Object.assign(MI,{
 /* oud: pizzicato secco con un filo di scivolata d'attacco, corpo triangolare e colpo di plettro */
 oud:(at,m,v,pan)=>{const f=mf(m);T({at,type:'sawtooth',f:f*1.008,f2:f,ft:.03,d:.42,v:.045*v,q:['lowpass',3800,520,2.4],qt:.22,bus:'m',rev:.16,pan});T({at,type:'triangle',f,d:.5,v:.045*v,bus:'m',pan});N({at,d:.018,v:.02*v,q:['bandpass',2600,0,2],bus:'m',pan})},
 /* bordone di gola: due seghe scordate dentro un passabanda che si apre piano, piu' una sinusoide sotto */
 throat:(at,m,d,v)=>{[-6,6].forEach(dt=>T({at,type:'sawtooth',f:mf(m),d,v:.04*v,a:Math.min(.6,d*.2),hold:d*.6,det:dt,q:['bandpass',380,760,3],qt:d,bus:'m',rev:.3}));T({at,type:'sine',f:mf(m),d,v:.11*v,a:.3,hold:d*.6,bus:'m'})},
 taiko:(at,v)=>{T({at,type:'sine',f:96,f2:40,ft:.22,d:.75,v:.42*v,bus:'m',rev:.3});N({at,d:.1,v:.09*v,q:['lowpass',900],bus:'m',rev:.3})},
 glass:(at,m,v,pan)=>FM({at,type:'sine',f:mf(m),d:1.7,v:.034*v,ratio:3.01,idx:1.7,idx2:.05,bus:'m',rev:.6,dl:.3,pan}),
 kalimba:(at,m,v,pan)=>{T({at,type:'sine',f:mf(m),d:.7,v:.06*v,bus:'m',rev:.3,pan});T({at,type:'sine',f:mf(m)*5.4,d:.05,v:.012*v,bus:'m',pan})},
 cello:(at,m,d,v)=>T({at,type:'sawtooth',f:mf(m),d:d+.1,a:Math.min(.25,d*.3),hold:d*.6,v:.05*v,vib:[5,mf(m)*.008],q:['lowpass',900],bus:'m',rev:.3}),
 mbox:(at,m,v)=>MT({at,f:mf(m),d:1.3,v:.03*v,rat:[1,3.01,5.2],bus:'m',rev:.55,pan:rnd(-.3,.3)}),
 slide:(at,m,d,v,from)=>[-8,8].forEach(dt=>T({at,type:'sawtooth',f:mf(from!=null?from:m),f2:mf(m),ft:.07,d:d+.05,v:.026*v,a:.01,hold:d*.7,det:dt,vib:[5.5,mf(m)*.014],q:['lowpass',2600],bus:'m',dl:.22,rev:.2,dst:true})),
});
/* batteria per pattern: una stringa per strumento (X forte, x medio, o leggero) */
const DRK={k:MI.kick,K:MI.bkick,s:MI.snare,S:MI.bsnare,c:MI.clap,h:(at,v)=>MI.hat(at,v,false),o:(at,v)=>MI.hat(at,v,true),r:MI.rim,a:MI.anvil,m:MI.tamb,z:MI.shaker,b:MI.brush,R:MI.ride,g:(at,v)=>MI.conga(at,true,v),G:(at,v)=>MI.conga(at,false,v),y:MI.taiko,t:(at,v)=>MI.tom(at,45,v),T:(at,v)=>MI.tom(at,38,v)};
function DR(at,s,p,v){for(const k in p){const c=p[k][s];if(!c||c==='.')continue;DRK[k](at,(c==='X'?1:c==='x'?.72:.38)*v)}}
/* forma per battuta del tema boss (8 battute) */
const BSEC=b=>b%8<4?'P':'Q';
const SONGS=[
/* ROBIGO — "Sabbie di Halvar": deserto mediorientale in 4/4 (mi hijaz: mi-fa-sol#-la-si-do-re), 92 BPM. Bordone di gola sul mi grave
   per tutto il brano, pad scuri, darbuka sul ritmo maqsum
   (doum = conga grave, tek = conga acuta), oud pizzicato nella ripresa, taiko enormi che crescono fino al ponte (atmosfera da grande
   film del deserto, nessuna citazione). Ai giri alti entrano tamburello e
   taiko nel tema A.
   Boss "Fameterna": minaccia dal sottosuolo, 96 BPM a mezzo tempo: basso reese che trema, cassa pesante come un cuore,
   taiko sul terzo tempo, darbuka che accelera nella seconda meta', onda di rumore prima del ritorno.
   REGOLA (3.14.2): sopra al basso nessuno strumento cambia nota dentro un accordo. Solo accordi interi o una nota ferma ripetuta. Controllo: tools/rev/nolead.py. */
 { g:1.1,name:'Sabbie di Halvar',tempo:92,arena:96,swing:0,div:4,spb:16,bars:32,
  ch:CH(`E5/16 E5/16 F/16 E5/16
   E/16 F/16 E/16 Dm/16 Am/16 G/16 F/16 E/16
   Am/16 Dm/16 G/16 C/16 F/16 Dm/16 F/16 E/16
   E/16 F/16 E/16 Dm/16 Am/16 G/16 F/16 E/16
   F/16 F/16 E/16 E/16`),
  bch:CH(`E5/16 E5/16 F/16 E5/16 Am/16 F/16 Dm/16 E/16`),
  play(a,b,s,at,sp,X,soft){const cy=Math.min(M.cycle||0,8);
   if(X){const ab=(b%8)*16+s,c=this.bch[ab],q=BSEC(b);
    if(s===0){MI.reese(at,40,sp*15,q==='Q'?1:.85);MI.throat(at,40,sp*16,.8)}
    DR(at,s,{K:'X.....X...X.....',y:'........X.......',G:q==='Q'?'x..x..x.x..x..x.':'',g:q==='Q'?(b%8>=6?'xoxoxoxoxoxoxoxo':'..o...o...o...o.'):''},1);
    if(c.first)MI.pad(at,chT(c,2),sp*16,.7,600);
    if(b%8===7&&s===0)MI.swell(at,sp*16,.9);if(s===0&&b%8===0)MI.crash(at,.5);return}
   const c=this.ch[a],sec=SECB(b),full=sec==='C';
   if(s===0&&b%2===0)MI.throat(at,40,sp*32,sec==='I'?.6:.75);
   if(c.first&&sec!=='I')MI.pad(at,chT(c,3),sp*16*1.2,full?.9:.65,full?1400:1000);
   if(sec==='A'&&(s===0||s===10))MI.sub(at,cn(c,0,2),sp*6,.8);
   if((sec==='B'||full)&&hit('X..x..X...x.x...',s))MI.fbass(at,cn(c,0,2),sp*2.2,.9);
   const dar={I:{G:s===0&&b%2===1?'X':''},A:{G:'X.......X.......',g:'..x...x.....x...'},B:{G:'X.......X.......',g:'..x...x.....x...',z:'..o...o...o...o.'},
    C:{G:'X.....x.X.......',g:'..x.o.x...o.x.o.',z:'..o...o...o...o.',y:s===0?'X':''},R:{G:'X.......X.......',y:b%2?'X...x...X...x...':'X.......x.......'}}[sec];
   DR(at,s,dar,1);
   if(cy>=2&&sec!=='I')DR(at,s,{m:'..x...x...x...x.'},.8);if(cy>=4&&sec==='A'&&s===0)MI.taiko(at,.7);
   if(full&&hit('x..x..x.x..x..x.',s))MI.pluck(at,64,s%8?.5:.65,s%4?.4:-.4);
   if(sec==='R'&&s===0)MI.swell(at,sp*16,.6+(b%4)*.15);if(s===0&&(b===12||b===20||b===28))MI.crash(at,.6);}},
/* MANES — "Il silenzio dei ghiacci": malinconia nordica (atmosfera ispirata alle musiche di neve dei JRPG anni '90, nessuna citazione).
   Mi minore, 84 BPM, 4/4 (piu' avventuroso e misterioso che triste, richiesta utente). Accordi d'arpa come un pianoforte lontano, pad freddi, sub morbido, campane di vetro rade; archi nel tema B e nella ripresa,
   un coro sottile nel ponte. Percussioni d'esplorazione: tom e taiko al galoppo, shaker, rim.
   Ai giri alti: ride leggero dal 3, taiko nel tema A dal 5.
   Boss "Candore": sacro e solenne, 80 BPM: organo, coro a piene voci, campana che rintocca a ogni battuta,
   campane di vetro ferme, archi in tremolo e timpani (taiko) nella seconda meta'. */
 { g:1.15,name:'Il silenzio dei ghiacci',tempo:84,arena:80,swing:0,div:4,spb:16,bars:32,
  ch:CH(`Em/16 Em/16 Cmaj7/16 D/16
   Em/16 Cmaj7/16 G/16 D/16 Am7/16 Em/16 C/16 B7/16
   Cmaj7/16 D/16 Bm7/16 Em/16 Am7/16 D/16 Gmaj7/16 B7/16
   Em/16 Cmaj7/16 G/16 D/16 Am7/16 Em/16 C/16 B7/16
   Cmaj7/16 Am7/16 B7sus4/16 B7/16`),
  bch:CH(`Em/16 C/16 D/16 Em/16 Am/16 C/16 B7/16 B7/16`),
  play(a,b,s,at,sp,X,soft){const cy=Math.min(M.cycle||0,8);
   if(X){const ab=(b%8)*16+s,c=this.bch[ab],q=BSEC(b);
    if(c.first){UMI.choir(at,chH(c,4),sp*16,q==='Q'?1:.8);UMI.organ(at,cn(c,0,2),sp*16,.9);UMI.organ(at,59,sp*16,.55);if(q==='Q')UMI.strings(at,chH(c,4),sp*16,.8,true)}
    if(s===0)MI.bell(at,64,sp*10,.8);
    DR(at,s,{K:q==='P'?'X...............':'',y:q==='Q'?'X.......X.......':'',R:q==='Q'?'x...x...x...x...':''},1);
    if(s===0&&b%4===0)MI.crash(at,.45);
    if(s%4===2)MI.glass(at,83,.2,s%8?.5:-.5);return}
   const c=this.ch[a],sec=SECB(b);
   if(c.first)MI.pad(at,chT(c,3),sp*16*1.3,.6,900);
   if(s===0)MI.sub(at,cn(c,0,2),sp*12,.6);
   /* arpa: l'accordo intero in un colpo solo, due volte a battuta (l'arpeggio si sentiva come una melodia) */
   if(s===0||s===8)chH(c,3).slice(0,3).forEach((m,i)=>MI.harp(at,m,(sec==='I'?.3:.38)*(s?.75:1),(i-1)*.35));
   /* "ting": campanelle di vetro sui controtempi, sempre sul si, nota comune a tutti gli accordi (piu' rade nell'intro) */
   {const ti=[3,7,11,14].indexOf(s);if(ti>=0&&(sec!=='I'||ti%2))MI.glass(at,83,sec==='I'?.16:.2,ti%2?.6:-.6)}
   if(s===8&&(sec==='B'||sec==='C'))MI.chime(at,95,.4);
   if((sec==='B'||sec==='C')&&c.first)UMI.strings(at,chH(c,4),sp*16,sec==='C'?.65:.5,false);
   if(sec==='R'&&c.first)UMI.choir(at,chH(c,4),sp*16,.55);
   /* percussioni d'avventura (niente spazzole): ostinato di tom e taiko al galoppo (3-3-2), shaker che corre, rim lontani */
   if(sec==='I')DR(at,s,{y:b>=1?'X.........x.....':'',t:b===3?'..........x.x.xx':''},.5);
   else if(sec==='R')DR(at,s,{y:'X.....x...x.....',z:'..x...x...x...x.',T:b===31?'........x.x.xxxx':''},.62);
   else{const A=sec==='A',F=FILL(b);
    DR(at,s,{k:A?'x.....x...x.....':'x..x..x...x.x...',T:'x..x..x.........',t:F?'........x.x.xxxx':A?'..........x..x..':'........x..x..x.',
     r:'....x.......x.o.',z:'x.ox.ox.x.ox.ox.',y:sec==='C'?'X.......X.......':sec==='B'&&b%2===0?'X...............':'',
     h:sec==='C'?'..x...x...x...x.':''},.6)}
   if(cy>=2&&sec!=='I')DR(at,s,{R:'x...x...x...x...'},.45);if(cy>=4&&sec==='A'&&s===0)MI.taiko(at,.5);}},
/* PERSONA — "Respiro della palude": rito della giungla di sapore azteco (solo atmosfera, nessuna citazione), sol dorico, 100 BPM, quasi dritto.
   Teponaztli (tamburo a fessura a due toni = MI.log su sol e re), huehuetl (taiko e tom gravi), sonagli alle caviglie (shaker,
   tamburello), conchiglia che chiama all'inizio delle sezioni (MI.conch), canto in coro sui tempi forti nella ripresa; rane e uccelli della giungla.
   Intro e ponte misteriosi: bordone di legno (MI.throat), pad scuro, solo tamburi a mano.
   Ai giri alti: tamburello dal 3, taiko nel tema A dal 5.
   Boss "La Dilago": rito tribale, 106 BPM: huehuetl e tom di guerra in botta e risposta, teponaztli, battito di mani,
   bordone e sub, conchiglia ogni 4 battute, fischio della morte (MI.skull) all'ingresso della seconda meta', coro a colpi, conga che accelerano a fine giro. */
 { g:1,name:'Respiro della palude',tempo:100,arena:106,swing:.1,div:4,spb:16,bars:32,
  ch:CH(`Gm7/16 C9/16 Gm7/16 C9/16
   Gm7/16 C9/16 Gm7/16 F/16 Ebmaj7/16 F/16 Gm7/16 Gm7/16
   Cm7/16 F/16 Bbmaj7/16 Ebmaj7/16 Am7b5/16 D7/16 Gm7/16 Gm7/16
   Gm7/16 C9/16 Gm7/16 F/16 Ebmaj7/16 F/16 Gm7/16 Gm7/16
   Ebmaj7/16 F/16 Gm7/16 Gm7/16`),
  bch:CH(`Gm/16 Gm/16 Eb/16 F/16 Gm/16 Cm/16 D/16 D7/16`),
  play(a,b,s,at,sp,X,soft){const cy=Math.min(M.cycle||0,8);
   /* teponaztli: due toni fissi (sol e re) */
   const tep=(at,s,lo,hi,v)=>{if(hit(lo,s))MI.log(at,55,v);if(hit(hi,s))MI.log(at,62,v*.9)};
   if(X){const ab=(b%8)*16+s,c=this.bch[ab],q=BSEC(b),P=q==='P',L=b%8===7;
    DR(at,s,{K:P?'X.......X.......':'X..x..X...X..x..',y:P?'X.....x...X.....':'X..X..X.X..X..X.',T:P?'x..x..x.........':'..x..x....x..x..',
     t:L?'........x.xxxxxx':P?'..........x..x..':'x.....x.....x...',c:'....X.......X...',g:L?'xxxxxxxxxxxxxxxx':'x.x..x.x.x..x.x.',G:'..x.....x.....x.',
     z:'xxxxxxxxxxxxxxxx',m:cy>=2?'..x...x...x...x.':''},1);
    if(s===0&&b%4===0){MI.crash(at,.5);MI.conch(at,cn(c,0,3),sp*10,1)}
    if(s===0&&b%8===4)MI.skull(at,.9);
    if(s===0)MI.throat(at,cn(c,0,2),sp*16,.75);if(hit('x.....x...x.....',s))MI.sub(at,cn(c,0,1),sp*4,.8);
    if(c.first)MI.choir(at,chT(c,3),sp*16,P?.6:.45);
    if(!P&&hit('x..x..x...x.....',s))MI.choir(at,[67,74],sp*2,.9);
    tep(at,s,'x..x..x.x.......','........x..x..x.',.85);
    if(Math.random()<.04)MI.croak(at,.8);if(Math.random()<.02)MI.bird(at,.7);return}
   const c=this.ch[a],sec=SECB(b),I=sec==='I',R=sec==='R';
   if(c.first)MI.pad(at,chT(c,3),sp*16*1.3,soft?1.4:R?.75:.5,soft?900:R?650:850);
   /* bordone di legno: il respiro della giungla nell'intro e nel ponte */
   if((I||R)&&s===0&&b%2===0)MI.throat(at,cn(c,0,2),sp*32,.5);
   /* conchiglia: chiama all'inizio delle sezioni */
   if(!soft&&s===0&&(b===2||b===4||b===12||b===20||b===28))MI.conch(at,55,sp*12,1);
   if(!soft&&!I&&!R){tep(at,s,'x.....x.x.....x.','..x..x....x..x..',.85);
    DR(at,s,{y:sec==='A'?'X.......x.......':'X...x...X...x...',T:'x..x..x.........',t:FILL(b)?'..........x.x.xx':'..........x..x..',
     k:'x.....x...x.....',c:sec==='C'?'....X.......X...':'',g:'..x..x....x..x..',G:'x......x..x.....',z:'xxxxxxxxxxxxxxxx',
     m:cy>=2?'..x...x...x...x.':''},.9);
    if(cy>=4&&sec==='A'&&s===4)MI.taiko(at,.5);
    if(hit('x.......x.......',s))MI.sub(at,cn(c,0,2),sp*6,.7);
    /* canto in coro sui tempi forti nella ripresa: sempre sol e re, un richiamo fermo */
    if(sec==='C'&&hit('x.......x.......',s))MI.choir(at,[67,74],sp*3,.8)}
   else{if(s===0)MI.sub(at,cn(c,0,2),sp*12,.6);
    if(hit('x..x..x.x..x..x.',s))MI.log(at,s%3?62:55,soft?.5:I?.55:.65);
    if(!soft&&(R||b>=2))DR(at,s,{g:'..x..x....x..x..',G:R?'x.........x.....':'',z:'x.x.x.x.x.x.x.x.',t:b===31?'........x.x.xxxx':''},R?.75:.5)}
   if(Math.random()<(soft?.02:.035))MI.croak(at,.6);
   if(Math.random()<(I||R?.05:.025))MI.bird(at,.8);}},

/* FAVILLA — "Cenere e zolfo": infernale e pesante (solo atmosfera, nessuna citazione). Do minore con il re bemolle frigio, 84 BPM a mezzo tempo.
   Scuro e horror ma asciutto (richiesta utente: niente cori, voci o lamenti "da fantasmi"): tutto nel registro grave.
   Organo grave, bordone di gola, archi scuri tenuti, gong grave (campana due ottave sotto) ogni due battute, cassa e rullante
   pesanti a mezzo tempo, incudine della fucina sui tempi deboli, power chord stoppati, catene trascinate (MI.scrape), braci.
   Tema B: colpi di ottoni in cluster (fondamentale + seconda minore); ponte: solo tamburi, gong e catene.
   Ai giri alti: doppia cassa nella ripresa dal 3, taiko nel tema A dal 5.
   Boss "Il Caldera": 126 BPM: battito lub-dub, archi gravi in ostinato al galoppo, organo, gong a ogni battuta, archi
   tenuti, colpi di ottoni e violoncelli in cluster stretto, catene trascinate. */
 { g:.97,name:'Cenere e zolfo',tempo:80,arena:126,swing:0,div:4,spb:16,bars:32,
  ch:CH(`Cm/16 Cm/16 Db/16 Cm/16
   Cm/16 Fm/16 Db/16 G/16 Cm/16 Ab/16 Fm/16 G/16
   Ab/16 Db/16 Fm/16 Cm/16 Ab/16 Db/16 Bdim/16 G/16
   Cm/16 Fm/16 Db/16 G/16 Cm/16 Ab/16 Fm/16 G/16
   Db/16 Cm/16 Db/16 G7b9/16`),
  bch:CH(`Cm/16 Db/16 Cm/16 Db/16 Ab/16 Fm/16 G/16 G7b9/16`),
  play(a,b,s,at,sp,X,soft){const cy=Math.min(M.cycle||0,8);
   /* colpo di ottoni + archi gravi in cluster: fondamentale e seconda minore, nessuna voce */
   const clus=(at,r,d,v)=>{UMI.horn(at,r,d,v);UMI.horn(at,r+1,d,v*.7);MI.cello(at,r-12,d,v)};
   if(X){const ab=(b%8)*16+s,c=this.bch[ab],q=BSEC(b),P=q==='P';
    /* battito del cuore del drago (lub-dub) */
    DR(at,s,{K:P?'X..x............':'X..x....X..x....',y:P?'........x.......':'X.....x.X.....x.',S:!P&&b%8===7?'........x.x.xxxx':'',a:P?'':'............x...'},1);
    if(s===0){MI.bell(at,cn(c,0,2),sp*12,1);UMI.organ(at,cn(c,0,2),sp*16,.8)}
    if(s===0&&b%4===0)MI.crash(at,.45);
    /* archi gravi al galoppo, fermi sulla fondamentale */
    if(hit('x.xx.xx.x.xx.xx.',s))MI.cello(at,cn(c,0,2),sp*1.2,1);
    if(c.first)UMI.strings(at,chH(c,3),sp*16,P?.6:.85,false);
    if(!P&&hit('x......x..x.....',s))clus(at,48,sp*2,.75);
    if(s===8&&b%4===2)MI.scrape(at,.9);return}
   const c=this.ch[a],sec=SECB(b),I=sec==='I',R=sec==='R';
   /* fondo: organo grave, archi scuri tenuti, bordone di gola, gong */
   if(c.first){UMI.organ(at,cn(c,0,2),sp*16,I?.6:.85);if(!I)UMI.strings(at,chH(c,3),sp*16,R?.5:.55,false)}
   if(s===0&&b%2===0){MI.throat(at,cn(c,0,2),sp*32,.6);MI.bell(at,cn(c,0,2),sp*14,I?.7:.95)}
   if(!soft&&!I&&!R){
    DR(at,s,{K:sec==='C'&&cy>=2?'X.x...x.X.x.x...':'X.....x...X.....',S:'........X.......',y:sec==='C'?'X.......X.......':'',
     a:'....x.......x...',t:FILL(b)?'..........x.x.xx':'',T:FILL(b)?'...........x.x.x':''},1);
    if(cy>=4&&sec==='A'&&s===0)MI.taiko(at,.6);if(s===0&&b%4===0)MI.crash(at,.5);
    if(hit('x..x..x.........',s))MI.gtr(at,cn(c,0,2),sp*1.4,.6,true);
    if(sec==='B'&&s===8&&b%2===1)clus(at,48,sp*3,.8);
    if(s===0||s===8)MI.sub(at,cn(c,0,1),sp*7,.8)}
   else if(!soft){DR(at,s,I?{y:b>=1?'X.........x.....':''}:{y:'X.....x...x.....',T:b===31?'........x.xxxxxx':'',a:'............x...'},I?.6:.85);
    if(R&&(s===0||s===8))MI.sub(at,cn(c,0,1),sp*7,.7)}
   /* catene trascinate e braci che crepitano */
   if(!soft&&s===4&&(I||R?b%2===1:b%8===6))MI.scrape(at,I||R?.8:.6);
   if(Math.random()<.04)MI.glitch(at,.45);}},

/* AUGURA — "La stella che ascolta": terrore cosmico (atmosfera ispirata ai finali di fantascienza in cui qualcosa di alieno imita
   chi lo guarda; nessuna citazione). Re minore con mi bemolle e la bemolle, 66 BPM, 4/4. Bordone enorme e sub, pad che si apre
   lentamente lungo il brano, un battito di sintetizzatore grave (MI.vsyn) fermo sulla sola fondamentale. Campane di vetro in 3 contro 4, gong, colpi
   lenti e immensi. Niente cori nella corsa. Ai giri alti: filtro piu' aperto dal 5.
   Boss "Numen": coro celeste terribile a piena voce con la seconda minore sopra, archi, organo, gong, tamburi a battito che raddoppiano nella seconda meta'. */
 { g:.7,name:'La stella che ascolta',tempo:66,arena:84,swing:0,div:4,spb:16,bars:32,
  ch:CH(`Dm/16 Dm/16 Eb/16 Dm/16
   Dm/16 Dm/16 Bbaug/16 Eb/16 Dm/16 Gm/16 Ebmaj7#11/16 A7b9/16
   Gm/16 Eb/16 Dm/16 Bbaug/16 Gm/16 Ab/16 Eb/16 A/16
   Dm/16 Dm/16 Bbaug/16 Eb/16 Dm/16 Gm/16 Ebmaj7#11/16 A7b9/16
   Dm/16 Eb/16 Dm/16 Eb/16`),
  bch:CH(`Dm/16 Eb/16 Dm/16 Ab/16 Gm/16 Eb/16 Bbaug/16 A7b9/16`),
  play(a,b,s,at,sp,X,soft){const cy=Math.min(M.cycle||0,8);
   if(X){const ab=(b%8)*16+s,c=this.bch[ab],q=BSEC(b),P=q==='P';
    if(s===0){UMI.organ(at,cn(c,0,1),sp*16,1);MI.bell(at,38,sp*16,1);MI.sub(at,26,sp*14,.8)}
    /* coro celeste terribile: accordo pieno con la seconda minore sopra */
    if(c.first){const ch=chH(c,4);UMI.choir(at,ch.concat([75]),sp*16,1);UMI.strings(at,ch,sp*16,.8,true)}
    if(!P&&hit('x..x..x...x..x..',s)){UMI.choir(at,chH(c,4),sp*2,.9);MI.bell(at,74,sp*4,.5)}
    if(s%4===0)MI.vsyn(at,38,sp*3,.5,.7);
    DR(at,s,{K:P?'X.......X.......':'X..x..X.X..x..X.',y:P?'X...............':'X.......X.......',T:b%8===7?'........x.x.xxxx':''},1);
    if(s===0&&b%4===0)MI.crash(at,.55);return}
   const c=this.ch[a],sec=SECB(b),I=sec==='I',R=sec==='R',B=sec==='B',C=sec==='C';
   /* fondo: bordone enorme, sub, pad scuro che si apre lungo il brano */
   if(s===0&&b%2===0){MI.throat(at,38,sp*32,I?.45:.65);MI.sub(at,26,sp*30,.8)}
   if(c.first)MI.pad(at,chT(c,3),sp*16*1.3,.8,500+b*40);
   /* battito grave sulla sola fondamentale (nessun motivo): il filtro si apre lungo il brano */
   const op=Math.min(1,b/28+(cy>=4?.2:0));
   if(!R&&b>=2&&s%8===0)MI.vsyn(at,38,sp*5,I?.5:B?.65:.8,op);
   /* luccichio: campane di vetro in 3 contro 4, sempre sul re */
   if(!I&&s%3===0)MI.glass(at,86,R?.12:.18,s%2?.7:-.7);
   /* colpi lenti e immensi, gong */
   if(!soft&&!I&&!R)DR(at,s,{y:C?'X.......x.......':B?'X...............':'',K:'X.........x.....'},.8);
   if(s===0&&b%4===0&&!I)MI.bell(at,38,sp*16,R?.7:1);
   if(s===0&&b%4===3)MI.swell(at,sp*16,.6);}},
];
/* HOME — "Profondità": tema proprio della home (riferimento d'atmosfera: musica sommersa e sospesa alla Uematsu, nessuna citazione).
   Re minore, 76 BPM, 4/4. Pad scuri filtrati e sub profondo, arpeggio ipnotico come un sonar, ping di vetro ogni 4 battute,
   battito morbido senza batteria piena. Nella mappa stellare (HM.v==='pl') il ritmo sparisce e tutto si apre. */
const HOME={g:.92,name:'Profondità',tempo:76,arena:76,swing:0,div:4,spb:16,bars:32,
 ch:CH(`Dm9/16 Dm9/16 Bbmaj7/16 Bbmaj7/16
  Dm9/16 Bbmaj7/16 Gm9/16 A7sus4/16 Dm9/16 Bbmaj7/16 Gm9/16 A7/16
  Bbmaj7/16 Cadd9/16 Am7/16 Dm9/16 Gm9/16 Bbmaj7/16 Em7b5/16 A7/16
  Dm9/16 Bbmaj7/16 Gm9/16 A7sus4/16 Dm9/16 Bbmaj7/16 Gm9/16 A7/16
  Bbmaj7/16 Gm9/16 A7sus4/16 A7/16`),
 play(a,b,s,at,sp,X,soft){const c=this.ch[a],sec=SECB(b),map=HM.v==='pl';
  if(c.first)MI.pad(at,chT(c,3),sp*c.d*1.5,map?1.15:.85,map?1100:650);
  if(s===0)MI.sub(at,cn(c,0,2),sp*(map?16:11),map?.7:.85);
  if(!map&&s===8&&sec!=='I'&&sec!=='R')MI.sub(at,cn(c,0,2),sp*5,.45);
  /* sonar: arpeggio sulle note dell'accordo, piu' rado nella mappa */
  if(b>0&&(map?s%4===0:s%2===0)){const k=[0,2,1,3,2,4,1,3][(s/2)%8];MI.arp(at,cn(c,k,4),(sec==='I'||map?.38:.5)*(s%4?.75:1))}
  if(s===0&&b%4===0)MI.glass(at,cn(c,0,6),map?.5:.32,b%8?.5:-.5);
  /* battito morbido, mai batteria piena */
  if(!map&&sec!=='I'&&sec!=='R'){DR(at,s,{k:'x.......x.......',z:sec==='B'?'..o...o...o...o.':''},.5);if(sec==='B'&&s===12)MI.rim(at,.35)}}};
/* fine partita: quattro accordi gravi in re minore che si posano, nessuna frase solista, suonati una volta */
function overTheme(){if(!ready)return;const t0=ctx.currentTime+.1,sp=60/66/4,pad=[[50,57,60,65],[46,53,57,62],[45,52,55,61],[50,57,62,65]];
 MG=.9;pad.forEach((p,i)=>{MI.pad(t0+i*sp*8,p,sp*12,1,800);MI.sub(t0+i*sp*8,p[0]-12,sp*9,.7)});
 MI.glass(t0+32*sp,86,.4,0);MG=1}

/* MERCANTE — "Il salotto di Zarko": exotica in bossa nova (sempre lo stesso tema, migliorato). 16 battute: A, poi B (ponte) in fa
   con un pad caldo. Chitarra bossa pizzicata a strappo, basso che cammina,
   clave 3-2, shaker, bongo leggeri con un rullo ogni 4 battute, vibrafono sui controtempi, uccelli della giungla dell'exotica. */
const SHOPS={bars:16,ch:CH(`Cmaj7/16 Am7/16 Dm7/16 G7/16 Em7/16 A7/16 Dm7/16 G7/16
 Fmaj7/16 Fm6/16 Em7/16 A7b9/16 Dm7/16 G7/16 Em7/8 A7/8 Dm7/8 G7/8`)};
const SHOP={tempo:104,swing:.22,
 play(s,b,at,sp,L){const a=(b%16)*16+s,c=SHOPS.ch[a],B=b>=8;
  DR(at,s,{k:'x.....x.x.......',r:'x..x..x...x..x..',z:'xoxoxoxoxoxoxoxo',g:B?'..x...x...x..x..':'......x.......x.',G:B?'x.......x.......':''},.9);
  if(b%4===3&&s>=12)DR(at,s,{g:'............xxxx'},.55);
  if(hit('x.....x.x.....x.',s))MI.walk(at,cn(c,s===6||s===14?2:0,2),sp*2.2,.85);
  /* chitarra bossa: accordo pizzicato a strappo */
  if(hit('x..x..x...x..x..',s))chT(c,3).slice(1,4).forEach((m,i)=>MI.pluck(at+i*.012,m,.42,i%2?.3:-.3));
  if(s===2||s===10)MI.vibe(at,chT(c,4).slice(0,3),B?.45:.6);
  if(B&&c.first)MI.pad(at,chT(c,4),sp*c.d*1.2,.5,1400);
  if(s===15&&b%4===3)MI.bird(at,.7);else if(Math.random()<.012)MI.bird(at,.45)}};

/* FURIA DEL BOSS (5.2.0, richiesta utente: niente melodia, la carica la danno percussioni piu' dure e basso che spinge, con un cambio netto a meta' vita).
   1 = scontro: tamburi in piu' sotto il tema. 2 = seconda meta': mezzo giro di silenzio, schianto, poi cassa raddoppiata, basso fermo sulla nota dell'accordo in sedicesimi, tempo +7 */
function rage(n){n|=0;if(n===M.rage)return;const o=M.rage|0;M.rage=n;if(M.sec!=='arena')return;if(n===2&&o<2){M.cut=8;M.tempo+=7}}
function rageStep(a,b,s,at,sp){const c=M.song.bch&&M.song.bch[a%(M.song.bch.length||1)],R2=M.rage>1;
 if(hit(R2?'x..x..x.x..x.xx.':'x.....x...x.....',s)){MI.taiko(at,R2?.8:.5);/* schiocco della pelle: sul telefono i bassi non si sentono, questo si' */N({at,d:.07,v:(R2?.16:.1),q:['bandpass',1300,500,1.1],bus:'m',rev:.2})}if(R2&&s%4===2)MI.kick(at,.6);if(s===12||R2&&s===4)MI.bsnare(at,R2?.6:.4);
 if(R2&&c&&c.n!==null)MI.fbass(at,cn(c,0,2),sp*.85,s%4===0?1:.62);if(b%2===1&&s>=12)MI.tom(at,54-(s-12)*4,.8)}
function playStep(at){
 const s=M.step,b=M.bar,sec=M.sec,sp=60/M.tempo/(sec==='shop'?4:(M.song.div||4)),L=M.loop;
 if(sec==='menu')HM.mix+=(HM.target-HM.mix)*.18;
 MG=sec==='shop'?1.25:(M.song.g||1)*(sec==='arena'?1.08:sec==='menu'?HM.mix:1);
 CMIX=(sec==='shop'?SHOP.mix:sec==='arena'?M.song.bmix:M.song.mix)||null;
 if(sec==='shop')SHOP.play(s,b,at,sp,L);
 else if(sec==='menu'||sec==='run'||sec==='arena'){if(M.cut>0){M.cut--;if(M.cut===0){MI.crash(at,1.2);MI.bkick(at,1.1);MI.taiko(at,1.2)}}else{M.song.play(b*(M.song.spb||16)+s,b,s,at,sp,sec==='arena',sec==='menu');if(sec==='arena'&&M.rage)rageStep(b*(M.song.spb||16)+s,b,s,at,sp)}}
}
function music(sec,opt){
 if(opt&&opt.cycle!=null)M.cycle=opt.cycle;
 const pl=opt&&opt.planet!=null?opt.planet:M.planet;
 if(sec===M.sec&&(pl===M.planet||sec==='menu')&&!M.pend){M.planet=pl;return}
 if(!ready){M.sec=sec;M.planet=pl;M.song=SONGS[pl]||SONGS[0];return}
 if(M.sec==='none'||sec==='none'||sec==='menu'||M.sec==='menu'){M.planet=pl;setSec(sec)}
 else{M.pend=sec;M.pendPlanet=pl}
}
function setSec(sec){
 space(sec==='shop'||sec==='menu'?2:(M.pendPlanet!=null?M.pendPlanet:M.planet)|0);
 if(M.pendPlanet!=null){M.planet=M.pendPlanet;M.pendPlanet=null}
 M.song=sec==='menu'?HOME:(SONGS[M.planet]||SONGS[0]);M.sec=sec;M.pend=null;M.step=0;M.bar=0;M.loop=0;M.prev=null;M.cut=0;M.rage=sec==='arena'?Math.max(1,M.rage|0):0;
 const c=Math.min(M.cycle,8);
 M.tempo=sec==='shop'?SHOP.tempo:sec==='arena'?M.song.arena+c:sec==='run'?M.song.tempo+c:M.song.tempo;
 M.swing=sec==='shop'?SHOP.swing:M.song.swing;M.next=ctx?ctx.currentTime+.06:0;
}
M.song=SONGS[0];
function musTick(){
 if(!ready||M.sec==='none')return;
 const shop=M.sec==='shop',sp=60/M.tempo/(shop?4:(M.song.div||4)),spb=shop?16:(M.song.spb||16),nb=shop?(SHOPS.bars||8):(M.song.bars||8);
 while(M.next<ctx.currentTime+.14){
  const sw=M.step%2===1?sp*M.swing:0;
  playStep(M.next+sw);MG=1;CMIX=null;M.next+=sp;M.step++;
  if(M.step>=spb){M.step=0;M.bar++;if(M.bar>=nb){M.bar=0;M.loop++}if(M.pend&&(M.bar%2===0||M.pend==='none')){const p=M.pend;setSec(p);if(p==='none')return}}
 }
}
function musFilter(f,v){if(!ready)return;const t=ctx.currentTime;musLP.frequency.setTargetAtTime(f,t,.25);musK=v==null?1:v/MUSL;busM.gain.setTargetAtTime(MUSL*musK*vc(prefs.mv),t,.3)}
/* ---------- armi estese, eventi e mostri dei pianeti ---------- */
const AXS={
 
 shatter(p,v){tinkle(10,.4,p,.016*v);N({d:.15,v:.1*v,q:['highpass',5000],pan:p});MT({f:2600,d:.35,v:.02*v,pan:p,rat:[1,2.4,4.1],rev:.2})},
 
};
/* colpi nemici dedicati: partenza, impatto, stati sul rover */
const ESX={
 bullone(p,v){/* Frantumatore: colpo di mortaio meccanico, molla e lamiera */T({type:'sine',f:150,f2:46,d:.28,v:.16*v,pan:p});N({d:.09,v:.11*v,q:['lowpass',2400,500],pan:p,dst:true});MT({t:.015,f:430,d:.32,v:.03*v,pan:p,rat:[1,2.31,3.87,5.12]});grains(4,.18,{t:.05,v:.014*v,pan:p,q:['bandpass',3200,0,4]})},
 lock(p,v){T({type:'square',f:1600,d:.05,v:.012*v,pan:p,q:['lowpass',5000]});T({t:.12,type:'square',f:1600,d:.05,v:.012*v,pan:p,q:['lowpass',5000]});T({t:.24,type:'square',f:2100,d:.18,v:.014*v,pan:p,q:['lowpass',6000]})},
 tracciante(p,v){if(!ok('etr',45))return;/* Vedetta: tracciante a impulsi, schiocco elettrico */FM({f:2600,f2:760,d:.09,v:.035*v,ratio:1.41,idx:6,pan:p});N({d:.025,v:.06*v,q:['highpass',4200],pan:p});T({type:'square',f:3200,f2:1900,d:.03,v:.008*v,pan:p,q:['lowpass',7000]})},
 colata(p,v){/* Benna: grumo di metallo fuso lanciato, gorgoglio e sfrigolio */T({type:'sine',f:120,f2:70,d:.22,v:.13*v,pan:p});N({d:.45,v:.06*v,a:.03,q:['bandpass',1400,4200,1.6],pan:p});[0,.07,.15].forEach(t=>T({t,type:'sine',f:rnd(260,380),f2:rnd(500,700),d:.06,v:.025*v,pan:p}))},
 zanna(p,v){/* Zannagelo: zanna di ghiaccio scagliata, crepa e vetro */N({d:.07,v:.09*v,q:['highpass',3800],pan:p});MT({f:2350,d:.28,v:.02*v,pan:p,rat:[1,2.41,4.13,6.6],rev:.25});T({type:'sine',f:1600,f2:520,d:.14,v:.022*v,pan:p});T({type:'sine',f:180,f2:90,d:.08,v:.06*v,pan:p})},
 fiocco(p,v){MT({f:2800,d:.3,v:.014*v,pan:p,rat:[1,2.4,4.1],rev:.3});T({type:'sine',f:900,f2:1300,d:.2,v:.015*v,pan:p,rev:.2})},
 split(p,v){tinkle(5,.15,p,.012*v);N({d:.08,v:.05*v,q:['highpass',5000],pan:p})},
 aurora(p,v){FM({type:'sine',f:520,f2:780,d:.9,v:.025*v,ratio:1.5,idx:2,a:.15,pan:p,rev:.5});T({type:'triangle',f:1040,f2:1560,d:.8,v:.012*v,a:.2,pan:p,rev:.5,vib:[5,12]})},
 seme(p,v){/* Testuggine: seme duro sputato, tok legnoso e risonanza cava */T({type:'sine',f:680,f2:290,d:.06,v:.08*v,pan:p});N({d:.05,v:.06*v,q:['bandpass',1700,0,5],pan:p});T({t:.01,type:'triangle',f:220,f2:180,d:.16,v:.04*v,pan:p,q:['bandpass',440,0,6]})},
 bounce(p,v){if(!ok('ebn',90))return;T({type:'sine',f:300,f2:150,d:.07,v:.05*v,pan:p});N({d:.04,v:.03*v,q:['lowpass',900],pan:p})},
 aculeo(p,v){if(!ok('eac',50))return;N({d:.05,v:.05*v,q:['bandpass',3000,0,3],pan:p});T({type:'square',f:1300,f2:2400,d:.04,v:.01*v,pan:p,q:['lowpass',5000]})},
 bolla(p,v){T({type:'sine',f:300,f2:800,d:.14,v:.05*v,pan:p});T({t:.05,type:'sine',f:500,f2:1100,d:.1,v:.03*v,pan:p});N({d:.15,v:.03*v,q:['bandpass',1200,0,2],pan:p})},
 masso(p,v){/* Basaltoide: macigno staccato e lanciato, frana di ghiaia */N({d:.55,v:.14*v,a:.02,q:['lowpass',700,180],pan:p,dst:true});T({type:'sine',f:80,f2:34,d:.45,v:.2*v});grains(9,.4,{v:.025*v,pan:p,q:['bandpass',1800,0,3]});MT({t:.03,f:190,d:.3,v:.02*v,pan:p,rat:[1,1.71,2.63]})},
 lapillo(p,v){/* Fumarola: sbuffo di vapore e lapillo che fischia salendo */N({d:.32,v:.09*v,a:.01,q:['bandpass',700,3400,1.2],pan:p});T({type:'sine',f:520,f2:1500,d:.3,v:.025*v,pan:p,vib:[18,30]});T({type:'sine',f:110,f2:60,d:.15,v:.1*v,pan:p})},
 cenere(p,v){/* Cenerario: nube di cenere che si gonfia, soffio sordo */N({d:.6,v:.1*v,a:.08,q:['lowpass',380,1100],pan:p});N({d:.4,v:.03*v,a:.12,q:['highpass',3500],pan:p});T({type:'sine',f:95,f2:55,d:.3,v:.09*v,pan:p})},
 meteora(p,v){/* Golem: meteora strappata dalla roccia, ruggito di fuoco che cala */N({d:.7,v:.16*v,a:.03,q:['bandpass',900,240,1],pan:p,dst:true,rev:.3});T({type:'sawtooth',f:150,f2:42,d:.6,v:.05*v,pan:p,q:['lowpass',900],dst:true});T({type:'sine',f:60,f2:30,d:.6,v:.22*v});grains(6,.5,{t:.1,v:.02*v,pan:p,q:['highpass',3000]})},
 gravita(p,v){/* Monolite: pozzo gravitazionale, l'aria viene risucchiata */FM({type:'sine',f:80,f2:48,d:.9,v:.06*v,ratio:.5,idx:5,a:.08,pan:p,rev:.5});N({d:.8,v:.05*v,a:.4,q:['bandpass',2400,300,3],pan:p,rev:.4});T({type:'sine',f:2200,f2:400,d:.7,v:.008*v,a:.3,pan:p})},
 rifrazione(p,v){MT({f:3200,d:.3,v:.016*v,pan:p,rat:[1,1.5,2.4]});T({type:'triangle',f:2400,f2:3600,d:.1,v:.015*v,pan:p})},
 ricochet(p,v){MT({f:3600,d:.25,v:.018*v,pan:p,rat:[1,2.4,3.1]});T({type:'sine',f:4200,f2:2000,d:.12,v:.015*v,pan:p})},
 ombra(p,v){T({type:'sine',f:400,f2:80,d:.5,v:.04*v,pan:p,rev:.4});N({d:.3,v:.03*v,a:.05,q:['lowpass',500],pan:p})},
 lamento(p,v){T({type:'sine',f:700,f2:380,d:.5,v:.03*v,vib:[6,40],pan:p,rev:.5});T({type:'triangle',f:1050,f2:560,d:.45,v:.012*v,vib:[7,50],pan:p,rev:.5})},
 /* colpi dei boss e colpi senza un suono proprio: partono da esFire (ESAUTO), ognuno con il carattere del suo boss */
 scheggia(p,v){if(!ok('esc',80))return;MT({f:3100,d:.16,v:.012*v,pan:p,rat:[1,2.4,4.1]})},
 linfa(p,v){if(!ok('eli',90))return;T({type:'sine',f:240,f2:520,d:.12,v:.05*v,pan:p});N({d:.14,v:.04*v,q:['bandpass',900,1800,3],pan:p})},
 pungiglione(p,v){if(!ok('epu',70))return;N({d:.06,v:.07*v,q:['bandpass',3600,0,5],pan:p});T({type:'sine',f:900,f2:2200,d:.08,v:.02*v,pan:p});T({t:.03,type:'sine',f:260,f2:140,d:.1,v:.05*v,pan:p})},
 grandine(p,v){if(!ok('egr',70))return;tinkle(3,.08,p,.014*v);N({d:.05,v:.05*v,q:['highpass',5000],pan:p})},
 sporamadre(p,v){if(!ok('esp',90))return;N({d:.3,v:.07*v,a:.03,q:['bandpass',600,1200,2],pan:p});T({type:'sine',f:160,f2:90,d:.18,v:.06*v,pan:p})},
 fuocodrago(p,v){if(!ok('efd',90))return;N({d:.4,v:.15*v,a:.01,q:['lowpass',3200,500],pan:p,dst:true});T({type:'sawtooth',f:170,f2:70,d:.32,v:.045*v,pan:p,q:['lowpass',1100],dst:true});T({type:'sine',f:80,f2:40,d:.3,v:.14*v})},
 frammento(p,v){if(!ok('efr',90))return;T({type:'sine',f:300,f2:1200,d:.25,v:.025*v,a:.18,pan:p,rev:.4});MT({t:.2,f:1900,d:.3,v:.014*v,pan:p,rat:[1,1.41,2.83]})},
 abisso(p,v){if(!ok('eab',110))return;/* Ascesa: battito scuro dal fondo, anello che vibra */T({type:'sine',f:70,f2:34,d:.45,v:.2*v});FM({f:110,f2:55,d:.5,v:.04*v,ratio:1.505,idx:7,pan:p,rev:.4});N({d:.3,v:.05*v,q:['lowpass',500],pan:p})},
 grido(p,v){if(!ok('egd',140))return;/* Caldera: fiammelle che urlano, voce senza bocca */T({type:'sawtooth',f:880,f2:470,d:.5,v:.02*v,vib:[7,22],pan:p,q:['bandpass',1300,800,5],rev:.5});T({type:'sawtooth',f:1320,f2:700,d:.45,v:.012*v,vib:[6,30],pan:p,q:['bandpass',2400,1500,6],rev:.5});N({d:.4,v:.035*v,a:.05,q:['bandpass',1800,900,2],pan:p})},
 nota(p,v){if(!ok('ent',260))return;MT({f:rnd(1500,2100),d:.6,v:.016*v,pan:p,rat:[1,3.01,5.2],rev:.6})},
 lacrima(p,v){if(!ok('ela',80))return;/* Numen: goccia di luce */T({type:'sine',f:1500,f2:620,d:.09,v:.035*v,pan:p,rev:.4});T({t:.05,type:'sine',f:2300,f2:1800,d:.12,v:.012*v,pan:p,rev:.5})},
 baccello(p,v){if(!ok('eba',80))return;/* Dilago: baccello che scoppia, semi che sferragliano */T({type:'sine',f:420,f2:160,d:.08,v:.07*v,pan:p});N({d:.04,v:.06*v,q:['bandpass',1400,0,4],pan:p});grains(4,.12,{t:.03,v:.015*v,pan:p,q:['bandpass',2600,0,5]})},
 inchiostro(p,v){if(!ok('ein',90))return;/* Dilago: grumo d'inchiostro sputato dal sifone, gorgoglio */T({type:'sine',f:150,f2:80,d:.2,v:.1*v,pan:p});N({d:.25,v:.06*v,q:['bandpass',500,1400,4],pan:p});T({t:.06,type:'sine',f:300,f2:700,d:.08,v:.025*v,pan:p})},
 ferraglia(p,v){if(!ok('efe',70))return;/* Fameterna: ferraglia sputata dalla trivella */MT({f:rnd(380,520),d:.22,v:.03*v,pan:p,rat:[1,2.31,3.87]});grains(5,.12,{v:.02*v,pan:p,q:['bandpass',2800,0,4]});T({type:'sine',f:130,f2:60,d:.12,v:.08*v,pan:p})},
 gemma(p,v){if(!ok('egm',60))return;/* Candore: gemme a spirale, campanella di cristallo */MT({f:rnd(2100,2700),d:.35,v:.014*v,pan:p,rat:[1,2.76,5.4],rev:.4})},
 knock(p,v){T({type:'sine',f:110,f2:55,d:.18,v:.14});N({d:.18,v:.06,q:['bandpass',600,0,1.5],pan:p})},
 zone(p,v){if(!ok('ezn',500))return;N({d:.25,v:.06,q:['bandpass',1500,500,2],pan:p});T({type:'sine',f:240,f2:120,d:.15,v:.04,pan:p})},
 h_metal(p,v){MT({f:520,d:.4,v:.04*v,pan:p,rat:[1,2.76,5.4]});N({d:.08,v:.1*v,q:['highpass',2500],pan:p})},
 h_zap(p,v){if(!ok('ehz',60))return;N({d:.12,v:.06*v,q:['bandpass',3500,0,4],pan:p});T({type:'sawtooth',f:200,f2:900,d:.1,v:.02*v,pan:p,q:['lowpass',3000]})},
 h_splash(p,v){N({d:.35,v:.12*v,q:['lowpass',1200,300],pan:p});T({type:'sine',f:140,f2:60,d:.25,v:.12*v});grains(6,.25,{v:.02*v,pan:p,q:['highpass',3500]})},
 h_ice(p,v){tinkle(8,.3,p,.016*v);N({d:.1,v:.08*v,q:['highpass',4500],pan:p})},
 h_glare(p,v){FM({type:'sine',f:1200,f2:2400,d:.5,v:.03*v,ratio:2,idx:2,pan:p,rev:.5});N({d:.3,v:.03*v,q:['highpass',5000],pan:p,rev:.4})},
 h_spore(p,v){N({d:.3,v:.07*v,a:.02,q:['bandpass',800,0,2],pan:p});T({type:'sine',f:260,f2:120,d:.15,v:.05*v,pan:p})},
 h_prick(p,v){if(!ok('ehp',50))return;N({d:.04,v:.06*v,q:['bandpass',4000,0,4],pan:p});T({type:'square',f:2600,d:.03,v:.01*v,pan:p,q:['lowpass',6000]})},
 h_acid(p,v){N({d:.4,v:.07*v,q:['bandpass',1600,600,1.4],pan:p});grains(8,.4,{v:.02*v,pan:p,q:['highpass',4500]})},
 h_goo(p,v){T({type:'sine',f:200,f2:90,d:.15,v:.08*v,pan:p});N({d:.15,v:.05*v,q:['lowpass',900],pan:p})},
 h_lava(p,v){N({d:.4,v:.1*v,q:['lowpass',1100,200],pan:p});T({type:'sine',f:100,f2:45,d:.3,v:.12*v})},
 h_ash(p,v){N({d:.6,v:.08*v,a:.05,q:['lowpass',600],pan:p})},
 h_quake(p,v,x,z){S.boom(x,z,1.2,true);T({type:'sine',f:45,f2:25,d:.8,v:.2*v})},
 h_void(p,v){T({type:'sine',f:220,f2:55,d:.5,v:.06*v,pan:p,rev:.5});N({d:.4,v:.04*v,q:['lowpass',400],pan:p,rev:.4})},
 h_crystal(p,v){tinkle(6,.25,p,.016*v);MT({f:2600,d:.35,v:.02*v,pan:p,rat:[1,1.5,2.4]})},
 h_ghost(p,v){T({type:'sine',f:900,f2:200,d:.4,v:.03*v,vib:[7,40],pan:p,rev:.5})},
 st_steer(p){T({type:'sine',f:500,f2:220,d:.25,v:.03,pan:p});N({d:.2,v:.03,q:['lowpass',800],pan:p})},
 st_dot(p){T({type:'square',f:300,f2:180,d:.12,v:.015,pan:p,q:['lowpass',2000]});T({t:.1,type:'square',f:260,f2:150,d:.12,v:.015,pan:p,q:['lowpass',2000]})},
 st_ammo(p){N({d:.3,v:.05,q:['bandpass',2200,800,2],pan:p});T({type:'sine',f:900,f2:300,d:.25,v:.02,pan:p})},
 st_jam(p){T({type:'square',f:160,d:.06,v:.03,pan:p,q:['lowpass',1500]});T({t:.08,type:'square',f:120,d:.08,v:.03,pan:p,q:['lowpass',1500]});N({d:.1,v:.04,q:['bandpass',3000,0,3],pan:p})},
 st_eye(p){T({type:'sine',f:300,f2:120,d:.6,v:.03,pan:p,rev:.5});N({d:.5,v:.02,a:.1,q:['lowpass',600],pan:p,rev:.4})},
};
const BXS={
 mantisJump(p,v){N({d:.1,v:.1*v,q:['bandpass',2600,0,3],pan:p});T({type:'square',f:300,f2:900,d:.08,v:.015*v,pan:p,q:['lowpass',4000]})},
 mantisLand(p,v){T({type:'sine',f:150,f2:60,d:.1,v:.1*v});N({d:.06,v:.05*v,q:['lowpass',800],pan:p})},
 sporePuff(p,v){if(!ok('spf',300))return;N({d:.3,v:.04*v,a:.05,q:['bandpass',700,0,2],pan:p});T({type:'sine',f:200,f2:120,d:.2,v:.02*v,pan:p})},
 spit(p,v){T({type:'sine',f:260,f2:900,d:.1,v:.06*v,pan:p});N({d:.12,v:.06*v,q:['bandpass',1200,0,2],pan:p});T({type:'square',f:120,d:.15,v:.02*v,vib:[30,40],pan:p,q:['lowpass',900]})},
 burrow(p,v){N({d:.5,v:.12*v,q:['lowpass',420],pan:p});T({type:'sawtooth',f:62,f2:30,d:.5,v:.04*v,dst:true})},
 erupt(p,v){N({d:.4,v:.16*v,q:['lowpass',1600,200],pan:p});T({type:'sine',f:120,f2:40,d:.3,v:.2*v});grains(6,.35,{v:.03*v,pan:p,q:['highpass',4000]})},
 step(p,v){if(!ok('stp',160))return;T({type:'sine',f:70,f2:34,d:.2,v:.2*v});N({d:.15,v:.08*v,q:['lowpass',300],pan:p})},
 crack(p,v){MT({f:500,d:.5,v:.04*v,pan:p,rev:.3});N({d:.2,v:.15*v,q:['bandpass',2000,0,1.2],pan:p,dst:true});tinkle(6,.4,p,.014*v)},
 eruption(p,v,x,z){S.boom(x,z,1.3,true);N({d:1.4,v:.1*v,a:.2,q:['lowpass',600],pan:p,rev:.4})},
 phoenixCry(p,v){FM({type:'triangle',f:1400,f2:2300,d:.45,v:.03*v,ratio:1.5,idx:3,pan:p,rev:.3});T({type:'sawtooth',f:1800,f2:2700,d:.35,v:.012*v,pan:p,q:['bandpass',2400,0,2],vib:[22,60]})},
 phoenixDive(p,v){N({d:.6,v:.1*v,a:.1,q:['bandpass',2200,600,2],pan:p});T({type:'sawtooth',f:1300,f2:300,d:.5,v:.02*v,pan:p,q:['lowpass',3000]})},
 ghostOut(p,v){T({type:'sine',f:900,f2:200,d:.32,v:.03*v,rev:.4,vib:[7,40],pan:p});N({d:.2,v:.02*v,q:['highpass',3000],pan:p})},
 ghostIn(p,v){T({type:'sine',f:200,f2:900,d:.3,v:.03*v,rev:.4,vib:[7,40],pan:p})},
 crystalBreak(p,v){tinkle(12,.6,p,.018*v);MT({f:1800,d:.6,v:.03*v,pan:p,rev:.4,rat:[1,2.4,3.9]});N({d:.3,v:.1*v,q:['highpass',3500],pan:p})},
 eyeCharge(p,v){T({type:'sawtooth',f:200,f2:1400,d:1.1,v:.022*v,a:.2,pan:p,q:['lowpass',600,4000]});FM({f:300,f2:900,d:1.1,v:.015*v,ratio:2.01,idx:3,a:.3,pan:p})},
 eyeBeam(p,v){N({d:.45,v:.2*v,q:['bandpass',1300,0,1],pan:p,dst:true});T({type:'sawtooth',f:110,d:.45,v:.08*v,dst:true});T({type:'sine',f:62,d:.4,v:.25*v});T({type:'square',f:mf(93),f2:mf(81),d:.4,v:.02*v,pan:p,q:['lowpass',5000]})},
};
const DIEX={
 mantide(p,v){N({d:.18,v:.12*v,q:['bandpass',1400,500,1.2],pan:p,dst:true});T({type:'square',f:900,f2:120,d:.2,v:.02*v,pan:p,q:['lowpass',3000]});grains(6,.25,{v:.03*v,pan:p,q:['highpass',4500]})},
 sporangio(p,v){N({d:.25,v:.15*v,q:['lowpass',1500,300],pan:p});T({type:'sine',f:220,f2:80,d:.22,v:.12*v});N({t:.05,d:.6,v:.05*v,a:.1,q:['bandpass',800,0,2],pan:p,rev:.3})},
 sporina(p,v){T({type:'sine',f:900,f2:300,d:.08,v:.04*v,pan:p});N({d:.04,v:.04*v,q:['highpass',3000],pan:p})},
 carnivora(p,v){N({d:.25,v:.14*v,q:['bandpass',900,300,1],pan:p,dst:true});T({type:'square',f:160,f2:50,d:.3,v:.04*v,vib:[25,30],pan:p,q:['lowpass',1200]});grains(5,.3,{v:.03*v,pan:p,q:['bandpass',2500,0,3]})},
 magmite(p,v,x,z){S.boom(x,z,.7,true);N({d:.5,v:.06*v,q:['highpass',3000,1200],pan:p});MT({f:420,d:.3,v:.025*v,pan:p})},
 golem(p,v,x,z){S.boom(x,z,1.5,true);[0,.12].forEach(t=>MT({t,f:rnd(260,400),d:.6,v:.04*v,pan:p,rev:.3}))},
 fenice(p,v,x,z){S.boom(x,z,.8,true);T({type:'sawtooth',f:2400,f2:500,d:.4,v:.02*v,pan:p,q:['bandpass',2000,0,2]});N({d:.5,v:.06*v,a:.03,q:['bandpass',900,300,1],pan:p})},
 spettro(p,v){T({type:'sine',f:1100,f2:180,d:.6,v:.065*v,vib:[6,60],rev:.5,pan:p});N({d:.4,v:.05*v,q:['bandpass',2000,400,3],pan:p,rev:.4});tinkle(4,.3,p,.01*v)},
 obelisco(p,v,x,z){S.boom(x,z,1,true)},
 occhio(p,v,x,z){S.boom(x,z,.9,true);N({d:.2,v:.1*v,q:['lowpass',900],pan:p});T({type:'square',f:mf(93),f2:mf(57),d:.5,v:.025*v,pan:p,q:['lowpass',4000]})},
};
const IDLEX={
 mantide(p,v){if(!ok('ix1',320))return;for(let i=0;i<3;i++)T({t:i*.04,type:'square',f:rnd(2200,2800),d:.02,v:.006*v,pan:p,q:['highpass',1500]})},
 sporangio(p,v){if(!ok('ix2',420))return;T({type:'sine',f:rnd(140,200),f2:rnd(220,280),d:.18,v:.02*v,pan:p})},
 carnivora(p,v){if(!ok('ix3',500))return;N({d:.05,v:.05*v,q:['bandpass',1800,0,3],pan:p});N({t:.07,d:.04,v:.04*v,q:['bandpass',1500,0,3],pan:p})},
 magmite(p,v){if(!ok('ix4',380))return;N({d:.3,v:.04*v,q:['lowpass',220],pan:p});grains(2,.2,{v:.012*v,pan:p,q:['highpass',4000]})},
 golem(p,v){if(!ok('ix5',500))return;N({d:.4,v:.12*v,q:['bandpass',180,0,3],pan:p});MT({f:rnd(180,240),d:.2,v:.012*v,pan:p,rat:[1,2.3]})},
 fenice(p,v){if(!ok('ix6',300))return;grains(3,.2,{v:.02*v,pan:p,q:['bandpass',rnd(2500,4000),0,3]})},
 spettro(p,v){if(!ok('ix7',600))return;N({d:.5,v:.02*v,a:.15,q:['bandpass',rnd(1800,2600),0,8],pan:p,rev:.3})},
 obelisco(p,v){if(!ok('ix8',700))return;T({type:'sine',f:mf(69),d:.6,v:.003*v,a:.2,pan:p,vib:[5,6]});T({type:'sine',f:mf(76),d:.6,v:.002*v,a:.2,pan:p})},
 occhio(p,v){if(!ok('ix9',500))return;N({d:.1,v:.03*v,q:['lowpass',600],pan:p});T({type:'sine',f:rnd(300,400),f2:rnd(150,200),d:.12,v:.012*v,pan:p})},
};

let BP=0;
/* strato timbrico per ogni boss: k = evento (shot, call, charge, roar, rise, phase, die), p = pan, t = durata */
function bossVoice(k,p,t){t=t||1;
 if(BP===0){/* Fameterna: macchina, lamiera, idraulica, trivella */
  if(k==='shot'){MT({f:rnd(330,420),d:.3,v:.03,pan:p,rat:[1,2.31,3.87,5.12]});N({t:.04,d:.12,v:.05,q:['highpass',5000],pan:p})}
  else if(k==='call'){T({type:'sawtooth',f:mf(50),f2:mf(57),d:.5,v:.03,q:['lowpass',1500],dst:true});T({t:.45,type:'sawtooth',f:mf(57),f2:mf(50),d:.5,v:.03,q:['lowpass',1500],dst:true})}
  else if(k==='charge'){T({type:'sawtooth',f:60,f2:420,d:t,v:.03,a:t*.6,q:['bandpass',600,2400,4],pan:p});grains(Math.round(12*t),t,{v:.012,pan:p,q:['bandpass',3000,0,4]})}
  else if(k==='roar'||k==='rise'){N({d:1.4,v:.12,a:.1,q:['bandpass',260,700,3],pan:p,dst:true});[0,.25,.5].forEach(o=>MT({t:o,f:rnd(200,320),d:.6,v:.03,pan:p,rat:[1,2.31,3.87]}))}
  else if(k==='die'){[0,.3,.7,1.1].forEach(o=>MT({t:o,f:rnd(180,420),d:.9,v:.04,rat:[1,2.31,3.87,5.12],rev:.4}))}}
 else if(BP===1){/* Candore: cristallo, campane, coro freddo */
  if(k==='shot'){MT({f:rnd(1700,2300),d:.5,v:.02,pan:p,rat:[1,2.76,5.4],rev:.5})}
  else if(k==='call'){[0,7,12,16].forEach((s,i)=>T({t:i*.06,type:'sine',f:mf(72+s),d:1.2,v:.018,a:.1,rev:.7}))}
  else if(k==='charge'){[0,5,12].forEach((s,i)=>T({type:'sine',f:mf(60+s),f2:mf(72+s),d:t,v:.016,a:t*.7,vib:[6,4],rev:.6}));tinkle(Math.round(10*t),t,p,.01)}
  else if(k==='roar'||k==='rise'){[0,3,7,10].forEach((s,i)=>T({t:i*.05,type:'triangle',f:mf(55+s),d:1.8,v:.025,a:.3,vib:[4,3],rev:.8}));tinkle(14,1.4,p,.014)}
  else if(k==='die'){tinkle(36,2.6,0,.02);[0,4,7,11,14].forEach((s,i)=>MT({t:i*.18,f:mf(79+s),d:1.6,v:.02,rev:.7}))}}
 else if(BP===2){/* Dilago: legno che scricchiola, linfa, gorgoglio di palude */
  if(k==='shot'){T({type:'sine',f:320,f2:140,d:.12,v:.07,pan:p});N({d:.1,v:.05,q:['bandpass',800,0,4],pan:p})}
  else if(k==='call'){FM({f:70,f2:55,d:.9,v:.05,ratio:.75,idx:6,vib:[7,6],pan:p,rev:.4});N({t:.2,d:.6,v:.04,q:['bandpass',400,900,5],pan:p})}
  else if(k==='charge'){N({d:t,v:.07,a:t*.5,q:['bandpass',300,900,8],pan:p});for(let i=0;i<Math.round(5*t);i++)T({t:i*.19,type:'square',f:rnd(70,110),d:.04,v:.02,pan:p,q:['lowpass',700]})}
  else if(k==='roar'||k==='rise'){N({d:1.5,v:.14,a:.2,q:['bandpass',380,180,3],pan:p,rev:.4});FM({f:55,f2:40,d:1.4,v:.06,ratio:.5,idx:8,vib:[5,8],pan:p})}
  else if(k==='die'){N({d:2,v:.15,a:.1,q:['lowpass',900,120],rev:.5});[0,.4,.9].forEach(o=>T({t:o,type:'sine',f:rnd(120,180),f2:60,d:.4,v:.08}))}}
 else if(BP===3){/* Caldera: ossa che sbattono, fiato di fuoco, ringhio */
  if(k==='shot'){N({d:.3,v:.09,q:['lowpass',2600,400],pan:p,dst:true});MT({f:rnd(700,900),d:.12,v:.02,pan:p,rat:[1,1.8,2.7]})}
  else if(k==='call'){for(let i=0;i<7;i++)MT({t:i*.07,f:rnd(600,1000),d:.12,v:.018,pan:p,rat:[1,1.8,2.7]});T({type:'sawtooth',f:90,f2:60,d:.8,v:.04,vib:[11,9],q:['lowpass',700],dst:true})}
  else if(k==='charge'){N({d:t,v:.09,a:t*.8,q:['bandpass',300,1800,2],pan:p});T({type:'sawtooth',f:55,f2:90,d:t,v:.035,a:t*.6,vib:[13,8],q:['lowpass',600],dst:true})}
  else if(k==='roar'||k==='rise'){T({type:'sawtooth',f:300,f2:120,d:1.2,v:.05,vib:[9,25],q:['bandpass',900,500,3],dst:true,rev:.5});N({d:1.3,v:.12,a:.05,q:['lowpass',1600,300],pan:p,dst:true})}
  else if(k==='die'){for(let i=0;i<14;i++)MT({t:i*.11,f:rnd(500,1100),d:.15,v:.02,rat:[1,1.8,2.7]});N({d:2.2,v:.14,q:['lowpass',1400,80],dst:true,rev:.5})}}
 else{/* Numen: coro senza parole, campane lontane, aria che si piega */
  if(k==='shot'){MT({f:mf(rnd(76,86)|0),d:.7,v:.014,pan:p,rat:[1,3.01,5.2],rev:.7})}
  else if(k==='call'){[0,4,7,11].forEach((s,i)=>T({t:i*.08,type:'triangle',f:mf(62+s),d:1.6,v:.022,a:.25,vib:[5,2],rev:.8}))}
  else if(k==='charge'){[0,7,12,16].forEach(s=>T({type:'triangle',f:mf(50+s),f2:mf(62+s),d:t,v:.014,a:t*.8,vib:[5,2],rev:.8}));N({d:t,v:.03,a:t,q:['highpass',4000],rev:.6})}
  else if(k==='roar'||k==='rise'){[0,3,7,10,14].forEach((s,i)=>T({t:i*.04,type:'triangle',f:mf(50+s),d:2.2,v:.026,a:.4,vib:[4,2],rev:.9}));T({type:'sine',f:mf(26),d:2,v:.18,a:.4})}
  else if(k==='die'){[0,7,12,16,19,24].forEach((s,i)=>T({t:i*.22,type:'triangle',f:mf(55+s),d:2.6,v:.024,a:.5,rev:.9}));tinkle(24,2.4,0,.016)}}}
const ARS={
 warn(p){if(!ok('arw',120))return;T({type:'square',f:mf(84),d:.07,v:.02,pan:p,q:['lowpass',4000]});T({t:.12,type:'square',f:mf(84),d:.07,v:.02,pan:p,q:['lowpass',4000]});T({t:.6,type:'square',f:mf(88),d:.06,v:.018,pan:p,q:['lowpass',4000]});T({t:.8,type:'square',f:mf(88),d:.06,v:.018,pan:p,q:['lowpass',4000]})},
 column2(p){kPlay('cad2',{x:p*6,v:.85})},
 column3(p){kPlay('cad3',{x:p*6,v:.9})},
 column4(p){kPlay('cad4',{x:p*6,v:.8})},
 bossAlarm(p){for(let i=0;i<4;i++){T({t:i*.32,type:'sawtooth',f:mf(57),f2:mf(64),d:.28,v:.05,q:['lowpass',2400],rev:.3});T({t:i*.32,type:'square',f:mf(45),d:.28,v:.04,q:['lowpass',900]})}},
 /* entrata della barra del boss (src_arena bhStep): apertura, carica sotto le tacche, tacca (k 0..1 sale di nota), aggancio */
 bhOpen(p,imp){T({type:'square',f:imp?180:320,f2:imp?700:1250,d:.13,v:.018,q:['lowpass',2600]});N({d:.05,v:.05,q:['bandpass',3200,0,2]});T({t:.11,type:'sine',f:imp?mf(40):mf(52),d:.09,v:.07})},
 bhCharge(p,dur){T({type:'sawtooth',f:mf(36),f2:mf(48),d:dur,v:.018,a:dur*.6,q:['lowpass',260,1300]});N({d:dur,v:.025,a:dur*.8,q:['bandpass',600,2400,3]})},
 bhTick(p,k,imp){const m=(imp?50:62)+Math.round(k*15);T({type:'square',f:mf(m),d:.035,v:.02,q:['lowpass',3800]});T({type:'sine',f:mf(m-12),d:.05,v:.03})},
 bhLock(p,imp){T({type:'sine',f:imp?90:120,f2:imp?34:46,d:.38,v:.24});N({d:.14,v:.07,q:['bandpass',2400,0,1]});
  (imp?[52,53,59,64]:[64,71,76,83]).forEach((m,i)=>T({t:.02+i*.025,type:'triangle',f:mf(m),d:.7,v:imp?.024:.019,a:.01,rev:.55}));
  if(imp)T({type:'sawtooth',f:mf(28),d:.6,v:.05,q:['lowpass',380],dst:true})},
 bossRise(p){bossVoice('rise',p);N({d:2.8,v:.18,a:1.2,q:['lowpass',200,900],rev:.4,dst:true});T({type:'sawtooth',f:35,f2:70,d:2.8,v:.08,a:1,q:['lowpass',300],dst:true});for(let i=0;i<8;i++)T({t:.3+i*.3,type:'sine',f:60,f2:30,d:.25,v:.18})},
 bossRoar(p){bossVoice('roar',p);N({d:1.2,v:.35,a:.05,q:['bandpass',380,140,.8],pan:p,dst:true,rev:.5});T({type:'sawtooth',f:140,f2:55,d:1.1,v:.12,vib:[9,18],dst:true,pan:p});T({type:'sine',f:55,f2:28,d:1.2,v:.4});[0,3,7].forEach(s=>T({t:.05,type:'square',f:mf(40+s),d:1.2,v:.03,q:['lowpass',1200],rev:.5}))},
 bossPhase(p){bossVoice('roar',p);[0,6,12].forEach((s,i)=>T({t:i*.1,type:'sawtooth',f:mf(52+s),d:.9,v:.05,q:['lowpass',2600],rev:.5,dst:true}));N({d:1,v:.2,q:['lowpass',900,100],rev:.5,dst:true});T({type:'sine',f:50,f2:25,d:1,v:.35})},
 bossCharge(p,t){bossVoice('charge',p,t||1);T({type:'sawtooth',f:120,f2:900,d:t||1,v:.03,a:.2,pan:p,q:['lowpass',500,3500]});N({d:t||1,v:.05,a:(t||1)*.7,q:['bandpass',500,4000,3],pan:p})},
 bossShot(p){bossVoice('shot',p);N({d:.2,v:.12,q:['bandpass',1200,400,1],pan:p,dst:true});T({type:'square',f:420,f2:110,d:.2,v:.05,pan:p,q:['lowpass',3000]});T({type:'sine',f:120,f2:50,d:.2,v:.15})},
 bossCall(p){bossVoice('call',p);FM({f:mf(57),d:.7,v:.05,ratio:1.5,idx:4,rev:.5,pan:p});T({t:.1,type:'sawtooth',f:mf(64),f2:mf(52),d:.6,v:.03,q:['lowpass',2000],rev:.4})},
 bossDie(p){bossVoice('die',p);N({d:2.6,v:.4,q:['lowpass',2600,60],rev:.6,dst:true});T({type:'sine',f:70,f2:18,d:2.4,v:.45});T({type:'sawtooth',f:300,f2:30,d:2,v:.08,dst:true,q:['lowpass',1500,100]});tinkle(20,2,0,.018)},
 /* Numen (boss finale di Augura): coro che scende, carillon un po' stonato, applauso enorme, occhi che si aprono, costellazione, porcellana che va in pezzi */
 vsDesc(p){[0,7,12,16,19].forEach((s,i)=>T({t:i*.2,type:'triangle',f:mf(48+s),d:3.2-i*.15,v:.03,a:1.1,vib:[4.5,mf(48+s)*.012],q:['lowpass',2400],rev:.8}));tinkle(14,2.6,p,.012);T({type:'sine',f:mf(36),d:3,v:.12,a:1})},
 vsLull(p){if(!ok('vsl',300))return;[76,74,72,71,69,71,72,67].forEach((m,i)=>MT({t:i*.14,f:mf(m)*(1+(i%3?.006:-.009)),d:.55,v:.022,pan:p,rev:.6,rat:[1,3,5.2]}))},
 vsFall(p){if(!ok('vsf',70))return;T({type:'sine',f:2400,f2:500,d:.3,v:.028,pan:p,rev:.5});N({t:.22,d:.25,v:.12,q:['bandpass',2200,600,1.5],pan:p,rev:.4});T({t:.22,type:'sine',f:160,f2:60,d:.25,v:.16})},
 vsClap(p){N({d:.35,v:.45,a:.005,q:['lowpass',1600,200],pan:p,dst:true,rev:.6});T({type:'sine',f:85,f2:35,d:.4,v:.45});[0,3,7].forEach(s=>T({type:'triangle',f:mf(55+s),d:1.2,v:.022,a:.05,rev:.8}))},
 vsOpen(p){if(!ok('vso',600))return;[0,5,10,15].forEach((s,i)=>MT({t:i*.07,f:mf(79+s),d:.9,v:.02,pan:p,rev:.7}));T({type:'sine',f:mf(43),f2:mf(31),d:1.2,v:.1})},
 vsStars(p){tinkle(16,.5,p,.02);FM({t:.02,f:880,f2:2200,d:.4,v:.04,ratio:2.01,idx:6,pan:p,rev:.5});N({d:.35,v:.15,q:['highpass',3000],pan:p})},
 /* mappa stellare: il rover accende i getti e vola fino al pianeta, poi entra in atmosfera */
 gxEntry(){rocketAt('entry')},
 /* ingresso cinematico di Numen */
 vsCall(p,d){d=d||2.3;/* il cielo chiama: un coro che si gonfia a semitoni per tutta la durata e un vetro che sale (il battito e' a parte: vsBeat, a tempo con la stella) */
  [0,1,7,12,13].forEach((s,i)=>T({t:i*d*.14,type:'triangle',f:mf(50+s),f2:mf(50+s)*1.012,d:d+.5-i*d*.1,v:.024,a:d*.7,vib:[3.2+i*.4,mf(50+s)*.012],q:['lowpass',900,2600],rev:.9}));
  T({type:'sine',f:mf(86),f2:mf(98),d:d+.3,v:.007,a:d*.9,rev:.9,vib:[6,9]});N({d:d+.2,v:.03,a:d*.9,q:['bandpass',1200,4200,6],rev:.6});tinkle(Math.round(d*5),d,p,.007)},
 /* diapositiva dell'inizio: scatto del proiettore */stSlide(){N({d:.05,v:.09,q:['bandpass',2400,1200,1.5]});N({t:.09,d:.07,v:.06,q:['lowpass',900,300]});T({type:'sine',f:130,f2:70,d:.09,v:.08})},
 /* inizio: l'essenza che si spegne; i lanci; la luce che si scopre; la spinta dei motori. Solo rumori e una nota ferma, mai melodia */stBurn(){N({d:2.6,v:.03,a:1.4,q:['lowpass',200,900]});T({type:'sine',f:55,d:2.9,a:.6,v:.07});T({t:2.95,type:'sine',f:110,f2:28,d:1.6,v:.13});N({t:2.95,d:1.3,v:.07,q:['lowpass',1600,120]});for(let i=0;i<9;i++)N({t:3.3+i*.16+(i%3)*.05,d:.05,v:.03,q:['bandpass',900-i*50,300,3],pan:(i%2?.5:-.5)})},
 stLift(){for(let i=0;i<11;i++){const t=.95+i*.2+(i===10?.5:0);N({t,d:1.1,v:i===10?.075:.032,a:.05,q:['bandpass',i===10?700:900,200,1.2],pan:((i*7)%11)/5.5-1,rev:.2});T({t,type:'sine',f:70,f2:42,d:.5,v:i===10?.08:.035})}},
 stGlow(){N({d:4,v:.022,a:1.5,q:['lowpass',260,200]});T({t:2,type:'sine',f:110,d:4,a:1.8,v:.055,rev:.6});T({t:2,type:'sine',f:220,d:4,a:2,v:.03,rev:.7})},
 stPush(){N({t:.4,d:3.4,v:.07,a:.5,q:['bandpass',300,1500,.8],rev:.15});T({t:.4,type:'sine',f:48,f2:74,d:3.2,a:.4,v:.1})},
 /* finale: impulsi di radar che si allontanano, fruscio radio e un codice battuto sempre sulla stessa nota */stRadar(){N({d:6,v:.022,a:.4,q:['bandpass',1700,1300,.7]});for(let i=0;i<5;i++){T({t:.15+i*1.25,type:'sine',f:920,f2:905,d:1.1,v:.075*Math.pow(.8,i),rev:.9});N({t:.15+i*1.25,d:.12,v:.03,q:['bandpass',3000,2200,2]})}[0,.09,.27,.36,.45,.7,.88,.97].forEach((t,i)=>T({t:2.05+t,type:'square',f:1480,d:i%3?.045:.1,v:.011,q:['bandpass',1500,1500,4]}))},
 vsNext(p){/* il testo avanza: un tocco di vetro basso e un respiro corto */T({type:'sine',f:mf(62),f2:mf(61),d:.5,v:.018,rev:.8});N({d:.18,v:.02,a:.05,q:['bandpass',1400,0,6]})},
 vsBeat(p,k){k=k||1;/* un battito del cielo, sordo, a tempo con la pulsazione della stella */T({type:'sine',f:60,f2:31,d:.24,v:.24*k});T({t:.15,type:'sine',f:52,f2:29,d:.2,v:.15*k});N({d:.09,v:.08*k,q:['lowpass',180]})},
 vsHushIn(p){/* calo di pressione: il mondo trattiene il fiato */T({type:'sine',f:72,f2:23,d:1.5,v:.32});N({d:1.3,v:.11,a:.02,q:['lowpass',170,60]});T({t:.15,type:'sine',f:4300,f2:4150,d:1.2,v:.0045,a:.3})},
 vsType(p,a){/* scrittura: ogni lettera un ticchettio di vetro stonato, sotto un mormorio che sembra una voce ma non lo e' */if(!a||!a.d)return;const H=[mf(80),mf(86),mf(87),mf(93),mf(92)];
  a.d.forEach((d,i)=>{const t=d+.03;N({t,d:.016,v:.034,q:['bandpass',rnd(2600,4300),0,3],pan:rnd(-.45,.45)});T({t,type:'sine',f:H[(i*3+(i>>1))%H.length]*(1+rnd(-.006,.006)),d:.22,v:.0075,a:.004,rev:.75,pan:rnd(-.6,.6)});
   if(a.j[i]){T({t,type:'sine',f:700,f2:2600,d:.1,v:.012,pan:rnd(-.8,.8)});N({t:t+.02,d:.05,v:.02,a:.045,q:['highpass',3500]})}});
  const tot=(a.d[a.d.length-1]||0)+.9;T({type:'sawtooth',f:93,f2:88,d:tot,v:.011,a:.5,vib:[5.3,2.4],q:['bandpass',640,0,11],rev:.5});T({type:'sawtooth',f:98.5,f2:92,d:tot,v:.007,a:.7,vib:[4.1,3.1],q:['bandpass',1150,0,13],rev:.5,pan:.3});N({d:tot,v:.012,a:.6,q:['bandpass',1700,900,7],rev:.4,pan:-.3})},
 vsRing(p){/* dopo l'impatto: le orecchie fischiano */T({type:'sine',f:3160,f2:3020,d:3.8,v:.017,a:.04});T({type:'sine',f:3185,f2:3050,d:3.4,v:.008,a:.06})},
 vsEye(p,i){i=i|0;/* un occhio si apre: schiocco umido */N({d:.035,v:.055,q:['bandpass',rnd(650,1050),0,4],pan:rnd(-.6,.6)});T({type:'sine',f:240-i*9,f2:88,d:.08,v:.032,pan:rnd(-.5,.5)});N({t:.03,d:.06,v:.018,q:['bandpass',2500,0,7],pan:rnd(-.6,.6)})},
 vsGaze(p){/* il grande occhio ti guarda: respiro enorme, sub che sale, due vetri a un semitono */N({d:2.4,v:.06,a:.9,q:['bandpass',800,1600,5],rev:.6});T({type:'sine',f:38,f2:44,d:2.6,v:.15,a:1});MT({t:.3,f:mf(96),d:2.2,v:.009,rev:.9});MT({t:.3,f:mf(97),d:2.2,v:.008,rev:.9,pan:.4})},

 vsSnap(p){/* il cielo tace: vetro che si spezza, poi un vuoto */T({type:'sine',f:3400,f2:900,d:.12,v:.04,pan:p});N({d:.08,v:.25,q:['highpass',4000],pan:p});T({type:'sine',f:48,f2:30,d:.6,v:.3});MT({t:.02,f:mf(91),d:1.6,v:.02,rev:.9})},
 vsPlunge(p,d){d=d||1.1;/* caduta: fischio che precipita, vento, coro che scivola giu' */T({type:'sine',f:2600,f2:140,d:d+.1,v:.045,pan:p,rev:.4});N({d,v:.1,a:d*.8,q:['bandpass',3000,300,1.2],pan:p});[0,3,7].forEach(s=>T({type:'sawtooth',f:mf(62+s),f2:mf(38+s),d:d+.05,v:.018,q:['lowpass',1800],rev:.5}));T({t:d*.6,type:'sine',f:90,f2:40,d:d*.45,v:.25})},
 vsImpact(p){/* impatto: il mare cremisi esplode */N({d:2.6,v:.55,a:.004,q:['lowpass',2200,60],dst:true,rev:.8});T({type:'sine',f:64,f2:18,d:1.8,v:.6});T({type:'sawtooth',f:110,f2:28,d:1.2,v:.12,dst:true,q:['lowpass',900]});N({t:.02,d:.9,v:.18,q:['highpass',5000],rev:.7});tinkle(28,2.2,p,.02);[0,1,6,7].forEach(s=>T({t:.05,type:'triangle',f:mf(43+s),d:2.4,v:.035,a:.02,rev:.9}))},
 /* IL RISVEGLIO (ingresso di Fameterna, src_arena wfIntro): rombo, colpi sotto la sabbia, scavo che passa, silenzio con rintocchi, eruzione, trivella, ruggito di metallo */
 wfRumble(p,d){d=d||2;T({type:'sine',f:31,f2:40,d,v:.26,a:d*.55});N({d,v:.12,a:d*.45,q:['lowpass',110,180],dst:true});T({type:'triangle',f:46,f2:52,d,v:.05,a:d*.6,vib:[7,2]})},
 wfThud(p,k){k=k||.5;T({type:'sine',f:74,f2:26,d:.55,v:.26+.26*k});N({d:.4,v:.1+.14*k,q:['lowpass',300,70],dst:true,rev:.25});T({type:'sawtooth',f:44,f2:30,d:.3,v:.04*k,q:['lowpass',200]});if(k>.6)MT({t:.06,f:rnd(120,160),d:.7,v:.008*k,rev:.6,rat:[1,2.32,4.25]});grains(Math.round(4+k*10),.3,{v:.012+.012*k,q:['highpass',4200]})},
 wfSurge(p){/* la gobba parte: sabbia che si apre */N({d:1.1,v:.12,a:.25,q:['bandpass',260,900,1.2],dst:true});T({type:'sine',f:40,f2:64,d:1,v:.16,a:.3})},
 wfGrind(p,k){k=k||.4;N({d:.16,v:.06*k,a:.03,q:['bandpass',rnd(170,380),0,1.4],pan:p,dst:true});if(Math.random()<.6)N({d:.05,v:.016*k,q:['bandpass',rnd(2000,3800),0,6],pan:p});T({type:'sawtooth',f:rnd(38,52),d:.13,v:.028*k,a:.03,q:['lowpass',280],pan:p});if(Math.random()<.18*k)MT({f:rnd(300,700),d:.25,v:.006*k,pan:p,rat:[1,2.4,4.1]})},
 wfPass(p){/* passa a un soffio: risucchio, sabbia addosso, lamiera */N({d:1,v:.24,a:.3,q:['bandpass',280,1900,1.1],pan:p,dst:true});N({t:.25,d:.8,v:.14,q:['bandpass',1800,350,1.2],pan:-p});T({type:'sine',f:70,f2:28,d:.9,v:.3,a:.15});grains(22,.7,{v:.024,pan:p,q:['highpass',5000]});MT({t:.3,f:210,d:.8,v:.016,pan:p,rev:.4,rat:[1,2.32,4.25,6.63]})},
 wfSettle(p){/* si ferma: la sabbia scivola, poi niente */N({d:1.4,v:.035,a:.05,q:['highpass',3200]});N({d:.6,v:.1,q:['lowpass',180,60]});T({type:'sine',f:52,f2:30,d:.7,v:.12})},
 wfClank(p,i){i=i|0;/* rintocco di metallo sotto la sabbia, nel silenzio */MT({f:i?168:126,d:1.8,v:.03,rev:.95,rat:[1,2.32,4.25,6.63,8.9]});N({d:.035,v:.07,q:['bandpass',1500,0,3]});T({type:'sine',f:i?60:48,f2:32,d:.5,v:.12})},
 wfErupt(p){/* la duna esplode */N({d:2.4,v:.6,a:.004,q:['lowpass',3200,70],dst:true,rev:.6});T({type:'sine',f:60,f2:19,d:1.7,v:.62});T({type:'sawtooth',f:96,f2:28,d:1.1,v:.14,dst:true,q:['lowpass',900]});N({t:.02,d:1.6,v:.12,a:.05,q:['highpass',4500],rev:.5});tinkle(24,1.9,p,.022);for(let i=0;i<6;i++)MT({t:.25+i*.2+rnd(0,.08),f:rnd(90,230),d:.7,v:.022,pan:rnd(-.7,.7),rev:.4,rat:[1,2.32,4.25]})},
 /* le lame sbucano e prendono giri */wfSaw(p){T({type:'sawtooth',f:140,f2:760,ft:.4,d:1.1,v:.03,a:.05,q:['bandpass',900,2600,2],rev:.2});N({d:.9,v:.05,a:.1,q:['bandpass',2600,4200,3]});N({d:.14,v:.09,q:['lowpass',700,150]})},
 wfDrill(p,d){d=d||1.5;/* la trivella accelera fino a urlare */T({type:'sawtooth',f:55,f2:640,ft:d*.95,d,v:.05,a:.15,q:['lowpass',380,4200],dst:true});T({type:'sawtooth',f:83,f2:960,ft:d*.95,d,v:.022,a:.2,det:12,q:['lowpass',500,5000]});T({type:'square',f:28,f2:210,ft:d,d,v:.03,a:.1,q:['lowpass',600]});N({d,v:.07,a:d*.6,q:['bandpass',400,3200,2],dst:true})},
 wfEye(p,i){i=i|0;/* sensore che si accende: servo, clic, bip */N({d:.05,v:.035,q:['bandpass',1300,0,3]});T({type:'sine',f:320,f2:140,d:.07,v:.03});T({t:.05,type:'square',f:mf(74+i*2),d:.09,v:.016,q:['lowpass',3200]})},
 wfVent(p){/* sfiati idraulici */N({d:.7,v:.07,a:.02,q:['highpass',3800]});N({t:.12,d:.5,v:.05,q:['highpass',4500]});T({type:'sine',f:90,f2:50,d:.3,v:.08})},
 wfRoar(p){/* urlo di metallo sopra il ruggito */T({type:'sawtooth',f:190,f2:72,d:1.3,v:.07,vib:[13,22],dst:true,q:['lowpass',2600]});T({type:'sawtooth',f:283,f2:105,d:1.1,v:.035,vib:[11,18],det:-14,q:['lowpass',3200]});N({d:1.3,v:.2,a:.04,q:['bandpass',900,260,1],dst:true,rev:.5});N({t:.2,d:.9,v:.05,q:['highpass',4200]})},
 /* IL CANTO DEL GHIACCIO (ingresso del Serafino, src_arena niIntro): vento che cade, campanelle che salgono, coro, schegge che si incastrano in scala, corona, battito, apertura, inno */
 niFreeze(p){N({d:1,v:.09,a:.01,q:['bandpass',700,180,1.2]});T({type:'sine',f:mf(100),d:2.8,v:.006,a:.4,rev:.9});T({type:'sine',f:mf(107),d:2.6,v:.004,a:.7,rev:.9,pan:.4});MT({t:.15,f:mf(88),d:1.8,v:.013,rev:.95})},
 niCall(p,d){d=d||2.5;[76,79,81,83,86,88,91,93,95,98].forEach((m,i)=>MT({t:i*d/11,f:mf(m),d:1.3,v:.008+i*.0012,rev:.9,pan:i%2?.45:-.45,rat:[1,2.76,5.4]}));
  [52,59,64,67,71].forEach((m,i)=>T({type:'triangle',f:mf(m),d:d+.6,a:d*.8,v:.017,q:['lowpass',700,2400],qt:d,vib:[4.5+i*.3,2.5],rev:.75,pan:(i-2)*.2}));N({d:d+.3,v:.04,a:d*.7,q:['bandpass',1100,0,6],rev:.6})},
 niForm(p){grains(34,1.4,{v:.018,q:['highpass',6000]});T({type:'sine',f:1800,f2:3400,d:.5,v:.006,rev:.7})},
 niBase(p){N({d:.55,v:.14,q:['lowpass',1900,380],dst:true});T({type:'sine',f:84,f2:40,d:.45,v:.2});grains(14,.45,{v:.03,q:['bandpass',3000,0,5]})},
 niShard(p,i){i=i|0;const sc=[64,67,71,74,76,79,83,86,88,91,95,98];MT({f:mf(sc[i%12]),d:1.1,v:.016,rev:.85,pan:i%2?.35:-.35,rat:[1,2.76,5.4]});N({d:.02,v:.03,q:['highpass',5200]})},
 niCrown(p){MT({f:mf(52),d:3.4,v:.045,rev:.95,rat:[1,2,2.76,3.5,5.4]});MT({t:.02,f:mf(64),d:2.6,v:.02,rev:.95});T({type:'sine',f:mf(40),d:2.2,v:.1})},
 niPulse(p){T({type:'sine',f:56,f2:32,d:.6,v:.32});MT({f:mf(83),d:1.5,v:.012,rev:.9});T({t:.3,type:'sine',f:50,f2:30,d:.45,v:.16})},
 niOpen(p){[40,52,59,64,66,67,71].forEach((m,i)=>T({type:'sawtooth',f:mf(m),d:2.6,a:.18,v:.016,q:['lowpass',900,2600],qt:.6,vib:[4.8+i*.2,3],rev:.85,pan:(i-3)*.15}));
  MT({f:mf(52),d:3.8,v:.05,rev:.95,rat:[1,2,2.76,3.5,5.4]});MT({t:.03,f:mf(64),d:3,v:.03,rev:.95});tinkle(30,2.2,p,.015);N({d:1.3,v:.08,a:.05,q:['highpass',3500],rev:.6});T({type:'sine',f:52,f2:30,d:1.3,v:.34})},
 niHymn(p){[47,55,59,62,67].forEach((m,i)=>T({type:'triangle',f:mf(m),d:1.8,a:.08,v:.02,q:['lowpass',2200],vib:[5,2.5],rev:.8,pan:(i-2)*.2}));N({d:1.1,v:.13,a:.05,q:['bandpass',2200,500,1],rev:.4});tinkle(18,1.3,p,.012)},
 /* IL RITO DELLA PALUDE (ingresso della Dilago, src_arena vrIntro): uccelli in fuga, tamburi rituali, bolle, sonaglio, conchiglia, occhio, grido */
 /* LA CARCASSA (ingresso del Caldera, src_arena dsIntro): lava che ribolle, cuore sotto la lava, bracci che sfondano, strappi d'ossa, occhi, scatto, urlo (niente voci) */
 /* Caldera: colpo d'ala (k=1: ali che esplodono aperte), artiglio che graffia la roccia */
 cdFlap(p,k){k=k?1.7:1;N({d:.42*k,v:.13*k,a:.09,q:['bandpass',340,110,1.1],pan:p,rev:.25});T({type:'sine',f:74,f2:36,d:.3*k,v:.12*k,a:.03,pan:p})},
 cdClaw(p){N({d:.05,v:.08,q:['bandpass',2300,900,3],pan:p});N({t:.04,d:.16,v:.035,q:['highpass',2600],pan:p})},
 dsBoil(p,d){d=d||8;T({type:'sine',f:36,f2:42,d,v:.16,a:.6});N({d,v:.06,a:.5,q:['lowpass',180]});for(let i=0;i<Math.round(d*5);i++){const f=rnd(90,240);N({t:rnd(0,d-.2),d:.09,v:.06,q:['bandpass',f,f*.6,3],pan:rnd(-.6,.6)})}},
 dsBeat(p,i){i=i|0;const v=.4+i*.08;T({type:'sine',f:58,f2:33,d:.28,v});N({d:.2,v:.12,q:['lowpass',160]});T({t:.22,type:'sine',f:50,f2:30,d:.3,v:v*.7});N({t:.22,d:.2,v:.09,q:['lowpass',140]});N({d:.6,v:.05,q:['bandpass',300,120,2],rev:.4})},
 dsBurst(p){N({d:.7,v:.32,q:['lowpass',2600,200],dst:true,rev:.3});for(let i=0;i<3;i++)N({t:i*.025,d:.025,v:.22,q:['bandpass',rnd(2500,3500),0,4]});T({type:'sine',f:130,f2:42,d:.25,v:.24})},
 dsSlam(p){T({type:'sine',f:72,f2:30,d:.45,v:.42});N({d:.25,v:.22,q:['lowpass',900]});grains(8,.08,{v:.06,q:['bandpass',3000,0,4]})},
 dsPull(p,i){T({type:'sawtooth',f:52-i*3,f2:38,d:.45,v:.05,vib:[11,6],q:['lowpass',420]});N({d:.025,v:.16,q:['bandpass',2600,0,4]});N({t:.05,d:.025,v:.12,q:['bandpass',3200,0,4]});N({t:.03,d:.4,v:.1,q:['lowpass',700,200]})},
 dsEye(p,i){i=i|0;N({d:.035,v:.05,q:['bandpass',rnd(700,1100),0,4],pan:rnd(-.6,.6)});T({type:'sine',f:220-i*14,f2:90,d:.08,v:.03})},
 dsSnap(p){N({d:.02,v:.26,q:['bandpass',2600,0,3]});N({t:.012,d:.02,v:.18,q:['bandpass',3400,0,3]});T({type:'sine',f:170,f2:60,d:.12,v:.2})},
 dsScream(p){N({d:1.5,v:.26,a:.02,q:['bandpass',1900,600,3],dst:true,rev:.4});T({type:'sawtooth',f:230,f2:70,d:1.3,v:.06,vib:[12,14],dst:true,q:['lowpass',2400]});T({type:'sawtooth',f:117,f2:48,d:1.4,v:.05,vib:[9,8],dst:true,q:['lowpass',900]});T({type:'sine',f:48,f2:26,d:1.3,v:.38});N({t:.1,d:1,v:.07,q:['highpass',3800]})},
 vrHush(p){for(let i=0;i<14;i++){const f=rnd(1800,3600);T({t:rnd(0,.6),type:'sine',f,f2:f*rnd(1.2,1.6),d:rnd(.06,.14),v:.012,pan:rnd(-.9,.9),rev:.4})}for(let i=0;i<10;i++)N({t:rnd(0,.7),d:.12,v:.05,q:['bandpass',rnd(500,900),0,2],pan:rnd(-.9,.9)});T({t:.9,type:'sine',f:60,f2:34,d:.6,v:.14})},
 vrDrum(p,i){i=i|0;T({type:'sine',f:96,f2:44,d:.36,v:.36});N({d:.12,v:.14,q:['lowpass',420]});T({type:'triangle',f:mf(i%2?62:55),d:.13,v:.05,q:['lowpass',1800]});N({t:.02,d:.3,v:.06,q:['bandpass',1100,350,1.4],pan:rnd(-.5,.5)});if(i>=6)T({t:.06,type:'sine',f:70,f2:38,d:.3,v:.2})},
 vrBubble(p){for(let i=0;i<12;i++){const f=rnd(260,620);T({t:rnd(0,.9),type:'sine',f,f2:f*1.8,d:.06,v:.022,pan:rnd(-.5,.5)})}},
 vrRattle(p){for(let k=0;k<3;k++)grains(10,.12,{t:.2+k*.22,v:.03,q:['bandpass',5200,0,3]})},
 vrRise(p,d){d=d||1.4;N({d,v:.2,a:.2,q:['lowpass',2200,600],dst:true});T({type:'sawtooth',f:58,f2:92,d,v:.05,a:.3,vib:[6,4],q:['lowpass',500]});T({t:.25,type:'sawtooth',f:mf(43),f2:mf(55),ft:.35,d:1.3,v:.07,q:['bandpass',900,0,1.4],rev:.6});grains(16,d,{v:.02,q:['highpass',4000]})},
 vrBow(p){/* le liane davanti si inchinano: legno che scricchiola, acqua */T({type:'sawtooth',f:70,f2:48,d:.6,v:.04,vib:[9,5],q:['lowpass',420]});N({t:.3,d:.5,v:.08,q:['bandpass',900,300,1.2]})},
 vrEye(p){N({d:.55,v:.05,q:['bandpass',600,1400,6]});T({t:.5,type:'sine',f:180,f2:90,d:.12,v:.05});N({t:.25,d:1.1,v:.05,q:['bandpass',2600,900,12],rev:.5})},
 vrScream(p){[43,44,50].forEach((m,i)=>T({type:'sawtooth',f:mf(m),d:1.2,v:.035,a:.04,vib:[7,6],q:['lowpass',1500],dst:true,pan:(i-1)*.3}));N({d:1.3,v:.22,a:.03,q:['bandpass',700,250,1],dst:true,rev:.4});N({d:.7,v:.08,q:['highpass',4200]});for(let i=0;i<8;i++){T({t:.3+i*.075,type:'sine',f:84,f2:40,d:.25,v:.18});N({t:.3+i*.075,d:.2,v:.05,q:['bandpass',900,0,1.2],pan:rnd(-.6,.6)})}},
 vsName(p){/* il nome: gong stonato, coro a seconde minori, campane; niente accordo consonante */MT({f:mf(38),d:4.2,v:.032,rev:.9,rat:[1,2.4,3.9,5.6]});MT({f:mf(38)*1.021,d:4,v:.02,rev:.9,rat:[1,2.4,3.9],pan:.4});[0,1,6,7].forEach((s,i)=>T({t:.06+i*.05,type:'triangle',f:mf(50+s),d:3.2,v:.02,a:.35,vib:[3.6+i*.5,mf(50+s)*.011],rev:.9}));N({d:1,v:.03,a:.9,q:['highpass',3200],rev:.7});},
 vsDie(p){tinkle(40,2.4,p,.022);[0,4,7,11,14].forEach((s,i)=>T({t:.2+i*.25,type:'triangle',f:mf(60+s),d:2.4,v:.03,a:.4,vib:[4,3],rev:.9}))},
 bossClear(p){[0,4,7,12,16,19,24].forEach((s,i)=>T({t:i*.09,type:'square',f:mf(67+s),d:.5,v:.035,q:['lowpass',5000],rev:.4,dl:.25}));[0,4,7].forEach(s=>T({t:.7,type:'triangle',f:mf(79+s),d:1.6,v:.03,rev:.6}))},
};
for(let k=0;k<5;k++)ARS['bossSlam'+k]=function(p){N({d:.6,v:.3,q:['lowpass',2200,120],pan:p,dst:true,rev:.4});T({type:'sine',f:90-k*6,f2:30,d:.5,v:.4});MT({f:[300,1400,600,240,800][k],d:.6,v:.03,pan:p,rev:.4,rat:[1,2.3,3.9]});if(k===1||k===4)tinkle(10,.6,p,.016);if(k===3)grains(10,.6,{v:.04,pan:p,q:['highpass',3500]})};

const RGX={
 /* scia di essenza che entra nel rover: soffio d'aria e nota morbida che sale di poco se ne arrivano molte di fila */
 soul(){if(!ok('rgs',55))return;const n=performance.now(),k=RGX._t&&n-RGX._t<420?Math.min(9,(RGX._k||0)+1):0;RGX._t=n;RGX._k=k;const s=[0,3,5,7,10,12,15,17,19,22][k];T({type:'sine',f:mf(69+s),d:.22,a:.01,v:.028,rev:.45});T({type:'triangle',f:mf(81+s),d:.12,v:.008,rev:.5});N({d:.14,a:.03,v:.022,q:['bandpass',1500,3200,2]})},
 show(){[0,5,12].forEach((s,i)=>T({t:i*.07,type:'triangle',f:mf(67+s),d:.35,v:.03,rev:.4}));N({d:.3,v:.03,a:.1,q:['bandpass',900,2600,2]})},
 sel(){T({type:'triangle',f:mf(74),f2:mf(79),d:.09,v:.035,rev:.2})},
 take(){[0,7,12,16].forEach((s,i)=>T({t:i*.055,type:'triangle',f:mf(69+s),d:.4,v:.035,rev:.5}));MT({t:.2,f:mf(93),d:.8,v:.012,rev:.5,rat:[1,2,3.01]});T({type:'sine',f:120,f2:55,d:.18,v:.08})},
 go(){T({type:'sawtooth',f:90,f2:220,d:.35,v:.03,q:['lowpass',900]});N({d:.35,a:.08,v:.05,q:['bandpass',500,2200,1.5]});T({t:.1,type:'triangle',f:mf(72),f2:mf(79),d:.2,v:.03,rev:.3})},
 bless(){[0,7,12,19,24].forEach((s,i)=>T({t:i*.14,type:'sine',f:mf(62+s),d:1.6,a:.15,v:.025,rev:.8,vib:[4,3]}));MT({t:.1,f:mf(86),d:1.8,v:.014,rev:.7,rat:[1,2,2.99,4.02]});N({d:1.4,a:.5,v:.012,q:['highpass',5200],rev:.6})},
 door(){T({type:'sawtooth',f:62,f2:48,d:.6,v:.05,q:['lowpass',420]});N({d:.5,a:.05,v:.05,q:['bandpass',380,900,2]});MT({t:.45,f:240,d:.4,v:.03,rat:[1,2.7,5.1]});T({t:.45,type:'sine',f:110,f2:45,d:.2,v:.1})},
 quack(p){if(!ok('rgq',160))return;for(const t of[0,.11])T({t,type:'sawtooth',f:430,f2:300,d:.09,v:.03,pan:p,q:['bandpass',1150,0,4]})},
 wave(){if(!ok('rgw',140))return;N({d:.2,v:.04,q:['bandpass',1200,3800,2]});T({type:'triangle',f:620,f2:1500,d:.14,v:.015})},
 zap(p){if(!ok('rgz',160))return;N({d:.16,v:.06,q:['highpass',2600],pan:p});T({type:'square',f:1900,f2:180,d:.12,v:.02,pan:p,q:['lowpass',4200]});N({t:.05,d:.5,v:.03,q:['lowpass',420],pan:p})},
 ice(p){if(!ok('rgi',90))return;MT({f:rnd(2100,2700),d:.22,v:.014,pan:p,rat:[1,2.3,3.9]});N({d:.09,v:.035,q:['highpass',5000],pan:p})},
 ward(p){if(!ok('rgo',90))return;MT({f:1500,d:.3,v:.02,pan:p,rat:[1,1.5,2.98]})},
 sign(){[0,4,7].forEach((s,i)=>T({t:i*.03,type:'square',f:mf(64+s),d:.12,v:.025,q:['lowpass',3000]}));N({d:.2,v:.06,q:['bandpass',1500,0,1]})},
 cuckoo(){T({type:'sine',f:mf(79),d:.18,v:.05,rev:.4});T({t:.24,type:'sine',f:mf(75),d:.32,v:.05,rev:.5})},
 bell(){MT({f:mf(50),d:2.6,v:.07,rev:.7,rat:[1,2,2.76,5.4]});T({type:'sine',f:mf(38),d:1.6,v:.06})},
 drum(){T({type:'sine',f:150,f2:52,d:.26,v:.16});N({d:.08,v:.08,q:['bandpass',900,0,1]});T({t:.12,type:'sine',f:190,f2:60,d:.24,v:.13})},
 horn(){[0,.16].forEach((t,i)=>T({t,type:'sawtooth',f:mf(65+i*5),d:i?.4:.13,v:.045,q:['bandpass',1300,0,2]}))},
 bite(p){if(!ok('rgb',70))return;N({d:.06,v:.07,q:['bandpass',2200,900,3]});T({type:'square',f:210,f2:90,d:.07,v:.03,q:['lowpass',1500]})},
 roll(){for(let i=0;i<5;i++)MT({t:i*.055,f:rnd(900,1700),d:.06,v:.014,rat:[1,2.3]});T({t:.3,type:'triangle',f:mf(79),d:.2,v:.04,rev:.3})},
 pact(){T({type:'sawtooth',f:mf(33),d:1.8,a:.2,v:.06,q:['lowpass',320]});[0,3,6].forEach((s,i)=>T({t:.1+i*.16,type:'sine',f:mf(57+s),d:1.3,a:.1,v:.03,rev:.8,vib:[5,5]}));N({d:1.2,a:.5,v:.03,q:['bandpass',500,180,3]})},
 blast(){T({type:'sine',f:120,f2:28,d:.9,v:.22});N({d:.7,v:.16,q:['lowpass',2600]});T({type:'sawtooth',f:300,f2:40,d:.5,v:.05,q:['lowpass',900]})},
 juke(){[0,4,7,12,7,12,16].forEach((s,i)=>T({t:i*.09,type:'square',f:mf(67+s),d:.1,v:.028,q:['lowpass',4200],rev:.15}))},
 ready(){T({type:'sine',f:mf(81),d:.35,v:.03,rev:.6})},
 /* relitti dei pianeti */
 note(){const n=performance.now();RGX._n=n-(RGX._nt||0)<3500?((RGX._n||0)+1)%6:0;RGX._nt=n;MT({f:mf([76,79,83,84,88,91][RGX._n]),d:.5,v:.02,rev:.6,rat:[1,2,3.01]})},
 tune(){[91,88,84,83,79,76].forEach((m,i)=>MT({t:i*.07,f:mf(m),d:1,v:.02,rev:.7,rat:[1,2,3.01]}));N({d:.7,v:.05,a:.05,q:['highpass',4200]})},
 buzz(p){if(!ok('rgu',240))return;T({type:'sawtooth',f:190,f2:240,d:.3,v:.028,vib:[34,40],pan:p,q:['bandpass',1200,0,2]})},
 phoenix(){T({type:'sawtooth',f:620,f2:1180,d:.28,v:.03,vib:[9,40],q:['bandpass',1600,0,2],rev:.5});T({t:.2,type:'sawtooth',f:1180,f2:520,d:.5,v:.03,vib:[11,50],q:['bandpass',1500,0,2],rev:.6});N({d:1,v:.1,a:.15,q:['lowpass',1500,400]})},
 drill(p){if(!ok('rgd',200))return;T({type:'sawtooth',f:70,f2:130,d:.45,v:.05,vib:[40,14],pan:p,q:['lowpass',900]});N({d:.4,v:.05,q:['bandpass',1600,2600,3],pan:p})},
 kiss(p){T({type:'sine',f:mf(76),d:.16,v:.04,pan:p,rev:.4});T({t:.12,type:'sine',f:mf(81),d:.35,v:.045,pan:p,rev:.6,vib:[6,8]})},
 storm(){N({d:2.4,v:.11,a:.3,q:['bandpass',500,1400,1.2]});N({d:2,v:.03,a:.4,q:['highpass',5200]})},
 press(){T({type:'sine',f:95,f2:32,d:.4,v:.24});MT({f:310,d:.5,v:.035,rat:[1,1.7,2.9]});N({d:.14,v:.14,q:['lowpass',1800]})},
 crack(p){for(let i=0;i<4;i++)N({t:i*.045,d:.03,v:.1,q:['bandpass',rnd(2200,4200),0,3],pan:p});T({type:'sine',f:130,f2:46,d:.4,v:.11,pan:p})},
 sprout(p){T({type:'triangle',f:280,f2:620,d:.16,v:.035,pan:p});N({d:.12,v:.035,q:['bandpass',1500,3000,2],pan:p})},
 tide(){N({d:1.1,v:.12,a:.25,q:['bandpass',300,900,1]});T({type:'sine',f:62,f2:44,d:.9,v:.08,a:.1})},
 switch(){N({d:.02,v:.14,q:['bandpass',2400,0,3]});T({t:.02,type:'sine',f:220,f2:70,d:.35,v:.05})},
 lance(){T({type:'sine',f:190,f2:44,d:.3,v:.12});N({d:.3,v:.07,q:['bandpass',2600,500,1]});T({type:'triangle',f:mf(88),f2:mf(64),d:.3,v:.03,rev:.5})},
};
const MKS={
 cash(){N({d:.09,v:.05,q:['lowpass',900]});T({type:'sine',f:180,f2:95,d:.12,v:.05});[0,3,7].forEach((s,i)=>T({t:.3+i*.09,type:'sine',f:mf(74+s),d:.5,v:.02,rev:.5}))},
 tier(){[0,4,7,12,16].forEach((s,i)=>T({t:i*.07,type:'square',f:mf(76+s),d:.3,v:.03,q:['lowpass',6000],rev:.4}));MT({t:.35,f:mf(100),d:1,v:.02,rev:.5,rat:[1,2,3.01]})},
 reroll(){for(let i=0;i<6;i++)N({t:i*.05,d:.04,v:.06,q:['bandpass',rnd(600,1400),0,3]});T({type:'sawtooth',f:200,f2:500,d:.3,v:.015,q:['bandpass',900,0,3]});MT({t:.32,f:1500,d:.3,v:.02,rat:[1,2.3]})},
 sold(){T({type:'square',f:mf(84),d:.06,v:.025,q:['lowpass',5000]});T({t:.06,type:'square',f:mf(91),d:.18,v:.025,q:['lowpass',5000],rev:.3})},
 vac(){T({type:'sine',f:300,f2:1400,d:.6,v:.03,a:.1,vib:[12,30]});N({d:.6,v:.05,a:.2,q:['bandpass',800,3000,2]})},
 show(){T({type:'triangle',f:mf(79),f2:mf(86),d:.12,v:.025,rev:.3});N({d:.12,v:.02,q:['highpass',5000]})},
 /* oggetto che si posa sul vassoio di velluto: tonfo morbido di legno + tintinnio d'ottone */
 tap(){T({type:'sine',f:220,f2:120,d:.09,v:.05});N({d:.05,v:.03,q:['lowpass',1400]});MT({t:.02,f:rnd(2600,3000),d:.22,v:.006,rat:[1,2.4]})},
 /* sfuriata di Zarko */
 rage(){T({type:'sawtooth',f:70,f2:120,d:.5,a:.08,v:.05,vib:[18,14],q:['lowpass',700]});T({type:'square',f:140,f2:230,d:.45,a:.1,v:.015,q:['bandpass',900,0,3]});N({t:.1,d:.4,a:.15,v:.03,q:['bandpass',2600,4200,2]})},
 slam(){T({type:'sine',f:130,f2:42,d:.22,v:.11});N({d:.09,v:.09,q:['lowpass',900]});N({d:.04,v:.04,q:['bandpass',2400,0,3]});MT({t:.03,f:rnd(2300,2900),d:.25,v:.012,rat:[1,2.7,5.1]});MT({t:.07,f:rnd(3100,3600),d:.2,v:.008,rat:[1,2.3]})},
 hiss(){N({d:.75,a:.04,v:.075,q:['highpass',3200,5200,1]});T({type:'sawtooth',f:62,f2:48,d:.6,a:.05,v:.03,q:['lowpass',500],vib:[30,8]})},
 /* casino': carta, gettone, dadi, pallina, bicchieri, rulli; niente campanelle */
 card(){N({d:.09,a:.01,v:.06,q:['bandpass',2600,1300,1.2]});N({t:.05,d:.03,v:.04,q:['lowpass',900]})},
 chip(){T({type:'triangle',f:420,f2:260,d:.05,v:.05,q:['lowpass',1500]});N({d:.02,v:.05,q:['bandpass',1800,0,2]})},
 rat(){for(let i=0;i<7;i++)N({t:i*.09+rnd(0,.03),d:.035,v:.05,q:['bandpass',rnd(900,1700),0,3]})},
 dice(){for(let i=0;i<4;i++){const t=i*.07+i*i*.012;T({t,type:'sine',f:rnd(230,320),f2:140,d:.05,v:.07/(1+i*.6)});N({t,d:.025,v:.06/(1+i*.6),q:['bandpass',1500,0,2]})}},
 spin(){N({d:1.6,a:.2,v:.035,q:['bandpass',500,300,1.4]});T({type:'triangle',f:90,f2:62,d:1.2,a:.1,v:.03,q:['lowpass',400]})},
 tik(){N({d:.014,v:.022,q:['bandpass',1500,0,3]})},
 hop(){T({type:'triangle',f:rnd(360,470),f2:240,d:.05,v:.05,q:['lowpass',1600]});N({d:.018,v:.04,q:['bandpass',1900,0,2]})},
 cup(){N({d:.13,a:.02,v:.045,q:['bandpass',700,420,1.3]});T({type:'sine',f:170,f2:120,d:.06,v:.035})},
 lever(){T({type:'sawtooth',f:150,f2:70,d:.26,v:.03,q:['lowpass',700]});N({t:.2,d:.05,v:.09,q:['lowpass',1000]})},
 stop(){T({type:'sine',f:170,f2:70,d:.1,v:.1});N({d:.03,v:.08,q:['bandpass',1200,0,2]})},
 whis(){[0,.16,.32].forEach((t,i)=>T({t,type:'sine',f:[900,1080,840][i],f2:[1080,900,1000][i],d:.13,a:.03,v:.018,rev:.3}));},
 roll(){for(let i=0;i<22;i++)N({t:i*.055,d:.05,v:.02+i*.0022,q:['bandpass',320+i*14,0,1.4]})},
 toss(){N({d:.5,a:.05,v:.04,q:['bandpass',600,2200,1.2]});for(let i=0;i<9;i++)N({t:.1+i*.15,d:.04,v:.03,q:['bandpass',1300,800,2]})},
 lost(){T({type:'triangle',f:150,f2:88,d:.4,a:.01,v:.06,q:['lowpass',600]});N({d:.2,v:.03,q:['lowpass',500]})},
 win(){[53,60,65,69].forEach(m=>T({type:'triangle',f:mf(m),d:.7,a:.03,v:.028,q:['lowpass',1800],rev:.3}));N({d:.5,a:.1,v:.03,q:['bandpass',900,2600,1]})},
 jack(){for(let i=0;i<16;i++)N({t:i*.045,d:.05,v:.03+i*.002,q:['bandpass',300+i*30,0,1.4]});[41,53,60,65,69,72].forEach(m=>T({t:.72,type:'sawtooth',f:mf(m),d:2,a:.03,v:.022,q:['lowpass',500,2600],rev:.4}));T({t:.72,type:'sine',f:90,f2:42,d:.6,v:.14});for(let i=0;i<26;i++)N({t:.8+i*.06+rnd(0,.04),d:.03,v:.028,q:['bandpass',rnd(1400,3000),0,3]})},
 huff(){N({d:.28,a:.03,v:.035,q:['bandpass',1100,500,1.5]})},
};
/* ---------- HOME: linguaggio sonoro originale del terminale Rover ---------- 
   Tutte le voci sono one-shot, sui bus esistenti: nessun asset, timer o loop audio extra.
   Le sequenze hanno una firma comune (quinta, seconda, ottava) ma materiali diversi. */
const HM={v:'title',mix:.82,target:.82};
const HMV={title:.78,hub:.95,pl:.84,ha:.76,ar:.8,bx:.7,op:.65};
function homeMix(view){HM.v=view||'title';HM.target=HMV[HM.v]||.82}
function homeSound(k,arg){
 if(!ready||!prefs.sv)return;
 if(ctx.state!=='running'){if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().then(()=>{if(ctx.state==='running'&&prefs.sv&&!document.hidden)homeSound(k,arg)}).catch(()=>{});return}
 if(!ok('home:'+k,k==='rotate'?240:k==='slider'?90:k==='tick'?65:105))return;
 if(k==='planet'){film('planet',{p:arg|0,x:0});return}{const f=FMH[k]||k;if(FLM[f]){film(f);return}}
 const at=ctx.currentTime+.008,tones=(notes,spacing=.055,d=.21,v=.035,pan=.15)=>notes.forEach((m,i)=>{
  T({at:at+i*spacing,type:'sine',f:mf(m),d,a:.006,v,pan:i%2?pan:-pan,rev:.16});
  T({at:at+i*spacing+.006,type:'triangle',f:mf(m+12),d:d*.43,a:.004,v:v*.23,q:['lowpass',3100],pan:i%2?pan:-pan})});
 const air=(f,f2,d=.12,v=.035)=>N({at,d,a:.012,v,q:['bandpass',f,f2,2.1],rev:.08});
 const motor=(f,f2,d=.16,v=.05)=>T({at,type:'triangle',f,f2,d,a:.006,v,q:['lowpass',1400],rev:.06});
 const latch=(t=0,v=.055)=>{T({at:at+t,type:'sine',f:175,f2:68,d:.1,v});N({at:at+t,d:.028,v:v*.62,q:['bandpass',1650,650,2.6]})};
 switch(k){
 case 'boot':
  motor(55,110,.48,.075);air(550,2100,.34,.038);tones([57,64,69,76],.09,.43,.045,.21);break;
 case 'whoosh': air(380,2600,.55,.034);T({at,type:'sine',f:mf(45),f2:mf(57),d:.7,a:.2,v:.04,rev:.2});break;
 case 'title': air(2100,480,.3,.03);tones([76,69,64,57],.085,.4,.034,.2);break;
 case 'hub': air(1650,550,.12,.028);tones([69,64],.065,.19,.031);break;
 case 'pl': air(500,1800,.17,.028);tones([64,71,76],.065,.23,.034);break;
 case 'ha': motor(125,270,.18,.046);latch(.09,.045);tones([57,64],.075,.2,.031);break;
 case 'ar': latch(0,.039);FM({at:at+.04,f:530,f2:880,d:.12,v:.018,ratio:1.5,idx:1.2,idx2:.15});tones([64,69],.075,.18,.03);break;
 case 'bx': air(1800,850,.13,.021);tones([72,76,79],.05,.23,.028);break;
 case 'op': tones([67,69],.045,.13,.026);break;
 case 'dossier': air(900,2400,.14,.026);tones([72,74,79],.05,.2,.031);break;
 case 'close': tones([74,67],.045,.14,.027);air(1500,500,.08,.019);break;
 case 'planet':{
  const p=clamp(arg|0,0,4),root=[57,62,60,55,59][p];
  air([800,2300,1400,450,1900][p],[1800,3800,600,1100,700][p],.24,.029);
  motor([110,220,170,75,92][p],[220,330,240,150,55][p],.28,.045);
  tones([root,root+7,root+12,root+14],.065,.33,.035,.23);break}
 case 'armor': motor(100,300,.24,.055);latch(.12,.06);latch(.21,.045);tones([57,64,69],.08,.24,.034);break;
 case 'weapon': latch(0,.055);motor(220,380,.1,.036);latch(.11,.04);tones([64,71],.08,.18,.034);break;
 case 'launch': motor(52,135,.4,.078);air(440,2200,.31,.043);tones([57,64,69,81],.065,.31,.037);break;
 case 'deny': motor(185,110,.16,.046);tones([58,55],.065,.13,.022);break;
 case 'good': tones([69,76],.055,.2,.03);break;
 case 'warn': tones([67,62],.065,.16,.028);break;
 case 'toggle': tones(arg?[67,74]:[74,67],.045,.13,.027);break;
 case 'slider': tones([60+Math.round(clamp(+arg||0,0,100)/100*12)],0,.1,.029);break;
 case 'rotate': motor(180,240,.12,.019);air(1200,750,.09,.013);break;
 default: tones([72],0,.09,.027);air(2100,1400,.04,.013);
 }
}

/* ---------- effetti ---------- */
const S={
 overTheme,init,engine,surface,ambience,ambTick,thruster,rocket,rocketAt,spin,flame:flameS,charge,silenceLoops,music,musTick,musFilter,home:homeSound,homeMix,
 get ready(){return ready},
 _ctx(){return ctx},
 /* m,s: volumi 0..1 (true/false valgono 1/0) */
 /* H4: BATTERIA RISPARMIO alleggerisce anche la musica: meno riverbero, niente percussioni secondarie */
 setEco(v){ECO=!!v;this.setPrefs(prefs.mv,prefs.sv)},
 setPrefs(m,s){prefs.mv=clamp(+m,0,1);prefs.sv=clamp(+s,0,1);if(!ready)return;const t=ctx.currentTime,M=vc(prefs.mv),X=vc(prefs.sv);
  busM.gain.setTargetAtTime(MUSL*musK*M,t,.05);revM.gain.setTargetAtTime(ECO?M*.35:M,t,.05);dlyM.gain.setTargetAtTime(M,t,.05);
  for(const g of[busS,busA,revS,dlyS])g.gain.setTargetAtTime(X,t,.05);
  if(!M&&!X){if(ctx.state==='running')setTimeout(()=>{if(!prefs.mv&&!prefs.sv&&ctx.state==='running')ctx.suspend().catch(()=>{})},250)}else if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})},
 suspend(){if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})},
 _g(){return ready?{st:ctx.state,m:+busM.gain.value.toFixed(3),s:+busS.gain.value.toFixed(3),a:+busA.gain.value.toFixed(3),rm:+revM.gain.value.toFixed(3),rs:+revS.gain.value.toFixed(3),dm:+dlyM.gain.value.toFixed(3),ds:+dlyS.gain.value.toFixed(3)}:null},
 shot(id,x,lv,ex){
  if(!ready)return;const p=P(x),k=(1+Math.min(lv||1,10)*.02)*(.97+Math.random()*.06);/* H3: altezza variabile ±3% */
  if(id==='blaster'){if(ok('sb',50))kPlay('blaster',{x,v:.62,r:1-Math.min(lv||1,10)*.008});return}
  if(id==='fulmineS'){if(ok('sfz',26))kPlay('fulmineS',{x,v:.6,r:1+Math.min(8,lv||0)*.05});return}
  if(id==='gatling'){if(ok('sgt',52))kPlay('gatling',{x,v:.5+.16*(ex||0),r:.9+.22*(ex||0)});return}
  if(id==='perfH'){kPlay('perfH',{x,v:Math.min(1,.55+.12*lv),r:1-Math.min(5,lv)*.05});return}/* sempre piu' profondo a ogni nemico in fila */
  if(id==='aculei'||id==='acuH'){if(ok('s'+id,id==='aculei'?46:60))kPlay(id,{x,v:id==='aculei'?.6:.5});return}
  if(id==='perforante'||id==='perfR'||id==='ventaglio'||id==='gatV'||id==='acuB'||id==='acuR'){kPlay(id,{x,v:id==='perforante'?.72:id==='ventaglio'?.6:.85});return}
  if(id==='ricL'){kPlay('ricL',{x,v:.7,r:.9+.06*Math.min(6,lv)});return}/* piu' acuto a ogni aggancio */
  if(id==='ricerca'||id==='ricH'||id==='fiaC'||id==='sonC'){if(ok('s'+id,id==='ricH'?45:id==='sonC'?55:id==='fiaC'?70:30))kPlay(id,{x,v:id==='ricerca'?.62:id==='ricH'?(lv?.7:.42):.7,r:id==='sonC'?1.1-.05*Math.min(6,lv):1});return}
  if(id==='sonico'){kPlay('sonico',{x,v:Math.min(.95,.72+.05*(lv||0)),r:1.02-.04*Math.min(6,lv||0)});return}/* piu' carica, piu' profonda */
  if(id==='ricF'||id==='ricB'||id==='ricX'||id==='fiaX'||id==='fiaW'||id==='fiaB'||id==='sonB'||id==='sonR'||id==='gelF'||id==='gelS'||id==='gelC'||id==='rugF'||id==='rugP'){if(ok('s'+id,id==='gelC'?80:40))kPlay(id,{x,v:id==='sonB'||id==='ricX'?.95:.8});return}
  if(id==='fulmine'||id==='blasterC'||id==='blasterH'||id==='blasterR'){kPlay(id,{x,v:id==='fulmine'?.8:1,r:id==='fulmine'?1-Math.min(lv||1,10)*.012:1});return}
  if(id==='drone'){if(!ok('sd',60))return;const r=rp(.08);T({type:'sawtooth',f:2600*r,f2:520,ft:.06,d:.08,v:.02,pan:p,q:['lowpass',4200,1500]});T({type:'sine',f:1300*r,f2:260,ft:.06,d:.08,v:.02,pan:p})}
  else if(id==='dmissile'){N({d:.45,v:.05,q:['bandpass',700,2600,1.6],a:.03,pan:p})}
 },
 /* 5.2.0: stati sul rover, colore del pianeta, furia del boss */
 st(k){kPlay(k==='fire'?'stFire':k==='eye'?'stBlind':'stSlow',{v:.8})},
 space(i){space(i)},rage(n){rage(n)},_kit(){return{n:KIT.n,q:KIT.q.length,b:Object.keys(KIT.b).map(k=>k+KIT.b[k].length).join(' ')}},
 casing(){/* niente tintinnio dei bossoli a ogni colpo (5.2.1) */},
 hit(x,z,metal,wid){if(!ok('hit',26))return;const v=att(z),p=P(x),r=rp(.1);
  if(wid==='fiamma')return;/* il getto ha il suo soffio: niente colpi a raffica */
  kPlay('hit'+clamp(M.planet|0,0,4),{x,z,v:metal?.8:.62,r:metal?.82:rnd(.94,1.14)});if(wid==='aculei')S.shot('acuH',x,1);if(wid==='blaster'||wid==='fulmine'||wid==='gatling'||wid==='perforante'||wid==='ventaglio'||wid==='aculei'||wid==='ricerca'||wid==='sonico'||wid==='@gelo')return;
  if(metal){MT({f:rnd(700,1100),d:.22,v:.03*v,pan:p,rev:.12});N({d:.03,v:.05*v,q:['highpass',3500],pan:p})}
  else{N({d:.05,v:.05*v,q:['bandpass',1400*r,0,1.5],pan:p});T({type:'sine',f:300*r,f2:120,d:.05,v:.05*v,pan:p})}
  if(wid==='drone'){T({type:'triangle',f:420*r,f2:140,d:.06,v:.04*v,pan:p})}
  },
 mk(n){if(!ready||!MKS[n])return;MKS[n]()},
 /* roguelite: scelte, luoghi e oggetti */
 rg(n,x,z){if(!ready||!RGX[n])return;RGX[n](x==null?0:P(x))},
 ar(n,x,t){if(!ready||!ARS[n])return;ARS[n](P(x),t)},
 ax(n,x,z){if(!ready||!AXS[n])return;AXS[n](P(x),att(z),x,z)},
 bx(n,x,z){if(!ready||!BXS[n])return;BXS[n](P(x),att(z),x,z)},
 es(n,x,z){if(!ready||!ESX[n])return;ESX[n](P(x),att(z),x,z)},
 /* solo test: volume all'uscita [rms, picco] e salto di battuta */
 _meter(){if(!ctx)return null;const m=S._m||(S._m={});if(!m.a){m.a=ctx.createAnalyser();m.a.fftSize=2048;comp.connect(m.a);m.b=new Float32Array(2048)}m.a.getFloatTimeDomainData(m.b);let q=0,p=0;for(const v of m.b){q+=v*v;p=Math.max(p,Math.abs(v))}return[Math.sqrt(q/2048),p]},
 _seek(b){M.bar=b;M.step=0},_song(){return M.song.name},
 _mus(){return SONGS.map(x=>[x.name,x.ch.length,x.bars*x.spb,x.bch.length,8*x.spb]).concat([['shop',SHOPS.ch.length,(SHOPS.bars||8)*16],['home',HOME.ch.length,HOME.bars*HOME.spb]])},
 bossPl(i){BP=i|0},dread,
 edie(type,x,z,size){
  if(!ready)return;const v=att(z),p=P(x);
  if(type==='scarabeo'){N({d:.14,v:.12*v,q:['bandpass',1800,600,1.2],pan:p,dst:true});T({type:'triangle',f:260,f2:70,d:.16,v:.08*v,pan:p});grains(6,.25,{v:.04*v,pan:p,q:['bandpass',1400,0,1.3]})}
  else if(type==='sciame'){MT({f:rnd(1400,1900),d:.35,v:.025*v,pan:p,rev:.3,rat:[1,2.1,3.9,6.2]});N({d:.08,v:.06*v,q:['highpass',3000],pan:p});tinkle(4,.3,p,.01*v)}
  else if(type==='corazzato'){S.boom(x,z,1.3,true);[0,.12,.27].forEach(t=>MT({t,f:rnd(300,520),d:.5,v:.035*v,pan:p,rev:.25}));tinkle(8,.9,p,.014*v)}
  else if(type==='torretta'){S.boom(x,z,.8,true);T({type:'sawtooth',f:900,f2:60,d:.6,v:.03*v,pan:p,q:['lowpass',2500,300]});tinkle(5,.6,p,.012*v)}
  else if(type==='bombarda'){S.boom(x,z,1.1,true);S.boom(x,z,.7,true,.18);N({t:.1,d:.8,v:.06*v,q:['bandpass',300,1200,1],pan:p,a:.1,rev:.3})}
  else if(DIEX[type])DIEX[type](p,v,x,z);
  else S.boom(x,z,size);
  kPlay('die'+clamp(M.planet|0,0,4),{x,z,v:size>=.7?.95:.6,r:size>=.7?.78:rnd(.95,1.15),t:.03});
 },
 boom(x,z,size,force,t0){
  if(!force&&!ok('bm',35))return;const v=att(z),p=P(x),s=clamp(size,.2,2),r=rp(.1),o=t0||0;
  if(s<.75)kPlay('boomS',{x,z,v:.5+s*.5,r:1.15-s*.2,t:o});else{kPlay('boomB',{x,z,v:.55+Math.min(.45,s*.3),r:1.12-s*.14,t:o,pr:force?2:1})}
  if(s<9)return;
  N({t:o,d:.04,v:.2*v,q:['highpass',1200],pan:p});
  N({t:o,d:.5+s*.6,v:.05*v,q:['bandpass',220*r,0,1],pan:p,a:.04});
  grains(Math.round(3+s*6),.5+s*.5,{t:o+.1,v:.025*v,pan:p,q:['bandpass',rnd(500,1100),0,3],d:.03});
  N({t:o,d:.3+s*.55,v:(.22+s*.22)*v,q:['lowpass',2600*r,110],pan:p,rev:.3+s*.1,dst:s>.7});
  T({t:o,type:'sine',f:(120-s*20)*r,f2:28,d:.35+s*.45,v:(.28+s*.18)*v});
  T({t:o,type:'square',f:80*r,f2:40,d:.12,v:.05*v,dst:true});
  for(let i=0;i<3+s*5;i++)N({t:o+.05+Math.random()*(.25+s*.35),d:.025,v:.05*v,q:['highpass',2800],pan:p+rnd(-.35,.35)});
 },
 crate(x,z,rare){const v=att(z),p=P(x),r=rp(.1);N({d:.12,v:.16*v,q:['bandpass',900*r,0,1.5],pan:p});T({type:'triangle',f:260*r,f2:110,d:.1,v:.1*v,pan:p});for(let i=0;i<6;i++)N({t:.04+i*.035+Math.random()*.03,d:.03,v:.05*v,q:['bandpass',rnd(1200,2800),0,3],pan:p+rnd(-.3,.3)});grains(5,.5,{t:.2,v:.02*v,pan:p,q:['bandpass',rnd(600,1200),0,4]});if(rare){MT({f:1800,d:.8,v:.025,rev:.5,rat:[1,2,3.01,4.2]});tinkle(8,.6,p,.012)}if(rare){[0,4,7,12].forEach((s,i)=>T({t:i*.06,type:'square',f:mf(84+s),d:.18,v:.025,rev:.4,q:['lowpass',5000]}))}},
 hurt(heavy){kPlay(heavy?'hurtH':'hurt',{v:1});return;N({d:.22,v:.22,q:['lowpass',2000,260],dst:true});T({type:'sawtooth',f:170,f2:55,d:.22,v:.1,dst:true});MT({f:rnd(400,600),d:.3,v:.03,rev:.15});if(heavy){T({type:'sine',f:70,f2:30,d:.4,v:.25});tinkle(4,.4,0,.01)}},
 shield(){T({type:'sine',f:1400,f2:700,d:.3,v:.05,vib:[28,60],rev:.35});N({d:.12,v:.04,q:['highpass',4000]})},
 reflect(){T({type:'triangle',f:900,f2:2400,d:.12,v:.04,rev:.3})},
 /* Rifrattore Boreale: la lente para un colpo (cristallo che si spezza) e torna carica (tre note fredde); Manto Simbionte: le piante divorano uno stato */
 forge(k){N({d:.4,v:.3+k*.2,a:.005,q:['lowpass',900,150],dst:true,rev:.4});T({type:'sine',f:110,f2:40,d:.4,v:.3});N({t:.05,d:.6,v:.08,q:['bandpass',2400,600,1],rev:.5})},
 lastStand(){[0,7,12,19,24].forEach((s,i)=>T({t:i*.04,type:'triangle',f:mf(62+s),d:1.6,v:.03,a:.02,vib:[5,2],rev:.9}));N({d:.5,v:.15,q:['highpass',1800],rev:.7});T({type:'sine',f:mf(38),d:1.4,v:.2,a:.01})},
 ward(){N({d:.25,v:.18,q:['highpass',2600],rev:.4});[88,84,91].forEach((m,i)=>T({t:i*.03,type:'triangle',f:mf(m),d:.5,v:.035,rev:.6}));T({type:'sine',f:900,f2:300,d:.2,v:.05})},
 wardUp(){[79,86,91].forEach((m,i)=>T({t:i*.06,type:'sine',f:mf(m),d:.45,v:.022,rev:.6}))},
 feed(){T({type:'sine',f:170,f2:85,d:.18,v:.07});N({t:.04,d:.12,v:.045,q:['bandpass',700,1400,1.5],rev:.2});[67,71,74].forEach((m,i)=>T({t:.09+i*.05,type:'triangle',f:mf(m),d:.22,v:.022,rev:.3}))},
 heartbeat(){T({type:'sine',f:65,f2:40,d:.16,v:.18});T({t:.2,type:'sine',f:60,f2:38,d:.14,v:.12})},
 die(){tinkle(14,1.4,0,.016);N({t:.4,d:2,v:.04,a:.3,q:['bandpass',1500,0,1],rev:.3});N({d:1.8,v:.4,q:['lowpass',2000,60],rev:.5,dst:true});T({type:'sine',f:90,f2:22,d:1.6,v:.35});T({type:'sawtooth',f:400,f2:30,d:1.4,v:.06,q:['lowpass',1200,100],dst:true});for(let i=0;i<14;i++)N({t:.1+Math.random()*1.2,d:.03,v:.05,q:['highpass',2500],pan:rnd(-.8,.8)})},
 eshot(x,z){if(!ok('es',60))return;const v=att(z);T({type:'square',f:950,f2:260,d:.11,v:.025*v,pan:P(x),q:['lowpass',3000]})},
 shell(x,z){const v=att(z);T({type:'sine',f:110,f2:50,d:.2,v:.16*v});N({d:.15,v:.08*v,q:['lowpass',800],pan:P(x)})},
 warp(x,z){if(!ok('wp',70))return;const v=att(z),p=P(x);T({type:'sine',f:240,f2:1600,d:.38,v:.03*v,pan:p,rev:.4,vib:[18,30]});N({d:.35,v:.03*v,q:['bandpass',400,4000,4],pan:p})},
 land(x,z){const v=att(z);T({type:'sine',f:90,f2:32,d:.32,v:.25*v});N({d:.22,v:.12*v,q:['lowpass',700],pan:P(x)})},
 jam(){T({type:'square',f:140,f2:90,d:.06,v:.05});N({d:.04,v:.08,q:['highpass',3000]});N({t:.07,d:.05,v:.05,q:['bandpass',1200,0,4]});MT({t:.02,f:900,d:.12,v:.02,rat:[1,2.2]});N({t:.1,d:.35,v:.03,a:.05,q:['highpass',2000,600]})},
 breakW(){tinkle(10,.8,0,.015);N({d:.5,v:.25,q:['bandpass',1800,500,1.2],dst:true});T({type:'sawtooth',f:320,f2:55,d:.45,v:.1,dst:true});[0,.09,.21].forEach((t,i)=>T({t,type:'triangle',f:rnd(1200,2200),d:.25,v:.04,rev:.3}))},
 tread(){/* 5.3.0: lo spostamento di lato lo racconta engine() (skid) */},
 backfire(){T({type:'sine',f:140,f2:45,d:.12,v:.15});N({d:.06,v:.12,q:['lowpass',1500],dst:true})},
 select(i){T({type:'square',f:mf(72+i*2),d:.04,v:.03,q:['lowpass',4000]});N({t:.03,d:.05,v:.06,q:['bandpass',1800,0,3]});T({t:.06,type:'triangle',f:mf(84+i*2),d:.08,v:.03})},
 ui(){T({type:'square',f:1180,d:.03,v:.02,q:['lowpass',5000]})},
 tab(){T({type:'triangle',f:700,f2:1050,d:.06,v:.035})},
 /* acquisto: l'essenza versata nell'alambicco (soffio che scende, bolle, nota di vetro) */
 buy(){N({d:.5,a:.05,v:.04,q:['bandpass',2600,700,2]});T({type:'sine',f:mf(81),f2:mf(69),d:.4,v:.04,rev:.4});for(let k=0;k<5;k++)T({t:.08+k*.06,type:'sine',f:rnd(500,900),f2:rnd(1000,1500),d:.07,v:.022});T({t:.4,type:'triangle',f:mf(76),d:.35,v:.03,rev:.5})},
 deny(){T({type:'square',f:150,d:.16,v:.05,q:['lowpass',1200]});T({type:'square',f:142,d:.16,v:.04,q:['lowpass',1200]})},
 repair(i){for(let k=0;k<5;k++)N({t:i*.16+k*.07,d:.025,v:.06,q:['bandpass',rnd(2500,3500),0,6]});MT({t:i*.16+.32,f:rnd(600,800),d:.3,v:.025,rev:.2});T({t:i*.16+.38,type:'triangle',f:mf(88+i*2),d:.3,v:.035,rev:.3})},
 toast(type){const m=type==='good'?[84,91]:type==='bad'?[76,69]:type==='warn'?[79,79]:[84,88];T({type:'square',f:mf(m[0]),d:.05,v:.018,q:['lowpass',5000]});T({t:.06,type:'square',f:mf(m[1]),d:.08,v:.018,q:['lowpass',5000]})},
 blip(){if(!ok('bl',45))return;T({type:'square',f:rnd(380,760),d:.045,v:.04,q:['bandpass',rnd(900,2200),0,2]})},
 /* conto alla rovescia: gocce morbide e basse di volume (richiesta utente) */
 count(n){T({type:'sine',f:n?mf(67+(3-n)*2):mf(74),d:n?.11:.32,v:n?.016:.02,a:.012,q:['lowpass',1400],rev:.25});if(!n)T({type:'sine',f:mf(81),d:.36,v:.009,a:.03,q:['lowpass',1600],rev:.35})},
 rev(){/* si rimette in moto: soffio che si apre, senza tromba */N({d:.5,v:.07,a:.09,q:['bandpass',380,1150,.8]});T({type:'triangle',f:72,f2:150,d:.42,a:.05,v:.06,q:['lowpass',420,800]})},
 gate(){tinkle(6,.4,.6,.014);T({type:'sine',f:300,f2:1800,d:.4,v:.05,rev:.4});N({d:.3,v:.05,q:['bandpass',800,5000,3]});T({t:.1,type:'square',f:mf(84),d:.2,v:.02,rev:.3})},
 branch(){N({d:.9,v:.1,a:.2,q:['bandpass',300,4000,1.5],rev:.4});[0,4,7,11].forEach((s,i)=>T({t:.1+i*.07,type:'triangle',f:mf(76+s),d:.5,v:.03,rev:.5}))},
 arena(){T({type:'sawtooth',f:440,d:.9,v:.05,vib:[2.2,120],q:['lowpass',2500]});T({type:'sine',f:55,f2:40,d:1.6,v:.25,rev:.5});N({d:1.4,v:.07,q:['highpass',3000],rev:.5})},
 wave(){T({type:'sawtooth',f:mf(57),d:.35,v:.04,q:['lowpass',1800]});T({t:.18,type:'sawtooth',f:mf(64),d:.5,v:.045,q:['lowpass',2200],rev:.3})},
 arenaClear(){[0,4,7,12,7,12,16].forEach((s,i)=>T({t:i*.09,type:'square',f:mf(72+s),d:.25,v:.035,q:['lowpass',5000],rev:.25,dl:.2}))},
 firework(x){const p=P(x);T({type:'sine',f:600,f2:1800,d:.5,v:.015,pan:p});N({t:.55,d:.35,v:.12,q:['lowpass',3000,300],pan:p,rev:.5});for(let i=0;i<10;i++)N({t:.6+Math.random()*.7,d:.02,v:.035,q:['highpass',4000],pan:p+rnd(-.3,.3)})},
 lvup(){[0,4,7,11,14].forEach((s,i)=>T({t:i*.06,type:'triangle',f:mf(79+s),d:.3,v:.04,rev:.35}))},
 armor(){T({type:'sawtooth',f:220,f2:880,d:.6,v:.03,q:['lowpass',800,6000],rev:.4});[0,7,12].forEach((s,i)=>T({t:.25+i*.08,type:'triangle',f:mf(84+s),d:.4,v:.03,rev:.4}))},
 unlock(){[0,4,7,12,16,19,24].forEach((s,i)=>T({t:i*.07,type:'square',f:mf(67+s),d:.4,v:.03,q:['lowpass',5000],rev:.35,dl:.2}));T({type:'sine',f:55,d:1.5,v:.15,rev:.5})},
 planet(){T({type:'sine',f:mf(64),f2:mf(76),d:.4,v:.04,rev:.4})},
 shipLand(){S.hiss();[0,.1,.2,.3].forEach(t=>MT({t:t+.05,f:rnd(200,300),d:.25,v:.02,rat:[1,2.4]}));T({type:'sine',f:80,f2:28,d:.6,v:.3});N({d:.5,v:.18,q:['lowpass',900,150],rev:.3});T({t:.25,type:'triangle',f:mf(76),d:.2,v:.03});T({t:.35,type:'triangle',f:mf(83),d:.3,v:.03,rev:.3})},
 mercHappy(){[0,7,12].forEach((s,i)=>T({t:i*.05,type:'square',f:mf(84+s),d:.1,v:.02,q:['bandpass',1800,0,1.5]}))},
 intro(){kPlay('land',{v:.8})},
 drone(i){T({type:'sine',f:500+i*80,f2:1400,d:.25,v:.03,rev:.2});N({d:.2,v:.04,q:['bandpass',1500,4000,3]})},
 over(){[7,4,0,-5].forEach((s,i)=>T({t:i*.22,type:'triangle',f:mf(69+s),d:.5,v:.05,rev:.4,dl:.2}))},
 record(){[0,4,7,12].forEach((s,i)=>T({t:.9+i*.1,type:'square',f:mf(79+s),d:.3,v:.03,rev:.3}))},
 thunder(){N({d:2.2,v:.18,a:.05,q:['lowpass',500,80],rev:.6});T({type:'sine',f:50,f2:30,d:1.8,v:.15})},
 walls(up){N({d:1.2,v:.1,a:.1,q:['lowpass',up?160:120,up?260:80,1.5],rev:.3});for(let i=0;i<6;i++)MT({t:.08+i*.09,f:rnd(160,260),d:.3,v:.02,pan:i%2?.7:-.7,rat:[1,2.2,3.7]})},
 fall(x){T({type:'sine',f:2200,f2:500,d:.6,v:.018,pan:P(x)})},
 coinBounce(){if(!ok('cb',70))return;MT({f:rnd(2600,3400),d:.1,v:.008,rat:[1,2.7]})},
 droneBack(){T({type:'sine',f:1400,f2:500,d:.25,v:.025});N({d:.15,v:.03,q:['bandpass',3000,800,3]})},
 shopBell(){[88,84].forEach((m,i)=>MT({t:i*.28,f:mf(m),d:1.1,v:.03,rev:.4,rat:[1,2.01,3.02,4.2]}))},
 pause(on){N({d:.3,v:.05,a:.03,q:['bandpass',on?2000:400,on?400:2000,2]});T({type:'triangle',f:on?600:400,f2:on?400:600,d:.15,v:.03})},
 danger(x){if(!ok('dg',400))return;const p=P(x);T({type:'square',f:mf(86),d:.06,v:.025,pan:p,q:['lowpass',4000]});T({t:.08,type:'square',f:mf(86),d:.06,v:.025,pan:p,q:['lowpass',4000]})},
 whoosh(x,type){if(!ok('wh',90))return;const p=P(x),big=type==='corazzato'||type==='bombarda';N({d:.45,v:big?.07:.05,a:.12,q:['bandpass',big?500:1400,big?160:350,2],pan:p,rev:.1});if(type==='scarabeo')N({d:.35,v:.03,q:['bandpass',220,0,6],pan:p,a:.05})},
 whizz(x,ex){if(!ok('wz',70))return;const p=P(x);if(ex)T({type:'sine',f:900,f2:300,d:.35,v:.03,pan:p});else{T({type:'sawtooth',f:2600,f2:700,d:.16,v:.032,pan:p,q:['bandpass',2000,0,2]});N({d:.12,v:.03,q:['bandpass',3500,1500,3],pan:p})}},
 idle(type,x,z){const v=att(z)*.9,p=P(x);if(IDLEX[type]){IDLEX[type](p,v);return}
  if(type==='scarabeo'){if(!ok('ib1',260))return;for(let i=0;i<5;i++)N({t:i*.03,d:.025,v:.12*v,q:['bandpass',rnd(180,260),0,3],pan:p})}
  else if(type==='sciame'){if(!ok('ib2',300))return;T({type:'sine',f:rnd(2400,3200),f2:rnd(3400,4200),d:.07,v:.012*v,pan:p})}
  else if(type==='corazzato'){if(!ok('ib3',380))return;for(let i=0;i<3;i++)MT({t:i*.08,f:rnd(220,320),d:.08,v:.015*v,pan:p,rat:[1,2.3]});N({d:.3,v:.03*v,q:['lowpass',180],pan:p})}
  else if(type==='bombarda'){if(!ok('ib4',300))return;N({d:.3,v:.03*v,q:['bandpass',140,0,4],pan:p,a:.05})}
  else if(type==='torretta'){if(!ok('ib5',500))return;T({type:'sawtooth',f:rnd(300,500),f2:rnd(500,700),d:.15,v:.008*v,pan:p,q:['lowpass',1500]})}},
 hop(){T({type:'sine',f:180,f2:420,d:.12,v:.03});T({t:.24,type:'sine',f:120,f2:60,d:.1,v:.06});N({t:.24,d:.05,v:.04,q:['lowpass',800]})},
 alarm(){T({type:'square',f:mf(81),d:.08,v:.012,q:['lowpass',3000]});T({t:.1,type:'square',f:mf(77),d:.08,v:.012,q:['lowpass',3000]})},
 shipLift(){N({d:2.4,v:.14,a:.6,q:['lowpass',300,3000],rev:.3});T({type:'sawtooth',f:60,f2:260,d:2.2,v:.04,a:.5,q:['lowpass',500,2000]});N({d:.4,v:.08,q:['highpass',3000,800]})},
 hiss(){N({d:.7,v:.07,a:.02,q:['highpass',3500,1200],rev:.2})},
 servo(){if(!ok('sv2',300))return;T({type:'sawtooth',f:180,f2:420,d:.18,v:.01,q:['bandpass',900,0,3]})},
 gateHum(level){},
 shieldUp(){FM({f:300,f2:1200,d:.5,v:.035,ratio:1.5,idx:3,rev:.4});T({t:.3,type:'sine',f:mf(88),d:.6,v:.02,rev:.5})},
 bossPlate(pl,x,last){const f=[420,1200,260,190,680][pl]||420,p=Math.max(-.7,Math.min(.7,x/6));N({d:last?.24:.12,v:last?.11:.065,q:['bandpass',f*2.7,f*.8,1.7],pan:p,rev:.16});FM({f,f2:f*.32,d:last?.32:.17,v:.04,ratio:pl===1?2.1:1.4,idx:3,idx2:.2,pan:p,rev:.2});if(last){T({type:'sine',f:105,f2:48,d:.3,v:.095,pan:p});T({t:.08,type:'triangle',f:mf(76),f2:mf(69),d:.21,v:.022,pan:p,rev:.3})}},
 debris(x,n){tinkle(n||6,.7,P(x),.01)},
 evo:{
  start(){N({d:2.4,v:.08,a:1.8,q:['bandpass',300,4500,2],qt:2.3,rev:.4});T({type:'sawtooth',f:110,f2:440,ft:2.3,d:2.4,v:.025,a:1.5,q:['lowpass',800,3000],rev:.3})},
  scan(){T({type:'sine',f:2200,d:.03,v:.015})},
  clank(i){MT({f:rnd(380,700),d:.4,v:.035,rev:.35});N({d:.05,v:.05,q:['bandpass',2000,0,3]});T({type:'sawtooth',f:rnd(200,300),f2:rnd(500,800),d:.15,v:.01,q:['bandpass',900,0,3]})},
  charge(){T({type:'sawtooth',f:80,f2:900,d:.9,v:.04,q:['lowpass',400,5000],a:.3});FM({f:120,f2:1200,d:.9,v:.025,ratio:1.5,idx:6,idx2:1,a:.4});N({d:.9,v:.04,a:.7,q:['bandpass',500,6000,4]})},
  boom(){N({d:2,v:.35,q:['lowpass',4000,80],rev:.6});T({type:'sine',f:70,f2:25,d:1.6,v:.35});T({type:'square',f:mf(48),d:1.4,v:.03,rev:.6});T({type:'square',f:mf(55),d:1.4,v:.025,rev:.6})},
  part(j){T({type:'square',f:mf(76+j*2),d:.08,v:.022,q:['lowpass',5000]});N({d:.03,v:.04,q:['highpass',4000]});MT({f:rnd(900,1300),d:.2,v:.015,rat:[1,2.3]});T({t:.04,type:'sine',f:120,f2:70,d:.06,v:.05})},
  pop(j){T({type:'triangle',f:mf(88+j*2),d:.25,v:.04,rev:.4});tinkle(3,.15,0,.012);FM({f:mf(76+j*2),d:.2,v:.02,ratio:2,idx:4,rev:.3})},
  lock(){T({type:'sine',f:mf(93),d:.12,v:.025,rev:.4});T({t:.06,type:'sine',f:mf(100),d:.3,v:.02,rev:.5});N({d:.04,v:.04,q:['highpass',5000]});MT({t:.02,f:mf(81),d:.5,v:.018,rev:.4,rat:[1,2.76,5.4]})},
  beat(k){T({type:'sine',f:72+30*k,f2:38,d:.16,v:.09+.08*k});N({d:.05,v:.03+.04*k,q:['lowpass',500+900*k]})},
  ghost(j){N({d:.32,v:.03,a:.16,q:['bandpass',4200+j*300,1800,6],rev:.3});FM({f:mf(84+j*2),d:.35,v:.012,ratio:3.01,idx:2,a:.1,rev:.5})},
  glint(){T({type:'sine',f:mf(98),f2:mf(105),d:.4,v:.014,rev:.6});tinkle(4,.3,0,.007)},
  milestone(L){const r=L>=10?[0,7,12,16,19,24]:[0,7,12,16];r.forEach((s,i)=>MT({t:.12+i*.07,f:mf(64+s),d:1.6,v:.022,rev:.6,rat:[1,2.01,3.98]}));T({t:.1,type:'sawtooth',f:mf(40),d:1.8,v:.03,a:.05,q:['lowpass',900,200],rev:.5})},
  done(){[0,4,7,12,16].forEach((s,i)=>T({t:i*.08,type:'square',f:mf(72+s),d:.5,v:.035,q:['lowpass',5000],rev:.35,dl:.25}));T({t:.4,type:'triangle',f:mf(96),d:1,v:.03,rev:.5})}
 }
};
/* ================= REGIA DEL SUONO (7.6.0, richiesta utente: "sound design di altissimo livello", con lo screen di un montaggio a decine di clip corte) =================
   Ogni movimento importante ha una partitura: tanti strati corti, ognuno al suo istante, che si spostano nello spazio insieme a cio' che si vede.
   Ordine di ogni gesto: risucchio che lo annuncia, scatto, corpo, dettaglio del materiale, coda. Niente note, niente melodie, niente campane.
   FLM[nome] = [[secondi, strato, volume, velocita', x da, x a, velocita' finale], ...]; '@' = materiale del pianeta p. x da -5 (sinistra) a 5.
   film(nome,{v,x,p,k,tag}); filmStop(tag) sfuma cio' che resta. Con risparmio batteria saltano i dettagli sotto .2. */
/* '@' = di che cosa e' fatto, '&' = che voce ha chi abita quel pianeta */
const FMT=['l_ru','l_cr','l_wd','l_em','l_wt'],FMW=['l_mc','l_gl','l_br','l_gw','l_ch'],FON=[];
const px=x=>clamp((x||0)/5,-1,1)*.85;
function strat(n,at,v,r,x0,x1,r1,tag){const K=KIT.b[n]&&KIT.b[n].length?KIT.b[n]:[kBake(n)],b=K[Math.random()*K.length|0],s=ctx.createBufferSource(),g=ctx.createGain(),rr=(r||1)*rnd(.965,1.035),d=b.duration/((r||1)+(r1||r||1))*2;
 s.buffer=b;s.playbackRate.setValueAtTime(rr,at);if(r1)s.playbackRate.linearRampToValueAtTime(r1,at+d);g.gain.value=v;s.connect(g);let out=g;
 if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.setValueAtTime(px(x0),at);if(x1!=null&&x1!==x0)p.pan.linearRampToValueAtTime(px(x1),at+d);g.connect(p);out=p}
 out.connect(busS);const w=KR[n][4]*(ECO?.5:1);if(w>.05){const q=G(w*1.25);out.connect(q);q.connect(revS)}
 const o={s,g,tag,at};FON.push(o);s.onended=()=>{const i=FON.indexOf(o);if(i>=0)FON.splice(i,1);try{out.disconnect();g.disconnect()}catch(e){}};s.start(at)}
function film(name,o){const F=FLM[name];if(!F||!ready||!prefs.sv||ctx.state!=='running')return false;o=o||{};const t0=ctx.currentTime+.012+(o.t||0),k=o.k||1,Q=o.q||1,V=(o.v==null?1:o.v)*.95*(FVL[name]||1),X=o.x||0,mx=ECO?16:34;
 const few=o.tag==='morte'&&FON.length>18;let c=0;/* tanti mostri insieme: di ogni morte restano i due strati principali, cosi' le mosse dei boss si sentono sempre */
 for(const [t,l,v,r,x0,x1,r1] of F){if(few&&c++>1)break;if(ECO&&v<.2)continue;if(FON.length>=mx&&v<.4&&!/^boss/.test(o.tag||''))continue;if(FON.length>mx+10)break;strat(l==='@'?FMT[clamp(o.p|0,0,4)]:l==='&'?FMW[clamp(o.p|0,0,4)]:'l_'+l,t0+t*k,v*V,(r||1)*Q,(x0||0)+X,x1==null?null:x1+X,r1?r1*Q:null,o.tag||name)}
 if(o.d)duckM(o.d,.6);return true}
function filmStop(tag,f){if(!ctx)return;const t=ctx.currentTime;f=f||.12;for(const o of FON)if(o.tag===tag){o.g.gain.cancelScheduledValues(t);if(o.at>t+.02){try{o.s.stop(t)}catch(e){}}else{o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+f);try{o.s.stop(t+f+.02)}catch(e){}}}}
function duckM(k,d){const g=mDuck.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(k,t+.08);g.linearRampToValueAtTime(1,t+d+.5)}
/* ritocco di volume per scena, misurato con tools/rev/film.py (forza = quanto pesa rispetto a un colpo di blaster) */
const FVL={b0_charge:1.5,b1_charge:1.7,b1_shot:2.3,b1_call:2.1,b3_charge:1.5,b3_shot:1.1,b3_call:1.5,b4_charge:1.6,b4_shot:1.5,b4_call:1.4,a_warn:2.4,a_wfThud:0.85,a_wfGrind:1.8,a_wfSettle:1.2,a_wfDrill:1.1,a_wfEye:1.4,a_wfVent:1.3,a_wfSaw:1.4,a_niCall:1.4,a_niForm:1.9,a_niShard:1.6,a_cdClaw:1.4,a_dsSlam:0.85,a_dsPull:1.3,a_dsEye:1.2,a_vrHush:1.4,a_vrRattle:2.2,a_vrBow:1.1,a_vsLull:1.7,a_vsFall:1.1,a_vsClap:0.85,a_vsStars:1.2,a_vsCall:1.2,a_vsNext:1.8,a_vsEye:1.1,x_mantisJump:1.9,x_burrow:1.9,x_phoenixCry:1.5,x_ghostOut:1.2,x_ghostIn:1.6,x_crystalBreak:1.4,x_shatter:1.7,d_scarabeo:1.4,d_sciame:1.6,d_mantide:1.3,d_piccolo:1.4,scudo1:1.1,a_vsImpact:0.9,muore:0.9,tap:1.9,tab:1.6,sel:1.6,tick:1.6,slider:1.6,toast:1.6,bad:1.5,good:1.4,hub:1.4,ar:1.6,bx:1.8,op:1.6,card:1.7,close:1.5,pan0:1.5,pan1:1.4,bivio:1.4,fly1:1.7,santuario:1.9,pass:1.5,gate:1.5,cade:1.5,shipU:1.3,evB:.8,patto:.7,evO:1.4,evG:1.6,evH:1.6};
const FLM={
 /* ---- interfaccia: un tocco e' uno scatto piu' un soffio, mai un bip ---- */
 tap:[[0,'tk',.5,1.1],[.012,'pf',.16,1.7]],
 tab:[[0,'tk2',.42,1.35],[.01,'wS',.2,1.3,-1,1.5]],
 sel:[[0,'lk',.42,1.25],[.02,'wS',.22,1.5]],
 deny:[[0,'tk2',.5,.72],[.07,'tk2',.42,.6],[0,'th',.22,1.3]],
 good:[[0,'wR',.2,2.2],[.2,'lk',.4,1.1],[.21,'pf',.3,1.1],[.24,'sh',.4,1.1],[.3,'tk',.25,1.5]],
 toast:[[0,'wS',.2,1.1,-2,0],[.05,'tk2',.3,1.5],[.11,'tk',.25,1.4]],
 bad:[[0,'wS',.2,.8,2,0],[.05,'tk2',.36,.95],[.13,'tk2',.36,.75]],
 pause1:[[0,'wM',.36,.8,2,-2,.45],[.1,'lk',.36,.8],[.12,'sub',.26,1.1]],
 pause0:[[0,'lk',.34,1.1],[.02,'wR',.3,1.7],[.3,'pf',.3,1.1]],
 tick:[[0,'tk',.24,1.3]],
 slider:[[0,'tk',.2,1.5]],
 rot:[[0,'sv',.13,1.1],[.05,'tk',.12,.9]],
 pan1:[[0,'lk',.4,1],[.01,'wM',.36,1.2,4,1],[.08,'sv',.22,1.2,4,2],[.2,'tk2',.32,1.05,2],[.24,'pf',.26,1.1,2],[.27,'tk',.18,1.2,3],[.32,'tk',.15,1.3,3],[.37,'tk',.12,1.4,3]],
 pan0:[[0,'wM',.32,1.3,1,4],[.2,'lk',.36,.9,4],[.22,'pf',.2,1,4]],
 /* ---- home ---- */
 boot:[[0,'wL',.42,1.1,-3,2],[0,'sub',.36,1],[.04,'sv',.22,.9,-2,2],[.12,'wS',.24,.9,-3,0],[.24,'tk2',.26,1,-1],[.32,'wS',.2,1.1,-3],[.36,'wS',.2,1.2,0],[.4,'wS',.2,1.3,3],[.42,'tk',.22,1,-3],[.46,'tk',.22,1.08,0],[.5,'tk',.22,1.16,3],[.44,'wM',.28,1.1,-3,3],[.56,'sh',.34,1],[.6,'th',.4,1.05],[.62,'lk',.34,1],[.66,'pf',.26,.9],[.72,'gr',.14,1]],
 hub:[[0,'wM',.3,1.1,2,-1],[.1,'tk2',.26,1.1],[.16,'pf',.2,1.1]],
 ha:[[0,'lk',.3,.95],[.02,'sv',.3,.8],[.1,'wM',.24,.9,-2,2],[.28,'lk',.34,.85],[.3,'hs',.16,1.3,2]],
 ar:[[0,'lk',.32,1.1],[.03,'wd',.2,1.2,-2,2],[.1,'wM',.22,1.1],[.3,'tk2',.24,1.1]],
 bx:[[0,'wS',.28,.8,-2,2],[.05,'cl',.22,1.2],[.14,'br',.14,1.3],[.2,'tk2',.2,1.2]],
 op:[[0,'tk2',.3,1.2],[.05,'wS',.18,1.1]],
 card:[[0,'cl',.22,1.5],[.02,'wS',.24,1.2,-1,1],[.12,'tk2',.24,1.2]],
 close:[[0,'wS',.26,.8,1,-1],[.08,'tk2',.26,.9]],
 weapon:[[0,'sv',.26,1.2],[.02,'wS',.2,1],[.13,'lk',.46,1],[.15,'th',.24,1.4],[.22,'tk',.2,1.2],[.28,'tk',.16,1.35]],
 armor:[[0,'wR',.26,1.2],[.02,'sv',.26,.9],[.36,'th',.4,1.1],[.37,'lk',.4,.85],[.4,'gr',.2,1],[.46,'lk',.26,1.05,-2],[.52,'lk',.22,1.15,2],[.6,'hs',.2,1]],
 whoosh:[[0,'wL',.4,1.2,-3,3],[.1,'air',.24,1]],
 /* ---- mappa stellare: si scende dall'alto, le orbite passano ai lati, i nomi si accendono ---- */
 pl:[[0,'tk2',.34,1.1],[0,'wR',.34,1],[.06,'wL',.42,.9,-4,4],[.46,'sub',.46,1],[.48,'thB',.2,1.2],[.5,'wS',.24,.7,-4,-1],[.58,'wS',.24,.8,4,1],[.66,'wS',.22,.9,-4,-1],[.74,'wS',.2,1,4,1],[.82,'wS',.18,1.1,-4,-1],[.6,'sh',.46,.9],[.8,'br',.2,.8],[1.02,'tk',.2,1,-3],[1.08,'tk',.2,1.08,2],[1.14,'tk',.2,1.16,-1],[1.2,'tk',.2,1.24,3],[1.26,'tk',.2,1.32,0],[1.3,'pf',.22,1.1],[1.2,'hm',.16,1]],
 planet:[[0,'wM',.4,1,-4,3],[.05,'wL',.22,1.3,-3,2],[.16,'sub',.26,1.2],[.24,'@',.5,1,1],[.3,'pf',.24,1],[.34,'tk',.2,1.1,-2],[.4,'tk',.2,1.2,2],[.46,'tk',.2,1.3,-2],[.52,'lk',.26,1.3,2],[.56,'sh',.24,1.1]],
 /* ---- decollo e volo: tempi di GXW ---- */
 fly0:[[0,'lk',.42,.9],[.03,'sv',.32,.8,-1],[.05,'hs',.26,1,-2],[.09,'hs',.24,1.1,2],[.14,'hm',.3,1],[.18,'wR',.5,1],[.2,'em',.24,1.1],[.3,'gr',.22,1.2],[.36,'ru',.16,1.2],[.72,'thB',.62,1],[.74,'th',.5,.9],[.74,'wL',.6,1.3,0,3,.8],[.78,'grL',.24,1.1],[.8,'hs',.34,.8,-3,3],[.9,'sh',.3,.9]],
 fly1:[[0,'wL',.42,1,-5,4],[.1,'air',.3,1,-3,3],[.22,'wS',.26,.9,-5,-2],[.34,'wS',.24,1,5,2],[.45,'wM',.36,.9,4,-4],[.5,'cl',.18,1.1],[.62,'wS',.24,1.1,-5,-2],[.74,'wS',.22,1.2,5,2],[.84,'wS',.2,1.3,-5,-1],[.9,'wL',.4,.8,4,-3],[1,'sv',.16,1.1],[1.12,'wS',.22,1.1,5,2],[1.24,'wS',.22,1.2,-5,-2],[1.36,'wM',.3,1.1,-3,4],[1.5,'hm',.22,.8]],
 fly2:[[0,'wR',.5,.9],[0,'sub',.5,.8],[.08,'br',.3,.6],[.14,'@',.3,.8,-2],[.3,'hs',.22,.7,3,-3],[.42,'gr',.2,1]],
 fly3:[[0,'thB',.5,1.1],[0,'wRL',.55,1.15],[.04,'em',.42,1,-3],[.1,'em',.4,.9,3],[.16,'grL',.3,1.2],[.2,'cl',.3,.8,-2,2],[.34,'gr',.26,1.1,3],[.48,'cl',.32,.9,2,-2],[.6,'ru',.24,1.1],[.66,'gr',.3,1.2,-3],[.86,'wR',.4,1.7]],
 /* ---- arrivo sulla strada: tempi di introLand ---- */
 land:[[0,'wL',.44,1.5,2,0,.7],[.04,'hs',.32,1,-2],[.08,'hs',.32,1.1,2],[.16,'cl',.2,1],[.24,'hs',.3,.85,-2],[.28,'hs',.3,.9,2],[.36,'wR',.36,1.25],[.42,'gr',.18,1.2],[.72,'thB',.62,1.1],[.72,'th',.7,1],[.73,'@',.42,1],[.74,'pf',.4,.8],[.75,'sv',.3,.7],[.78,'grL',.32,1],[.86,'tk2',.34,.9,-1.5],[.92,'tk2',.28,1,1.5],[1,'tk2',.2,1.1,-1.5],[1.04,'hs',.24,.7,0],[1.1,'sv',.18,1],[1.2,'gr',.14,.9]],
 /* ---- varchi, luoghi, scelte ---- */
 show:[[0,'wR',.26,1.1],[.42,'th',.4,.9],[.44,'gr',.24,1],[.45,'@',.2,.9],[.5,'tk2',.22,1,-2],[.56,'tk2',.2,1.05,2],[.6,'sh',.26,1],[.62,'hm',.16,1.2]],
 pass:[[0,'wM',.44,1.1,0,0,1.7],[.06,'pf',.4,.9],[.08,'cl',.22,1.3],[.1,'sh',.24,1.1]],
 armeria:[[0,'wL',.36,.9,-2,2],[0,'ru',.4,.8,-3],[.12,'ru',.36,.7,3],[.3,'thB',.5,1.05],[.32,'hs',.26,.9,-3],[.36,'hs',.24,1,3],[.44,'wd',.26,.8,-3],[.52,'tk2',.36,.9,-4],[.6,'tk2',.34,.95,-2],[.68,'tk2',.34,1,2],[.76,'tk2',.34,1.05,4],[.8,'lk',.36,.9],[.84,'gr',.2,1],[.95,'br',.14,.7]],
 santuario:[[0,'wL',.34,1.1,0,0,1.6],[0,'br',.34,1.1],[.1,'cl',.26,.9,-4,-1],[.16,'cl',.26,1,4,1],[.3,'air',.36,1],[.36,'sh',.6,.9],[.5,'cl',.18,1.1,-3,0],[.56,'cl',.18,1.2,3,0],[.6,'pf',.24,1.2],[.7,'br',.2,1.4],[.9,'sh',.4,1.2]],
 patto:[[0,'wRL',.42,.9],[0,'hm',.4,.7],[.1,'br',.4,.55,-3],[.3,'br',.36,.6,3],[.5,'kn',.3,.7],[1.36,'thB',.5,.8],[1.38,'sub',.5,.8],[1.4,'em',.34,.8],[1.5,'ru',.24,.6,-2],[1.6,'br',.3,.5]],
 premio:[[0,'wR',.3,1],[.1,'sv',.24,.8],[.46,'th',.42,1],[.48,'lk',.34,1],[.5,'sh',.44,1],[.52,'pf',.24,1],[.6,'tk',.2,1.2,-2],[.66,'tk',.2,1.3,2]],
 bivio:[[0,'wM',.34,.8,-3,3],[.12,'wd',.3,.9,-2],[.18,'wd',.28,1,2],[.3,'lk',.34,1,-3],[.36,'lk',.34,1.06,3],[.4,'wS',.2,1,-4,-2],[.44,'wS',.2,1.1,4,2]],
 ramo:[[0,'lk',.4,1],[.02,'wR',.36,1.3],[.3,'th',.44,.8],[.32,'wL',.46,.8,-3,3],[.4,'grL',.34,.8],[.42,'@',.4,.8],[.6,'wM',.3,.8,3,-3],[.9,'gr',.2,.9]],
 take:[[0,'lk',.4,1.2],[0,'wR',.34,2],[.2,'th',.34,1.4],[.21,'pf',.36,1.1],[.23,'sh',.5,1],[.26,'gr',.18,1.4],[.3,'wS',.2,1.4],[.36,'tk',.22,1.3],[.42,'tk',.18,1.5]],
 leave:[[0,'wS',.26,.8,1,-2],[.08,'tk2',.26,.85]],
 buy:[[0,'lk',.38,1],[.04,'bb',.2,1.3,-1],[.08,'bb',.2,1.5,1],[.12,'bb',.18,1.7,-1],[.16,'bb',.16,1.9,1],[.2,'wR',.26,1.9],[.42,'th',.32,1.3],[.43,'pf',.26,1],[.45,'sh',.36,1.1]],
 /* ---- traguardi: la spinta sale, l'aria si apre. Nessun motivetto ---- */
 unlock:[[0,'wR',.42,1],[0,'hm',.24,1.2],[.1,'tk',.2,1,-2],[.2,'tk',.22,1.15,2],[.29,'tk',.24,1.3,-1],[.37,'tk',.26,1.45,1],[.44,'tk',.28,1.6],[.52,'th',.56,1],[.52,'thB',.4,1.1],[.54,'sh',.7,1],[.55,'air',.4,1],[.56,'lk',.36,1.1],[.6,'wM',.3,1.2,-3,3],[.7,'gr',.16,1.3]],
 lvup:[[0,'wR',.32,1.7],[.08,'tk',.2,1.1,-1],[.16,'tk',.22,1.3,1],[.24,'tk',.24,1.5],[.32,'th',.36,1.2],[.33,'pf',.32,1.1],[.35,'sh',.5,1.1],[.38,'wS',.24,1.3,-2,2]],
 clear:[[0,'wL',.4,1,-4,4],[0,'sub',.4,1],[.16,'thB',.42,1],[.3,'grL',.34,.9],[.36,'@',.36,.9,-3],[.46,'@',.3,1,3],[.6,'air',.34,.9],[.7,'pf',.26,.8]],
 fine:[[0,'wL',.5,.8,0,0,.4],[.1,'sub',.5,.9],[.3,'sv',.3,1,-1,1],[.5,'th',.4,.8],[.7,'gr',.26,.8],[1,'br',.3,.7],[1.3,'tk2',.22,.8]],
 record:[[.8,'wR',.36,1.1],[.9,'tk',.2,1,-2],[1,'tk',.22,1.15,2],[1.1,'tk',.24,1.3,-1],[1.2,'tk',.26,1.45,1],[1.3,'th',.46,1.1],[1.31,'sh',.6,1],[1.32,'air',.34,1]],
 gate:[[0,'wM',.4,1.2,0,0,1.8],[.08,'pf',.34,1],[.1,'zp',.2,1.2],[.12,'sh',.4,1.1],[.2,'wL',.26,1.2,-3,3]],
 branch:[[0,'wL',.44,.9,-4,4],[.1,'grL',.26,1],[.2,'@',.3,.9],[.3,'wM',.3,1,3,-3]],
 wall1:[[0,'wRL',.36,1.6],[.1,'ru',.36,.6,-4],[.16,'ru',.36,.62,4],[.7,'thB',.6,.9],[.72,'th',.5,.8,-4],[.75,'th',.5,.82,4],[.76,'grL',.36,.9],[.8,'pf',.36,.6],[.95,'hs',.2,.7]],
 wall0:[[0,'thB',.44,1],[.05,'ru',.4,.7,-4],[.12,'ru',.38,.74,4],[.2,'wL',.4,.8,3,-3],[.4,'grL',.4,.8],[1,'pf',.3,.6]],
 shipL:[[0,'wL',.5,1.2,3,0,.6],[0,'hs',.3,.8,2],[.2,'hm',.26,1],[.3,'hs',.3,.9,-2],[.44,'thB',.56,1],[.46,'lk',.36,.8,-1.5],[.5,'lk',.34,.85,1.5],[.52,'grL',.3,1],[.56,'sv',.3,.7],[.66,'tk2',.26,.9],[.74,'hs',.26,.6],[.86,'cl',.2,.9],[1,'wd',.2,1]],
 shipU:[[0,'hs',.36,.8,-2],[.04,'hs',.34,.9,2],[0,'wRL',.44,.9],[.2,'grL',.28,1],[.3,'sv',.24,1],[.9,'wL',.5,1,0,3,1.7],[1.1,'air',.3,1]],
 hop:[[0,'pf',.2,1.3],[.2,'tk2',.22,.9],[.21,'th',.16,1.5]],
 /* ---- cio' che cade dall'alto: si sente arrivare ---- */
 cade:[[0,'wL',.3,1.9,0,0,1.1],[.16,'wM',.34,1.6,0,0,.8],[.3,'@',.16,1.3],[.4,'wR',.34,1.75]],
 /* ---- evoluzione dell'arma ---- */
 ev0:[[0,'sub',.4,1],[0,'wRL',.36,.58],[.2,'hm',.3,1],[.5,'wS',.18,.8,-4,0],[.8,'wS',.18,.9,4,0],[1.1,'wS',.2,1,-4,0],[1.35,'wS',.2,1.1,4,0],[1.55,'wS',.22,1.2,-4,0],[1.7,'wS',.22,1.3,4,0]],
 evK:[[0,'lk',.46,.9],[.01,'th',.32,1.2],[.03,'gr',.18,1.2],[.05,'hs',.14,1.4]],
 evC:[[0,'wRL',.5,1.4],[0,'hm',.4,1.4],[.2,'em',.22,1.3],[.4,'gr',.2,1.3],[.6,'cl',.2,1.5]],
 evB:[[0,'thB',.9,.9],[0,'th',.6,.8],[.01,'sub',.6,.9],[.02,'wL',.56,1.3,0,0,.6],[.04,'grL',.5,1],[.06,'sh',.6,.9],[.08,'air',.44,.9],[.3,'pf',.3,.6]],
 evP:[[0,'wS',.24,1.2,-3,0],[.1,'lk',.4,1.1],[.11,'th',.2,1.5],[.14,'tk',.18,1.4]],
 evO:[[0,'pf',.3,1.3],[.01,'sh',.34,1.3],[.03,'tk',.2,1.5]],
 evL:[[0,'lk',.44,1.2],[.02,'sh',.24,1.3]],
 evD:[[0,'wR',.34,1.5],[.34,'th',.5,1.1],[.35,'lk',.4,1],[.36,'sh',.7,.9],[.38,'air',.4,1],[.42,'wM',.26,1.1,-3,3],[.5,'tk',.2,1.2,-1],[.57,'tk',.2,1.35,1],[.64,'tk',.2,1.5]],
 evM:[[0,'thB',.6,.8],[.1,'wL',.44,.8,-4,4],[.2,'sh',.7,.8],[.4,'grL',.3,.8],[.6,'air',.36,.8]],
 evG:[[0,'wS',.18,1.4,-2,2],[.05,'sh',.16,1.4]],
 evH:[[0,'cl',.16,1.5,-3,1]],
 /* ---- colpi nemici: materiale di chi li lancia ---- */
 e_bullone:[[0,'lk',.46,.9],[.01,'th',.34,1.3],[.03,'wS',.26,1]],e_lock:[[0,'tk',.34,1.2],[.12,'tk',.34,1.2]],e_tracciante:[[0,'zp',.42,1.3],[.01,'tk',.24,1.4]],
 e_colata:[[0,'pf',.5,.8],[.02,'em',.38,1.1],[.05,'bb',.26,.6]],e_zanna:[[0,'cr',.46,1.2],[.02,'wS',.28,1]],e_fiocco:[[0,'wS',.32,1.3],[.01,'sh',.4,1.2]],e_split:[[0,'cr',.32,1.5]],
 e_aurora:[[0,'cl',.4,1.1],[.02,'air',.34,1.2]],e_seme:[[0,'tk2',.6,1],[.02,'wd',.18,1.4]],e_bounce:[[0,'tk2',.4,.8]],e_aculeo:[[0,'wS',.38,1.6],[0,'tk',.26,1.2]],e_bolla:[[0,'bb',.44,.9],[.02,'pf',.34,1.1]],
 e_masso:[[0,'th',.5,.9],[.02,'gr',.38,.9],[.04,'wM',.28,.8]],e_lapillo:[[0,'hs',.34,1.3],[.03,'em',.34,1.2]],e_cenere:[[0,'pf',.5,.6],[.03,'br',.2,.9]],e_meteora:[[0,'th',.46,.8],[.01,'wL',.4,1.3],[.04,'em',.4,.9]],
 e_gravita:[[0,'wR',.4,.7],[0,'sub',.4,1]],e_rifrazione:[[0,'zp',.32,1.6],[.01,'sh',.22,1.3]],e_ricochet:[[0,'zp',.32,1.9],[0,'tk',.28,1.3]],e_ombra:[[0,'br',.36,.9],[.03,'cl',.26,1]],e_lamento:[[0,'br',.44,1.4]],
 e_scheggia:[[0,'cr',.28,1.8]],e_linfa:[[0,'bb',.42,1.1],[.02,'pf',.24,1.2]],e_pungiglione:[[0,'wS',.32,1.8],[0,'tk',.22,1.5]],e_grandine:[[0,'cr',.28,1.6]],e_sporamadre:[[0,'pf',.44,.9],[.02,'cl',.18,1.3]],
 e_fuocodrago:[[0,'pf',.46,.7],[.01,'em',.4,.9]],e_frammento:[[0,'wR',.28,1.7],[.3,'tk2',.24,1.3]],e_abisso:[[0,'sub',.5,.9],[.02,'wM',.28,.7]],e_grido:[[0,'br',.44,1.6],[.02,'em',.26,1.2]],e_nota:[[0,'tk2',.38,1.4]],
 e_lacrima:[[0,'bb',.36,1.5],[.02,'sh',.2,1.3]],e_baccello:[[0,'tk2',.46,1.1],[.02,'wd',.26,1.2]],e_inchiostro:[[0,'bb',.4,.6],[.01,'pf',.38,.8]],e_ferraglia:[[0,'th',.36,1.4],[.01,'ru',.28,1.6]],e_gemma:[[0,'cr',.28,1.4],[.01,'air',.18,1.3]],e_knock:[[0,'th',.46,1]],e_zone:[[0,'wM',.32,1]],
 /* ---- volo corto: stesso pianeta di un attimo prima (7.7.0) ---- */
 corto:[[0,'lk',.4,1],[.02,'hs',.28,1.1,-2],[.04,'hs',.26,1.2,2],[.06,'wR',.46,1.4],[.42,'thB',.56,1.1],[.43,'wL',.56,1.7,0,3,1],[.5,'wS',.24,1.1,-5,-2],[.58,'wS',.24,1.2,5,2],[.66,'wM',.36,1.2,4,-4],[.74,'wS',.22,1.3,-5,-1],[.84,'wS',.22,1.4,5,1],[1.03,'wR',.42,1.1],[1.2,'@',.28,.9,-2],[1.53,'thB',.42,1.2],[1.53,'wRL',.5,1.5],[1.56,'em',.4,1.1,-3],[1.6,'em',.36,1,3],[1.68,'grL',.26,1.3],[1.76,'cl',.28,1,-2,2],[1.9,'gr',.26,1.2,3]],
 /* ================= BOSS (7.7.0): ognuno una gola sua. 0 Fameterna macchina, 1 Candore vetro, 2 Dilago melma (mai animale), 3 Deriva relitto nel vento (mai drago), 4 Numen aria e coro ================= */
 b0_rise:[[0,'sub',.6,.8],[0,'wRL',.5,.8],[.1,'mc',.5,.7,-2,2],[.3,'gw',.6,.6],[.5,'ru',.4,.6,-3],[.7,'ru',.4,.65,3],[1.4,'thB',.7,.9],[1.42,'grL',.5,.8],[1.5,'hs',.36,.8,-3],[1.6,'hs',.34,.9,3]],
 b0_roar:[[0,'wR',.3,2.2],[.1,'gw',.95,.62],[.12,'sc',.5,.5],[.14,'thB',.5,1],[.16,'mc',.46,1],[.35,'ru',.42,.6,-3],[.55,'ru',.4,.7,3],[.8,'gr',.3,.9],[1,'hs',.3,.7]],
 b0_charge:[[0,'mc',.6,1.1],[0,'wRL',.46,1.3],[.2,'ru',.3,1,-2],[.5,'ru',.36,1.3,2],[.65,'gr',.3,1.2]],
 b0_shot:[[0,'th',.5,1.1],[.01,'ru',.32,1.5],[.02,'wM',.36,1]],
 b0_call:[[0,'gw',.6,.75],[.08,'ru',.34,.8,-2],[.45,'gw',.5,.95],[.5,'mc',.3,1.2]],
 b0_die:[[0,'thB',.95,.9],[.02,'gw',.9,.55,0,0,.3],[.05,'sc',.5,.55,0,0,.25],[.1,'mc',.5,1.2,0,0,.4],[.2,'grL',.5,.9,-3],[.45,'ru',.44,.6,3],[.7,'thB',.6,1,-2],[.9,'ru',.4,.5,-3],[1.15,'thB',.55,.85,2],[1.2,'grL',.5,.8],[1.5,'hs',.34,.7],[1.9,'ru',.3,.45],[2.3,'th',.5,.7],[2.34,'gr',.34,.8],[2.6,'hs',.26,.55],[2.9,'gr',.2,.8]],
 b1_rise:[[0,'ch',.46,1.1],[0,'wRL',.4,.8],[.2,'gl',.5,.8,-3,3],[.6,'cr',.34,1.2,-3],[.9,'cr',.34,1.3,3],[1.4,'thB',.5,1.2],[1.42,'cr',.5,.8],[1.45,'sh',.6,1],[1.5,'air',.44,1]],
 b1_roar:[[0,'wR',.3,2],[.1,'gl',.9,.7],[.12,'ch',.6,1],[.14,'cr',.5,.7,-3],[.2,'cr',.46,.8,3],[.2,'thB',.36,1.2],[.4,'sh',.5,1],[.6,'gl',.4,1]],
 b1_charge:[[0,'wRL',.4,1.4],[0,'gl',.44,1.3],[.2,'cr',.26,1.4,-2],[.4,'cr',.28,1.6,2],[.6,'sh',.44,1.2],[.7,'cr',.3,1.8]],
 b1_shot:[[0,'cr',.46,1.1],[.01,'zp',.3,1.3],[.02,'wS',.3,1]],
 b1_call:[[0,'ch',.44,1.3],[.1,'gl',.4,1.1],[.3,'sh',.4,1.1]],
 b1_die:[[0,'cr',.8,.7],[.01,'thB',.6,1.1],[.05,'gl',.8,.8,0,0,.45],[.2,'cr',.6,.8,-3],[.4,'cr',.6,.9,3],[.5,'sh',.7,.9],[.7,'cr',.5,1,-2],[.9,'cr',.5,.8,2],[1,'ch',.5,.9,0,0,.6],[1.2,'th',.5,.9],[1.3,'sh',.6,.8],[1.6,'cr',.4,1.1,3],[1.9,'cr',.34,1.2,-3],[2.2,'air',.4,.8],[2.5,'cr',.26,1.4],[2.8,'sh',.4,.7]],
 b2_rise:[[0,'wRL',.46,.8],[0,'gu',.6,.7,-2,2],[.3,'wt',.5,.8],[.5,'wd',.3,.7,-3],[.8,'gu',.5,.8,3],[1.3,'fl',.7,.6],[1.32,'th',.6,.8],[1.35,'wt',.5,1.1],[1.4,'wd',.3,.8,3]],
 b2_roar:[[0,'wR',.26,1.8],[.1,'gu',.9,.6],[.1,'br',.8,.55],[.12,'fl',.6,.6],[.15,'thB',.36,1],[.3,'wt',.5,.8],[.45,'wd',.36,.6,-3],[.65,'wd',.34,.7,3],[.8,'gu',.5,.8]],
 b2_charge:[[0,'gu',.5,.9],[0,'wRL',.44,1.3],[.2,'wd',.26,.8,-2],[.4,'gu',.46,1.1],[.6,'wd',.28,1,2]],
 b2_shot:[[0,'fl',.56,1.1],[.02,'bb',.4,.8],[.03,'pf',.3,1]],
 b2_call:[[0,'gu',.56,.8],[.1,'br',.4,.7],[.35,'wd',.26,.8]],
 b2_die:[[0,'fl',.9,.6],[.01,'thB',.6,.9],[.05,'gu',.9,.7,0,0,.4],[.1,'wt',.7,.9,-3],[.3,'fl',.6,.7,3],[.4,'wd',.5,.6,-2],[.7,'fl',.6,.6,-2],[.8,'wt',.6,.8,3],[1.1,'gu',.6,.6],[1.2,'wd',.4,.5,2],[1.5,'fl',.5,.5],[1.6,'br',.5,.5,0,0,.35],[2,'gu',.4,.6],[2.3,'wt',.4,.6],[2.7,'gu',.26,.7]],
 b3_rise:[[0,'wL',.5,.7,-4,4],[0,'wRL',.44,.8],[.2,'br',.5,.45],[.4,'kn',.34,.7,-2],[.7,'cl',.4,.6,-3],[.95,'cl',.4,.65,3],[1.4,'thB',.6,.9],[1.42,'em',.4,.8],[1.5,'grL',.4,.8]],
 b3_roar:[[0,'wR',.3,1.8],[.1,'br',.95,.45],[.1,'wL',.7,.8,-3,3],[.14,'thB',.44,.9],[.2,'gl',.4,.45],[.3,'kn',.4,.7],[.4,'cl',.34,.6],[.5,'em',.36,.8],[.8,'ru',.3,.5]],
 b3_charge:[[0,'wRL',.5,1.3],[0,'br',.44,.7],[.2,'kn',.3,1],[.4,'em',.4,1.2],[.6,'cl',.26,1.1]],
 b3_shot:[[0,'pf',.56,.7],[.01,'em',.46,1],[.02,'wM',.36,.8]],
 b3_call:[[0,'wL',.44,.9,3,-3],[.1,'kn',.4,.9],[.3,'br',.4,.6]],
 b3_die:[[0,'thB',.95,.8],[.03,'br',.9,.5,0,0,.3],[.05,'wL',.7,.8,-3,3,.4],[.2,'kn',.5,.8,-2],[.3,'em',.5,.8],[.5,'th',.6,.8,2],[.55,'ru',.4,.5,2],[.9,'thB',.6,.8,-2],[1,'kn',.44,.6,3],[1.2,'grL',.5,.7],[1.5,'em',.4,.7],[1.7,'th',.5,.6],[2,'wL',.4,.5,2,-2,.3],[2.4,'gr',.3,.7],[2.8,'kn',.2,.6]],
 b4_rise:[[0,'ch',.6,.8],[0,'sub',.5,.8],[.3,'wRL',.44,.9],[.5,'ch',.5,1,-3,3],[1.4,'thB',.5,.9],[1.42,'air',.5,.9],[1.45,'sh',.5,.9]],
 b4_roar:[[0,'wR',.34,1.6],[.1,'ch',.95,.7],[.12,'sub',.6,.8],[.14,'thB',.44,.9],[.2,'ch',.6,1.1,-3,3],[.3,'br',.5,.5],[.4,'air',.5,.8],[.5,'cl',.3,.7]],
 b4_charge:[[0,'wRL',.46,1.3],[0,'ch',.5,1.6],[.3,'air',.4,1.1],[.6,'sh',.4,1.2]],
 b4_shot:[[0,'zp',.42,.8],[.01,'pf',.36,1],[.02,'sh',.36,1.1]],
 b4_call:[[0,'ch',.6,1.1],[.2,'cl',.26,.9,-2],[.3,'cl',.24,1,2],[.4,'air',.34,1]],
 b4_die:[[0,'thB',.9,.8],[.02,'ch',.9,1,0,0,.5],[.1,'sh',.7,.9],[.3,'cl',.4,.8,-3],[.5,'ch',.6,.8,-3,3,.4],[.6,'air',.5,.8],[.8,'cl',.36,.7,3],[1,'th',.5,.7],[1.02,'wt',.5,.8],[1.3,'wL',.5,.7,3,-3,.35],[1.6,'sub',.6,.6],[1.8,'ch',.5,.6,0,0,.35],[2.2,'wt',.4,.7],[2.7,'air',.36,.6],[3,'br',.26,.5]],
 fase:[[0,'thB',.7,1],[.3,'wRL',.4,1.6],[.5,'sub',.5,1],[1.1,'th',.5,.9]],
 /* colpo a terra: uno per boss, il materiale lo dice */
 slam:[[0,'wS',.24,.8],[.02,'th',.8,.8],[.02,'thB',.7,1],[.04,'@',.46,.8],[.06,'grL',.4,.9],[.3,'pf',.24,.6]],
 a_warn:[[0,'tk2',.34,1.3],[.12,'tk2',.34,1.3],[.6,'tk2',.32,1.6],[.8,'tk2',.32,1.6]],
 a_bossAlarm:[[0,'wL',.5,.8,-3,3],[0,'sub',.5,1],[0,'th',.5,1],[.32,'th',.5,1.05],[.64,'th',.5,1.1],[.96,'th',.54,1.15],[.05,'pf',.3,.7],[.37,'pf',.3,.75],[.69,'pf',.3,.8],[1.01,'pf',.3,.85],[.9,'wR',.4,1.4]],
 a_bossClear:[[0,'wR',.46,.9],[0,'hm',.26,1.1],[.12,'tk',.22,1,-2],[.24,'tk',.24,1.15,2],[.34,'tk',.26,1.3,-1],[.43,'tk',.28,1.45,1],[.51,'tk',.3,1.6],[.6,'thB',.7,1],[.6,'th',.6,1],[.62,'sh',.8,1],[.64,'air',.5,1],[.66,'wL',.44,1.1,-4,4],[.8,'grL',.3,1],[1.1,'sh',.5,1.2],[1.4,'pf',.2,.8]],
 a_bhOpen:[[0,'lk',.42,.9],[.03,'sv',.3,1.1],[.14,'tk2',.34,1.1],[.18,'hs',.2,1.2]],
 a_bhCharge:[[0,'wRL',.4,1],[0,'hm',.34,1.1],[.3,'gr',.2,1.1],[.6,'mc',.22,1.4]],
 a_bhLock:[[0,'th',.7,1.05],[0,'thB',.44,1.1],[.01,'lk',.46,.85],[.03,'sh',.44,1.1],[.05,'pf',.3,.8],[.12,'hs',.2,1]],
 /* ---- ingresso di Fameterna ---- */
 a_wfRumble:[[0,'sub',.6,.7],[0,'wL',.44,.5],[.1,'grL',.4,.7,-3],[.6,'gw',.32,.42],[.9,'sub',.5,.75],[1,'grL',.44,.8,3],[1.4,'gr',.3,.8]],
 a_wfThud:[[0,'th',.8,.8],[0,'thB',.6,.9],[.03,'gr',.36,.8],[.15,'grL',.24,.9]],
 a_wfSurge:[[0,'wL',.56,.7,-2,2],[0,'grL',.5,.8],[.05,'sub',.44,1],[.3,'ru',.26,.6]],
 a_wfGrind:[[0,'ru',.44,.8],[.03,'gr',.24,.9]],
 a_wfPass:[[0,'wL',.76,1.1,-5,5],[.05,'mc',.4,1.2,-4,4],[.2,'gr',.44,1],[.3,'wM',.44,.8,-3,4],[.4,'grL',.36,1,3]],
 a_wfSettle:[[0,'grL',.4,1.2],[.1,'pf',.3,.6],[.5,'gr',.16,1.1]],
 a_wfClank:[[0,'th',.5,.66],[.01,'lk',.36,.6],[.03,'kn',.3,.6],[.3,'gr',.16,.8]],
 a_wfErupt:[[0,'thB',1,.8],[0,'th',.7,.8],[.02,'wL',.8,.9,0,0,.5],[.03,'grL',.76,.8,-3],[.05,'grL',.7,.9,3],[.05,'sub',.7,.8],[.5,'gr',.44,.8,-2],[.8,'gr',.34,.9,2],[1,'grL',.36,.9]],
 a_wfDrill:[[0,'mc',.7,.9,0,0,1.9],[0,'wRL',.5,.87],[.3,'ru',.3,1,-2],[.6,'sc',.3,.6,0,0,1.3],[.8,'ru',.34,1.5,2],[1,'gr',.3,1.2]],
 a_wfEye:[[0,'tk2',.42,1.1],[.03,'lk',.28,1.3],[.06,'hm',.2,1.5]],
 a_wfVent:[[0,'hs',.5,.9,-3],[.12,'hs',.44,1,3],[.2,'pf',.2,.8]],
 a_wfSaw:[[0,'mc',.5,1.6],[0,'ru',.36,1.4],[.05,'wM',.3,1.1]],
 /* ---- ingresso di Candore ---- */
 a_niFreeze:[[0,'cr',.56,.6],[.02,'gl',.44,.8],[.05,'air',.5,.7],[.05,'sub',.34,1]],
 a_niCall:[[0,'ch',.44,1],[0,'wRL',.4,.52],[.3,'cr',.2,.9,-3],[.7,'cr',.22,1,3],[.9,'ch',.4,1.2],[1.1,'cr',.24,1.15,-2],[1.4,'cr',.26,1.3,2],[1.7,'cr',.28,1.5,-1],[1.9,'sh',.5,1],[2,'cr',.3,1.7,1]],
 a_niForm:[[0,'sh',.6,.9],[.02,'cr',.3,1.4,-2],[.3,'gl',.34,1.2],[.5,'cr',.26,1.6,2]],
 a_niBase:[[0,'th',.76,.9],[.01,'cr',.56,.7],[.04,'grL',.34,1.1],[.1,'gl',.3,.8]],
 a_niShard:[[0,'cr',.44,1],[0,'tk2',.34,1.2],[.02,'air',.16,1.2]],
 a_niCrown:[[0,'thB',.54,1.2],[.01,'gl',.6,.7],[.02,'cr',.56,.6],[.05,'air',.44,.9],[.1,'ch',.4,.9]],
 a_niPulse:[[0,'ht',.7,.8],[.02,'gl',.16,.9]],
 a_niOpen:[[0,'ch',.8,.8],[0,'thB',.7,1],[.02,'cr',.64,.8,-3],[.08,'cr',.6,1,3],[.05,'gl',.66,.7],[.1,'sh',.76,.9],[.12,'wL',.5,1,-4,4],[.2,'air',.6,.9],[.7,'cr',.3,1.2,-2],[1.1,'cr',.24,1.4,2],[1.2,'ch',.4,1]],
 a_niHymn:[[0,'ch',.66,1],[.1,'air',.34,1],[.3,'gl',.24,1.1]],
 /* ---- Deriva ---- */
 a_cdFlap:[[0,'cl',.5,.6],[0,'wL',.46,1.2],[.12,'pf',.26,.6]],
 a_cdClaw:[[0,'wS',.42,.9],[.02,'kn',.32,1.3],[.03,'tk2',.36,.8]],
 a_dsBeat:[[0,'ht',.66,.9]],
 a_dsBoil:[[0,'hm',.4,.6],[0,'gu',.4,.6,-3],[.8,'em',.24,.7],[1.2,'gu',.42,.65,3],[2.1,'wL',.3,.5],[2.4,'gu',.44,.7,-2],[3.2,'em',.28,.75],[3.6,'gu',.46,.75,2],[4.3,'hm',.44,.7],[4.8,'gu',.5,.8,-3],[5.2,'grL',.26,.7],[5.6,'gu',.52,.85,3],[6.1,'em',.34,.9],[6.4,'gu',.56,.9,-1],[6.9,'wRL',.44,1.1],[7.1,'gu',.6,1,1]],
 a_dsBurst:[[0,'th',.7,.9],[0,'thB',.5,1.1],[.01,'kn',.4,1.2],[.02,'em',.44,1],[.05,'grL',.4,.9],[.06,'cl',.26,.8]],
 a_dsSlam:[[0,'th',.84,.8],[0,'thB',.6,.9],[.02,'gr',.4,.8]],
 a_dsPull:[[0,'ru',.44,.6],[.05,'kn',.34,.9],[.06,'sv',.3,.6]],
 a_dsEye:[[0,'fl',.32,1.5],[.02,'tk2',.3,.9],[.05,'em',.16,1.3]],
 a_dsSnap:[[0,'tk2',.64,.7],[.01,'wd',.46,1.4],[.02,'th',.4,1.1]],
 a_dsScream:[[0,'br',.9,.5],[0,'wL',.7,.9,-3,3,.5],[.04,'gl',.5,.5],[.1,'sc',.3,.5],[.2,'kn',.4,.7],[.3,'em',.4,.8]],
 /* ---- ingresso di Dilago ---- */
 a_vrHush:[[0,'air',.34,.9],[.05,'sh',.24,1.2],[.1,'wS',.16,1.6,-3],[.3,'wS',.14,1.7,3]],
 a_vrDrum:[[0,'th',.76,1],[0,'pf',.4,.8],[.01,'tk2',.24,.9]],
 a_vrBubble:[[0,'gu',.46,1.1],[.2,'bb',.2,1.1,-2],[.4,'bb',.2,1.3,2],[.6,'bb',.18,1,-1],[.75,'bb',.18,1.4,1]],
 a_vrRattle:[[.2,'wd',.36,1.2,-2],[.42,'wd',.36,1.3,2],[.64,'wd',.36,1.4]],
 a_vrRise:[[0,'wRL',.5,.95],[.1,'wt',.6,.9,-3],[.3,'gu',.5,.8],[.5,'wd',.3,.7,3],[.7,'wt',.56,1,3],[1,'gu',.5,.9],[1.1,'grL',.3,.9]],
 a_vrBow:[[0,'wd',.42,.7,-3],[.1,'wd',.4,.75,3],[.1,'br',.3,.7],[.2,'wt',.34,1],[.3,'cl',.24,.8]],
 a_vrEye:[[0,'fl',.36,.9],[.1,'br',.3,.8],[.3,'bb',.24,.8],[.5,'fl',.44,.7],[.52,'tk2',.24,.7]],
 a_vrScream:[[0,'br',.8,.6],[0,'gu',.7,.75],[.05,'wt',.56,.9],[.08,'fl',.5,.6],[.15,'wd',.4,.6,-3],[.3,'wd',.38,.7,3],[.4,'gu',.5,.6]],
 /* ---- ingresso di Numen ---- */
 a_vsLull:[[0,'ch',.34,1.3],[.2,'sh',.3,1]],
 a_vsFall:[[0,'wM',.4,1.6,0,0,.8],[.24,'pf',.44,.9],[.25,'sh',.34,1.1]],
 a_vsClap:[[0,'thB',.9,1],[0,'th',.6,1],[.02,'wL',.6,1.4,0,0,.6],[.1,'air',.44,.9]],
 a_vsOpen:[[0,'ch',.56,1],[.02,'cl',.4,.8,-3],[.1,'cl',.38,.9,3],[.1,'sub',.44,.9],[.2,'sh',.4,1]],
 a_vsStars:[[0,'wR',.4,1.6],[.3,'sh',.66,1.2],[.32,'air',.44,1.1],[.33,'pf',.3,1.2]],
 a_vsCall:[[0,'ch',.5,.8],[0,'wRL',.44,.57],[.4,'hm',.26,.9],[.7,'ch',.5,1,-3,3],[1.2,'air',.34,.9],[1.5,'br',.4,1.2],[1.8,'sh',.4,1.1]],
 a_vsNext:[[0,'br',.24,1.4],[0,'tk',.24,.9]],
 a_vsBeat:[[0,'ht',.8,.85]],
 a_vsHushIn:[[0,'sub',.7,.7],[0,'wL',.44,.8,0,0,.3],[.1,'pf',.24,.5]],
 a_vsRing:[[0,'air',.34,.5],[.2,'hm',.24,.8],[.6,'br',.2,.6]],
 a_vsEye:[[0,'fl',.32,1.4],[.02,'bb',.18,.9]],
 a_vsGaze:[[0,'br',.66,.5],[.1,'ch',.6,.7],[.3,'sub',.5,.7],[1,'ch',.44,.6]],
 a_vsSnap:[[0,'cr',.66,1.3],[0,'tk2',.6,1],[.01,'th',.46,1.1]],
 a_vsPlunge:[[0,'wL',.76,1.7,3,0,.6],[0,'wRL',.5,1.2],[.1,'sc',.22,1.6,0,0,.5],[.3,'cl',.3,1.3],[.5,'em',.34,1.2]],
 a_vsImpact:[[0,'thB',1,.75],[0,'th',.8,.7],[.01,'sub',.8,.7],[.02,'wL',.84,.8,0,0,.4],[.04,'grL',.7,.7],[.05,'wt',.66,.8,-3],[.12,'wt',.66,.9,3],[.5,'grL',.5,.8],[.9,'wt',.44,.7],[1.3,'gu',.3,.7],[1.5,'wt',.3,.6]],
 a_vsName:[[0,'thB',.56,.7],[0,'ch',.7,.6],[.3,'sub',.5,.7],[.4,'ch',.46,.9,-3,3],[.6,'air',.34,.8]],
 a_vsDie:[[0,'ch',.8,1,0,0,.5],[.1,'sh',.8,.9],[.2,'air',.6,.8],[.5,'ch',.56,.8,-3,3,.4],[.7,'cl',.34,.8,-2],[1,'wL',.5,.7,2,-2,.3],[1.4,'sub',.6,.7],[1.5,'wt',.5,.8],[2,'ch',.36,.6]],
 /* ---- gesti dei mostri ---- */
 x_mantisJump:[[0,'wS',.4,1.3],[0,'wd',.26,1.6]],x_mantisLand:[[0,'th',.36,1.4],[.01,'tk2',.32,1]],x_sporePuff:[[0,'pf',.44,.9],[.02,'cl',.2,1.3]],x_spit:[[0,'bb',.44,1],[.02,'pf',.36,1.1]],
 x_burrow:[[0,'grL',.4,.9],[0,'ru',.34,.5]],x_erupt:[[0,'th',.6,.9],[.01,'gr',.5,.9],[.02,'wM',.4,1]],x_step:[[0,'th',.46,.7]],x_crack:[[0,'cr',.5,.7],[.01,'th',.4,1]],
 x_eruption:[[0,'thB',.7,.9],[.02,'em',.5,.8],[.04,'grL',.44,.9]],x_phoenixCry:[[0,'sc',.4,1.4],[.05,'em',.3,1.2]],x_phoenixDive:[[0,'wL',.5,1.6,0,0,.9],[.1,'em',.34,1.1]],
 x_ghostOut:[[0,'br',.44,1.3],[0,'wR',.3,1.5]],x_ghostIn:[[0,'wR',.28,1.3],[.1,'br',.4,1]],x_crystalBreak:[[0,'cr',.6,.9],[.02,'sh',.44,1],[.04,'gr',.3,1.2]],x_shatter:[[0,'cr',.54,1.1],[.02,'sh',.36,1.1]],
 x_eyeCharge:[[0,'wRL',.4,1.25],[0,'hm',.3,1.4],[.5,'em',.26,1.3]],x_eyeBeam:[[0,'zp',.6,.6],[0,'th',.5,1],[.01,'em',.5,1],[.02,'wM',.44,.8]],
 /* ---- morti dei mostri: il ruolo da' la forma, il pianeta da' materiale '@' e voce '&' ---- */
 d_scarabeo:[[0,'tk2',.44,.9],[.01,'@',.44,1.2],[.03,'&',.3,1.5,0,0,1],[.06,'gr',.26,1.1]],
 d_sciame:[[0,'wS',.28,1.6],[0,'@',.32,1.7],[.02,'tk',.24,1.3],[.03,'&',.18,1.9]],
 d_corazzato:[[0,'th',.6,.8],[.02,'&',.6,.75,0,0,.45],[.04,'@',.5,.8,-1],[.16,'@',.44,.7,1],[.3,'th',.46,.9],[.32,'grL',.36,.9],[.6,'@',.24,.9]],
 d_torretta:[[0,'lk',.44,.7],[.01,'sv',.44,1.5,0,0,.5],[.03,'@',.46,1],[.06,'&',.36,1,0,0,.6],[.28,'th',.34,1.1],[.3,'gr',.24,1]],
 d_bombarda:[[0,'pf',.5,.8],[.02,'&',.46,.85,0,0,.5],[.04,'wM',.4,.9,0,0,.5],[.18,'th',.46,1],[.2,'@',.42,.9],[.3,'grL',.28,1]],
 d_mantide:[[0,'cl',.44,1.2],[.02,'br',.44,1.3,0,0,.7],[.04,'wd',.44,1.1],[.2,'tk2',.26,.9]],
 d_sporangio:[[0,'fl',.56,.9],[.01,'pf',.5,.8],[.06,'br',.34,.9,0,0,.6],[.1,'cl',.26,1.1],[.2,'wd',.24,1]],
 d_sporina:[[0,'bb',.36,1.4],[.01,'pf',.3,1.4]],
 d_carnivora:[[0,'fl',.6,.75],[.02,'gu',.5,1.2],[.05,'wd',.36,.9],[.3,'fl',.3,.8]],
 d_magmite:[[0,'pf',.5,.8],[.01,'em',.56,1],[.03,'gw',.34,1.2],[.1,'gr',.34,.9]],
 d_golem:[[0,'th',.7,.7],[.02,'gw',.66,.6,0,0,.4],[.05,'grL',.6,.8],[.2,'th',.56,.8,-2],[.36,'th',.5,.75,2],[.4,'kn',.36,.7],[.7,'gr',.3,.8]],
 d_fenice:[[0,'sc',.44,1.3,0,0,.6],[.02,'em',.6,1],[.05,'cl',.4,1,-1,1],[.2,'pf',.36,.8],[.4,'em',.3,.8]],
 d_spettro:[[0,'ch',.6,1.5,0,0,.7],[0,'wR',.34,1.4],[.4,'pf',.3,1],[.42,'sh',.4,1]],
 d_obelisco:[[0,'th',.6,.8],[.02,'hm',.46,1.6,0,0,.5],[.05,'grL',.54,.8],[.3,'th',.46,.8],[.5,'gr',.3,.9]],
 d_occhio:[[0,'fl',.6,.9],[.02,'ch',.5,1.1,0,0,.5],[.04,'pf',.4,.9],[.2,'bb',.2,.8]],
 d_grande:[[0,'th',.6,.85],[.02,'&',.56,.8,0,0,.5],[.04,'@',.5,.8],[.2,'@',.38,.75],[.3,'grL',.34,.9]],
 d_piccolo:[[0,'tk2',.36,1],[.01,'@',.4,1.3],[.03,'&',.24,1.5],[.05,'gr',.2,1.2]],
 /* ---- il rover muore, si salva, si protegge ---- */
 muore:[[0,'thB',1,.85],[0,'th',.8,.8],[.02,'sv',.6,1.3,0,0,.35],[.04,'ru',.44,.7,-3],[.05,'grL',.54,.9],[.1,'em',.44,.9],[.2,'hm',.44,1.3,0,0,.4],[.4,'ru',.36,.55,3],[.6,'hs',.36,.7,-2],[.9,'th',.44,.7],[.92,'gr',.34,.9],[1.3,'tk2',.3,.7,-2],[1.5,'tk2',.26,.65,2],[1.6,'hs',.26,.5],[2,'br',.2,.5]],
 scampo:[[0,'wR',.44,2],[.2,'thB',.56,1.1],[.21,'ht',.6,1],[.22,'air',.5,1],[.24,'sh',.6,1],[.3,'ch',.36,1.3]],
 scudo1:[[0,'wR',.3,1.8],[.24,'pf',.34,1.2],[.25,'sh',.4,1.2],[.26,'hm',.24,1.6]],
 scudo0:[[0,'cr',.44,1.2],[0,'th',.34,1.3],[.02,'sh',.36,1.1]]
};
/* durata su cui e' scritta ogni partitura che il gioco allunga o accorcia */
const FLD={wfRumble:2,wfDrill:1.5,niCall:2.5,vrRise:1.4,vsCall:2.3,vsPlunge:1.1,dsBoil:8,bhCharge:1.3};
{const X=p=>(p||0)/.75*5,LV={wfThud:(k)=>.55+.6*(k==null?.5:k),wfGrind:k=>.4+1.1*(k==null?.4:k),vsBeat:k=>k||1,dsBeat:i=>.7+.1*(i|0),cdFlap:k=>k?1.35:1},GAP={wfGrind:110,vsLull:300,vsFall:70,vsOpen:600,warn:120,cdFlap:90};
 for(const n of Object.keys(ARS)){const f='a_'+n;if(!FLM[f])continue;ARS[n]=(p,t)=>{if(GAP[n]&&!ok('fa'+n,GAP[n]))return;const k=FLD[n]&&t?clamp(t/FLD[n],.35,2.4):1;film(f,{x:X(p),k,q:FLD[n]?clamp(1/k,.55,1.8):n==='bhLock'&&t?.75:1,v:LV[n]?LV[n](t):1,p:BP})}}
 ARS.niShard=(p,i)=>{i=(i|0)%12;film('a_niShard',{x:i%2?2.4:-2.4,q:.75+i*.07})};ARS.vsEye=(p,i)=>film('a_vsEye',{x:rnd(-3,3),q:1.1-(i|0)*.03});ARS.dsEye=(p,i)=>film('a_dsEye',{x:rnd(-3,3),q:1.1-(i|0)*.04});ARS.vrDrum=(p,i)=>film('a_vrDrum',{q:(i|0)%2?1.15:.95});ARS.bhTick=(p,k)=>film('tick',{v:1.7,q:.8+.9*(k||0)});
 const bs=(n,d)=>(p,t)=>{const k=n==='charge'?clamp((t||1)/1,.45,1.8):1;film('b'+clamp(BP|0,0,4)+'_'+n,{x:X(p),k,q:n==='charge'?clamp(1/k,.6,1.7):1,d,p:BP,tag:'boss'+n})};
 ARS.bossRise=bs('rise',.55);ARS.bossRoar=bs('roar',.5);ARS.wfRoar=ARS.bossRoar;ARS.bossCharge=bs('charge');ARS.bossShot=bs('shot');ARS.bossCall=bs('call');ARS.bossDie=(p)=>{filmStop('bosscharge',.05);film('b'+clamp(BP|0,0,4)+'_die',{x:X(p)*.5,d:.35,p:BP})};
 ARS.bossPhase=p=>{ARS.bossRoar(p);film('fase',{x:X(p)*.5,p:BP})};for(let k=0;k<5;k++)ARS['bossSlam'+k]=p=>film('slam',{x:X(p),p:k,q:[1,1.1,.95,.9,1][k]});
 /* il testo di Numen: ogni lettera uno scatto, sotto un respiro */
 ARS.vsType=(p,a)=>{if(!a||!a.d||!ready||!prefs.sv||ctx.state!=='running')return;const t0=ctx.currentTime+.012;a.d.forEach((d,i)=>strat('l_tk',t0+d+.03,a.j&&a.j[i]?.34:.2,rnd(.8,1.25),rnd(-2.6,2.6),null,null,'testo'));const T1=(a.d[a.d.length-1]||0)+.6;for(let t=0;t<T1;t+=1.1)strat('l_br',t0+t,.2,.6,-2,2,null,'testo')};
 for(const T0 of[BXS,AXS])for(const n of Object.keys(T0))if(FLM['x_'+n])T0[n]=(p,v)=>{if(ok('fx'+n,n==='step'?160:70))film('x_'+n,{x:X(p),v:v==null?1:v,p:FBP})}}
/* evento del gioco -> partitura */
const FMH={title:'close',dossier:'card',launch:'whoosh',good:'good',rotate:'rot',toggle:'tap',sort:'tab'},FMR={show:'show',door:'pass',take:'take',sel:'sel',go:'leave',switch:'sel',bless:'santuario',pact:'patto'},FMK={sold:'buy',tap:'tap',show:'sel'};
{const has=(n,o)=>FLM[n]&&film(n,o);
 Object.assign(S,{_voci(){return FON.length},film(n,o){return film(n,o)},filmStop(t,f){filmStop(t,f)},
  ui(){film('tap')},tab(){film('tab')},deny(){film('deny')},select(){film('sel')},pause(on){film(on?'pause1':'pause0')},buy(){film('buy')},toast(t){film(t==='good'?'good':t==='bad'||t==='warn'?'bad':'toast',{v:.8})},
  gate(){film('gate',{p:FBP})},branch(){film('branch',{p:FBP})},walls(on){film(on?'wall1':'wall0',{p:FBP,d:.6})},arenaClear(){film('clear',{p:FBP,d:.5})},lvup(){film('lvup',{d:.7})},unlock(){film('unlock',{d:.55})},over(){film('fine',{d:.4})},record(){film('record')},
  shipLand(){film('shipL',{d:.7})},shipLift(){film('shipU')},hop(){film('hop')},intro(){},whoosh(x,t){if(ok('wh',90))film('hub',{x,v:t==='corazzato'||t==='bombarda'?1.2:.8})}});
 S.edie=(type,x,z,size)=>{if(!ready)return;const pl=clamp(M.planet|0,0,4),v=att(z),big=size>=.7;if(big)S.boom(x,z,size,true);else if(!DIEX[type])S.boom(x,z,size);
  kPlay('die'+pl,{x,z,v:big?.7:.42,r:big?.78:rnd(.95,1.15),t:.03});film(FLM['d_'+type]?'d_'+type:big?'d_grande':'d_piccolo',{x,v:v*(big?1:.85),p:pl,q:(big?.92:1)*rnd(.92,1.1),tag:'morte'})};
 Object.assign(S,{die(){film('muore',{d:.25})},lastStand(){film('scampo',{d:.4})},ward(){film('scudo0')},wardUp(){film('scudo1')},shieldUp(){film('scudo1')}});
 const rg0=S.rg,mk0=S.mk;S.rg=(n,x,z)=>{const f=FMR[n];if(!f||!ready)return rg0.call(S,n,x,z);if(ok('fr'+n,60))film(f,{x:x||0,p:FBP})};S.mk=function(n){const f=FMK[n];if(f&&ready)film(f);else return mk0.apply(S,arguments)};
 S.es=(n,x,z)=>{if(!ready||!FLM['e_'+n])return;if(ok('es'+n,60))film('e_'+n,{x,v:.9*att(z)})};
 const ev=S.evo;S.evo=Object.assign({},ev,{start(){film('ev0',{tag:'evo',d:.45})},clank(i){film('evK',{x:(i%3-1)*2,tag:'evo'})},charge(){film('evC',{tag:'evo'})},boom(){filmStop('evo',.06);film('evB',{d:.3})},part(j){film('evP',{x:(j%2?1:-1)*1.5,k:1})},pop(j){film('evO',{x:(j%3-1)*1.5})},
  lock(){film('evL')},ghost(j){film('evH',{x:(j%2?1:-1)*2})},glint(){film('evG')},milestone(){film('evM')},done(){film('evD',{d:.5})}})}
const GAIN={es:2.6,mk:1.8,ar:1.5,ax:1.6,bx:1.6,danger:1.6,hit:1.5,crate:2.2,rg:1.5,eshot:4.5,whizz:5,whoosh:2.5,idle:5,ui:4,blip:5,casing:2,tread:3,count:3,buy:1.8,deny:2,gate:2,toast:3,select:2.5,tab:3,jam:1.5,servo:4,coinBounce:3,hurt:1,boom:1,st:1,space:1,rage:1,hop:2,alarm:3,droneBack:2,drone:2,reflect:2,shield:2,land:1.3,warp:2,shell:1.5,backfire:1.2,shopBell:1.6,mercHappy:2.5,fall:2.5,lvup:1.6,armor:1.5,planet:2,pause:2,heartbeat:1.4};
const GSHOT={fulmine:1.6,fulmineS:1.6,blasterC:1.6,blasterH:1.6,blasterR:1.6,aculei:1.6,gatling:1.6,perfH:1.6,perfR:1.6,gatV:1.6,acuH:1.6,acuB:1.6,acuR:1.6,blaster:1.6,ventaglio:1.6,drone:4,perforante:1.6,dmissile:2,ricerca:1.6,ricB:1.6,ricL:1.6,ricF:1.6,ricH:1.6,ricX:1.6,fiaC:1.6,fiaX:1.6,fiaW:1.6,fiaB:1.6,sonico:1.6,sonB:1.6,sonC:1.6,sonR:1.6,gelF:1.6,gelS:1.6,gelC:1.6,rugF:1.6,rugP:1.6};
const GDIE={mantide:2.2,sporangio:2,sporina:3,carnivora:2,magmite:1.6,golem:.8,fenice:1.6,spettro:2,obelisco:1.2,occhio:1.4,scarabeo:2.4,sciame:3.4,corazzato:.8,bombarda:.7};
for(const k of Object.keys(S)){const f=S[k];if(typeof f!=='function'||k==='init'||k==='_lab'||k==='setPrefs'||k==='_ctx'||k==='suspend'||k==='_g')continue;
 S[k]=function(){VM=k==='shot'?(GSHOT[arguments[0]]||1)*.71*(.85+Math.random()*.3)/* H3: -3 dB e volume variabile ±~1,2 dB */:k==='edie'?(GDIE[arguments[0]]||1):(GAIN[k]||1);try{return f.apply(S,arguments)}finally{VM=1}}}
/* mixer per tema: ogni strumento passa da qui (costo trascurabile: due controlli). Nomi: chiave di MI, 'u.'+chiave di UMI */
const MIXO={};
const ECOSK=new Set(['hat','shaker','tamb','ride','brush','glass','chime']);
{const wrap=(name,f)=>{MIXO[name]=f;return function(){if(ECO&&ECOSK.has(name))return;  const g=CMIX&&CMIX[name];if(g===0)return;if(g==null||g===1)return f.apply(this,arguments);const o=MG;MG*=g;try{return f.apply(this,arguments)}finally{MG=o}}};
 for(const k of Object.keys(MI))MI[k]=wrap(k,MI[k]);for(const k of Object.keys(UMI))UMI[k]=wrap('u.'+k,UMI[k]);
 for(const k of Object.keys(DRK))for(const n in MIXO)if(DRK[k]===MIXO[n]){DRK[k]=n.startsWith('u.')?UMI[n.slice(2)]:MI[n];break}}
window.SND=S;
})();
