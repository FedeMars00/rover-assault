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
const SGS={sky:null,flw:null,crk:[],drg:null,cur:-1};
PTOB.onda=a=>{const {B,S,rr}=fhTools(41),C=[0x7a3416,0x3a1a10,0x8a3a1a,0x4a2412];for(let k=0;k<4;k++)B(a,C[k],(rr()-.5)*.2,.5+k*.62,.25-k*.1,1.62,.66,1.1-k*.12,.2*(rr()-.5),.3*(rr()-.5),.16*(rr()-.5));for(let k=0;k<6;k++)B(a,C[k%4],(rr()-.5)*1.3,.4+rr()*2.4,.5+rr()*.3,.2+rr()*.6,.14+rr()*.4,.3+rr()*.4,rr()*3,rr()*3,rr()*3);S(a,0x8a8a8a,[-.6,2.4,.2],[-.2,3.3,.6],.12);S(a,0x5a5f68,[.4,2.5,.1],[.7,3.1,.7],.1);a.G=1;B(a,0xff2a2a,0,.06,.72,1.62,.06,.14);B(a,0xffb000,.2,1.1,.68,.5,.06,.05,0,0,.3);B(a,0xff6a00,-.4,1.9,.55,.36,.05,.05,0,0,-.4);a.G=0};
PTOB.stella=a=>{a('oct',0x050308,0,.8,0,1,1.5,1);for(let i=0;i<4;i++){const n=i*1.571;a('cone',0x050308,Math.cos(n)*.55,.8+Math.sin(n)*.7,0,.3,.7,.3,0,0,n-1.571)}a.G=1;a('tor',0xff2a2a,0,.05,0,1.7,1.7,1,Math.PI/2);a('oct',0xffffff,0,.8,0,.24,.36,.24);a.G=0};
const SGK=['sega','lastra','rovo','rock','stella'];/* ostacoli in fila del nuovo attacco della seconda meta' */
function sgClear(){if(SGS.cur===4)vsSky(1);SGS.cur=-1;if(SGS.sky)for(const q of SGS.sky.userData.pr)q.visible=false;if(SGS.sky)SGS.sky.visible=false;if(SGS.flw)SGS.flw.visible=false;for(const m of SGS.crk)m.visible=false;if(SGS.drg)SGS.drg.visible=false;PT.lanes.length=0;PT.dimT=PT.k==='passo'&&PT.lim?PT.dimT:1;ptObClear()}
function sgEnd(e){const b=e.bs;sgClear();PT.dimT=1;b.st='rec';b.tt=1.1;b.cd=1.2;e.inv=false;b.sdy=0;arWarnHide()}
/* va fatta adesso? prima a meta' vita, poi (dal secondo boss in avanti) verso il 22% */
const sgWant=(e,b)=>b.ph>1&&!(b.sgN>0)||b.sgN===1&&(run.boss||0)>0&&e.hp<e.hp0*.22;
function sgStart(e){const b=e.bs,s=SGN[b.pl];b.sgN=(b.sgN||0)+1;b.st='firma';b.ft=0;b.fk=0;b.fn=0;b.sf={l:foNear()};b.short=b.sgN>1;b.q.length=0;b.dash=0;b.grind=0;b.hw=b.hc=0;b.cs=null;arWarnHide();e.tchg=0;esClear();SGS.cur=b.pl;
 dmgNum(0,4.6,-9,rgT(s.n).toUpperCase(),0xffffff,'st');SND.ar('bossPhase',e.x);SND.ar('bossCharge',e.x,1.4);shake(.3);fovKick=3;HAPT.play([60,50,30],2);SV.sgT=SV.sgT||{};if(!SV.sgT[b.pl]){SV.sgT[b.pl]=1;toast(rgT(s.t),'warn')}
 if(b.pl===0)PT.dimT=.62;else if(b.pl===1){PT.dimT=.5;sgSky()}else if(b.pl===2){PT.dimT=.3;sgFlower()}else if(b.pl===3)PT.dimT=.5;else PT.dimT=.06}
