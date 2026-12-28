//@@DATA
//@@CODE
/* ---------- AUGURA: creature degli abissi (7.8.0, richiesta utente: oceano a colpo d'occhio, tutto bioluminescente) ----------
 Corpi viola e lilla con parti chiare, che staccano dalla sabbia scura; puntini e organi luminosi verde lime, rosa e ambra. Mai ciano: e' del rover.
 Gli attrezzi um* (occhi, ali, mani) restano per il guardiano Trino. */
const ABC={dk:0x1e1238,vd:0x3c2468,vi:0x7a5ac8,vl:0xa488e6,pl:0xd8c4f8,iv:0xf0ecff,pk:0xff7ae0,mi:0xb8f060,am:0xffc060,wh:0xffffff};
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

spDef(4,'scarabeo','scheggia','Pesce lanterna',{col:0x7a5ac8,acc:0xff7ae0,boom:0xff00d8,ek:'ev'},
 (g,r)=>{const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  /* quasi tutto bocca: testa grossa, denti storti, corpo che si stringe */
  r.head=fePart(r,'z_hd',r.body,b,a=>{a('dode',C.vi,0,.06,-.06,.74,.6,.74);a('dode',C.vl,0,.16,-.12,.58,.44,.6);B(a,C.dk,0,-.12,.18,.54,.12,.36);for(let i=0;i<7;i++)a('cn4',C.wh,-.22+i*.073,-.09,.36-Math.abs(i-3)*.03,.06,.2+.07*(i%2),.05,Math.PI);for(const s of[-1,1]){a('sp6',C.iv,s*.25,.17,.16,.24,.26,.22);a.G=1;a('sp6',C.mi,s*.28,.18,.22,.15,.16,.14);a.G=0;B(a,C.dk,s*.29,.18,.3,.05,.08,.03)}S(a,C.vi,[0,.32,-.02],[0,.62,.14],.06);S(a,C.vi,[0,.62,.14],[0,.66,.42],.045)});
  r.jaw=fePart(r,'z_jw',r.body,b,a=>{a('dode',C.vl,0,-.08,.2,.66,.24,.56);for(let i=0;i<6;i++)a('cn4',C.wh,-.2+i*.08,.08,.38-Math.abs(i-2.5)*.03,.065,.24-.06*(i%2),.055);a.G=1;for(let i=0;i<3;i++)a('sp6',C.pk,-.14+i*.14,-.18,.3,.06,.05,.06);a.G=0},0,-.2,.02);
  r.lure=fePart(r,'z_lu',r.body,b,a=>{a.G=1;a('ico',C.mi,0,0,0,.24,.26,.24);a('ico',C.wh,0,0,.03,.13,.14,.13);a.G=0},0,.6,.46);
  r.tl=fePart(r,'z_tl',r.body,b,a=>{a('dode',C.vi,0,0,-.18,.42,.36,.56);a(vrFace([[-.5,.1],[-.2,.5],[.5,.6],[.2,0],[.5,-.6],[-.2,-.5],[-.5,-.1]],.05,.44,.56),C.pk,0,0,-.62,1,1,1,0,H,0);a.G=1;for(const s of[-1,1])for(let i=0;i<3;i++)a('sp6',C.mi,s*(.2-.04*i),-.02,-.08-i*.14,.05,.07,.07);a.G=0},0,.04,-.36);
  r.fin=[-1,1].map(s=>fePart(r,'z_f'+s,r.body,b,a=>a(fePlate([[0,-.1],[0,.12],[.3,.02],[.46,-.2],[.26,-.22]].map(p=>[p[0]*s,p[1]]),.03),C.pk,0,0,0,1,1,1),s*.34,-.06,-.06))},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0,p=t*(8+q*14);r.tl.rotation.y=Math.sin(p)*(.4+q*.25);r.body.rotation.y=-Math.sin(p)*.12;r.body.rotation.x=.05-h*.2+q*.12;sBank(e,dt,.14);r.jaw.rotation.x=.12+.1*Math.sin(t*3)+q*.55;r.lure.position.set(Math.sin(t*2.4)*.07,.6+Math.sin(t*3.1)*.06,.46);r.lure.scale.setScalar(1+.25*Math.sin(t*6)+q*.5);r.fin.forEach((f,i)=>f.rotation.z=(i?1:-1)*(.3+Math.sin(t*6)*.35));return yy+Math.sin(t*3)*.08},
 {role:'Cacciatore',k:20,short:'Nove decimi di bocca e una lucina per farsi seguire.',lore:'In fondo al mare di Augura non c’è luce, quindi chi ne ha una fa le regole. Lui la tiene accesa sopra i denti e aspetta i curiosi.',tip:'Quando spalanca la bocca sta per scattare: cambia corsia in quel momento.'});
