//@@DATA
Object.assign(ENEMY,{
 boss0:{sk:'ferraglia',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x7a3416,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'eb',my:2.6},
 boss1:{sk:'gemma',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x6fa8e0,acc:0x9ff3ff,cus:1,boss:1,boom:0x9ff3ff,ek:'ei',my:3.6},
 boss2:{sk:'baccello',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x3c9a2a,acc:0xd8ff3c,cus:1,boss:1,boom:0xd8ff3c,ek:'ea',my:2.4},
 boss3:{sk:'fuocodrago',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x2a2646,acc:0x8a7cff,cus:1,boss:1,boom:0xd8d2ff,ek:'el',my:4.3},
 nucleo:{hp:20,spd:0,r:.55,y:2.4,xp:2,coin:[1,2],dmg:0,col:0x2b2f36,acc:0x00e5ff,cus:1,nuc:1,boom:0x00e5ff},
 boss4:{sk:'lacrima',bk:'nota',/* bk = attacco descritto nel bestiario: la raffica di lacrime non c'e' piu' (8.15.0) */hp:1850,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x9c9a94,acc:0xff9a4a,cus:1,boss:1,boom:0xffb08a,ek:'ev',my:5.2},
});
//@@CODE
/* ================= ARENE: scenografie, pericoli, boss ================= */
const BOSS=[
 {name:'Fameterna',sub:'Caduto per fame',minion:['scarabeo','sciame'],lane:[0xff6a00,0xffe23a],deb:[0x806246,0x54402f,0xb0763e]},
 {name:'Candore',sub:'Caduto per troppa luce',minion:['sciame','scarabeo'],lane:[0x9ff3ff,0xffffff],deb:[0xdff6ff,0x9fd0f0,0x3f7ae0]},
 {name:'Dilago',sub:'Caduto per troppe evoluzioni',minion:['mantide','sporina'],lane:[0xd8ff3c,0xff3cac],deb:[0xff3cac,0x2a3a20,0xd8ff3c]},
 {name:'Deriva',sub:'Andato alla deriva',minion:['magmite','fenice'],lane:[0xb8b0ff,0xffffff],deb:[0x2a2646,0x8a8a8a,0x4a3a3a]},
 {name:'Numen',sub:'La stella che osserva',minion:['spettro','scarabeo'],lane:[0xff9a4a,0xf0e8ff],deb:[0xe8dcd0,0xff9a4a,0xb8a0ff]},
];
const ARACC=[0xff6a00,0x9ff3ff,0xff3cac,0xffb000,0xffb08a];
const AR={hz:[],stk:[],hzT:4,boss:null,warn:[],chain:null,slowT:0,tip:false,objPool:{}};
/* ===== BORDO DELLE ARENE (8.16.0, richiesta utente: via le colonne coi cristalli e le punte, tutto coerente col luogo) =====
   Non spunta piu' una fila di pali: l'arena e' una conca del posto. Due sponde della stessa roccia (o ghiaccio, radici, basalto, onde) cominciano a crescere lontano, scorrono col mondo
   e quando ci si ferma sono gia' li'; l'arco in fondo sale dal terreno e chiude (awShut), alla fine riaffonda e le sponde restano indietro mentre si riparte (awOpen).
   AW.it = moduli: sd lato (0 = arco), z, k grandezza, v variante, u quanto e' salito. Un InstancedMesh per parte di ogni variante. Le vene accese (gm) pulsano rosse in furia. */
const AWN=[['r_orlo','r_orlo2'],['m_orlo','m_orlo2'],['p_orlo','p_orlo2'],['f_orlo','f_orlo2'],null],AWS=5.9,AWM=14,AWZ=-52,AWX=[5.15,5.1,5.2,5.05,6.2];
const AW={pl:-1,M:[],it:[],go:0,gm:null,rg:0};
/* geometrie pronte a inizio corsa, insieme a quelle dei bivi: nessuno scatto */
function awWarm(pl){if(pl===4){umOnda(1.5,8,14,2.3,3);umOnda(1.1,8,14,2.6,4);umOnda(1.7,17,16,1.15,5);return}for(const n of AWN[pl])wmGeo(n);wmGeo(['r_prua','m_prua','p_prua','f_prua'][pl]);fhGeometry('pt_sponda'+pl,pbSponda(pl));if(ED.P)for(const q of PBS[pl])edParts(q[0])}
function awMake(pl){if(AW.pl===pl)return;AW.pl=pl;for(const L of AW.M)for(const m of L){walls.remove(m);m.dispose()}if(!AW.gm)AW.gm=[new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true}),new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,opacity:.25,fog:false})];
 const P=pl===4?[umOn2(1.5,8,14,2.3,3),umOn2(1.1,8,14,2.6,4)]:AWN[pl].map(n=>{const g=wmGeo(n),mt=ED.P.wm||ED.P.mat;return[[g,mt],[g.userData.glow,AW.gm[0]]]});
 AW.M=P.map(p=>p.filter(q=>q[0]).map(([g,m])=>{const im=new THREE.InstancedMesh(g,pl===4?AW.gm[1]:m,40);im.frustumCulled=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.receiveShadow=true;im.count=0;walls.add(im);return im}))}
/* da z0 in la' le sponde crescono: i primi moduli sono bassi e radi, poi continui */
function awOn(z0){awMake(SV.planet);for(const n of EDPT)for(const L of ED.L.get(n)||[])for(let i=L.it.length-1;i>=0;i--)if(L.it[i].z<z0+4)ptDrop(L,i);AW.it.length=0;AW.go=1;AW.n=0;AW.rg=0;walls.visible=true;wallsT=0;wallsDown=-1;for(let i=0;i<AWM;i++)for(const sd of[-1,1])AW.it.push(awMod({},sd,z0-i*AWS+(sd>0?AWS*.45:0),z0<0?.38+.62*sat((i+rnd(0,.6))/5):1))}
function awMod(o,sd,z,k){o.sd=sd;o.z=z;o.k=k*rnd(.92,1.1);o.v=rint(0,1);o.fl=Math.random()<.5?-1:1;o.x=AWX[SV.planet]+rnd(0,.45)+(1-k)*.5;o.u=1;o.r=rnd(-.09,.09);return o}
/* fermi: se le sponde non sono arrivate da lontano (prove, ripartenza) ci sono gia' tutte; l'arco in fondo sale */
function awShut(){if(!walls.visible||!AW.go||AW.pl!==SV.planet)awOn(12);AW.go=1;wallsT=0;wallsDown=-1;let mn=99;for(const o of AW.it){mn=Math.min(mn,o.z);o.k=Math.max(o.k,.92)}
 /* davanti al rover fino all'arco non restano vuoti */for(const sd of[-1,1]){const L=AW.it.filter(o=>o.sd===sd).sort((a,b)=>b.z-a.z);let z=13;for(const o of L){if(Math.abs(o.z-z)>AWS*.55&&o.z<z){o.z0=o.z;o.z=z;o.u=0;o.d=.05*(13-z)/AWS}z=o.z-AWS}for(const o of L)if(o.z<AWZ-2)o.hid=1}
 for(let i=0;i<7;i++){const a=(i/6-.5)*Math.PI*.92;const o=awMod({},0,AWZ-Math.cos(a)*3.4,SV.planet===4?1.15:1);o.ax=Math.sin(a)*8.2;o.ry=Math.PI/2-a;o.u=0;o.d=.35+Math.abs(i-3)*.12;AW.it.push(o)}SND.walls&&0}
function awOff(){AW.go=0;AW.it.length=0;walls.visible=false}
const ARRAGE=new THREE.Color(0xff2a2a),AWC=new THREE.Color();
/* scorre col mondo (ptWorldTick): in avvicinamento chi resta dietro torna in fondo, dopo la riapertura si butta */
function awMove(dz){if(!walls.visible||!dz)return;const open=wallsDown>=0,keep=!open&&(phase==='arena'||phase==='toArena'||PT.step===2);
 for(let i=AW.it.length-1;i>=0;i--){const o=AW.it[i];o.z+=dz;if(o.z>15){if(keep&&o.sd)awMod(o,o.sd,o.z-AWM*AWS,1);else{AW.it[i]=AW.it[AW.it.length-1];AW.it.length--}}}}
function awTick(dt){const open=wallsDown>=0,rage=AR.boss&&AR.boss.bs.ph>1?1:0;AW.rg=damp(AW.rg,rage,2,dt);
 const n=AW.M.map(()=>0);
 for(let i=AW.it.length-1;i>=0;i--){const o=AW.it[i];
  /* sale dal terreno o riaffonda */
  if(o.sd===0&&open){const u=sat((wallsT-wallsDown-o.d*.5)/.7);o.u=1-u*u;if(u>=1)continue}
  else if(o.u<1){const u=sat((wallsT-o.d)/.6);if(u>.02&&!o.ds){o.ds=1;const x=o.sd?o.sd*(o.x+1):o.ax;fx.smoke(x,.2,o.z+1,SV.planet===4?0xb494ff:PL.dust,4,1.1,{scroll:0})}o.u=u<1?E.outB(u):1}
  if(o.hid&&!open)continue;const L=AW.M[o.v];if(n[o.v]>=40)continue;
  const s=o.k,sea=SV.planet===4,bob=sea?Math.sin(T*1.5+o.z*.35)*.14:0;dummy.position.set(o.sd?o.sd*o.x:o.ax,-3.4*(1-o.u)*s+bob,o.z);dummy.rotation.set(0,(o.sd?(o.sd<0?Math.PI:0):o.ry)+o.r+(sea?Math.sin(T*.7+o.z)*.03:0),0);dummy.scale.set(s,s*(o.sd?1:.8),s*o.fl);if(o.fl<0)dummy.scale.z=s;dummy.updateMatrix();for(const m of L)m.setMatrixAt(n[o.v],dummy.matrix);n[o.v]++}
 AW.M.forEach((L,v)=>{for(const m of L){m.count=n[v];m.instanceMatrix.needsUpdate=true}});
 /* vene accese: calme di norma, rosse e veloci in furia */const b=.62+.2*Math.sin(T*2.1),c=AWC.setScalar(b);if(AW.rg>.02)c.lerp(ARRAGE,AW.rg*(.55+.45*Math.sin(T*11)));AW.gm[0].color.copy(c).multiplyScalar(1+AW.rg*.5);AW.gm[1].color.setScalar(.88+.1*Math.sin(T*1.6));if(AW.rg>.02)AW.gm[1].color.lerp(ARRAGE,AW.rg*(.25+.25*Math.sin(T*11)));
 if(!AW.it.length)awOff()}
/* --- pericoli d'arena: cerchio rosso, poi colpo --- */
/* lastre di vetro di Candore: servono anche ai pericoli e agli ostacoli di Manes, che possono comparire prima del boss */
function cndGeo(){if(!MC.cndE)MC.cndE=new THREE.MeshBasicMaterial({color:0x9ff3ff});
  if(!GEO.cndO){GEO.cndO=[];GEO.cndI=[];
   for(const q of[[[-.5,-.5],[.38,-.5],[.5,-.3],[.44,.28],[.12,.5],[-.36,.4]],[[-.42,-.5],[.5,-.42],[.4,.12],[.5,.36],[-.06,.5],[-.5,.2]],[[-.5,-.34],[-.2,-.5],[.5,-.5],[.46,.44],[.2,.34],[-.3,.5]]]){
    const O=[],I=[],n=q.length,v=(A,x,p)=>A.push(x,p[1],-p[0]);/* faccia fuori +x, appena sfaccettata; dentro e bordi nello stesso pezzo luminoso */
    for(let k=0;k<n;k++){const a=q[k],b2=q[(k+1)%n],c0=[.08,-.05],m=.68;v(O,m,c0);v(O,.5,a);v(O,.5,b2);v(I,-.5,c0);v(I,-.5,b2);v(I,-.5,a);v(I,.5,a);v(I,-.5,a);v(I,-.5,b2);v(I,.5,a);v(I,-.5,b2);v(I,.5,b2)}
    for(const[A,L] of[[O,GEO.cndO],[I,GEO.cndI]]){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g2.computeVertexNormals();L.push(g2)}}}}
/* faccia di Candore: pentagono tagliato come una gemma, vertice in alto. cnpF faccia sfaccettata, cnpB smusso, cnpI retro e fianchi luminosi. Raggio .5, spessore 1 lungo x */
function cnpGeo(){if(GEO.cnpF)return;const F=[],B=[],I=[],P=(r,x,k)=>{const a=k*Math.PI*.4;return[x,Math.cos(a)*r,Math.sin(a)*r]},T=(A,...p)=>{for(const q of p)A.push(...q)};
 for(let k=0;k<5;k++){const f0=P(.38,.42,k),f1=P(.38,.42,k+1),m0=P(.5,.02,k),m1=P(.5,.02,k+1),b0=P(.43,-.5,k),b1=P(.43,-.5,k+1);T(F,[.72,0,0],f0,f1);T(B,f0,m0,m1,f0,m1,f1);T(I,m0,b0,b1,m0,b1,m1,[-.5,0,0],b1,b0)}
 for(const[A,n] of[[F,'cnpF'],[B,'cnpB'],[I,'cnpI']]){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g.computeVertexNormals();GEO[n]=g}}
/* COLPI CHE CADONO DALL'ALTO (rifatti nella 7.4.0, richiesta utente: "ripensati con la grafica e gli effetti speciali nuovi"; prima erano colonne di luce). Una cosa sola per tutto il gioco
   (arene, tempesta, canyon, pioggia dei boss, pioggia di schegge): dal cielo arriva un OGGETTO del pianeta, in diagonale da lontano, col contorno rosso dei colpi nemici e una scia; si pianta
   nel cerchio rosso, resta li' un istante e se ne va con la strada. Punta in giu', origine sulla punta. Tempi, raggio e danno uguali a prima. */
const HZB={
 /* Robigo: scheggia di roccia che si pianta di punta, con la sabbia rovente nelle crepe */0(q){q('cone',0x8e562e,1,1.7,.95,0,.85,0,Math.PI);q('dode',0x6c3e20,1.15,.9,1.1,0,1.9,0);q('dode',0xb07a48,.6,.5,.6,.3,2.4,.1);q('dode',0x8e562e,.5,.5,.5,-.4,2.2,-.2);q('ico',0xff8a2a,.7,.34,.7,0,1.5,.12);return[0xff8a2a,0xffe9a0,4]},
 /* Manes: lama di ghiaccio, con le schegge attaccate */1(q){q('cone',0xeaf6ff,.62,2,.5,0,1,0,Math.PI);q('cone',0x9ff3ff,.62,.8,.5,0,2.38,0);q('cone',0x9ff3ff,.3,1.1,.26,.36,1.75,.06,Math.PI).rotation.z=.3;q('cone',0x6f9fe0,.3,.9,.26,-.36,1.85,-.04,Math.PI).rotation.z=-.3;q('oct',0xff6ec7,.2,.5,.2,0,2.1,.2);return[0x9ff3ff,0xffffff,2]},
 /* Persona: totem appuntito con la faccia dipinta e due foglie che lo fanno girare come un seme d'acero */2(q){q('cone',0x7a4a1a,.6,1.1,.6,0,.55,0,Math.PI);q('cyl6',0xc47a2a,.62,.95,.62,0,1.55,0);q('cyl6',0xff3cac,.68,.13,.68,0,1.1,0);q('cyl6',0xffe23a,.68,.13,.68,0,2,0);for(const s of[-1,1]){q('ico',0x140808,.2,.17,.14,s*.15,1.72,.28);q('oct',0x8ad62a,1.35,.12,.46,s*.78,2.3,0).rotation.z=s*.32;q('box',0xffe23a,.9,.05,.08,s*.7,2.32,.02).rotation.z=s*.32}q('box',0xfff1dc,.34,.11,.12,0,1.38,.3);q('cone',0xff3cac,.3,.5,.3,0,2.4,0);return[0xffe23a,0xff3cac,15]},
 /* Favilla: masso incandescente nella sua crosta */3(q){q('dode',0x3a2a26,1.15,1.15,1.15,0,.62,0);q('ico',0xff6a00,1.06,1.06,1.06,0,.62,0,.6,.4);q('cone',0xffb000,.6,.7,.6,0,.3,.05,Math.PI);q('dode',0x5a5488,.5,.46,.5,.42,1,-.1);q('dode',0x5a5488,.44,.4,.44,-.42,.4,.2);q('cone',0xff8a2a,.5,.9,.5,0,1.5,0);return[0xff6a00,0xffd27a,6]},
 /* Augura: penna di serafino con l'occhio, che scende di punta */4(q){q('box',0xf0e8ff,.08,2.7,.08,0,1.35,0);q('cone',0xffffff,.2,.6,.16,0,.3,0,Math.PI);for(let i=0;i<5;i++)for(const s of[-1,1]){const o=q('oct',i&1?0xb8a0ff:0xd8c8ff,.24,.85,.1,s*(.2+.05*Math.sin(i*.8)),.95+i*.42,0);o.rotation.z=-s*.42}q('sph',0xffffff,.34,.3,.22,0,2.1,.08);q('ico',0x7a3ac8,.17,.19,.16,0,2.1,.18);return[0xb8a0ff,0xffffff,3]}
};
function arObj(k){const p=AR.objPool[k]||(AR.objPool[k]=[]);let g=p.pop();if(!g){g=new THREE.Group();const a=new THREE.Group();g.add(a);
  const q=(geo,c,sx,sy,sz,x,y,z,rx,ry)=>{const m=P(geo,GLE(c),sx,sy,sz,x,y,z,a);if(rx||ry)m.rotation.set(rx||0,ry||0,0);return m};g.userData.i=HZB[k](q);g.userData.a=a;rdHull(a,0xff2a2a,.16);scene.add(g)}
 g.visible=true;g.scale.setScalar(1);g.rotation.set(0,0,0);return g}
/* posizione in caduta: v 0 in cielo, 1 a terra; sd = da che lato arriva. Scia: due tratti di luce lungo la strada fatta */
function arFall(g,x,z,v,sd,dt,k){const e=v*v,q=1-e,X=x+sd*3.4*q,Y=15*q,Z=z-9*q,I=g.userData.i;g.position.set(X,Y,Z);g.userData.a.rotation.y+=dt*I[2];g.rotation.z=-sd*.22*q;g.rotation.x=-.5*q;
 if(v>.04&&v<1){const L=.22,q2=Math.min(1,q+L),ax=x+sd*3.4*q2,ay=15*q2+1.4,az=z-9*q2;SG.beam(X,Y+1.4,Z,ax,ay,az,I[0],.62,.1,.75);SG.beam(X,Y+1.4,Z,(X+ax)/2,(Y+1.4+ay)/2,(Z+az)/2,I[1],.2,.08,.9);
  if(Math.random()<dt*(SV.fx?44:18))SG.add({x:X+rnd(-.3,.3),y:Y+rnd(1,2),z:Z,vx:sd*rnd(0,1.5),vy:rnd(0,2),vz:-rnd(0,2),life:rnd(.25,.45),s0:.14,s1:0,c:CC(I[Math.random()<.5?0:1]),k:.9,scroll:0});
  if((k===0||k===3)&&Math.random()<dt*20)fx.smoke(X,Y+1.8,Z,k?0x2a1a17:0x3d3f46,1,.4,{scroll:0})}}
/* impatto: ognuno col materiale del suo pianeta */
function arLand(k,x,z){const c=BOSS[k].lane;shake(.14);
 if(k===0){explode(x,.4,z,0xff6a00,1,{m:'lava',debris:BOSS[0].deb});fx.decal(x,z,1,4);SND.boom(x,z,1,true)}
 else if(k===1){fx.debris(x,.6,z,BOSS[1].deb,14,6,.18);cnSpike(x,z-.2,1,0,.6);for(let j=0;j<6;j++){const an=j*1.047;cnSpike(x+Math.cos(an)*.85,z+Math.sin(an)*.7,.55,.03+.02*j,.45)}fx.ring(x,.06,z,0xffffff,1.8,.3);SND.ax('shatter',x,z)}
 else{fx.ring(x,.06,z,c[0],2,.35);
  if(k===2){/* terra e petali a corona */fx.debris(x,.3,z,[0x7a4a1a,0xc47a2a,0xff3cac,0xffe23a],16,6,.16);for(let j=0;j<10;j++){const a=j*.628;SG.add({x:x+Math.cos(a)*.3,y:.3,z:z+Math.sin(a)*.3,vx:Math.cos(a)*3.4,vy:rnd(3,5),vz:Math.sin(a)*2.6,g:11,life:.6,s0:.2,s1:.05,c:CC(j&1?0xff3cac:0xffe23a),k:.8,scroll:1})}fx.smoke(x,.3,z,0x5a3a20,4,.7,{vy:1.4})}
  else if(k===3){fx.debris(x,.4,z,[0x3a2a26,0x5a4e4a,0xff6a00],14,7,.2);for(let j=0;j<12;j++){const a=j*.524;SG.add({x,y:.3,z,vx:Math.cos(a)*rnd(2,4),vy:rnd(4,7),vz:Math.sin(a)*rnd(1.5,3),g:13,life:.7,s0:.22,s1:.04,c:CC(j%3?0xff6a00:0xffd27a),k:1,scroll:1})}fx.smoke(x,.5,z,0x1a1210,4,.9,{vy:2});fx.decal(x,z,.9,4)}
  else{SG.cross(x,.6,z,0xb8a0ff,2.2,.15,.6,1.1);for(let j=0;j<9;j++)SG.add({x:x+rnd(-.6,.6),y:rnd(.3,1.6),z:z+rnd(-.4,.4),vx:rnd(-1.4,1.4),vy:rnd(.6,2),vz:rnd(-.6,.6),drag:1.5,life:rnd(.6,1),s0:.16,s1:.03,c:CC(j&1?0xd8c8ff:0xb8a0ff),k:.9,scroll:1})}
  SND.ar('column'+k,x)}
 SG.flash(x,.8,z,c[0],2,.16)}
/* l'oggetto piantato: trema, resta mezzo secondo e affonda mentre la strada lo porta via */
function arStick(g,k,x,z){g.position.set(x,-.25,z);g.rotation.set(-.12,0,rnd(-.16,.16));AR.stk.push({g,k,t:0})}
function arStkUpd(dt){for(let i=AR.stk.length-1;i>=0;i--){const s=AR.stk[i];s.t+=dt;const u=sat((s.t-.5)/.35);s.g.position.z+=S*dt*.35;s.g.position.y=-.25-2.6*u*u;s.g.userData.a.rotation.z=s.t<.3?Math.sin(s.t*60)*.09*(1-s.t/.3):0;if(u>=1){s.g.visible=false;AR.objPool[s.k].push(s.g);AR.stk.splice(i,1)}}}
function arHazard(x,delay,src){x=clamp(x,-XMAX,XMAX);AR.hz.push({k:SV.planet,x,z:-.2,t:-(delay||0),dur:1.15,src,sd:Math.abs(x)>.8?Math.sign(x):Math.random()<.5?-1:1})}
function arHzUpd(dt){arStkUpd(dt);for(let i=AR.hz.length-1;i>=0;i--){const h=AR.hz[i];h.t+=dt;if(h.t<0)continue;
  if(!h.on){h.on=1;SND.ar('warn',h.x);
   if(!AR.tip&&!SV.hzTip){AR.tip=true;SV.hzTip=1;toast($t('Cerchio rosso sotto di te: cambia corsia!','Red circle under you: switch lanes!'),'warn')}}
  const u=Math.min(1,h.t/h.dur),k=h.k,v=sat((u-.38)/.62);h.u=u;shadow(h.x,h.z,.4+.6*u,0);
  if(v>0){if(!h.obj){h.obj=arObj(k);SND.film('cade',{x:h.x,p:k,v:.8})}arFall(h.obj,h.x,h.z,v,h.sd,dt,k)}
  if(u<1)continue;
  arLand(k,h.x,h.z);arStick(h.obj,k,h.x,h.z);h.obj=null;
  if(!dying&&Math.abs(R.x-h.x)<1)hurt(h.src?ENEMY[h.src].dmg*.8:15,k===0||k===3);
  for(const e of enemies)if(!e.dead&&!e.d.boss&&!e.inv&&e.w>=.5&&Math.abs(e.x-h.x)<1.3&&Math.abs(e.z-h.z)<1.3)hitE(e,e.hp0*.35,null);
  AR.hz.splice(i,1)}}
/* --- strisce di allerta sulle corsie (boss) --- */
/* mezza larghezza di ogni colpo di corsia dei boss: striscia rossa e danno usano lo stesso numero (una corsia esatta) */
const BHW=.8;
function arWarn(i){let w=AR.warn[i];if(!w){w=new THREE.Group();const wm=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),we=new THREE.MeshBasicMaterial({color:0xff2a2a,fog:false});w.add(new THREE.Mesh(GEO.box,wm));for(const s of[-.5,.5]){const l=new THREE.Mesh(GEO.box,we);l.position.x=s;l.scale.x=.07;w.add(l)}w.userData.mat=wm;scene.add(w);AR.warn[i]=w}return w}
function arWarnHide(){for(const w of AR.warn)w.visible=false}
/* --- boss --- */
/* --- Numen (boss finale di Augura): aiuti senza allocazioni per fotogramma --- */
const VSA=new THREE.Vector3(),VSB=new THREE.Vector3(),VSC=new THREE.Vector3(),VSU=new THREE.Vector3(0,1,0),VSM=new THREE.Matrix4(),VF=[];
/* cilindro m (alto 1 lungo y) steso tra i punti a e c */
function vsSeg(m,a,c){VSC.subVectors(c,a);const L=VSC.length()||1e-3;m.position.addVectors(a,c).multiplyScalar(.5);m.scale.y=L;m.quaternion.setFromUnitVectors(VSU,VSC.multiplyScalar(1/L))}
/* braccio di sotto: spalla S, mano H, gomito alzato tanto piu' quanto il braccio e' steso (hw) */
function vsArm(a,hw){VSB.addVectors(a.S,a.H).multiplyScalar(.5);VSB.x+=a.sd*(.35+hw*.4);VSB.y+=.15+hw*1.4;VSB.z-=.1;vsSeg(a.up,a.S,VSB);vsSeg(a.fo,VSB,a.H);a.h.position.copy(a.H)}
/* i filamenti del cielo di Augura si spengono mentre Numen scende (sono lei) */
function vsSky(k){if(!SKYF.h)return;for(const m of[SKYF.h,SKYF.c]){const t=m.material;if(!t.userData.c0)t.userData.c0=t.color.clone();t.color.copy(t.userData.c0).multiplyScalar(k)}SKYF.g.visible=k>.01}
/* ===== ingresso di Numen: la stella si stacca dal cielo e si fionda sul pianeta (cinematica prima della lotta) =====
   lassu' la stella batte sempre piu' in fretta e i filamenti si accendono; il cielo tace di colpo; la stella precipita come un meteorite
   con una scia di luce; impatto sul mare cremisi; si rialza, si apre, gli occhi si aprono uno alla volta, poi la scheda col nome.
   Completa la prima volta e nelle Ascese, breve negli altri giri (SV.vsN = volte in cui e' stata vista). */
