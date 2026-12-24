//@@DATA
Object.assign(ENEMY,{
 mantide:{hp:34,spd:3,ground:1,r:.55,y:0,xp:2,coin:[2,3],dmg:16,col:0x7a4a1a,acc:0xd8ff3c,cus:1,boom:0xd8ff3c},
 sporangio:{hp:62,spd:2.2,r:.72,y:1.35,xp:3,coin:[3,5],dmg:20,col:0xff3cac,acc:0xd8ff3c,cus:1,boom:0xff3cac},
 sporina:{hp:9,spd:8.5,r:.36,y:.75,xp:1,coin:[0,1],dmg:8,col:0xff3cac,acc:0xffe23a,zig:1,cus:1,boom:0xd8ff3c},
 carnivora:{sk:'linfa',hp:78,spd:0,ground:1,r:.72,y:0,xp:3,coin:[3,5],dmg:12,col:0xff3cac,acc:0xffe23a,shoot:2.3,aim:1,spit:1,my:1.2,cus:1,boom:0x8ad62a,drop:1},
 magmite:{hp:48,spd:3.4,ground:1,r:.62,y:0,xp:2,coin:[2,4],dmg:18,col:0x2a1a17,acc:0xff6a00,cus:1,boom:0xff6a00},
 golem:{sk:'meteora',hp:290,spd:1.4,ground:1,r:.95,y:0,xp:6,coin:[6,10],dmg:34,col:0x4a3530,acc:0xff6a00,shoot:3.3,shell:1,ek:'el',my:2.2,armor:1,cus:1,boom:0xff6a00,holdA:[-15,-10]},
 fenice:{hp:42,spd:4.5,r:.6,y:1.7,xp:3,coin:[3,5],dmg:26,col:0xff6a00,acc:0xfff07a,aim:1,cus:1,boom:0xffb000},
 spettro:{sk:'lamento',hp:40,spd:4,r:.55,y:1.15,xp:3,coin:[3,4],dmg:20,col:0x5a10b0,acc:0xff00d8,shoot:2.9,ek:'ev',my:.1,cus:1,boom:0xff00d8},
 obelisco:{hp:125,spd:0,ground:1,r:.7,y:0,xp:4,coin:[4,7],dmg:20,col:0x2a0a5a,acc:0xa020ff,cus:1,boom:0xa020ff,drop:1},
 occhio:{hp:78,spd:2.6,r:.72,y:1.75,xp:4,coin:[4,6],dmg:24,col:0x100620,acc:0x00ff9a,cus:1,boom:0x00ff9a,holdA:[-20,-14]},
});
//@@CODE
/* ================= BESTIARIO DEI PIANETI ================= */
const BX={teth:[],tn:0,sparkT:0};
/* tabelle di comparsa: corse e arena per pianeta */
const BXRUN={
 2:[['mantis',4],['spore',2.6],['plant',2.2]],
 3:[['magma',3.6],['golem',1.3],['phoenix',2.6]],
 4:[['ghost',3.6],['obelisk',2],['eye',2.2]],
};
const BXAR={2:[['mantide',4],['sporangio',2.4],['carnivora',1.5]],3:[['magmite',4],['golem',1],['fenice',2.6]],4:[['spettro',4],['obelisco',1.2],['occhio',2.2]]};
function bxOpts(opts,c){const t=BXRUN[SV.planet];if(!t)return;for(const o of opts)if(o[0]!=='coins'&&o[0]!=='crate')o[1]*=.5;for(const o of t)opts.push([o[0],o[1]+(o[0]==='golem'?c*.4:c*.3)])}
function bxArena(types,c){const t=BXAR[SV.planet];if(!t)return;for(const o of types)o[1]*=.5;for(const o of t)types.push([o[0],o[1]+c*.3])}
function bxPat(p,z){const L=()=>LANES[rint(0,4)],c=cycle;
 switch(p){
  case 'mantis':for(const i of freeLanes(rint(2,3)))spawnE('mantide',LANES[i],z-rnd(0,4),{ht:rnd(.3,1.4)});break;
  case 'spore':for(const i of freeLanes(c>=2?2:rint(1,2)))spawnE('sporangio',LANES[i],z-rnd(0,3));break;
  case 'plant':{spawnE('carnivora',LANES[Math.random()<.5?rint(0,1):rint(3,4)],z);break}
  case 'magma':for(const i of freeLanes(rint(2,3)))spawnE('magmite',LANES[i],z-rnd(0,4),{bt:rnd(.2,1)});break;
  case 'golem':spawnE('golem',LANES[rint(1,3)],z);break;
  case 'phoenix':for(const i of freeLanes(c>=1?2:rint(1,2)))spawnE('fenice',LANES[i],z-rnd(0,4));break;
  case 'ghost':for(const i of freeLanes(rint(2,3)))spawnE('spettro',LANES[i],z-rnd(0,4),{pt:rnd(.4,1.6)});break;
  case 'obelisk':{const li=rint(1,3);spawnE('obelisco',LANES[li],z);for(const s of[-1,1])spawnE('scarabeo',LANES[li+s],z-2.5);spawnE('scarabeo',LANES[li],z-5);break}
  case 'eye':for(let i=0;i<(c>=2?2:1);i++)spawnE('occhio',L(),z-i*6);break;
 }}
