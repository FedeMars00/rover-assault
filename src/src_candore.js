//@@DATA
//@@CODE
/* ================= CANDORE, boss di Manes: le dodici lastre recitano (4.10.0, richiesta utente: animazioni del boss e degli attacchi molto migliori) =================
 Il modello e' quello della 4.2.0 (src_arena). Qui le lastre sono dodici attori con una molla ciascuno: ogni stato da' a ogni lastra un bersaglio (T posizione, R giro, spazio di r.body)
 e la molla ce la porta, quindi non ci sono mai scatti e ogni posa ha il suo rimbalzo. Il rover dentro (r.rvG) guarda sempre il giocatore.
 attesa = scrigno che respira; beam = due ante si aprono e una lastra specchio si mette sopra ogni corsia segnata, il raggio rimbalza li'; spin = giostra; summon = si piantano a terra;
 rain = le alte volano via dallo schermo e sono LORO a cadere; file = parete che si abbatte e fa salire le lastre in fila; firma = galleria di specchi; morte = scoppiano e resta il rover, che si spegne.
 MAI ottaedri, bipiramidi o aperture a stella (docs/boss.md). Tempi, danni e larghezze dei colpi non sono cambiati. */
const CNP=new THREE.Vector3(),CNQ=new THREE.Quaternion(),CNQ2=new THREE.Quaternion(),CNE=new THREE.Euler(0,0,0,'YXZ'),CNM=new THREE.Matrix4(),CN1=new THREE.Vector3(1,1,1),CNSC=new THREE.Vector3(),CNY=new THREE.Vector3(0,1,0),CNF=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-Math.PI/2),CN={fall:null};
const cnX=(e,x)=>(x-e.x)/1.45,cnYl=y=>y/1.45-2.6;
/* una volta per modello: posa di casa di ogni lastra e matrici per tornare dal bersaglio al gruppo p */
function cnInit(r){if(r.cn)return;r.cn=1;r.phi=0;r.ev=1.5;r.pet.forEach((q,k)=>{q.pv.updateMatrix();q.q.updateMatrix();CNM.compose(q.q.position,q.q.quaternion,CN1);const H=q.pv.matrix.clone().multiply(CNM);q.hp=new THREE.Vector3();q.hq=new THREE.Quaternion();H.decompose(q.hp,q.hq,CNSC);q.qi=CNM.clone().invert();q.pi=q.pv.matrix.clone().invert();
  q.P=q.hp.clone();q.Q=q.hq.clone();q.V=new THREE.Vector3();q.T=q.hp.clone();q.R=q.hq.clone();q.K=70;q.D=10;q.k=k;q.i=k>>1})}