/* danno ai boss: tetto morbido. n = danno al secondo che porterebbe alla durata voluta; oltre, l'eccesso conta sempre meno (un'arma 4 volte piu' forte
   finisce circa 1,4 volte prima); chi ne fa meno viene aiutato, fino a 3 volte. Il tetto guarda il danno tentato negli ultimi secondi, quindi vale per armi, oggetti ed effetti nel tempo */
function sgCap(e,dmg){const b=e.bs||(e.d.mid?e:null);if(!b)return dmg;const n=e.hp0/(b.Tn||40);b.raw=(b.raw||0)+dmg;const r=Math.max(b.rt||0,b.raw/2.5);let k=r>n?Math.pow(n/r,.78):Math.min(3,Math.pow(n/Math.max(r,n*.05),.7));if(b.st==='firma')k*=.35;return dmg*k}
function sgCapTick(b,dt){b.rt=b.raw=(b.raw||0)*Math.exp(-dt/2.5);b.rt/=2.5}
function sgTick(e,dt){const b=e.bs,pl=b.pl,d=e.d;b.ft+=dt;const t=b.ft;SGF[pl](e,b,d,t,dt);return 0}
const SGF=[sgFerro,sgVetro,sgFiore,sgDrago,sgBuio],sgN=(b,a,c)=>b.short?a:a+c;
/* ---------- Divoraferro: marea di ferro. Muri di rottami alti tre metri da un lato all'altro del mondo, un solo varco che si sposta ---------- */
function sgFerro(e,b,d,t,dt){const N=sgN(b,3,2),gap=cycle<2?1.75:1.5;
 if(t>1.1&&b.fk<N&&t>1.1+b.fk*gap){b.fk++;const s=ptSafe(b.sf,1,0,4),x0=LANES[s[0]];b.gx=x0;for(let i=0;i<5;i++)if(i!==s[0])ptOb('onda',LANES[i],-44,{v:12.5,d:d.dmg*.85,bob:i});for(const q of[4.9,6.5,8.1])for(const sd of[-1,1])ptOb('onda',sd*q,-44-Math.abs(q-4)*.6,{v:12.5,w:0,bob:q,s:1.15});SND.ar('wfSurge',0);shake(.3)}
 for(const o of PTO)if(o.k==='onda'&&Math.random()<dt*7){FXG.add({x:o.x+rnd(-.8,.8),y:rnd(1.6,3),z:o.z+.4,vx:rnd(-1,1),vy:rnd(1,4),vz:rnd(2,6),g:12,life:.6,s0:.08,s1:0,str:2,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:0});if(Math.random()<.35)fx.smoke(o.x,.3,o.z-1,PL.dust,1,1.2,{scroll:0})}
 if(Math.random()<dt*8)shake(.07);if(b.fk>=N&&t>1.1+N*gap+2.8)sgEnd(e)}
/* ---------- Serafino: il cielo diventa una vetrata, i raggi rimbalzano tra i prismi ai lati della strada ---------- */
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
   if(!fire)foWarn(j,r.x,-1.8,1.8,v/W)});
  if(fire&&!b.rh){b.rh=1;arWarnHide();PT.lanes=[];shake(.35);fovKick=2.5;SND.ar('bossSlam1',e.x);SND.bx('crystalBreak',R.x,0);HAPT.play([30,20,20]);if(!dying&&b.rays.some(r=>Math.abs(R.x-r.x)<.8))hurt(d.dmg*.9,true);for(const r of b.rays)fx.debris(r.x,.3,0,[0xdff6ff,r.c,0xffffff],6,5,.14,{scroll:0})}
  if(v>W+.35)b.rays=null}
 if(t>1.2+N*TT+1){for(const q of u.pr)q.visible=false;sgEnd(e)}}