function cinOn(v){const c=ui('cin');if(v){c.hidden=false;void c.offsetWidth;c.classList.add('on');ui('app').classList.add('cinO')}
 else{if(c.hidden)return;c.classList.remove('on','card');ui('app').classList.remove('cinO');setTimeout(()=>{if(!c.classList.contains('on'))c.hidden=true},600)}}
/* scheda finale dell'ingresso: solo nome e sottotitolo. Le frasi che raccontavano l'arrivo sono state tolte (richiesta utente, 29 dicembre 2026) */
function cinCard(e,on){const c=ui('cin');if(!on){c.classList.remove('card');return}const b=e.bs;
 ui('cinK').textContent=b.imp?$t('ASCESA · BOSS FINALE','ASCENSION · FINAL BOSS'):$t('BOSS FINALE · AUGURA','FINAL BOSS · AUGURA');ui('cinN').textContent=BOSS[4].name;ui('cinS').textContent=b.vt||BOSS[4].sub;c.classList.add('card')}
/* INGRESSO DI NUMEN, rifatto nella 8.17.0 (richiesta utente: il boss deve somigliare molto di piu' alla stella fissa in cielo, e mostrarsi per intero solo quando scende). Orologio b.ct in tempo reale.
   Per tutta la prima parte Numen NON c'e': c'e' la stella vera del cielo (SKYE, la stessa mesh, nello stesso punto, coi suoi filamenti). b.sf = 1 finche' e' solo stella: il corpo non si disegna.
   0 SILENZIO: le bande si chiudono, dietro il rover, la stella e' dove e' sempre stata.
   1 LO SGUARDO: la camera sale verso di lei.
   2 IL RICHIAMO: zoom, la stella batte come un cuore; i filamenti rientrano a ogni battito.
   3 IL CIELO TACE: campo lungo, i filamenti sono spenti, resta un punto a quattro punte.
   4 LA DISCESA: la stessa stella si stacca dal cielo, fa un arco, gira su se' stessa una volta e arriva sopra il mare, sempre piu' grande.
   5 SOSPESA: enorme, ferma davanti al rover, col suo occhio lilla. Ancora solo una stella.
   6 SI RIVELA: dal suo centro escono l'occhio, i tre anelli uno alla volta, gli occhi, le ali di fuoco; la stella resta dietro, a croce (r.star, stessa forma), e il corpo scende e tocca il mare.
   Le quattro punte restano intere fino all'atterraggio (b.hst cresce a ogni battito e non torna indietro), poi RIENTRANO nel corpo tutte insieme (b.stk 1 -> 0, 8.18.0, richiesta utente) e l'occhio si apre. Prova: numen_punte.py.
   7 LO SGUARDO DI NUMEN: carrello sul grande occhio.   8 IL NOME.
   Completa la prima volta e nelle Ascese (non si salta), breve negli altri giri. */
const VSQ={full:{L0:.9,LK:3.2,CL:6.4,HU:7.5,FA:10.3,HO:11.7,TD:13.9,RI:14.8,GZ:16.6,CD:19.4},short:{L0:.25,LK:.8,CL:1.5,HU:1.75,FA:2.85,HO:3.2,TD:4.1,RI:4.5,GZ:5.1,CD:6.6}};
const VSV=new THREE.Vector3(),VSP=new THREE.Vector3(),VSL=new THREE.Vector3(),VSH=4.6,VSS=[12,22.5,-196];/* VSH quota a cui si ferma, VSS dove sta la stella in cielo */
function vsIntroStart(e){const b=e.bs,r=e.r,full=!SV.vsN||!!b.imp;
 b.iq=Object.assign({full,s:{}},full?VSQ.full:VSQ.short);b.ct=0;b.hph=0;b.hbk=0;b.hst=0;b.hsT=0;b.stk=1;b.eyN=0;b.rgN=0;
 e.z=-16;b.iy=VSH;b.isk=1;b.istar=1;b.isc=1;b.ilift=0;b.ieye=0;b.ceO=0;b.ilegs=0;b.iwd=.001;b.ice=.001;b.irg=0;b.sf=1;r.legK=0;r.wd=.001;for(const g of r.rg){g.hs=.001;g.out=1}
 ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.dk=full?.5:.4;timeScale=.2;esClear();R.inv=Math.max(R.inv||0,1);SND.ar('vsHushIn',0)}
/* la stella del cielo messa dove serve */
function vsStar(x,y,z,s,rz){SKYE.visible=true;SKYE.position.set(x,y,z);SKYE.scale.setScalar(s);SKYE.rotation.z=rz||0}
function vsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),[X0,Y0,Z0]=VSS;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 /* dove si ferma e quanto e' grande li': gli stessi della stella che sta nel corpo, cosi' il passaggio non si vede */const wm=e.r.star.matrixWorld.elements,HX=wm[12],HY=wm[13],HZ=wm[14],SF=Math.max(.2,Math.hypot(wm[0],wm[1],wm[2])*NMSS);
 const beat=(sp,v)=>{b.hph+=rd*sp;if(b.hph>=1){b.hph-=1;b.hbk=1;SND.ar('vsBeat',0,v);return 1}return 0};b.hbk=Math.max(0,b.hbk-rd*3.6);b.hst=damp(b.hst,b.hsT,14,rd);
 if(UMB.ts&&UMB.ts.on)UMB.ts.t=Math.max(UMB.ts.t,13+5.2*Math.min(1,t/1.2));/* lo tsunami all'orizzonte si abbassa subito: passava davanti alla stella */
 if(t<q.L0){/* 0 */const u=ss(t/q.L0);CIN.k=u;CIN.lk=u*.6;vsStar(X0,Y0,Z0,1);
  CIN.p.set(R.x*.3,3.1,6.4);CIN.l.set(lerp(R.x*.2,X0*.2,u),lerp(2.4,5,u),-40);CIN.f=60}
 else if(t<q.LK){/* 1 */const u=ss((t-q.L0)/(q.LK-q.L0));CIN.k=1;CIN.lk=Math.min(1,CIN.lk+rd*.9);vsStar(X0,Y0,Z0,1);
  CIN.p.set(R.x*.3,lerp(3.1,3.4,u),lerp(6.4,4.2,u));CIN.l.set(lerp(X0*.2,X0,u),lerp(5,Y0-1,u),lerp(-40,Z0,u));CIN.f=lerp(60,34,u);b.isk=1+u*.4}
 else if(t<q.CL){/* 2 */const u=(t-q.LK)/(q.CL-q.LK),ue=ss(u);CIN.lk=1;if(once('call')){SND.ar('vsCall',0,q.CL-q.LK);AR.dk=q.full?.45:.35;b.hph=.6}
  if(beat(q.full?.95+u*u*2.6:2.4,.45+u*.75)){b.hsT+=.05;SG.flash(X0,Y0,Z0-1,0x9a7cff,7+u*4,.2);if(u>.55)trauma=Math.max(trauma,.1+u*.15)}
  /* i filamenti si accendono col battito e si ritirano */b.isk=(1.4+b.hbk*1.4)*(1-ss((u-.45)/.5));
  vsStar(X0,Y0,Z0,1+ue*.1+b.hst);CIN.p.set(R.x*.3,3.4,4.2);CIN.l.set(X0+Math.sin(t*1.7)*.5*ue,Y0+Math.sin(t*2.3)*.35*ue,Z0);CIN.f=lerp(34,q.full?11:17,ue)}
 else if(t<q.HU){/* 3 */const u=(t-q.CL)/(q.HU-q.CL);if(once('snap')){b.isk=0;SND.ar('vsSnap',0);AR.dk=0;flashScreen('#d8c8ff',.22,.2);CIN.cut=1}
  vsStar(X0,Y0,Z0,1.1+b.hst);CIN.p.set(R.x*.15,2.2+u*.3,10.4);CIN.l.set(X0*.25,7.5,-60);CIN.f=62}
 else if(t<q.FA){/* 4 */const d=q.FA-q.HU,u=(t-q.HU)/d,k=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,x=lerp(X0,HX,k),y=lerp(Y0,HY,k)+Math.sin(Math.PI*k)*15,z=lerp(Z0,HZ,Math.pow(k,.8)),sc=lerp(1.1+b.hst,SF*.93,k);
  if(once('pl')){SND.ar('vsPlunge',0,d);b.ipx=X0;b.ipy=Y0;b.ipz=Z0;b.itr=0}
  vsStar(x,y,z,sc,-E.ioC(u)*Math.PI*2);
  /* scia: gli stessi filamenti lilla del cielo, tirati dietro */b.itr-=rd;if(b.itr<=0&&u<.97){b.itr=.03;const w=lerp(1.5,.5,k);SG.beam(b.ipx,b.ipy,b.ipz-.3,x,y,z-.3,0x7a4cff,w*2.2,.6,.9);SG.beam(b.ipx,b.ipy,b.ipz-.2,x,y,z-.2,0xd8c8ff,w*.5,.45,1.2);b.ipx=x;b.ipy=y;b.ipz=z}
  for(let i=0;i<(SV.fx?3:1);i++)SG.add({x:x+rnd(-1.4,1.4),y:y+rnd(-1.4,1.4),z:z+rnd(-1,0),vx:rnd(-.8,.8),vy:rnd(-1,2),vz:rnd(-2,0),g:0,life:rnd(.4,.9),s0:rnd(.1,.24),s1:0,c:CC(Math.random()<.5?0xd8c8ff:0x9a7cff),k:1,scroll:0});
  trauma=Math.max(trauma,k*.18);CIN.p.set(R.x*.1,lerp(2.5,2.3,k),lerp(10.4,10,k));CIN.l.set(lerp(X0*.25,HX,ss(u*1.3)),lerp(7.5,Math.min(13,y*.75),ss(u*2))*(1-ss((u-.7)/.3))+HY*.86*ss((u-.7)/.3),lerp(-60,-16,k));CIN.f=lerp(62,60,k)}
 else if(t<q.HO){/* 5 */const u=(t-q.FA)/(q.HO-q.FA);
  if(once('ar')){shake(.22);fx.ring(HX,.08,HZ,0xb8a0ff,8,.35);SND.ar('vsBeat',0,1.1);b.hbk=1;b.hph=0;b.hst=0;b.hsT=.035}
  if(q.full&&beat(1.25,1)){b.hsT=.055;fx.ring(HX,.08,HZ,0xb8a0ff,6.5,.3)}if(t>q.HO-.3)b.hsT=.07;
  vsStar(HX,HY,HZ,SF*(.93+b.hst),e.r.star.rotation.z*ss(u));AR.dk=.3;
  CIN.p.set(R.x*.1,2.3,lerp(10,8.8,ss(u)));CIN.l.set(HX,HY*.86,-16);CIN.f=lerp(60,56,u)}
 else{/* 6, 7, 8 */
  if(once('rv')){b.sf=0;SKYE.visible=false;b.istar=1;flashScreen('#f0e8ff',.5,.35);SND.ar('vsRing',0);SND.ar('vsOpen',0);HAPT.play([20,30,40]);SG.cross(HX,HY,HZ+1,0xf0e8ff,9,.5,.24,1.3);SG.cross(HX,HY,HZ+1,0x9a7cff,6,.35,.2,1.1)}
  const T=q.TD-q.HO,u=Math.min(1,(t-q.HO)/T),v=Math.max(0,(t-q.TD)/(q.RI-q.TD)),vc=Math.min(1,v);
  b.ice=Math.max(.001,E.outB(sat(u/.22)));/* l'occhio */const n=u>.5?3:u>.34?2:u>.18?1:0;if(n>b.irg){b.irg=n;SND.ar('vsBeat',0,.8+n*.12);shake(.1);fx.ring(HX,.08,HZ,0xb8a0ff,5+n*1.6,.3);SG.cross(HX,HY,HZ+.8,0xfff4e0,4+n*1.6,.22,.16,1)}/* gli anelli, dal piu' piccolo */
  for(let i=0;i<3;i++)e.r.rg[i].out=3-i<=b.irg?0:1;
  b.iwd=u>.56?1:.001;b.ilift=u>.56?1-vc:0;b.ieye=Math.min(1.25,Math.max(0,(u-.55)/.45)*.75+vc*.5);b.istar=1-ss((u-.1)/.8);
  const fk=sat((u-.62)/.38);b.iy=v>0?-1.1*Math.sin(Math.PI*Math.min(1,v*1.2))*(1-vc):VSH*(1-fk*fk*fk);b.isc=v>0?1-.16*Math.exp(-4*vc)*Math.cos(9*vc):1;if(u>.9)b.ilegs=1;
  if(t>=q.TD&&once('imp')){shake(.8);fovKick=7;flashScreen('#fff4e0',.6,.45);SND.ar('vsImpact',0);HAPT.bossFinal();
   for(let i=0;i<4;i++)setTimeout(()=>{if(AR.boss===e)fx.ring(e.x,.08,e.z,i%2?0xb8a0ff:0xfff4e0,7+i*4.5,.9)},i*110);
   for(let i=0;i<(SV.fx?64:32);i++){const a=rnd(0,6.28),w=rnd(3,11);SG.add({x:e.x+Math.cos(a)*1.4,y:.3,z:e.z+Math.sin(a)*1.4,vx:Math.cos(a)*w,vy:rnd(3,9),vz:Math.sin(a)*w*.6,g:-14,dr:1.2,life:rnd(.7,1.4),s0:rnd(.1,.24),s1:0,c:CC(Math.random()<.6?0x7a58e0:0xff7a2a),k:1,scroll:0})}}
  /* a terra: le quattro punte rientrano */b.stk=1-E.inC(sat((t-q.TD-.12)/(q.RI-q.TD-.12)));if(b.stk<=0&&once('in')){e.r.ce.getWorldPosition(VSV);SG.cross(VSV.x,VSV.y,VSV.z+1.4,0xf0e8ff,5.5,.3,.2,1.2);SG.flash(VSV.x,VSV.y,VSV.z+1.2,0xb8a0ff,2.6,.25)}
  AR.dk=Math.min(.75,.3+(t-q.HO)*.12);
  const N=e.r.weyes?e.r.weyes.length:0,no=Math.min(N,Math.floor(Math.min(1,b.ieye)*N+.5));if(no>b.eyN){b.eyN=no;SND.ar('vsEye',0,no)}
  if(t<q.RI){/* 6: la camera scende di fianco, come davanti a un idolo */const k2=ss((t-q.HO)/(q.TD-q.HO)*.95);CIN.p.set(lerp(R.x*.1,R.x*.1+2.6,k2),lerp(2.3,1.1,k2),lerp(8.8,6.4,k2));CIN.l.set(e.x,lerp(HY*.86,4.9,k2),-16);CIN.f=lerp(56,58,k2)}
  else if(t<q.GZ){/* 7 */const g=ss((t-q.RI)/(q.GZ-q.RI));
   if(once('eye')){b.ceO=1;SND.ar('vsGaze',0);AR.dk=.9}
   e.r.ce.getWorldPosition(VSV);VSP.set(R.x*.1+2.6,1.1,6.4);VSL.set(e.x,4.9,-16);
   CIN.p.set(lerp(VSP.x,VSV.x,g*.85),lerp(VSP.y,VSV.y-.25,g),lerp(VSP.z,VSV.z+5.4,g));CIN.l.set(lerp(VSL.x,VSV.x,g),lerp(VSL.y,VSV.y,g),lerp(VSL.z,VSV.z,g));CIN.f=lerp(58,36,g);trauma=Math.max(trauma,.05+g*.05)}
  else{/* 8 */const g=ss(Math.min(1,(t-q.GZ)/.9));
   if(once('card')){cinCard(e,true);SND.ar('vsName',0);setTimeout(()=>{if(AR.boss===e)SND.ar('bossRoar',0)},420);shake(.35);AR.dk=1}
   e.r.ce.getWorldPosition(VSV);CIN.p.set(lerp(VSV.x,R.x*.1,g),lerp(VSV.y-.25,2.1,g),lerp(VSV.z+5.4,7.6,g));CIN.l.set(lerp(VSV.x,e.x,g),lerp(VSV.y,4.4,g),-16);CIN.f=lerp(36,60,g);
   if(t>=q.CD){cinCard(e,false);vsIntroEnd(e)}}}
 return 0}
function vsIntroEnd(e){const b=e.bs;b.sf=0;b.ice=b.iwd=1;for(const g of e.r.rg){g.out=0;g.hs=1}b.st='idle';e.inv=false;b.cd=1.2;b.iy=0;b.isc=1;b.ilift=0;b.ceO=0;b.istar=0;CIN.k=0;CIN.lk=0;AR.dk=null;if(!dying)timeScale=1;cinOn(false);bhArm(.3);b.cd=Math.max(b.cd,bhDur(b.imp)+.3);SV.vsN=(SV.vsN||0)+1;save();
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},600)}
/* IL RISVEGLIO — ingresso di Fameterna (Robigo), senza testo. Orologio proprio b.ct in tempo reale; il mondo non rallenta, ma il rover non spara (AR.cin) ed e' invulnerabile.
   0 TREMORE: bande che si chiudono; camera bassa dietro il rover. Tre colpi sotto la sabbia, sempre piu' vicini: il suolo sobbalza, i sassi saltano.
   1 LA SCIA: stacco su una gru alta. Una gobba di sabbia arriva da lontano, gira attorno al rover come uno squalo (passa a un soffio, sabbia addosso) e va al centro dell'arena.
   2 SILENZIO: stacco a filo di sabbia. La gobba si ferma e si gonfia in una duna; silenzio totale, solo sabbia che scivola e due tonfi di pietra con un bagliore rosso sotto la sabbia.
   3 ERUZIONE: la duna esplode, il verme sale di colpo e la camera alza gli occhi e arretra per contenerlo; piovono massi.
   4 LA BOCCA: la testa si abbassa verso il rover, i quattro occhi si aprono uno alla volta, le zanne macinano sempre piu' in fretta; la camera stringe sulla bocca.
   5 RUGGITO: la testa scatta in avanti, onda di sabbia, la camera torna in gioco e si accende la barra della vita.
   Completo la prima volta e nelle Ascese; breve (senza il giro attorno al rover) negli altri giri, e lo si puo' saltare con un tocco (salta alla duna che esplode). */
const WFQ={full:{TR:1.65,SC:4.1,SI:5.35,ER:6.4,DR:7.95,RO:9.3},short:{TR:.55,SC:1.85,SI:2.3,ER:3.1,DR:3.8,RO:4.95}};
const WFV=new THREE.Vector3(),WFA=new THREE.Vector3(),WFS=[0xc47a40,0xa8622f,0x8a5a3a,0x6b4428],WFM=[0x54402f,0x33241b,0x806246,0xc8ac84];
const wfCR=(p0,p1,p2,p3,s)=>.5*(2*p1+(-p0+p2)*s+(2*p0-5*p1+4*p2-p3)*s*s+(-p0+3*p1-3*p2+p3)*s*s*s);
function wfPath(q,u,o){const P=q.P,Tm=q.Tm,n=P.length;let i=0;while(i<n-2&&u>Tm[i+1])i++;const s=clamp((u-Tm[i])/(Tm[i+1]-Tm[i]),0,1),a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)];
 return o.set(wfCR(a[0],b[0],c[0],d[0],s),0,wfCR(a[1],b[1],c[1],d[1],s))}
