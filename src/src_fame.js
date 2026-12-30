//@@DATA
/* Fameterna (7.10.0, scelta dell'utente: verme di roccia e sabbia, niente metallo). Pietra scura, calcare chiaro per i denti, sabbia che tiene insieme gli anelli */
const FMC={dk:0x2e1d12,st:0x5e3c20,sl:0x825022,sk:0x472c16,sd:0x9a5c2c,s2:0x7a4826,bn:0xf0e0c0,b2:0xcaa060,bk:0x0a0605};
//@@CODE
/* ================= FAMETERNA: MODELLI =================
 Solo forme. Pose, tempi, danni e colpi stanno in src_arena.js (wf*, worm*) e src_sign.js (sgFerro).
 Ogni pezzo e' una geometria a colori per vertice (fhGeometry) piu', dove serve, una luminosa. r.wst = materiale della pietra: riceve il lampo dei colpi da r.bM (wfSkin). */
/* 8.18.0 (richiesta utente): tutto simmetrico su otto spicchi, meno denti ma a frattale, niente pallini rossi (erano i quattro occhi: il verme e' cieco).
   FMN spicchi; FMQ = quanto si rimpicciolisce ogni corona di denti rispetto a quella prima. Ogni dente porta due figli sui fianchi, e ogni figlio altri due (fmKoch). */
const FMN=8,FMQ=.62,FMR=Math.PI*2/FMN;
/* dente a scheggia nel piano xz: base in (x,z), punta verso l'angolo n, schiena rilevata; p, c = vertici e colori */
function fmKoch(p,c,x,z,n,l,w,y,h,k){const dx=Math.cos(n),dz=Math.sin(n),L=[x-dz*w,y,z+dx*w],R_=[x+dz*w,y,z-dx*w],T_=[x+dx*l,y+h*.3,z+dz*l],M=[x+dx*l*.3,y+h,z+dz*l*.3],A=CC(FMC.bn).clone(),B=CC(FMC.b2).clone();
 const t=(a,b,d,q)=>{p.push(...a,...b,...d);for(let i=0;i<3;i++)c.push(q.r,q.g,q.b)};t(L,T_,M,A);t(M,T_,R_,B);t(L,M,R_,B);
 if(k>0)for(const s of[-1,1]){const E_=s<0?L:R_,ex=E_[0]+(T_[0]-E_[0])*.36,ez=E_[2]+(T_[2]-E_[2])*.36;/* il figlio cresce dal fianco, piegato in avanti come il ramo di una felce */fmKoch(p,c,ex,ez,n-s*.92,l*.46,w*.42,y+h*.08,h*.62,k-1)}}
const fmGeo=(p,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g};
/* anello: anima di sabbia, otto lastroni uguali in colonna; sulle giunture gli stessi lastroni a meta' misura, e ancora a un quarto */
const fmRing=i=>fhGeometry('fm_ring'+i,a=>{const C=FMC,L=.62;if(i<3)a('cyl',C.s2,0,L*.5,0,1.72,L*1.16,1.72);/* 3 = l'ultimo anello, cavo: dentro c'e' la gola */
 for(let j=0;j<FMN;j++){const n=j*FMR,m=n+FMR/2,P=(col,t,r,y,q)=>a('dode',col,Math.sin(t)*r,y,Math.cos(t)*r,.82*q,.74*q,.62*q,0,t,0);P([C.st,C.sl,C.st,C.sl][i],n,.86,L*.45,1);P([C.sl,C.dk,C.sk,C.dk][i],m,.95,L*.92,.5);for(const s of[-1,1])P(C.dk,m+s*.2,1.0,L*.66,.24)}});
