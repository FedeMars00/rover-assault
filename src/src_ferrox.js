//@@DATA
//@@CODE
/* ---------- ROBIGO: creature del deserto (7.8.0, richiesta utente: niente di meccanico, niente ferro) ----------
 Ogni parte mobile e' UNA geometria a colori per vertice (fhGeometry), uguale per tutti i nemici della stessa specie: il batcher le disegna
 in poche chiamate anche con lo sciame pieno. fePart(id, padre, materiale del nemico, costruzione, x, y, z); le parti add.G=1 sono luminose.
 Gli id delle specie restano quelli vecchi (bestiario). mv(e,dt,vz) = piccoli tocchi alla velocita', media invariata. */
const FEC={dk:0x2a2522,bk:0x17100e,ru:0x5a3420,rl:0x8a5230,am:0xffb000,ye:0xffe23a,wh:0xf4f0ea,gy:0x524c48,ox:0x3a1a10,red:0xff2a2a,hot:0xff6a00};
/* deserto: chitina dk, pietra st/sl/sk, sabbia sd, osso bn */
const FED={dk:0x2c211b,st:0x5c4636,sl:0x8c7258,sk:0x443428,sd:0xb0763e,bn:0xf2e4c8,am:0xffb000,ye:0xffe23a,wh:0xf4f0ea,red:0xff2a2a,hot:0xff6a00};
const FE={gm:null,g:0};
/* creature speciali rifatte: tipo -> {build(g,r), an(e,dt,yy,vz), spawn(e)}; il comportamento resta in src_bestiary.js */
const SPB={};
function feGeo(){if(FE.g)return;FE.g=1;GEO.sp6=new THREE.SphereGeometry(.5,7,5);GEO.cn4=new THREE.ConeGeometry(.5,1,4);GEO.tb5=new THREE.CylinderGeometry(.5,.5,1,5);GEO.tp6=new THREE.CylinderGeometry(.36,.5,1,6);
 FE.gm=new THREE.MeshBasicMaterial({vertexColors:true});FE.gm.color.setScalar(1.25);FE.gm.userData.vcb=1}
/* lamiera piatta ritagliata: punti [x, z], spessore verso il basso */
function fePlate(pts,th){const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1]))),{depth:th,bevelEnabled:false});g.rotateX(Math.PI/2);return g}
/* pezzi piccoli: la loro ombra non si distingue da quella del corpo, quindi non la proiettano (un disegno in meno per specie) */
const FENS={w_jaw:1,w_leg:1,w_ab2:1,b_rol:1,m_bar:1,'m_a-1':1,m_a1:1,h_pod:1,h_head:1,w_head:1,d_leg:1,d_hed:1,'l_jm-1':1,l_jm1:1,'l_wi-1':1,l_wi1:1,'n_ja-1':1,n_ja1:1,n_pod:1,'s_cl-1':1,s_cl1:1};
function fePart(r,id,par,b,build,x,y,z){let geo=fhGeometry('fe_'+id,build);const sg=!geo.attributes.position.count&&geo.userData.glow;/* solo luce: un disegno, non due */const m=new THREE.Mesh(sg||geo,sg?FE.gm:b);if(sg)geo=sg;m.position.set(x||0,y||0,z||0);m.userData.ns=FENS[id];par.add(m);(r.pt||(r.pt=[])).push(m);if(geo.userData.glow){const l=new THREE.Mesh(geo.userData.glow,FE.gm);m.add(l);r.pt.push(l)}return m}
/* materiale unico del nemico: colpito, lampeggia tutto il corpo */
function feMat(g){feGeo();const b=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});b.userData.vcb=1;g.userData.b=b;return b}
/* sussulto quando viene colpito: 0..1 smorzato */
const feHit=(e,dt)=>e.hk=damp(e.hk||0,e.fl>0?1:0,16,dt);
const feChg=(e,dt,k)=>e.ck=damp(e.ck||0,e.chg||0,k||12,dt);