SPEC.scheggia.mv=(e,dt,vz)=>{if(e.dsT==null){if(e.z<-16||e.z>-9.5)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.34&&u<.95?1:0,13,dt);return vz*(u<.4?.4:u<.8?1.6:1)};

spDef(4,'sciame','lucciole','Krill luminoso',{col:0xffb0e8,acc:0xffb060,boom:0xff7ae0,ek:'ev'},
 (g,r)=>{const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  r.fr=fePart(r,'z_kf',r.body,b,a=>{a('sp6',C.pl,0,0,.12,.24,.26,.36);a('cn4',C.pk,0,.1,.38,.08,.26,.08,H-.2);for(const s of[-1,1]){a('sp6',C.dk,s*.12,.07,.24,.1,.1,.1);S(a,C.pk,[s*.06,.04,.3],[s*.24,.22,.62],.022);for(let i=0;i<3;i++)S(a,C.pk,[s*.06,-.1,.16-i*.09],[s*.13,-.28,.24-i*.09],.03)}a.G=1;a('sp6',C.mi,0,.02,.06,.15,.16,.2);a.G=0});
  r.sg=[];let par=r.body;for(let i=0;i<4;i++){const w=.23-i*.03,o=fePart(r,'z_k'+i,par,b,a=>{a('sp6',i%2?C.pk:C.pl,0,0,-.07,w,w*1.05,.18);a.G=1;a('sp6',C.mi,0,-w*.38,-.07,.06,.05,.07);a.G=0;if(i===3)for(const s of[-1,0,1])a('cn4',C.pk,s*.07,0,-.22,.08,.22,.03,-H,0,s*.5)},0,0,i?-.12:-.04);r.sg.push(o);par=o}
  /* due compagni piccoli: da lontano e' una nuvoletta, non un gambero solo */r.co=[0,1].map(i=>fePart(r,'z_kc',g,b,a=>{a('sp6',C.pl,0,0,.1,.16,.16,.26);for(let k=0;k<3;k++)a('sp6',k%2?C.pl:C.pk,0,-.03-.05*k,-.08-k*.1,.13-.02*k,.13-.02*k,.13);a('cn4',C.pk,0,-.2,-.36,.14,.14,.03,-2.4);for(const s of[-1,1])S(a,C.pk,[s*.03,0,.2],[s*.12,.1,.42],.018);a.G=1;a('sp6',C.mi,0,.03,.06,.1,.12,.14);a.G=0}))},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),k=.5+.5*Math.sin(t*11);r.sg.forEach((o,i)=>o.rotation.x=-(.18+k*.36)-(i?.05:0));r.body.rotation.x=.12+k*.2-h*.5;r.body.rotation.y=Math.sin(t*2.3)*.3;sBank(e,dt,.15);r.co.forEach((o,i)=>{const p=t*1.7+i*3.1;o.position.set(Math.sin(p)*.42,.16+Math.cos(p*1.3)*.24-i*.2,-.12+Math.cos(p)*.34);o.rotation.set(Math.sin(t*9+i*2)*.3,Math.cos(p)*.6,0)});if(SV.fx)sFx(e,dt,5,{vy:.2,s0:.05,life:.5,c:CC(0xb8f060)});return yy+Math.sin(t*5)*.1+k*.05},
 {role:'Sciame',k:25,short:'Piccolissimo, luminoso e sempre in compagnia.',lore:'Insieme fanno una nuvola che si vede dalle altre lune. Nessuno di loro lo sa: ognuno crede di essere quello che brilla di più.',tip:'Nuotano a scatti e in gruppo: le armi ad area li fermano tutti insieme.'});