/* richiesta utente: l'ingresso del primo boss della corsa e del boss asceso non si salta */
const bsNoSkip=()=>!(run&&run.boss>0)||impCyc();
function wfTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip())return;const b=e.bs;if(b.ct<b.iq.SI-.05){b.ct=b.iq.SI-.03;b.skip=1}}
function wfIntroStart(e){const b=e.bs,full=!SV.wfN||!!b.imp,q=Object.assign({full,s:{}},full?WFQ.full:WFQ.short),sx=R.x>.3?-1:R.x<-.3?1:(Math.random()<.5?-1:1),rx=clamp(R.x,-3.2,3.2),cx=x=>clamp(x,-4.2,4.2);
 q.P=(full?[[sx*3.6,-66],[sx*3.1,-26],[rx+sx*2.5,-3.2],[rx+sx*1.2,2.3],[rx-sx*1.9,-1.1],[-sx*2.2,-9],[0,-16]]:[[sx*2.8,-64],[sx*2,-36],[-sx*.7,-22],[0,-16]]).map(p=>[cx(p[0]),p[1]]);
 q.Tm=full?[0,.55,1.02,1.4,1.74,2.12,2.45]:[0,.5,.95,1.3];
 b.iq=q;b.sx=sx;b.ct=0;b.ivis=0;b.idv=1;b.isw=1;b.irear=0;b.ilg=0;b.idr=0;b.eyN=0;b.icore=0;b.gT=0;b.mo=null;b.skip=0;
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 SND.ar('wfRumble',0,q.TR+.6);if(!full)window.addEventListener('pointerdown',wfTap)}
function wfIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;if(window.__wfT!=null)b.ct=window.__wfT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 if(t<q.TR){/* 0 TREMORE */CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.75);
  CIN.p.set(R.x*.4,2.2,7.6);CIN.l.set(R.x*.15,.7,-14);CIN.f=56;
  const TH=q.full?[.3,.84,1.3]:[.22];for(let i=0;i<TH.length;i++)if(t>=TH[i]&&once('th'+i)){const k=q.full?(i+1)/TH.length:.8,z=q.full?-34+i*8:-20;
   SND.ar('wfThud',0,k);trauma=Math.max(trauma,.16+k*.24);HAPT.play([Math.round(16+k*34)]);
   fx.smoke(rnd(-1.5,1.5),.2,z,PL.dust,Math.round(4+k*8),1.1+k*.8,{vy:rnd(1,2.5),scroll:0});fx.ring(0,.05,z,0xc47a40,2+k*3,.6);
   fx.debris(R.x,.05,-2,WFS,Math.round(6+k*10),1.4,.05,{scroll:0});fx.debris(rnd(-2,2),.05,z+4,WFS,Math.round(4+k*8),2,.08,{scroll:0})}}
 else if(t<q.SC){/* 1 LA SCIA: la gobba gira attorno al rover come uno squalo */const u=t-q.TR;
  if(once('sc')){CIN.cut=1;b.mo=get('wmnd',wmMk);b.mo.scale.setScalar(1.55);wfPath(q,0,WFA);b.mpx=WFA.x;b.mpz=WFA.z-1;b.clx=WFA.x;b.clz=WFA.z;SND.ar('wfSurge',0)}
  wfPath(q,u,WFA);const vx=WFA.x-b.mpx,vz=WFA.z-b.mpz,sp=Math.hypot(vx,vz)/Math.max(1e-3,rd);b.mpx=WFA.x;b.mpz=WFA.z;
  const m=b.mo;if(m){m.position.set(WFA.x+Math.sin(t*19)*.04,.04,WFA.z);if(sp>.5)m.rotation.y=Math.atan2(vx,vz);wmPose(m,t,1,rd)}
  const dR=Math.hypot(WFA.x-R.x,WFA.z),k=clamp(1-dR/26,.12,1);
  if(Math.random()<rd*(14+sp*.3))fx.smoke(WFA.x+rnd(-.7,.7),.15,WFA.z+rnd(-.5,.5),0x8a5a3a,1,.32+k*.2,{vx:-vx/rd*.12+rnd(-.8,.8),vy:rnd(.6,1.6),vz:-vz/rd*.12+rnd(-.4,.4),life:.6,scroll:0});
  if(Math.random()<rd*14*k)fx.debris(WFA.x,.1,WFA.z,WFS,2,2.2,.06,{scroll:0});
  b.gT-=rd;if(b.gT<=0){b.gT=.08;SND.ar('wfGrind',clamp((WFA.x-R.x)/5,-1,1),k)}
  if(dR<3.4&&once('pass')){SND.ar('wfPass',clamp((WFA.x-R.x)/3,-1,1));trauma=Math.max(trauma,.5);HAPT.play([24,30,50]);fx.debris(R.x,.3,.2,WFS,14,3.5,.05,{scroll:0});for(let i=0;i<5;i++)fx.smoke(R.x+rnd(-1,1),.3,rnd(-.5,1.5),0x8a5a3a,1,.45,{vx:(R.x-WFA.x)*1.5,vy:rnd(.6,1.4),life:.7,scroll:0})}
  trauma=Math.max(trauma,.04+.22*(1-Math.min(1,dR/9)));
  b.clx=damp(b.clx,WFA.x,3.5,rd);b.clz=damp(b.clz,WFA.z,3.5,rd);CIN.k=1;CIN.lk=.35;
  CIN.p.set(R.x*.3-b.sx*1.7,q.full?6.6:5.2,q.full?8.8:7.6);CIN.l.set(b.clx*.85,.2,Math.min(b.clz,-1.5)*.92);CIN.f=q.full?60:57}
 else if(t<q.SI){/* 2 SILENZIO: la gobba si ferma e si gonfia in una duna; due tonfi sotto la sabbia */const u=(t-q.SC)/(q.SI-q.SC);
  if(once('si')){if(b.mo){put('wmnd',b.mo);b.mo=null}b.ivis=1;b.isw=0;CIN.cut=1;AR.mk=0;SND.ar('wfSettle',0);fx.smoke(0,.3,-16,PL.dust,b.skip?4:10,1.2,{vy:rnd(.4,1.2),scroll:0});fx.debris(0,.4,-16,WFS,8,1.6,.07,{scroll:0})}
  b.isw=E.outB(Math.min(1,u*2.4));
  /* a ogni tonfo la bocca buca la duna per un attimo e ricade sotto */{let pk=0;for(const c of(q.full?[.42,.74]:[.35])){const v=(u-c)*(q.SI-q.SC)/.32;if(v>0&&v<1)pk=Math.max(pk,Math.sin(v*Math.PI)*(1-v*.3))}b.idv=1-.46*pk;b.idr=pk>0?6:0;b.eyN=pk>.6?1:0;if(pk>.2&&Math.random()<rd*40)fx.debris(rnd(-.6,.6),.7,-16+rnd(-.5,.5),WFS,1,2.4,.05,{scroll:0})}
  if(Math.random()<rd*7){const a=rnd(0,6.28);fx.debris(Math.cos(a)*2.3,.5,-16+Math.sin(a)*1.6,WFS,1,.6,.045,{scroll:0})}
  if(q.full){for(const[k,i]of[[.42,0],[.74,1]])if(u>k&&once('clk'+i)){SND.ar('wfClank',0,i);trauma=Math.max(trauma,.05+i*.04);SG.add({x:rnd(-.4,.4),y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.6,s0:.9+i*.35,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0});fx.debris(0,.9,-16,WFS,3+i*3,1,.05,{scroll:0})}}
  else if(u>.35&&once('clk0')){SND.ar('wfClank',0,1);SG.add({x:0,y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.5,s0:1,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(3.5,2.5,u),lerp(3.4,2.5,u),lerp(-8.2,-10.4,u));CIN.l.set(0,.3,-16);CIN.f=lerp(44,40,u)}
 else if(t<q.ER){/* 3 ERUZIONE */const u=(t-q.SI)/(q.ER-q.SI),col=imp?0x8a0010:0xff6a00;
  if(once('er')){b.ivis=1;b.eyN=0;b.isw=1;AR.mk=0;explode(0,.9,-15.2,col,2.6,{m:'sabbia',debris:WFM});fx.debris(0,.5,-16,WFS,SV.fx?44:22,9,.15,{scroll:0});fx.debris(0,1.2,-16,WFM,10,7,.14,{scroll:0});
   for(let i=0;i<16;i++)fx.smoke(rnd(-2.6,2.6),rnd(.3,2.5),-16+rnd(-1.6,1.6),PL.dust,1,1.6,{vy:rnd(1.5,5),life:rnd(1,1.6),scroll:0});
   fx.ring(0,.06,-16,imp?0x8a0010:0xffb000,9,.7);fx.ring(0,.06,-16,0xc47a40,13,1);flashScreen(imp?'#5a0008':'#ffb060',.5,.35);
   shake(1);fovKick=8;trauma=Math.max(trauma,.9);HAPT.play([70,30,90,40,30]);SND.ar('wfErupt',0)}
  const v=Math.min(1,u/.36);b.idv=1-E.outB(v);b.irear=-.26*(1-ss((u-.45)/.55)*.5);b.icore=.3*v;b.idr=lerp(0,3,v);
  if(Math.random()<rd*26){r.head.getWorldPosition(WFV);fx.smoke(WFV.x+rnd(-1.4,1.4),WFV.y-rnd(0,2.5),WFV.z+rnd(-.4,.6),PL.dust,1,.55,{vy:-1.6,life:.8,scroll:0})}
  r.head.getWorldPosition(WFV);const g=ss(Math.min(1,u/.7));CIN.k=1;CIN.lk=.75;
  CIN.p.set(lerp(2.5,2.8,g),lerp(2.5,1.5,g),lerp(-10.4,-4.2,g));CIN.l.set(lerp(0,WFV.x,g),lerp(.3,WFV.y*.86,ss(Math.min(1,u/.28))),lerp(-16,WFV.z,g));CIN.f=lerp(40,57,g)}
 else if(t<q.DR){/* 4 LA BOCCA: la testa si abbassa, gli occhi si aprono, le zanne macinano */const u=(t-q.ER)/(q.DR-q.ER);
  if(once('dr')){SND.ar('wfDrill',0,q.DR-q.ER+.5);b.cp=CIN.p.clone();b.cl=CIN.l.clone()}
  b.idv=0;b.irear=lerp(-.13,.12,ss(u*1.4));b.idr=3+22*u*u;b.icore=.3+.7*u;
  const n=Math.min(4,Math.floor(u/.6*4+.001));if(n>b.eyN){b.eyN=n;SND.ar('wfEye',0,n)}
  r.head.getWorldPosition(WFV);
  if(u>.3&&once('vent')){SND.ar('wfVent',0);for(const i of[2,4]){r.segs[i].getWorldPosition(WFA);for(let j=0;j<5;j++)fx.smoke(WFA.x+.6,WFA.y+.5,WFA.z-.8,0xc47a40,1,.5,{vx:rnd(1,2.5),vy:rnd(.5,1.5),vz:-rnd(.5,1.5),life:.7,scroll:0})}}
  if(b.idr>9&&Math.random()<rd*b.idr*1.2){r.cut.getWorldPosition(WFA);fx.spark(WFA.x+rnd(-1.4,1.4),WFA.y+rnd(-.3,.3),WFA.z+rnd(0,.8),0xffb000,3,5,{scroll:0})}
  trauma=Math.max(trauma,.05+u*.14);
  const g=ss(u);CIN.k=1;CIN.lk=.6;CIN.p.set(lerp(b.cp.x,WFV.x+.5,g),lerp(b.cp.y,WFV.y-.9,g),lerp(b.cp.z,WFV.z+(q.full?7:8),g));CIN.l.set(lerp(b.cl.x,WFV.x,g),lerp(b.cl.y,WFV.y+.1,g),lerp(b.cl.z,WFV.z,g));CIN.f=lerp(57,q.full?40:46,g)}
 else{/* 5 RUGGITO: la testa scatta in avanti, onda di sabbia, si torna a giocare */const u=(t-q.DR)/(q.RO-q.DR);
  if(once('ro')){SND.ar('bossRoar',0);SND.ar('wfRoar',0);shake(.6);fovKick=6;HAPT.play([40,20,80]);fx.ring(0,.06,-14.5,imp?0x8a0010:0xffb000,10,.8);fx.ring(0,.06,-14.5,0xc47a40,15,1.1);
   for(let i=0;i<(SV.fx?26:13);i++)fx.smoke(rnd(-4.2,4.2),.3,-13+rnd(-1,1),PL.dust,1,1.4,{vx:rnd(-1,1),vy:rnd(.3,1.2),vz:rnd(9,15),drag:1.6,life:1.1,scroll:0});
   r.head.getWorldPosition(WFV);fx.flash(WFV.x,WFV.y,WFV.z+.8,imp?0x8a0010:0xff6a00,4,.3)}
  b.idv=0;b.ilg=Math.sin(Math.min(1,u/.4)*Math.PI);b.irear=.12;b.idr=25;b.icore=1;AR.mk=Math.min(1,Math.max(0,u-.1)*1.8);
  if(Math.random()<rd*20){r.cut.getWorldPosition(WFA);fx.spark(WFA.x+rnd(-1.4,1.4),WFA.y,WFA.z+.5,0xffb000,2,5,{scroll:0})}
  CIN.p.z+=b.ilg*rd*6;CIN.k=1-ss(Math.min(1,Math.max(0,u-.18)/.82));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.RO)wfIntroEnd(e)}
 return 0}
function wfIntroEnd(e){const b=e.bs;b.st='idle';e.inv=false;b.idv=0;b.irear=0;b.ilg=0;b.ivis=1;b.isw=1;b.eyN=4;b.icore=1;if(b.mo){put('wmnd',b.mo);b.mo=null}e.m.visible=true;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',wfTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.wfN=(SV.wfN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* IL CANTO DEL GHIACCIO — ingresso di Candore (Manes), senza testo. Tono sacro e solenne; orologio proprio b.ct in tempo reale.
   0 QUIETE: bande, il vento cade; la neve rallenta e resta sospesa nell'aria (il freddo ferma tutto). Camera bassa dietro il rover.
   1 IL RICHIAMO: la neve si avvita in un vortice che converge sopra il centro dell'arena, campanelle che salgono e un coro che si gonfia; gru lenta che sale e scopre l'arena.
   2 CRISTALLIZZAZIONE: stacco su un'orbita di tre quarti. Le schegge della base salgono dal ghiaccio, i 12 petali arrivano in volo uno alla volta (prima la corona di sotto, poi quella di sopra) e si incastrano, ognuno con la sua nota; per ultima scende l'aureola come una corona.
   3 SILENZIO: il cristallo chiuso e spento sospeso nel vuoto, inquadratura frontale; un solo battito di luce dentro.
   4 L'APERTURA: il loto si apre, il nucleo si accende, lampo freddo, anelli di brina, la base gira; inquadratura dal basso come davanti a un altare.
   5 IL CANTO: il cristallo si richiude mentre un'onda di gelo corre verso il rover, la camera torna in gioco, barra della vita.
   Completo la prima volta (SV.niN) e nelle Ascese; breve negli altri giri (un tocco salta al silenzio). */
const NIQ={full:{QU:1.6,RI:3.9,CR:6.5,SI:7.3,AP:8.9,CA:10.2},short:{QU:.5,RI:1.5,CR:2.85,SI:3.2,AP:4.1,CA:5.2}};
const NIO=[1,3,5,7,9,11,0,2,4,6,8,10];
function niTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==1)return;const b=e.bs;if(b.ct<b.iq.CR-.05){b.ct=b.iq.CR+.01;b.skip=1}}
function niIntroStart(e){const b=e.bs,full=!SV.niN||!!b.imp,q=Object.assign({full,s:{}},full?NIQ.full:NIQ.short);
 b.iq=q;b.ct=0;b.ivis=0;b.iop=0;b.icore=0;b.ich=0;b.ibase=0;b.iorb=0;b.ispin=.3;b.ibob=1;b.lockN=0;b.skip=0;b.cy=2.6*1.45;
 const st=q.full?.11:.055,D=q.full?.42:.26,t0=q.RI+(q.full?.3:.15);b.pa=[];NIO.forEach((k,n)=>{b.pa[k]={t0:t0+n*st,d:D,x:rnd(3.5,5.5),y:e.r.pet[k].s*rnd(1.5,3.5),z:rnd(-2,2),rx:rnd(-4,4),ry:rnd(-4,4),rz:rnd(-4,4)}});
 b.tc=t0+11*st+D+.08;e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',niTap)}
function niIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),imp=!!b.imp,col=imp?0x8a0010:0x9ff3ff,CY=b.cy;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;if(window.__niT!=null)b.ct=window.__niT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 if(t<q.QU){/* 0 QUIETE: la neve si ferma a mezz'aria */const u=t/q.QU;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.8);
  CIN.p.set(R.x*.4,2,7.4);CIN.l.set(R.x*.15,1.7,-14);CIN.f=56;
  if(u<.6&&Math.random()<rd*(SV.fx?110:55))SG.add({x:R.x+rnd(-6,6),y:rnd(.6,6.5),z:rnd(-20,4),vx:rnd(-.4,.4),vy:rnd(-1.6,-.7),vz:rnd(-.2,.2),drag:2.4,life:rnd(2.6,4),s0:rnd(.04,.08),s1:rnd(.03,.06),c:CC(0xeaf6ff),k:.8,scroll:0});
  if(u>.5&&once('fz'))SND.ar('niFreeze',0)}
 else if(t<q.RI){/* 1 IL RICHIAMO: vortice di neve verso il centro dell'arena */const u=(t-q.QU)/(q.RI-q.QU),g=ss(u);
  if(once('ri'))SND.ar('niCall',0,q.RI-q.QU+.5);
  const n=rd*(45+150*u)*(SV.fx?1:.5);for(let i=0;i<n||Math.random()<n-i;i++){if(i>=n)break;const a=rnd(0,6.28),rr=lerp(7.5,2.4,u)*rnd(.55,1),y=CY+rnd(-3,3)*(1-u*.6),x=Math.cos(a)*rr,z=-16+Math.sin(a)*rr*.8,L=rnd(.45,.75);
   SG.add({x,y,z,vx:-x/L*.9-Math.sin(a)*rr*1.6,vy:(CY-y)/L*.9,vz:(-16-z)/L*.9+Math.cos(a)*rr*1.3,life:L,s0:rnd(.09,.17),s1:.03,c:CC(Math.random()<.72?0xdff6ff:col),k:1,scroll:0})}
  b.gT=(b.gT||0)-rd;if(b.gT<=0){b.gT=.06;SG.add({x:0,y:CY,z:-16,life:.14,s0:.2+u*1.1,s1:.15+u*.9,c:CC(0xdff6ff),k:.4+u*.45,scroll:0})}
  CIN.k=1;CIN.lk=.5;CIN.p.set(lerp(R.x*.4,-2.4,g),lerp(2,6.2,g),lerp(7.4,3.2,g));CIN.l.set(lerp(R.x*.15,0,g),lerp(1.7,CY,g),lerp(-14,-16,g));CIN.f=lerp(56,50,g)}
 else if(t<q.CR){/* 2 CRISTALLIZZAZIONE */const u=(t-q.RI)/(q.CR-q.RI);
  if(once('cr')){CIN.cut=1;b.ivis=1;b.ich=.02;flashScreen('#dff6ff',.3,.25);SND.ar('niForm',0);SND.ar('niBase',0)}
  b.ibase=E.outB(Math.min(1,(t-q.RI)/.45));b.ispin=lerp(.9,.35,u);
  let n=0;for(const a of b.pa)if(t>=a.t0+a.d)n++;while(b.lockN<n){SND.ar('niShard',0,b.lockN);b.lockN++;SG.add({x:rnd(-.3,.3),y:CY+rnd(-.8,.8),z:-15.6,life:.22,s0:.9,s1:.2,c:CC(0xffffff),k:1,scroll:0});trauma=Math.max(trauma,.04)}
  if(t>b.tc){if(once('crown')){SND.ar('niCrown',0);fx.ring(0,.06,-16,0xdff6ff,6,.6)}b.iorb=E.outB(Math.min(1,(t-b.tc)/.42))}
  if(Math.random()<rd*30)SG.add({x:rnd(-2,2),y:CY+rnd(-2,2),z:-16+rnd(-1.5,1.5),vy:.3,life:.5,s0:.06,s1:0,c:CC(0xdff6ff),k:.9,scroll:0});
  const ang=lerp(-.6,-.14,ss(u)),rr=lerp(14,12.8,u);CIN.k=1;CIN.lk=1;CIN.p.set(Math.sin(ang)*rr,lerp(4.8,4.3,u),-16+Math.cos(ang)*rr);CIN.l.set(0,CY+.2,-16);CIN.f=46}
 else if(t<q.SI){/* 3 SILENZIO: il cristallo chiuso e spento; un battito di luce */const u=(t-q.CR)/(q.SI-q.CR);
  if(once('si')){CIN.cut=1;AR.mk=0;b.ivis=1;b.ibase=1;b.iorb=1;b.lockN=12}
  b.ispin=damp(b.ispin,.12,3,rd);const hb=q.CR+(q.SI-q.CR)*.45,pk=t>hb?Math.exp(-(t-hb)*6):0;if(t>hb&&once('hb'))SND.ar('niPulse',0);b.ich=.03+pk*.75;b.icore=pk*.5;
  CIN.k=1;CIN.lk=1;CIN.p.set(0,lerp(3.6,3.8,u),lerp(-4.4,-5.3,u));CIN.l.set(0,CY+.1,-16);CIN.f=44}
 else if(t<q.AP){/* 4 L'APERTURA: il loto si apre, il nucleo si accende */const u=(t-q.SI)/(q.AP-q.SI),g=ss(u);
  if(once('ap')){SND.ar('niOpen',0);flashScreen(imp?'#5a0008':'#dff6ff',.45,.4);shake(.45);fovKick=6;trauma=Math.max(trauma,.45);HAPT.play([40,30,60]);
   fx.ring(0,.06,-16,0xdff6ff,9,.9);fx.ring(0,.06,-16,col,13,1.2);for(let i=0;i<(SV.fx?56:28);i++){const a=rnd(0,6.28),v=rnd(4,10),el=rnd(-.6,.6);SG.add({x:0,y:CY,z:-16,vx:Math.cos(a)*v,vy:el*v,vz:Math.sin(a)*v*.7,drag:1.4,life:rnd(.7,1.3),s0:rnd(.08,.16),s1:0,c:CC(Math.random()<.6?0xdff6ff:col),k:1.1,scroll:0})}}
  b.iop=ss(Math.min(1,u/.55));b.icore=Math.min(1,u*2.5);b.ich=.05+.85*Math.min(1,u*2);b.ispin=lerp(.12,2.2,g);
  if(Math.random()<rd*36){const a=rnd(0,6.28);SG.add({x:Math.cos(a)*.6,y:CY+rnd(-.4,.4),z:-16+Math.sin(a)*.6,vx:Math.cos(a)*3,vy:rnd(-1,1),vz:Math.sin(a)*2,drag:1,life:.7,s0:.1,s1:0,c:CC(0xdff6ff),k:1,scroll:0})}
  CIN.k=1;CIN.lk=.8;CIN.p.set(lerp(0,2.6,g),lerp(3.8,.9,g),lerp(-5.3,-3.6,g));CIN.l.set(0,lerp(CY+.1,CY+1.1,g),-16);CIN.f=lerp(44,58,g);trauma=Math.max(trauma,.04*(1-u))}
 else{/* 5 IL CANTO: si richiude, onda di gelo, si torna a giocare */const u=(t-q.AP)/(q.CA-q.AP);
  if(once('ca')){SND.ar('niHymn',0);SND.ar('bossRoar',0);shake(.4);fovKick=4;HAPT.play([30,20,60]);fx.ring(0,.06,-15,0xffffff,14,1);fx.ring(0,.06,-15,col,10,.8);flashScreen('#eaf6ff',.25,.3);
   for(let i=0;i<(SV.fx?26:13);i++)fx.smoke(rnd(-4.2,4.2),.3,-14+rnd(-1,1),0xeaf6ff,1,1.2,{vx:rnd(-1,1),vy:rnd(.3,1),vz:rnd(9,14),drag:1.6,life:1,scroll:0})}
  b.iop=1-ss(Math.max(0,(u-.3)/.6));b.ispin=damp(b.ispin,.45,2,rd);b.ich=.04+b.iop*.8;b.icore=.25+.95*b.iop;AR.mk=Math.min(1,Math.max(0,u-.1)*1.8);
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.2)/.8));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.CA)niIntroEnd(e)}
 return 0}
function niIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';e.inv=false;b.ivis=1;e.m.visible=true;for(const q of r.pet)q.p.scale.setScalar(1);r.orb.scale.setScalar(1);r.base.scale.setScalar(1);r.op=0;b.pa=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',niTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.niN=(SV.niN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* IL RITO DELLA PALUDE — ingresso della Dilago (Persona), senza testo. Tono rituale, tribale; orologio proprio b.ct in tempo reale.
   0 LA GIUNGLA TACE: bande; dagli alberi si alzano in volo gli uccelli, gridano e spariscono, poi silenzio. Camera bassa dietro il rover.
   1 I TAMBURI: stacco su un campo alto. Tamburi rituali sempre piu' in fretta: a ogni colpo una frusta di liana sfonda la palude e si drizza verso il cielo.
   2 LA DANZA: stacco basso tra le liane, che ondeggiano tutte insieme come in una danza; la palude ribolle, un sonaglio di semi.
   3 L'EMERSIONE: il mantello di foglie sale dall'acqua grondando, con un richiamo di conchiglia; la camera alza lo sguardo.
   4 L'OCCHIO: carrello sull'occhio chiuso, le palpebre di foglia si aprono sulla fessura gialla, fischio della morte.
   5 IL GRIDO: il mantello si gonfia, il sifone sputa spore, le liane si abbattono sulla palude una dopo l'altra, onda d'acqua, si torna a giocare.
   Completo la prima volta (SV.vrN) e nelle Ascese; breve negli altri giri (un tocco salta all'emersione). */
const VRQ={full:{GT:1.6,TA:4.3,AT:5.3,EM:6.7,OC:7.9,GR:9.3},short:{GT:.45,TA:1.75,AT:2.05,EM:3.0,OC:3.55,GR:4.85}};
const VRV=new THREE.Vector3(),VRO=[0,4,2,6,1,5,3,7];
function vrTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==2)return;const b=e.bs;if(b.ct<b.iq.AT-.05){b.ct=b.iq.AT+.01;b.skip=1}}
function vrIntroStart(e){const b=e.bs,full=!SV.vrN||!!b.imp,q=Object.assign({full,s:{}},full?VRQ.full:VRQ.short);
 b.iq=q;b.ct=0;b.ivis=0;b.ibow=0;b.idep=4.6;b.ilid=0;b.iinf=0;b.iup=1;b.skip=0;b.beatN=0;
 /* colpi di tamburo che accelerano: a ogni colpo sale una liana */const n=8,T0=q.GT+(q.full?.25:.1),T1=q.TA-(q.full?.35:.15);b.tb=[];let w=0;for(let i=0;i<n;i++)w+=1/(1+i*.22);let acc=T0;for(let i=0;i<n;i++){b.tb.push(acc);acc+=(T1-T0)/w/(1+i*.22)}
 b.ta=[];VRO.forEach((k,i)=>{b.ta[k]={t0:b.tb[i],d:q.full?.42:.3,sl:q.OC+(q.full?.3:.15)+i*(q.full?.075:.05)}});
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',vrTap)}
function vrIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;if(window.__vrT!=null)b.ct=window.__vrT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const sap=imp?0x8a0010:0xd8ff3c;
 /* colpi di tamburo: una liana sfonda la palude */while(b.beatN<8&&t>=b.tb[b.beatN]){const i=b.beatN++;b.ivis=1;SND.ar('vrDrum',0,i);trauma=Math.max(trauma,.1+i*.025);
  const k=VRO[i],a=r.ten[k].a+e.t*.12,x=Math.sin(a)*6.4,z=-16+Math.cos(a)*6;fx.smoke(x,.2,z,0x4a1236,6,.9,{vy:rnd(1.5,3.5),life:.8,scroll:0});
  for(let j=0;j<(SV.fx?14:7);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:z+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(4,8),vz:rnd(-2,2),g:-16,life:rnd(.5,.8),s0:rnd(.05,.1),s1:0,c:CC(Math.random()<.5?sap:0xff3cac),k:.9,scroll:0});fx.ring(x,.05,z,0xff3cac,2.2,.5)}
 if(t<q.GT){/* 0 LA GIUNGLA TACE */CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
  CIN.p.set(R.x*.4,1.9,7.4);CIN.l.set(R.x*.15,2.6,-14);CIN.f=58;
  if(t>.2&&once('birds')){SND.ar('vrHush',0);for(let i=0;i<(SV.fx?44:22);i++){const sd=Math.random()<.5?-1:1;fx.debris(sd*rnd(3.4,6),rnd(2.4,5),rnd(-30,-9),[0x6a8a2a,0x9fe060,0x3c9a2a],1,3,.17,{g:-3.5,vx:sd*rnd(1,3),vr:rnd(-20,20),life:rnd(1.4,2),bounce:0,scroll:0,sq:[1.8,.25,.7]})}
   for(let i=0;i<(SV.fx?60:30);i++){const sd=Math.random()<.5?-1:1;SG.add({x:sd*rnd(3.2,6),y:rnd(1,4.5),z:rnd(-30,-8),vx:sd*rnd(1.5,4),vy:rnd(.8,2.6),vz:rnd(-1.5,1.5),drag:.4,life:rnd(1.2,2),s0:rnd(.1,.17),s1:0,c:CC(Math.random()<.7?0xd8ff3c:0xff3cac),k:1,scroll:0})}}}
 else if(t<q.TA){/* 1 I TAMBURI: campo alto sull'arena, le liane sfondano la palude a tempo */const u=(t-q.GT)/(q.TA-q.GT);
  if(once('ta')){CIN.cut=1;AR.mk=0}
  CIN.k=1;CIN.lk=.6;CIN.p.set(lerp(-3.2,-1.6,u),lerp(7.6,6.6,u),lerp(2,-.2,u));CIN.l.set(0,lerp(.8,1.6,u),-16);CIN.f=54}
 else if(t<q.AT){/* 2 LA DANZA: stacco basso tra le liane */const u=(t-q.TA)/(q.AT-q.TA);
  if(once('at')){CIN.cut=1;SND.ar('vrBubble',0);SND.ar('vrRattle',0);b.ivis=1;b.beatN=8}
  if(Math.random()<rd*18)SG.add({x:rnd(-1.6,1.6),y:.15,z:-16+rnd(-1.4,1.4),vy:rnd(.4,1),life:.4,s0:.08,s1:.14,c:CC(0x6a8a2a),k:.35,scroll:0});
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(2.6,1.9,u),lerp(1.1,.85,u),lerp(-5.8,-7.4,u));CIN.l.set(0,1.3,-16);CIN.f=52}
 else if(t<q.EM){/* 3 L'EMERSIONE: il mantello sale grondando */const u=(t-q.AT)/(q.EM-q.AT),g=ss(u);
  if(once('em')){SND.ar('vrRise',0,q.EM-q.AT);trauma=Math.max(trauma,.25);b.ivis=1;b.beatN=8}
  b.idep=4.6*(1-(u<.35?u*.25/.35:.25+.75*E.outB(Math.min(1,(u-.35)/.65))));
  if(Math.random()<rd*40){r.mant.getWorldPosition(VRV);const a=rnd(0,6.28);SG.add({x:Math.cos(a)*1.7,y:Math.max(.3,VRV.y+rnd(.5,3)),z:-16+Math.sin(a)*1.6,vx:Math.cos(a)*.6,vy:-rnd(1,3),vz:Math.sin(a)*.5,g:-10,life:.6,s0:.07,s1:0,c:CC(0x9fe060),k:.8,scroll:0})}
  if(Math.random()<rd*14)fx.smoke(rnd(-2,2),.2,-16+rnd(-1.5,1.5),0x3a5a1a,1,1,{vy:rnd(1,2),life:.7,scroll:0});
  CIN.k=1;CIN.lk=.85;CIN.p.set(lerp(1.9,2.4,g),lerp(.85,1.05,g),lerp(-7.4,-5.2,g));CIN.l.set(0,lerp(1.3,3.3,g),-16);CIN.f=lerp(52,58,g)}
 else if(t<q.OC){/* 4 L'OCCHIO: le palpebre di foglia si aprono */const u=(t-q.EM)/(q.OC-q.EM),g=ss(u);
  if(once('oc')){SND.ar('vrEye',0);b.idep=0;b.cp=CIN.p.clone();b.cl=CIN.l.clone()}
  b.idep=0;b.ibow=ss(Math.min(1,u/.4));b.ilid=ss(Math.max(0,(u-.3)/.55));if(u>.08&&once('bow'))SND.ar('vrBow',0);r.eye.getWorldPosition(VRV);
  CIN.k=1;CIN.lk=.7;CIN.p.set(lerp(b.cp.x,VRV.x+.3,g),lerp(b.cp.y,VRV.y+.1,g),lerp(b.cp.z,VRV.z+6.2,g));CIN.l.set(lerp(b.cl.x,VRV.x,g),lerp(b.cl.y,VRV.y-.15,g),lerp(b.cl.z,VRV.z,g));CIN.f=lerp(58,40,g);trauma=Math.max(trauma,.03)}
 else{/* 5 IL GRIDO: si gonfia, spore, le liane si abbattono, onda d'acqua */const u=(t-q.OC)/(q.GR-q.OC);
  if(once('gr')){SND.ar('vrScream',0);SND.ar('bossRoar',0);shake(.5);fovKick=5;HAPT.play([40,20,70])}
  b.idep=0;b.ilid=1;b.iinf=Math.sin(Math.min(1,u/.55)*Math.PI);
  if(u<.5&&Math.random()<rd*60){r.siph.getWorldPosition(VRV);SG.add({x:VRV.x,y:VRV.y,z:VRV.z,vx:rnd(.5,2.5),vy:rnd(5,9),vz:rnd(-1,1.5),g:-7,drag:.6,life:rnd(.9,1.4),s0:rnd(.08,.16),s1:.04,c:CC(Math.random()<.6?0xff3cac:sap),k:1,scroll:0})}
  for(let i=0;i<8;i++){const k=VRO[i],a=b.ta[k];if(t>=a.sl+.16&&!a.hit){a.hit=1;const an=r.ten[k].a,x=Math.sin(an)*4.6,z=-16+Math.cos(an)*4.4;fx.ring(x,.05,z,0x9fe060,2.2,.5);fx.smoke(x,.2,z,0x3a5a1a,4,1,{vy:rnd(1,2.5),life:.7,scroll:0});trauma=Math.max(trauma,.18)}}
  if(once('wave'))setTimeout(()=>{if(AR.boss===e){fx.ring(0,.06,-15,0x9fe060,14,1);for(let i=0;i<(SV.fx?24:12);i++)fx.smoke(rnd(-4.2,4.2),.3,-13+rnd(-1,1),0x3a5a1a,1,1.3,{vx:rnd(-1,1),vy:rnd(.3,1.2),vz:rnd(9,14),drag:1.6,life:1,scroll:0})}},420);
  AR.mk=Math.min(1,Math.max(0,u-.15)*1.8);
  if(u<.3){r.eye.getWorldPosition(VRV);CIN.p.z+=rd*4}
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.25)/.75));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.GR)vrIntroEnd(e)}
 return 0}
function vrIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';e.inv=false;b.ivis=1;e.m.visible=true;r.mant.position.y=1.15;r.mant.visible=true;b.ta=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',vrTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.vrN=(SV.vrN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* IL RISVEGLIO DI CALDERA — ingresso del drago di Favilla, senza testo. Horror: attese lunghe, scatti improvvisi, movimenti a strappi; niente voci ne' cori.
   0 IL POZZO: bande; davanti al rover si apre il pozzo di lava che ribolle. Camera bassa dietro il rover.
   1 IL BATTITO: stacco a filo della lava. Un cuore batte sotto la superficie (lub-dub), ogni battito accende il pozzo e fa sobbalzare il suolo.
   2 GLI ARTIGLI: dopo il terzo battito, una pausa... e una mano sfonda la lava; poco dopo la seconda; si abbattono sul bordo e gli artigli tamburellano.
   3 LA RISALITA: il drago si tira fuori a strappi, ali chiuse addosso, cranio che penzola con la lingua, magma che gocciola.
   4 LE ORBITE: immobile. Un'orbita sfarfalla e si accende, poi l'altra; il cranio scatta verso la camera e si piega di lato.
   5 IL GRIDO: le ali esplodono aperte, le costole si spalancano sul cuore, il cranio senza mascella urla; onda di braci.
   Completo la prima volta (SV.dsN) e nelle Ascese; breve negli altri giri (un tocco salta alla risalita). Pose in cdIntroPose (src_caldera). */
const DSQ={full:{PO:1.5,BT:3.75,MA:5.15,RS:6.95,VO:8.45,UR:10},short:{PO:.45,BT:1.25,MA:1.85,RS:3.05,VO:3.75,UR:5.3}};
const DSV=new THREE.Vector3(),DSD=5.4;let DSL=null;/* lava del pozzo durante l'ingresso: un disco luminoso, costruito una volta */
function dsLava(v,k){if(!DSL){DSL=new THREE.Mesh(GEO.cyl6,new THREE.MeshBasicMaterial({color:0x5a4ccc,fog:false,opacity:.25}));DSL.scale.set(5.8,.02,5.8);DSL.position.set(0,.2,-16);scene.add(DSL)}DSL.visible=v;if(v){DSL.material.color.setHex(AR.boss&&AR.boss.bs&&AR.boss.bs.imp?0x8a0010:0x3a2f9a).multiplyScalar(k*.8);}}
function dsTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==3)return;const b=e.bs;if(b.ct<b.iq.RS-.05){b.ct=b.iq.RS+.01;b.skip=1}}
function dsIntroStart(e){const b=e.bs,full=!SV.dsN||!!b.imp,q=Object.assign({full,s:{}},full?DSQ.full:DSQ.short);
 b.iq=q;b.ct=0;b.ipit=.001;b.idep=DSD;b.iyw=2.6;b.irl=.35;b.izi=-1;b.igo=0;b.ihy=[-4,-4];b.ihang=1;b.ihx=0;b.itz=0;b.isc=0;b.irib=0;b.iwf=1;b.isp=0;b.ihb=0;b.iey=[0,0];b.ijt=0;b.itp=0;b.icl=0;b.eyN=0;b.skip=0;b.pullN=0;cdFallEnd();Object.assign(e.r.A,cdA0());
 b.bt=q.full?[q.PO+.45,q.PO+1.25,q.PO+1.85]:[q.PO+.25];b.btN=0;
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',dsTap)}
function dsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp,lava=imp?0x8a0010:0x9a8cff,emb=imp?0xb0001a:0xd8d2ff;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;if(window.__dsT!=null)b.ct=window.__dsT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 b.ihb=Math.max(0,b.ihb-rd*3.5);dsLava(b.ipit>.05&&t<q.VO,(1+b.ihb*1.2)*Math.min(1,b.ipit)*(t<q.RS?1:Math.max(.25,1-(t-q.RS)/(q.VO-q.RS))));if(DSL&&DSL.visible)DSL.scale.set(4.6*b.ipit,.02,4.6*b.ipit);
 /* battiti del cuore sotto la lava */while(b.btN<b.bt.length&&t>=b.bt[b.btN]){const i=b.btN++;SND.ar('dsBeat',0,i);b.ihb=1;trauma=Math.max(trauma,.14+i*.06);HAPT.play([30,90,20]);
  fx.ring(0,.08,-16,lava,4+i*1.2,.5);fx.flash(0,.5,-16,lava,3+i,.3);for(let j=0;j<(SV.fx?18:9);j++)SG.add({x:rnd(-2,2),y:.2,z:-16+rnd(-1.6,1.6),vx:rnd(-1,1),vy:rnd(3,7),vz:rnd(-1,1),g:-12,life:rnd(.5,.9),s0:rnd(.05,.1),s1:0,c:CC(emb),k:1,scroll:0})}
 if(Math.random()<rd*(t<q.RS?10:4)&&b.ipit>.5)SG.add({x:rnd(-1.8,1.8),y:.12,z:-16+rnd(-1.5,1.5),vy:rnd(.3,.8),life:.4,s0:.1,s1:.25,c:CC(lava),k:.5,scroll:0});
 if(t<q.PO){/* 0 IL POZZO */CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
  CIN.p.set(R.x*.4,1.9,7.4);CIN.l.set(R.x*.15,.9,-14);CIN.f=56;
  const o=Math.min(1,Math.max(0,(t-.2)/.5));b.ipit=Math.max(.001,E.outB(o));if(t>.2&&once('pit')){SND.ar('dsBoil',0,q.UR);fx.flash(0,.4,-16,lava,4,.3);fx.smoke(0,.3,-16,0x100c22,8,1.2,{vy:rnd(1,2.5),life:1,scroll:0});trauma=Math.max(trauma,.2)}}
 else if(t<q.BT){/* 1 IL BATTITO: a filo della lava */const u=(t-q.PO)/(q.BT-q.PO);
  if(once('bt')){CIN.cut=1;AR.mk=0;b.ipit=1}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(-.8,-.5,u),lerp(5,4.5,u),lerp(-10.6,-11.3,u));CIN.l.set(0,0,-16.1);CIN.f=50}
 else if(t<q.MA){/* 2 SENZA PESO: dal pozzo salgono i rottami, lenti, uno passa davanti alla camera; dietro spuntano le velature */const u=(t-q.BT)/(q.MA-q.BT);
  if(once('up')){CIN.cut=1;SND.ar('dsPull',0,0);trauma=Math.max(trauma,.2);HAPT.play([20,60,20]);fx.ring(0,.08,-16,emb,5,.9)}
  b.ipit=1;b.izi=u*.62;b.idep=lerp(DSD,DSD-1.7,ss(u));b.iwf=1;b.isp=0;
  if(Math.random()<rd*26)SG.add({x:rnd(-2,2),y:.1,z:-16+rnd(-1.6,1.6),vx:rnd(-.2,.2),vy:rnd(1.2,2.8),vz:0,g:-.3,life:rnd(1,1.7),s0:.07,s1:0,c:CC(emb),k:1,scroll:0});if(Math.random()<rd*16)fx.smoke(rnd(-2,2),.2,-16+rnd(-1.4,1.4),0x0a0814,1,.9,{vy:rnd(1,2.4),life:1,scroll:0});
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(1.5,.9,u),lerp(.55,.8,u),lerp(-10.2,-9.6,u));CIN.l.set(0,lerp(1,3.3,ss(u)),-16);CIN.f=lerp(48,56,u)}
 else if(t<q.RS){/* 3 VA: esce di schiena, inclinato, girando piano su se' stesso. Nessuno strappo, nessun rumore di fatica */const u=(t-q.MA)/(q.RS-q.MA),w=ss(u);
  if(once('rs')){CIN.cut=1;SND.ar('cdFlap',0,1);SND.ar('dsPull',0,2)}
  b.izi=.62+.38*u;b.idep=lerp(DSD-1.7,-.9,w);b.iyw=lerp(2.6,1.45,u);b.irl=lerp(.35,-.22,w);b.iwf=lerp(1,.55,w);b.isp=0;b.ihang=1;
  if(Math.random()<rd*22){const sd=Math.random()<.5?-1:1;fx.smoke(sd*5,rnd(1,6),-16+rnd(-2,1),0x0a0814,1,rnd(.6,1.1),{vx:-sd*rnd(5,8),vy:rnd(-.1,.4),life:1,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(3.4,2.6,u),lerp(.7,1.1,u),lerp(-5.6,-5,u));CIN.l.set(lerp(-.3,0,u),lerp(1.6,4.6,w),-16);CIN.f=58}
 else if(t<q.VO){/* 4 SI ACCORGE: di lato, spento; la luce prova ad accendersi due volte, poi la parabola si volta verso il rover, prima lei e dopo il corpo */const u=t-q.RS,f=q.full,SN=f?.95:.32,E2=f?[.25,.38,.62]:[.05,.12,.2];
  if(once('vo')){b.idep=-.9;b.isw=0;b.ijt=0;b.cp=CIN.p.clone();b.cl=CIN.l.clone();AR.mk=0}
  let n=0;for(const x of E2)if(u>=x)n++;if(n>b.eyN){b.eyN=n;SND.ar('dsEye',0,n)}b.iey[0]=n>=3?1:n===2?.06:n===1?(Math.sin(t*70)>0?.8:.1):0;b.iey[1]=n>=3?.7:0;
  const v=E.ioC(sat((u-SN)/(q.VO-q.RS-SN)));if(u>=SN&&once('snap')){SND.ar('dsSnap',0);trauma=Math.max(trauma,.2);HAPT.play([25])}
  b.iyw=lerp(1.45,0,v);b.irl=lerp(-.22,.06,v);b.ihang=1-v;b.itz=.18*v;b.iwf=lerp(.55,.35,v);
  r.head.getWorldPosition(DSV);const g=ss(Math.min(1,u/(q.VO-q.RS)));
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(b.cp.x,DSV.x+.7,g),lerp(b.cp.y,DSV.y-.5,g),lerp(b.cp.z,DSV.z+7.4,g));CIN.l.set(lerp(b.cl.x,DSV.x,g),lerp(b.cl.y,DSV.y-.1,g),lerp(b.cl.z,DSV.z+1,g));CIN.f=lerp(58,42,g)}
 else{/* 5 L'URLO */const u=(t-q.VO)/(q.UR-q.VO);
  if(once('ur')){SND.ar('dsScream',0);SND.ar('cdFlap',0,1);b.iey[0]=b.iey[1]=1;b.iyw=0;b.irl=0;b.izi=-1;b.idep=-.9;b.ihang=0;cdDust(0,-14,SV.fx?14:7,2);SND.ar('bossRoar',0);shake(.6);fovKick=6;HAPT.play([50,20,80]);flashScreen(imp?'#5a0008':'#4a3fb0',.3,.3);fx.ring(0,.08,-15,lava,12,.9);fx.ring(0,.08,-15,emb,16,1.2);
   for(let i=0;i<(SV.fx?60:30);i++){const a=rnd(-.4,3.54),v=rnd(5,12);SG.add({x:0,y:2.5,z:-15,vx:Math.cos(a)*v,vy:rnd(1,6),vz:Math.abs(Math.sin(a))*v*.8+2,g:-8,drag:.8,life:rnd(.8,1.4),s0:rnd(.06,.13),s1:0,c:CC(Math.random()<.6?emb:lava),k:1,scroll:0})}}
  b.isc=Math.min(1,u/.15)*(u<.7?1:1-(u-.7)/.3*.85);b.irib=Math.min(1,u/.2)*(u<.6?1:Math.max(0,1-(u-.6)/.4));{const w=E.outB(sat(u/.16));b.iwf=1-w;b.isp=w*(u<.7?1:1-(u-.7)/.3*.8)}b.ihb=Math.max(b.ihb,(Math.sin(t*22)>.4?1:0)*(1-u));b.itz=.18*(1-ss(u));b.idep=-.9*(1-ss(u));
  AR.mk=Math.min(1,Math.max(0,u-.15)*1.8);CIN.p.z+=rd*(u<.3?5:0);
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.25)/.75));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.UR)dsIntroEnd(e)}
 return 0}
function dsIntroEnd(e){const b=e.bs;b.st='idle';dsLava(false);e.inv=false;b.ihy=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',dsTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.dsN=(SV.dsN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* filamento che ricade: anello rosso di preavviso, poi una curva di luce dalla stella fino a terra (8 tratti SG disegnati in .22 s), croce di luce all'impatto */
function vfTick(dt){for(let i=VF.length-1;i>=0;i--){const f=VF[i];f.t+=dt;if(f.t<f.W-.24)continue;
  if(!f.S){const st=f.e&&!f.e.dead&&f.e.r.star;if(st){const w=st.matrixWorld.elements;f.S=[w[12],w[13],w[14]]}else f.S=[f.x,14,-30];f.C=[f.S[0]+f.sd*rnd(3,5.5),f.S[1]+rnd(2,3.5),lerp(f.S[2],f.z,.3)];SND.ar('vsFall',f.x)}
  const N=8,p=Math.min(1,(f.t-(f.W-.24))/.22),S=f.S,C=f.C,q=(u,k)=>(1-u)*(1-u)*S[k]+2*(1-u)*u*C[k]+u*u*(k===0?f.x:k===1?.25:f.z);
  while(f.si<N&&f.si<=p*N){const u0=f.si/N,u1=(f.si+1)/N,ax=q(u0,0),ay=q(u0,1),az=q(u0,2),bx=q(u1,0),by=q(u1,1),bz=q(u1,2);
   SG.beam(ax,ay,az,bx,by,bz,0xff5a1a,.55,.55,.9);SG.beam(ax,ay,az,bx,by,bz,0xffd2b0,.13,.5,1.15);
   if(f.si===3||f.si===5)SG.beam(bx,by,bz,bx+f.sd*rnd(.6,1.2),by-rnd(.8,1.4),bz,0xff7a3a,.25,.45,.8);f.si++}
  if(f.t>=f.W&&!f.hit){f.hit=1;SG.cross(f.x,.7,f.z,0xcbb0ff,2.4,.18,.9,1.2);SG.cross(f.x,.9,f.z,0xcbb0ff,1.2,.07,1.8,.7);eFlash(f.x,.4,f.z,0xff9a5a,2,.2);sgSpark(f.x,.4,f.z,0xffb08a,8,5);fx.ring(f.x,.06,f.z,0xffb08a,2.4,.4);
   if(!dying&&Math.abs(R.x-f.x)<.75&&Math.abs(f.z)<.95){if(hurt(f.dmg,false)>0)stApply('fuoco',1.6,{dps:f.dmg*.05})}}
  if(f.hit&&f.si>=N)VF.splice(i,1)}}
function vfClear(){VF.length=0}
/* costellazione: due catene a zigzag di stelle a terra attorno al rover, separate da un varco (sx); xc = punti dove le linee tagliano la riga del rover */
function vsCons(W){const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);let si=clamp(pli+rint(-2,2),0,4);if(si===pli&&Math.random()<.7)si=clamp(pli+(Math.random()<.5?-1:1),0,4);
 const sx=LANES[si],pts=[],segs=[],xc=[];
 const chain=(x0,x1)=>{if(x1-x0<.3)return;const n=Math.max(2,Math.ceil((x1-x0)/.7)+1);let pv=null;for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),z=i%2?rnd(1.1,1.7):-rnd(2.6,4.4);pts.push([x,z]);
   if(pv){segs.push([pv[0],pv[1],x,z]);xc.push(pv[0]+(x-pv[0])*(-pv[1])/(z-pv[1]))}pv=[x,z]}};
 chain(-XMAX-.6,sx-1.15);chain(sx+1.15,XMAX+.6);return{pts,segs,xc,t:0,W,f:0,et:0}}
/* anelli rossi dei preavvisi di Numen (chiamata da arRings) */
function vsRings(){for(const f of VF)if(!f.hit&&f.t>-.35){const u=clamp(f.t/f.W,0,1);ring(f.x,f.z,.85*(1.15-.15*u)*(1+.08*Math.sin(T*(10+12*u))),0xff2a2a);if(u>.55)ring(f.x,f.z,Math.max(.08,.6*u),0xff2a2a)}
 const e=AR.boss;if(!e||e.bs.pl!==4)return;const b=e.bs;
 if(b.atk==='hug'&&b.hw&&!b.hc&&b.hgX!=null){ring(b.hgX,0,.95*(1+.06*Math.sin(T*12)),0xff2a2a);ring(b.hgX,0,.55,0xff2a2a)}
 if(b.cs&&!b.cs.f)for(const x of b.cs.xc)ring(x,0,.5*(1+.1*Math.sin(T*14)),0xff2a2a)}
function bsBuild(t,g0,b,dk,mid,r,d){const pl=+t.slice(4),acc=GL(d.acc).clone(),g=new THREE.Group();g.scale.setScalar(1.45);g0.add(g);r.g=g;r.accM=acc;r.bM=b;bsExtras(pl,g,r);
 if(pl===0){
  /* Fameterna: tutto in src_fame.js */fmBuild(r,g,acc)}
 else if(pl===1){
  /* Candore (rifatto nella 7.8.0, richiesta utente: forma geometrica di vetro, ghiaccio e sacro, senza rover dentro). Un dodecaedro: dodici facce pentagonali uguali, tagliate come gemme,
     che si staccano e recitano una per una (src_candore.js). MAI ottaedri, bipiramidi o aperture a stella. r.pet = [{p,s,pv,q}] facce (s=1 le sei alte, s=-1 le sei basse; p si allontana
     verso +x locale), r.op apertura 0..1, r.body corpo (gira), r.rvG cuore di luce, r.core luce, r.orb corona d'aghi, r.base aghi a terra, r.coreH alone SG del cuore */
  cnpGeo();if(!MC.cndE)MC.cndE=new THREE.MeshBasicMaterial({color:0x9ff3ff});
  r.body=new THREE.Group();r.body.position.y=2.6;g.add(r.body);r.op=0;r.spin=0;
  const deep=MS(0x1c448e),mid=MS(0x2a5cb8),bev=MS(0x8fc4f4),inn=MC.cndE,gold=MS(0xe8b84a);
  const IR=1.3,SZ=1.94,V=(x,y,z)=>new THREE.Vector3(x,y,z),face=(n,y)=>{const x=n.clone().normalize(),v=y.addScaledVector(x,-y.dot(x)).normalize();return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,v,V(0,0,0).crossVectors(x,v)))};
  r.pet=[];for(let i=0;i<6;i++)for(const sd of[1,-1]){/* i=5: faccia in cima e faccia sotto; le altre a corona, le basse sfalsate di 36 gradi */const cap=i===5,az=(cap?0:i*Math.PI*.4)+(sd<0?Math.PI*.2:0),n=cap?V(0,sd,0):V(Math.cos(az)*.8944,sd*.4472,Math.sin(az)*.8944),up=cap?V(Math.cos(az+Math.PI*.2),0,Math.sin(az+Math.PI*.2)):V(0,-sd,0);
   const pv=new THREE.Group();pv.rotation.y=-az;r.body.add(pv);const p=new THREE.Group();pv.add(p);const q=new THREE.Group(),inv=pv.quaternion.clone().invert();q.position.copy(n).multiplyScalar(IR).applyQuaternion(inv);q.quaternion.copy(inv).multiply(face(n,up));q.scale.set(.34,SZ,SZ);p.add(q);
   const o=new THREE.Mesh(GEO.cnpF,(i+(sd<0?1:0))%2?mid:deep),c=new THREE.Mesh(GEO.cnpB,bev),n2=new THREE.Mesh(GEO.cnpI,inn);o.castShadow=true;q.add(o);q.add(c);q.add(n2);r.pet.push({p,s:sd,pv,q})}
  r.rvG=new THREE.Group();r.body.add(r.rvG);
  r.core=P('ico',acc,.8,.8,.8,0,0,0,r.rvG);P('ico',GL(0xffffff),.5,.5,.5,0,0,0,r.rvG);
  r.orb=new THREE.Group();r.orb.position.y=2.35;r.body.add(r.orb);
  for(let k=0;k<5;k++){const a=k*Math.PI*.4,q=P('cone',gold,.3,1.05,.3,Math.cos(a)*.8,0,Math.sin(a)*.8,r.orb);q.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)}
  r.base=new THREE.Group();r.base.position.y=.35;g.add(r.base);P('cyl6',ADDM(0x2a5a8a),3.2,.03,3.2,0,-.3,0,r.base);
  for(let k=0;k<5;k++){const a=k*Math.PI*.4;P('cone',MS(k%2?0x9fd0f0:0xe6f6ff),.3,.9,.3,Math.cos(a)*1.7,0,Math.sin(a)*1.7,r.base)}
  r.coreH=esHalo(r.rvG,0x9ff3ff,.6,2.1,2.1,2.1,0,0,0,0);r.coreH.userData.i=.05;delete r.rvG.userData.sgl;SG.ext.push(r.coreH)}
 else if(pl===2){
  /* Dilago: tutto in src_dilago.js */dlBuild(r,g,b)}
 else if(pl===3){
  /* Deriva: il pozzo resta qui, senza lava (e' buio che sale), il relitto e' in src_caldera.js */
  const ob=cdMk(0x1a1730),blk=cdMk(0x06050c),lav=cdGl(0x6a5cd8);let sd0=11;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
  r.pit=new THREE.Group();g.add(r.pit);P('cyl6',ob,4.2,.16,4.2,0,.02,0,r.pit);P('cyl6',blk,3.1,.06,3.1,0,.08,0,r.pit);P('cyl6',lav,3.35,.04,3.35,0,.075,0,r.pit);P('cyl6',blk,4.5,.04,4.5,0,.005,0,r.pit);
  for(let k=0;k<13;k++){const a=k/13*Math.PI*2+rr()*.3,r0=2.1,Lc=.7+rr()*1.3,mx=Math.cos(a),mz=Math.sin(a);const c=P('box',k%2?lav:blk,.06,.02,Lc,mx*(r0+Lc/2),.03,mz*(r0+Lc/2),r.pit);c.rotation.y=Math.atan2(mx,mz)}
  cdBuild(g,g0,r,d)}
 else{
  /* Numen, la stella che guarda: tutto in src_numen.js (pezzi di Blender) */
  const G=new THREE.Group();G.scale.setScalar(.86);G.position.y=-.55;g.add(G);r.vg=G;nmBuild(r,G,g)}
 bsArmorBuild(pl,r);
}