function cnPut(q){CNM.compose(q.P,q.Q,CN1).premultiply(q.pi).multiply(q.qi).decompose(q.p.position,q.p.quaternion,CNSC)}
/* bersaglio diretto: giro yaw/pitch/roll con 0 = faccia verso il giocatore */
function cnTo(q,x,y,z,yaw,pit,rol,K,D){q.T.set(x,y,z);q.R.setFromEuler(CNE.set(pit||0,yaw||0,rol||0)).multiply(CNF);q.K=K||70;q.D=D||10}
/* scrigno: casa girata di phi, allargata di o, respiro w */
function cnShell(r,q,o,w,K,D){CNQ2.setFromAxisAngle(CNY,r.phi);q.T.copy(q.hp).applyQuaternion(CNQ2);const l=Math.hypot(q.T.x,q.T.z)||1,k=o+w;q.T.x+=q.T.x/l*k;q.T.z+=q.T.z/l*k;q.T.y+=q.s*k*.3;q.R.copy(CNQ2).multiply(q.hq);q.K=K||70;q.D=D||10}
function cnStep(r,dt){const h=dt>.02?2:1,d=dt/h;for(const q of r.pet){for(let j=0;j<h;j++){q.V.addScaledVector(CNP.subVectors(q.T,q.P),q.K*d).multiplyScalar(Math.exp(-q.D*d));q.P.addScaledVector(q.V,d)}q.Q.slerp(q.R,1-Math.exp(-(q.K*.16)*dt));cnPut(q)}}
function cnReset(r){if(!r.cn)return;for(const q of r.pet){q.P.copy(q.hp);q.Q.copy(q.hq);q.V.set(0,0,0);q.p.scale.setScalar(1);q.p.visible=true;cnPut(q)}r.rvG.position.set(0,0,0);r.rvG.rotation.set(0,0,0);r.rvG.scale.setScalar(1);r.orb.visible=r.base.visible=true;r.orb.scale.setScalar(1);r.orb.position.y=2.35;r.fu=0;r.cy=null}
/* punto del mondo -> lastra q, per i raggi */
function cnW(e,q,o){return o.set(e.x+q.P.x*1.45,(q.P.y+2.6)*1.45,e.z+q.P.z*1.45)}
function cnIdle(e,dt){const r=e.r;cnInit(r);r.phi+=dt*.45;r.pet.forEach(q=>cnShell(r,q,.03,.05*Math.sin(e.t*1.4-q.k*.5)));cnStep(r,dt)}
function cnAnim(e,dt){const b=e.bs,r=e.r,c=e.chg||0,ph2=b.ph>1,t=e.t;cnInit(r);
 if(r.wasIq!==0){r.wasIq=0;r.phi=r.body.rotation.y%6.283;r.rvG.rotation.y=r.phi;r.body.rotation.y=0;for(const q of r.pet){cnShell(r,q,0,0);q.P.copy(q.T);q.Q.copy(q.R);q.V.set(0,0,0)}}
 const tl=b.st==='tele',rc=b.st==='rec',a=b.atk,bm=a==='beam'&&(tl||rc&&b.tt>.32),fm=b.st==='firma';let sp=ph2?.95:.5,lamp=.45,li=.06,oy=2.35,os=1,osp=1.1,fz=0;
 const br=q=>.05*Math.sin(t*1.5-q.k*.55)+(ph2?.05+.03*Math.sin(t*23+q.k*2):0);
 /* furia: scoppiano in fuori e si richiudono di schianto */
 if(ph2&&!r.fu){r.fu=1;for(const q of r.pet){const l=Math.hypot(q.P.x,q.P.z)||1;q.V.set(q.P.x/l*rnd(11,17),rnd(-2,7),q.P.z/l*rnd(9,14))}for(let k=0;k<9;k++)cnSpike(e.x+rnd(-3,3),e.z+rnd(-.6,3),rnd(.7,1.3),rnd(0,.2),.7)}
 /* colpito forte: una lastra a caso rincula */
 if(r.hpL!=null&&r.hpL-e.hp>e.hp0*.012){const q=pick(r.pet);q.V.z-=5;q.V.x+=rnd(-3,3);r.hpL=e.hp}else if(r.hpL==null||r.hpL<e.hp)r.hpL=e.hp;
 if(bm||fm&&b.rays){/* ante: tre lastre alte per lato, chiuse e poi spalancate; il faro resta scoperto in mezzo */const op=fm?1:tl?E.outB(sat((c-.18)/.4)):1,cl=tl&&!fm?sat(c/.18):1;
  for(const q of r.pet)if(q.s>0){const sd=q.i%2?1:-1,j=q.i>>1;cnTo(q,sd*lerp(.42+.1*j,1.25+.62*j,op),.3-.12*j+.06*Math.sin(t*2+q.k),.75-.42*j-.3*op,sd*lerp(.05,.5+.22*j,op),0,sd*-.07*j,95,12)}
  let m=0;for(const q of r.pet)if(q.s<0){const n=fm?0:b.lanes.length;if(m<n&&(!tl||c>.12)){const x=cnX(e,b.lanes[m]);/* specchio sopra la corsia, inclinato a 45 gradi */cnTo(q,x,cnYl(2.75)+.07*Math.sin(t*5+m),2.5,Math.atan2(-x,1.6)*.35,.72+(rc?.12*Math.sin(t*50):0),0,60,9);q.mi=m}
   else{const j=m-n;cnTo(q,(j-1.5)*.95,-1.15+.05*Math.sin(t*3+j),-1.1,0,-.35,0,60,10)}m++}
  lamp=.5+.75*(fm?1:c||(rc?.9:0));li=.1+.75*(tl?c:rc?1:.6);oy=2.95;os=1.35;osp=3+6*c;fz=.45*cl;sp=.5}
 else if(b.spin>0||tl&&a==='spin'){/* giostra: tutte in piedi in cerchio, inclinate in fuori dalla velocita' */const k=b.spin>0?1:E.outC(sat(c*1.3)),rv=b.spin>0;if(rv)b.spin-=dt;sp=rv?(ph2?9:6.5):1+5*c*c;
  r.pet.forEach(q=>{const an=r.phi+q.k*.5236,R0=lerp(1,1.95+.12*Math.sin(t*9+q.k*2),k);cnTo(q,Math.sin(an)*R0,(q.s>0?.32:-.5)*(1-.2*k)+.22*Math.sin(an*2+t*3)*k,Math.cos(an)*R0,an,-.42*k,.16*k,rv?170:80,rv?15:11)});
  lamp=.7+.2*Math.sin(t*20);li=.3;oy=.1;os=1.9;osp=7;fz=0}
 else if(a==='summon'&&(tl||rc&&b.tt>.25)){/* le basse si piantano a terra attorno, le alte si stringono e tremano */const k=tl?E.inC(sat((c-.25)/.35)):1;
  for(const q of r.pet)if(q.s<0){const an=q.i*1.047+.5;cnTo(q,Math.sin(an)*2.05,lerp(-.2,-2.05,k),Math.cos(an)*1.75,an,.32,.1*(q.i%2?1:-1),lerp(70,240,k),lerp(9,17,k))}else{cnShell(r,q,-.1,.02*Math.sin(t*40+q.k*2));q.T.y+=.25+.2*c}
  if(tl&&k>.95&&!r.pl){r.pl=1;shake(.18);SND.ax('shatter',e.x,e.z);for(let j=0;j<6;j++){const an=j*1.047+.5;cnSpike(e.x+Math.sin(an)*3,e.z+Math.cos(an)*2.6,.7,0,.8)}}lamp=.6+.4*Math.sin(t*14)*c;li=.2+.3*c;oy=-2.1;os=1.75;osp=3;sp=0}
 else if(a==='rain'&&(tl||rc&&b.tt>.06)){/* quattro alte partono verso il cielo una dopo l'altra: sono quelle che cadranno */let j=0;for(const q of r.pet)if(q.s>0&&j<4){const g=tl?sat((c-.2-j*.13)/.28):1;if(g>0&&g<1&&!q.up){q.up=1;fx.ring(e.x+q.P.x*1.45,.1,e.z+q.P.z*1.45,0xdff6ff,1.8,.3);SND.whoosh(e.x,'sciame')}
    if(g>0)cnTo(q,q.hp.x*1.2,.4+11*E.inC(g),q.hp.z*1.2,0,.1,g*3,220,16);else cnTo(q,q.hp.x*1.15,.15-.35*c,q.hp.z*1.15,0,0,0);j++}else cnShell(r,q,-.06,br(q));lamp=.55;li=.25;oy=2.6;osp=4;sp=.2}
 else if(a==='file'&&(tl||rc&&b.tt>.2)){/* parete: dieci lastre in riga davanti al rover, si alzano e si abbattono */const dn=rc?1:0,up=E.outC(sat((c-.15)/.6));let j=0;for(const q of r.pet){if(j<5){cnTo(q,(j-2)*1.1,dn?-2.5:lerp(-.6,.9,up)+.05*Math.sin(t*30+j)*c,2,0,dn?0:-.3*up,.05*(j%2?1:-1),dn?320:90,dn?18:11);j++}else cnShell(r,q,.02,br(q))}lamp=.6;li=.25;osp=3;sp=.3}
 else if(tl||rc&&(a==='volley'||a==='nova')&&b.tt>.3){/* sventagliata: si gonfia e a ogni colpo rilascia */const k=tl?c:.6+.4*Math.sin(t*12);r.pet.forEach(q=>cnShell(r,q,.12+(a==='nova'?.85:.45)*k,br(q),110,11));lamp=.5+.4*k;li=.1+.5*k;osp=3;sp=1.4}
 else if(fm){r.pet.forEach(q=>cnShell(r,q,.5+.12*Math.sin(t*3+q.k),0));sp=1.6;li=.35;lamp=.8;oy=2.8;os=1.3}
 else{r.pl=0;r.pet.forEach(q=>{cnShell(r,q,.02,br(q));q.up=0;q.mi=null});/* ogni tanto una lastra scivola fuori e torna al suo posto con un colpo secco */r.ev-=dt;if(r.ev<=0){r.ev=rnd(.9,2.2)*(ph2?.5:1);const q=pick(r.pet),l=Math.hypot(q.P.x,q.P.z)||1;q.V.x+=q.P.x/l*5.5;q.V.z+=q.P.z/l*5.5;q.V.y+=rnd(-1,2)}}
 r.spin=damp(r.spin,sp,b.spin>0?5:3,dt);r.phi+=dt*r.spin;cnStep(r,dt);
 /* il rover dentro guarda il giocatore e si affaccia quando le ante si aprono */
 const ya=-Math.PI/2+clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5);let dy=(ya-r.rvG.rotation.y)%6.2832;if(dy>3.1416)dy-=6.2832;if(dy<-3.1416)dy+=6.2832;r.rvG.rotation.y+=dy*(1-Math.exp(-3*dt));r.rvG.position.z=damp(r.rvG.position.z,fz,5,dt);r.rvG.position.x=ph2?.03*Math.sin(t*31):0;
 const fl=ph2&&Math.sin(t*17)+Math.sin(t*41)>1.5?.5:1;r.core.scale.setScalar(Math.max(.05,lamp*fl*(1+.12*Math.sin(t*8))));r.coreH.userData.i=damp(r.coreH.userData.i,li*fl,9,dt);
 r.body.position.y=2.6+Math.sin(t*1.3)*.1;r.body.rotation.y=0;r.body.rotation.z=Math.sin(t*.7)*.03;r.orb.position.y=damp(r.orb.position.y,oy,5,dt);r.orb.scale.setScalar(damp(r.orb.scale.x,os,5,dt));r.orb.rotation.y-=dt*osp;r.base.rotation.y+=dt*(.35+r.spin*.12);
 if(tl&&(bm||a==='volley'||a==='nova')&&Math.random()<dt*46){const an=rnd(0,6.28),rr=rnd(2.2,3.6),dx=Math.cos(an)*rr,dy2=rnd(-1.2,1.8),dz=Math.abs(Math.sin(an))*rr*.7;SG.add({x:e.x+dx,y:3.7+dy2,z:e.z+1+dz,vx:-dx/.32,vy:-dy2/.32,vz:-dz/.32,life:.32,s0:.07,s1:.02,c:CC(Math.random()<.5?0xdff6ff:0x7a5cff),k:1.2,scroll:0})}}