/* materiali per istanza (dissolvenza dello spettro) */
const bxT=(c,o)=>M(c,Object.assign({transparent:true},o||{}));
function bxBuild(t,g,b,dk,mid,r,d){
 if(d.fo)return foBuild(t,g,b,dk,r,d);if(d.boss)return bsBuild(t,g,b,dk,mid,r,d);if(d.nuc)return nuBuild(g,r,d);const acc=GL(d.acc);
 if(t==='mantide'){
  P('box',b,.34,.3,.7,0,.78,-.05,g);const ab=P('sph',b,.48,.4,.95,0,.72,-.68,g);ab.rotation.x=-.25;for(let i=0;i<3;i++)P('box',MS(0x2a3a20),.5-i*.08,.05,.08,0,.86-i*.04,-.45-i*.22,g);
  r.head=new THREE.Group();r.head.position.set(0,1.12,.36);g.add(r.head);P('oct',b,.46,.3,.36,0,0,0,r.head);for(const s of[-1,1]){P('sph',acc,.15,.17,.15,s*.19,.05,.06,r.head);P('box',dk,.02,.02,.4,s*.08,.18,.12,r.head).rotation.x=-.9}
  r.arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.2,.95,.28);g.add(a);P('box',b,.08,.08,.46,0,0,.2,a);const f=new THREE.Group();f.position.set(0,0,.42);a.add(f);P('box',GL(0xff3cac),.06,.12,.56,0,-.16,-.12,f).rotation.x=.6;a.userData.f=f;return a});
  r.legs=[];for(const s of[-1,1])for(const z of[-.25,.15]){const l=new THREE.Group();l.position.set(s*.16,.72,z);g.add(l);P('box',dk,.05,.05,.5,s*.2,-.1,0,l).rotation.z=s*.9;P('box',dk,.04,.5,.04,s*.42,-.42,0,l);r.legs.push(l)}
  r.wings=[-1,1].map(s=>{const w=P('box',M(0xff8800,{transparent:true,opacity:.8}),.24,.03,.9,s*.14,.95,-.55,g);w.rotation.y=s*.12;return w});
 }else if(t==='sporangio'){
  r.sac=new THREE.Group();g.add(r.sac);P('sph',b,1.1,1.2,1.1,0,0,0,r.sac);for(let i=0;i<7;i++){const a=i*.9,y=rnd(-.3,.35),rr=Math.sqrt(.3-y*y*.8)*1.02;P('sph',acc,.16,.16,.16,Math.cos(a)*rr,y,Math.sin(a)*rr,r.sac)}
  P('cone',MS(0x2a3a20),1.25,.36,1.25,0,.66,0,g);for(let i=0;i<5;i++){const a=i*1.257,l=P('box',MS(0x7a4a1a),.3,.04,.62,Math.cos(a)*.62,.6,Math.sin(a)*.62,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=.4}
  r.ten=[];for(let i=0;i<5;i++){const a=i*1.257+.6,tg=new THREE.Group();tg.position.set(Math.cos(a)*.32,-.5,Math.sin(a)*.32);g.add(tg);P('box',MS(0x2a3a20),.05,.55,.05,0,-.27,0,tg);P('sph',acc,.1,.1,.1,0,-.56,0,tg);r.ten.push(tg)}
 }else if(t==='sporina'){
  r.core=P('sph',b,.5,.5,.5,0,0,0,g);for(let i=0;i<6;i++){const v=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][i],c=P('cone',MS(0x2a3a20),.1,.22,.1,v[0]*.3,v[1]*.3,v[2]*.3,g);c.lookAt(v[0],v[1],v[2]);c.rotateX(Math.PI/2)}P('sph',acc,.16,.16,.16,0,.05,.22,g);
 }else if(t==='carnivora'){
  for(let i=0;i<6;i++){const a=i*1.047,l=P('box',MS(0x2a3a20),.36,.05,.8,Math.cos(a)*.5,.08,Math.sin(a)*.5,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=-.2}
  r.stem=new THREE.Group();g.add(r.stem);P('cyl',MS(0x7a4a1a),.18,1.1,.18,0,.55,0,r.stem);for(const y of[.4,.8])P('box',MS(0x2a3a20),.4,.04,.16,.18,y,0,r.stem).rotation.z=-.5;
  r.tur=new THREE.Group();r.tur.position.set(0,1.18,0);r.stem.add(r.tur);P('sph',b,.78,.36,.78,0,-.1,.04,r.tur);P('sph',acc,.6,.16,.6,0,0,.08,r.tur);
  r.jaw=new THREE.Group();r.jaw.position.set(0,.02,-.28);r.tur.add(r.jaw);P('sph',b,.8,.4,.8,0,.12,.3,r.jaw);P('sph',GL(0xffe23a),.6,.2,.6,0,.06,.3,r.jaw);
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.4;P('cone',MS(0xffffff),.06,.14,.06,Math.sin(a)*.3,-.02,.3+Math.cos(a)*.3,r.jaw).rotation.x=Math.PI;P('cone',MS(0xffffff),.06,.12,.06,Math.sin(a)*.3,.02,.32+Math.cos(a)*.3,r.tur)}
  r.bar=new THREE.Group();r.bar.position.set(0,0,.4);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xd8ff3c);r.mz=.45;
 }else if(t==='magmite'){
  r.body=new THREE.Group();g.add(r.body);P('dode',b,1.05,.82,1.05,0,.42,0,r.body);P('dode',MS(0x4a3a3a),.5,.4,.5,.22,.82,-.12,r.body);P('dode',MS(0x4a3a3a),.36,.3,.36,-.25,.78,.05,r.body);
  r.crk=[];for(let i=0;i<6;i++){const a=i*1.047+.3,c=P('box',ADDM(0xff6a00),.05,.36,.05,Math.cos(a)*.5,.42,Math.sin(a)*.5,r.body);c.rotation.z=rnd(-.6,.6);r.crk.push(c)}
  for(const s of[-1,1])P('box',GL(0xffb000),.16,.07,.05,s*.18,.55,.5,r.body);P('box',ADDM(0xff6a00),.3,.05,.05,0,.35,.52,r.body);
 }else if(t==='golem'){
  r.legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*.38,.95,0);g.add(l);P('box',b,.4,.95,.46,0,-.45,0,l);P('box',MS(0x2a1a17),.52,.18,.66,0,-.86,.08,l);return l});
  r.tor=new THREE.Group();r.tor.position.y=1.5;g.add(r.tor);P('box',b,1.35,1,.9,0,0,0,r.tor);P('box',b,1.05,.4,.7,0,-.6,0,r.tor);r.core=P('oct',GL(0xffb000),.24,.3,.16,0,.05,.47,r.tor);P('box',M(0xff6a00,{emissive:0x5a1a00}),.5,.5,.06,0,.05,.45,r.tor);
  P('box',b,.52,.4,.46,0,.68,.12,r.tor);for(const s of[-1,1])P('box',GL(0xffb000),.12,.06,.04,s*.12,.7,.36,r.tor);
  r.plates=[];for(const p of[[0,.25,.47,1.1,.34,.08],[0,-.22,.47,.9,.26,.08],[-.82,.42,0,.5,.32,.7],[.82,.42,0,.5,.32,.7]]){r.plates.push(P('box',MS(0x7a7a7a),p[3],p[4],p[5],p[0],p[1],p[2],r.tor))}
  r.cracks=[];for(let i=0;i<5;i++){const c=P('box',ADDM(0xff6a00),.04,rnd(.3,.6),.04,rnd(-.5,.5),rnd(-.3,.3),.46,r.tor);c.rotation.z=rnd(-.8,.8);c.visible=false;r.cracks.push(c)}
  r.arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.86,.32,0);r.tor.add(a);P('box',b,.36,.9,.42,0,-.45,0,a);P('dode',MS(0x2a1a17),.6,.6,.6,0,-1,0,a);P('box',ADDM(0xff6a00),.05,.3,.05,s*.1,-.5,.22,a);return a});
  r.bar=new THREE.Group();r.bar.position.set(0,.8,.2);r.tor.add(r.bar);r.ch=charge(r.bar,.3);r.ch.material=ADDM(0xff6a00);r.mz=.3;
 }else if(t==='fenice'){
  r.body=new THREE.Group();g.add(r.body);const bd=P('cone',b,.42,1,.42,0,0,0,r.body);bd.rotation.x=Math.PI/2;P('sph',b,.36,.36,.42,0,.08,.5,r.body);P('cone',GL(d.acc),.12,.26,.12,0,.04,.78,r.body).rotation.x=Math.PI/2;
  for(const s of[-1,1])P('box',GL(0xffffff),.06,.05,.05,s*.12,.14,.66,r.body);P('box',GL(0xff2a2a),.04,.22,.3,0,.32,.4,r.body);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.16,.08,.05);r.body.add(w);for(let i=0;i<4;i++){P('box',i%2?ADDM(0xffb000):GL(0xff6a00),.42,.04,.36-i*.06,s*(.24+i*.36),-i*.02,-i*.08,w)}return w});
  r.fl=flame(r.body,0,0,-.5,.22,.8,0xffb000);r.fl.rotation.x=Math.PI/2;
 }else if(t==='spettro'){
  b.transparent=true;r.mats=[b];const dkm=bxT(0x100620),hm=bxT(0x2a0a5a);r.mats.push(dkm,hm);
  P('cone',b,.95,1.35,.95,0,-.2,0,g);P('sph',hm,.62,.6,.62,0,.5,-.02,g);P('sph',dkm,.42,.42,.3,0,.46,.14,g);
  r.eyes=[-1,1].map(s=>P('box',GL(d.acc),.11,.06,.04,s*.1,.5,.3,g));
  r.hands=[-1,1].map(s=>P('oct',hm,.2,.28,.2,s*.62,0,.25,g));
  r.tat=[];for(let i=0;i<7;i++){const a=i*.9,p=P('box',b,.12,.45,.05,Math.cos(a)*.42,-.95,Math.sin(a)*.42,g);p.rotation.y=-a;r.tat.push(p)}
 }else if(t==='obelisco'){
  P('cyl6',MS(0x100620),1.25,.28,1.25,0,.14,0,g);P('cyl6',GL(d.acc),1.32,.05,1.32,0,.3,0,g);P('oct',b,.62,2.5,.62,0,1.45,0,g);
  for(let i=0;i<4;i++){const a=i*1.571+.785;P('box',ADDM(0xa020ff),.04,1,.04,Math.cos(a)*.2,1.4,Math.sin(a)*.2,g)}
  r.top=new THREE.Group();r.top.position.y=3.05;g.add(r.top);P('oct',M(0xff7ae0,{emissive:0x5a0a3a}),.45,.75,.45,0,0,0,r.top);P('oct',GL(0xffffff),.12,.2,.12,0,0,0,r.top);r.ring=P('tor',ADDM(0xa020ff),1.3,1.3,1.3,0,0,0,r.top);r.ring.rotation.x=Math.PI/2;
  for(let i=0;i<3;i++){const a=i*2.094;P('oct',GL(0xa020ff),.16,.3,.16,Math.cos(a)*.62,0,Math.sin(a)*.62,r.top)}
 }else if(t==='occhio'){
  r.eye=new THREE.Group();g.add(r.eye);P('sph',MS(0xdff6ff),1.05,1.05,1.05,0,0,0,r.eye);r.iris=P('cyl',GL(d.acc),.5,.06,.5,0,0,.5,r.eye);r.iris.rotation.x=Math.PI/2;r.pup=P('cyl',MS(0x000000),.22,.08,.22,0,0,.53,r.eye);r.pup.rotation.x=Math.PI/2;
  r.lidT=P('sph',b,1.14,.5,1.14,0,.44,0,g);r.lidB=P('sph',b,1.14,.4,1.14,0,-.48,0,g);
  r.ten=[];for(let i=0;i<5;i++){const a=i*1.257,tg=new THREE.Group();tg.position.set(Math.cos(a)*.32,-.5,Math.sin(a)*.32);g.add(tg);P('box',b,.09,.6,.09,0,-.3,0,tg);P('box',b,.06,.45,.06,0,-.8,0,tg);r.ten.push(tg)}
  r.sh=new THREE.Group();g.add(r.sh);for(let i=0;i<6;i++){const a=i*1.047;P('oct',GL(0xa020ff),.14,.3,.14,Math.cos(a)*1,0,Math.sin(a)*1,r.sh)}
  const w=new THREE.Group(),wm=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),we=new THREE.MeshBasicMaterial({color:0xff2a2a,fog:false});const f=new THREE.Mesh(GEO.box,wm);w.add(f);for(const s of[-.5,.5]){const l=new THREE.Mesh(GEO.box,we);l.position.x=s;l.scale.x=.07;w.add(l)}w.userData.f=f;w.userData.mat=wm;w.visible=false;scene.add(w);g.userData.warn=w;
 }
}
function bxSpawn(e){const r=e.r,t=e.type;e.tchg=0;if(e.d.fo)return;if(e.d.boss)return bsSpawn(e);if(e.d.nuc)return;
 if(t==='mantide'){e.hopU=null;e.jy=0;e.tele=0;if(e.ht==null)e.ht=rnd(.4,1.3)}
 else if(t==='magmite'){e.bur=false;e.inv=false;e.sink=0;if(e.bt==null)e.bt=rnd(.4,1.2)}
 else if(t==='golem'){e.crk=0;r.plates.forEach(p=>p.visible=true);r.cracks.forEach(c=>c.visible=false)}
 else if(t==='fenice'){e.fs='in';e.hz=e.hold!=null?e.hold:rnd(-17,-12);e.hold=null}
 else if(t==='spettro'){e.ph='vis';if(e.pt==null)e.pt=rnd(1.2,1.8);e.op=1;e.inv=false}
 else if(t==='occhio'){e.os='idle';e.ot=rnd(1,1.8);e.m.userData.warn.visible=false}
}
function bxGone(e){if(e.type==='occhio')e.m.userData.warn.visible=false}
function bxClear(){for(const m of BX.teth)m.visible=false;for(const k in pools)if(k==='eocchio')for(const m of pools[k])m.userData.warn.visible=false;for(const e of enemies)if(e.type==='occhio')e.m.userData.warn.visible=false}
function bxDmg(e,dmg){
 if(e.sh){dmg*=.3;if(T-BX.sparkT>.08){BX.sparkT=T;fx.spark(e.x,e.y+.6,e.z+.3,0xa020ff,3,4);fx.flash(e.x,e.y+.6,e.z,0xa020ff,1.2,.1)}}
 if(e.d.armor&&!e.crk){dmg*=.5;if(T-BX.sparkT>.06){BX.sparkT=T;fx.spark(e.x,1.6,e.z+.5,0xdff6ff,3,5)}if(e.hp-dmg<=e.hp0*.5)bxCrack(e)}
 return dmg}
