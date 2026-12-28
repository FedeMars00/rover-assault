//@@DATA
//@@CODE
/* ---------- MANES: cristalli vivi (7.8.0, richiesta utente: niente umanoidi, famiglia del nuovo Candore) ----------
 Stessa tecnica di Robigo (fePart). Vetro blu tagliato a spigoli, punte chiare, una luce rosa dentro: e' il cuore, e dice dove guardare. Mai ottaedri. */
const CRC={dk:0x12264e,dp:0x1c448e,md:0x2a5cb8,lt:0x8fc4f4,sn:0xf2faff,pk:0xff6ec7};
const NVC={dk:0x2e3850,st:0x435070,sl:0x5a6e96,lt:0x7a90b8,sn:0xffffff,ic:0xc4efff,bl:0x3f7ae0,dp:0x1f3a78,vi:0x7a5cff,pk:0xff6ec7,bk:0x141a2c};
/* penna o scheggia piatta: parte da (x,y,z) verso l'angolo an (0 = in fuori, PI/2 = indietro), lunga L, larga w */
function nvFea(a,c,s,x,y,z,an,L,w,th,rz){a(fePlate([[-w*.42,0],[-w*.5,L*.7],[-w*.1,L],[w*.42,L*.82],[w*.45,0]],th||.05),c,x,y,z,1,1,1,0,Math.atan2(s*Math.cos(an),-Math.sin(an)),rz||0)}

/* punta di cristallo: prisma + cuspide lungo l'asse dato da (rx,rz), base in x,y,z */
function crP(a,c,c2,x,y,z,w,h,rx,rz,ry){const {G}=fhTools(3);G(a,x,y,z,rx||0,ry||0,rz||0,()=>{a('tp6',c,0,h*.36,0,w,h*.72,w);a('cone6',c2||c,0,h*.86,0,w*.72,h*.28,w*.72)})}
const crGeo=()=>{feGeo();if(!GEO.cone6)GEO.cone6=new THREE.ConeGeometry(.5,1,6);if(!GEO.dome6)GEO.dome6=new THREE.SphereGeometry(.5,8,4,0,Math.PI*2,0,Math.PI/2)};

spDef(1,'scarabeo','brinalide','Cristallo errante',{col:0x2a5cb8,acc:0xff6ec7,boom:0x9fd0f0,ek:'ei'},
 (g,r)=>{crGeo();const b=feMat(g),C=CRC;r.body=new THREE.Group();g.add(r.body);
  /* un nocciolo che rotola con dodici punte: due meta' che si scostano e lasciano uscire la luce */
  r.half=[-1,1].map(s=>fePart(r,'c_h'+s,r.body,b,a=>{a('dode',C.md,s*.14,0,0,.5,.72,.72);a('dode',C.dp,s*.18,0,0,.44,.62,.62,.5,0,.4);for(let i=0;i<5;i++){const n=i*1.2566+(s>0?0:.63);crP(a,i%2?C.lt:C.md,C.sn,s*.2,Math.cos(n)*.2,Math.sin(n)*.2,.24,.44,n,0)}crP(a,C.lt,C.sn,s*.26,0,0,.3,.42,0,-s*Math.PI/2)}));
  r.core=fePart(r,'c_co',r.body,b,a=>{a.G=1;a('ico',C.pk,0,0,0,.5,.62,.62);a('ico',0xffffff,0,0,0,.52,.34,.34);a.G=0})},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0;e.rl=(e.rl||0)+dt*(e.pv?2.4:(vz||0)*1.35);r.body.rotation.x=e.rl;r.body.rotation.z=damp(r.body.rotation.z,clamp(-(e.vx||0)*.12,-.5,.5),8,dt);
  const o=.03+.03*Math.sin(t*6)+q*.16+h*.14;r.half[1].position.x=o;r.half[0].position.x=-o;r.core.scale.setScalar(1+.12*Math.sin(t*9)+q*.25);return yy-.28+Math.abs(Math.sin(t*7))*.09},
 {role:'Rotolatore',k:20,short:'Un cristallo che ha imparato a rotolare. Il resto gli interessa poco.',lore:'Si stacca dal ghiacciaio quando la luce dentro diventa troppa. Non cerca niente e non scappa da niente: prende velocità, ed è già abbastanza.',tip:'Quando le due metà si scostano e la luce rosa cresce sta per accelerare: spostati in quel momento.'});