SPEC.lucciole.mv=(e,dt,vz)=>vz*(1+.36*Math.sin(e.t*8));

spDef(4,'corazzato','monolite','Nautilo',{sk:'gravita',col:0x7a5ac8,acc:0xff7ae0,boom:0xa020ff,ek:'ev',my:1.15,wy:2.75},
 (g,r)=>{const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g,0,1.18,0);
  /* conchiglia: spirale di sfere che crescono, a strisce; di fianco si riconosce subito */
  r.sh=fePart(r,'z_ns',r.body,b,a=>{for(let i=0;i<15;i++){const u=i/14,q=2.5+u*7.3,R=.06+u*.56,w=.34+u*.72;a('sp6',i%2?C.iv:C.vi,0,.1+Math.sin(q)*R,-.34-Math.cos(q)*R,w*1.05,w,w)}for(const s of[-1,1]){a('dode',C.pk,s*.36,.12,-.34,.2,.42,.42);a.G=1;a('ico',C.mi,s*.44,.12,-.34,.1,.2,.2);a.G=0}});
  r.tur=fePart(r,'z_nh',r.body,b,a=>{a('dode',C.pl,0,0,0,.86,.74,.56);a('dode',C.pk,0,.3,-.04,.92,.34,.62,.25);for(const s of[-1,1]){a('sp6',C.iv,s*.38,.06,.14,.28,.3,.28);a.G=1;a('sp6',C.am,s*.42,.06,.22,.17,.18,.17);a.G=0;B(a,C.dk,s*.44,.06,.31,.05,.16,.03)}a('cn4',C.dk,0,-.12,.3,.2,.26,.2,H)},0,-.3,.5);
  r.ten=[];for(let i=0;i<8;i++){const q=(i-3.5)*.34,o=fePart(r,'z_nt'+(i%2),r.tur,b,a=>{S(a,i%2?C.pk:C.pl,[0,0,0],[0,-.1,.34],.13,'tb5')},Math.sin(q)*.34,-.18-.1*Math.cos(q),.24);o.t2=fePart(r,'z_nu'+(i%2),o,b,a=>{S(a,i%2?C.vl:C.pk,[0,0,0],[0,.06,.34],.09,'tb5');a.G=1;a('sp6',C.mi,0,.07,.38,.1,.1,.1);a.G=0},0,-.1,.34);o.q=q;r.ten.push(o)}
  r.bar=guG(r.tur,0,-.05,.5);r.mz=.5;r.ch=charge(r.bar,.2)},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),kick=Math.max(0,e.rc.x);sAim(e,dt,r.tur);const w=Math.sin(t*2.2);
  r.body.position.y=1.18+w*.1;r.body.position.z=-kick*.4+c*.1;r.body.rotation.x=w*.05-c*.16+kick*.15;r.body.rotation.y=.12*Math.sin(t*.7);r.sh.rotation.x=-c*.2;r.sh.rotation.y=.55+.25*Math.sin(t*.6);
  r.ten.forEach((o,i)=>{const a=.2+c*.75-kick*.5;o.rotation.y=o.q*(.7+c*1.1);o.rotation.x=.25+Math.sin(t*3+i*.9)*.2-c*.3-a*.2;o.t2.rotation.x=-.3+Math.sin(t*3-.8+i*.9)*.35-c*.4});if(c>.2&&!e.pv&&Math.random()<dt*20*c)FXG.add({x:e.x+rnd(-.7,.7),y:1+rnd(-.6,.6),z:e.z+1.3,vx:0,vy:rnd(-.2,.2),vz:-1.5,life:.4,s0:.1,s1:0,c:CC(0xa020ff),scroll:0});return yy-h*.05},
 {role:'Corazzato',k:10,short:'Ha costruito la sua casa a spirale e non intende uscirne.',lore:'Aggiunge una stanza ogni secolo e chiude a chiave quella vecchia. Dentro c’è ancora il mare di com’era all’inizio, e pesa.',tip:'Quando apre i tentacoli a ventaglio sta raccogliendo la sfera: cambia corsia.'});