function bxCrack(e){e.crk=1;const r=e.r;r.plates.forEach(p=>p.visible=false);r.cracks.forEach(c=>c.visible=true);fx.debris(e.x,1.6,e.z,[0x7a7a7a,0x4a3530],12,5,.2);fx.flash(e.x,1.6,e.z,0xff6a00,2.4,.25);fx.spark(e.x,1.6,e.z,0xffb000,14,7);shake(.12);SND.bx('crack',e.x,e.z);e.pu=1.5}
function bxPre(dt){
 for(const e of enemies)e.sh=false;BX.tn=0;
 for(const o of enemies){if(o.type!=='obelisco'||o.dead||o.w<1||o.drop>0)continue;
  for(const e of enemies){if(e===o||e.dead||e.d.crate||e.type==='obelisco'||e.w<.5)continue;const dx=e.x-o.x,dz=e.z-o.z;if(dx*dx+dz*dz>4.6*4.6)continue;e.sh=true;
   let m=BX.teth[BX.tn];if(!m){m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:new THREE.Color(0xa020ff).multiplyScalar(HDR),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scene.add(m);BX.teth.push(m)}BX.tn++;
   const y0=3.05+Math.sin(o.t*2)*.12,y1=e.y+.5,x0=o.x,z0=o.z,l=Math.hypot(dx,y1-y0,dz);m.visible=true;m.position.set((x0+e.x)/2,(y0+y1)/2,(z0+e.z)/2);m.lookAt(e.x,y1,e.z);m.scale.set(.05+.03*Math.sin(T*30+e.t),.05,l);m.material.opacity=.55+.35*Math.sin(T*12+e.t*3);
   if(Math.random()<dt*6){const u=Math.random();FXG.add({x:lerp(x0,e.x,u),y:lerp(y0,y1,u),z:lerp(z0,e.z,u),vx:0,vy:0,vz:0,life:.25,s0:.08,s1:0,c:CC(0xff7ae0),scroll:1})}}}
 for(let i=BX.tn;i<BX.teth.length;i++)BX.teth[i].visible=false;
}
function bxBeh(e,dt,vz,ar){const t=e.type,d=e.d;if(d.fo)return foBeh(e,dt);if(d.boss)return bsBeh(e,dt,vz);if(d.nuc)return nuBeh(e,dt);
 if(t==='mantide'){
  if(e.hopU!=null){e.hopU+=dt/.42;const u=Math.min(1,e.hopU);e.x=e.bx=lerp(e.hx0,e.hx1,E.ioC(u));e.jy=Math.sin(Math.PI*u)*1.25;
   if(u>=1){e.hopU=null;e.jy=0;e.pu=1.2;fx.smoke(e.x,.1,e.z,PL.dust,3,.4);fx.ring(e.x,.05,e.z,0xd8ff3c,.9,.25);SND.bx('mantisLand',e.x,e.z);e.ht=rnd(.6,1.1)}return vz*.7}
  e.ht-=dt;if(e.ht<.28&&!e.tele&&e.z<-6){e.tele=1;const li=LANES.reduce((b,v,i)=>Math.abs(v-e.x)<Math.abs(LANES[b]-e.x)?i:b,0),pl=LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0);
   let ni=Math.random()<.6&&pl!==li?li+Math.sign(pl-li):li+(Math.random()<.5?-1:1);if(ni<0)ni=1;if(ni>4)ni=3;e.hx1=LANES[ni];fx.marker(e.hx1,e.z+vz*.5,0xff2a2a,.8,.4)}
  if(e.ht<=0&&e.tele){e.tele=0;e.hopU=0;e.hx0=e.x;SND.bx('mantisJump',e.x,e.z)}
  return vz}
 if(t==='magmite'){e.bt-=dt;
  if(e.bur){if(Math.random()<dt*20)FXG.add({x:e.x+rnd(-.5,.5),y:.08,z:e.z+rnd(-.4,.4),vx:rnd(-1,1),vy:rnd(1.5,3.5),vz:0,g:9,life:.4,s0:.12,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:1});
   if(e.bt<=0||e.z>-6){e.bur=false;e.inv=false;e.bt=rnd(1.1,1.6);e.pu=1.5;fx.flash(e.x,.5,e.z,0xff6a00,2,.2);fx.spark(e.x,.3,e.z,0xffb000,12,6);fx.debris(e.x,.2,e.z,[0x2a1a17,0x4a3a3a],6,3,.12);fx.ring(e.x,.05,e.z,0xff6a00,1.4,.3);SND.bx('erupt',e.x,e.z)}
   return vz*1.7}
  if(e.bt<=0&&e.z<-10&&e.z>-40){e.bur=true;e.inv=true;e.bt=rnd(.9,1.3);fx.smoke(e.x,.2,e.z,0x3d3f46,4,.5);fx.ring(e.x,.05,e.z,0xff6a00,1.2,.3);SND.bx('burrow',e.x,e.z)}
  return vz}
 if(t==='golem'){if(Math.floor(e.t*1.6)!==e.stp){e.stp=Math.floor(e.t*1.6);if(e.z>-30&&!(e.hold!=null&&e.z>=e.hold)){shake(.03);fx.smoke(e.x+(e.stp%2?.4:-.4),.1,e.z,PL.dust,2,.4);SND.bx('step',e.x,e.z)}}return vz}
 if(t==='fenice'){
  if(e.fs==='in'){if(e.z>=e.hz){e.fs='hov';e.ft=rnd(.7,1.5)}return vz}
  if(e.fs==='hov'){e.ft-=dt;e.bx=e.x=damp(e.x,clamp(R.x+Math.sin(e.t*1.3)*1.4,-XMAX,XMAX),1.2,dt);if(e.ft<=0&&!dying){e.fs='tele';e.ft=.85;e.tx=R.x;SND.bx('phoenixCry',e.x,e.z)}return 0}
  if(e.fs==='tele'){e.ft-=dt;e.tx=damp(e.tx,R.x,2.5,dt);e.tchg=1-e.ft/.85;e.x=damp(e.x,e.x+(e.x-e.tx)*.1,2,dt);if(Math.random()<dt*30)FXG.add({x:e.x+rnd(-.5,.5),y:e.y+rnd(-.3,.4),z:e.z,vx:0,vy:rnd(.5,1.5),vz:0,life:.3,s0:.14,s1:0,c:CC(0xffb000),scroll:0});
   if(e.ft<=0){e.fs='dive';e.tchg=0;e.dz0=e.z;e.dx0=e.x;fx.flash(e.x,e.y,e.z,0xffb000,2,.2);SND.bx('phoenixDive',e.x,e.z)}return 0}
  if(e.fs==='dive'){const u=clamp((e.z-e.dz0)/Math.max(1,-e.dz0),0,1);e.x=e.bx=lerp(e.dx0,e.tx,Math.min(1,u*1.4));e.y=damp(e.y,.75,5,dt);
   FXG.add({x:e.x+rnd(-.3,.3),y:e.y+rnd(-.2,.2),z:e.z-.6,vx:0,vy:rnd(0,1),vz:0,life:.35,s0:.2,s1:0,c:CC(pick([0xff6a00,0xffb000,0xff2a2a])),scroll:0});return 32}
  return vz}
 if(t==='spettro'){e.pt-=dt;
  if(e.ph==='vis'&&e.pt<=0){e.ph='out';e.pt=.28;SND.bx('ghostOut',e.x,e.z)}
  else if(e.ph==='out'&&e.pt<=0){e.ph='gone';e.pt=rnd(.7,1);e.inv=true}
  else if(e.ph==='gone'&&e.pt<=0){e.ph='in';e.pt=.28;const li=LANES.indexOf(LANES.reduce((b,v)=>Math.abs(v-e.x)<Math.abs(b-e.x)?v:b));let ni=rint(0,4);if(ni===li)ni=(ni+rint(1,4))%5;e.x=e.bx=LANES[ni];fx.portal(e.x,e.y+.2,e.z,0xff00d8,.4);SND.bx('ghostIn',e.x,e.z)}
  else if(e.ph==='in'&&e.pt<=0){e.ph='vis';e.pt=rnd(1.3,1.9);e.inv=false}
  if(e.ph==='in'&&e.pt<.12)e.inv=false;
  if(e.z>-5&&e.ph!=='vis'){e.ph='vis';e.inv=false;e.pt=9}
  return e.ph==='gone'?vz*1.4:vz}
 if(t==='occhio'){e.ot-=dt;const w=e.m.userData.warn;
  if(e.os==='idle'){w.visible=false;if(e.ot<=0&&e.z>-34&&e.z<-6&&!dying&&e.w>=1){e.os='lock';e.ot=1.1;e.lx=LANES.reduce((b,v)=>Math.abs(v-R.x)<Math.abs(b-R.x)?v:b);SND.bx('eyeCharge',e.x,e.z)}}
  else if(e.os==='lock'){e.x=e.bx=damp(e.x,e.lx,5,dt);const u=1-e.ot/1.1,l=Math.max(.1,4-e.z);w.visible=true;w.position.set(e.lx,.05,(e.z+4)/2);w.scale.set(1.2,.02,l);w.userData.mat.opacity=(.15+.4*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u);e.tchg=u;
   if(e.ot<=0){e.os='fire';e.ot=.42;e.bh=false;w.visible=false;e.tchg=0;fx.beam(e.lx,e.y,e.z+.5,4,0x00ff9a,.9,.45);fx.beam(e.lx,e.y,e.z+.5,4,0xffffff,.32,.4);fx.beam(e.lx,.06,e.z,4,0x00ff9a,1.6,.5);fx.flash(e.x,e.y,e.z+.5,0x00ff9a,2.6,.3);lightX(e.lx,1.5,-3,0x00ff9a,3);shake(.1);SND.bx('eyeBeam',e.x,e.z)}}
  else if(e.os==='fire'){if(!e.bh&&!dying&&Math.abs(R.x-e.lx)<.8){e.bh=true;hurt(d.dmg);fx.flash(R.x,.8,0,0x00ff9a,2,.2)}if(Math.random()<.6)fx.spark(e.lx+rnd(-.4,.4),.1,rnd(e.z,3),0x00ff9a,1,4);if(e.ot<=0){e.os='idle';e.ot=rnd(1.6,2.4)}}
  return e.os==='idle'?vz:0}
 return vz}