SPEC.brinalide.mv=(e,dt,vz)=>{/* plana, poi a 15 metri chiude le ali e si butta: stessa media */
 if(e.dsT==null){if(e.z<-16||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.3&&u<.85?1:0,u<.6?9:6,dt);return vz*(u<.38?.5:u<.8?1.45:1)};

spDef(1,'sciame','nevischio','Nube di schegge',{col:0x8fc4f4,acc:0xff6ec7,boom:0xdff2ff,ek:'ei'},
 (g,r)=>{crGeo();const b=feMat(g),C=CRC;r.body=new THREE.Group();g.add(r.body);
  r.ring=[0,1].map(k=>fePart(r,'c_n'+k,r.body,b,a=>{const n=k?4:5;for(let i=0;i<n;i++){const u=i/n*6.283+k*.5,R=k?.24:.34,y=(i%2?.09:-.07)*(k?1.6:1);crP(a,i%2?C.md:C.lt,C.sn,Math.cos(u)*R,y-.12,Math.sin(u)*R,.13,.36+.08*(i%3),Math.sin(u)*.5,-Math.cos(u)*.5)}}));
  r.core=fePart(r,'c_nc',r.body,b,a=>{a.G=1;a('ico',C.pk,0,0,0,.2,.2,.2);a.G=0})},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),k=1+.16*Math.sin(t*5)+h*.5;r.ring[0].rotation.y+=dt*5.5;r.ring[1].rotation.y-=dt*8;r.ring[0].scale.set(k,1,k);r.ring[1].scale.set(2-k,1,2-k);r.ring[1].position.y=.06*Math.sin(t*7);r.body.rotation.x=.25+Math.sin(t*3)*.15;sBank(e,dt,.15);
  if(SV.fx)sFx(e,dt,5,{vy:-.4,g:2,s0:.05,c:CC(0xdff6ff)});return yy+Math.sin(t*5)*.08},
 {role:'Sciame',k:25,short:'Schegge che girano attorno a una luce minuscola.',lore:'Quando un cristallo si rompe la luce non muore: raccoglie i pezzi che trova e riparte. Per questo sono sempre tante.',tip:'Girano strette e arrivano in gruppo: le armi ad area le fermano prima che siano addosso.'});
SPEC.nevischio.mv=(e,dt,vz)=>vz*(1+.35*Math.sin(e.t*5));

spDef(1,'corazzato','zannagelo','Granchio dei ghiacciai',{sk:'zanna',col:0x2a5cb8,acc:0xff6ec7,boom:0x9fd0f0,ek:'ei',my:.98,wy:2.35},
 (g,r)=>{crGeo();const b=feMat(g),C=CRC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=new THREE.Group();g.add(r.body);
  fePart(r,'c_kb',r.body,b,a=>{a('dode',C.dp,0,.62,-.1,1.5,.66,1.1);a('dode',C.md,0,.78,-.12,1.3,.52,.94,.2,.4,0);a('dode',C.dk,0,.48,.3,.9,.36,.5);for(const s of[-1,1]){S(a,C.dp,[s*.18,.86,.36],[s*.22,1.14,.46],.08);B(a,C.sn,s*.4,.98,.2,.34,.09,.26,.3,0,-s*.25)}a.G=1;for(const s of[-1,1])a('dode',C.pk,s*.22,1.2,.48,.17,.2,.17);a.G=0});
  /* corazza: tre ventagli di cristalli che si aprono a corona prima del colpo */
  r.cr=[-1,0,1].map(s=>fePart(r,'c_kc'+s,r.body,b,a=>{const L=s?[[0,.0,.36,.9],[.24,-.22,.3,.66],[-.2,-.3,.28,.6]]:[[0,0,.46,1.3],[.26,-.28,.34,.9],[-.26,-.28,.34,.95]];for(const [x,z,w,h] of L)crP(a,h>.85?C.md:C.lt,C.sn,x+(s?s*.06:0),0,z,w,h,-.25+z*.6,-x*.8)},s*.46,.92,-.18));
  r.glow=fePart(r,'c_kg',r.body,b,a=>{a.G=1;a('ico',C.pk,0,0,0,.8,.3,.5);a.G=0},0,.98,-.16);
  /* chele: una grande e una piccola, tagliate come gemme */
  r.tur=new THREE.Group();r.tur.position.set(0,.62,.34);r.body.add(r.tur);
  r.arms=[-1,1].map(s=>{const k=s>0?1.25:.95;return fePart(r,'c_ka'+s,r.tur,b,a=>{S(a,C.dp,[0,0,0],[s*.36,.08,.26],.16);a('dode',C.lt,s*.36,.08,.26,.26,.26,.26);S(a,C.dp,[s*.36,.08,.26],[s*.24,.12,.5],.15);a('dode',C.md,s*.22,.14,.74,.42*k,.42*k,.56*k);a('cone6',C.sn,s*.34,.14,1.02+.1*k,.17*k,.62*k,.17*k,H,0,s*.2);a('cone6',C.lt,s*.08,.1,.98+.08*k,.13*k,.46*k,.13*k,H,0,-s*.3)},s*.5,0,.06)});
  r.bar=new THREE.Group();r.bar.position.set(0,.3,.3);r.tur.add(r.bar);r.mz=1.1;r.ch=charge(r.bar,.6);
  r.legs=[0,1].map(k=>fePart(r,'c_kl'+k,g,b,a=>{for(const s of[-1,1])for(let i=0;i<3;i++){if((i+(s>0?0:1))%2!==k)continue;const z=[.24,-.12,-.5][i],d=[.12,0,-.16][i];S(a,C.dp,[s*.56,.56,z],[s*1.0,.86,z+d],.15);S(a,C.md,[s*1.0,.86,z+d],[s*1.12,.04,z+d*1.8],.12);a('cone6',C.sn,s*1.0,.98,z+d,.18,.34,.18,0,0,-s*.4)}}))},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/3),ph=t*8,kick=Math.max(0,e.rc.x);sAim(e,dt,r.tur);
  r.legs.forEach((l,i)=>{const p=ph+i*Math.PI;l.position.x=Math.sin(p)*.06*k;l.position.z=-Math.sin(p)*.12*k;l.position.y=Math.max(0,Math.cos(p))*.12*k});r.body.position.y=Math.abs(Math.sin(ph))*.05*k-c*.08;r.body.rotation.z=Math.sin(ph)*.05*k;r.body.rotation.x=-kick*.14;
  const o=c*.5+h*.15;r.cr[0].rotation.z=.25+o;r.cr[2].rotation.z=-.25-o;r.cr[1].rotation.x=-o*.6;r.glow.scale.setScalar(.6+c*.9+.06*Math.sin(t*7));r.arms.forEach((m,i)=>{const s=i?1:-1;m.rotation.y=s*(.08*Math.sin(t*2+i)+c*.55);m.position.z=.06-kick*.25;m.rotation.x=-c*.2});return yy},
 {role:'Corazzato',k:10,short:'Granchio che porta sulla schiena un pezzo di ghiacciaio.',lore:'Cammina di lato, cresce di un cristallo ogni inverno e non torna mai indietro. Le chele sono tagliate così bene che la luce, passandoci, si fa male.',tip:'Quando i cristalli sulla schiena si aprono a corona sta per lanciare: cambia corsia.'});
