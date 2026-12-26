//@@DATA
/* attacco unico di ogni boss (3.0.0): nome e consiglio mostrati la prima volta */
const SGN=[
 {n:['Marea di ferro','Iron Tide'],t:['Un’onda di rottami copre la strada: passa dal varco.','A wave of scrap covers the road: take the gap.']},
 {n:['Cielo di vetro','Glass Sky'],t:['I raggi rimbalzano tra i prismi: guarda dove la linea sottile taglia la strada.','The beams bounce between prisms: watch where the thin line cuts the road.']},
 {n:['Notte in fiore','Night in Bloom'],t:['Al buio il polline indica la via sicura: seguilo.','In the dark, the pollen marks the safe path: follow it.']},
 {n:['Sotto la strada','Beneath the Road'],t:['Le crepe si accendono prima dell’eruzione: lascia le corsie che brillano.','The cracks light up before the eruption: leave the glowing lanes.']},
 {n:['Senza luce','Lightless'],t:['Resta solo la luce delle scie: spostati dove non cade nulla.','Only the trails give light: move where nothing is falling.']}];
//@@CODE
/* ================= ATTACCHI UNICI DEI BOSS E SECONDA META' DELLO SCONTRO =================
 b.st==='firma': il boss lascia i soliti attacchi e per 8-10 s mette in scena il suo (sgTick). Parte a meta' vita e, piu' avanti nella corsa, una seconda volta
 verso il 22%. Durante la firma il boss prende un terzo dei danni. Ogni passaggio lascia almeno una corsia libera, raggiungibile da quella di prima. */
const SGS={sky:null,flw:null,crk:[],cur:-1};
/* marea di ferro (4.9.0, richiesta utente: era una fila di scatole): ogni corsia e' un pezzo di cavallone fatto di tre strati, disegnati insieme da obX.
   onda = piede (cumulo che spinge, con la riga rossa), ondaR = rullo di rottami che rotola in avanti, ondaC = cresta di lamiere che si piega sopra */
PTOB.onda=a=>{const {B,S,rr}=fhTools(41),C=[0x5a3420,0x3a1f14,0x70402a,0x2b2f36];for(let k=0;k<7;k++)B(a,C[k%4],(rr()-.5)*.9,.25+rr()*1.1,-.2+rr()*.7,.6+rr()*.7,.35+rr()*.5,.5+rr()*.6,(rr()-.5)*1.4,(rr()-.5)*1.2,(rr()-.5)*1.1);B(a,0x3a1f14,0,.55,-.45,1.66,1.5,.7,-.25,0,0);S(a,0x4a4e58,[-.7,.2,.6],[.1,1.3,.75],.13);S(a,0x4a4e58,[.75,.1,.7],[.35,1.1,.8],.11);a('cyl',0x2b2f36,-.42,.32,.78,.6,.22,.6,1.3,0,.3);a.G=1;B(a,0xff2a2a,0,.05,1.05,1.64,.06,.14);B(a,0xff6a00,.3,.72,.62,.34,.05,.05,0,0,.4);a.G=0};
PTOB.ondaR=a=>{const {B,S,rr}=fhTools(97),C=[0x8a5230,0x70402a,0x9a6238,0x4a4e58];a('cyl6',0x3a1f14,0,0,0,1.3,1.62,1.3,0,0,Math.PI/2);for(let k=0;k<10;k++){const n=k/10*6.283,q=.72+rr()*.16;B(a,C[k%4],(rr()-.5)*.5,Math.cos(n)*q,Math.sin(n)*q,.8+rr()*.7,.14,.62+rr()*.2,n+.35,0,(rr()-.5)*.3)}
 /* pezzi che si riconoscono: ruota, ingranaggio, muso di camion, fusto, travi */a('cyl',0x2b2f36,-.4,1.05,.1,.95,.3,.95,0,0,Math.PI/2);a('cyl',0x9a6238,-.4,1.05,.1,.45,.34,.45,0,0,Math.PI/2);for(let k=0;k<8;k++){const n=k*.785;B(a,0x4a4e58,.42,-.2+Math.cos(n)*.5,1.05+Math.sin(n)*.5,.16,.2,.2,n,0,0)}a('cyl',0x4a4e58,.42,-.2,1.05,.95,.14,.95,0,0,Math.PI/2);B(a,0xb07030,.05,-1.05,-.1,1.2,.55,.75,.2,.2,.1);B(a,0x2b2f36,.05,-1.3,.1,.8,.2,.4,.2,.2,.1);a('cyl',0x8a5230,-.3,.1,-1.15,.55,.85,.55,.3,0,1.2);S(a,0x4a4e58,[-.6,.7,-.7],[.7,1.25,-.35],.13);S(a,0x4a4e58,[-.6,-.9,.7],[.55,-.6,1.1],.12);
 a.G=1;for(let k=0;k<5;k++){const n=k*1.257+.5;B(a,k%2?0xff6a00:0xffb000,(k%3-1)*.4,Math.cos(n)*.86,Math.sin(n)*.86,.36,.05,.12,n+1.57,0,0)}a.G=0};