spDef(0,'scarabeo','ferrocola','Scarabeo delle dune',{col:0x3a2c22,acc:0xffb000,boom:0xc47a40},
 (g,r)=>{const b=feMat(g),C=FED,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=new THREE.Group();g.add(r.body);
  /* corpo: chitina scura, pancia chiara; sotto le elitre aperte si vedono le ali */
  fePart(r,'d_bod',r.body,b,a=>{a('sp6',C.dk,0,0,-.18,.62,.42,.86);a('sp6',C.bn,0,-.09,-.16,.5,.3,.74);for(let i=0;i<3;i++)CY(a,C.st,0,.02,-.08-i*.17,.56-i*.07,.05,H,0,0,'cyl6')});
  r.head=fePart(r,'d_hed',r.body,b,a=>{a('sp6',C.st,0,.03,0,.56,.36,.36);a('sp6',C.dk,0,-.01,.2,.34,.24,.26);for(let i=0;i<5;i++){const n=(i-2)*.42;a('cn4',C.bn,Math.sin(n)*.2,.03+.03*Math.cos(n),.32+.05*Math.cos(n),.08,.2,.07,H-.15,0,-n*.7)}for(const s of[-1,1]){S(a,C.dk,[s*.1,.07,.26],[s*.3,.24,.42],.035);a('dode',C.am,s*.31,.26,.44,.1,.08,.12)}a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.17,.07,.2,.13,.13,.12);a.G=0},0,.02,.32);
  r.ely=[-1,1].map(s=>fePart(r,'d_el'+s,r.body,b,a=>{a('sp6',C.am,s*.2,0,-.32,.42,.2,.78,0,s*.1,-s*.2);a('sp6',C.st,s*.23,.035,-.35,.34,.17,.62,0,s*.1,-s*.2);a('sp6',C.am,s*.24,.09,-.3,.13,.1,.2)},s*.06,.17,.14));
  r.wings=[-1,1].map(s=>fePart(r,'d_wi'+s,r.body,b,a=>{a(fePlate([[0,-.05],[0,.08],[.42,.16],[.8,.02],[.74,-.2],[.4,-.26]].map(p=>[p[0]*s,p[1]]),.02),C.wh,0,0,0,1,1,1);S(a,C.am,[0,.01,.04],[s*.76,.01,.0],.03)},s*.12,.18,-.02));
  r.legs=fePart(r,'d_leg',r.body,b,a=>{for(const s of[-1,1])for(let i=0;i<3;i++){const z=.16-i*.2;S(a,C.dk,[s*.2,-.02,z],[s*.44,-.08,z+.06],.07);S(a,C.dk,[s*.44,-.08,z+.06],[s*.4,-.32,z-.1],.045)}},0,-.08,0)},
 (e,dt,yy)=>{const r=e.r,t=e.t,q=e.dv0||0,h=feHit(e,dt),f=Math.sin(t*50)*.55+.2;r.wings[1].rotation.z=f;r.wings[0].rotation.z=-f;const o=.75+.12*Math.sin(t*6)+q*.35;r.ely[1].rotation.set(o*.55,-o*.85,o*.35);r.ely[0].rotation.set(o*.55,o*.85,-o*.35);
  r.body.rotation.x=damp(r.body.rotation.x,.12-q*.6+(e.dsh?.35:0),14,dt)+h*.12;sBank(e,dt,.14);r.head.rotation.x=q*.4-h*.4+Math.sin(t*3)*.05;r.legs.rotation.x=.25+Math.sin(t*5)*.12-q*.4;return yy+Math.sin(t*4)*.06+q*.15},
 {role:'Volatore',k:20,short:'Piccolo scarabeo con le punte sul muso. Non sa rallentare.',lore:'Vive sepolto finché la sabbia trema. Poi esce, apre la corazza e punta la cosa più calda che trova. Di solito sei tu.',tip:'Quando si impenna e spalanca le elitre sta per scattare: cambia corsia in quel momento.'});
