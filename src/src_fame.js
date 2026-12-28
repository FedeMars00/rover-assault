//@@DATA
/* Fameterna (7.10.0, scelta dell'utente: verme di roccia e sabbia, niente metallo). Pietra scura, calcare chiaro per i denti, sabbia che tiene insieme gli anelli */
const FMC={dk:0x2e1d12,st:0x5e3c20,sl:0x825022,sk:0x472c16,sd:0x9a5c2c,s2:0x7a4826,bn:0xf0e0c0,b2:0xcaa060,bk:0x0a0605};
//@@CODE
/* ================= FAMETERNA: MODELLI =================
 Solo forme. Pose, tempi, danni e colpi stanno in src_arena.js (wf*, worm*) e src_sign.js (sgFerro).
 Ogni pezzo e' una geometria a colori per vertice (fhGeometry) piu', dove serve, una luminosa. r.wst = materiale della pietra: riceve il lampo dei colpi da r.bM (wfSkin). */
/* anello: anima di sabbia compatta, sei lastroni di roccia sfalsati da un anello all'altro, speroni di calcare ai lati e sul dorso */
const fmRing=i=>fhGeometry('fm_ring'+i,a=>{const C=FMC,{rr}=fhTools(31+i*17),L=.62,N=6,K=[C.st,C.dk,C.sl,C.st,C.sk];a('cyl',C.s2,0,L*.5,0,1.72,L*1.16,1.72);
 for(let j=0;j<N;j++){const n=(j+(i%2)*.5)/N*6.2832,w=1.1+rr()*.16,q=.86+rr()*.05;a('dode',K[(j*3+i)%5],Math.sin(n)*q,L*.45+(rr()-.5)*.06,Math.cos(n)*q,w,.66+rr()*.08,.62,(rr()-.5)*.16,n,(rr()-.5)*.2)}
 if(i===0)for(const s of[-1,1])a('cn4',C.b2,s*1.24,L*.62,-.1,.26,.62,.26,0,0,-s*1.15);
 if(i===1){a('cn4',C.b2,0,L*.7,-1.24,.3,.7,.3,-1.05);for(const s of[-1,1])a('dode',C.sd,s*.8,L*.95,.66,.34,.2,.3,0,s,0)}
 if(i===2)for(const s of[-1,1])a('cn4',C.bn,s*.86,L*.65,-.9,.22,.55,.22,-.8,0,-s*.8)});
/* testa: collo di sabbia, corona di massi attorno alla bocca, quattro massi con l'occhio */
const FME=[.6,-.6,Math.PI-.6,Math.PI+.6];
const fmHead=()=>fhGeometry('fm_head',a=>{const C=FMC,{rr}=fhTools(71),K=[C.st,C.sl,C.dk,C.st,C.sk];a('cyl',C.s2,0,.12,0,1.9,.6,1.9);a('cyl',C.dk,0,.4,0,2.2,.3,2.2);
 for(let j=0;j<8;j++){const n=(j+.5)/8*6.2832;a('dode',K[j%5],Math.sin(n)*1.12,.32,Math.cos(n)*1.12,1.02+rr()*.12,.74+rr()*.12,.56,.2,n,(rr()-.5)*.2)}
 for(let j=0;j<6;j++){const n=j/6*6.2832+.4;a('dode',K[(j+2)%5],Math.sin(n)*.98,-.12,Math.cos(n)*.98,1,.5,.5,-.2,n,0)}
 for(let j=0;j<6;j++){const n=j/6*6.2832;a('cn4',C.b2,Math.sin(n)*1.46,.46,Math.cos(n)*1.46,.34,.8,.34,Math.cos(n)*.85,0,-Math.sin(n)*.85)}
 for(const n of FME){a('dode',C.sk,Math.sin(n)*1.22,.6,Math.cos(n)*1.22,.62,.4,.5,.2,n,0)}a('cyl',C.bk,0,.56,0,1.94,.06,1.94)});
/* corona di zanne: dodici di calcare, sei piu' piccole in gola */
const fmTeeth=()=>fhGeometry('fm_teeth',a=>{const C=FMC;for(let k=0;k<10;k++){const n=k*.6283;a('dode',k%2?C.st:C.sk,Math.cos(n)*.98,-.04,Math.sin(n)*.98,.44,.3,.66,0,-n,0)}
 for(let k=0;k<8;k++){const n=k*.7854+.39,h=k%2?.8:1.02;a('cn4',C.bn,Math.cos(n)*.86,.26,Math.sin(n)*.86,.4,h,.4,-Math.sin(n)*.55,0,Math.cos(n)*.55)}
 for(let k=0;k<7;k++){const n=k*.8976+.3;a('cn4',C.b2,Math.cos(n)*.58,.02,Math.sin(n)*.58,.17,.36,.17,-Math.sin(n)*.7,0,Math.cos(n)*.7)}});