/* cresta: lastre che salgono e si arricciano in avanti, chiare in punta come schiuma */
PTOB.ondaC=a=>{const {B,S,rr}=fhTools(23),C=[0x70402a,0x8a5230,0xa8703c,0xc98a4a];for(let k=0;k<4;k++){const x=(k-1.5)*.41,h=.95+((k*7)%4)*.12;let y=-.2,z=-.35;for(let j=0;j<4;j++){const an=.1+j*.52,l=[h,.6,.5,.34][j];y+=Math.cos(an)*l*.5;z+=Math.sin(an)*l*.5;B(a,C[j],x,y,z,.44-j*.05,l*1.12,.1,an,0,(rr()-.5)*.16);y+=Math.cos(an)*l*.5;z+=Math.sin(an)*l*.5}}S(a,0x4a4e58,[-.7,.2,-.1],[-.8,1.9,.6],.1);S(a,0x2b2f36,[.6,.2,-.2],[.72,1.7,.75],.11);
 a.G=1;for(let k=0;k<4;k++)B(a,k%2?0xffe23a:0xffb000,(k-1.5)*.41,1.38+((k*7)%4)*.12,.98,.3,.06,.07,0,0,.1);a.G=0};
/* lama (4.9.0, richiesta utente: prima arrivavano di taglio e non si vedevano): disco dentato largo quanto la corsia, di fronte, mezzo affondato, gira e taglia la strada.
   lama = disco (gira su z), lamaS = solco rovente dietro e pattino, fermi */
PTOB.lama=a=>{const D=[Math.PI/2,0,0];a('cyl',0x2b2f36,0,0,0,1.56,.12,1.56,...D);a('cyl',0x4a4e58,0,0,.03,1.22,.12,1.22,...D);a('cyl',0x2b2f36,0,0,.06,.98,.12,.98,...D);for(let i=0;i<5;i++){const n=i*1.2566;a('box',0x6a5a50,Math.cos(n)*.33,Math.sin(n)*.33,.11,.5,.13,.06,0,0,n);a('cyl6',0xd99a1a,Math.cos(n+.63)*.36,Math.sin(n+.63)*.36,.11,.13,.08,.13,...D)}
 for(let i=0;i<14;i++){const n=i*.4488;a('tri3',i%2?0x4a4e58:0x70747e,Math.cos(n)*.83,Math.sin(n)*.83,0,.3,.36,.12,0,0,n-1.05)}a('cyl',0x5a3420,0,0,.1,.42,.16,.42,...D);
 a.G=1;for(let i=0;i<14;i++){const n=i*.4488+.13;a('box',0xffb000,Math.cos(n)*.77,Math.sin(n)*.77,.07,.05,.17,.03,0,0,n)}a('tor',0xff2a2a,0,0,.08,1.16,1.16,.9);a('cyl6',0xff2a2a,0,0,.17,.2,.06,.2,...D);a.G=0};
PTOB.lamaS=a=>{const {B}=fhTools(5);for(const s of[-1,1]){B(a,0x6e3a1e,s*.34,.05,-.5,.3,.14,.9,0,s*.12,s*.5);B(a,0x8a4a24,s*.3,.03,-1.5,.22,.1,.8,0,-s*.1,s*.4)}a.G=1;B(a,0xffe23a,0,.03,-.35,.16,.03,.9);B(a,0xff6a00,0,.028,-1.3,.12,.03,1.1);B(a,0xff2a2a,0,.026,-2.3,.07,.03,1);B(a,0xff2a2a,0,.04,.35,1.5,.04,.08);a.G=0};
/* strati extra degli ostacoli composti: chiamata da ptObUpd con dummy gia' in posa sul pezzo principale */
const obPut=(k,n)=>{ptObMesh(k);const M=PTOM[k];if(M.n==null)M.n=0;if(M.n>=40)return;dummy.updateMatrix();for(const m of M)m.setMatrixAt(M.n,dummy.matrix);M.n++};
function obX(o){if(o.k==='onda'){const s=o.s||1,y=dummy.position.y,w=Math.sin(o.t*3.4+o.x*.8),w2=Math.sin(o.t*6.1+o.x*1.7);/* il gonfiore corre di lato lungo l'onda */dummy.position.set(o.x,y+(1.5+.3*w)*s,o.z+.1);dummy.rotation.set(o.t*4.6+o.x*1.3,0,.08*w2);dummy.scale.set(s,s*1.12,s*1.12);obPut('ondaR');dummy.position.set(o.x,y+(2.3+.55*w)*s,o.z+.05);dummy.rotation.set(.12+.2*w,0,.05*w2);dummy.scale.set(s,s*(1.1+.12*w),s*1.15);obPut('ondaC')}
 else if(o.k==='lama'){dummy.position.set(o.x,Math.min(0,dummy.position.y-.62),o.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,Math.min(1,.15+Math.max(0,o.t-.25)*2.2));obPut('lamaS')}}