SPEC.ferrocola.mv=(e,dt,vz)=>{/* a 15 metri si impenna un attimo e poi scatta: arriva quando sarebbe arrivata prima */
 if(e.dsT==null){if(e.z<-15.5||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dsh=u>=.42&&u<.84?1:0;e.dv0=damp(e.dv0||0,u<.4?1:0,u<.4?14:9,dt);return vz*(u<.42?.35:u<.84?1.65:1)};

spDef(0,'sciame','limaglia','Locusta',{col:0x5a4a22,acc:0xffe23a,boom:0xffe23a},
 (g,r)=>{const b=feMat(g),C=FED,{B,CY,S}=fhTools(3),H=Math.PI/2;
  r.body=fePart(r,'l_bod',g,b,a=>{a('sp6',C.dk,0,.02,.16,.24,.26,.26);a('tp6',C.ye,0,0,-.18,.24,.5,.24,-H);for(let i=0;i<3;i++)CY(a,C.dk,0,0,-.08-i*.13,.235-i*.02,.05,H,0,0,'cyl6');a('sp6',C.ye,0,.04,.32,.2,.26,.18,.3);S(a,C.dk,[0,-.06,.36],[0,-.2,.34],.07);for(const s of[-1,1]){S(a,C.dk,[s*.05,.16,.36],[s*.16,.36,.58],.025);S(a,C.dk,[s*.09,-.08,.2],[s*.17,-.26,.24],.03)}
   a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.1,.09,.34,.1,.13,.1);a.G=0});
  /* zampe da salto: il segno che la fa riconoscere */
  r.jmp=[-1,1].map(s=>fePart(r,'l_jm'+s,r.body,b,a=>{S(a,C.ye,[0,0,0],[s*.16,.34,-.26],.09);a('dode',C.dk,s*.16,.34,-.26,.1,.1,.1);S(a,C.dk,[s*.16,.34,-.26],[s*.2,-.2,-.42],.045)},s*.1,-.03,-.02));
  r.wings=[-1,1].map(s=>fePart(r,'l_wi'+s,r.body,b,a=>{a(fePlate([[0,-.04],[.02,.08],[.4,.14],[.66,.04],[.6,-.14],[.24,-.2]].map(p=>[p[0]*s,p[1]]),.018),C.wh,0,0,0,1,1,1);S(a,C.dk,[0,.01,.04],[s*.6,.01,.06],.022)},s*.06,.14,.06))},
 (e,dt,yy)=>{const r=e.r,t=e.t,f=Math.sin(t*66)*.75+.25,h=feHit(e,dt);r.wings[1].rotation.z=f;r.wings[0].rotation.z=-f;const k=Math.floor(t*6),j=.5+.5*Math.sin(t*9);r.body.rotation.y=damp(r.body.rotation.y,Math.sin(k*12.9)*.35,20,dt);r.body.rotation.x=damp(r.body.rotation.x,-.12+j*.22-h*.6,18,dt);for(const q of r.jmp)q.rotation.x=.3-j*.7;sBank(e,dt,.15);
  return yy+Math.abs(Math.sin(t*4.5))*.2-.08},
 {role:'Sciame',k:25,short:'Una sola non fa niente. Non è mai una sola.',lore:'Lo stormo attraversa il deserto senza fermarsi, e dove passa resta soltanto la roccia. Un rover, per loro, è una pianta dura.',tip:'Arrivano a zig-zag e in gruppo: le armi ad area le fermano tutte insieme.'});
SPEC.limaglia.mv=(e,dt,vz)=>vz*(1+.38*Math.sin(e.t*9));

spDef(0,'corazzato','trivellone','Scarabeo macigno',{sk:'bullone',col:0x5a4030,acc:0xffb000,boom:0xc47a40,my:1.02},
 (g,r)=>{const b=feMat(g),C=FED,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=new THREE.Group();g.add(r.body);
  r.hull=fePart(r,'k_bod',r.body,b,a=>{a('sp6',C.dk,0,.56,-.2,1.2,.62,1.55);a('sp6',C.bn,0,.42,-.15,1.02,.4,1.4);a.G=1;a('sp6',C.hot,0,.8,-.34,.76,.3,1.05);for(let i=0;i<3;i++)a('sp6',C.am,0,.93-.02*i,-.05-i*.3,.5-.06*i,.12,.16);a.G=0});
  /* elitre: due meta' di macigno, con la pietra a scaglie */
  r.ely=[-1,1].map(s=>fePart(r,'k_el'+s,r.body,b,a=>{const R=[[.3,-.03,-.5,.8,.56,1.05,C.sl],[.52,-.2,-.35,.5,.56,.8,C.st],[.5,-.2,-.95,.5,.5,.62,C.sl],[.24,-.1,-1.12,.6,.5,.5,C.st],[.3,.06,-.12,.56,.42,.5,C.st],[.22,.17,-.62,.42,.3,.5,C.sk]];R.forEach((q,i)=>a('dode',q[6],s*q[0],q[1],q[2],q[3],q[4],q[5],i*.7,s*i*.9,s*.3));for(const [x,y,z,h] of[[.34,.2,-.3,.3],[.42,.12,-.8,.26]])a('cn4',C.bn,s*x,y+.08,z,.16,h,.16,-.2,0,-s*.35)},s*.02,.98,.32));
  r.tur=fePart(r,'k_hed',r.body,b,a=>{a('sp6',C.st,0,.08,-.02,1.1,.66,.62);a('sp6',C.dk,0,-.02,.24,.72,.46,.54);a('dode',C.sl,0,.26,.04,.72,.36,.46,.3,.5,0);for(const s of[-1,1]){a('dode',C.sl,s*.42,.12,.08,.36,.36,.4,0,s,.4);S(a,C.dk,[s*.2,-.16,.44],[s*.4,-.2,.76],.13);S(a,C.bn,[s*.4,-.2,.76],[s*.16,-.22,1.02],.1);B(a,C.sk,s*.19,.13,.46,.24,.08,.14,.2,0,s*.4)}a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.2,.02,.48,.15,.14,.12);a.G=0},0,.74,.42);
  /* corno di roccia: il colpo parte dalla punta */
  r.bar=fePart(r,'k_bar',r.tur,b,a=>{a('tp6',C.sl,0,0,.24,.32,.6,.32,H);a('tp6',C.bn,0,.03,.64,.2,.42,.2,H-.12);a('cn4',C.bn,0,.1,.92,.15,.34,.15,H-.35);for(const s of[-1,1])a('cn4',C.sl,s*.2,.1,.3,.16,.4,.16,.9,0,-s*.5)},0,.3,.28);r.mz=1.3;
  r.legs=[0,1].map(k=>fePart(r,'k_le'+k,g,b,a=>{for(const s of[-1,1])for(let i=0;i<3;i++){if((i+(s>0?0:1))%2!==k)continue;const z=[.3,-.18,-.68][i],d=[.16,0,-.18][i],x=s*(i===1?.98:.9);S(a,C.dk,[s*.4,.54,z],[s*.84,.78,z+d],.17);a('dode',C.sl,s*.84,.78,z+d,.26,.24,.26);S(a,C.dk,[s*.84,.78,z+d],[x,.1,z+d*1.7],.12);a('cn4',C.bn,x,.12,z+d*1.7+.03,.16,.3,.16,Math.PI)}}));
  r.ch=charge(r.bar,.9)},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/3),ph=t*7.5;sAim(e,dt,r.tur);
  r.legs.forEach((l,i)=>{const p=ph+i*Math.PI;l.position.z=-Math.sin(p)*.15*k;l.position.y=Math.max(0,Math.cos(p))*.13*k});
  const kick=Math.max(0,e.rc.x);r.body.position.y=Math.abs(Math.sin(ph))*.05*k-c*.07;r.body.rotation.x=-kick*.16+c*.05;r.body.rotation.z=Math.sin(ph)*.035*k;r.bar.position.z=.28-kick*.3;r.tur.rotation.x=c*.16-h*.12;
  const o=.02+c*.42+(c>.05?Math.sin(t*55)*.035*c:0);r.ely[1].rotation.z=o;r.ely[0].rotation.z=-o;r.ely[1].rotation.x=r.ely[0].rotation.x=o*.55;
  if(k>.3)sSmoke(e,dt,5,(Math.random()<.5?-1:1)*.7,.12,-.7,0xc47a40);return yy},
 {role:'Corazzato',k:10,short:'Uno scarabeo che ha scelto un macigno come casa.',lore:'Da giovane si infila sotto una roccia e non ne esce più: cresce lui, cresce la pietra. Quando la apre, dentro c’è la brace di tutto il sole che ha preso.',tip:'Lento ma robusto: quando solleva le due metà del macigno sta per sparare, cambia corsia.'});