SPEC.monolite.mv=(e,dt,vz)=>vz*(1+.22*Math.sin(e.t*3.2));

spDef(4,'torretta','prisma','Anemone',{sk:'rifrazione',col:0xb48ae8,acc:0xff7ae0,boom:0xff00d8,ek:'ev',my:1.2,wy:2.45},
 (g,r)=>{const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;
  fePart(r,'z_ab',g,b,a=>{for(let i=0;i<8;i++){const n=i*.7854;a('dode',i%2?C.dk:C.vd,Math.sin(n)*.7,.02,Math.cos(n)*.66,.5,.26,.44,0,n,0);if(i%2)a('cn4',C.pk,Math.sin(n)*.8,.2,Math.cos(n)*.74,.12,.34,.12)}});
  r.tur=guG(g);r.st=fePart(r,'z_as',r.tur,b,a=>{a('tp6',C.vi,0,.34,0,.96,.72,.96);a('tp6',C.vl,0,.82,0,.72,.42,.72,Math.PI);for(let i=0;i<6;i++){const n=i*1.047;S(a,C.pl,[Math.sin(n)*.46,.06,Math.cos(n)*.46],[Math.sin(n)*.34,.84,Math.cos(n)*.34],.09)}});
  r.mo=fePart(r,'z_am',r.tur,b,a=>{a('cyl6',C.pk,0,0,0,.76,.16,.76);a.G=1;a('cyl6',C.am,0,.06,0,.46,.12,.46);a('ico',C.wh,0,.12,0,.26,.18,.26);a.G=0},0,1.04,0);
  /* due corone di tentacoli in due pezzi */
  r.ten=[];for(let i=0;i<14;i++){const k=i<8?0:1,n=k?(i-8)*1.047+.3:i*.7854,R=k?.2:.34,o=guG(r.tur,Math.sin(n)*R,1.06,Math.cos(n)*R);o.rotation.y=n;const p=fePart(r,'z_at'+k,o,b,a=>{S(a,k?C.pl:C.pk,[0,0,0],[0,.42,0],k?.13:.15,'tb5')});const q=fePart(r,'z_au'+k,p,b,a=>{S(a,k?C.pk:C.pl,[0,0,0],[0,.36,0],k?.09:.11,'tb5');a.G=1;a('ico',k?C.am:C.mi,0,.42,0,.17,.2,.17);a.G=0},0,.42,0);r.ten.push({p,q,k,n})}
  r.bar=guG(r.tur,0,1.2,.2);r.mz=.3;r.ch=charge(r.bar,.2)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);const w=Math.sin(t*2.1);
  /* si chiude a pugno mentre carica, si spalanca quando spara */r.ten.forEach((o,i)=>{const op=(o.k?.35:.85)*(1-c*1.05)+k*1.1;o.p.rotation.x=op+Math.sin(t*2-i*.8)*.14*(1-c);o.q.rotation.x=.3*(1-c)-c*.55+Math.sin(t*2-1-i*.8)*.24*(1-c)+k*.4});r.st.scale.set(1+c*.12-w*.02,1-c*.1+w*.03+k*.1,1+c*.12-w*.02);r.mo.position.y=1.04-c*.1+w*.03+k*.1;r.mo.scale.setScalar(1+c*.25);r.tur.rotation.z=Math.sin(t*1.2)*.05+h*.08*Math.sin(t*50);return yy},
 {role:'Sentinella',k:12,short:'Sembra un fiore. È uno stomaco con le frecce.',lore:'Sta ferma da così tanto che ci crescono sopra altri animali. Ogni tentacolo sa mirare da solo, e tutti insieme non sbagliano quasi mai.',tip:'Quando si chiude a pugno sta per sparare: il colpo rimbalza sul bordo, controlla dove torna.'});