/* effetti e moto propri: la lama sbuca, gira sul posto un attimo e scatta (stesso tempo d'arrivo di prima, 1,4 s) */
function obTick(o,dt){if(o.k==='lama'){o.v=o.t<.3?1.2:Math.min(13.5,1.2+(o.t-.3)*42);if(o.z<3){if(Math.random()<dt*34){const s=Math.random()<.5?-1:1;FXG.add({x:o.x+rnd(-.1,.1),y:.1,z:o.z,vx:s*rnd(2,6),vy:rnd(1.5,5),vz:rnd(-7,-2),g:15,life:rnd(.2,.45),s0:.06,s1:0,str:2.4,c:CC(Math.random()<.5?0xffe23a:0xff6a00),scroll:0})}if(Math.random()<dt*9)fx.smoke(o.x,.1,o.z-.6,PL.dust,1,.5,{life:.5,scroll:0})}}}
PTOB.stella=a=>{a('oct',0x050308,0,.8,0,1,1.5,1);for(let i=0;i<4;i++){const n=i*1.571;a('cone',0x050308,Math.cos(n)*.55,.8+Math.sin(n)*.7,0,.3,.7,.3,0,0,n-1.571)}a.G=1;a('tor',0xff2a2a,0,.05,0,1.7,1.7,1,Math.PI/2);a('oct',0xffffff,0,.8,0,.24,.36,.24);a.G=0};
const SGK=['lama','lastra','rovo','rock','stella'];/* ostacoli in fila del nuovo attacco della seconda meta' */
function sgClear(){if(SGS.cur===4)vsSky(1);SGS.cur=-1;if(SGS.sky)for(const q of SGS.sky.userData.pr)q.visible=false;if(SGS.sky)SGS.sky.visible=false;if(SGS.flw)SGS.flw.visible=false;for(const m of SGS.crk)m.visible=false;PT.lanes.length=0;PT.dimT=PT.k==='passo'&&PT.lim?PT.dimT:1;ptObClear()}
function sgEnd(e){const b=e.bs;sgClear();PT.dimT=1;b.st='rec';b.tt=1.1;b.cd=1.2;e.inv=false;b.sdy=0;arWarnHide()}
/* va fatta adesso? prima a meta' vita, poi (dal secondo boss in avanti) verso il 22% */
const sgWant=(e,b)=>b.ph>1&&!(b.sgN>0)||b.sgN===1&&(run.boss||0)>0&&e.hp<e.hp0*.22;
function sgStart(e){const b=e.bs,s=SGN[b.pl];b.sgN=(b.sgN||0)+1;b.st='firma';b.ft=0;b.fk=0;b.fn=0;b.sf={l:foNear()};b.short=b.sgN>1;b.q.length=0;b.dash=0;b.grind=0;b.hw=b.hc=0;b.cs=null;arWarnHide();e.tchg=0;esClear();SGS.cur=b.pl;
 dmgNum(0,4.6,-9,rgT(s.n).toUpperCase(),0xffffff,'st');SND.ar('bossPhase',e.x);SND.ar('bossCharge',e.x,1.4);shake(.3);fovKick=3;HAPT.play([60,50,30],2);SV.sgT=SV.sgT||{};if(!SV.sgT[b.pl]){SV.sgT[b.pl]=1;toast(rgT(s.t),'warn')}
 if(b.pl===0)PT.dimT=.62;else if(b.pl===1){PT.dimT=.5;sgSky()}else if(b.pl===2){PT.dimT=.3;sgFlower()}else if(b.pl===3)PT.dimT=.5;else PT.dimT=.06}
/* danno ai boss: tetto morbido. n = danno al secondo che porterebbe alla durata voluta; oltre, l'eccesso conta sempre meno (un'arma 4 volte piu' forte
   finisce circa 1,4 volte prima). Il tetto guarda il danno tentato negli ultimi secondi, quindi vale per armi, oggetti ed effetti nel tempo */