/* zanna mobile: base a x=.5, punta a x=-.5 (wfMaw la accorcia tenendo ferma la base) */
const fmFang=()=>fhGeometry('fm_fang',a=>{const C=FMC;a('cn4',C.bn,-.06,.02,0,.42,.88,.3,0,.785,Math.PI/2);a('dode',C.sl,.36,.02,0,.3,.3,.42,.4,.3,0)});
/* molare: mucchio di pietre in fila lungo x, rotola */
const fmMolar=()=>fhGeometry('fm_molar',a=>{const C=FMC;for(let k=0;k<3;k++)a('dode',[C.sl,C.st,C.b2][k],(k-1)*.24,0,0,.36,.4,.38,k,k*2,0)});
/* duna da cui esce, coi massi smossi */
const fmDune=()=>fhGeometry('fm_dune',a=>{const C=FMC,{rr}=fhTools(9);a('sph',C.s2,0,-.05,-.6,3.7,.72,3.3);for(let k=0;k<13;k++){const n=k*.4833+.2,q=1.35+rr()*.6,s=.34+rr()*.4;a('dode',[C.st,C.sl,C.dk,C.sk,C.s2][k%5],Math.cos(n)*q,.1,Math.sin(n)*q*.86-.6,s,s*.7,s*.9,rr(),rr()*3,rr())}});
const fmMat=()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});m.userData.vcb=1;return m};
const fmMesh=(geo,m,p,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);p.add(o);return o};
/* r.wb radice (si inabissa con r.dv), r.segs anelli a catena (onda), r.head testa, r.cut corona di zanne, r.spk zanne mobili, r.roll molari in gola, r.core brace in fondo, r.eyes occhi */
function fmBuild(r,g,acc){feGeo();const m=r.wst=fmMat(),L=.62;fmMesh(fmDune(),m,g);
 r.wb=new THREE.Group();g.add(r.wb);r.dv=0;r.segs=[];let par=r.wb;
 for(let k=0;k<6;k++){const s=new THREE.Group();if(k)s.position.y=L;else s.position.set(0,-.35,-1.25);s.userData.b0=k?.28:-.1;s.rotation.x=s.userData.b0;par.add(s);const o=fmMesh(fmRing(k%3),m,s),q=1.03-k*.012;o.scale.set(q,1,q);if(k>2)o.rotation.y=k%2?.35:-.35;r.segs.push(s);par=s}
 r.head=new THREE.Group();r.head.position.y=L;r.head.rotation.x=.25;par.add(r.head);fmMesh(fmHead(),m,r.head);
 r.eyes=FME.map(n=>P('sph',GL(0xc80a0a),.3,.2,.3,Math.sin(n)*1.28,.72,Math.cos(n)*1.28,r.head));
 r.core=P('sph',acc,.9,.8,.9,0,.42,0,r.head);r.roll=[-1,1].map(s=>fmMesh(fmMolar(),m,r.head,s*.28,.52,0));
 r.cut=new THREE.Group();r.cut.position.y=.62;r.head.add(r.cut);fmMesh(fmTeeth(),m,r.cut);r.mo=0;r.cutP=0;
 r.spk=[];for(let k=0;k<6;k++){const v=new THREE.Group();v.rotation.y=k*Math.PI/3;r.cut.add(v);const o=fmMesh(fmFang(),m,v,.62,.04,0);o.scale.x=.66;r.spk.push(o)}}
/* le zanne non girano come una trivella: la corona macina avanti e indietro, tanto piu' in fretta quanto cresce r.cutV */
function fmChew(r,dt){r.cutP=(r.cutP||0)+dt*r.cutV*.5;r.cut.rotation.y=.42*Math.sin(r.cutP);r.roll[0].rotation.x+=dt*r.cutV*.9;r.roll[1].rotation.x-=dt*r.cutV*.9}
/* lampo del colpo e tinta: nell'Ascesa la pietra diventa scura e fredda */
function fmSkin(r){const m=r.wst;m.emissive.copy(r.bM.emissive);m.emissiveIntensity=r.bM.emissiveIntensity;if(r.xImp.visible)m.color.setRGB(.42,.34,.42);else m.color.setRGB(1,1,1)}
/* cratere e testa che erutta: massi a raggiera (sl), collo ad anelli (n) che si piega, corona di zanne (c) che si chiude (te) */
function wjMk(){feGeo();const g=new THREE.Group(),m=FHB.mat||(FHB.mat=fmMat()),C=[MS(0x8a4a24),MS(0x6e3a1e),MS(0xa85a2a)],sl=[];
 for(let k=0;k<11;k++){const a=k*.571,h=new THREE.Group();h.position.set(Math.cos(a)*.98,0,Math.sin(a)*.98);h.rotation.y=-a;g.add(h);P('dode',C[k%3],.8+(k*3%4)*.1,.34,.6+(k%2)*.12,.42,0,0,h);sl.push(h)}
 const n=new THREE.Group();g.add(n);let par=n;const sg=[];for(let k=0;k<4;k++){const h=new THREE.Group();h.position.y=k?.66:-.5;par.add(h);const o=fmMesh(fmRing(k%3),m,h),q=.74-.012*k;o.scale.set(q,1.06,q);sg.push(h);par=h}
 const hd=new THREE.Group();hd.position.y=.68;par.add(hd);fmMesh(fmHead(),m,hd).scale.setScalar(.72);P('sph',GL(0xffb000),.95,.34,.95,0,.42,0,hd);for(const a of FME)P('sph',GL(0xc80a0a),.22,.15,.22,Math.sin(a)*.93,.52,Math.cos(a)*.93,hd);
 const c=new THREE.Group();c.position.y=.46;hd.add(c);const te=[];for(let k=0;k<10;k++){const a=k*.6283,h=new THREE.Group();h.position.set(Math.cos(a)*.74,0,Math.sin(a)*.74);h.rotation.y=-a;c.add(h);P('cn4',MS(k%2?FMC.b2:FMC.bn),.28,k%2?.7:.9,.28,0,.4,0,h);te.push(h)}
 g.userData={sl,n,sg,c,te};return g}