function bxAnim(e,dt,yy,vz){const t=e.type,r=e.r,m=e.m;e.chg=e.tchg||0;if(e.d.fo)return foAnim(e,dt,yy);if(e.d.boss)return bsAnim(e,dt,yy);if(e.d.nuc)return nuAnim(e,dt,yy);
 if(t==='mantide'){yy+=e.jy||0;const air=e.hopU!=null,crouch=e.tele?.12:0;yy-=crouch;r.legs.forEach((l,j)=>l.rotation.x=air?-.6:Math.sin(e.t*12+j*1.6)*.35);r.arms.forEach((a,j)=>{a.rotation.x=e.tele?-.9:-.2+Math.sin(e.t*3+j)*.15;a.userData.f.rotation.x=e.tele?-1.2:-.2});
  r.head.rotation.y=Math.sin(e.t*2.2)*.4;r.wings.forEach((w,j)=>w.rotation.z=air?(j?-1:1)*Math.sin(e.t*60)*.5:0);m.rotation.x=air?-.25:0;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.08,-.4,.4),8,dt)}
 else if(t==='sporangio'){const p=1+.07*Math.sin(e.t*4);r.sac.scale.set(p,2-p,p);r.ten.forEach((g,j)=>{g.rotation.x=Math.sin(e.t*2+j)*.3;g.rotation.z=Math.cos(e.t*1.7+j)*.3});yy+=Math.sin(e.t*1.5)*.15;m.rotation.y+=dt*.4;
  if(Math.random()<dt*5)FXG.add({x:e.x+rnd(-.5,.5),y:yy-.2,z:e.z+rnd(-.5,.5),vx:rnd(-.3,.3),vy:rnd(-.6,-.2),vz:0,life:1,s0:.1,s1:0,c:CC(Math.random()<.5?0xff3cac:0xd8ff3c),scroll:0});if(e.z>-22&&e.z<-3&&Math.random()<dt*.5)SND.bx('sporePuff',e.x,e.z)}
 else if(t==='sporina'){r.core.scale.setScalar(.5*(1+.2*Math.sin(e.t*16)));m.rotation.y+=dt*8;m.rotation.x+=dt*5;yy+=Math.sin(e.t*7)*.08}
 else if(t==='carnivora'){const tg=Math.atan2(R.x-e.x,-e.z);e.yaw=damp(e.yaw,clamp(tg,-.8,.8),5,dt);r.tur.rotation.y=e.yaw;r.stem.rotation.z=Math.sin(e.t*1.6)*.08;r.stem.rotation.x=Math.sin(e.t*1.2)*.05-e.chg*.15;spr(e.rc,0,260,14,dt);r.jaw.rotation.x=-(.12+e.chg*.7+Math.max(0,e.rc.x)*.5);r.tur.position.z=-Math.max(0,e.rc.x)*.15}
 else if(t==='magmite'){e.sink=damp(e.sink,e.bur?1:0,9,dt);yy-=e.sink*1.25;r.body.rotation.y+=dt*(e.bur?6:1.5);r.body.scale.y=1+.08*Math.sin(e.t*8);r.crk.forEach((c,j)=>c.scale.y=1+.4*Math.sin(e.t*7+j));yy+=Math.abs(Math.sin(e.t*6))*.08*(1-e.sink)}
 else if(t==='golem'){const w=e.t*5.2,mv=e.hold!=null&&e.z>=e.hold?.3:1;r.legs.forEach((l,j)=>l.rotation.x=Math.sin(w+j*Math.PI)*.4*mv);r.arms.forEach((a,j)=>a.rotation.x=-Math.sin(w+j*Math.PI)*.35*mv-e.chg*1.6*(j?0:1));r.tor.rotation.z=Math.sin(w)*.05;yy+=Math.abs(Math.cos(w))*.08*mv;r.core.scale.setScalar(1+.25*Math.sin(e.t*6)+e.chg*.5);spr(e.rc,0,200,12,dt);r.tor.rotation.x=-Math.max(0,e.rc.x)*.06}
 else if(t==='fenice'){const fl=e.fs==='dive'?40:e.fs==='tele'?24:14;r.wings.forEach((w,j)=>w.rotation.z=(j?-1:1)*(Math.sin(e.t*fl)*.55+(e.fs==='dive'?.9:0)));r.body.rotation.x=e.fs==='dive'?.35:e.fs==='tele'?-.3:Math.sin(e.t*3)*.08;r.fl.scale.y=.7+Math.random()*.4+(e.fs==='dive'?.8:0);
  yy+=e.fs==='dive'?0:Math.sin(e.t*3.2)*.18;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.12,-.7,.7),8,dt);if(Math.random()<dt*14)FXG.add({x:e.x+rnd(-.3,.3),y:yy,z:e.z-.6,vx:0,vy:rnd(.4,1.2),vz:-.5,life:.4,s0:.12,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:1})}
 else if(t==='spettro'){const tgt=e.ph==='vis'?1:e.ph==='gone'?0:e.ph==='out'?e.pt/.28:1-e.pt/.28;e.op=tgt;r.mats.forEach(mm=>mm.opacity=.15+.85*e.op);r.eyes.forEach(x=>x.visible=e.op>.4);r.hands.forEach((h,j)=>{h.position.y=Math.sin(e.t*3+j*2)*.12;h.rotation.y+=dt*3});
  r.tat.forEach((p,j)=>p.rotation.x=Math.sin(e.t*5+j)*.3);yy+=Math.sin(e.t*2.2)*.16;m.scale.x*=.6+.4*e.op;m.scale.z*=.6+.4*e.op;m.scale.y*=1+(1-e.op)*.5;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.1,-.5,.5),6,dt);
  if(e.op<.9&&Math.random()<dt*24)FXG.add({x:e.x+rnd(-.4,.4),y:yy+rnd(-.6,.6),z:e.z,vx:0,vy:rnd(.5,1.5),vz:0,life:.4,s0:.1,s1:0,c:CC(0xff00d8),scroll:0})}
 else if(t==='obelisco'){r.top.position.y=3.05+Math.sin(e.t*2)*.12;r.top.rotation.y+=dt*1.6;r.ring.scale.setScalar(1.3*(1+.08*Math.sin(e.t*5)));r.ring.rotation.z+=dt}
 else if(t==='occhio'){const dx=R.x-e.x,dz=-e.z;r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(dx,dz),-.7,.7),6,dt);r.eye.rotation.x=damp(r.eye.rotation.x,.25,4,dt);
  const op=e.os==='lock'?1:e.os==='fire'?1.2:.6+.08*Math.sin(e.t*3);r.lidT.position.y=.4+op*.1;r.lidB.position.y=-.44-op*.08;r.pup.scale.set(e.os==='lock'?.5:1,1,e.os==='lock'?.5:1);r.iris.scale.setScalar(1+e.chg*.4);
  r.ten.forEach((g,j)=>{g.rotation.x=Math.sin(e.t*2.4+j)*.35;g.rotation.z=Math.cos(e.t*2+j*1.3)*.35});r.sh.rotation.y+=dt*(e.os==='lock'?5:1.2);r.sh.rotation.x=Math.sin(e.t)*.3;yy+=Math.sin(e.t*1.8)*.14}
 return yy}