function sgCap(e,dmg){const b=e.bs||(e.d.mid?e:null);if(!b)return dmg;const n=e.hp0/(b.Tn||40);b.raw=(b.raw||0)+dmg;const r=Math.max(b.rt||0,b.raw/2.5);let k=r>n?Math.pow(n/r,.78):1;if(b.st==='firma')k*=.35;return dmg*k}
function sgCapTick(b,dt){b.rt=b.raw=(b.raw||0)*Math.exp(-dt/2.5);b.rt/=2.5}
function sgTick(e,dt){const b=e.bs,pl=b.pl,d=e.d;b.ft+=dt;const t=b.ft;SGF[pl](e,b,d,t,dt);return 0}
const SGF=[sgFerro,sgVetro,sgFiore,sgDrago,sgBuio],sgN=(b,a,c)=>b.short?a:a+c;
/* ---------- Fameterna: marea di ferro. Muri di rottami alti tre metri da un lato all'altro del mondo, un solo varco che si sposta ---------- */
function sgFerro(e,b,d,t,dt){const N=sgN(b,3,2),gap=cycle<2?1.75:1.5,fr=(t-1.1)/gap,k0=Math.floor(fr),f=fr-k0;
 /* il boss chiama ogni onda: si impenna e sbatte la testa quando nasce, si abbassa quando gli passa sopra */
 b.slm=k0>=N?damp(b.slm||0,0,5,dt):fr<0?-.3*sat((t-.5)/.5):f<.22?lerp(-.3,.3,E.inC(f/.22)):f<.62?.3*(1-(f-.22)/.4):k0<N-1?-.3*E.ioC((f-.62)/.38):0;
 b.dip=0;for(const o of PTO)if(o.k==='onda'&&o.z>e.z-6&&o.z<e.z+1.5){b.dip=1;break}
 if(t>1.1&&b.fk<N&&t>1.1+b.fk*gap){b.fk++;const s=ptSafe(b.sf,1,0,4),x0=LANES[s[0]];b.gx=x0;for(let i=0;i<5;i++)if(i!==s[0])ptOb('onda',LANES[i],-44,{v:12.5,d:d.dmg*.85,bob:i,gx:x0});for(const q of[4.9,6.5,8.1])for(const sd of[-1,1])ptOb('onda',sd*q,-44-Math.abs(q-4)*.6,{v:12.5,w:0,bob:q,s:1.15+(q-4.9)*.08,gx:x0});SND.ar('wfSurge',0);SND.ar('wfThud',0,.8);shake(.3)}
 for(const o of PTO)if(o.k==='onda'){if(Math.random()<dt*6)FXG.add({x:o.x+rnd(-.8,.8),y:rnd(2,3.2),z:o.z+.6,vx:rnd(-1,1),vy:rnd(1,4),vz:rnd(8,15),g:12,life:.6,s0:.07,s1:0,str:2,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:0});
  if(Math.random()<dt*5)FXD.add({x:o.x+rnd(-.7,.7),y:rnd(1.4,2.8),z:o.z+.9,vx:rnd(-1,1),vy:rnd(1,5),vz:rnd(13,17),g:18,life:.8,s0:rnd(.1,.24),s1:0,ease:E.late,vr:rnd(-14,14),c:CC(pick(WFM)),scroll:0,bounce:1,floor:.05,sq:[1,rnd(.4,1),rnd(.8,1.5)]});
  if(Math.random()<dt*7)fx.smoke(o.x+rnd(-.6,.6),.12,o.z+rnd(1,1.6),PL.dust,1,.5,{vz:13,vy:rnd(.3,1),life:.45,scroll:0});if(Math.random()<dt*4)fx.smoke(o.x,rnd(.6,2),o.z-1.8,0x5a3420,1,1.6,{vz:7,vy:1.4,life:.9,scroll:0});
  /* aria che soffia dal varco: segna la corsia libera */if(o.bob===(o.gx===LANES[0]?1:0)&&o.z<-1&&Math.random()<dt*46)FXG.add({x:o.gx+rnd(-.5,.5),y:rnd(.08,.7),z:o.z+rnd(0,3),vx:0,vy:0,vz:rnd(19,27),life:.5,s0:.045,s1:.02,str:4,c:CC(0xffe23a),scroll:0})}
 if(Math.random()<dt*8)shake(.07);if(b.fk>=N&&t>1.1+N*gap+2.8){b.slm=b.dip=0;sgEnd(e)}}