/* testa: bocca aperta fino in gola, orlo di massi a frattale (otto grandi, otto a meta', sedici a un quarto) */
const fmHead=()=>fhGeometry('fm_head',a=>{const C=FMC,P=(col,t,r,y,x,h,z,tx)=>a('dode',col,Math.sin(t)*r,y,Math.cos(t)*r,x,h,z,tx||0,t,0);a('cyl',C.s2,0,-.62,0,1.9,.5,1.9);a('cyl',C.bk,0,-.36,0,2,.06,2);
 for(let j=0;j<FMN;j++){const n=j*FMR,m=n+FMR/2;P(C.st,n,1.2,.24,.96,.86,.5,.16);P(C.sk,m,1.1,-.12,.94,.6,.5,-.16);P(C.sl,m,1.3,.42,.5,.5,.42,.3);for(const s of[-1,1])P(C.dk,m+s*.24,1.34,.58,.24,.26,.24,.3);P(C.dk,n,1.02,-.3,.9,.5,.4)}});
/* una corona: labbro di pietra e otto denti che puntano tutti al centro. La stessa geometria, sempre piu' piccola, scende fino in fondo alla gola */
const fmCrown=()=>fhGeometry('fm_crown',a=>{const p=[],c=[];for(let j=0;j<FMN;j++){const n=j*FMR;fmKoch(p,c,Math.cos(n)*1.0,Math.sin(n)*1.0,n+Math.PI,.56,.25,.05,.2,1)}a(fmGeo(p,c),0xffffff,0,0,0,1,1,1);
 for(let j=0;j<FMN*2;j++){const n=j*FMR/2;a('dode',j%2?FMC.bk:FMC.dk,Math.cos(n)*1.1,0,Math.sin(n)*1.1,.3,.26,.5,0,-n,0)}});
/* un dente solo, dritto (testa che erutta dal cratere) */
const fmTooth=()=>fhGeometry('fm_tooth',a=>{const p=[],c=[];fmKoch(p,c,0,0,0,1,.27,0,.24,1);a(fmGeo(p,c),0xffffff,0,0,0,1,1,1,0,0,Math.PI/2);a(fmGeo(p,c),0xffffff,0,0,0,1,1,1,Math.PI,0,Math.PI/2)});
/* duna da cui esce, coi massi smossi */
const fmDune=()=>fhGeometry('fm_dune',a=>{const C=FMC,{rr}=fhTools(9);a('sph',C.s2,0,-.05,-.6,3.7,.72,3.3);for(let k=0;k<8;k++){const n=-1.5+k*.43,q=1.4+rr()*.5,s=.34+rr()*.4,t=rr()*3;for(const e of[-1,1])a('dode',[C.st,C.sl,C.dk,C.sk,C.s2][k%5],e*Math.cos(n)*q,.1,Math.sin(n)*q*.86-.6,s,s*.7,s*.9,.2,e*t,0)}});
const fmMat=()=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});m.userData.vcb=1;return m};
const fmMesh=(geo,m,p,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);p.add(o);return o};
/* r.wb radice (si inabissa con r.dv), r.segs anelli a catena (onda), r.head testa, r.cut gruppo delle corone, r.crw le sei corone di denti, r.core brace in fondo, r.eyes vuoto */
function fmBuild(r,g,acc){feGeo();const m=r.wst=fmMat(),L=.62;fmMesh(fmDune(),m,g);
 r.wb=new THREE.Group();g.add(r.wb);r.dv=0;r.segs=[];let par=r.wb;
 for(let k=0;k<6;k++){const s=new THREE.Group();if(k)s.position.y=L;else s.position.set(0,-.35,-1.25);s.userData.b0=k?.28:-.1;s.rotation.x=s.userData.b0;par.add(s);const o=fmMesh(fmRing(k===5?3:k%3),m,s),q=1.03-k*.012;o.scale.set(q,1,q);r.segs.push(s);par=s}
 r.head=new THREE.Group();r.head.position.y=L;r.head.rotation.x=.25;par.add(r.head);fmMesh(fmHead(),m,r.head);
 r.eyes=[];/* cieco */
 /* la brace sta in fondo alla gola, dietro tutte le corone */const cg=new THREE.Group();cg.position.y=-.33;cg.scale.set(.26,.05,.26);r.head.add(cg);r.core=P('sph',acc,.9,.8,.9,0,0,0,cg);
 r.cut=new THREE.Group();r.cut.position.y=.5;r.head.add(r.cut);r.crw=[];for(let k=0;k<6;k++)r.crw.push(fmMesh(fmCrown(),m,r.cut));r.mo=0;r.cutP=.3;r.cutS=1;fmChew(r,0)}