spDef(4,'bombarda','ombra','Manta notturna',{sk:'ombra',col:0x5a3ca8,acc:0xa020ff,boom:0xa020ff,ek:'ev',wy:1.75},
 (g,r)=>{const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.hull=guG(g);
  fePart(r,'z_mb',r.hull,b,a=>{a('dode',C.vi,0,.02,0,.8,.34,1.3);a('dode',C.vd,0,.1,-.06,.56,.28,1.02);a('dode',C.iv,0,-.08,.04,.62,.22,1.06);for(const s of[-1,1]){S(a,C.vi,[s*.24,0,.5],[s*.2,-.06,.92],.12);a.G=1;a('sp6',C.mi,s*.38,.05,.42,.12,.12,.16);for(let i=0;i<4;i++)a('sp6',C.pk,s*(.16+.03*i),.23-.02*i,.24-i*.22,.09,.05,.12);a.G=0}B(a,C.dk,0,-.06,.58,.34,.1,.1)});
  r.wings=[-1,1].map(s=>{const w=fePart(r,'z_mw'+s,r.hull,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,-.56],[0,.5],[.34,.42],[.62,.16],[.62,-.4],[.3,-.5]]),.07),C.vi,0,.03,0,1,1,1);a(fePlate(m([[0,-.5],[0,.44],[.32,.36],[.6,.12],[.6,-.36],[.3,-.44]]),.03),C.iv,0,-.045,0,1,1,1);a.G=1;S(a,C.mi,[s*.1,.05,.34],[s*.58,.05,.06],.035);a.G=0},s*.28,0,0);w.t=fePart(r,'z_mx'+s,w,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,-.4],[0,.16],[.42,-.12],[.78,-.56],[.3,-.42]]),.05),C.vl,0,.025,0,1,1,1);a.G=1;S(a,C.mi,[0,.035,.06],[s*.68,.035,-.48],.035);a.G=0},s*.62,0,0);return w});
  r.tl=fePart(r,'z_mt',r.hull,b,a=>{S(a,C.vd,[0,0,0],[0,.02,-.7],.08,'tb5');S(a,C.vd,[0,.02,-.7],[0,.1,-1.25],.045,'tb5');a.G=1;a('ico',C.pk,0,.1,-1.3,.12,.12,.16);a.G=0},0,.02,-.6);
  r.pod=fePart(r,'z_mp',r.hull,b,a=>{a('ico',C.dk,0,0,0,.42,.42,.42);a.G=1;a('ico',0xa020ff,0,0,0,.44,.2,.44);a.G=0},0,-.3,.04);
  r.bar=guG(r.hull,0,-.3,.1);r.ch=charge(r.bar,0);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),p=t*3.2,f=Math.sin(p),v=Math.sin(p-.9);
  r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(f*.4*(1-c)+c*.55-k*.8);w.t.rotation.z=s*(v*.55*(1-c)+c*.4-k*.5)});r.hull.rotation.x=.1-c*.35+k*.3+Math.cos(p)*.05;r.hull.rotation.z=Math.sin(t*.9)*.16-h*.1;r.tl.rotation.y=Math.sin(t*2.2)*.35;r.tl.rotation.x=Math.sin(p-1.5)*.18;r.pod.scale.setScalar(Math.max(.01,.35+.06*Math.sin(t*5)+c*.9-k));if(c>.2)sFx(e,dt,16*c,{y:yy-.4,vy:-.6,g:1,s0:.1,c:CC(0x5a10b0)});return yy+.12-f*.09+c*.12},
 {role:'Bombardiere',k:12,short:'Vola sull’acqua come se fosse sott’acqua. E sgancia inchiostro.',lore:'Il mare di Augura è così denso che le mante non hanno mai capito dove finisse. Continuano a nuotare anche fuori, e nessuno le corregge.',tip:'Quando alza le ali e si vede la bolla scura sta per sganciare: guarda l’ombra a terra e spostati.'});