/* ---------- Candore: il cielo diventa una vetrata, i raggi rimbalzano tra i prismi ai lati della strada ---------- */
const SGC=[0xff6ec7,0x7a5cff,0x37e0ff,0xffc23d,0x9ff3ff,0xff8a3d];
function sgSky(){if(!SGS.sky){const g=new THREE.Group(),p=[],c=[],C=new THREE.Color(),R1=[4,11,19,28,38],n=16,V=(r,a)=>[Math.cos(a)*r*1.05,Math.sin(a)*r,0],T3=(A,B,D,h,k)=>{for(const q of[A,B,D])p.push(...q);C.setHex(h).multiplyScalar(k);for(let i=0;i<3;i++)c.push(C.r,C.g,C.b)};
  for(let j=0;j<R1.length-1;j++)for(let i=0;i<n;i++){const o=(j%2)*.5,g1=.018,a0=(i+o)/n*6.283+g1,a1=(i+1+o)/n*6.283-g1,r0=R1[j]+.25,r1=R1[j+1]-.25,h=SGC[(i*(j+2)+j)%6],k=.6+.5*((i*7+j*5)%5)/5,m=(a0+a1)/2,M1=V((r0+r1)/2,m);T3(V(r0,a0),V(r1,a0),M1,h,k);T3(V(r1,a0),V(r1,a1),M1,h,k*.8);T3(V(r1,a1),V(r0,a1),M1,h,k*1.15);T3(V(r0,a1),V(r0,a0),M1,h,k*.65)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const m=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide,transparent:true,opacity:0,depthWrite:false});const k=new THREE.Mesh(geo,m);g.add(k);g.position.set(0,12,-74);g.userData={m,k};
  g.userData.pr=[];for(let i=0;i<6;i++){const q=new THREE.Group();P('cone',GL(SGC[i]),1.1,2,1.1,0,1,0,q);P('cone',GL(0xffffff),.5,1.2,.5,0,.9,.35,q);q.position.set((i%2?1:-1)*4.7,-3,-22+i*4.6);scene.add(q);g.userData.pr.push(q)}scene.add(g);SGS.sky=g}
 SGS.sky.visible=true;SGS.sky.userData.m.opacity=0;for(const q of SGS.sky.userData.pr)q.visible=true}
function sgVetro(e,b,d,t,dt){const N=sgN(b,3,2),TT=1.75,g=SGS.sky,u=g.userData,out=t>1.2+N*TT+.3;u.m.opacity=damp(u.m.opacity,out?0:.95,out?6:2.2,dt);u.k.rotation.z+=dt*.05;u.pr.forEach((q,i)=>{q.position.y=damp(q.position.y,out?-3:.1,5,dt);q.rotation.y+=dt*2});
 if(SV.fx&&!out&&Math.random()<dt*16)SG.add({x:rnd(-4,4),y:.06,z:rnd(-24,2),vx:0,vy:0,vz:0,life:1.2,s0:.3,s1:1.3,ease:E.bell,c:CC(pick(SGC)),k:.32,scroll:0});
 if(t>1.2&&b.fk<N&&t>1.2+b.fk*TT){b.fk++;const n=cycle<1&&b.fk<3?2:3,near=foNear(),S0=new Set([near]);while(S0.size<n)S0.add(rint(0,4));b.rays=[...S0].map((i,j)=>{const x=LANES[i],sd=j%2?-1:1,z2=-7-j;return{x,c:pick(SGC),ps:[[e.x,3.4,e.z+1],[sd*4.7,1.6,-16+j*2],[-sd*4.7,1.3,z2],[x+(x+sd*4.7)*.25,.25,-z2*.25]]}});PT.lanes=b.rays.map(r=>r.x);b.rt0=t;b.rh=0;SND.ar('bossCharge',e.x,1)}
 if(b.rays){const v=t-b.rt0,W=cycle<2?1.1:.95,fire=v>=W;b.rays.forEach((r,j)=>{/* boss -> prisma -> prisma -> strada: l'ultimo tratto taglia la fila del rover in x */const ps=r.ps;ps[0][0]=e.x;
   if(fire&&!b.rh)for(let k=0;k<3;k++){SG.beam(...ps[k],...ps[k+1],r.c,.75,.4,1.2);SG.beam(...ps[k],...ps[k+1],0xffffff,.24,.32,1);SG.flash(...ps[k+1],r.c,3,.3)}
   else if(!fire&&(b.fn=(b.fn||0)+dt)>0){for(let k=0;k<3;k++)if(Math.random()<dt*22)SG.beam(...ps[k],...ps[k+1],0xff2a2a,.07+.06*v,.1,.6+.5*v)}
   if(!fire)foWarn(j,r.x,-1.8,1.8,v/W,BHW*2)});
  if(fire&&!b.rh){b.rh=1;arWarnHide();PT.lanes=[];shake(.35);fovKick=2.5;SND.ar('bossSlam1',e.x);SND.bx('crystalBreak',R.x,0);HAPT.play([30,20,20]);if(!dying&&b.rays.some(r=>Math.abs(R.x-r.x)<.8))hurt(d.dmg*.9,true);for(const r of b.rays)fx.debris(r.x,.3,0,[0xdff6ff,r.c,0xffffff],6,5,.14,{scroll:0})}
  if(v>W+.35)b.rays=null}
 if(t>1.2+N*TT+1){for(const q of u.pr)q.visible=false;sgEnd(e)}}
