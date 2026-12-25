//@@DATA
//@@CODE
/* ---------- UMBRA: occhi e anelli (3.11.0, richiesta utente: creature fatte di occhi, ali e anelli, nate da Vespera) ----------
 Schegge cadute dalla stella: globi chiari con palpebre vere (due mezze sfere che ruotano), piume pallide, anelli viola e d'oro.
 Vespera e' pietra e fuoco, il guardiano Trino sono tre maschere: qui ogni creatura ha UN occhio protagonista e un gesto suo. */
const UMC={iv:0xb9c2ba,il:0xe4efe8,id:0x7e8088,vi:0x7a3ac8,vl:0xa06ae0,vd:0x3c2258,pk:0xff7ae0,go:0xe07a30,gl:0xffb060,wh:0xffffff,bk:0x07040a,mi:0x6ae0c0,rs:0x8a1420};
/* bulbo che guarda +z: bianco, iride luminosa, pupilla (sl = fessura verticale), riflesso */
function umEye(a,x,y,z,d,c,sl,ng){const {CY,B}=fhTools(3),H=Math.PI/2;a('sp6',UMC.il,x,y,z,d,d,d);a('sp6',UMC.pk,x,y,z-d*.1,d*1.01,d*.8,d*.86);if(!ng)a.G=1;CY(a,c||UMC.vi,x,y,z+d*.44,d*.6,d*.12,H,0,0,'cyl6');a.G=0;if(sl)a('oct',UMC.bk,x,y,z+d*.5,d*.2,d*.5,d*.1);else CY(a,UMC.bk,x,y,z+d*.47,d*.3,d*.12,H,0,0,'cyl6');if(!ng)a.G=1;B(a,UMC.wh,x+d*.13,y+d*.14,z+d*.53,d*.11,d*.11,d*.04);a.G=0}
/* occhietto da anello: tre pezzi, senza luce propria */
function umEy2(a,x,y,z,d,c){const {B}=fhTools(3);a('oct',UMC.wh,x,y,z,d*1.5,d,d*.6);a('oct',c||UMC.vi,x,y,z+d*.18,d*.62,d*.7,d*.35);B(a,UMC.bk,x,y,z+d*.33,d*.2,d*.32,d*.08)}
/* palpebra: mezza sfera col bordo sull'equatore; up=1 sopra (con le ciglia), 0 sotto. Aperta = ruotata indietro */
function umLid(a,d,c,up,lash){const R=d*.545;a(new THREE.SphereGeometry(R,9,3,0,6.2832,0,1.5708),c,0,0,0,1,1,1,up?0:Math.PI);const n=lash||0;for(let i=0;i<n;i++){const q=(i/(n-1)-.5)*2;a('cn4',UMC.vd,Math.sin(q)*R*1.12,up?.02:-.02,Math.cos(q)*R*1.12,d*.09,d*.24,d*.06,(up?1:2.1)*Math.cos(q)+(up?0:0),0,-Math.sin(q)*1.2)}}
function umRing(a,R,t,n,c,x,y,z,rx,ry,rz){a(new THREE.TorusGeometry(R,t,4,n),c,x||0,y||0,z||0,1,1,1,rx||0,ry||0,rz||0)}
/* ala di piume nel piano verticale (guarda il giocatore): n piume dal gomito, da a0 ad a1 */
function umWg(a,s,n,L,a0,a1,K,w){const {S,G}=fhTools(3),ex=L*.42,ey=Math.sin(a0)*L*.3;S(a,UMC.iv,[0,0,0],[s*ex,ey,0],w*.55);for(let i=0;i<n;i++){const u=n>1?i/(n-1):0,q=a0+(a1-a0)*u,k=1-u*.75;G(a,s*ex*k,ey*k,.012*(i%2)-.02*i,0,0,s>0?q:Math.PI-q,()=>{a(vrFace([[-.5,-.4],[.2,-.5],[.5,0],[.2,.5],[-.5,.4]],.035,L*(1-u*.32),w),K[i%K.length],L*(1-u*.32)*.42,0,0,1,1,1);a(vrFace([[-.5,-.4],[.2,-.5],[.5,0],[.2,.5],[-.5,.4]],.035,L*.3,w*.45),UMC.vl,L*(1-u*.32)*.7,0,.012,1,1,1)})}}
/* mano pallida: palmo in basso, dita verso +y */
function umHand(a,s,k){const {S}=fhTools(3);a('dode',UMC.iv,0,0,0,k*.62,k*.6,k*.3);for(let i=0;i<4;i++){const x=(-.21+i*.14)*k,h=(i===1||i===2?.44:.34)*k;S(a,UMC.il,[x,k*.2,0],[x*1.15,k*.2+h*.55,k*.04],k*.12);S(a,UMC.iv,[x*1.15,k*.2+h*.55,k*.04],[x*1.2,k*.2+h,k*.13],k*.1);a('cn4',UMC.vi,x*1.2,k*.24+h,k*.16,k*.08,k*.14,k*.06,.5)}S(a,UMC.il,[-s*k*.22,-k*.05,0],[-s*k*.44,k*.16,k*.08],k*.12)}
/* battito di ciglia: 0 aperto, 1 chiuso; ph sfasa gli individui */
const umBl=(t,ph,f)=>{const u=(t*(f||.36)+ph)%1;return u<.055?Math.sin(u/.055*Math.PI):0};
/* apre e chiude le due palpebre: o = 0 chiuse, 1 aperte, 1.4 spalancate */
const umLd=(T,B,o)=>{T.rotation.x=.12-o*.82;B.rotation.x=-.12+o*.7};