/* Blindato: corazza ablativa, distinta per specie. Quattro sezioni, nessun bersaglio aggiuntivo.
   Geometrie condivise, gruppi solidali con i veri snodi del boss; nessun nuovo shader o luce. */
const BA_ART=[
 {body:0x4b3930,edge:0xa16b36,light:0xffc258},
 {body:0x244b85,edge:0xc2e6f5,light:0x9ff3ff},
 {body:0x244c24,edge:0xc5dd9c,light:0xd8ff3c},
 {body:0x34262a,edge:0xbba18b,light:0xffa43a},
 {body:0x4a354d,edge:0xd9cec0,light:0xffcc8e}
];
const BA_FRAC=.18,BA_SHARE=.4,BA_N=4;
const baAbsorb=(armor,dmg)=>Math.min(Math.max(0,armor),Math.max(0,dmg)*BA_SHARE);
const baParts=f=>Math.max(0,Math.min(BA_N,Math.ceil(f*BA_N-1e-8)));
function bsArmorBuild(pl,r){
 const art=BA_ART[pl],mt=MS(art.body),edge=MS(art.edge),lit=GL(art.light),dk=MS(0x201c24);
 const parent=[r.head,r.body,r.mant,r.core&&r.core.parent,r.cen][pl],root=new THREE.Group();parent.add(root);r.xPl=root;r.baParts=[];
 const part=(x,y,z,ry=0,rz=0)=>{const p=new THREE.Group();p.position.set(x,y,z);p.rotation.set(0,ry,rz);root.add(p);r.baParts.push(p);return p};
 const m=(p,k,c,sx,sy,sz,x=0,y=0,z=0)=>P(k,c,sx,sy,sz,x,y,z,p);
 const flank=(p,w,h,d)=>{m(p,'oct',dk,w*1.1,h*1.03,d,0,0,-.035);m(p,'oct',mt,w,h,d,0,0,.045);m(p,'oct',edge,w*.81,h*.85,d*.42,0,.015,d*.42);m(p,'oct',lit,w*.16,h*.68,.055,0,0,d*.66)};
 for(let i=0;i<4;i++){
  const side=i%2?1:-1,row=i<2?0:1;
  if(pl===0){
   const ang=[-.74,.74,-2.36,2.36][i],p=part(Math.sin(ang)*1.32,.19,Math.cos(ang)*1.32,ang);
   m(p,'box',dk,.74,.57,.21);m(p,'oct',mt,.86,.63,.40,0,.02,.08);
   m(p,'box',edge,.63,.12,.26,0,.23,.08);m(p,'box',edge,.63,.1,.25,0,-.22,.08);
   for(const x of[-.22,.22])m(p,'cyl6',dk,.09,.045,.09,x,.13,.245).rotation.x=Math.PI/2;
   m(p,'box',lit,.38,.045,.04,0,-.09,.29);
  }else if(pl===1){
   const ang=[-.9,.9,-2.24,2.24][i],p=part(Math.sin(ang)*1.37,0,Math.cos(ang)*1.37,ang);
   m(p,'oct',mt,.83,1.10,.44);m(p,'oct',edge,.68,.92,.27,0,0,.22);
   m(p,'oct',lit,.16,.68,.085,0,0,.38);m(p,'oct',edge,.23,.31,.16,0,.54,.04);
  }else if(pl===2){
   const ang=[-1.08,1.08,-2.42,2.42][i],p=part(Math.sin(ang)*1.20,1.04,Math.cos(ang)*1.13-.15,ang,side*.12);
   flank(p,.78,1.36,.40);
   m(p,'oct',lit,.12,.44,.05,-.18,.12,.23).rotation.z=.22;
   m(p,'oct',MS(0xff3cac),.11,.18,.07,.17,-.35,.24);
  }else if(pl===3){
   const p=row?part(side*1.5,-.35,1.75,side*.75,side*.12):part(side*1.62,1.15,1.7,side*.75,-side*.1);p.scale.setScalar(1.5);
   flank(p,.82,1.08,.38);m(p,'cone',edge,.22,.52,.24,0,.59,.08).rotation.z=-side*.16;
   m(p,'box',lit,.30,.055,.05,0,-.26,.27);
  }else{
   const p=part(side*(row?1.47:1.75),row?2.77:1.42,.34,side*.28,-side*(row?.32:.48));
   m(p,'oct',mt,.64,1.24,.26);m(p,'oct',edge,.58,1.10,.18,0,0,.15);
   m(p,'oct',dk,.35,.60,.09,0,0,.27);m(p,'oct',lit,.12,.36,.065,0,0,.34);
   m(p,'box',edge,.045,.38,.045,side*.19,0,.24).rotation.z=side*.28;
  }
 }
 root.visible=false;
}
function bsArmorLook(r,n){r.xPl.visible=n>0;for(let i=0;i<BA_N;i++)r.baParts[i].visible=i<n}
function bsArmorInit(e){const b=e.bs;b.armorMax=bsHas(b,'blindato')?e.hp0*BA_FRAC:0;b.armor=b.armorMax;b.armorN=b.armorMax?BA_N:0;b.armorHitT=-1e9;b.armorBreakT=0;bsArmorLook(e.r,b.armorN);baHUD(e)}
function bsArmorDamage(e,dmg){
 const b=e.bs;if(!b||!(b.armor>0)||!(dmg>0))return dmg;
 const absorb=baAbsorb(b.armor,dmg);b.armor=Math.max(0,b.armor-absorb);
 if(b.armor<b.armorMax*1e-8)b.armor=0;
 const n=baParts(b.armor/b.armorMax),art=BA_ART[b.pl],parts=e.r.baParts;
 if(n<b.armorN){
  for(let i=n;i<b.armorN;i++){const pos=parts[i].getWorldPosition(new V3());fx.debris(pos.x,pos.y,pos.z,[art.body,art.edge,art.light],SV.fx?6:3,3.8,.14);fx.spark(pos.x,pos.y,pos.z,art.light,4,3.4)}
  bsArmorLook(e.r,n);b.armorN=n;b.armorHitT=T;SND.bossPlate(b.pl,e.x,n===0);
  if(!n){b.armor=0;b.armorBreakT=1.6;fx.ring(e.x,BSAN[b.pl].y*.8,e.z,art.light,3.2,.35);fx.flash(e.x,BSAN[b.pl].y*.8,e.z,art.light,1.7,.16);shake(.10)}
 }else if(T-b.armorHitT>.14){b.armorHitT=T;const pos=parts[n-1].getWorldPosition(new V3());fx.spark(pos.x,pos.y,pos.z,art.light,2,2.6)}
 return dmg-absorb;
}
function baHUD(e){
 const el=ui('bossArmor'),b=e&&e.bs,on=!!(b&&b.armorMax&&(b.armor>0||b.armorBreakT>0));
 if(el.hidden===on)el.hidden=!on;if(!on)return;
 const fraction=clamp(b.armor/b.armorMax,0,1),v=Math.round(fraction*100),broken=b.armor<=0;
 if(el.dataset.v!==String(v)){el.dataset.v=String(v);el.querySelectorAll('.baSeg i').forEach((p,i)=>{p.style.transform='scaleX('+clamp(fraction*BA_N-i,0,1).toFixed(2)+')'})}
 const label=broken?$t('CORAZZA INFRANTA','ARMOR BROKEN'):$t('CORAZZA','ARMOR');
 if(ui('bossArmorT').textContent!==label)ui('bossArmorT').textContent=label;
 if(ui('bossArmorP').textContent!==v+'%')ui('bossArmorP').textContent=v+'%';
 el.classList.toggle('broken',broken);
}

/* --- varianti procedurali dal secondo ciclo --- */
const BSAN=[{y:1.7,w:1.15,d:1.1,top:3.4},{y:2.6,w:1.35,d:.8,top:4.35},{y:2.2,w:1.3,d:1.1,top:3.6},{y:2.8,w:1.25,d:.9,top:4.95},{y:2.6,w:1.2,d:.9,top:4.8}];
const BSCOL=[[0x5a2a12,0x2b2f36,0xc45a1a,0x7a5a3a],[0x5f98d8,0x8a7cf0,0x4fb8c8,0x7fb0e8],[0xff8800,0x7a4a1a,0xd8ff3c,0xc0308a],[0x2a1a17,0x7a2a10,0x4a3a3a,0x5a1a10],[0x968ca4,0xa49c8a,0x8c9c96,0xa08e8c]];
const BSACC=[[0xffe23a,0x00e5ff,0xff2a2a],[0xff6ec7,0xffffff,0x7dffb0],[0xff3cac,0xffe23a,0x00e5ff],[0xffee55,0xff2a2a,0xff3c8a],[0xffd060,0xcbb0ff,0xff7a3a]];
const BSMOD={
 blindato:{adj:'Blindato',look:'xPl',txt:'corazza ablativa'},vorticoso:{adj:'Vorticoso',look:'xOrb',txt:'raffiche a spirale'},evocatore:{adj:'Evocatore',look:'xHorn',txt:'rinforzi d’élite'},
 tempestoso:{adj:'Tempestoso',look:'xSpk',txt:'pioggia raddoppiata'},martellante:{adj:'Martellante',sc:1.12,txt:'colpi a ondata'},impetuoso:{adj:'Impetuoso',sc:.92,txt:'cariche laterali'},rabbioso:{adj:'Rabbioso',txt:'furia anticipata'}};
function bsExtras(pl,g,r){const a=BSAN[pl],ac=r.accM,mt=MS(0x8b93a1),dk=MS(pl?0x2b2f36:0x43301f);
 r.xSpk=new THREE.Group();g.add(r.xSpk);for(let k=0;k<5;k++){const z=lerp(-a.d,a.d,k/4),h=.5+.35*Math.sin(k/4*Math.PI);P('cone',dk,.26,h,.26,0,a.top+h/2-.05,z,r.xSpk);P('cone',ac,.1,.22,.1,0,a.top+h-.02,z,r.xSpk)}
 r.xOrb=new THREE.Group();r.xOrb.position.y=a.y;g.add(r.xOrb);for(let k=0;k<4;k++){const an=k*1.571;P('oct',ac,.22,.42,.22,Math.cos(an)*(a.w+.9),0,Math.sin(an)*(a.w+.9),r.xOrb)}
 r.xHorn=new THREE.Group();g.add(r.xHorn);for(const s of[-1,1]){const h=P('cone',dk,.24,1.1,.24,s*.45,a.top+.4,0,r.xHorn);h.rotation.z=-s*.55;P('sph',ac,.12,.12,.12,s*.95,a.top+.85,0,r.xHorn)}
 /* aureola dell'Ascesa (boss del giro 5): anello rosso scuro tra due bordi neri che pulsa rosso/nero, tre anelli cinetici a tratti
    che girano orizzontali a velocita' diverse e una luce morbida SG al centro (r.impM colore che pulsa, r.impK anelli, r.impH luce) */
 const xo=new THREE.Group();r.impY=Math.min(a.top+1.5,3.7);xo.position.set(0,r.impY,a.top+1.5>3.7?-.9:0);/* tetto: sopra ~5,4 m la barra del boss la coprirebbe; sui boss alti sta dietro la testa */g.add(xo);r.xImp=xo;const xi=new THREE.Group();xi.rotation.x=.3;xo.add(xi);r.impT=xi;/* aureola inclinata verso la camera (si legge come anello), anelli cinetici orizzontali */r.impM=new THREE.MeshBasicMaterial({color:0x5a0008});const bk=MS(0x080003);
 const tr=(rad,th,mt)=>{const t=P('tor',mt,rad*2,rad*2,th,0,0,0,xi);t.rotation.x=Math.PI/2;return t};
 tr(1.25,3.2,r.impM);tr(1.47,1.3,bk);tr(1.04,1.3,bk);
 r.impK=[[1.85,22,GL(0x8a0010),.06,.55,.07],[2.3,16,bk,-.14,-.38,-.05],[2.8,30,ADDM(0x5a0008),.12,.9,.03]].map(([rad,n,mt,y,sp,tx])=>{const k=new THREE.Group();k.position.y=y;k.rotation.x=tx;xo.add(k);
  for(let i=0;i<n;i++){const an=i/n*Math.PI*2;P('box',mt,rad*Math.PI*2/n*.55,.06,.1,Math.cos(an)*rad,0,Math.sin(an)*rad,k).rotation.y=-an+Math.PI/2}k.userData.sp=sp;return k});
 
 for(const k of['xSpk','xOrb','xHorn','xImp'])r[k].visible=false}
function bsVariant(e){const b=e.bs,r=e.r,d=e.d,pl=b.pl;b.mods=[];b.vs=1;b.imp=0;
 for(const k of['xSpk','xPl','xOrb','xHorn','xImp'])r[k].visible=false;r.bM.color.setHex(d.col);r.accM.color.setHex(d.acc).multiplyScalar(HG);
 if(!impCyc())return'';/* 5.0.0: un boss solo a corsa. La prima volta e' nella forma base; varianti e aureola solo nella corsa ascesa */
 const n=3,keys=Object.keys(BSMOD).sort(()=>Math.random()-.5);b.mods=keys.slice(0,n);
 r.bM.color.setHex(pick(BSCOL[pl]));const ac=pick(BSACC[pl]);r.accM.color.setHex(ac).multiplyScalar(HG);b.ac=ac;
 b.vs=rnd(.94,1.08);for(const m of b.mods){const M2=BSMOD[m];if(M2.look)r[M2.look].visible=true;if(M2.sc)b.vs*=M2.sc}
 if(Math.random()<.5){const ex=pick(['xSpk','xOrb','xHorn']);r[ex].visible=true}
 /* Ascesa: corpo scurito, accenti rosso scuro, aureola, sempre Rabbioso */
 if(impCyc()){b.imp=1;r.xImp.visible=true;{/* boss bassi: aureola sopra la testa; boss alti (la testa finirebbe sotto la barra del boss): nimbo inclinato verso la camera dietro la parte alta del corpo */
  /* sempre un'aureola: anello orizzontale (appena inclinato verso la camera) sospeso sopra la testa, mai attraverso il corpo */r.impY=BSAN[pl].top+.8;r.xImp.position.set(0,r.impY,0);r.impT.rotation.x=.22;r.xImp.scale.setScalar(.85)}r.bM.color.multiplyScalar(.5);r.accM.color.setHex(0xc0001a).multiplyScalar(HG);b.ac=0xc0001a;if(!b.mods.includes('rabbioso'))b.mods.push('rabbioso')}
 r.g.scale.setScalar(1.45*b.vs);return b.mods.map(bsModName).join(' · ')}
const bsHas=(b,m)=>b.mods&&b.mods.includes(m);
const bsModName=k=>k==='blindato'?$t('Blindato','Armored'):BSMOD[k].adj,bsModText=k=>k==='blindato'?$t('corazza ablativa','ablative armor'):BSMOD[k].txt;
function nuBuild(g,r,d){P('oct',GL(0x00e5ff),.5,.8,.5,0,0,0,g);P('oct',MS(0x2b2f36),.7,.4,.7,0,0,0,g);r.ring=P('tor',GL(0xffffff),1,1,1,0,0,0,g);r.ring.rotation.x=Math.PI/2;r.beam=P('box',ADDM(0x00e5ff),.06,.06,1,0,0,0,g)}
function nuBeh(e,dt){const B=e.boss;if(!B||B.dead){killE(e,null);return 0}e.ang+=dt*(.55+(B.bs.ph>1?.25:0));const R2=BSAN[B.bs.pl].w*1.45+2.2;e.x=e.bx=B.x+Math.cos(e.ang)*R2;e.z=B.z+1.2+Math.sin(e.ang)*1.4;return 0}
function nuAnim(e,dt,yy){const r=e.r,B=e.boss;r.ring.rotation.z+=dt*4;e.m.rotation.y+=dt*2;yy+=Math.sin(e.t*3)*.2;
 if(B&&!B.dead){const dx=B.x-e.x,dz=B.z-e.z,dy=(B.y+2.5)-yy,l=Math.hypot(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2);r.beam.scale.set(.08,.08,l);r.beam.lookAt(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2)}return yy}
function bsSpawn(e){const pl=+e.type.slice(4);if(SND.bossPl)SND.bossPl(pl);/* il boss e' nato: l'audio sa quale pianeta */e.bs={pl,st:'enter',t:0,cd:1.4,ph:1,seq:0,q:[],lanes:[],tt:0,t0:1};e.inv=true;e.z=-46;e.x=e.bx=0;AR.boss=e;const vt0=bsVariant(e);if(e.r.cdm)cdLook(e.r,e.bs);{/* bestiario: varianti viste di questo boss (SV.bxv) */const o=(SV.bxv||(SV.bxv={}))['boss'+pl]||(SV.bxv['boss'+pl]={});for(const m of e.bs.mods)o[m]=1;if(e.bs.imp)o.imp=1}const vt=e.bs.imp?$t('Asceso','Ascended')+(vt0?' · '+vt0:''):vt0;e.bs.vt=vt;{e.hp*=1.6*(e.bs.imp?1.45:1);e.hp0=e.hp;e.bs.Tn=52}bsArmorInit(e);
 ui('bossN').textContent=BOSS[pl].name;ui('bossS').textContent=vt||BOSS[pl].sub;ui('bossH').classList.toggle('var',!!vt);ui('bossH').classList.toggle('imp',!!e.bs.imp);ui('bossH').classList.remove('p2');AR.bhp=1;AR.btr=1;bhArm(-1);
 shake(.2);if(pl===4){/* Numen: cinematica d'ingresso (vsIntro) */const r=e.r;r.skyK=1;r.skyL=-1;r.eo=0;r.eoL=0;r.part=0;r.lift=0;r.hwC=0;r.hcC=0;e.bs.cs=null;e.bs.hgX=null;vsIntroStart(e)}else if(pl===0)wfIntroStart(e);else if(pl===1)niIntroStart(e);else if(pl===2)vrIntroStart(e);else if(pl===3)dsIntroStart(e);/* Caldera: cinematica d'ingresso (dsIntro) *//* Dilago: cinematica d'ingresso (vrIntro) *//* Candore: cinematica d'ingresso (niIntro) *//* Fameterna: cinematica d'ingresso (wfIntro) */else{SND.ar('bossRise',0);fx.portal(0,2,-40,ARACC[pl],1.2)}}
function bsBeh(e,dt,vz){const b=e.bs,d=e.d,B=BOSS[b.pl];b.t+=dt;
 for(let i=b.q.length-1;i>=0;i--){b.q[i].t-=dt;if(b.q[i].t<=0){const f=b.q[i].f;b.q.splice(i,1);f()}}
 sgCapTick(b,dt);if(b.st==='firma')return sgTick(e,dt);
 if(b.st==='enter'&&b.pl===4)return vsIntro(e,dt);
 if(b.st==='enter'&&b.pl===0&&b.iq)return wfIntro(e,dt);
 if(b.st==='enter'&&b.pl===1&&b.iq)return niIntro(e,dt);
 if(b.st==='enter'&&b.pl===2&&b.iq)return vrIntro(e,dt);
 if(b.st==='enter'&&b.pl===3&&b.iq)return dsIntro(e,dt);
 if(b.st==='enter'){const u=Math.min(1,b.t/2.8);e.z=lerp(-46,-16,E.outC(u));if(b.pl!==4&&Math.random()<dt*30)fx.smoke(rnd(-2.5,2.5),.2,e.z+rnd(-1,1),PL.dust,1,1,{scroll:0});
  if(u>=1){b.st='idle';e.inv=false;b.cd=1;shake(.4);fovKick=3;fx.ring(e.x,.06,e.z,ARACC[b.pl],7,.7);fx.flash(e.x,2,e.z,ARACC[b.pl],5,.35);SND.ar('bossRoar',e.x);/* niente cartello col nome: lo presenta la barra della vita, che entra col ruggito (bhArm) */bhArm(.12);b.cd=bhDur(b.imp)+.25;if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},1400)}return 0}
 if(e.z!==-16)e.z=damp(e.z,-16,3,dt);
 if(b.armorBreakT>0)b.armorBreakT=Math.max(0,b.armorBreakT-dt);
 const amp=b.ph>1?2.3:1.5;if(b.dash){e.x=e.bx=damp(e.x,b.dash,7,dt)}else e.x=e.bx=damp(e.x,Math.sin(e.t*.42)*amp,1.4,dt);
 if(b.ph===1&&e.hp<e.hp0*(bsHas(b,'rabbioso')?.65:.5)){b.ph=2;b.st='rec';b.tt=1.2;arWarnHide();e.tchg=0;SND.rage(2);banner($t('Furia!','Rage!'),B.name);SND.ar('bossPhase',e.x);shake(.4);flashScreen(hex(ARACC[b.pl]),.45,.6);ui('bossH').classList.add('p2');
  vxRage(e);bsSummon(e,2)}
 if(b.grind>0){b.grind-=dt;/* risucchio: tira il rover verso la corsia del boss; le pietre partono dalla bocca verso il rover con un po' di dispersione */
  if(!dying&&state==='play'){const dx=e.x-R.x;if(Math.abs(dx)>.12){const p=Math.sign(dx)*(b.ph>1?2.5:1.9)*dt;R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}
  b.gT-=dt;if(b.gT<=0&&!e.dead){b.gT=b.ph>1?.13:.17;const w=e.r.cut.matrixWorld.elements,a=Math.atan2(R.x-w[12],-w[14])+rnd(-.3,.3);bsShot(d,w[12],w[13]-.3,w[14]+.5-1.45*e.r.wb.position.z/* la testa si sporge, il colpo parte sempre da dove partiva */,Math.sin(a)*11,Math.cos(a)*11,d.dmg*.32,0)}}
 if(b.sub&&b.st==='idle'){b.sub=0;e.inv=false}/* sicurezza: mai restare sotto la sabbia fuori dall'attacco */
 if(b.st==='idle'&&!dying&&sgWant(e,b)){sgStart(e);return 0}
 if(b.st==='idle'){b.cd-=dt;if(b.cd<=0&&!dying)bsPick(e)}
 else if(b.st==='tele'){b.tt-=dt;const u=1-b.tt/b.t0;e.tchg=u;
  if(b.atk==='lanes'||b.atk==='beam'||b.atk==='whip')b.lanes.forEach((x,i)=>{const w=arWarn(i),l=Math.max(.1,3-(e.z+2));w.visible=true;w.position.set(x,.05,(e.z+2+3)/2);w.scale.set(BHW*2,.02,l);w.userData.mat.opacity=(.18+.42*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u)});
  if(Math.random()<dt*20){const c=pick(B.lane);FXG.add({x:e.x+rnd(-1.5,1.5),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(.5,2),vz:0,life:.4,s0:.14,s1:0,c:CC(c),scroll:0})}
  if(b.tt<=0){e.tchg=0;bsExec(e)}}
 else if(b.st==='rec'){b.tt-=dt;if(b.tt<=0){b.st='idle';b.dash=0;b.cd=(b.ph>1?rnd(.7,1.2):rnd(1.3,2))*(bsHas(b,'rabbioso')?.75:1)*(b.imp?.7:1)*(b.pl===4?.5:1)}}
 return 0}
/* --- Dilago: fruste di liana che si abbattono sulle corsie e radici che si chiudono sotto il rover --- */

/* --- Fameterna sotto la strada (rifatto nella 4.9.0, richiesta utente: stesso concetto e stessi tempi, animazioni nuove) ---
 1 il boss si impenna, si piega ad arco e si tuffa di testa (posa in bsAnim, wfDive); 2 sotto terra si vede solo una grossa onda di sabbia (7.8.0),
 schiena ad anelli che ondeggia, lastre di strada che si alzano al passaggio (WTK); 3 la terra si gonfia e la testa esplode verso l'alto, gira, si piega e ricade nel cratere; 4 il boss riemerge girando su se' stesso. */
const WM=[],WTN=18;
/* 7.8.0 (richiesta utente): sotto terra NON si vede il verme. wmMk = solo una grossa onda di sabbia (prua f, cresta, coda hs che si abbassa), piu' larga del suo corpo quanto basta a dire quanto e' grosso */
function wmMk(){const g=new THREE.Group(),f=new THREE.Group(),dr=new THREE.Group(),S=[MS(0xb06a34),MS(0x96562c),MS(0xc47a40),MS(0x8a4a24)];
 g.add(dr);const k0=P('dode',S[0],2.5,1.5,2.1,0,.02,.1,dr);k0.rotation.y=.3;P('dode',S[2],1.7,1.15,1.5,.1,.42,-.1,dr).rotation.y=.9;for(const s of[-1,1]){P('dode',S[1],1.35,.9,1.7,s*.95,-.08,-.1,dr).rotation.y=s*.5;P('dode',S[3],.9,.6,1.1,s*1.25,-.12,.75,dr).rotation.y=s}P('dode',S[1],1.5,.8,1,0,-.1,1.1,dr);
 const hs=[];for(let k=0;k<5;k++){const h=new THREE.Group(),q=1-.15*k;h.position.z=-1.25-k*1.05;g.add(h);P('dode',S[k%2],2.1*q,1.25*q,1.5,0,0,0,h).rotation.y=k*.8;for(const s of[-1,1])P('dode',S[(k+1)%2+(k%2)],1.1*q,.7*q,1.3,s*.9*q,-.1,.1,h).rotation.y=s*.6+k;hs.push(h)}
 g.add(f);g.userData={f,dr,hs};return optModel(g)}