/* ---------- Dilago: notte, un fiore malato immenso alle spalle, il polline segna l'unica corsia asciutta e la massa allaga tutte le altre ---------- */
function sgFlower(){if(!SGS.flw){const g=new THREE.Group(),pk=new THREE.MeshBasicMaterial({color:0xff3cac,fog:false}),dk=new THREE.MeshBasicMaterial({color:0x8a1460,fog:false}),li=new THREE.MeshBasicMaterial({color:0xd8ff3c,fog:false});g.userData.p=[];
  for(const [n,l,w,m,z] of[[9,17,6,dk,-1],[9,13,4.6,pk,0],[7,8,3,dk,1]]){const im=new THREE.InstancedMesh(GEO.oct,m,n);im.frustumCulled=false;g.add(im);g.userData.p.push({im,n,l,w,z})}
  const c=new THREE.Mesh(GEO.sph,li);c.scale.set(4.4,4.4,2);c.position.z=2;g.add(c);g.position.set(0,9,-46);scene.add(g);SGS.flw=g}SGS.flw.visible=true;SGS.flw.userData.k=0;SGS.flw.scale.setScalar(.01)}
function sgFiore(e,b,d,t,dt){const N=sgN(b,3,2),TT=1.95,g=SGS.flw,out=t>1.5+N*TT;g.userData.k=damp(g.userData.k,out?0:1,out?5:1.6,dt);const k=g.userData.k;g.scale.setScalar(Math.max(.01,.25+.75*k)*(out?Math.max(.01,k):1));g.rotation.z+=dt*.08;
 for(const q of g.userData.p){for(let i=0;i<q.n;i++){const a=i/q.n*6.283+q.z*.3,op=.35+.65*k,r=q.l*.5*op;dummy.position.set(Math.cos(a)*r,Math.sin(a)*r,q.z);dummy.rotation.set(0,0,a-Math.PI/2);dummy.scale.set(q.w*op*(1+.05*Math.sin(t*2+i)),q.l,.8);dummy.updateMatrix();q.im.setMatrixAt(i,dummy.matrix)}q.im.instanceMatrix.needsUpdate=true}
 if(t>1.5&&b.fk<N&&t>1.5+b.fk*TT){b.fk++;b.sl=ptSafe(b.sf,1,0,4)[0];b.st0=t;b.sw=0;PT.lanes=LANES.filter((x,i)=>i!==b.sl);SND.ar('bossCall',LANES[b.sl])}
 if(b.sl!=null){const v=t-b.st0,x=LANES[b.sl];if(v<1.5)for(let i=0;i<(SV.fx?3:2);i++)if(Math.random()<dt*42)SG.add({x:x+rnd(-.55,.55),y:rnd(.15,1.1),z:rnd(-26,1.5),vx:0,vy:rnd(.1,.5),vz:rnd(6,10),life:.9,s0:.08,s1:.24,ease:E.bell,c:CC(Math.random()<.7?0xd8ff3c:0xffffff),k:1.1,scroll:0});
  if(!b.sw&&v>(cycle<2?.75:.6)){b.sw=1;let j=0;for(let i=0;i<5;i++)if(i!==b.sl)dlFlow(LANES[i],e,{dmg:d.dmg*.85},.08*j++);e.pu=1.2;SND.ar('bossSlam2',e.x)}if(v>1.75){b.sl=null;PT.lanes=[]}}
 if(out&&t>1.5+N*TT+.9)sgEnd(e)}