spDef(4,'scarabeo','scheggia','Sbircione',{col:0xb9c2ba,acc:0xff7ae0,boom:0xff00d8,ek:'ev'},
 (g,r)=>{const b=feMat(g),C=UMC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  r.eye=fePart(r,'u1_ey',r.body,b,a=>{umEye(a,0,0,0,.64,C.pk);S(a,C.pk,[0,0,-.28],[.03,-.05,-.44],.13,'tb5');S(a,C.go,[.03,-.05,-.44],[-.03,.0,-.62],.09,'tb5');S(a,C.go,[-.03,0,-.62],[.04,.1,-.76],.06,'tb5')});
  r.lt=fePart(r,'u1_lt',r.body,b,a=>umLid(a,.64,C.vi,1,5));r.lb=fePart(r,'u1_lb',r.body,b,a=>umLid(a,.64,C.vd,0));
  r.wings=[-1,1].map(s=>fePart(r,'u1_w'+s,r.body,b,a=>{S(a,C.iv,[0,0,0],[s*.44,.02,.1],.12);for(let i=0;i<5;i++)nvFea(a,[C.il,C.vl,C.iv][i%3],s,s*(.1+i*.09),.012*(i%2),.06,1.45-i*.32,.5+i*.05,.17,.04);a('oct',C.pk,s*.46,.03,.12,.14,.1,.14)},s*.28,.04,-.08));
  r.hal=fePart(r,'u1_ha',r.body,b,a=>{umRing(a,.5,.04,10,C.go);for(let i=0;i<5;i++){const q=i*1.257;a('oct',C.gl,Math.cos(q)*.56,Math.sin(q)*.56,0,.12,.22,.07,0,0,q-H)}},0,.04,-.26)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0,ph=e.pv?0:(e.bx||0)*.13+1,f=Math.sin(t*17);r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(f*.62*(1-q*.6)+.12);w.rotation.y=s*q*.55});
  /* sbircia: si socchiude, guarda di lato, poi spalanca e scatta */
  const pk2=Math.sin(t*1.7+ph*3);r.eye.rotation.y=damp(r.eye.rotation.y,q>.3?0:clamp((R.x-e.x)*.12,-.45,.45)+(pk2>.5?.4:pk2<-.6?-.4:0),12,dt);r.eye.rotation.x=-.32+Math.sin(t*2.3)*.12;
  umLd(r.lt,r.lb,Math.max(0,.62+q*.75-h*.5)*(1-umBl(t,ph,.5)));r.hal.rotation.z+=dt*(1.4+q*9);r.body.rotation.x=damp(r.body.rotation.x,.1+q*.2,10,dt);sBank(e,dt,.14);sFx(e,dt,5+12*q,{s0:.07,c:CC(Math.random()<.5?0xff7ae0:0xffb060)});return yy-f*.03+Math.sin(t*4)*.1},
 {role:'Volatore',k:20,short:'Occhio alato che spia tutti da dietro le palpebre.',lore:'Vespera ha battuto le ciglia troppo forte e lui è volato via. Da allora sbircia chiunque passi, con la scusa di cercare la strada di casa.',tip:'Quando spalanca le palpebre sta per scattare: basta un colpo pieno per chiudergliele.'});
SPEC.scheggia.mv=(e,dt,vz)=>{if(e.dsT==null){if(e.z<-16||e.z>-9.5)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.34&&u<.95?1:0,13,dt);return vz*(u<.4?.4:u<.8?1.6:1)};