SPEC.trivellone.mv=(e,dt,vz)=>vz*(1+.22*Math.sin(e.t*15));

spDef(0,'torretta','sentinella','Scorpione sepolto',{sk:'tracciante',col:0x3a2c22,acc:0xffe23a,boom:0xffb000,my:1.55,wy:2.5},
 (g,r)=>{const b=feMat(g),C=FED,{B,CY,S}=fhTools(3),H=Math.PI/2;
  /* piantato nella sabbia: collare di dune, dorso a piastre, zampe mezze coperte */
  fePart(r,'s_dun',g,b,a=>{for(let i=0;i<9;i++){const n=i*.698;a('dode',i%2?C.sd:C.sl,Math.sin(n)*.78,-.02,Math.cos(n)*.72-.05,.6,.3,.46,0,n,0)}for(const s of[-1,1])for(let i=0;i<3;i++){const z=.22-i*.3;S(a,C.dk,[s*.3,.26,z],[s*.72,.46,z+.08],.1);S(a,C.dk,[s*.72,.46,z+.08],[s*.92,.02,z+.1],.07)}});
  r.tur=fePart(r,'s_bod',g,b,a=>{a('sp6',C.dk,0,.06,.1,.74,.42,.7);for(let i=0;i<4;i++)a('sp6',i%2?C.st:C.dk,0,.1-.01*i,-.1-i*.17,.72-i*.08,.36-.03*i,.3);a('sp6',C.st,0,.14,.18,.6,.32,.5);for(const s of[-1,1]){a('cn4',C.bn,s*.08,-.04,.48,.08,.2,.08,H+.3,0,s*.3);a('cn4',C.sl,s*.24,.28,.08,.12,.22,.12,-.2,0,-s*.4)}a.G=1;for(const s of[-1,1]){a('sp6',C.red,s*.12,.2,.4,.13,.13,.1);a('sp6',C.red,s*.25,.14,.33,.08,.08,.07)}a.G=0},0,.26,0);
  r.arms=[-1,1].map(s=>fePart(r,'s_ar'+s,r.tur,b,a=>{S(a,C.dk,[0,0,0],[s*.32,.1,.24],.14);a('dode',C.st,s*.32,.1,.24,.2,.2,.2);S(a,C.dk,[s*.32,.1,.24],[s*.22,.1,.52],.12)},s*.3,.0,.2));
  r.fore=[-1,1].map((s,i)=>fePart(r,'s_cl'+s,r.arms[i],b,a=>{a('sp6',C.st,0,0,.12,.36,.3,.44);a('sp6',C.sl,0,.06,.12,.26,.22,.34);a('cn4',C.bn,s*.1,0,.44,.14,.44,.14,H,0,s*.16);a('cn4',C.bn,-s*.1,-.02,.4,.1,.36,.1,H,0,-s*.2)},s*.22,.1,.56));
  /* coda in cinque anelli: si arcua sopra la testa, il pungiglione mira */
  let par=r.tur;r.tl=[];for(let i=0;i<5;i++){const w=.34-i*.035,o=fePart(r,'s_t'+i,par,b,a=>{a('tp6',i%2?C.st:C.dk,0,.17,0,w,.38,w);CY(a,C.am,0,.36,0,w*.78,.05,0,0,0,'cyl6')},0,i?.36:.08,i?0:-.58);r.tl.push(o);par=o}
  r.bar=new THREE.Group();r.bar.position.y=.4;par.add(r.bar);fePart(r,'s_stg',r.bar,b,a=>{a('sp6',C.st,0,.08,0,.3,.36,.3);a('cn4',C.bn,0,.36,.06,.13,.4,.13,.3);a.G=1;a('sp6',C.ye,0,.1,.12,.18,.22,.16);a.G=0});r.mz=.3;
  r.ch=charge(r.bar,0);r.ch.position.y=.5},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);
  /* carica = la coda si tende all'indietro e trema; sparo = frustata in avanti */
  const B0=[-.55,.35,.5,.6,.62];r.tl.forEach((q,i)=>{q.rotation.x=B0[i]-c*.13+k*.34+Math.sin(t*2-i*.7)*.045+(c>.1?Math.sin(t*50+i)*.015:0);q.rotation.z=Math.sin(t*1.4-i*.5)*.05*(1-c)});r.bar.rotation.x=.55+c*.2;
  r.arms.forEach((m,i)=>{const s=i?1:-1;m.rotation.y=s*(.12*Math.sin(t*1.7+i)+c*.5);m.rotation.x=-c*.35-h*.3});r.fore.forEach((f,i)=>f.rotation.z=(i?1:-1)*Math.max(0,Math.sin(t*3+i*2))*.12);r.tur.position.y=.26+Math.sin(t*2)*.02-h*.06;return yy},
 {role:'Sentinella',k:12,short:'Si pianta nella sabbia e lascia fuori solo ciò che punge.',lore:'Può aspettare anni senza muoversi. Non ha fretta e non ha dubbi: qualcosa passa sempre. La coda se ne accorge prima degli occhi.',tip:'Se la coda si tende all’indietro sta mirando: aspetta il colpo, poi passa nella sua corsia.'});