/* ---------- Deriva: chiude le ali e affonda nel pozzo, le crepe del pianeta si accendono ed eruttano, poi il vento nero lo porta da un lato all'altro sopra la pista ---------- */
function sgCrack(i){let m=SGS.crk[i];if(!m){const g=fhGeometry('sg_crk',a=>{const {B,rr}=fhTools(77);a.G=1;let x=0;for(let k=0;k<20;k++){const nx=(rr()-.5)*.7,z=-k*1.75,L=Math.hypot(nx-x,1.75),r=Math.atan2(nx-x,-1.75);B(a,0xff6a00,(x+nx)/2,.05,z-.87,.3,.03,L+.1,0,-r+Math.PI,0);B(a,0xfff07a,(x+nx)/2,.07,z-.87,.1,.03,L,0,-r+Math.PI,0);if(k%3===0)B(a,0xff6a00,nx+(rr()-.5)*.5,.05,z,.12,.03,.9,0,rr()*3,0);x=nx}a.G=0;B(a,0x000000,0,-1,0,.01,.01,.01)});if(!PT.gmO)PT.gmO=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false});m=SGS.crk[i]=new THREE.Mesh(g.userData.glow,PT.gmO);m.frustumCulled=false;scene.add(m)}return m}
function sgDrago(e,b,d,t,dt){const N=sgN(b,2,1),TT=1.9,L0=1.3+N*TT;
 if(t<1.2){b.dv=sat(t/1.05);if(t>.25)e.inv=true;if(!b.wh){b.wh=1;SND.ar('cdFlap',e.x)}if(t>.45&&Math.random()<dt*40)fx.smoke(e.x+rnd(-2,2),.3,e.z+rnd(-1,1),0x0a0814,1,1.1,{vy:2,scroll:0});if(!b.fk0&&t>.5){b.fk0=1;SND.ar('dsBurst',e.x);fx.ring(e.x,.06,e.z,0xd8d2ff,8,.7);shake(.5)}}
 if(t>1.3&&b.fk<N&&t>1.3+b.fk*TT){b.fk++;const s=ptSafe(b.sf,cycle<2?2:1,0,4);b.cr=[0,1,2,3,4].filter(i=>!s.includes(i));b.ct0=t;b.ce=0;PT.lanes=b.cr.map(i=>LANES[i]);b.cr.forEach((i,k)=>{const m=sgCrack(k);m.position.set(LANES[i],0,3);m.visible=true;m.scale.set(1,1,.01)});SND.ar('wfRumble',0,1.4)}
 if(b.cr){const v=t-b.ct0,W=cycle<2?1.15:1;b.cr.forEach((i,k)=>{const m=SGS.crk[k];m.scale.z=Math.min(1,v/.45);m.scale.x=(.5+1.1*sat(v/W))*(1+.2*Math.sin(t*26));if(v>.5&&v<W&&Math.random()<dt*14)SG.add({x:LANES[i]+rnd(-.3,.3),y:.1,z:rnd(-14,1),vx:0,vy:rnd(1.5,3),vz:0,life:.5,s0:.13,s1:0,c:CC(0xff9a2f),k:1,scroll:0})});
  if(v>=W&&!b.ce){b.ce=1;shake(.5);fovKick=3;SND.ar('bossSlam3',0);HAPT.play([50,30,30]);for(const i of b.cr)for(let k=0;k<6;k++){const z=1-k*3.6;SG.beam(LANES[i],0,z,LANES[i]+rnd(-.3,.3),rnd(5,8),z,0xff6a00,1.1,.5,1);SG.beam(LANES[i],0,z,LANES[i],4,z,0xfff07a,.4,.35,1);fx.fire(LANES[i],.6,z,1.1);if(k<3)fx.debris(LANES[i],.4,z,BOSS[3].deb,3,7,.2,{scroll:0})}if(!dying&&b.cr.some(i=>Math.abs(R.x-LANES[i])<.8))hurt(d.dmg*.95,true)}
  if(v>W+.35){for(const m of SGS.crk)m.visible=false;b.cr=null;PT.lanes=[]}}
 if(t>L0){/* salto: arco da una sponda all'altra sopra la strada, davanti al rover; ne cadono brace e pietre segnate a terra */if(!b.lp){b.lp=1;b.ls=Math.random()<.5?-1:1;b.flp=0;SND.ar('bossRoar',b.ls*4);for(const [i,x] of[R.x,...LANES.filter(x=>Math.abs(x-R.x)>1).sort(()=>Math.random()-.5).slice(0,2)].entries())arHazard(x,.35+i*.22)}
  const v=(t-L0)/2.3;if(v<1){/* il relitto portato dal vento nero (cdFirma) */b.fv=v;const x=-b.ls*Math.cos(Math.PI*v)*14,y=Math.sin(Math.PI*v)*8.6-1.6;
   const fp=Math.floor(e.r.fph/6.283);if(fp!==b.flp){b.flp=fp;if(v>.08&&v<.92)SND.ar('cdFlap',x)}
   if(y>0){if(Math.random()<dt*34)fx.smoke(x-b.ls*rnd(0,3),y+rnd(-1,1),-12.5+rnd(-1,1),0x0a0814,1,.9,{scroll:0});if(Math.random()<dt*(SV.fx?46:20))FXG.add({x:x-b.ls*rnd(0,3),y,z:-11.5,vx:rnd(-1,1),vy:-1,vz:rnd(0,3),g:8,life:.9,s0:.13,s1:0,c:CC(0xd8d2ff),scroll:0})}
   for(const [i,k] of[[0,.1],[1,.88]])if(v>k&&!(b.brk>>i&1)){b.brk|=1<<i;const X=(i?1:-1)*b.ls*13;fx.ring(X*.7,.08,-12.5,0xd8d2ff,6,.6);SND.ar('dsBurst',X);shake(.35)}}
  if(v>=1){const w=sat((t-L0-2.3)/.9);b.fv=null;b.dv=1;b.dup=w;if(!b.up){b.up=1;PT.dimT=1;fx.ring(e.x,.06,e.z,0xd8d2ff,8,.7);shake(.5);SND.ar('bossRise',0);SND.ar('dsBurst',e.x)}if(w>.4&&!b.wh2){b.wh2=1;SND.ar('cdFlap',e.x,1);cdDust(e.x,e.z+2,SV.fx?12:6,1.8)}if(w>=1){b.dup=0;b.dv=0;b.lp=b.up=b.wh=b.wh2=b.brk=b.fk0=0;cdLand(e.r);sgEnd(e)}}}}