spDef(4,'sciame','lucciole','Monocolo',{col:0xb9c2ba,acc:0xffb060,boom:0xff00d8,ek:'ev'},
 (g,r)=>{const b=feMat(g),C=UMC,{B,CY,S}=fhTools(3);r.body=guG(g);
  r.eye=fePart(r,'u2_ey',r.body,b,a=>umEye(a,0,0,0,.42,C.vl));r.lt=fePart(r,'u2_lt',r.body,b,a=>umLid(a,.42,C.vi,1,3));
  r.ring=fePart(r,'u2_rg',r.body,b,a=>{umRing(a,.34,.05,12,C.go);umRing(a,.34,.025,12,C.gl,0,0,.05);for(const s of[-1,1])a('oct',C.gl,0,s*.4,0,.12,.14,.1)});
  /* catenella d'oro e ciondolo, come un vero monocolo */
  r.ch0=fePart(r,'u2_cn',r.body,b,a=>{for(let i=0;i<4;i++)B(a,i%2?C.go:C.gl,Math.sin(i*.8)*.05,-.06-i*.1,0,.05,.09,.03,0,i%2?1.57:0,.2);a('oct',C.pk,.03,-.5,0,.12,.2,.12)},.3,-.18,0)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),ph=e.pv?0:(e.bx||0)*.21+.4;r.ring.rotation.y=Math.sin(t*3.4)*.95;r.ring.rotation.x=-.2+Math.sin(t*2.1)*.35;r.eye.rotation.y=clamp((R.x-e.x)*.14,-.5,.5)+Math.sin(t*3.3)*.22;r.eye.rotation.x=-.3+Math.cos(t*2.7)*.16;
  r.lt.rotation.x=.12-(.55+.3*Math.sin(t*1.9+ph)-h*.6)*(1-umBl(t,ph,.6))*.9;r.ch0.rotation.z=Math.sin(t*5.2)*.5-clamp((e.vx||0)*.1,-.6,.6);r.ch0.rotation.x=Math.cos(t*4.1)*.3+.3;r.body.rotation.z=Math.sin(t*2.6)*.16;sBank(e,dt,.15);sFx(e,dt,5,{s0:.06,c:CC(Math.random()<.5?0xffb060:0xff7ae0)});return yy+Math.sin(t*5)*.1},
 {role:'Sciame',k:25,short:'Occhietto snob dentro un anello d’oro con la catenella.',lore:'Gira in gruppo perché da solo non saprebbe chi criticare. Ti osserva, sospira, si sistema la catenella e si butta: l’eleganza prima di tutto.',tip:'Si muovono a onde larghe: aspetta che tornino verso il centro.'});
SPEC.lucciole.mv=(e,dt,vz)=>vz*(1+.36*Math.sin(e.t*8));

spDef(4,'corazzato','monolite','Carro vegliante',{sk:'gravita',col:0x7a3ac8,acc:0xa020ff,boom:0xa020ff,ek:'ev',my:2.1,wy:3},
 (g,r)=>{const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  /* due ruote con gli occhi sul battistrada: rotolano sulla strada */
  r.wh=[-1,1].map(s=>fePart(r,'u3_wh',g,b,a=>{umRing(a,.6,.17,12,C.vi,0,0,0,0,H);umRing(a,.6,.08,12,C.go,.12,0,0,0,H);umRing(a,.6,.08,12,C.go,-.12,0,0,0,H);for(let i=0;i<4;i++)B(a,i%2?C.iv:C.id,0,0,0,.09,1.06,.12,i*.785);a('dode',C.gl,0,0,0,.4,.32,.32);for(let i=0;i<7;i++)G(a,0,0,0,i*.8976,0,0,()=>umEy2(a,0,0,.75,.21,i%2?C.pk:C.vl))},s*.74,.77,0));
  fePart(r,'u3_bd',r.body,b,a=>{CY(a,C.go,0,.77,0,.14,1.3,0,0,H,'cyl6');a('tp6',C.iv,0,.72,-.04,.8,.56,.66);for(let i=0;i<7;i++){const q=(i-3)*.42;G(a,Math.sin(q)*.36,.9,Math.cos(q)*.3-.04,.12,q,0,()=>a(vrFace([[-.5,.5],[.5,.5],[.5,-.3],[0,-.5],[-.5,-.3]],.05,.17,.62),i%2?C.il:C.id,0,-.26,0,1,1,1))}a('dode',C.vd,0,1.16,-.14,.86,.5,.7);umRing(a,.4,.06,10,C.go,0,1.03,.02,H)});
  r.eg=guG(r.body,0,1.46,.04);r.eye=fePart(r,'u3_ey',r.eg,b,a=>umEye(a,0,0,0,.84,C.vl,1));r.lt=fePart(r,'u3_lt',r.eg,b,a=>umLid(a,.84,C.vi,1,7));r.lb=fePart(r,'u3_lb',r.eg,b,a=>umLid(a,.84,C.vd,0));
  r.wings=[-1,1].map(s=>fePart(r,'u3_w'+s,r.body,b,a=>umWg(a,s,6,.98,1.25,-.35,[C.il,C.iv,C.id],.26),s*.34,1.36,-.32));
  r.hal=fePart(r,'u3_ha',r.eg,b,a=>{umRing(a,.42,.05,12,C.gl,0,0,0,H);for(let i=0;i<6;i++){const q=i*1.047;a('cn4',C.go,Math.sin(q)*.44,.09,Math.cos(q)*.44,.1,.2,.1)}},0,.66,0);
  r.orb=fePart(r,'u3_or',r.eg,b,a=>{a.G=1;a('ico',C.vi,0,0,0,.5,.5,.5);a('oct',C.pk,0,0,0,.62,.2,.2);a('oct',C.pk,0,0,0,.2,.62,.2);a.G=0},0,.72,0);
  r.tur=guG(r.eg,0,.64,0);r.bar=guG(r.tur,0,0,.2);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xa020ff);r.mz=.4},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),v=vz==null?2:Math.abs(vz),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);if(!e.pv||1){r.wh[0].rotation.x+=dt*v/.77;r.wh[1].rotation.x+=dt*v/.77*1.0}
  const j=Math.abs(Math.sin(t*6.5))*.035;r.body.position.y=j;r.body.rotation.z=Math.sin(t*3.2)*.035;r.body.rotation.x=.03-c*.06+k*.15;r.eg.rotation.y=e.yaw*.5;
  /* carica: guarda in alto, verso la sfera che si gonfia dentro l'aureola */
  r.eye.rotation.y=e.yaw*.5+Math.sin(t*1.3)*.16*(1-c);r.eye.rotation.x=-.2+Math.sin(t*1.9)*.09-c*.5+k*.5;umLd(r.lt,r.lb,Math.max(0,.86+c*.5-h*.45)*(1-umBl(t,.3)*(1-c)));
  r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(.05+Math.sin(t*2.2)*.08+c*.3-k*.35);w.rotation.y=-s*(.25-c*.2)});r.hal.rotation.y+=dt*(1.2+9*c);r.hal.position.y=.66+Math.sin(t*2)*.03+c*.08;
  r.orb.visible=c>.05;r.orb.scale.setScalar(Math.max(.01,c*(1+.1*Math.sin(t*28))));r.orb.position.y=.76+c*.1;r.orb.rotation.set(t*3,t*2,0);if(c>.2)sFx(e,dt,16*c,{x:e.x+rnd(-.5,.5),y:2.3+rnd(-.2,.4),z:e.z+rnd(-.3,.3),s0:.08,c:CC(0xa020ff)});return yy},
 {role:'Corazzato',k:10,short:'Cocchio di ruote piene di occhi, con le ali ripiegate.',lore:'Trasportava la luce di Vespera da un capo all’altro del cielo. Gli occhi sulle ruote vedono la strada, il cielo, la strada, il cielo. Ha la nausea da quattromila anni.',tip:'È alto e resiste a lungo: inizia a sparargli presto, e allontanati dalla sfera che lancia.'});