SPEC.ombra.mv=(e,dt,vz)=>vz*(1+.25*Math.cos(e.t*4.2));

/* ---- creature speciali di Augura (7.8.0: dagli occhi volanti agli abissi; comportamento invariato in src_bestiary.js) ---- */
SPB.spettro={/* Medusa fantasma: sparisce stringendosi in un filo di luce */
 build(g,r){const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3);r.body=guG(g);
  r.bell=fePart(r,'z6_b',r.body,b,a=>{const d=new THREE.SphereGeometry(.5,9,4,0,Math.PI*2,0,Math.PI/2);a(d,C.vl,0,0,0,1.24,1.3,1.24);a(d,C.pk,0,-.02,0,1.08,1.05,1.08);for(let i=0;i<9;i++){const n=i*.698;a('sp6',i%2?C.iv:C.pl,Math.sin(n)*.58,-.02,Math.cos(n)*.58,.28,.18,.28)}a.G=1;for(let i=0;i<6;i++){const n=i*1.047+.3;S(a,C.mi,[Math.sin(n)*.57,.12,Math.cos(n)*.57],[Math.sin(n)*.36,.5,Math.cos(n)*.36],.05)}a('ico',C.pk,0,.02,0,.5,.4,.5);a.G=0},0,.18,0);
  r.ten=[];for(let i=0;i<7;i++){const n=i*.8976,k=i===6?0:1,o=fePart(r,'z6_t',r.body,b,a=>{S(a,C.pl,[0,0,0],[.04,-.4,0],.08,'tb5')},Math.sin(n)*.36*k,.14,Math.cos(n)*.36*k);o.t2=fePart(r,'z6_u',o,b,a=>{S(a,C.pk,[0,0,0],[-.05,-.44,0],.055,'tb5');a.G=1;a('ico',C.mi,-.05,-.48,0,.1,.12,.1);a.G=0},.04,-.4,0);r.ten.push(o)}},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),p=e.ph,q=e.op=p==='gone'?0:p==='out'?clamp(e.pt/.28,0,1):p==='in'?clamp(1-e.pt/.28,0,1):1,w=Math.sin(t*3),s=1+.1*w+(e.ck=damp(e.ck||0,e.chg||0,12,dt))*.25;
  r.body.scale.set(.05+.95*q,1+(1-q)*.5,.05+.95*q);r.bell.scale.set(s,1-.12*w-h*.1,s);r.body.rotation.z=Math.sin(t*1.2)*.12;r.body.rotation.x=.1;r.ten.forEach((o,i)=>{o.rotation.x=Math.sin(t*3-1+i)*.22;o.rotation.z=Math.cos(t*2.6-1+i)*.22;o.t2.rotation.x=Math.sin(t*3-1.9+i)*.35;o.t2.rotation.z=Math.cos(t*2.6-1.9+i)*.3});
  yy+=.1-Math.cos(t*3)*.12;e.m.rotation.z=damp(e.m.rotation.z,clamp(-e.vx*.1,-.5,.5),6,dt);if(!e.pv&&q<.9&&Math.random()<dt*24)FXG.add({x:e.x+rnd(-.2,.2),y:yy+rnd(-.8,.8),z:e.z,vx:rnd(-1.2,1.2),vy:rnd(-.2,.6),vz:0,life:.4,s0:.1,s1:0,c:CC(0xff7ae0),scroll:0});return yy}};