/* ---------- Numen: tutto diventa sagoma nera contro il cielo; le stelle tornano su e solo le scie di quelle che cadono fanno luce ---------- */
function sgBuio(e,b,d,t,dt){const N=sgN(b,5,3),gap=cycle<2?1.05:.92,out=t>1.4+N*gap+1.4;PT.dimT=out?1:.06;if(SKYF.h&&!out)vsSky(1.7);
 if(Math.random()<dt*(SV.fx?34:16)&&!out){const x=(Math.random()<.5?-1:1)*rnd(4.6,22),z=rnd(-50,-4);SG.add({x,y:0,z,vx:0,vy:rnd(5,11),vz:0,life:1.6,s0:.16,s1:.03,c:CC(pick([0xd8fff0,0x6ae0c0,0xffffff])),k:1,scroll:0})}
 if(t>1.4&&b.fk<N&&t>1.4+b.fk*gap){b.fk++;const s=ptSafe(b.sf,cycle<2?2:1,0,4);for(let i=0;i<5;i++)if(!s.includes(i))ptOb('stella',LANES[i],-40,{v:15,d:d.dmg*.6,sp:0});SND.ar('vsLull',e.x);fx.ring(e.x,5,e.z+1,0xd8fff0,4,.6)}
 for(const o of PTO)if(o.k==='stella'){SG.add({x:o.x+rnd(-.1,.1),y:.8,z:o.z-.3,vx:0,vy:.4,vz:-3,life:.5,s0:.42,s1:.04,c:CC(0xff7ae0),k:.8,scroll:0});if(Math.random()<.5)SG.add({x:o.x,y:.8,z:o.z,vx:0,vy:0,vz:0,life:.2,s0:.55,s1:.2,c:CC(0xffffff),k:.8,scroll:0})}
 if(out&&t>1.4+N*gap+2.2){if(SKYF.h)vsSky(1);e.r.skyL=-1;sgEnd(e)}}
/* nuovo attacco della seconda meta' (atk 'file'): tre-quattro file di ostacoli propri del boss, che avanzano con corsie libere concatenate */
function sgRows(e){const b=e.bs,k=SGK[b.pl],n=cycle<2?3:4,st={l:foNear()};for(let i=0;i<n;i++)b.q.push({t:i*.85,f:()=>{if(e.dead)return;ptRow(k,e.z+3,ptSafe(st,i===0||cycle<2?2:1,0,4),{v:9.5,d:e.d.dmg*.55,sp:k==='lama'?11:k==='rock'?6:0,hop:k==='rock',hp:k==='lastra'?4*rgU()*3:0});for(const x of LANES)fx.smoke(x,.3,e.z+3,PL.dust,1,.6,{scroll:0});SND.ar('bossSlam'+b.pl,e.x);if(b.pl===0){SND.ar('wfSaw',0);for(const o of PTO)if(o.k==='lama'&&o.t===0){fx.flash(o.x,.4,o.z,0xffb000,1.6,.18);fx.debris(o.x,.2,o.z,WFS,4,4,.16,{scroll:0})}}shake(.12)}});e.pu=1.2;b.tt=n*.85+.4}