SPEC.monolite.mv=(e,dt,vz)=>vz*(1+.22*Math.sin(e.t*3.2));

spDef(4,'torretta','prisma','Astrolabio inquieto',{sk:'rifrazione',col:0xb9c2ba,acc:0xff7ae0,boom:0xff00d8,ek:'ev',my:1.2,wy:2.45},
 (g,r)=>{const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;
  /* due mani escono dalla strada e reggono gli anelli */
  fePart(r,'u4_bs',g,b,a=>{CY(a,C.vd,0,.05,0,1.2,.1,0,0,0,'cyl6');for(let i=0;i<8;i++){const q=i*.785;a('dode',i%2?C.id:C.vd,Math.sin(q)*.62,.05,Math.cos(q)*.6,.3,.2,.26,0,q,.3)}});
  r.hn=[-1,1].map(s=>fePart(r,'u4_h'+s,g,b,a=>{S(a,C.id,[s*.12,-.1,0],[s*.06,.3,0],.24,'tb5');umRing(a,.17,.035,8,C.go,s*.08,.22,0,H);G(a,s*.03,.42,.02,0,0,-s*.12,()=>umHand(a,-s,.8))},s*.46,0,.06));
  r.tur=guG(g,0,1.32,0);const rg=(id,R,t,c,n,k,d)=>fePart(r,id,r.tur,b,a=>{umRing(a,R,t,14,c);for(let i=0;i<n;i++){const q=i/n*6.283+.4;if(k)umEy2(a,Math.cos(q)*R,Math.sin(q)*R,t*1.1,d,k);else a('oct',C.gl,Math.cos(q)*(R+.02),Math.sin(q)*(R+.02),0,.1,.18,.1,0,0,q-H)}});
  r.rg=[rg('u4_r0',.74,.055,C.vi,6,C.pk,.2),rg('u4_r1',.58,.045,C.il,4,C.vl,.15),rg('u4_r2',.44,.04,C.go,8,0,0)];
  r.eye=fePart(r,'u4_ey',r.tur,b,a=>umEye(a,0,0,0,.54,C.pk));r.lt=fePart(r,'u4_lt',r.tur,b,a=>umLid(a,.54,C.vi,1,5));r.lb=fePart(r,'u4_lb',r.tur,b,a=>umLid(a,.54,C.vd,0));
  r.bar=guG(r.tur,0,0,.3);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xff7ae0);r.mz=.4},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,9),k=Math.max(0,e.rc.x),w=1-c;sAim(e,dt,r.tur);r.tur.position.y=1.32+Math.sin(t*2)*.05+c*.05;r.tur.position.z=-k*.2;
  /* gli anelli vagano ognuno sul suo asse; quando carica si allineano verso il rover come un bersaglio */
  const A=r.rg;A[0].rotation.set(Math.sin(t*.9)*1.3*w,Math.sin(t*.7+1)*1.2*w,t*.5);A[1].rotation.set(Math.sin(t*1.3+2)*1.5*w,Math.cos(t*1.1)*1.4*w,-t*.8);A[2].rotation.set(Math.cos(t*1.7)*1.6*w,Math.sin(t*1.5)*1.6*w,t*(1.2));
  for(let i=0;i<3;i++){A[i].position.z=c*(.16*i)+k*.1*i;A[i].scale.setScalar(1+k*.12*(3-i)-c*.06)}
  r.eye.rotation.y=Math.sin(t*1.1)*.4*w;r.eye.rotation.x=-.26+Math.sin(t*1.6)*.12*w;umLd(r.lt,r.lb,Math.max(0,.8+c*.5-k*.5-h*.4)*(1-umBl(t,.6)*w));
  r.hn.forEach((m,i)=>{const s=i?1:-1;m.rotation.z=-s*(.08+.05*Math.sin(t*2))+s*c*.16;m.rotation.x=-.06+Math.sin(t*1.4+i)*.05-k*.15});if(c>.3)sFx(e,dt,14*c,{x:e.x+rnd(-.7,.7),y:1.3+rnd(-.6,.6),z:e.z+.3,vz:.5,s0:.08,c:CC(0xff7ae0)});return yy},
 {role:'Sentinella',k:12,short:'Occhio sospeso fra tre anelli, retto da due mani.',lore:'Misura la posizione delle stelle, e da un po’ ce n’è una che si sposta. Ha smesso di dormire per non perderla di vista. Le mani non si sa di chi siano. Nessuno ha avuto il coraggio di scavare.',tip:'Quando gli anelli si allineano come un bersaglio sta per sparare: il colpo rimbalza sul bordo.'});