/* la bocca a frattale: sei corone uguali, ognuna FMQ di quella prima e girata di mezzo spicchio. Masticando scorrono tutte verso la gola; quella che sparisce in fondo rispunta da sotto l'orlo:
   il pozzo di denti non finisce mai. r.cutV velocita', r.cutS verso (-1 = vomita) */
function fmLay(L,ph){const N=L.length;for(let k=0;k<N;k++){const u=((k+ph)%N+N)%N,o=L[k],e=u<.45?1-u/.45:0,s=1.03*Math.pow(FMQ,u)*(1+e*.34);o.rotation.y=(k%2)*FMR/2;o.scale.set(s,Math.max(.25,s),s);o.position.y=-.86*(1-Math.pow(FMQ,u))-e*.42}}
function fmChew(r,dt){r.cutP=(r.cutP||0)+dt*r.cutV*.055*(r.cutS==null?1:r.cutS)||0;fmLay(r.crw,r.cutP)}
/* lampo del colpo e tinta: nell'Ascesa la pietra diventa scura e fredda */
function fmSkin(r){const m=r.wst;m.emissive.copy(r.bM.emissive);m.emissiveIntensity=r.bM.emissiveIntensity;if(r.xImp.visible)m.color.setRGB(.42,.34,.42);else m.color.setRGB(1,1,1)}
/* cratere e testa che erutta: massi a raggiera (sl), collo ad anelli (n) che si piega, corona di zanne (c) che si chiude (te) */
function wjMk(){feGeo();const g=new THREE.Group(),m=FHB.mat||(FHB.mat=fmMat()),C=[MS(0x8a4a24),MS(0x6e3a1e),MS(0xa85a2a)],sl=[];
 for(let k=0;k<11;k++){const a=k*.571,h=new THREE.Group();h.position.set(Math.cos(a)*.98,0,Math.sin(a)*.98);h.rotation.y=-a;g.add(h);P('dode',C[k%3],.8+(k*3%4)*.1,.34,.6+(k%2)*.12,.42,0,0,h);sl.push(h)}
 const n=new THREE.Group();g.add(n);let par=n;const sg=[];for(let k=0;k<4;k++){const h=new THREE.Group();h.position.y=k?.66:-.5;par.add(h);const o=fmMesh(fmRing(k===3?3:k%3),m,h),q=.74-.012*k;o.scale.set(q,1.06,q);sg.push(h);par=h}
 const hd=new THREE.Group();hd.position.y=.68;par.add(hd);fmMesh(fmHead(),m,hd).scale.setScalar(.72);P('sph',GL(0xffb000),.4,.2,.4,0,-.2,0,hd);{const L=[],q=new THREE.Group();q.position.y=.34;q.scale.setScalar(.72);hd.add(q);for(let k=0;k<4;k++)L.push(fmMesh(fmCrown(),m,q));fmLay(L,1.02)}
 const c=new THREE.Group();c.position.y=.46;hd.add(c);const te=[];for(let k=0;k<FMN;k++){const a=k*FMR,h=new THREE.Group();h.position.set(Math.cos(a)*.8,0,Math.sin(a)*.8);h.rotation.y=-a;c.add(h);const o=fmMesh(fmTooth(),m,h);o.scale.set(.95,.95,.95);o.rotation.y=Math.PI;te.push(h)}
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