SPB.obelisco={/* Corallo madre: i fili che proteggono i vicini partono dal polipo in cima (quota 3,05: vedi bxPre) */
 build(g,r){const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3);
  r.tr=fePart(r,'z7_t',g,b,a=>{for(let i=0;i<8;i++){const n=i*.7854;a('dode',i%2?C.vd:C.vi,Math.sin(n)*.52,.06,Math.cos(n)*.5,.56,.36,.5,0,n,0)}a('tp6',C.vi,0,.7,0,.78,1.3,.74);a('tp6',C.vl,0,1.7,0,.5,1,.48,0,.4,0);a('tp6',C.pl,0,2.42,0,.34,.6,.34);for(const [y,s,q,k] of[[.8,1,.3,1.1],[1.15,-1,-.2,1],[1.6,1,-.4,.8],[1.95,-1,.4,.7]]){const x=s*.62*k,z=q*.6;S(a,C.pk,[0,y,0],[x,y+.32*k,z],.19*k,'tb5');S(a,C.pk,[x,y+.32*k,z],[x*1.25,y+.9*k,z*1.2],.14*k,'tb5');S(a,C.pl,[x,y+.32*k,z],[x*1.7,y+.62*k,z*.6],.11*k,'tb5');a.G=1;a('ico',C.mi,x*1.25,y+.95*k,z*1.2,.17,.17,.17);a('ico',C.am,x*1.7,y+.66*k,z*.6,.14,.14,.14);a.G=0}});
  r.top=guG(g,0,3.05,0);r.eye=fePart(r,'z7_o',r.top,b,a=>{a('tp6',C.pl,0,-.3,0,.3,.62,.3);a.G=1;a('ico',C.pk,0,0,0,.42,.42,.42);a('ico',C.wh,0,0,.06,.22,.22,.22);a.G=0});r.pt=r.pt||[];
  r.pe=[];for(let i=0;i<8;i++){const o=guG(r.top,0,-.08,0);o.rotation.y=i*.7854;r.pe.push(fePart(r,'z7_p',o,b,a=>{S(a,C.pl,[0,0,.1],[0,.12,.4],.1,'tb5');S(a,C.pk,[0,.12,.4],[0,.34,.52],.07,'tb5')}))}},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),w=Math.sin(t*2);r.top.position.y=3.05+w*.12;r.top.rotation.y+=dt*.5;r.pe.forEach((p,i)=>p.rotation.x=.1+.35*Math.sin(t*2-1+i*.4)+h*.6);r.eye.scale.setScalar(1+.15*Math.sin(t*5));r.tr.rotation.z=Math.sin(t*1.1)*.02+h*.03*Math.sin(t*50);return yy}};