spDef(4,'bombarda','ombra','Serafino timido',{sk:'ombra',col:0xb9c2ba,acc:0xa020ff,boom:0xa020ff,ek:'ev',wy:1.75},
 (g,r)=>{const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;r.hull=guG(g);
  fePart(r,'u5_bd',r.hull,b,a=>{a('dode',C.vd,0,0,-.22,.62,.66,.4);umRing(a,.62,.05,12,C.go,0,.06,-.3);for(let i=0;i<8;i++){const q=i*.785+.39;a('cn4',i%2?C.gl:C.go,Math.cos(q)*.76,.06+Math.sin(q)*.76,-.3,.12,.3,.06,0,0,q-H)}});
  r.eye=fePart(r,'u5_ey',r.hull,b,a=>umEye(a,0,0,0,.66,C.pk,1),0,.02,.02);
  /* sei ali: due per volare, due sui piedi, due sul viso (cardine esterno, si aprono come ante) */
  r.wings=[-1,1].map(s=>fePart(r,'u5_w'+s,r.hull,b,a=>umWg(a,s,6,1.18,.75,-.5,[C.il,C.iv,C.vl],.27),s*.26,.1,-.2));
  r.low=[-1,1].map(s=>fePart(r,'u5_l'+s,r.hull,b,a=>umWg(a,s,4,.84,-1.0,-1.75,[C.iv,C.id,C.vl],.22),s*.12,-.2,-.06));
  r.fc=[-1,1].map(s=>fePart(r,'u5_f'+s,r.hull,b,a=>umWg(a,-s,5,.72,1.05,-.75,[C.il,C.iv,C.id],.25),s*.46,-.08,s>0?.36:.42));
  r.tear=fePart(r,'u5_te',r.hull,b,a=>{a.G=1;a('oct',C.vi,0,-.04,0,.3,.36,.3);a('cn4',C.pk,0,.18,0,.16,.3,.16);a.G=0},0,-.42,.3);
  r.bar=guG(r.hull,0,-.35,.3);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xa020ff);r.mz=.3},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,9);spr(e.rc,0,220,13,dt);const k=Math.max(0,e.rc.x),f=Math.sin(t*4.2);
  r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(.1+f*.34+c*.2);w.rotation.y=-s*(.2+f*.12)});r.low.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(-.1+Math.sin(t*4.2-1.1)*.14+c*.35);w.rotation.x=.25+Math.sin(t*2.1)*.08});
  /* si copre il viso; ogni tanto sbircia; per lanciare scopre l'occhio e lascia cadere una lacrima */
  const pe=Math.max(0,Math.sin(t*1.6)-.72)*1.2,o=Math.min(1,c*1.15+pe+h*.25);r.fc.forEach((w,i)=>{const s=i?1:-1;w.rotation.y=s*o*2.35;w.rotation.x=-.05*o});
  r.eye.rotation.x=-.2+c*.32-k*.3;r.eye.rotation.y=clamp((R.x-e.x)*.1,-.4,.4)*(1-c*.4)+(1-c)*Math.sin(t*2.2)*.2;r.tear.visible=c>.1;r.tear.scale.setScalar(Math.max(.01,c));r.tear.position.y=-.32-c*.16;
  r.hull.rotation.z=Math.sin(t*1.4)*.06;r.hull.rotation.x=.06+c*.12-k*.2;sFx(e,dt,5,{x:e.x+rnd(-.9,.9),s0:.07,vy:-.4,c:CC(Math.random()<.5?0xa020ff:0xd8fff0)});return yy-f*.07},
 {role:'Bombardiere',k:12,short:'Ha sei ali: due per volare e quattro per nascondersi.',lore:'È bellissimo e non lo sopporta. Si copre il viso per non essere guardato e, quando deve guardare lui, piange dall’imbarazzo. Le lacrime purtroppo aprono crepe nella realtà.',tip:'Apre le ali sul viso prima di lanciare: la lacrima cade sul cerchio, giraci intorno.'});