/* ---------- raggi: segmenti veri (anima bianca, guscio blu che si legge anche sulla neve), non macchie di luce ---------- */
function csMk(){const g=new THREE.Group(),c=new THREE.Mesh(GEO.box,GL(0xffffff)),s=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:0x3f7ae0,transparent:true,opacity:.8,depthWrite:false,fog:false}));g.add(c);g.add(s);g.userData={c,s};return g}
function cnSeg(m,ax,ay,az,bx,by,bz,w,wc,u){u=u==null?1:u;bx=lerp(ax,bx,u);by=lerp(ay,by,u);bz=lerp(az,bz,u);const l=Math.hypot(bx-ax,by-ay,bz-az);m.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);m.lookAt(bx,by,bz);m.userData.s.scale.set(w,w,l);m.userData.c.scale.set(wc,wc,l+.02);m.userData.s.visible=w>.001;m.visible=l>.05}
const cnRays=b=>{if(b&&b.rays){for(const r of b.rays)if(r.m)for(const m of r.m)put('cseg',m);b.rays=null}};
const CNB=[];
/* raggio che si accende di colpo, pulsa e si assottiglia */
function cnBeam(ax,ay,az,bx,by,bz,w,life,delay,col){CNB.push({a:[ax,ay,az,bx,by,bz],w,life,t:-(delay||0),col:col||0x3f7ae0,m:null})}
/* ---------- ghiaccio che spunta: un solo InstancedMesh, ciuffi di tre schegge che crescono, restano e si sbriciolano ---------- */
const CNK=[];let CNKM=null;const CNKN=110;
const CNGHI=a=>{a('cone',0x3f7ae0,0,.5,0,.46,1.5,.46,.1,.4,-.06);a('cone',0x9fd0f0,.3,.3,.12,.32,.95,.32,.2,0,-.42);a('cone',0x2a5cb8,-.28,.28,-.05,.3,.85,.3,-.1,0,.45);a('cone',0xdff6ff,.05,.2,.3,.24,.6,.24,.5,0,.05);a.G=1;a('box',0x9ff3ff,.02,.72,.17,.05,.75,.05,.12,0,-.06);a.G=0};
function cnSpike(x,z,s,delay,life){if(CNK.length>=CNKN)CNK.shift();CNK.push({x,z,s,t:-(delay||0),l:life||.7,r:rnd(0,6.28),q:0})}
function cnTick(dt){if(CN.fall)cnFall(dt);
 for(let i=CNB.length-1;i>=0;i--){const o=CNB[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('cseg',csMk);o.m.userData.s.material.color.setHex(o.col)}const u=o.t/o.life;if(u>=1){put('cseg',o.m);CNB.splice(i,1);continue}const k=(u<.12?lerp(.4,1.5,u/.12):lerp(1.2,0,E.inC((u-.12)/.88)))*(1+.14*Math.sin(o.t*70));cnSeg(o.m,...o.a,o.w*k,o.w*.42*k,Math.min(1,o.t/.06))}
 if(CNK.length||CNKM&&CNKM[0].count){if(!CNKM){const g=fhGeometry('po_cnghi',CNGHI);if(!PT.gmO)PT.gmO=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false});CNKM=[[g,FHB.mat],[g.userData.glow,PT.gmO]].map(([a,m])=>{const im=new THREE.InstancedMesh(a,m,CNKN);im.frustumCulled=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(im);return im})}
  let n=0;for(let i=CNK.length-1;i>=0;i--){const o=CNK[i];o.t+=dt;if(o.t<0)continue;if(!o.q){o.q=1;if(Math.random()<.4)fx.debris(o.x,.2,o.z,BOSS[1].deb,2,3,.09,{scroll:0})}const u=o.t/.13,v=(o.t-o.l)/.22;if(v>=1){CNK.splice(i,1);continue}if(v>0&&o.q<2){o.q=2;fx.debris(o.x,.4*o.s,o.z,BOSS[1].deb,3,3,.1,{scroll:0})}
   const g=(u<1?E.outB(u):1)*(v>0?1-v:1);dummy.position.set(o.x,-.05,o.z);dummy.rotation.set(0,o.r,0);dummy.scale.set(o.s*(.55+.45*g),Math.max(.001,o.s*g),o.s*(.55+.45*g));dummy.updateMatrix();for(const m of CNKM)m.setMatrixAt(n,dummy.matrix);n++}for(const m of CNKM){m.count=n;m.instanceMatrix.needsUpdate=true}}}