SPB.occhio={/* Calamaro faro: apre le braccia a corona, punta la corsia e la accende */
 build(g,r){const b=feMat(g),C=ABC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.eg=guG(g);
  fePart(r,'z8_m',r.eg,b,a=>{a('tp6',C.vi,0,.1,-.55,.86,1.2,.86,-H);a('cone',C.vl,0,.1,-1.35,.74,.7,.74,-H);a('dode',C.pl,0,0,.02,.92,.86,.6);for(const s of[-1,1]){a(fePlate([[0,.3],[.52,-.1],[.4,-.4],[0,-.36]].map(p=>[p[0]*s,p[1]]),.05),C.pk,s*.3,.12,-1.1,1,1,1);a('sp6',C.iv,s*.44,.12,.04,.34,.36,.34);a.G=1;a('sp6',C.am,s*.5,.12,.12,.2,.22,.2);for(let i=0;i<3;i++)a('sp6',C.mi,s*.36,.3,-.4-i*.24,.08,.08,.12);a.G=0;B(a,C.dk,s*.53,.12,.22,.05,.2,.03)}});
  r.iris=fePart(r,'z8_i',r.eg,b,a=>{CY(a,C.dk,0,0,0,.6,.1,H,0,0,'cyl6');a.G=1;CY(a,C.mi,0,0,.05,.44,.08,H,0,0,'cyl6');CY(a,C.wh,0,0,.09,.2,.06,H,0,0,'cyl6');a.G=0},0,-.06,.34);
  r.ten=[];for(let i=0;i<8;i++){const q=i*.7854+.39,o=guG(r.eg,Math.cos(q)*.32,Math.sin(q)*.3-.06,.26);o.rotation.z=q-H;const p=fePart(r,'z8_a',o,b,a=>{S(a,C.pl,[0,0,0],[0,.46,.06],.16,'tb5')});const u=fePart(r,'z8_c',p,b,a=>{S(a,C.pk,[0,0,0],[0,.44,.0],.11,'tb5');a('cn4',C.pk,0,.6,0,.14,.36,.1);a.G=1;a('sp6',C.mi,0,.2,.06,.08,.1,.05);a('sp6',C.mi,0,.4,.05,.07,.09,.05);a.G=0},0,.46,.06);r.ten.push({p,u})}},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),lk=e.os==='lock',fr=e.os==='fire',L2=gd(e,'lkv',lk||fr||e.pv&&e.chg>0?1:0,7,dt),dx=R.x-e.x;
  r.eg.rotation.y=damp(r.eg.rotation.y,L2>.5?0:clamp(Math.atan2(dx,-e.z),-.7,.7)+Math.sin(t*1.2)*.12,7,dt);r.eg.rotation.x=damp(r.eg.rotation.x,L2>.5?0:-.12+Math.sin(t*1.5)*.08,4,dt);if(lk){r.eg.position.x=Math.sin(t*47)*.014*c;r.eg.position.y=Math.cos(t*41)*.014*c}else r.eg.position.x=r.eg.position.y=0;
  /* a riposo le braccia pendono chiuse in avanti; quando mira si aprono a raggiera e girano come un mirino */
  r.ten.forEach((o,i)=>{o.p.rotation.x=lerp(1.15+Math.sin(t*2.4+i)*.16,.12,L2)-h*.2+(fr?.3:0);o.u.rotation.x=lerp(.25+Math.sin(t*2.4-1+i)*.35,-.2,L2)});r.iris.scale.setScalar(lerp(.8,1.15,L2)+c*.35+(fr?.3:0));r.iris.rotation.z+=dt*(1+8*c);
  if(lk&&!e.pv&&Math.random()<dt*22)FXG.add({x:e.x+rnd(-1,1),y:yy+rnd(-1,1),z:e.z+.5,vx:0,vy:0,vz:.6,life:.3,s0:.1,s1:0,c:CC(0xb8f060),scroll:0});return yy+Math.sin(t*1.8)*.14}};
Object.assign(BXI.spettro,{name:'Medusa fantasma',short:'C’è, poi non c’è, poi è nella corsia accanto.',lore:'Si stringe finché diventa un filo e passa tra una goccia e l’altra. Quando si riapre non ricorda dov’era, ma sa benissimo dove sei tu.',tip:'Quando si assottiglia non la si può colpire: aspetta che si riapra e spara subito.'});
Object.assign(BXI.obelisco,{name:'Corallo madre',short:'Non attacca. Tiene per mano tutti gli altri.',lore:'Ogni creatura della riva è nata su uno dei suoi rami. Quando una si allontana lei allunga un filo di luce, e finché il filo regge non le succede niente.',tip:'Finché è in piedi i vicini subiscono molto meno danno: abbatti prima lui.'});
Object.assign(BXI.occhio,{name:'Calamaro faro',short:'Apre le braccia, sceglie una corsia e la accende.',lore:'Nel buio degli abissi ha imparato a fare luce così forte da non aver bisogno di altro. La usa per vedere. Che poi bruci è un dettaglio.',tip:'La corsia illuminata è quella che sta per colpire: spostati appena le braccia si aprono.'});
for(const k of['z_kc','z_lu','z_jw','z_f-1','z_f1','z_au0','z_au1','z_nu0','z_nu1','z6_u','z7_p','z8_c','z_mt'])FENS[k]=1;