SPEC.ombra.mv=(e,dt,vz)=>vz*(1+.25*Math.cos(e.t*4.2));

/* ---- creature speciali di Umbra ---- */
SPB.spettro={/* Occhiolino: un occhio in piedi come una porta. Sparire = strizzarsi; mentre lo fa, saluta */
 build(g,r){const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2,AL=[[0,-.5],[.3,-.28],[.42,0],[.3,.28],[0,.5],[-.3,.28],[-.42,0],[-.3,-.28]];r.body=guG(g);
  fePart(r,'u6_bk',r.body,b,a=>{a(vrFace(AL,.1,1.32,1.74),C.go,0,0,-.14,1,1,1);a(vrFace(AL,.1,1.12,1.52),C.vd,0,0,-.09,1,1,1);for(let i=0;i<14;i++){const q=i/14*6.283+.224,x=Math.cos(q)*.6,y=Math.sin(q)*.84;a('cn4',i%2?C.il:C.vl,x*1.06,y*1.06,-.1,.13,i%2?.42:.3,.05,0,0,Math.atan2(y,x)-H)}});
  r.eye=fePart(r,'u6_ey',r.body,b,a=>{a('sp6',C.il,0,0,.02,.82,1.16,.36);a.G=1;CY(a,C.pk,0,0,.2,.54,.05,H,0,0,'cyl6');a.G=0;CY(a,C.vi,0,0,.215,.4,.05,H,0,0,'cyl6');a('oct',C.bk,0,0,.24,.16,.42,.06);a.G=1;B(a,C.wh,.1,.13,.26,.1,.1,.03);a.G=0});
  /* ante: due mezze mandorle col cardine sul bordo */
  r.dr=[-1,1].map(s=>fePart(r,'u6_d'+s,r.body,b,a=>{const m=[[0,-.72],[0,.72],[-.24,.52],[-.44,.26],[-.52,0],[-.44,-.26],[-.24,-.52]].map(p=>[p[0]*s,p[1]]);a(vrFace(s>0?m:m.slice().reverse(),.07,1,1),C.vi,0,0,0,1,1,1);for(let i=0;i<5;i++)B(a,C.vd,-s*(.3-Math.abs(i-2)*.07),-.44+i*.22,.05,.34-Math.abs(i-2)*.08,.045,.05,0,0,s*(i-2)*.14)},s*.55,0,.1));
  r.hands=[-1,1].map(s=>fePart(r,'u6_h'+s,g,b,a=>{umHand(a,s,.56);umRing(a,.13,.03,8,C.go,0,-.18,0,H)},s*.86,-.1,.24))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),p=e.ph,o=p==='gone'?0:p==='out'?clamp(e.pt/.28,0,1):p==='in'?clamp(1-e.pt/.28,0,1):e.pv?1-umBl(t,.2,.3):1,q=e.op=o;
  /* prima si chiudono le ante, poi l'occhio si stringe in una fessura di luce */
  const d=clamp(1-(q-.35)/.65,0,1),n=clamp(q/.45,0,1);r.dr.forEach((w,i)=>{const s=i?1:-1;w.rotation.y=s*(1-d)*(2.5+Math.sin(t*3)*.08)});r.body.scale.set(.05+.95*n,1+(1-n)*.35,1);r.eye.visible=n>.2;r.eye.rotation.y=clamp((R.x-e.x)*.08,-.3,.3)*n;r.eye.position.x=clamp((R.x-e.x)*.03,-.1,.1)+Math.sin(t*2.6)*.04;
  r.hands.forEach((m,i)=>{const s=i?1:-1,wv=i&&d>.05;m.visible=n>.1;m.scale.setScalar(Math.max(.01,n));m.position.set(s*lerp(.35,.8,n),-.5+Math.sin(t*3+i*2)*.1+(wv?.3*d:0),.62);m.rotation.z=-s*.25+(wv?Math.sin(t*24)*.5:Math.sin(t*2+i)*.12);m.rotation.x=-h*.6});
  yy+=Math.sin(t*2.2)*.16;e.m.rotation.z=damp(e.m.rotation.z,clamp(-e.vx*.1,-.5,.5),6,dt);if(!e.pv&&q<.9&&Math.random()<dt*24)FXG.add({x:e.x+rnd(-.2,.2),y:yy+rnd(-.8,.8),z:e.z,vx:rnd(-1.2,1.2),vy:rnd(-.2,.6),vz:0,life:.4,s0:.1,s1:0,c:CC(0xff00d8),scroll:0});return yy}};