spDef(0,'bombarda','zavorra','Formicaleone',{sk:'colata',col:0x5a4030,acc:0xffb000,boom:0xc47a40,my:-.42},
 (g,r)=>{const b=feMat(g),C=FED,{B,CY,S}=fhTools(3),H=Math.PI/2;r.hull=new THREE.Group();g.add(r.hull);
  fePart(r,'n_bod',r.hull,b,a=>{a('sp6',C.st,0,0,0,.62,.56,.66);a('sp6',C.dk,0,.1,-.02,.5,.44,.56);for(const s of[-1,1]){a('cn4',C.bn,s*.2,.3,.06,.13,.3,.13,-.2,0,-s*.4);for(const z of[.16,-.14]){S(a,C.dk,[s*.22,-.14,z],[s*.44,-.34,z+.04],.07);S(a,C.dk,[s*.44,-.34,z+.04],[s*.2,-.62,z*.5],.05)}}});
  /* tenaglie enormi, seghettate: la firma del formicaleone */
  r.head=fePart(r,'n_hed',r.hull,b,a=>{a('sp6',C.dk,0,0,.12,.52,.34,.42);a('sp6',C.st,0,.09,.08,.44,.26,.36);a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.22,.06,.2,.15,.15,.14);a.G=0},0,.05,.36);
  r.jaws=[-1,1].map(s=>fePart(r,'n_ja'+s,r.head,b,a=>{S(a,C.bn,[0,0,0],[s*.24,0,.3],.11);S(a,C.bn,[s*.24,0,.3],[s*.17,.02,.62],.085);a('cn4',C.bn,s*.08,.03,.72,.08,.26,.08,H,0,s*.55);for(let i=0;i<2;i++)a('cn4',C.am,s*(.13-.02*i),0,.3+i*.17,.06,.16,.06,0,0,s*1.4)},s*.13,-.05,.26));
  r.ab=fePart(r,'n_ab',r.hull,b,a=>{for(let i=0;i<5;i++)a('sp6',i%2?C.am:C.dk,0,-.02*i,-.12-i*.19,.42-i*.055,.36-i*.045,.3)},0,0,-.26);
  /* palla di sabbia stretta fra le zampe */
  r.pod=fePart(r,'n_pod',r.hull,b,a=>{a('dode',C.sd,0,-.08,0,.56,.52,.56);a('dode',C.sl,.05,.02,.06,.44,.4,.46,.6,.4,0);a.G=1;a('sp6',C.hot,0,-.1,.12,.36,.3,.32);a.G=0},0,-.52,.04);
  r.wings=[];for(const s of[-1,1])for(const q of[0,1])r.wings.push(fePart(r,'n_wi'+s+q,r.hull,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,-.05],[.05,.08],[.6,.22],[1.25,.14],[1.4,-.02],[1.1,-.16],[.4,-.16]]),.022),C.wh,0,0,0,1,1,1);S(a,C.dk,[0,.012,.03],[s*1.36,.012,.02],.035);S(a,C.am,[s*.95,.014,.16],[s*1.05,.014,-.12],.07)},s*.16,.26,q?-.16:.1));
  r.bar=new THREE.Group();r.bar.position.set(0,-.4,.1);r.hull.add(r.bar);r.ch=charge(r.bar,0);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),p=t*5.6,w=Math.sin(p);
  r.wings.forEach((m,i)=>{const s=i<2?-1:1,q=i%2,f=Math.sin(t*24+q*1.6)*.42*(1-c*.6)+.12+c*.5-k*.8;m.rotation.z=s*f;m.rotation.y=s*(q?.38:-.16)});
  r.hull.rotation.z=Math.sin(t*1.3)*.07;r.hull.rotation.x=damp(r.hull.rotation.x,-c*.45+k*.3+.08,10,dt);r.head.rotation.x=c*.35-h*.35;const j=.12+.2*Math.max(0,Math.sin(t*4))+c*.5;r.jaws[1].rotation.y=j;r.jaws[0].rotation.y=-j;r.ab.rotation.x=.15+Math.cos(p)*.1-c*.3;
  r.pod.scale.setScalar(1+c*.25-Math.min(.75,k*1.1));r.pod.rotation.y+=dt*(1+c*8);if(c>.2&&!e.pv&&Math.random()<dt*22*c)fx.smoke(e.x+rnd(-.2,.2),yy-.5,e.z,0xc47a40,1,.3,{vy:-.6,life:.4,scroll:0});return yy-w*.06+c*.12},
 {role:'Bombardiere',k:12,short:'Impasta la sabbia con le zampe e te la rende rovente.',lore:'Nasce in fondo a un imbuto e per anni mangia ciò che ci scivola dentro. Quando gli spuntano le ali non cambia abitudini: l’imbuto adesso lo porta con sé.',tip:'Quando si inclina all’indietro sta per lasciare la palla: guarda l’ombra a terra e spostati.'});
SPEC.zavorra.mv=(e,dt,vz)=>vz*(1+.3*Math.cos(e.t*5.6));