/* ---------- Strangoliana: notte, un fiore immenso alle spalle, il polline segna la corsia sicura e le liane battono tutte le altre ---------- */
function sgFlower(){if(!SGS.flw){const g=new THREE.Group(),pk=new THREE.MeshBasicMaterial({color:0xff3cac,fog:false}),dk=new THREE.MeshBasicMaterial({color:0x8a1460,fog:false}),li=new THREE.MeshBasicMaterial({color:0xd8ff3c,fog:false});g.userData.p=[];
  for(const [n,l,w,m,z] of[[9,17,6,dk,-1],[9,13,4.6,pk,0],[7,8,3,dk,1]]){const im=new THREE.InstancedMesh(GEO.oct,m,n);im.frustumCulled=false;g.add(im);g.userData.p.push({im,n,l,w,z})}
  const c=new THREE.Mesh(GEO.sph,li);c.scale.set(4.4,4.4,2);c.position.z=2;g.add(c);g.position.set(0,9,-46);scene.add(g);SGS.flw=g}SGS.flw.visible=true;SGS.flw.userData.k=0;SGS.flw.scale.setScalar(.01)}
function sgFiore(e,b,d,t,dt){const N=sgN(b,3,2),TT=1.95,g=SGS.flw,out=t>1.5+N*TT;g.userData.k=damp(g.userData.k,out?0:1,out?5:1.6,dt);const k=g.userData.k;g.scale.setScalar(Math.max(.01,.25+.75*k)*(out?Math.max(.01,k):1));g.rotation.z+=dt*.08;
 for(const q of g.userData.p){for(let i=0;i<q.n;i++){const a=i/q.n*6.283+q.z*.3,op=.35+.65*k,r=q.l*.5*op;dummy.position.set(Math.cos(a)*r,Math.sin(a)*r,q.z);dummy.rotation.set(0,0,a-Math.PI/2);dummy.scale.set(q.w*op*(1+.05*Math.sin(t*2+i)),q.l,.8);dummy.updateMatrix();q.im.setMatrixAt(i,dummy.matrix)}q.im.instanceMatrix.needsUpdate=true}
 if(t>1.5&&b.fk<N&&t>1.5+b.fk*TT){b.fk++;b.sl=ptSafe(b.sf,1,0,4)[0];b.st0=t;b.sw=0;PT.lanes=LANES.filter((x,i)=>i!==b.sl);SND.ar('bossCall',LANES[b.sl])}
 if(b.sl!=null){const v=t-b.st0,x=LANES[b.sl];if(v<1.5)for(let i=0;i<(SV.fx?3:2);i++)if(Math.random()<dt*42)SG.add({x:x+rnd(-.55,.55),y:rnd(.15,1.1),z:rnd(-26,1.5),vx:0,vy:rnd(.1,.5),vz:rnd(6,10),life:.9,s0:.08,s1:.24,ease:E.bell,c:CC(Math.random()<.7?0xd8ff3c:0xffffff),k:1.1,scroll:0});
  if(!b.sw&&v>(cycle<2?.75:.6)){b.sw=1;let j=0;for(let i=0;i<5;i++)if(i!==b.sl)vineLash(LANES[i],e,{dmg:d.dmg*.85},.08*j++);e.pu=1.2;SND.ar('bossSlam2',e.x)}if(v>1.75){b.sl=null;PT.lanes=[]}}
 if(out&&t>1.5+N*TT+.9)sgEnd(e)}