SPB.obelisco={/* Burattinaia: i fili che proteggono i vicini partono dall'occhio nell'aureola (quota 3,05: vedi bxPre) */
 build(g,r){const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;
  r.robe=fePart(r,'u7_rb',g,b,a=>{a('tp6',C.vd,0,.95,0,.98,1.9,.86);for(let k=0;k<2;k++)for(let i=0;i<9;i++){const q=i*.698+k*.35,y=k?1.42:.55,R2=k?.36:.5;G(a,Math.sin(q)*R2,y,Math.cos(q)*R2*.9,-.13,q,0,()=>a(vrFace([[-.32,.5],[.32,.5],[.5,-.36],[0,-.5],[-.5,-.36]],.05,k?.3:.42,k?.95:1.05),[C.iv,C.vi,C.id][(i+k)%3],0,0,0,1,1,1))}a('dode',C.iv,0,2.02,0,.82,.44,.6);umRing(a,.3,.05,10,C.go,0,2.2,0,H);S(a,C.il,[0,2.1,0],[0,2.62,0],.15,'tb5');for(let i=0;i<3;i++)umEy2(a,0,1.72-i*.4,.46+i*.06,.24-i*.02,i%2?C.vl:C.pk)});
  /* quattro braccia: due per lato, muovono i fili */
  r.arms=[-1,1].map(s=>fePart(r,'u7_a'+s,g,b,a=>{for(const [x,y,z,X,Y,k] of[[.52,.12,.12,.78,.66,.42],[.6,-.3,.22,1.02,.12,.38]]){S(a,C.il,[0,y*.4,0],[s*x,y,z],.11,'tb5');S(a,C.iv,[s*x,y,z],[s*X,Y,z+.12],.09,'tb5');G(a,s*X,Y+.12,z+.14,.3,0,-s*.25,()=>umHand(a,s,k))}},s*.3,2.02,.02));
  /* marionette: occhietti appesi alle dita */
  r.pu=[-1,1].map(s=>fePart(r,'u7_p',g,b,a=>{B(a,C.gl,0,-.42,0,.022,.84,.022);umEy2(a,0,-.92,0,.26,C.pk);B(a,C.gl,-.12,-.3,-.06,.022,.6,.022);umEy2(a,-.12,-.66,-.06,.2,C.vl)},s*1.28,2.1,.34));
  r.top=guG(g,0,3.05,0);r.ring=fePart(r,'u7_rg',r.top,b,a=>{umRing(a,.56,.055,14,C.go);for(let i=0;i<12;i++){const q=i*.5236;a('cn4',i%2?C.gl:C.il,Math.cos(q)*.7,Math.sin(q)*.7,0,.1,i%2?.22:.36,.05,0,0,q-H)}},0,0,-.08);
  r.eye=fePart(r,'u7_ey',r.top,b,a=>umEye(a,0,0,0,.6,C.vl));r.lt=fePart(r,'u7_lt',r.top,b,a=>umLid(a,.6,C.vi,1,5));r.lb=fePart(r,'u7_lb',r.top,b,a=>umLid(a,.6,C.vd,0))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt);r.top.position.y=3.05+Math.sin(t*2)*.12;r.top.rotation.z=Math.sin(t*1.1)*.1;r.ring.rotation.z+=dt*.7;r.eye.rotation.y=clamp((R.x-e.x)*.1,-.5,.5)+Math.sin(t*.9)*.35;r.eye.rotation.x=-.05+Math.sin(t*1.4)*.14;umLd(r.lt,r.lb,Math.max(0,.8-h*.5)*(1-umBl(t,.4)));
  r.robe.rotation.y=Math.sin(t*.8)*.07;r.robe.rotation.z=Math.sin(t*1.1)*.015;r.arms.forEach((m,i)=>{const s=i?1:-1,q=t*2.3+i*Math.PI;m.rotation.z=s*(Math.sin(q)*.2+.08);m.rotation.x=Math.cos(q*.7)*.12;m.position.y=2.02+Math.sin(q)*.05;const u=r.pu[i];u.position.y=2.14+Math.sin(q)*.27;u.position.x=s*(1.28-Math.sin(q)*.04);u.rotation.z=Math.sin(t*3.1+i)*.22;u.rotation.x=Math.cos(t*2.7+i)*.16});return yy}};