/* marea di pietra: ogni corsia e' un pezzo di cavallone fatto di tre strati, disegnati insieme da obX (src_sign.js).
   onda = piede di sabbia coi massi che spinge (con la riga rossa), ondaR = rullo di massi che rotola in avanti, ondaC = cresta di sabbia che si arriccia */
PTOB.onda=a=>{const C=FMC,{B,rr}=fhTools(41);a('dode',C.s2,0,.42,-.3,2.1,1.9,1.5,.2,.4,0);for(let k=0;k<8;k++){const s=.46+rr()*.5;a('dode',[C.st,C.sd,C.dk,C.sl][k%4],(k%4-1.5)*.44+(rr()-.5)*.2,.18+(k>3?.62:0)+rr()*.2,.28+(k>3?-.05:.28)+rr()*.2,s*1.1,s*.9,s,rr()*2,rr()*3,rr())}
 a.G=1;B(a,0xff2a2a,0,.05,1.05,1.64,.06,.14);a.G=0};
PTOB.ondaR=a=>{const C=FMC,{rr}=fhTools(97);a('dode',C.s2,0,0,0,1.75,1.6,1.6,.3,.2,0);for(let k=0;k<13;k++){const n=k/13*6.283*2.0,x=((k*5)%13/12-.5)*1.3,s=.5+rr()*.42;a('dode',[C.st,C.sl,C.dk,C.sd,C.sk][k%5],x,Math.cos(n)*.76,Math.sin(n)*.76,s*1.1,s,s*.9,rr()*3,rr()*3,rr())}
 for(let k=0;k<3;k++){const n=k*2.1+.6;a('cn4',C.b2,(k-1)*.5,Math.cos(n)*1.02,Math.sin(n)*1.02,.24,.5,.24,n,0,0)}};
PTOB.ondaC=a=>{const {rr}=fhTools(23),K=[0x8a5630,0xa86a38,0xc4864a,0xe0a866,0xf4cc92];for(let k=0;k<3;k++){const x=(k-1)*.56,h=.9+((k*5)%3)*.14;let y=-.3,z=-.4;for(let j=0;j<5;j++){const n=.08+j*.5,l=[h,.62,.5,.4,.3][j];y+=Math.cos(n)*l*.5;z+=Math.sin(n)*l*.5;a('dode',K[j],x+(rr()-.5)*.08,y,z,.86-j*.09,l*1.5,.5-j*.07,n,0,(rr()-.5)*.2);y+=Math.cos(n)*l*.5;z+=Math.sin(n)*l*.5}}
 a.G=1;for(let k=0;k<5;k++)a('dode',k%2?0xffe6b4:0xffcf86,(k-2)*.36,1.42+((k*3)%4)*.1,1.0+(k%2)*.12,.17,.13,.17,k,k,0);a.G=0};
/* lama = ammonite di pietra larga quanto la corsia, di fronte, mezza affondata: gira e solca la strada (niente denti ne' raggi: sembrerebbe un ingranaggio). lamaS = solco e pattino, fermi */
PTOB.lama=a=>{const C=FMC,D=[Math.PI/2,0,0];a('dode',C.sk,0,0,-.06,1.66,1.66,.4,0,0,.3);let n=0,r=.1;for(let k=0;k<26;k++){const s=.17+k*.0125;a('dode',k%2?C.b2:C.sl,Math.cos(n)*r,Math.sin(n)*r,.1+.004*k,s*1.02,s*1.25,s*.95,0,0,n);n+=s*.86/Math.max(r,.16);r+=.0245}
 a.G=1;a('tor',0xff2a2a,0,0,.1,1.66,1.66,.8);a('cyl6',0xff2a2a,0,0,.24,.15,.05,.15,...D);a.G=0};
PTOB.lamaS=a=>{const {B}=fhTools(5);for(const s of[-1,1]){a('dode',0x6e3a1e,s*.36,.05,-.5,.42,.24,1,0,s*.2,s*.4);a('dode',0x8a4a24,s*.32,.03,-1.5,.32,.18,.9,0,-s*.2,s*.3)}a.G=1;B(a,0xff2a2a,0,.026,-1.6,.09,.03,2.6);B(a,0xff2a2a,0,.04,.35,1.5,.04,.08);a.G=0};