/* posa dell'onda: k 0..1 quanto e' gonfia. Respira e ondeggia appena, come se sotto spingesse qualcosa di enorme */
function wmPose(m,t,k,dt){const u=m.userData;u.dr.position.y=-.12+.07*Math.sin(t*13)-1.05*(1-k);u.dr.scale.set(1+.05*Math.sin(t*9),1+.1*Math.sin(t*11),1);u.hs.forEach((h,i)=>{h.position.y=-.2-.05*i+.13*Math.sin(t*9-i*1.35)-1.05*(1-k);h.position.x=Math.sin(t*5-i*.9)*.14*(1+i*.25);h.rotation.z=Math.sin(t*4-i)*.1})}
/* imbuto: la sabbia sprofonda prima che il verme esca, largo quanto il suo corpo. Terra piana = l'imbuto e' dipinto: anelli sempre piu' scuri che girano, orlo di sabbia rialzato, sassi che scivolano dentro */
function wfuMk(){const g=new THREE.Group(),w=new THREE.Group(),rk=[];g.add(w);[[4.3,.03,0xa8622f],[3.6,.045,0x8a4a24],[2.9,.06,0x5e3018],[2.2,.075,0x2e160c],[1.5,.09,0x0a0605]].forEach(([d,y,c],i)=>{const o=P('cyl',new THREE.MeshBasicMaterial({color:c}),d,.03,d,0,y,0,w);o.rotation.y=i*.35;for(let k=0;k<3&&i<4;k++){const a=k*2.094+i*.7,b=P('box',new THREE.MeshBasicMaterial({color:[0xc47a40,0xa8622f,0x7a4020,0x4a2412][i]}),.34,.035,d*.13,Math.cos(a)*d*.44,y+.004,Math.sin(a)*d*.44,w);b.rotation.y=-a+.5}});
 for(let k=0;k<12;k++){const a=k*.5236;P('dode',MS(k%2?0xb06a34:0x96562c),.85,.42,.6,Math.cos(a)*2.2,.02,Math.sin(a)*2.2,g).rotation.y=-a+k}for(let k=0;k<8;k++)rk.push(P('dode',MS(k%2?0x8a5a3a:0xa8622f),.3,.24,.3,0,.12,0,g));
 g.userData={w,rk};return g}
/* u 0..1 apertura, t orologio */
function wfuPose(m,u,t,dt){const q=m.userData;m.scale.set(Math.max(.02,u),1,Math.max(.02,u));q.w.rotation.y-=dt*(3+5*u);q.rk.forEach((o,k)=>{const v=(t*1.5+k*.125)%1,a=k*.785+v*2.4,r=2*(1-v);o.position.set(Math.cos(a)*r,.14,Math.sin(a)*r);o.scale.setScalar(.3*(1-v*.75));o.rotation.y=t*5+k})}
/* lastre di strada divelte lungo la corsia, a coppie */
function wtMk(){const g=new THREE.Group(),C=[MS(0x8a4a24),MS(0x6e3a1e),MS(0xa85a2a)],p=[];let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<WTN;i++){const q=P('dode',C[i%3],.7+r()*.4,.3,.75+r()*.45,0,-1,0,g);q.userData={a:(r()-.5)*.8,b:.7+r()*.5,h:.2+r()*.24};p.push(q)}g.userData.p=p;return g}
const WJZ=-2.7,WJS=1.75;/* dove esce (il colpo arriva comunque al rover) e scala della testa che erutta: larga quanto il corpo vero, 3 m */
function wormMound(x,z0,T,delay,d){WM.push({x,z0,z:z0,T,t:-delay,d,m:null,j:null,k:null,ph:0,wi:WM.length%5,sd:R.x>=x?-1:1})}
function wormTrk(o,dt){const p=o.k.userData.p,L=-1.6-o.z0;p.forEach((q,i)=>{const s=i&1?1:-1,u=(i>>1)/(WTN/2-1),z=o.z0+u*L+q.userData.a*.5;if(q.userData.t==null){if(o.z>z-.2){q.userData.t=0;fx.smoke(o.x+s*.7,.1,z,PL.dust,1,.55,{vx:s*rnd(1,2),vy:rnd(.6,1.4),life:.6,scroll:0})}else{q.position.set(0,-3,0);return}}
  const t=q.userData.t+=dt,up=E.outB(Math.min(1,t/.2)),dn=sat((t-1.1-u*.3)/.5);q.position.set(o.x+s*(.7+.2*up),-.06+q.userData.h*up-.5*dn,z);q.rotation.set(q.userData.a*.35*up,q.userData.a,s*q.userData.b*up*(1-dn*.6))})}
function wormTick(dt){for(let i=WM.length-1;i>=0;i--){const o=WM[i];o.t+=dt;if(o.t<0)continue;
 if(!o.k){o.k=get('wtrk',wtMk);for(const q of o.k.userData.p)q.userData.t=null}
 if(o.ph===0){if(!o.m){o.m=get('wmnd',wmMk);o.m.rotation.set(0,0,0);o.m.scale.setScalar(1);SND.ar('bossCall',o.x);SND.ar('wfSurge',o.x/4);o.gr=0}const u=Math.min(1,o.t/o.T);o.z=lerp(o.z0,WJZ,u*u*(1.6-.6*u));
  o.m.position.set(o.x+Math.sin(o.t*14)*.07,.04,o.z);wmPose(o.m,o.t,Math.min(1,o.t/.18)*(1-sat((u-.74)/.2)),dt);
  if(u>.7){if(!o.f){o.f=get('wfun',wfuMk);o.f.position.set(o.x,0,WJZ);SND.ar('wfSettle',o.x/4);fx.ring(o.x,.06,WJZ,0xc47a40,4,.5)}wfuPose(o.f,E.outC(sat((u-.7)/.26)),o.t,dt);if(Math.random()<dt*60){const a=rnd(0,6.28);FXD.add({x:o.x+Math.cos(a)*2.3,y:.25,z:WJZ+Math.sin(a)*2.1,vx:-Math.cos(a)*4,vy:rnd(.3,1.2),vz:-Math.sin(a)*4,g:5,life:.45,s0:rnd(.1,.2),s1:0,ease:E.late,vr:8,c:CC(pick(WFS)),scroll:0,bounce:0,floor:.05})}}
  const w=arWarn(o.wi),l=Math.max(.1,3-(o.z+.9));w.visible=true;w.position.set(o.x,.05,(o.z+.9+3)/2);w.scale.set(BHW*2,.02,l);w.userData.mat.opacity=(.2+.4*Math.abs(Math.sin(u*u*Math.PI*6)))*(.5+.5*u);
  /* prua: due ventagli di sabbia e schizzi di sabbia */if(Math.random()<dt*52){const s=Math.random()<.5?-1:1;FXD.add({x:o.x+s*.5,y:.25,z:o.z+rnd(.2,.9),vx:s*rnd(2,4.5),vy:rnd(2.5,5),vz:rnd(-1,2.5),g:17,life:rnd(.4,.7),s0:rnd(.09,.19),s1:0,ease:E.late,vr:rnd(-12,12),c:CC(pick(WFS)),scroll:0,bounce:0,floor:.02})}
  if(Math.random()<dt*16){const s=Math.random()<.5?-1:1;fx.smoke(o.x+s*rnd(.9,1.3),.1,o.z-rnd(.5,5),PL.dust,1,.45,{vx:s*rnd(1,2.4),vy:rnd(.3,.9),life:.6,scroll:0})};if(Math.random()<dt*26)FXG.add({x:o.x+rnd(-.3,.3),y:.55,z:o.z+1.1,vx:rnd(-3,3),vy:rnd(2,5),vz:rnd(1,4),g:14,life:.3,s0:.06,s1:0,str:2,c:CC(Math.random()<.5?0xffe0a8:0xe0a866),scroll:0});
  o.gr-=dt;if(o.gr<=0){o.gr=.1;SND.ar('wfGrind',o.x/4,.35+.5*u);trauma=Math.max(trauma,.08+.12*u)}
  if(u>=1){o.ph=1;o.t2=0;put('wmnd',o.m);o.m=null;const ww=AR.warn[o.wi];if(ww)ww.visible=false;o.j=get('wjaw',wjMk);o.j.position.set(o.x,0,WJZ);o.j.scale.setScalar(WJS);o.j.rotation.set(0,rnd(0,6),0);if(o.f)wfuPose(o.f,1,o.t,dt);wfGey(o.x);o.j.userData.n.rotation.y=-o.j.rotation.y;
   explode(o.x,.6,WJZ,0xff6a00,1.5,{m:'sabbia',debris:WFM});for(let k=0;k<(SV.fx?22:10);k++){const a=rnd(0,6.28),v=rnd(1,3.4);FXD.add({x:o.x+Math.cos(a)*.5,y:.3,z:WJZ+Math.sin(a)*.5,vx:Math.cos(a)*v,vy:rnd(6,12),vz:Math.sin(a)*v,g:20,life:rnd(.8,1.3),s0:rnd(.1,.26),s1:0,ease:E.late,vr:rnd(-14,14),c:CC(pick(k%3?WFS:WFM)),scroll:0,bounce:1,floor:.06,sq:[1,rnd(.4,1),rnd(.8,1.5)]})}
   for(let k=0;k<9;k++){const a=k*.7;fx.smoke(o.x+Math.cos(a)*.9,.2,WJZ+Math.sin(a)*.9,k%3?0x9a5c34:PL.dust,1,.95,{vx:Math.cos(a)*2.6,vz:Math.sin(a)*2.6,vy:rnd(1,2.4),life:.9,scroll:0})}
   shake(.45);fovKick=3.2;SND.boom(o.x,-1,1.2,true);SND.ar('wfThud',o.x/4,.9);HAPT.play([30,40,20]);
   if(!dying&&Math.abs(R.x-o.x)<BHW){if(hurt(o.d.dmg*1.15,true)>0)esKnock(o.x,1.5)}}}
 else if(o.j){o.t2+=dt;const u=o.t2,q=o.j.userData,up=u<.24?E.outB(u/.24):1,fl=E.inC(sat((u-.52)/.55)),be=E.outC(sat((u-.14)/.4));/* sale, si piega di lato lontano dal rover, ricade nel buco */
  if(o.f)wfuPose(o.f,1-sat((u-.95)/.25),o.t+=dt,dt);q.n.position.y=-3.9+3.35*up-4.2*fl;q.sg.forEach((h,k)=>{h.rotation.z=o.sd*-(.05+.1*be+.26*fl)*(k?1:.4);h.rotation.x=.05*Math.sin(u*16-k*.9)});q.c.rotation.y=.5*Math.sin(u*(13-6*fl));
  const cl=u<.2?-.55:lerp(-.55,.62,E.ioC(sat((u-.2)/.16)))*(1-fl*.4);for(const t of q.te)t.rotation.z=cl;/* denti: spalancati, poi si chiudono di scatto */if(!o.sn&&u>.33){o.sn=1;SND.ar('wfClank',o.x/4);shake(.12)}
  q.sl.forEach((h,k)=>{const g=E.outB(sat((u-.01*k)/.2)),d=sat((u-.95)/.25);h.rotation.z=(.42+.3*((k*5)%3)/2)*g*(1-d);h.position.y=.02+.1*g-.4*d});
  if(u<.9&&Math.random()<dt*30)FXD.add({x:o.x+rnd(-.8,.8),y:rnd(1,4.5),z:WJZ+rnd(-1.2,1.2),vx:rnd(-.5,.5),vy:0,vz:0,g:14,life:.6,s0:rnd(.05,.12),s1:0,ease:E.late,vr:6,c:CC(pick(WFS)),scroll:0,bounce:0,floor:.02});
  if(u>1.2){put('wjaw',o.j);o.j=null;o.sn=0;if(o.f){put('wfun',o.f);o.f=null}}}
 wormTrk(o,dt);if(o.ph===1&&!o.j&&o.t2!=null&&(o.t2+=dt)>1.9){put('wtrk',o.k);WM.splice(i,1)}}}
/* getti di sabbia lungo la corsia, dall'imbuto fino al rover: e' il colpo che arriva da sotto */
function wfGey(x){for(let k=0;k<4;k++){const z=lerp(WJZ+1.6,.9,k/3);for(let j=0;j<(SV.fx?9:4);j++)FXD.add({x:x+rnd(-.5,.5),y:.1,z:z+rnd(-.3,.3),vx:rnd(-.9,.9),vy:rnd(6,11)*(1-k*.1),vz:rnd(-.6,1),g:19,life:rnd(.6,1),s0:rnd(.12,.28),s1:0,ease:E.late,vr:rnd(-10,10),c:CC(pick(WFS)),scroll:0,bounce:0,floor:.04});fx.smoke(x+rnd(-.4,.4),.3,z,PL.dust,2,.8,{vy:rnd(2.5,4.5),life:.7,scroll:0})}}
function wormClear(){for(const o of WM){if(o.m)put('wmnd',o.m);if(o.f)put('wfun',o.f);if(o.j)put('wjaw',o.j);if(o.k)put('wtrk',o.k);const w=AR.warn[o.wi];if(w)w.visible=false}WM.length=0}
function bsMinions(){return enemies.filter(e=>!e.dead&&!e.d.boss&&!e.d.crate).length}
/* battito lub-dub del cuore di Caldera (0..1 per fase 0..1) */
const dsBp=x=>{const u=((x%1)+1)%1;return u<.1?1-u*3:u<.2?.7-(u-.1)*3:u<.28?.85:Math.max(0,.85-(u-.28)*6)};
function bsPick(e){const b=e.bs,seq=b.pl===4?(b.imp?['ecl','eye','ring','hug','stars','ecl','lull','ring','eye','fall']:['fall','ring','eye','hug','ecl','lull','stars','ring','eye','ecl']):b.pl===3?(b.imp?['gaze','nova','scream','gaze','nova','summon','scream','lanes']:['gaze','scream','heart','volley','gaze','summon','scream','lanes']):b.pl===2?(b.imp?['whip','nova','grab','whip','nova','summon','grab','whip']:['whip','grab','ink','summon','whip','volley','grab','whip']):b.pl===0?(b.imp?['grind','nova','burrow','volley','nova','burrow','summon','grind']:['grind','burrow','volley','summon','burrow','lanes','rain','grind']):b.pl===1?(b.imp?['beam','nova','spin','summon','beam','nova','spin','beam']:['beam','summon','spin','beam','rain','spin','summon','beam']):b.imp?['volley','nova','lanes','rain','volley','nova','summon','lanes']:['volley','lanes','rain','summon','lanes','volley','rain','lanes'];if(bsHas(b,'impetuoso')&&b.pl!==1&&b.pl!==4){seq[2]='charge';seq[6]='charge'}if(bsHas(b,'evocatore'))seq[5]='summon';let a=b.forced||seq[b.seq++%seq.length];b.forced=0;if(a==='summon'&&bsMinions()>=(bsHas(b,'evocatore')?6:4))a='volley';if(b.ph>1&&(b.nr=(b.nr||0)+1)%3===0)a=b.pl===4?b.atk==='ecl'?'ring':b.atk==='ring'?'ecl':pick(['ecl','ring']):'file';/* seconda meta': il nuovo attacco ogni tre */
 const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);if(a==='charge'){a='lanes';b.dash=clamp(R.x,-XMAX+1,XMAX-1);b.lanes=[LANES[pli]];b.chg=1}else b.chg=0;
 b.atk=a;b.st='tele';b.t0=b.tt=(NMT[a]?NMT[a]:b.chg?.65:a==='lanes'?(b.ph>1?1:1.25):a==='beam'?(b.ph>1?1.05:1.3):a==='spin'?.7:a==='fall'?(b.ph>1?.85:1):a==='lull'?.8:a==='hug'?(b.ph>1?.9:1.05):a==='stars'?.7:a==='gaze'?(b.ph>1?1.05:1.3):a==='scream'?.9:a==='heart'?.85:a==='whip'?(b.ph>1?.95:1.15):a==='grab'?.7:a==='ink'?.9:a==='grind'?.85:a==='burrow'?.95:a==='volley'?.75:a==='summon'?.9:a==='nova'?.85:a==='file'?.9:.45)*(b.imp?.82:1);
 if(a==='gaze')b.gzX=R.x;
 if(a==='hug'){b.hw=1;b.hc=0;b.hgX=R.x;b.hgTr=0}
 if(a==='whip'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='burrow'){const n=b.ph>1?2:1,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='beam'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}SND.ar('bossCharge',e.x,b.t0);
 if(a==='lanes'&&!b.chg){if(bsHas(b,'martellante')){let safe=rint(0,4);if(safe===pli)safe=(safe+rint(1,4))%5;const ids=[0,1,2,3,4].filter(i=>i!==safe);if(Math.random()<.5)ids.reverse();b.lanes=ids.map(i=>LANES[i]);b.sweep=1}else{const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}}}
function bsExec(e){const b=e.bs,d=e.d,B=BOSS[b.pl],my=e.y+(d.my||2),mz=e.z+1.6;b.st='rec';b.tt=.7;if(b.atk==='file'){sgRows(e);return}
 if(b.atk==='volley'&&bsHas(b,'vorticoso')){const n=b.ph>1?20:14,dir=Math.random()<.5?1:-1;for(let k=0;k<n;k++)b.q.push({t:k*.06,f:()=>{if(e.dead)return;const a=dir*Math.sin(k/n*Math.PI*2)*.9,sx=e.x+Math.sin(a)*1.2;if(d.ek==='el')bsShot(d,sx,my,mz,Math.sin(a)*4,7,d.dmg*.6,1);else bsShot(d,sx,my,mz,Math.sin(a)*9,Math.cos(a)*9,d.dmg*.45,0);if(k%3===0){eFlash(sx,my,mz,B.lane[0],1.4,.12);SND.ar('bossShot',e.x)}}});e.pu=1;b.tt=n*.06+.5}
 else if(b.atk==='volley'){const burst=()=>{if(e.dead)return;const n=(b.ph>1?7:5)+(bsHas(b,'rabbioso')?2:0),base=Math.atan2(R.x-e.x,-mz);for(let k=0;k<n;k++){const a=base+(k/(n-1)-.5)*1.1;if(d.ek==='el')bsShot(d,e.x+Math.sin(a)*1.2,my,mz,Math.sin(a)*4,7,d.dmg*.7,1);else bsShot(d,e.x+Math.sin(a)*.8,my,mz,Math.sin(a)*10,Math.cos(a)*10,d.dmg*.55,0)}
   eFlash(e.x,my,mz,B.lane[0],2.4,.2);fx.spark(e.x,my,mz,B.lane[0],10,6);SND.ar('bossShot',e.x);e.pu=1};burst();b.q.push({t:.45,f:burst});if(b.ph>1)b.q.push({t:.9,f:burst});b.tt=1.1}
 else if(b.atk==='lanes'&&b.sweep){b.lanes.forEach((x,i)=>{if(b.pl===3)cdLash(x,e.r.ar[i&1].h,Math.max(0,i*.2-.14),i?.14:.05,i*2+1);b.q.push({t:i*.2,f:()=>{const w=AR.warn[i];if(w)w.visible=false;if(b.pl!==3){fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.4);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.35)}for(let k=0;k<4&&b.pl!==3;k++){const z=lerp(e.z+2,1.5,k/3);fx.flash(x,.4,z,B.lane[0],1.6,.16);fx.debris(x,.3,z,B.deb,2,4,.12)}shake(.15);SND.ar('bossSlam'+b.pl,x);if(!dying&&Math.abs(R.x-x)<BHW&&!b.hitS){b.hitS=1;hurt(d.dmg,true)}}})});b.hitS=0;e.pu=1.4;b.tt=b.lanes.length*.2+.5}
 else if(b.atk==='lanes'){arWarnHide();let hit=false;for(const [i,x] of b.lanes.entries()){if(b.pl===3)cdLash(x,e.r.ar[b.lanes.some(v=>v<x)?1:0].h,0,.2,i*2+1);else{fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.5);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.42);
   for(let k=0;k<7;k++){const z=lerp(e.z+2,1.5,k/6);if(b.pl!==3)b.q.push({t:k*.035,f:()=>{fx.flash(x,.4,z,B.lane[0],1.8,.18);fx.debris(x,.3,z,B.deb,3,4,.14);if(k%2===0)fx.smoke(x,.3,z,PL.dust,1,.6,{scroll:0})}})}}
   b.q.push({t:.2,f:()=>{if(!dying&&!hit&&Math.abs(R.x-x)<BHW){hit=true;hurt(d.dmg,true)}}})}/* si decide quando il colpo arriva al rover, non quando parte */
  shake(.3);fovKick=2.5;lightX(0,1,-6,B.lane[0],4);PP.ca=Math.max(PP.ca,.6);SND.ar('bossSlam'+b.pl,e.x);e.pu=1.6;b.tt=.9}
 else if(b.atk==='rain'){const pl=LANES.reduce((v,l)=>Math.abs(l-R.x)<Math.abs(v-R.x)?l:v),xs=[R.x,...LANES.filter(l=>l!==pl).sort(()=>Math.random()-.5).slice(0,(b.ph>1?3:2)+(bsHas(b,'tempestoso')?2:0))];if(bsHas(b,'tempestoso'))xs.push(R.x+rnd(-.4,.4));xs.forEach((x,k)=>arHazard(x,k*(bsHas(b,'tempestoso')?.16:.25),e.type));SND.ar('bossCall',e.x);b.tt=1.4}
 else if(b.atk==='fall'){/* Numen: i filamenti ricadono dal cielo uno dopo l'altro, il primo sul rover e poi a ventaglio sulle corsie; all'impatto una croce di luce */
  const n=(b.ph>1?8:6)+(bsHas(b,'tempestoso')?2:0),W=b.ph>1?.62:.75,gp=b.ph>1?.18:.23,sd0=Math.random()<.5?1:-1,xs=[R.x],ls=LANES.slice().sort((p,q)=>sd0*(p-q));
  for(const x of ls)if(xs.length<n&&Math.abs(x-R.x)>.5)xs.push(x+rnd(-.3,.3));while(xs.length<n)xs.push(rnd(-XMAX,XMAX));
  xs.forEach((x,k)=>{x=clamp(x,-XMAX,XMAX);VF.push({x,z:rnd(-.4,.3),t:-k*gp,W,dmg:d.dmg*.7,sd:x<e.x?-1:1,si:0,hit:0,e})});SND.ar('bossCall',e.x);b.tt=n*gp+W}
 else if(b.atk==='lull'){/* Numen canta: archi di note che ondeggiano tutti insieme, il varco (una corsia) si sposta con l'arco */const A=b.ph>1?4:3,hy=1.7;let last=-1;
  for(let k=0;k<A;k++)b.q.push({t:k*.85,f:()=>{if(e.dead)return;let gi;do gi=rint(0,4);while(gi===last);last=gi;const gx=LANES[gi],ph=rnd(0,6.28),sw=b.ph>1?1:.75,n=15;
   for(let i=0;i<n;i++){const x=lerp(-XMAX-.6,XMAX+.6,i/(n-1));if(Math.abs(x-gx)<1.05)continue;const s2=esFire(b.imp?'abisso':'nota',x,hy,e.z+1.6,{vx:0,vz:5.4,dmg:d.dmg*.4});s2.bx=x;s2.ph=ph;s2.sw=sw}
   SND.ar('vsLull',e.x);fx.ring(e.x,hy,e.z+1,0xd8fff0,3.5,.6)}});if(b.ph>1)/* in furia un filamento cade mentre canta */for(const t of[1.1,2.4])b.q.push({t,f:()=>{if(!e.dead)VF.push({x:R.x,z:-.1,t:0,W:.75,dmg:d.dmg*.6,sd:pick([-1,1]),si:0,hit:0,e})}});b.tt=A*.85+.6}
 else if(b.atk==='hug'){/* Numen: le braccia di sotto si allungano sul mare, le mani si aprono ai lati del rover e applaudono sul punto fissato (VISCO); in furia due volte */
  const clap=t=>{b.q.push({t,f:()=>{if(!e.dead)b.hc=1}});b.q.push({t:t+.1,f:()=>{if(e.dead)return;const X=b.hgX;SG.flash(X,1.1,-.9,0xfff4e0,3.2,.3);SG.cross(X,1.2,-.9,0xfff4e0,3.4,.16,.5,1.1);fx.ring(X,.06,-.5,0xffd2b0,3.2,.45);
    shake(.35);fovKick=2.2;SND.ar('vsClap',X);HAPT.play([30,30,15]);if(!dying&&Math.abs(R.x-X)<.95){if(hurt(d.dmg*1.05,false)>0)stApply('visco',1.8)}}})};
  clap(0);{/* due volte anche nella prima meta' (8.15.0) */b.q.push({t:.5,f:()=>{if(!e.dead){b.hc=0;b.hgTr=.5}}});clap(1.15);b.q.push({t:1.65,f:()=>{b.hw=0;b.hc=0}});b.tt=2.05}}
 else if(b.atk==='stars'){/* Numen apre gli occhi: una costellazione si disegna a terra attorno al rover e si accende (EMP); il varco tra le due catene e' l'unico punto sicuro */
  b.cs=vsCons(b.ph>1?.75:.85);if(b.ph>1)b.q.push({t:1.3,f:()=>{if(!e.dead)b.cs=vsCons(.75)}});SND.ar('bossCharge',e.x,.8);b.tt=b.ph>1?2.4:1.15}
 else if(b.atk==='ecl')naEcl(e,b,d);else if(b.atk==='eye')naEye(e,b,d);else if(b.atk==='ring')naRing(e,b,d);
 else if(b.atk==='gaze'){/* Deriva: i due fari si puntano dove eri alla fine della mira; chi e' colpito resta al buio */const tx=b.gzX;let hit=false;
  e.r.neyes.forEach((o,k)=>b.q.push({t:k*.07,f:()=>{if(e.dead)return;const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],tx,1,-.2,0xb8b0ff,k?.4:1.1,k?.34:.45,.8);SG.beam(w[12],w[13],w[14],tx,1,-.2,0xffffff,k?.14:.4,k?.26:.4,1);if(!k){cdShard(tx,.3,.4,7,5,.35);fx.ring(tx,.08,.4,0xd8d2ff,3.4,.4)}eFlash(tx,.4,.4,0xd8d2ff,1.6,.15);fx.smoke(tx+rnd(-.3,.3),.2,rnd(-.4,.8),0x2a1a1a,1,.6,{vy:1,life:.7,scroll:0});
   if(!dying&&!hit&&Math.abs(R.x-tx)<BHW){hit=true;if(hurt(d.dmg*.95,false)>0)stApply('buio',1.2)}}}));shake(.22);SND.ar('bossShot',e.x);b.tt=.9}
 else if(b.atk==='scream'){/* urlo: onde di fiammelle pallide in fila sulle corsie, ognuna lascia libera una corsia diversa */const W=b.ph>1?4:3,my=e.r.head.matrixWorld.elements[13];let last=-1;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;let gap;do gap=rint(0,4);while(gap===last);last=gap;for(let k=0;k<5;k++)if(k!==gap)esFire(b.imp?'abisso':'grido',LANES[k],my-.6,e.z+1.2,{vx:0,vz:9.5,dmg:d.dmg*.45});fx.ring(e.x,my,e.z+1,0xd8d2ff,5,.5);shake(.12)}});
  PP.ca=Math.max(PP.ca,.6);fovKick=2.5;SND.ar('bossCall',e.x);b.tt=W*.5+.5}
 else if(b.atk==='heart'){/* il nucleo spento pulsa: a ogni battito il buio cola sulla strada, una pozza sotto il rover e una su un'altra corsia. Cerchio rosso, poi la pozza erompe (cdPit).
   Fino alla 8.14.0 le pozze nascevano da 2,5 a 6 m davanti al rover e nell'arena, dove la strada e' ferma, non lo toccavano mai */const N=b.ph>1?4:3,T=b.ph>1?.72:.85;for(let k=0;k<N;k++)b.q.push({t:k*.62,f:()=>{if(e.dead)return;b.hbt=1;const w=e.r.core.matrixWorld.elements;fx.ring(w[12],.2,w[14],0xb8b0ff,6,.6);eFlash(w[12],w[13],w[14],0xb8b0ff,3,.2);shake(.18);SND.ar('bossSlam3',e.x);HAPT.play([20,40,12]);
   const x0=R.x;let i1;do i1=rint(0,4);while(Math.abs(LANES[i1]-x0)<1.2);for(const x of[x0,LANES[i1]]){cdLink(w[12],w[13],w[14],x,-.2,T*.8);cdPit(x,T,d,x===x0)}}});b.tt=N*.62+T+.1}
 else if(b.atk==='whip'){/* Dilago: si scioglie e allaga le corsie segnate, fino al rover */arWarnHide();b.lanes.forEach((x,i)=>dlFlow(x,e,d,i*.14));e.pu=1.2;b.tt=1.25;SND.ar('bossSlam2',e.x)}
 else if(b.atk==='grab'){/* contagio: macchie che inseguono il rover una dopo l'altra */const n=b.ph>1?5:3,pre=b.ph>1?.66:.8;dlSpot(R.x,n,d,pre,[e.x,e.z+3]);b.tt=n*pre*.95+.3}
 else if(b.atk==='ink'){/* si divide: pezzi vivi lanciati ad arco sulle corsie, dove cadono resta una pozza */const n=b.ph>1?6:4,o=[2,3,0,1,2,3];for(let k=0;k<n;k++)b.q.push({t:k*.13,f:()=>{if(e.dead)return;const w=dlBud(e,o[k]),wx=w.x,wy=w.y,wz=w.z,s2=esFire('inchiostro',wx,wy,wz,{dmg:d.dmg*.55});esLob(s2,k===0?R.x:rnd(-XMAX,XMAX),rnd(-2.5,.5),1.05,3.6);eFlash(wx,wy,wz,0xff3cac,1.2,.12)}});SND.ar('bossShot',e.x);b.tt=1.3}
 else if(b.atk==='grind'){/* Fameterna: aspira (il rover viene tirato verso la sua corsia) e sputa pietre roventi, vedi bsBeh */b.grind=b.ph>1?2.6:2.1;b.gT=.25;e.pu=1;SND.ar('bossCharge',e.x,b.grind);b.tt=b.grind+.4}
 else if(b.atk==='burrow'){/* Fameterna: si inabissa, una gobba di sabbia corre lungo la corsia e alla fine erutta la testa (wormTick) */const T=b.ph>1?1.05:1.3,gap=.35;b.sub=1;e.inv=true;
  b.lanes.forEach((x,i)=>wormMound(x,e.z+2.5,T,i*gap,d));const end=T+(b.lanes.length-1)*gap+1;b.q.push({t:end,f:()=>{b.sub=0;e.inv=false;shake(.4);fovKick=2.5;SND.ar('bossRise',e.x);fx.ring(e.x,.06,e.z,0xffb000,5.5,.55);for(let k=0;k<12;k++){const a=k*.524;fx.smoke(e.x+Math.cos(a)*1.4,.3,e.z+Math.sin(a)*1.2,PL.dust,1,1.5,{vx:Math.cos(a)*2.4,vz:Math.sin(a)*2.4,vy:rnd(.8,2),scroll:0})}}});b.tt=end+.5;SND.ar('bossSlam0',e.x)}
 else if(b.atk==='beam'){/* Candore aperto: un raggio dal nucleo a ogni corsia segnata, colpisce chi ci resta sopra (GELO) */arWarnHide();cnFire(e,b,d);
  shake(.3);fovKick=2.5;PP.ca=Math.max(PP.ca,.5);lightX(0,1,-6,B.lane[0],4);SND.ar('bossSlam1',e.x);e.pu=1.4;b.tt=1.05}
 else if(b.atk==='spin'){/* Candore che ruota: bracci di gemme a spirale in ogni direzione (bullet hell), in furia piu' bracci e verso invertito a meta' */
  const D=b.ph>1?3:2.4,arms=b.ph>1?5:4,stp=b.ph>1?.1:.09,n=Math.round(D/stp),o0=rnd(0,6.28);b.spin=D;
  for(let k=0;k<n;k++)b.q.push({t:k*stp,f:()=>{if(e.dead)return;const w=e.r.body.matrixWorld.elements,dir=b.ph>1&&k>n/2?-1:1,base=o0+(dir>0?k:n-k)*.22*dir;
   for(let j=0;j<arms;j++){const a=base+j*Math.PI*2/arms,ca=Math.cos(a),sa=Math.sin(a);bsShot(d,w[12]+sa*1.9,w[13]-.3,w[14]+ca*1.9,sa*6.2,ca*6.2,d.dmg*.3,0)}if(k%4===0)SND.ar('bossShot',e.x)}});e.pu=1;b.tt=D+.5}
 else if(b.atk==='nova'){/* Ascesa: onde di sfere dell'abisso a ventaglio largo, sfalsate di mezzo passo tra un'onda e l'altra */const W=b.ph>1?3:2;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;const n=15,off=(w%2)*.5;for(let k=0;k<n;k++){const a=((k+off)/(n-.5)-.5)*2.5;bsShot(d,e.x+Math.sin(a)*1.4,my,mz+Math.cos(a)*.4,Math.sin(a)*8.5,Math.cos(a)*8.5,d.dmg*.5,0)}
   eFlash(e.x,my,mz,0xb0001a,3,.25);fx.ring(e.x,my,e.z,0x8a0010,6,.6);SND.ar('bossShot',e.x);shake(.15)}});e.pu=1.4;b.tt=W*.5+.6}
 else bsSummon(e,(b.ph>1?4:3)+(bsHas(b,'evocatore')?1:0))}