SPEC.zannagelo.mv=(e,dt,vz)=>vz*(1+.3*Math.sin(e.t*10));

spDef(1,'torretta','guglia','Stalagmite viva',{sk:'fiocco',col:0x2a5cb8,acc:0xff6ec7,boom:0x9fd0f0,ek:'ei',my:1.65,wy:3.35},
 (g,r)=>{crGeo();const b=feMat(g),C=CRC,{B}=fhTools(3);
  /* crepa nel terreno e ciuffo di base */
  fePart(r,'c_sb',g,b,a=>{for(let i=0;i<7;i++){const n=i*.8976,q=.62+.12*(i%2);B(a,C.dk,Math.sin(n)*q*1.05,.02,Math.cos(n)*q,.5,.05,.12,0,n+.5,0);crP(a,i%2?C.lt:C.md,C.sn,Math.sin(n)*q*.86,-.05,Math.cos(n)*q*.8,.3,.6+.28*(i%3),Math.cos(n)*.5,-Math.sin(n)*.5)}});
  r.tur=new THREE.Group();g.add(r.tur);
  /* fusto in tre tronchi separati dalla luce: carica = si sollevano e ruotano */
  r.st=[[.78,.78,.1,C.dp,C.md],[.6,.66,.92,C.md,C.dp],[.44,.52,1.62,C.lt,C.md]].map(([w,h,y,c,c2],i)=>fePart(r,'c_ss'+i,r.tur,b,a=>{a('tp6',c,0,h*.5,0,w,h,w);a('tp6',c2,0,h*.5,0,w*.86,h*1.02,w*.86,0,.52);if(i<2)for(const s of[-1,1])crP(a,C.lt,C.sn,s*w*.4,h*.3,.05,.2,.5-.08*i,.2,-s*.8)},0,y,0));
  r.tip=fePart(r,'c_st',r.tur,b,a=>{a('cone6',C.sn,0,.44,0,.42,.9,.42);a('cone6',C.lt,0,.42,0,.36,.92,.36,0,.52)},0,2.2,0);
  r.eye=fePart(r,'c_se',r.tur,b,a=>{a.G=1;a('tp6',C.pk,0,1.1,0,.34,2.2,.34);a('ico',0xffffff,0,1.72,.16,.2,.34,.2);a.G=0});
  r.bar=new THREE.Group();r.bar.position.set(0,1.65,.3);r.tur.add(r.bar);r.mz=.4;r.ch=charge(r.bar,.2)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);
  const g=.06+.02*Math.sin(t*2.6)+c*.2;[.1,.92,1.62].forEach((y,i)=>{r.st[i].position.y=y+g*(i+.4)-k*.08*i;r.st[i].rotation.y+=dt*(i%2?-1:1)*(.35+c*6);r.st[i].position.x=h*.08*Math.sin(t*60+i*2)});r.tip.position.y=2.2+g*3.4+k*.25;r.tip.rotation.y+=dt*(.5+c*9);r.eye.scale.set(1+c*.5,1+g*.4,1+c*.5);r.tur.rotation.z=Math.sin(t*1.3)*.02;return yy},
 {role:'Sentinella',k:12,short:'Cresce in una crepa, in un attimo. Poi mira.',lore:'Sotto il ghiaccio c’è una sola radice di luce, lunga quanto il pianeta. Quando qualcosa le passa sopra, lei alza un dito.',tip:'Quando i tronchi si staccano e girano, il colpo si divide in tre: non restare al centro.'});