function cnClear(){cnFallEnd();for(const o of CNB)if(o.m)put('cseg',o.m);CNB.length=0;CNK.length=0;if(CNKM)for(const m of CNKM)m.count=0}
/* RAGGI (beam): faro -> specchio -> tutta la corsia. Danno e larghezza come prima */
function cnFire(e,b,d){const r=e.r;let hit=false;const mir=r.pet.filter(q=>q.s<0);r.core.getWorldPosition(WFV);const cx=WFV.x,cy=WFV.y,cz=WFV.z;
 b.lanes.forEach((x,i)=>b.q.push({t:i*.07,f:()=>{if(e.dead)return;const q=mir[i];cnW(e,q,WFA);const mx=x,my=WFA.y,mz=WFA.z;cnBeam(cx,cy,cz,mx,my,mz,.3,.5);cnBeam(mx,my,mz,x,.12,4.5,.95,.62,.02);SG.flash(mx,my,mz,0xdff6ff,1.7,.18);q.V.y+=5;q.V.z-=6;
  for(let k=0;k<11;k++){const z=lerp(mz+1.6,3.4,k/10);cnSpike(x+rnd(-.42,.42),z,rnd(.75,1.25)*(Math.abs(z)<1.3?.5:1),.1+k*.026,.75+rnd(0,.35));if(k%2)fx.smoke(x+rnd(-.5,.5),.15,z,0xdff6ff,1,.5,{vy:rnd(.6,1.6),life:.5,scroll:0})}
  SND.ax('shatter',x,-2);if(!dying&&!hit&&Math.abs(R.x-x)<BHW){hit=true;if(hurt(d.dmg,false)>0)stApply('gelo',1.4)}}}))}