function bsSummon(e,n){const B=BOSS[e.bs.pl];for(let k=0;k<n;k++){const x=clamp(e.x+(k-(n-1)/2)*1.8,-XMAX,XMAX),z=e.z+2.5,t=B.minion[k%2];if(e.bs.pl===1){/* escono da un blocco di ghiaccio che si spacca */cnSpike(x,z,1.5,0,.3+k*.12);cnSpike(x+.4,z+.2,.9,.05,.3+k*.12);cnSpike(x-.4,z+.1,1,.08,.3+k*.12)}else if(e.bs.pl===2){/* nascono da sacche che scoppiano */const l=.35+k*.12;dlIms();dlSac(x,z,1.7,0,l,1.25,7);dlSac(x+.7,z+.25,.8,.04,l,1,2);dlSac(x-.65,z+.2,.9,.07,l,1,2);dlBub(x+.3,.9,z+.35,.6,.05,l-.05);dlBub(x-.4,.6,z+.45,.45,.08,l-.08)}else if(e.bs.pl===3){/* salgono da pozzi di buio */cdIms();cdWell(x,z,1.05,1+k*.12,k*.05);cdShard(x,.3,z,3,3,.4,{g:-1,l:.8})}else if(e.bs.pl===0)/* rigurgitati: grumi di pietra che si aprono */wfSpit(e,x,z,.35+k*.12);else fx.portal(x,1.1,z,ARACC[e.bs.pl],.6);
  e.bs.q.push({t:.35+k*.12,f:()=>{if(state!=='play')return;const m=spawnE(t,x,z,{w:0});if(m&&bsHas(e.bs,'evocatore')){m.hp*=2.2;m.hp0=m.hp;m.elite=1}fx.flash(x,1,z,e.bs.pl===3?0xd8d2ff:ARACC[e.bs.pl],2,.25)}})}SND.warp(e.x,e.z);e.pu=1.2}
/* bocca di Fameterna: si spalanca, le corone di denti si allargano e la gola si fa piu' profonda */
function wfMaw(e,r,o){r.mo=o;r.cut.scale.set(1+.13*o,1+.35*o,1+.13*o);r.cut.position.y=.5+.06*o}
/* ---------- Fameterna affamata (4.13.0, richiesta utente: aspirazione, evocazione e morte; idea di Claude) ----------
 aspirazione: vortice di sabbia (cono a strisce, una mesh) e massi che spiraleggiano dai bordi fino in bocca; ogni boccone e' un rigonfiamento che scende negli anelli (wfGulp, r.gu).
 evocazione: il rigonfiamento risale e la bocca rigurgita grumi di pietra, che atterrano e si aprono (stessi tempi di nascita). morte (wfFall): si strozza, si drizza, gli anelli saltano dal basso, crolla sulla strada,
 la brace in gola si spegne e la sabbia se li riprende. Tempi, danni e trazione non sono cambiati. */
const WG=[],WGN=96,WFX={g:null,v:null,k:0,fall:null},WFC=[0x54402f,0x33241b,0x806246,0xc8ac84,0x8a5630,0xb0763e],WFP=new THREE.Vector3();
function wfIms(){if(WFX.g)return;const im=WFX.g=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.5,0),new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:.96,metalness:0}),WGN);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(WGN*3),3);im.instanceColor.setUsage(THREE.DynamicDrawUsage);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.count=0;im.frustumCulled=false;scene.add(im);
 const g=new THREE.CylinderGeometry(1,.3,1,30,8,true);g.rotateX(Math.PI/2);g.translate(0,0,.5);const v=WFX.v=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{t:{value:0},k:{value:0},a:{value:new THREE.Color(0xffd08a)},b:{value:new THREE.Color(0x4a1e0c)}},side:THREE.FrontSide,depthWrite:false,vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t,k;uniform vec3 a,b;varying vec3 vP;void main(){float n=atan(vP.y,vP.x)*.95493,q=n+vP.z*2.3+t,i=floor(q),s=fract(q),z=fract(vP.z*1.6+t*1.5+i*.37);if(vP.z>k||s>.17*(1.15-.45*vP.z)*k||z>.66)discard;gl_FragColor=vec4(mod(i,2.)<.5?a:b,1.);}'}));v.frustumCulled=false;v.visible=false;v.renderOrder=2;scene.add(v)}
const wfPc=(m,x,y,z,s,l)=>{if(WG.length>=WGN)return null;const o={m,x,y,z,x0:x,y0:y,z0:z,vx:0,vy:0,vz:0,s,l,t:0,c:pick(WFC),q:rnd(.25,1),p:rnd(.6,1.5),rx:rnd(0,6),ry:rnd(0,6),w:rnd(-9,9),w2:rnd(-9,9),a:rnd(0,6.28),e:null,h:0};WG.push(o);return o};
/* pietre che schizzano e rimbalzano */
function wfScrap(x,y,z,n,v,s,up){wfIms();if(!SV.fx)n=Math.ceil(n*.55);for(let i=0;i<n;i++){const o=wfPc(0,x,y,z,s*rnd(.5,1.4),rnd(.9,1.6));if(!o)return;const a=rnd(0,6.28),w=rnd(.25,1)*v;o.vx=Math.cos(a)*w;o.vz=Math.sin(a)*w;o.vy=rnd(.4,1.1)*(up||v)}}
/* boccone: d=1 scende verso la sabbia, d=-1 risale verso la bocca */
function wfGulp(r,d,k){if(!r.gu)r.gu=[];if(r.gu.length<4)r.gu.push({t:0,d,k:k||1})}
function wfBulge(r,dt){const G=r.gu;let pv=1;if(!G||!G.length){if(r.guOn){r.guOn=0;for(const s of r.segs)s.scale.set(1,1,1);r.head.scale.set(1,1,1)}return}r.guOn=1;for(let i=G.length-1;i>=0;i--){G[i].t+=dt/(G[i].d>0?.55:.4);if(G[i].t>=1)G.splice(i,1)}
 for(let i=0;i<7;i++){let s=1;for(const o of G){const p=o.d>0?7.5-o.t*9:-1.5+o.t*9,q=(i-p)/.85;s+=.24*o.k*Math.exp(-q*q)}const k=s/pv,n=i<6?r.segs[i]:r.head;n.scale.set(k,1,k);pv=s}}
/* bocca di aspirazione: cono e pietre; on 0..1 */
function wfSuck(e,dt,on){const r=e.r;wfIms();WFX.k=damp(WFX.k,on,on>WFX.k?5:9,dt);const v=WFX.v,k=WFX.k;v.visible=k>.03;if(!v.visible)return;r.cut.getWorldPosition(WFP);v.position.copy(WFP);v.lookAt(lerp(WFP.x,R.x,.75),.5,-2.6);v.scale.set(3.9,2.5,Math.hypot(WFP.z+2.6,WFP.y-.5));v.material.uniforms.t.value=(v.material.uniforms.t.value+dt*(1.2+2.4*k))%60;v.material.uniforms.k.value=k;
 if(on>.25&&Math.random()<dt*28*on){const s=Math.random()<.5?-1:1,o=wfPc(1,s*rnd(3.2,5.6),.15,rnd(-10,-1.5),rnd(.42,.95),rnd(.7,1.05));if(o)o.e=e}}
function wfgTick(dt){if(WFX.fall)wfFall(dt);if(!WFX.g)return;if(!AR.boss&&WFX.v.visible){WFX.k=0;WFX.v.visible=false}let n=0;
 for(let i=WG.length-1;i>=0;i--){const o=WG[i];o.t+=dt;const u=o.t/o.l;let k=1;
  if(u>=1){WG.splice(i,1);if(o.m===1&&o.e&&!o.e.dead){const r=o.e.r;r.chw=1;if(Math.random()<.45)wfGulp(r,1,.5+o.s);for(let j=0;j<3;j++)FXG.add({x:o.x,y:o.y,z:o.z+.3,vx:rnd(-4,4),vy:rnd(0,5),vz:rnd(1,5),g:14,life:.3,s0:.07,s1:0,str:2,c:CC(j?0xe0a866:0xffe0a8),scroll:0})}
   else if(o.m===2){wfScrap(o.x,.4,o.z,8,4.5,.42);fx.ring(o.x,.06,o.z,0xffb000,2.2,.3);for(let j=0;j<4;j++)fx.smoke(o.x+rnd(-.5,.5),.2,o.z+rnd(-.4,.4),PL.dust,1,.7,{vx:rnd(-2,2),vy:rnd(.6,1.8),scroll:0});SND.ar('wfThud',o.x/4,.5);shake(.08)}continue}
  if(o.m===0){o.vy-=17*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<.12&&o.vy<0){o.y=.12;o.vy*=-.35;o.vx*=.6;o.vz*=.6;o.w*=.5;o.w2*=.5}k=u<.75?1:(1-u)/.25}
  else if(o.m===1){o.e.r.cut.getWorldPosition(WFP);const u2=u*u,R1=1.5*(1-u)*Math.min(1,u*4),a=o.a+u2*11;o.x=lerp(o.x0,WFP.x,u2)+Math.cos(a)*R1;o.z=lerp(o.z0,WFP.z+.4,u2);o.y=lerp(.2,WFP.y,u*u2)+Math.abs(Math.sin(a))*R1*.7;k=Math.min(1,u*6)*(u>.86?(1-u)/.14*.7+.3:1);if(Math.random()<dt*5)fx.smoke(o.x,o.y,o.z,PL.dust,1,.3,{vz:-3,life:.4,scroll:0})}
  else{const v=u;o.x=lerp(o.x0,o.tx,v);o.z=lerp(o.z0,o.tz,v);o.y=lerp(o.y0,.35,v)+o.h*4*v*(1-v);if(Math.random()<dt*40)FXG.add({x:o.x,y:o.y,z:o.z,vx:rnd(-1,1),vy:rnd(0,2),vz:rnd(-3,0),g:9,life:.35,s0:.1,s1:0,c:CC(Math.random()<.5?0xe0a866:0xa8622f),scroll:0})}
  o.rx+=o.w*dt;o.ry+=o.w2*dt;if(n<WGN){const b=o.m===2?1:o.q;k*=o.s;dummy.position.set(o.x,o.y,o.z);dummy.rotation.set(o.rx,o.ry,0);dummy.scale.set(k*o.p,Math.max(.001,k*b),k);dummy.updateMatrix();WFX.g.setMatrixAt(n,dummy.matrix);WFX.g.setColorAt(n,CC(o.c));n++}}
 if(n||WFX.g.count){WFX.g.count=n;WFX.g.instanceMatrix.needsUpdate=WFX.g.instanceColor.needsUpdate=true}}
/* grumo di pietra rigurgitata: esce dalla bocca e atterra dopo T secondi su (x,z) */
function wfSpit(e,x,z,T){wfIms();e.r.cut.getWorldPosition(WFP);for(let i=0;i<3;i++){const o=wfPc(i?3:2,WFP.x,WFP.y,WFP.z+.5,i?.5:1.05,T);if(!o)return;o.tx=x+(i?rnd(-.35,.35):0);o.tz=z+(i?rnd(-.3,.3):0);o.h=1.5;o.p=1}fx.smoke(WFP.x,WFP.y,WFP.z+.8,0x5a3420,3,.8,{vz:4,vy:1,scroll:0});eFlash(WFP.x,WFP.y,WFP.z+.6,0xffb000,2,.14)}
function wfDie(e){wfIms();const r=e.r;WFX.fall={m:e.m,r,t:0,x:e.x,z:e.z,n:0,s:0,cv:r.cutV||8,tm:e.t};r.gu=[];WFX.k=0;WFX.v.visible=false}
function wfFall(dt){const F=WFX.fall,r=F.r,m=F.m;F.t+=dt;F.tm+=dt;const t=F.t,tm=F.tm;if(t>3.7){wfFallEnd();return}if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);m.position.set(F.x,0,F.z);
 const jam=1-sat(t/.45),up=E.outB(sat((t-.5)/.45)),fl=E.inC(sat((t-1.4)/.5)),hit=t>=1.9,bn=hit?Math.exp(-(t-1.9)*7)*Math.sin((t-1.9)*26)*.05:0,sk=E.ioC(sat((t-2.85)/.8)),tr=t<1.9?.05*(1-fl):0;
 r.wb.visible=true;r.wb.position.set(0,1.02*fl-1.1*sk,.5*fl);bsDs(m,13,(t-2.2)/1.4,F.x,1.7,F.z+3,2.3,dt);r.wb.rotation.set(1.5*fl-bn,0,0);r.cutV=F.cv*jam;fmChew(r,dt);r.cut.rotation.y=t<.5?rnd(-.09,.09):0;
 r.segs.forEach((s,i)=>{s.rotation.x=lerp(s.userData.b0,i?.01:0,up)-(1-fl)*.05*up*Math.sin(tm*9-i)+(hit?.03*Math.sin(i*2):-.05*Math.sin(3.14*fl)*(i>0));s.rotation.z=Math.sin(tm*38+i*1.9)*tr+(hit?.05*Math.sin(i*1.7):0)});wfBulge(r,dt);
 r.head.rotation.x=lerp(.25,-.35,up)*(1-fl);r.head.rotation.y*=1-Math.min(1,dt*6);r.head.rotation.z=Math.sin(tm*31)*tr;wfMaw({t:tm},r,1);for(const y of r.eyes)y.visible=t<1.3&&Math.sin(tm*27)>-.2;r.core.scale.setScalar(Math.max(.01,.3*jam));
 r.cut.getWorldPosition(WFP);
 if(t<.5){if(!F.g){F.g=1;wfGulp(r,-1,1.5);SND.ar('wfClank',F.x/4)}if(Math.random()<dt*70)FXG.add({x:WFP.x+rnd(-1.2,1.2),y:WFP.y+rnd(-1,1),z:WFP.z+.4,vx:rnd(-5,5),vy:rnd(0,6),vz:rnd(1,6),g:15,life:rnd(.25,.5),s0:.08,s1:0,str:2.4,c:CC(Math.random()<.5?0xffe0a8:0xc47a40),scroll:0})}
 /* gli anelli cedono uno dopo l'altro, dal basso */while(F.n<6&&t>.62+F.n*.125){const s=r.segs[F.n];s.getWorldPosition(WFV);wfScrap(WFV.x,WFV.y+.4,WFV.z+.8,7,6.5,.55);for(let k=0;k<4;k++)fx.smoke(WFV.x+rnd(-.9,.9),WFV.y+.4,WFV.z+1,k%2?PL.dust:0x9a5c34,1,.9,{vx:rnd(-2.5,2.5),vy:rnd(-.5,1.5),life:.8,scroll:0});SND.boom(WFV.x,WFV.z,.6,true);shake(.14);F.n++}
 if(hit&&!F.s){F.s=1;shake(.6);fovKick=4;SND.boom(F.x,F.z,1.4,true);SND.ar('wfThud',F.x/4,1);HAPT.play([60,40,30]);VX.add({k:3,r:8,x:F.x,y:.07,z:F.z+4,md:2,w0:1,w1:16,e:1,life:.6});for(let k=0;k<7;k++){const z=F.z+1+k*1.15;for(const q of[-1,1])fx.smoke(F.x+q*rnd(1,1.7),.25,z,k%2?PL.dust:0x9a5c34,1,1.1,{vx:q*rnd(2.5,5),vy:rnd(.6,2),life:1,scroll:0});wfScrap(F.x+rnd(-1,1),.6,z,3,5,.45)}}
 /* ultimo rigurgito: una boccata di sabbia e sassi, poi la gola si spegne */
 if(hit&&t<2.5){r.core.scale.setScalar(.35*(1-(t-1.9)/.6)*(.6+.4*Math.sin(tm*40)));if(Math.random()<dt*46){r.cut.getWorldPosition(WFV);wfScrap(WFV.x,Math.max(.5,WFV.y),WFV.z+.6,1,4,.4);fx.smoke(WFV.x+rnd(-.6,.6),.35,WFV.z+.9,0x9a5c34,1,.8,{vx:rnd(-1.5,1.5),vz:rnd(2,4.5),vy:rnd(.6,1.6),life:.8,scroll:0})}}
 if(sk>0&&sk<1&&Math.random()<dt*40){const q=Math.random()<.5?-1:1;fx.smoke(F.x+q*rnd(.8,1.6),.15,F.z+rnd(0,8),PL.dust,1,.8,{vx:q,vy:rnd(.3,.9),scroll:0})}}