SPB.occhio={/* L'Insonne: fissa una corsia finche' non prende fuoco */
 build(g,r){const b=feMat(g),C=UMC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;
  r.eg=guG(g);r.eye=fePart(r,'u8_ey',r.eg,b,a=>{a('sp6',C.il,0,0,0,1.12,1.12,1.12);a('ico',C.pk,0,0,-.08,1.08,1.02,1);for(const [q,l] of[[.5,.5],[2.4,.46],[3.9,.5],[5.4,.42]]){const x=Math.cos(q),y=Math.sin(q);S(a,C.rs,[x*.5,y*.5,.22],[x*.36,y*.4,.42],.03);S(a,C.rs,[x*.36,y*.4,.42],[x*.32,y*.26,.47],.022)}});
  r.iris=fePart(r,'u8_ir',r.eg,b,a=>{CY(a,C.vd,0,0,0,.66,.05,H,0,0,'cyl6');a.G=1;CY(a,C.mi,0,0,.02,.56,.05,H,0,0,'cyl6');for(let i=0;i<6;i++){const q=i*1.047;B(a,C.wh,Math.cos(q)*.2,Math.sin(q)*.2,.05,.1,.022,.02,0,0,q)}a.G=0},0,0,.5);
  r.pup=fePart(r,'u8_pu',r.eg,b,a=>{CY(a,C.bk,0,0,0,.26,.06,H,0,0,'cyl6');B(a,C.wh,.07,.08,.03,.06,.06,.02)},0,0,.545);
  r.lt=fePart(r,'u8_lt',g,b,a=>umLid(a,1.12,C.vi,1,7));r.lb=fePart(r,'u8_lb',g,b,a=>umLid(a,1.12,C.vd,0));
  /* corona di occhietti: vaga, poi si mette a mirino */
  r.sh=fePart(r,'u8_cr',g,b,a=>{umRing(a,.98,.05,16,C.go);for(let i=0;i<8;i++){const q=i*.785;umEy2(a,Math.cos(q)*.98,Math.sin(q)*.98,.06,.24,i%2?C.pk:C.vl);a('cn4',C.gl,Math.cos(q+.39)*1.1,Math.sin(q+.39)*1.1,0,.11,.26,.06,0,0,q+.39-H)}});
  r.ten=[0,1,2,3].map(i=>{const q=i*1.571+.785;return fePart(r,'u8_tn',g,b,a=>{S(a,C.pk,[0,0,0],[.06,-.34,0],.13,'tb5');S(a,C.go,[.06,-.34,0],[-.05,-.66,0],.09,'tb5');S(a,C.go,[-.05,-.66,0],[.05,-.92,0],.06,'tb5');a('oct',C.vl,.05,-1,0,.14,.2,.14)},Math.cos(q)*.26,-.46,Math.sin(q)*.26-.06)})},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),lk=e.os==='lock',fr=e.os==='fire',L2=gd(e,'lkv',lk||fr||e.pv&&e.chg>0?1:0,7,dt),dx=R.x-e.x;
  r.eg.rotation.y=damp(r.eg.rotation.y,L2>.5?0:clamp(Math.atan2(dx,-e.z),-.7,.7)+Math.sin(t*1.2)*.12,7,dt);r.eg.rotation.x=damp(r.eg.rotation.x,L2>.5?0:-.2,4,dt);if(lk){r.eg.position.x=Math.sin(t*47)*.014*c;r.eg.position.y=Math.cos(t*41)*.014*c}else r.eg.position.x=r.eg.position.y=0;
  /* assonnato quando vaga, si sgrana quando mira, si strizza quando spara */
  umLd(r.lt,r.lb,Math.max(0,fr?.5+.08*Math.sin(t*50):lerp(.72+.12*Math.sin(t*.9),1.2,L2)-h*.3)*(1-umBl(t,.1,.3)*(1-L2)));r.pup.scale.setScalar(lerp(1.1,.42,L2)+(fr?.9:0));r.iris.scale.setScalar(1+c*.25+(fr?.2:0));
  const w=1-L2;r.sh.position.y=.78*w;r.sh.rotation.set(1.3*w+Math.sin(t*.8)*.16*w,Math.sin(t*.6)*.2*w,r.sh.rotation.z+dt*(.8+5*c));r.sh.position.z=L2*.34;r.sh.scale.setScalar(lerp(.72,1,L2)-c*.14+(fr?.15:0));
  r.ten.forEach((m,j)=>{m.rotation.x=Math.sin(t*2.4+j)*.3-L2*.25;m.rotation.z=Math.cos(t*2+j*1.3)*.3;m.rotation.y=j*1.571+t*.3});if(lk&&!e.pv&&Math.random()<dt*22)FXG.add({x:e.x+rnd(-1,1),y:yy+rnd(-1,1),z:e.z+.5,vx:0,vy:0,vz:.6,life:.3,s0:.1,s1:0,c:CC(0xffb060),scroll:0});return yy+Math.sin(t*1.8)*.14}};
Object.assign(BXI.spettro,{name:'Occhiolino',short:'Un occhio alto come una porta: strizza e sparisce.',lore:'Vuole solo fare amicizia, ma ogni volta che ti fa l’occhiolino il mondo si chiude insieme alla palpebra e lui si ritrova da un’altra parte. Saluta sempre, prima.',tip:'Mentre è chiuso non lo si può colpire: aspetta che si riapra in un’altra corsia.'});
Object.assign(BXI.obelisco,{name:'Burattinaia',short:'Tiene i fili dei nemici vicini e li protegge.',lore:'Cuce le creature di Umbra al cielo, così la stella può guardare attraverso di loro. I fili tengono, le creature pure. Nessuna ha mai chiesto di essere cucita.',tip:'Distruggila per prima: senza fili gli altri tornano vulnerabili.'});
Object.assign(BXI.occhio,{name:'L’Insonne',short:'Occhio gigante che fissa una corsia finché non prende fuoco.',lore:'Non chiude gli occhi da quando è partito il primo rover: qualcuno doveva tenere il conto. Si vede dalle borse. Ha perso ogni gara di sguardi: gli avversari bruciavano prima della fine.',tip:'La corsia illuminata è il bersaglio: esci subito.'});
for(const k of['u1_lb','u1_lt','u2_lt','u2_cn','u3_lt','u3_lb','u3_or','u3_ha','u4_lt','u4_lb','u4_r2','u4_h-1','u4_h1','u5_te','u5_f-1','u5_f1','u6_ey','u6_d-1','u6_d1','u7_lt','u7_lb','u7_p','u8_lt','u8_lb','u8_ir','u8_pu','u8_tn'])FENS[k]=1;