/* ---------- morte: le lastre si fermano, si crepano e saltano; il rover cade, il faro sfarfalla e si spegne ---------- */
function cnDie(e){const r=e.r;cnInit(r);CN.fall={m:e.m,r,t:0,x:e.x,z:e.z,s:0,vy:0,b:0};for(const q of r.pet){q.w=[rnd(-9,9),rnd(-9,9),rnd(-9,9)];q.sh=rnd(.85,1.5);q.dn=0}}
function cnFall(dt){const F=CN.fall,r=F.r,m=F.m;F.t+=dt;const t=F.t,T0=.32;if(t>3.4){cnFallEnd();return}
 if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);m.position.set(F.x,0,F.z);r.body.rotation.set(0,0,0);r.body.position.y=2.6;r.orb.visible=r.base.visible=t<T0;r.g.visible=true;
 if(t<T0){for(const q of r.pet){q.T.copy(q.P);q.P.x+=rnd(-.02,.02);q.P.y+=rnd(-.02,.02);cnPut(q)}r.core.scale.setScalar(1.6+rnd(-.3,.3));r.coreH.userData.i=1.2}
 else{if(!F.s){F.s=1;shake(.5);fovKick=4;fx.ring(F.x,.08,F.z,0xffffff,9,.7);fx.ring(F.x,3.6,F.z,0x9ff3ff,6,.5);SND.bx('crystalBreak',F.x,F.z);for(let k=0;k<14;k++)cnSpike(F.x+rnd(-4,4),F.z+rnd(-1,5),rnd(.6,1.5),rnd(0,.25),1.1);for(const q of r.pet){const l=Math.hypot(q.P.x,q.P.z)||1;q.V.set(q.P.x/l*rnd(3.5,7)+rnd(-1,1),rnd(2.5,7),q.P.z/l*rnd(2,5)+rnd(.5,3))}}
  for(const q of r.pet){if(q.dn)continue;q.V.y-=13*dt;q.P.addScaledVector(q.V,dt);CNQ.setFromEuler(CNE.set(q.w[0]*dt,q.w[1]*dt,q.w[2]*dt));q.Q.premultiply(CNQ);if(q.P.y<-2.35&&q.V.y<0){if(t<T0+q.sh){q.P.y=-2.35;q.V.y*=-.32;q.V.x*=.6;q.V.z*=.6;for(let j=0;j<3;j++)q.w[j]*=.45}else{q.dn=1;q.p.visible=false;const x=F.x+q.P.x*1.45,z=F.z+q.P.z*1.45;fx.debris(x,.4,z,BOSS[1].deb,9,5,.17,{scroll:0});SND.ax('shatter',x,z)}}cnPut(q)}
  F.vy-=9*dt;let y=r.rvG.position.y+F.vy*dt;if(y<-1.62){y=-1.62;if(F.vy<-1){F.b++;shake(.16);SND.boom(F.x,F.z,.5,false);fx.smoke(F.x,.3,F.z,0xdff6ff,5,.9,{scroll:0})}F.vy*=-.3}r.rvG.position.y=y;r.rvG.rotation.z=damp(r.rvG.rotation.z,.3,3,dt);r.rvG.rotation.x=damp(r.rvG.rotation.x,.12,3,dt);
  const k=1-sat((t-1.1)/1.2),f=t>1&&Math.sin(t*23)+Math.sin(t*57)>.3?.15:1;r.core.scale.setScalar(Math.max(.02,.8*k*f));r.coreH.userData.i=.5*k*f;if(t>2.9)r.rvG.scale.setScalar(Math.max(.001,1-(t-2.9)/.45))}}
function cnFallEnd(){const F=CN.fall;if(!F)return;CN.fall=null;if(F.m.parent===scene)scene.remove(F.m);F.m.visible=false;F.r.coreH.userData.i=0;cnReset(F.r);F.r.wasIq=null}