function wfFallEnd(){const F=WFX.fall;if(!F)return;WFX.fall=null;bsDs(F.m);const r=F.r;if(F.m.parent===scene)scene.remove(F.m);F.m.visible=false;r.wb.position.set(0,0,0);r.wb.rotation.set(0,0,0);r.head.rotation.set(.25,0,0);r.gu=[];r.guOn=1;wfBulge(r,0);r.dv=0;r.em=0;for(const s of r.segs)s.rotation.set(s.userData.b0,0,0);for(const y of r.eyes)y.visible=true;wfMaw({t:0},r,0)}
function wfgClear(){wfFallEnd();WG.length=0;WFX.k=0;if(WFX.g){WFX.g.count=0;WFX.v.visible=false}}
/* tuffo di Fameterna: si impenna, si piega ad arco e affonda di testa (carica del morso 'burrow'); risale girando su se' stesso (r.em 0..1). Restituisce {rr impennata, cu piega per anello, dv profondita', zf avanti, tw giro} in WFD */
const WFD={rr:0,cu:0,dv:0,zf:0,tw:0};
function wfDive(e,dt){const b=e.bs,r=e.r,c=e.chg,o=WFD,tl=b.st==='tele'&&b.atk==='burrow';if(!b.sub&&r.wsub)r.em=1e-4;r.wsub=!!b.sub;o.rr=o.cu=o.dv=o.zf=o.tw=0;
 if(tl){r.em=0;const a=E.outC(sat(c/.4)),d=sat((c-.42)/.58);o.rr=-.3*a*(1-E.ioC(sat(d*2.2)));o.cu=.36*E.ioC(sat(d*1.7));o.dv=E.inC(sat((d-.3)/.7));o.zf=1.5*E.ioC(d);
  if(d>.28&&Math.random()<dt*70){const w=r.head.matrixWorld.elements,a2=rnd(0,6.28);FXD.add({x:w[12]+Math.cos(a2)*.9,y:.3,z:w[14]+Math.sin(a2)*.9,vx:Math.cos(a2)*rnd(2,5),vy:rnd(4,9),vz:Math.sin(a2)*rnd(2,5),g:19,life:rnd(.5,.9),s0:rnd(.12,.28),s1:0,ease:E.late,vr:rnd(-12,12),c:CC(pick(WFS)),scroll:0,bounce:0,floor:.02});if(Math.random()<.4)fx.smoke(w[12]+rnd(-1,1),.3,w[14]+rnd(-1,1),PL.dust,1,1.2,{vy:rnd(1,2.5),scroll:0})}
  if(d>.45&&!r.dvS){r.dvS=1;shake(.3);fovKick=2;SND.ar('wfThud',e.x/4,1);fx.ring(e.x,.06,e.z+2.4,0xffb000,4.5,.5)}return 1}
 r.dvS=0;if(b.sub){o.dv=1;o.cu=.36;return 1}
 if(r.em>0){r.em+=dt/1.05;const u=r.em;if(u>=1){r.em=0;return 0}o.dv=1-E.outB(sat(u/.42));o.cu=.36*(1-E.ioC(sat(u/.5)));o.zf=1.2*(1-sat(u/.5));o.tw=3.4*(1-E.outC(sat(u/.62)));o.rr=-.26*Math.sin(3.14*sat((u-.3)/.7));
  if(u<.5&&Math.random()<dt*60){const a=rnd(0,6.28);FXD.add({x:e.x+Math.cos(a)*1.4,y:rnd(.3,3.4*sat(u*3)),z:e.z+Math.sin(a)*1.2,vx:Math.cos(a)*rnd(2,5),vy:rnd(2,6),vz:Math.sin(a)*rnd(2,5),g:18,life:rnd(.6,1),s0:rnd(.1,.26),s1:0,ease:E.late,vr:rnd(-12,12),c:CC(pick(Math.random()<.7?WFS:WFM)),scroll:0,bounce:1,floor:.05})}return 1}
 return 0}
function bsAnim(e,dt,yy){const b=e.bs,r=e.r,c=e.chg,ph2=b&&b.ph>1;if(b&&b.sdy)yy+=b.sdy;if(r.xOrb.visible){r.xOrb.rotation.y+=dt*(ph2?2.6:1.4);r.xOrb.children.forEach((o,i)=>o.rotation.y+=dt*3)}if(r.xHorn.visible)r.xHorn.children.forEach((h,i)=>{if(h.geometry===GEO.sph)h.scale.setScalar(.12*(1+.4*Math.sin(T*6+i)+c))});if(r.core)r.core.scale.setScalar((1+.15*Math.sin(e.t*(ph2?10:5))+c*.6)*(r.core===r.iris?1:1));
 if(b.pl===0){fmSkin(r);/* Fameterna: onda lungo gli anelli, testa che si impenna e sbatte, zanne che macinano, si inabissa (r.dv) */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (wfIntro): pose comandate da b.idv/irear/ilg/idr/eyN/icore, duna che si gonfia (b.isw) */e.m.visible=!!b.ivis;e.m.scale.y*=.22+.78*b.isw;
   r.dv=b.idv;r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?b.irear+b.ilg*.16:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
   r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);r.cutV=b.idr;fmChew(r,dt);
   r.eyes.forEach((o,i)=>o.visible=i<b.eyN);r.core.scale.setScalar(Math.max(.01,b.icore*(1+.15*Math.sin(e.t*9))));wfMaw(e,r,sat((b.icore-.35)/.5));return yy}
  const tl=b.st==='tele',sl=b.atk==='lanes'||b.atk==='file'||b.atk==='rain',gr=b.grind>0;
  const dvn=wfDive(e,dt),D=WFD,fm=b.st==='firma';/* marea di pietra: si impenna e sbatte a ogni onda (b.slm), si abbassa quando l'onda gli passa sopra (b.dip) */
  if(dvn)r.dv=D.dv;else r.dv=damp(r.dv,fm&&b.dip?.72:0,fm&&b.dip?7:3.4,dt);r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8+D.zf;r.wb.rotation.y=D.tw;
  const sm=b.atk==='summon'&&!dvn&&!gr,st2=tl&&sm,sr=b.st==='rec'&&sm&&b.tt>.15,gt=tl&&b.atk==='grind';wfIms();wfSuck(e,dt,gr?1:gt?.7*c:0);r.chw=Math.max(0,(r.chw||0)-dt*7);
  /* evocazione: tre bocconi risalgono, si tira indietro gonfiandosi, poi vomita in avanti */if(st2){const i=Math.floor(c*3.4);if(i!==r.gi){r.gi=i;wfGulp(r,-1,.8+.35*i);SND.ar('wfGrind',e.x/4,.3+.2*i)}}else if(!sm)r.gi=-1;wfBulge(r,dt);
  r.wb.position.z+=gr?.55+.12*Math.sin(e.t*17):gt?-.5*c:0;
  const rear=dvn?D.rr:st2?lerp(-.2*E.outC(sat(c/.7)),.12,E.inC(sat((c-.82)/.18)))+.02*Math.sin(e.t*34)*c:sr?.09:gt?-.13*c:gr?.035+.03*Math.sin(e.t*8.5):fm?(b.slm||0):tl&&sl?-c*.22:b.st==='rec'&&sl?.12:0,lunge=gr?.02+Math.sin(e.t*30)*.02-.09*(r.chw||0):0;
  r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?rear+lunge:dvn?rear*.4:0)+(i?D.cu:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
  r.head.rotation.y=damp(r.head.rotation.y,dvn?0:clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);
  const cs=dvn?20:gr?(ph2?18:14):tl&&(b.atk==='grind'||b.atk==='volley')?3+c*12:1.3;r.cutV=damp(r.cutV||1,cs,4,dt);r.cutS=damp(r.cutS==null?1:r.cutS,!gr&&(b.atk==='volley'||b.atk==='summon'||b.atk==='rain')&&b.st!=='idle'?-1:1,6,dt);fmChew(r,dt);
  wfMaw(e,r,damp(r.mo,gr&&r.chw>.55?.45:gr||sr||fm||tl&&(b.atk==='grind'||b.atk==='volley'||b.atk==='summon'||b.atk==='nova'||b.atk==='rain')||b.st==='rec'&&b.atk==='volley'?1:0,gr||tl||sr?gr?16:5:3,dt));
  const ey=(Math.sin(e.t*(gr?20:3))>-.3)||tl;r.eyes.forEach(o=>o.visible=ey);
  if(!dvn&&r.dv>.05&&r.dv<.95&&Math.random()<dt*30)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.2,{scroll:0});
  if(gr){const w=r.cut.matrixWorld.elements;if(Math.random()<dt*45){const a=rnd(0,6.28),rd=rnd(2.6,3.8),dx=Math.cos(a)*rd,dy=Math.sin(a)*rd*.7;SG.add({x:w[12]+dx,y:Math.max(.3,w[13]+dy),z:w[14]+2,vx:-dx/.3,vy:-dy/.3,vz:-6.6,life:.3,s0:.05,s1:.02,c:CC(Math.random()<.5?0xffb000:0xc47a40),k:1,scroll:0})}
   if(Math.random()<dt*14)fx.smoke(R.x+rnd(-1.5,1.5),.2,rnd(-3,-8),PL.dust,1,.5,{vx:(e.x-R.x)*.8,vz:-7,vy:.4,life:.6,scroll:0})}
  else{if(Math.random()<dt*3)fx.smoke(e.x+rnd(-1.4,1.4),rnd(1.5,3.5),e.z+rnd(-.5,.5),PL.dust,1,.4,{vy:-1.2,life:.8,scroll:0});
   /* sabbia che cola dagli anelli */if(!dvn&&r.dv<.3&&Math.random()<dt*(SV.fx?16:7)){const w=r.segs[2+(Math.random()*4|0)].matrixWorld.elements;FXD.add({x:w[12]+rnd(-1.4,1.4),y:w[13]+rnd(0,.5),z:w[14]+rnd(1,1.5),vx:0,vy:0,vz:0,g:9,life:.8,s0:rnd(.05,.12),s1:0,ease:E.late,vr:3,c:CC(pick(WFS)),scroll:0,bounce:0,floor:.05})}}}
 else if(b.pl===1){/* Candore: le lastre si scostano per i raggi e scoprono il rover, ruota per il bullet hell, resta chiuso per evocare */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (niIntro): petali in volo b.pa, apertura b.iop, nucleo b.icore/b.ich, base b.ibase, aureola b.iorb */e.m.visible=!!b.ivis;const o=b.iop,t=b.ct;if(r.wasIq!==1){r.wasIq=1;r.rvG.rotation.set(0,0,0);r.rvG.position.set(0,0,0);r.fu=0;r.hpL=null}
   for(let k=0;k<12;k++){const q=r.pet[k],a=b.pa&&b.pa[k];let x=o*1.15,y=q.s*o*.35,z=0,rx=q.s*o*.12,ry=0,rz=-q.s*o*.3,sc=1;
    if(a){const u=(t-a.t0)/a.d;if(u<=0)sc=.001;else if(u<1){const f=1-E.outC(u);x+=a.x*f;y+=a.y*f;z+=a.z*f;rx+=a.rx*f;ry+=a.ry*f;rz+=a.rz*f;sc=Math.min(1,u*2.5)}}
    q.p.position.set(x,y,z);q.p.rotation.set(rx,ry,rz);q.p.scale.setScalar(Math.max(.001,sc))}
   r.op=o;r.core.scale.setScalar(Math.max(.001,(.2+b.icore)*(1+.15*Math.sin(e.t*8))));r.coreH.userData.i=b.ich;r.body.rotation.y+=dt*b.ispin;r.body.position.y=2.6+Math.sin(e.t*1.3)*.12*b.ibob;r.body.rotation.z=Math.sin(e.t*.7)*.05;
   r.orb.scale.setScalar(Math.max(.001,b.iorb));r.orb.rotation.y-=dt*(.6+b.ispin*.5);r.base.scale.setScalar(Math.max(.001,b.ibase));r.base.rotation.y+=dt*(.2+b.ispin*.1);return yy}
  cnAnim(e,dt)}/* tutto in src_candore.js */
 else if(b.pl===2){/* Dilago: tutto in src_dilago.js */dlAnim(e,dt);if(b.st==='enter'&&b.iq)return yy}
 else if(b.pl===3){/* Caldera: tutto in src_caldera.js */if(b.st==='enter'&&b.iq)e.m.scale.multiplyScalar(b.ipit);cdAnim(e,dt)}
 else{/* Numen: corpo, occhi e ali in src_numen.js; qui restano le braccia dell'artiglio e la costellazione */const at=b.atk,d=e.d,tl=b.st==='tele',rc=b.st==='rec',ent=b.st==='enter';yy=nmAnim(e,dt,yy,c);
  /* zampe: a riposo le punte restano sul pelo del mare; nell'artiglio si alzano ai lati del punto fissato e si chiudono */
  b.hgTr=Math.max(0,(b.hgTr||0)-dt);if(at==='hug'&&(tl&&c<.72||b.hgTr>0))b.hgX=damp(b.hgX==null?R.x:b.hgX,R.x,6,dt);
  const hw=at==='hug'&&(tl||rc)?b.hw||0:0;r.hwC=damp(r.hwC||0,hw,hw>r.hwC?4.5:3,dt);r.hcC=damp(r.hcC||0,at==='hug'&&b.hc?1:0,b.hc?22:6,dt);if(r.hwC>.002)VSM.copy(r.vg.matrixWorld).invert();
  const sea=(.55-yy/r.g.scale.y)/.86+.02;r.tipT=(r.tipT||0)-dt;
  /* ingresso: zampe raccolte sotto il corpo finche' non tocca il mare, poi si piantano */const lk=r.legK=damp(r.legK==null?1:r.legK,ent&&!b.ilegs?0:1,ent?14:6,dt);
  for(const a of r.hug){const sd=a.sd;VSA.set(lerp(sd*1.2,sd*3.9,lk),lerp(1.7,sea,lk),.6);
   if(r.hwC>.002){const X=b.hgX||0,ox=lerp(2.1,.2,r.hcC);VSB.set(X+sd*ox,lerp(1.4,.75,r.hcC),-.9).applyMatrix4(VSM);VSA.lerp(VSB,r.hwC)}
   a.H.copy(VSA);vsArm(a,r.hwC);a.h.quaternion.copy(a.qR).slerp(a.qC,Math.min(1,r.hwC*1.4));a.h.scale.setScalar(1+r.hwC*1.6);
   if(r.tipT<=0&&r.hwC<.05&&lk>.9){const w=a.h.matrixWorld.elements;SG.cross(w[12],.15,w[14],0xffe0b0,1.1,.06,.5,.8);fx.ring(w[12],.06,w[14],0xffb08a,1,.5)}}
  if(r.tipT<=0)r.tipT=rnd(1,2.2);
  /* costellazione: linee sottili di preavviso, poi si accendono */
  if(b.cs){const cs=b.cs;cs.t+=dt;cs.et-=dt;
   if(!cs.f){if(cs.et<=0){cs.et=.07;for(const q of cs.segs)SG.beam(q[0],.12,q[1],q[2],.12,q[3],0xff2a2a,.05,.1,.7);for(const q of cs.pts)SG.add({x:q[0],y:.35,z:q[1],vx:0,vy:0,vz:0,life:.1,s0:.2+.1*Math.random(),s1:.1,c:CC(0xfff4e0),k:1.1,scroll:0})}
    if(cs.t>=cs.W){cs.f=1;for(const q of cs.segs){SG.beam(q[0],.15,q[1],q[2],.15,q[3],0xff7a3a,.7,.5,.85);SG.beam(q[0],.15,q[1],q[2],.15,q[3],0xfff4e0,.18,.42,1.2)}for(const q of cs.pts)SG.cross(q[0],.4,q[1],0xfff4e0,1.6,.12,.6,1.1);
     shake(.25);SND.ar('vsStars',0);PP.ca=Math.max(PP.ca,.5);if(!dying)for(const x of cs.xc)if(Math.abs(R.x-x)<.55){if(hurt(d.dmg*.9,false)>0)stApply('emp',1.6);break}}}
   else if(cs.t>cs.W+.6)b.cs=null}}
 if(b.imp&&r.xImp.visible){/* aureola: pulsa da nero a rosso scuro (piu' veloce in furia, piena durante la carica), anelli cinetici, onda orizzontale a ogni picco */
  const tl=b.st==='tele',pu=.5+.5*Math.sin(e.t*(ph2?7.5:5.2)),hi=Math.min(1,pu+(tl?c*.8:0));
  r.impM.color.setRGB(.02+.42*hi,0,.006+.03*hi).multiplyScalar(HG);
  r.impT.rotation.y+=dt*(ph2?1.1:.6);r.xImp.position.y=r.impY+Math.sin(e.t*1.3)*.08;for(const k of r.impK)k.rotation.y+=dt*k.userData.sp*(ph2?1.7:1)*(tl?1+2.5*c:1);
  if(pu>.96&&!b.ipk){b.ipk=1;const w=r.xImp.matrixWorld.elements;fx.ring(w[12],w[13],w[14],0x8a0010,4.6,.9);SG.cross(w[12],w[13],w[14],0xb0001a,ph2?4.2:3,.22,.45,.55)}else if(pu<.5)b.ipk=0}
 if(ph2&&Math.random()<dt*12)FXG.add({x:e.x+rnd(-1.6,1.6),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(1,2),vz:0,life:.5,s0:.12,s1:0,c:CC(ARACC[b.pl]),scroll:0});
 return yy}
function bsDie(e){const b=e.bs;cnRays(b);AR.boss=null;sgClear();PT.dimT=1;b.sdy=0;if(b.pl===0)wfDie(e);else if(b.pl===3)cdDie(e);else if(b.pl===2)dlDie(e);else if(b.pl===1)cnDie(e);baHUD(null);arWarnHide();wormClear();dlClear();vfClear();b.cs=null;b.hw=b.hc=0;
 if(b.pl===4){/* Numen: nmDie, gli archi cadono uno alla volta e resta la stella */nmDie(e)}b.grind=0;ui('bossH').hidden=true;b.q.length=0;
 AR.chain={x:e.x,z:e.z,n:b.pl===4?40:12,t:0,pl:b.pl,imp:b.imp};AR.slowT=performance.now()+1100;timeScale=.3;SND.ar('bossDie',e.x);flashScreen('#ffffff',.8,.6);shake(.5);hitstop=.12;HAPT.bossBlow();
 for(const o of enemies)if(!o.dead&&!o.d.boss&&!o.d.crate)killE(o,null);for(const q of eshots)put(q.k,q.m);eshots.length=0;
 SV.bossK=(SV.bossK||0)+1;run.boss=(run.boss||0)+1}
/* Barra della vita del boss: entra DOPO il boss, in quattro tempi (tempi in BHT, scalati per l'Ascesa):
   attesa (il boss arriva, cartello) -> la cornice si apre dal centro -> il nome si scrive -> la vita si carica da sinistra a destra
   a scatti, con 12 tacche sonore che salgono di nota e accelerano, una testina bianca sul fronte e le tacche dei quarti che si accendono
   al passaggio -> aggancio (lampo, sobbalzo, riflesso che corre sulla barra, colpo sordo e accordo, vibrazione). Tutto a tempo di gioco
   (si ferma in pausa). Se il boss viene colpito mentre la barra si carica, mostra il minimo tra carica e vita reale. */
const BHT={open:.22,name:.42,fill:1.25,lock:.5,n:12},BH={t:0,on:0,ph:0,tk:0,q:0,k:-1,i:'',tr:'',hd:''};
const BHRM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const bhDur=imp=>(BHT.open+BHT.name+BHT.fill)*(imp?1.3:1);
/* il boss non prende danni durante l'ingresso e finche' la barra della vita non si e' agganciata (richiesta utente); ai colpi respinti un lampo bianco leggero */
function bsShield(e){if(e!==AR.boss||!e.bs)return false;const on=e.bs.st==='enter'||BH.on&&BH.ph<3;if(on&&T-(e.shT||0)>.14){e.shT=T;SG.flash(e.x+rnd(-.6,.6),(e.y||0)+rnd(1.5,3),e.z+1.2,0xffffff,.9,.1)}return on}
function bhArm(d){const h=ui('bossH');h.classList.remove('go','fl','lk','q1','q2','q3');h.hidden=true;BH.on=d>=0?1:0;BH.t=-Math.max(0,d);BH.ph=0;BH.tk=0;BH.q=0;BH.k=-1;BH.i=BH.tr=BH.hd='';
 if(BHRM&&BH.on){BH.t=99}}
function bhStep(dt,imp){const T=BHT,s=imp?1.3:1,t0=T.open*s,t1=t0+T.name*s,t2=t1+T.fill*s,h=ui("bossH");BH.t=window.__bhT!=null?window.__bhT:BH.t+dt;const t=BH.t;
 if(t<0)return 0;
 if(BH.ph===0){BH.ph=1;h.hidden=false;h.style.setProperty('--bs',s);void h.offsetWidth;h.classList.add('go');if(t<t2)SND.ar('bhOpen',0,imp?1:0)}
 if(t<t1)return 0;
 if(BH.ph===1){BH.ph=2;h.classList.add('fl');if(t<t2)SND.ar('bhCharge',0,T.fill*s)}
 if(t<t2){const u=(t-t1)/(T.fill*s),k=Math.pow(u,1.35),n=Math.floor(k*T.n);
  for(;BH.tk<n;BH.tk++)SND.ar('bhTick',0,BH.tk/T.n,imp?1:0);
  const q=Math.floor(k*4);if(q>BH.q){BH.q=q;if(q<4)h.classList.add('q'+q)}
  return Math.floor(k*48)/48}
 if(BH.ph===2){BH.ph=3;h.classList.remove('fl');h.classList.add('lk','q1','q2','q3');if(t<t2+.5){SND.ar('bhLock',0,imp?1:0);HAPT.play(imp?[16,40,12]:[10],1);if(imp)shake(.12)}}
 if(t>t2+T.lock){BH.on=0;h.classList.remove('lk')}
 return 1}
function arBossUI(dt){const e=AR.boss;if(!e&&AR.mid==null)return;if(e)baHUD(e);const f=e?clamp(e.hp/e.hp0,0,1):AR.mid;if(e)AR.bhp=f;let k=1;if(BH.on)k=bhStep(dt||0,e?!!e.bs.imp:!!run.asc);if(BH.on&&BH.ph===0)return;
 const v=Math.min(f,k);AR.btr=k<1?v:Math.max(f,damp(AR.btr,f,3,dt||1/60));
 const si=`scaleX(${v.toFixed(4)})`,st=`scaleX(${AR.btr.toFixed(4)})`,sh=`translateX(${(v*100).toFixed(2)}%)`;
 if(si!==BH.i){BH.i=si;ui('bossI').style.transform=si}if(st!==BH.tr){BH.tr=st;ui('bossTr').style.transform=st}if(k<1&&sh!==BH.hd){BH.hd=sh;ui('bossHd').style.transform=sh}}
function arTick(dt){
 if(AR.slowT&&performance.now()>AR.slowT){AR.slowT=0;if(!dying)timeScale=1}
 if(phase==='arena'&&arena&&!dying&&state==='play'){
  if(!AR.boss&&!arena.bd&&arena.pause<=0&&arena.wave>0){AR.hzT-=dt;if(AR.hzT<=0){AR.hzT=rnd(3.4,5.6)/(1+.1*cycle);arHazard(Math.random()<.6?R.x:LANES[rint(0,4)],0)}}}
 arHzUpd(dt);cnTick(dt);cdTick(dt);wormTick(dt);wfgTick(dt);dlTick(dt);nmTick(dt);vfTick(dt);naTick(dt);arBossUI(dt);
 const c=AR.chain;if(c){c.t+=dt;if(c.t>=.11){c.t=0;c.n--;const x=c.x+rnd(-2,2),y=rnd(.5,3.5),z=c.z+rnd(-1.2,1.2),k=rnd(.6,1.2);const id=[13,11,14,15,16][c.pl];if(c.pl===4){if(c.n%3===0)vxPop(x*1.2,y+2,z,.8,c.n%2?15:3,id)}else{vxPop(x,y+(c.pl===3?1:.3),z+(c.pl?0:1),k*(c.pl?.9:.6),GHR[id],id);if(c.pl===1)SND.ax('shatter',x,z);else if(c.pl===2){dlGobs(x,y*.6,z,4,5,.34);SND.es('h_goo',x,z)}else if(c.pl===3)cdShard(x,y+1,z,3,5,.5,{g:6})}if(c.pl!==4||c.n%4===0){SND.boom(x,z,1,true);shake(.12)}if(c.n>0)HAPT.bossPop((k-.6)/.6);
   if(c.n<=0){AR.chain=null;VX.add({k:3,r:GHR[[13,11,14,15,16][c.pl]],x:c.x,y:.07,z:c.z,md:2,w0:1,w1:18,e:1,life:.7});shake(.5);fovKick=4;HAPT.bossFinal();
    banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name);SND.ar('bossClear',c.x);if(arena)arena.bd=2;/* Numen: la stella ciano la accende nmTick */impUnlock(c.imp);if(c.imp){/* fine dell'Ascesa: croce di luce rosso scuro e anelli cinetici che si allargano */{const V=c.pl===4;if(!V){SG.cross(c.x,2.4,c.z,0xd0102a,17,1.1,1.9,2.2);SG.cross(c.x,2.4,c.z,0xffe0e0,8,.4,.85,1.4)}flashScreen(V?'#c8f6ff':'#3a0004',.55,1)}for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,1.2+k*.9,c.z,0x8a0010,9+k*3,1.1),k*160)}}}}
}
function arClear(){sgClear();wfgClear();cdFallEnd();nmFallEnd();naClear();cdClear();cnClear();wormClear();dlFallEnd();dlClear();vfClear();vsSky(1);skyEye(SV.planet);if(!ui('cin').hidden){CIN.k=0;CIN.lk=0;cinOn(false);if(!dying)timeScale=1}window.removeEventListener('pointerdown',wfTap);window.removeEventListener('pointerdown',niTap);window.removeEventListener('pointerdown',vrTap);window.removeEventListener('pointerdown',dsTap);if(DSL)DSL.visible=false;if(AR.cin){AR.cin=0;CIN.k=0;CIN.lk=0;cinOn(false)}AR.mk=null;AR.dk=null;for(const h of AR.hz){if(h.obj){h.obj.visible=false;AR.objPool[h.k].push(h.obj)}}AR.hz.length=0;for(const q of AR.stk){q.g.visible=false;AR.objPool[q.k].push(q.g)}AR.stk.length=0;arWarnHide();AR.boss=null;AR.chain=null;baHUD(null);ui('bossH').hidden=true;if(AR.slowT){AR.slowT=0}AR.hzT=4}
function arRings(){vsRings();{/* Deriva: il punto preso di mira, dello stesso raggio del danno */const e=AR.boss,b=e&&e.bs;if(b&&b.pl===3&&b.atk==='gaze'&&b.gzX!=null&&(b.st==='tele'||b.st==='rec'&&b.tt>.55)){const c=e.chg,lk=b.st==='rec'||c>.75;ring(b.gzX,.2,BHW*(lk?1:1.25-.25*c),0xff2a2a);if(lk)ring(b.gzX,.2,BHW*.5,0xff2a2a)}}for(const h of AR.hz){if(h.t<0)continue;const u=h.u||0,bl=Math.abs(Math.sin(u*u*Math.PI*7))>.35;ring(h.x,h.z,1.1*(1.25-.25*u),0xff2a2a);if(bl||u>.8)ring(h.x,h.z,1.32*(1.25-.25*u),0xff2a2a);ring(h.x,h.z,Math.max(.08,1.05*u),0xff2a2a);warnAt(h.x,1.35+Math.sin(T*9)*.1,h.z)}}