/* ---------- Drago di Pyros: si tuffa sotto la strada, le crepe si accendono ed eruttano, poi scavalca la pista in un arco di fuoco ---------- */
function sgCrack(i){let m=SGS.crk[i];if(!m){const g=fhGeometry('sg_crk',a=>{const {B,rr}=fhTools(77);a.G=1;let x=0;for(let k=0;k<20;k++){const nx=(rr()-.5)*.7,z=-k*1.75,L=Math.hypot(nx-x,1.75),r=Math.atan2(nx-x,-1.75);B(a,0xff6a00,(x+nx)/2,.05,z-.87,.3,.03,L+.1,0,-r+Math.PI,0);B(a,0xfff07a,(x+nx)/2,.07,z-.87,.1,.03,L,0,-r+Math.PI,0);if(k%3===0)B(a,0xff6a00,nx+(rr()-.5)*.5,.05,z,.12,.03,.9,0,rr()*3,0);x=nx}a.G=0;B(a,0x000000,0,-1,0,.01,.01,.01)});if(!PT.gmO)PT.gmO=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false});m=SGS.crk[i]=new THREE.Mesh(g.userData.glow,PT.gmO);m.frustumCulled=false;scene.add(m)}return m}
function sgDragM(){if(SGS.drg)return SGS.drg;const g=fhGeometry('sg_drg',a=>{a('dode',0x4a1a10,0,0,0,2.2,2,2.4);a('dode',0x2a1a17,0,.3,.4,1.8,1.7,2);a('cone',0xe8c8a0,0,1.4,0,.6,1.7,.8,-.4,0,0);for(const s of[-1,1])a('cone',0xe8c8a0,s*1,.4,0,.4,1.2,.4,0,0,-s*1.2);a.G=1;a('dode',0xff6a00,0,-.65,0,1.4,1,1.7);a.G=0}),h=new THREE.Group();h.userData.l=[[g,FHB.mat],[g.userData.glow,PT.gmO]].map(([q,m])=>{const im=new THREE.InstancedMesh(q,m,18);im.frustumCulled=false;h.add(im);return im});scene.add(h);h.visible=false;return SGS.drg=h}
function sgDrago(e,b,d,t,dt){const N=sgN(b,2,1),TT=1.9,L0=1.3+N*TT;
 if(t<1.2){b.sdy=-9*E.inC(sat(t/1));if(t>.25)e.inv=true;if(Math.random()<dt*40)fx.fire(e.x+rnd(-2,2),.3,e.z+rnd(-1,1),1.1);if(!b.fk0){b.fk0=1;fx.ring(e.x,.06,e.z,0xff6a00,8,.7);shake(.5)}}
 if(t>1.3&&b.fk<N&&t>1.3+b.fk*TT){b.fk++;const s=ptSafe(b.sf,cycle<2?2:1,0,4);b.cr=[0,1,2,3,4].filter(i=>!s.includes(i));b.ct0=t;b.ce=0;PT.lanes=b.cr.map(i=>LANES[i]);b.cr.forEach((i,k)=>{const m=sgCrack(k);m.position.set(LANES[i],0,3);m.visible=true;m.scale.set(1,1,.01)});SND.ar('wfRumble',0,1.4)}
 if(b.cr){const v=t-b.ct0,W=cycle<2?1.15:1;b.cr.forEach((i,k)=>{const m=SGS.crk[k];m.scale.z=Math.min(1,v/.45);m.scale.x=(.5+1.1*sat(v/W))*(1+.2*Math.sin(t*26));if(v>.5&&v<W&&Math.random()<dt*14)SG.add({x:LANES[i]+rnd(-.3,.3),y:.1,z:rnd(-14,1),vx:0,vy:rnd(1.5,3),vz:0,life:.5,s0:.13,s1:0,c:CC(0xff9a2f),k:1,scroll:0})});
  if(v>=W&&!b.ce){b.ce=1;shake(.5);fovKick=3;SND.ar('bossSlam3',0);HAPT.play([50,30,30]);for(const i of b.cr)for(let k=0;k<6;k++){const z=1-k*3.6;SG.beam(LANES[i],0,z,LANES[i]+rnd(-.3,.3),rnd(5,8),z,0xff6a00,1.1,.5,1);SG.beam(LANES[i],0,z,LANES[i],4,z,0xfff07a,.4,.35,1);fx.fire(LANES[i],.6,z,1.1);if(k<3)fx.debris(LANES[i],.4,z,BOSS[3].deb,3,7,.2,{scroll:0})}if(!dying&&b.cr.some(i=>Math.abs(R.x-LANES[i])<.8))hurt(d.dmg*.95,true)}
  if(v>W+.35){for(const m of SGS.crk)m.visible=false;b.cr=null;PT.lanes=[]}}
 if(t>L0){/* salto: arco da una sponda all'altra sopra la strada, davanti al rover; ne cadono brace e pietre segnate a terra */if(!b.lp){b.lp=1;b.ls=Math.random()<.5?-1:1;sgDragM().visible=true;SND.ar('bossRoar',b.ls*4);for(const [i,x] of[R.x,...LANES.filter(x=>Math.abs(x-R.x)>1).sort(()=>Math.random()-.5).slice(0,2)].entries())arHazard(x,.35+i*.22)}
  const v=(t-L0)/2.1,ims=SGS.drg.userData.l,n=18;for(let i=0;i<n;i++){const u=v*1.75-i*.042,on=u>0&&u<1,a=Math.PI*u,x=-b.ls*Math.cos(a)*11,y=Math.sin(a)*8.2-1.4,s=on?(i===0?1.35:1.15-.045*i):.001;dummy.position.set(x,y,-11+Math.sin(u*6+i*.2)*.6);dummy.rotation.set(0,b.ls*Math.PI/2,Math.cos(a)*b.ls*-.9);dummy.scale.setScalar(s);dummy.updateMatrix();for(const m of ims)m.setMatrixAt(i,dummy.matrix);if(on&&Math.random()<dt*9){fx.fire(x,y,-11,.9);FXG.add({x,y,z:-11,vx:rnd(-1,1),vy:-1,vz:rnd(0,3),g:8,life:.9,s0:.12,s1:0,c:CC(0xff6a00),scroll:0})}}
  for(const m of ims)m.instanceMatrix.needsUpdate=true;if(v>.05&&v<.12||v>.55&&v<.62)shake(.2);
  if(v>1){SGS.drg.visible=false;const w=sat((t-L0-2.1)/.9);b.sdy=-9*(1-E.outC(w));if(!b.up){b.up=1;PT.dimT=1;fx.ring(e.x,.06,e.z,0xff6a00,8,.7);shake(.5);SND.ar('bossRise',0)}if(w>=1)sgEnd(e)}}}