spDef(1,'bombarda','aurelia','Medusa di ghiaccio',{sk:'aurora',col:0x8fc4f4,acc:0xff6ec7,boom:0xdff2ff,ek:'ei',my:.6,wy:2.1},
 (g,r)=>{crGeo();const b=feMat(g),C=CRC,{B,CY,S}=fhTools(3);r.hull=new THREE.Group();g.add(r.hull);
  /* campana a spicchi, bordo di neve, cuore rosa visibile da sotto */
  r.bell=fePart(r,'c_mb',r.hull,b,a=>{a('dome6',C.md,0,0,0,1.5,1.25,1.5);a('dome6',C.dp,0,-.02,0,1.36,1.0,1.36);for(let i=0;i<8;i++){const n=i*.7854;S(a,C.lt,[Math.sin(n)*.74,.02,Math.cos(n)*.74],[Math.sin(n)*.42,.5,Math.cos(n)*.42],.07);S(a,C.lt,[Math.sin(n)*.42,.5,Math.cos(n)*.42],[0,.64,0],.06);a('dode',C.sn,Math.sin(n+.39)*.72,-.02,Math.cos(n+.39)*.72,.34,.2,.34)}crP(a,C.lt,C.sn,0,.56,0,.26,.5)});
  r.core=fePart(r,'c_mc',r.hull,b,a=>{a.G=1;a('ico',C.pk,0,0,0,.6,.5,.6);a('ico',0xffffff,0,.02,.1,.3,.3,.3);a.G=0},0,.1,0);
  /* tentacoli = ghiaccioli a catena, due file */
  r.ten=[];for(let i=0;i<6;i++){const n=i*1.0472+.3,o=fePart(r,'c_mt'+(i%2),r.hull,b,a=>{crP(a,i%2?C.lt:C.md,C.md,0,0,0,.17,.44,Math.PI)},Math.sin(n)*.46,-.04,Math.cos(n)*.46);o.t2=fePart(r,'c_mu'+(i%2),o,b,a=>{crP(a,C.sn,C.lt,0,0,0,.12,.4+.12*(i%2),Math.PI)},0,-.46,0);r.ten.push(o)}
  r.bar=new THREE.Group();r.bar.position.set(0,-.2,.1);r.hull.add(r.bar);r.ch=charge(r.bar,0);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),p=t*3.4,w=Math.sin(p),s=1+.1*w+c*.18-k*.25;
  r.bell.scale.set(s,1-.12*w-c*.12+k*.2,s);r.core.scale.setScalar(1+.12*Math.sin(t*6)+c*.6);r.core.position.y=.1-c*.18;r.hull.rotation.z=Math.sin(t*1.1)*.08;r.hull.rotation.x=.08+Math.sin(t*.9)*.05-h*.15;r.hull.rotation.y+=dt*.3;
  r.ten.forEach((q,i)=>{const n=i*1.0472+.3,a=.16-.16*w+c*.55-k*.4;q.rotation.x=-Math.cos(n)*a+Math.sin(p-1+i)*.08;q.rotation.z=Math.sin(n)*a;q.t2.rotation.x=Math.sin(p-1.8+i)*.22;q.t2.rotation.z=Math.cos(p-1.8+i)*.14});
  return yy+.32-Math.cos(p)*.12+c*.1},
 {role:'Bombardiere',k:12,short:'Galleggia, pulsa e perde ghiaccioli apposta.',lore:'Nell’aria di Manes si nuota benissimo, basta essere fatti di freddo. Sale con la luce e scende quando ne ha raccolta troppa da tenere.',tip:'Quando la campana si allarga lascia cadere la cortina: copre due corsie, la terza è libera.'});
SPEC.aurelia.mv=(e,dt,vz)=>vz*(1+.25*Math.cos(e.t*3.4));