function bxDie(e){const t=e.type,x=e.x,y=e.y,z=e.z;if(e.d.fo)return foDie(e);if(e.d.boss)return bsDie(e);
 if(t==='mantide'){for(let i=0;i<14;i++)FXG.add({x,y:.9,z,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(-4,4),g:16,life:rnd(.4,.8),s0:.12,s1:0,c:CC(Math.random()<.6?0xd8ff3c:0xff8800),scroll:1});fx.decal(x,z,.8,4)}
 else if(t==='sporangio'){if(z<-1.5)for(let i=0;i<3;i++){const a=i*2.094+rnd(-.3,.3);spawnE('sporina',clamp(x+Math.cos(a)*1.1,-XMAX,XMAX),z+Math.sin(a)*.8-.4,{w:.25,t:i*.4});}
  for(let i=0;i<18;i++){const a=rnd(0,6.28);FXG.add({x,y:y+.2,z,vx:Math.cos(a)*rnd(2,5),vy:rnd(-1,3),vz:Math.sin(a)*rnd(2,5),drag:2.5,life:rnd(.5,1),s0:.16,s1:0,c:CC(Math.random()<.5?0xff3cac:0xd8ff3c),scroll:1})}fx.ring(x,y,z,0xff3cac,2.2,.4)}
 else if(t==='carnivora'){fx.debris(x,1,z,[0x2a3a20,0x7a4a1a,0xff3cac],12,4,.16)}
 else if(t==='magmite'){for(let i=0;i<12;i++)FXG.add({x,y:.4,z,vx:rnd(-3,3),vy:rnd(3,7),vz:rnd(-3,3),g:18,life:rnd(.5,.9),s0:.15,s1:0,c:CC(pick([0xff6a00,0xffb000,0xfff07a])),scroll:1})}
 else if(t==='golem'){const R2=3.2,dm=e.hp0*.45;emit(.5,(dt,u)=>{if(Math.random()<dt*30)fx.fire(x+rnd(-1.4,1.4),rnd(.2,1.6),z+rnd(-1.4,1.4),rnd(.5,.9))});
  setTimeout(()=>{if(state!=='play')return;explode(x,.6,z,0xff6a00,1.7,{debris:[0x4a3530,0x2a1a17,0xff6a00]});fx.ring(x,.06,z,0xffb000,R2*1.3,.5);shake(.25);SND.bx('eruption',x,z);
   for(const o of enemies)if(!o.dead&&o.w>=.5&&!o.inv&&Math.hypot(o.x-x,o.z-z)<R2+o.d.r)hitE(o,dm,null);axZone('lava',x,z,1.6,2.6,e.hp0*.25,0xff6a00,null)},220)}
 else if(t==='fenice'){for(let i=0;i<16;i++)FXG.add({x,y,z,vx:rnd(-5,5),vy:rnd(1,6),vz:rnd(-5,5),g:6,drag:1.5,life:rnd(.4,.9),s0:.18,s1:0,str:1.5,c:CC(pick([0xff6a00,0xffb000,0xfff07a])),scroll:1})}
 else if(t==='spettro'){fx.ring(x,y,z,0xff00d8,2,.35);fx.portal(x,y,z,0xff00d8,.35);for(let i=0;i<12;i++)FXG.add({x,y,z,vx:rnd(-2,2),vy:rnd(1,4),vz:rnd(-2,2),drag:2,life:rnd(.5,1),s0:.12,s1:0,c:CC(Math.random()<.5?0xff00d8:0x5a10b0),scroll:1})}
 else if(t==='obelisco'){fx.debris(x,2,z,[0x2a0a5a,0xa020ff,0xff7ae0],18,6,.22);fx.ring(x,.06,z,0xa020ff,4.6,.5);fx.flash(x,2.5,z,0xff7ae0,3,.3);SND.bx('crystalBreak',x,z)}
 else if(t==='occhio'){e.m.userData.warn.visible=false;for(let i=0;i<16;i++)FXG.add({x,y,z,vx:rnd(-4,4),vy:rnd(1,5),vz:rnd(-4,4),g:10,life:rnd(.4,.8),s0:.14,s1:0,c:CC(Math.random()<.6?0x00ff9a:0xdff6ff),scroll:1});fx.flash(x,y,z,0x00ff9a,3,.25)}
}