/* ---------- Vespera: tutto diventa sagoma nera contro il cielo; le stelle tornano su e solo le scie di quelle che cadono fanno luce ---------- */
function sgBuio(e,b,d,t,dt){const N=sgN(b,5,3),gap=cycle<2?1.05:.92,out=t>1.4+N*gap+1.4;PT.dimT=out?1:.06;if(SKYF.h&&!out)vsSky(1.7);
 if(Math.random()<dt*(SV.fx?34:16)&&!out){const x=(Math.random()<.5?-1:1)*rnd(4.6,22),z=rnd(-50,-4);SG.add({x,y:0,z,vx:0,vy:rnd(5,11),vz:0,life:1.6,s0:.16,s1:.03,c:CC(pick([0xd8fff0,0x6ae0c0,0xffffff])),k:1,scroll:0})}
 if(t>1.4&&b.fk<N&&t>1.4+b.fk*gap){b.fk++;const s=ptSafe(b.sf,cycle<2?2:1,0,4);for(let i=0;i<5;i++)if(!s.includes(i))ptOb('stella',LANES[i],-40,{v:15,d:d.dmg*.6,sp:0});SND.ar('vsLull',e.x);fx.ring(e.x,5,e.z+1,0xd8fff0,4,.6)}
 for(const o of PTO)if(o.k==='stella'){SG.add({x:o.x+rnd(-.1,.1),y:.8,z:o.z-.3,vx:0,vy:.4,vz:-3,life:.5,s0:.42,s1:.04,c:CC(0xff7ae0),k:.8,scroll:0});if(Math.random()<.5)SG.add({x:o.x,y:.8,z:o.z,vx:0,vy:0,vz:0,life:.2,s0:.55,s1:.2,c:CC(0xffffff),k:.8,scroll:0})}
 if(out&&t>1.4+N*gap+2.2){if(SKYF.h)vsSky(1);e.r.skyL=-1;sgEnd(e)}}
/* nuovo attacco della seconda meta' (atk 'file'): tre-quattro file di ostacoli propri del boss, che avanzano con corsie libere concatenate */
function sgRows(e){const b=e.bs,k=SGK[b.pl],n=cycle<2?3:4,st={l:foNear()};for(let i=0;i<n;i++)b.q.push({t:i*.85,f:()=>{if(e.dead)return;ptRow(k,e.z+3,ptSafe(st,i===0||cycle<2?2:1,0,4),{v:9.5,d:e.d.dmg*.55,sp:k==='sega'?9:k==='rock'?6:0,hop:k==='rock',hp:k==='lastra'?4*rgU()*3:0});for(const x of LANES)fx.smoke(x,.3,e.z+3,PL.dust,1,.6,{scroll:0});SND.ar('bossSlam'+b.pl,e.x);shake(.12)}});e.pu=1.2;b.tt=n*.85+.4}
