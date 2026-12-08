//@@DATA
Object.assign(ENEMY,{
 boss0:{sk:'pungiglione',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x8a3a1a,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'eb',my:2},
 boss1:{sk:'gemma',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x6fa8e0,acc:0x9ff3ff,cus:1,boss:1,boom:0x9ff3ff,ek:'ei',my:3.6},
 boss2:{sk:'sporamadre',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0xff3cac,acc:0xd8ff3c,cus:1,boss:1,boom:0xd8ff3c,ek:'ea',my:3.4},
 boss3:{sk:'fuocodrago',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x4a3530,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'el',my:4.3},
 nucleo:{hp:20,spd:0,r:.55,y:2.4,xp:2,coin:[1,2],dmg:0,col:0x2b2f36,acc:0x00e5ff,cus:1,nuc:1,boom:0x00e5ff},
 boss4:{sk:'frammento',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x100620,acc:0xff00d8,cus:1,boss:1,boom:0xff00d8,ek:'ev',my:3.8},
});
//@@CODE
/* ================= ARENE: scenografie, pericoli, boss ================= */
const BOSS=[
 {name:'Scorpione delle Dune',sub:'Tiranno di Ferrox',minion:['scarabeo','sciame'],lane:[0xff6a00,0xffe23a],deb:[0x8a3a1a,0x5a2a12,0x2b2f36]},
 {name:'Serafino di Cristallo',sub:'Custode di Nivalis',minion:['sciame','scarabeo'],lane:[0x9ff3ff,0xffffff],deb:[0xdff6ff,0x9fd0f0,0x3f7ae0]},
 {name:'Madre Spora',sub:'Cuore di Viridia',minion:['mantide','sporina'],lane:[0xd8ff3c,0xff3cac],deb:[0xff3cac,0x2a3a20,0xd8ff3c]},
 {name:'Drago di Magma',sub:'Signore di Pyros',minion:['magmite','fenice'],lane:[0xff6a00,0xffee55],deb:[0x2a1a17,0xff6a00,0x4a3a3a]},
 {name:'Vuoto Sovrano',sub:'Occhio di Umbra',minion:['spettro','scarabeo'],lane:[0xff00d8,0xffffff],deb:[0x100620,0xa020ff,0xff7ae0]},
];
const ARACC=[0xff6a00,0x9ff3ff,0xff3cac,0xffb000,0xa020ff];
const AR={hz:[],hzT:4,boss:null,warn:[],chain:null,slowT:0,tip:false,objPool:{},theme:-1};
/* --- scenografia: piloni a tema per ogni pianeta --- */
function arPillar(pl,s,i){const g=new THREE.Group(),lm=new THREE.MeshBasicMaterial({color:0xffffff}),inX=-s*.32,o={g,lm,lc:new THREE.Color(ARACC[pl])};
 if(pl===0){const r1=MS(0x8a3a1a),r2=MS(0x5a2a12),dk=MS(0x2b2f36);P('box',r2,.9,.3,.9,0,.15,0,g);P('box',r1,.62,1.1,.62,0,.85,0,g).rotation.y=.2;P('box',r2,.7,.7,.5,.06,1.7,.05,g).rotation.y=-.3;P('box',r1,.5,.6,.56,-.05,2.3,0,g).rotation.z=.12;
  for(let k=0;k<4;k++)P('box',k%2?MS(0xffe23a):dk,.66,.12,.08,0,.62+k*.0,.33+k*.001,g).position.y=.5+k*.13;P('box',lm,.08,1.4,.08,inX,1.3,0,g);
  const lamp=new THREE.Group();lamp.position.y=2.75;g.add(lamp);P('cyl',dk,.3,.16,.3,0,0,0,lamp);P('box',lm,.36,.12,.12,0,.14,0,lamp);o.spin=lamp;P('box',dk,.04,.7,.04,.2,3,0,g).rotation.z=.3}
 else if(pl===1){P('cyl6',MS(0x6a8ab0),.95,.3,.95,0,.15,0,g);P('oct',MS(0xcfe2f0),.7,3,.7,0,1.55,0,g);P('oct',MS(0x9fd0f0),.32,1.3,.32,s*.3,.75,.25,g).rotation.z=-s*.35;P('oct',MS(0xdff6ff),.26,1,.26,-s*.1,.6,-.32,g).rotation.x=.3;
  P('box',lm,.06,2.2,.06,inX*.7,1.4,0,g);P('oct',lm,.2,.36,.2,0,2.95,0,g)}
 else if(pl===2){const vm=MS(0x2a3a20),br=MS(0x7a4a1a);P('cyl6',br,.9,.3,.9,0,.15,0,g);for(let k=0;k<4;k++){const c=P('cyl',k%2?vm:br,.32-k*.04,.8,.32-k*.04,Math.sin(k*1.7)*.15,.55+k*.65,Math.cos(k*1.7)*.12,g);c.rotation.z=Math.sin(k*2)*.25}
  for(let k=0;k<3;k++)P('box',MS(0x3c9a2a),.5,.04,.22,s*.25,.9+k*.6,0,g).rotation.z=s*(.4+k*.1);
  const fl=new THREE.Group();fl.position.y=2.8;g.add(fl);for(let k=0;k<5;k++){const a=k*1.257,p=P('box',MS(0xff3cac),.24,.05,.42,Math.cos(a)*.24,0,Math.sin(a)*.24,fl);p.rotation.y=-a+Math.PI/2;p.rotation.x=-.5}P('sph',lm,.2,.2,.2,0,.04,0,fl);o.spin=fl}
 else if(pl===3){const ob=MS(0x2a1a17);P('box',MS(0x4a3a3a),1,.3,1,0,.15,0,g);P('box',ob,.6,2.5,.6,0,1.5,0,g);P('box',ob,.46,.4,.46,0,2.9,0,g).rotation.y=.785;
  for(let k=0;k<3;k++)P('box',lm,.05,.7,.05,inX*.95,.8+k*.7,(k-1)*.15,g).rotation.z=(k-1)*.4;P('box',lm,.3,.04,.3,0,3.12,0,g);o.fl=flame(g,0,3.15,0,.24,-.6,0xffb000);o.fl.rotation.x=Math.PI}
 else{P('cyl6',MS(0x100620),.9,.2,.9,0,.1,0,g);for(let k=0;k<3;k++){const a=k*2.094;P('oct',MS(0x2a0a5a),.22,.6,.22,Math.cos(a)*.38,.35,Math.sin(a)*.38,g).rotation.z=Math.cos(a)*.4}
  const fm=new THREE.Group();fm.position.y=1.75;g.add(fm);P('oct',MS(0x1a1040),.55,2.2,.55,0,0,0,fm);P('box',lm,.05,1.6,.05,inX*.55,0,0,fm);P('tor',lm,1.1,1.1,1.1,0,.2,0,fm).rotation.x=Math.PI/2;o.float=fm}
 castAll(g);return o}
function arTheme(pl){if(AR.theme===pl)return;AR.theme=pl;
 for(const w of wallP){if(!w.base){w.base=[...w.p.children];w.th={}}w.base.forEach(c=>c.visible=false);for(const k in w.th)w.th[k].g.visible=false;
  if(!w.th[pl]){w.th[pl]=arPillar(pl,w.s,w.i);w.p.add(w.th[pl].g)}const t=w.th[pl];t.g.visible=true;w.lm=t.lm;w.lc=t.lc;w.tt=t}
 if(!walls.userData.em){const em=new THREE.Group(),mt=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});
  for(const r of[3.3,3.6]){const m=new THREE.Mesh(new THREE.RingGeometry(r-.06,r,64),mt);m.rotation.x=-Math.PI/2;em.add(m)}for(let k=0;k<12;k++){const a=k/12*Math.PI*2,m=new THREE.Mesh(GEO.box,mt);m.scale.set(.06,.01,.5);m.position.set(Math.cos(a)*3.0,0,Math.sin(a)*3.0);m.rotation.y=-a+Math.PI/2;em.add(m)}
  em.position.set(0,.035,-9);walls.add(em);walls.userData.em=em;walls.userData.emm=mt}
 walls.userData.emm.color.setHex(ARACC[pl]).multiplyScalar(.7)}
function arWallsAnim(dt){for(const w of wallP){const t=w.tt;if(!t)continue;if(t.spin)t.spin.rotation.y+=dt*(t.fl?1:2.2);if(t.float){t.float.position.y=1.75+Math.sin(T*1.6+w.i)*.18;t.float.rotation.y+=dt*.6}if(t.fl)t.fl.scale.y=-(.5+Math.random()*.3)}
 if(walls.userData.emm)walls.userData.emm.opacity=walls.userData.fm.opacity*.55}
/* --- pericoli d'arena: cerchio rosso, poi colpo --- */
function arObj(k){const p=AR.objPool[k]||(AR.objPool[k]=[]);let g=p.pop();if(!g){g=new THREE.Group();
  if(k===0){P('box',MS(0x5a2a12),.7,.5,.9,0,0,0,g).rotation.set(.3,.5,.2);P('box',MS(0x8a3a1a),.5,.4,.5,.2,.3,.1,g).rotation.set(-.2,.3,.6);P('box',MS(0x2b2f36),.12,.7,.12,-.2,.1,.2,g).rotation.z=.8}
  else if(k===1){const c=P('cone',MS(0xdff6ff),.5,1.8,.5,0,0,0,g);c.rotation.x=Math.PI;P('cone',GL(0x9ff3ff),.2,1,.2,0,.2,0,g).rotation.x=Math.PI}
  else if(k===2){P('cyl',ADDM(0xd8ff3c),.9,1,.9,0,0,0,g);P('cyl',ADDM(0xff3cac),.5,1,.5,0,0,0,g)}
  else if(k===3){P('cyl',ADDM(0xff6a00),.95,1,.95,0,0,0,g);P('cyl',ADDM(0xffee55),.45,1,.45,0,0,0,g)}
  else{P('box',ADDM(0xa020ff),.7,1,.7,0,0,0,g);P('box',ADDM(0xffffff),.18,1,.18,0,0,0,g)}
  castAll(g);scene.add(g)}g.visible=true;return g}
function arHazard(x,delay,src){AR.hz.push({k:SV.planet,x:clamp(x,-XMAX,XMAX),z:-.2,t:-(delay||0),dur:1.15,src})}
function arHzUpd(dt){for(let i=AR.hz.length-1;i>=0;i--){const h=AR.hz[i];h.t+=dt;if(h.t<0)continue;
  if(!h.on){h.on=1;SND.ar('warn',h.x);
   if(!AR.tip&&!SV.hzTip){AR.tip=true;SV.hzTip=1;toast($t('Cerchio rosso sotto di te: cambia corsia!','Red circle under you: switch lanes!'),'warn')}}
  const u=Math.min(1,h.t/h.dur),k=h.k;h.u=u;
  if(k<=1){const v=sat((u-.5)/.5);if(v>0){if(!h.obj)h.obj=arObj(k);h.obj.position.set(h.x,lerp(13,k?1:.4,E.inC(v)),h.z);h.obj.rotation.y+=dt*(k?0:4);if(k===0&&Math.random()<.5)fx.smoke(h.x,h.obj.position.y+.4,h.z,0x3d3f46,1,.4,{scroll:0})}shadow(h.x,h.z,.4+.6*u,0)}
  else if(Math.random()<dt*(6+20*u))FXG.add({x:h.x+rnd(-.5,.5),y:.05,z:h.z+rnd(-.4,.4),vx:0,vy:rnd(1,2.5+3*u),vz:0,life:.4,s0:.1,s1:0,c:CC(pick(BOSS[k].lane)),scroll:0});
  if(u<1)continue;
  const c=BOSS[k].lane;
  if(k===0){explode(h.x,.4,h.z,0xff6a00,.9,{debris:BOSS[0].deb});fx.decal(h.x,h.z,1,4);SND.boom(h.x,h.z,1,true)}
  else if(k===1){fx.debris(h.x,.6,h.z,BOSS[1].deb,14,5,.16);fx.flash(h.x,.8,h.z,0x9ff3ff,2.4,.2);fx.ring(h.x,.06,h.z,0xffffff,1.8,.3);SND.ax('shatter',h.x,h.z)}
  else{const o=arObj(k);o.position.set(h.x,2.4,h.z);o.scale.set(1,.01,1);let t0=0;const col=o;emit(.55,(dt,u)=>{u=Math.min(1,u);col.scale.set(1-u*.6,Math.max(.01,4.8*E.outB(Math.min(1,u*4))*(1-E.inC(u))),1-u*.6);if(u>=.98&&col.visible){col.visible=false;AR.objPool[k].push(col);col.scale.set(1,1,1)}});
   fx.flash(h.x,1.2,h.z,c[0],3,.25);fx.spark(h.x,.5,h.z,c[0],14,7,{vy:8});fx.ring(h.x,.06,h.z,c[0],2,.35);if(k===3){fx.fire(h.x,.6,h.z,.9);fx.decal(h.x,h.z,.9,4)}SND.ar('column'+k,h.x)}
  if(h.obj){h.obj.visible=false;AR.objPool[k].push(h.obj);h.obj=null}
  shake(.14);if(!dying&&Math.abs(R.x-h.x)<1)hurt(h.src?ENEMY[h.src].dmg*.8:15,k===0||k===3);
  for(const e of enemies)if(!e.dead&&!e.d.boss&&!e.inv&&e.w>=.5&&Math.abs(e.x-h.x)<1.3&&Math.abs(e.z-h.z)<1.3)hitE(e,e.hp0*.35,null);
  AR.hz.splice(i,1)}}
/* --- strisce di allerta sulle corsie (boss) --- */
function arWarn(i){let w=AR.warn[i];if(!w){w=new THREE.Group();const wm=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),we=new THREE.MeshBasicMaterial({color:0xff2a2a,fog:false});w.add(new THREE.Mesh(GEO.box,wm));for(const s of[-.5,.5]){const l=new THREE.Mesh(GEO.box,we);l.position.x=s;l.scale.x=.07;w.add(l)}w.userData.mat=wm;scene.add(w);AR.warn[i]=w}return w}
function arWarnHide(){for(const w of AR.warn)w.visible=false}
/* --- boss --- */
function bsBuild(t,g0,b,dk,mid,r,d){const pl=+t.slice(4),acc=GL(d.acc).clone(),g=new THREE.Group();g.scale.setScalar(1.45);g0.add(g);r.g=g;r.accM=acc;r.bM=b;bsExtras(pl,g,r);
 if(pl===0){
  r.body=new THREE.Group();r.body.position.y=1.15;g.add(r.body);P('box',b,2.3,.9,2.6,0,0,0,r.body);P('box',MS(0x5a2a12),2.0,.2,2.2,0,.5,-.1,r.body);P('box',b,1.7,.62,.8,0,-.05,1.5,r.body);
  for(let k=0;k<4;k++)P('box',k%2?MS(0xffe23a):dk,1.72,.1,.06,0,.12-k*.12,1.91,r.body);for(const x of[-.45,-.18,.18,.45])P('box',acc,.14,.1,.05,x,.18,1.92,r.body);
  r.core=P('oct',acc,.5,.7,.5,0,.75,-.4,r.body);
  r.legs=[];for(const s of[-1,1])for(let k=0;k<3;k++){const l=new THREE.Group();l.position.set(s*1.1,0,.7-k*.75);r.body.add(l);P('box',b,.9,.18,.2,s*.42,.25,0,l).rotation.z=s*.5;const f=new THREE.Group();f.position.set(s*.82,.45,0);l.add(f);P('box',dk,.16,1.4,.16,s*.1,-.75,0,f).rotation.z=-s*.15;l.userData.f=f;r.legs.push(l)}
  /* chele da scorpione: braccio, gomito, avambraccio piegato verso l'interno, mano rigonfia e due dita con dentini che si chiudono in orizzontale */
  r.claws=[-1,1].map(s=>{const c=new THREE.Group();c.position.set(s*1.05,.15,1.5);r.body.add(c);P('box',b,.36,.34,.9,0,0,.4,c);
   const fa=new THREE.Group();fa.position.set(0,0,.85);fa.rotation.y=-s*.35;c.add(fa);P('sph',dk,.42,.38,.42,0,0,0,fa);P('box',b,.4,.36,.8,0,0,.42,fa);
   const j=new THREE.Group();j.position.set(0,0,.85);j.rotation.y=s*.5;fa.add(j);P('sph',dk,.4,.36,.4,0,0,0,j);P('sph',b,.84,.62,1.1,0,0,.42,j);P('sph',b,.6,.42,.7,0,.2,.36,j);for(const k of[0,1,2])P('box',acc,.05,.05,.2,s*.3,.12,.18+k*.24,j);
   const lo=new THREE.Group();lo.position.set(s*.2,0,.9);j.add(lo);P('cone',b,.26,1,.26,0,0,.45,lo).rotation.x=Math.PI/2;P('cone',dk,.13,.34,.13,-s*.06,0,1.05,lo).rotation.set(Math.PI/2,0,s*.35);
   const u=new THREE.Group();u.position.set(-s*.2,0,.9);j.add(u);P('cone',b,.24,.92,.24,0,0,.42,u).rotation.x=Math.PI/2;P('cone',dk,.12,.3,.12,s*.06,0,.98,u).rotation.set(Math.PI/2,0,-s*.35);
   for(const k of[0,1,2]){P('cone',dk,.07,.14,.07,s*.11,0,.24+k*.2,u).rotation.z=-s*Math.PI/2;P('cone',dk,.07,.14,.07,-s*.12,0,.28+k*.2,lo).rotation.z=s*Math.PI/2}
   c.userData.u=u;c.userData.lo=lo;return c});
  /* coda da scorpione: segmenti a bulbo che si alzano dal retro e si arcuano sopra il corpo, pungiglione rivolto verso il giocatore */
  r.tail=[];let par=r.body;for(let k=0;k<7;k++){const s=new THREE.Group();s.position.set(0,k?0:.35,k?-.5:-1.35);s.rotation.x=k?.5:.45;const w=.72-k*.05;
   P('sph',b,w,w*.82,.7,0,0,-.25,s);P('tor',dk,w*.92,w*.78,.55,0,0,-.02,s);if(k%2)P('box',acc,.06,.05,.24,0,w*.38,-.25,s);par.add(s);r.tail.push(s);par=s}
  r.sting=new THREE.Group();r.sting.position.z=-.55;par.add(r.sting);P('sph',b,.52,.46,.62,0,0,-.22,r.sting);r.stg=P('sph',acc,.32,.32,.32,0,-.05,-.22,r.sting);
  P('cone',dk,.17,.75,.17,0,-.2,-.72,r.sting).rotation.x=-Math.PI/2-.7}
 else if(pl===1){
  /* Serafino di Cristallo: bipiramide esagonale di ghiaccio sospesa, fatta di 12 petali (6 sopra, 6 sotto) che si aprono come un loto
     scoprendo le facce interne luminose e il nucleo. r.pet = [{p,s}] petali, r.op apertura 0..1, r.body corpo (gira), r.orb aureola di schegge,
     r.base schegge che girano a terra, r.coreH luce SG del nucleo (in SG.ext) */
  const H=1.6,R=1.25,c=Math.cos(Math.PI/6)*R,sn=Math.sin(Math.PI/6)*R;
  if(!GEO.serO){const T=[0,H,0],C=[0,0,0],P0=[c,0,-sn],P1=[c,0,sn],mk=(tris,low)=>{const a=[];for(const t of tris){const q=low?[t[0],t[2],t[1]]:t;for(const v of q)a.push(v[0],low&&v===T?-H:v[1],v[2])}
    const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g2.computeVertexNormals();return g2};
   GEO.serO=mk([[T,P1,P0]],0);GEO.serOl=mk([[T,P1,P0]],1);GEO.serI=mk([[T,P0,C],[T,C,P1],[C,P0,P1]],0);GEO.serIl=mk([[T,P0,C],[T,C,P1],[C,P0,P1]],1)}
  r.body=new THREE.Group();r.body.position.y=2.6;g.add(r.body);r.op=0;r.spin=0;
  const pale=MS(0xe6f6ff),deep=MS(0x2f62c0),inn=GL(0x7a5cff);
  r.pet=[];for(let i=0;i<6;i++)for(const sd of[1,-1]){const pv=new THREE.Group();pv.rotation.y=i*Math.PI/3;r.body.add(pv);const p=new THREE.Group();pv.add(p);
   const om=sd>0?(i%2?pale:b):(i%2?b:deep),o=new THREE.Mesh(sd>0?GEO.serO:GEO.serOl,om),n2=new THREE.Mesh(sd>0?GEO.serI:GEO.serIl,inn);o.castShadow=true;p.add(o);p.add(n2);r.pet.push({p,s:sd})}
  r.core=P('ico',acc,.62,.62,.62,0,0,0,r.body);P('ico',GL(0xffffff),.3,.3,.3,0,0,0,r.body);
  for(const sd of[1,-1])P('oct',GL(0xdff6ff),.12,.5,.12,0,sd*(H+.35),0,r.body);
  r.orb=new THREE.Group();r.orb.position.y=H+.95;r.body.add(r.orb);P('tor',MS(0xdff6ff),2.1,2.1,1.2,0,0,0,r.orb).rotation.x=Math.PI/2;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;P('oct',k%2?GL(0x9ff3ff):MS(0xe6f6ff),.16,.42,.16,Math.cos(a)*1.05,0,Math.sin(a)*1.05,r.orb)}
  r.base=new THREE.Group();r.base.position.y=.35;g.add(r.base);P('cyl6',ADDM(0x2a5a8a),3.2,.03,3.2,0,-.3,0,r.base);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;P('oct',k%2?MS(0x9fd0f0):MS(0xe6f6ff),.3,.8,.3,Math.cos(a)*1.7,0,Math.sin(a)*1.7,r.base).rotation.z=.25}
  r.coreH=esHalo(r.body,0x9ff3ff,.6,1.9,1.9,1.9,0,0,0,0);r.coreH.userData.i=.05;delete r.body.userData.sgl;SG.ext.push(r.coreH)}
 else if(pl===2){
  for(let k=0;k<8;k++){const a=k*.785,l=P('box',MS(0x2a3a20),.6,.08,1.6,Math.cos(a)*1.3,.08,Math.sin(a)*1.3,g);l.rotation.y=-a+Math.PI/2}
  r.stem=new THREE.Group();g.add(r.stem);for(let k=0;k<4;k++)P('cyl',MS(k%2?0x7a4a1a:0x2a3a20),.5-k*.04,.75,.5-k*.04,Math.sin(k)*.12,.4+k*.7,0,r.stem);
  r.head=new THREE.Group();r.head.position.y=3;r.stem.add(r.head);P('sph',b,1.6,1.1,1.6,0,0,0,r.head);r.core=P('sph',acc,.9,.5,.9,0,.1,.55,r.head);P('sph',MS(0x2a3a20),.5,.3,.5,0,.12,.72,r.head);
  r.pet=[];for(let k=0;k<8;k++){const a=k*.785,p=new THREE.Group();p.position.set(Math.cos(a)*.75,0,Math.sin(a)*.75);p.rotation.y=-a+Math.PI/2;r.head.add(p);P('box',k%2?b:MS(0xff8800),.7,.08,1.3,0,0,.6,p);r.pet.push(p)}
  r.sacs=[-1,1].map(s=>P('sph',acc,.5,.6,.5,s*.95,1.5,.2,r.stem));
  r.ten=[];for(let k=0;k<4;k++){const a=k*1.571+.785,tg=new THREE.Group();tg.position.set(Math.cos(a)*1.1,.2,Math.sin(a)*1.1);g.add(tg);let par=tg;const segs=[];for(let j=0;j<4;j++){const s=new THREE.Group();s.position.y=j?.5:0;P('box',MS(0x2a3a20),.2-j*.03,.55,.2-j*.03,0,.25,0,s);par.add(s);segs.push(s);par=s}P('sph',GL(0xff3cac),.18,.18,.18,0,.55,0,par);r.ten.push(segs)}}
 else if(pl===3){
  P('cyl6',ADDM(0xff6a00),3.6,.06,3.6,0,.04,0,g);P('cyl6',MS(0x2a1a17),4,.2,4,0,.02,0,g);for(let k=0;k<6;k++){const a=k*1.047;P('dode',MS(0x4a3a3a),.6,.4,.6,Math.cos(a)*1.9,.15,Math.sin(a)*1.9,g)}
  r.neck=[];let par=g;for(let k=0;k<6;k++){const s=new THREE.Group();s.position.y=k?.5:.2;P('dode',b,.95-k*.06,.7,.95-k*.06,0,.3,0,s);P('box',GL(0xff6a00),.08,.36,.06,0,.3,.42-k*.03,s);for(const q of[-1,1])P('box',GL(0xffb000),.05,.2,.05,q*.38,.3,.2,s);par.add(s);r.neck.push(s);par=s}
  r.head=new THREE.Group();r.head.position.set(0,.6,.2);par.add(r.head);P('box',b,.9,.6,1.3,0,0,.3,r.head);P('box',b,.7,.3,.6,0,-.05,1.1,r.head);r.jaw=new THREE.Group();r.jaw.position.set(0,-.25,.5);r.head.add(r.jaw);P('box',MS(0x4a3a3a),.68,.16,1,0,0,.4,r.jaw);
  for(const s of[-1,1]){P('cone',MS(0x4a3a3a),.18,.7,.18,s*.32,.45,-.2,r.head).rotation.x=-.7;P('box',GL(0xffb000),.16,.08,.06,s*.25,.18,.95,r.head)}r.core=P('sph',acc,.36,.3,.36,0,-.1,1.05,r.head);
  for(let k=0;k<5;k++)P('box',MS(0x2a1a17),.06,.4,.3,0,.4,-.2-k*.25,r.head)}
 else{
  r.eye=new THREE.Group();r.eye.position.y=2.8;g.add(r.eye);P('sph',MS(0xdff6ff),2.4,2.4,2.4,0,0,0,r.eye);r.iris=P('cyl',acc,1.1,.08,1.1,0,0,1.15,r.eye);r.iris.rotation.x=Math.PI/2;r.pup=P('cyl',MS(0x000000),.45,.1,.45,0,0,1.2,r.eye);r.pup.rotation.x=Math.PI/2;r.core=r.iris;
  r.lidT=P('sph',b,2.55,1.1,2.55,0,3.75,0,g);r.lidB=P('sph',b,2.55,.9,2.55,0,1.8,0,g);
  r.crown=new THREE.Group();r.crown.position.y=4.1;g.add(r.crown);for(let k=0;k<7;k++){const a=(k/6-.5)*2.4;P('oct',GL(k%2?0xa020ff:0xff7ae0),.22,.9,.22,Math.sin(a)*1.1,Math.cos(a)*.35,-.1+Math.cos(a)*.1,r.crown).rotation.z=-a*.5}
  r.rings=[0,1,2].map(k=>{const m=P('tor',k===1?GL(0xff00d8):MS(0xa020ff),3.4+k*.7,3.4+k*.7,3.4+k*.7,0,2.8,0,g);m.rotation.x=Math.PI/2+(k-1)*.28;m.rotation.y=(k-1)*.2;return m});
  r.ten=[];for(let k=0;k<6;k++){const a=k*1.047,tg=new THREE.Group();tg.position.set(Math.cos(a)*.8,1.6,Math.sin(a)*.6);g.add(tg);P('box',b,.2,1.1,.2,0,-.55,0,tg);P('box',b,.14,.9,.14,0,-1.4,0,tg);r.ten.push(tg)}}
}

/* --- varianti procedurali dal secondo ciclo --- */
const BSAN=[{y:1.6,w:1.25,d:1.3,top:2.05},{y:2.6,w:1.35,d:.8,top:4.35},{y:3,w:1.1,d:1,top:3.75},{y:3.3,w:.75,d:.8,top:4.6},{y:2.8,w:1.4,d:1.3,top:4.7}];
const BSCOL=[[0x5a2a12,0x2b2f36,0xc45a1a,0x7a5a3a],[0x5f98d8,0x8a7cf0,0x4fb8c8,0x7fb0e8],[0xff8800,0x7a4a1a,0xd8ff3c,0xc0308a],[0x2a1a17,0x7a2a10,0x4a3a3a,0x5a1a10],[0x2a0a5a,0x5a10b0,0x1a1040,0x0a3a3a]];
const BSACC=[[0xffe23a,0x00e5ff,0xff2a2a],[0xff6ec7,0xffffff,0x7dffb0],[0xff3cac,0xffe23a,0x00e5ff],[0xffee55,0xff2a2a,0x00e5ff],[0x00ff9a,0x00e5ff,0xffe23a]];
const BSMOD={
 blindato:{adj:'Blindato',look:'xPl',txt:'scudi a nuclei'},vorticoso:{adj:'Vorticoso',look:'xOrb',txt:'raffiche a spirale'},evocatore:{adj:'Evocatore',look:'xHorn',txt:'rinforzi d’élite'},
 tempestoso:{adj:'Tempestoso',look:'xSpk',txt:'pioggia raddoppiata'},martellante:{adj:'Martellante',sc:1.12,txt:'colpi a ondata'},impetuoso:{adj:'Impetuoso',sc:.92,txt:'cariche laterali'},rabbioso:{adj:'Rabbioso',txt:'furia anticipata'}};
function bsExtras(pl,g,r){const a=BSAN[pl],ac=r.accM,mt=MS(0x8b93a1),dk=MS(0x2b2f36);
 r.xSpk=new THREE.Group();g.add(r.xSpk);for(let k=0;k<5;k++){const z=lerp(-a.d,a.d,k/4),h=.5+.35*Math.sin(k/4*Math.PI);P('cone',dk,.26,h,.26,0,a.top+h/2-.05,z,r.xSpk);P('cone',ac,.1,.22,.1,0,a.top+h-.02,z,r.xSpk)}
 r.xPl=new THREE.Group();g.add(r.xPl);for(const s of[-1,1])for(const z of[-.45,.45]){P('box',mt,.16,.75,.7,s*(a.w+.08),a.y,z*a.d,r.xPl);P('box',ac,.05,.5,.08,s*(a.w+.17),a.y,z*a.d+.2,r.xPl)}
 r.xOrb=new THREE.Group();r.xOrb.position.y=a.y;g.add(r.xOrb);for(let k=0;k<4;k++){const an=k*1.571;P('oct',ac,.22,.42,.22,Math.cos(an)*(a.w+.9),0,Math.sin(an)*(a.w+.9),r.xOrb)}
 r.xHorn=new THREE.Group();g.add(r.xHorn);for(const s of[-1,1]){const h=P('cone',dk,.24,1.1,.24,s*.45,a.top+.4,0,r.xHorn);h.rotation.z=-s*.55;P('sph',ac,.12,.12,.12,s*.95,a.top+.85,0,r.xHorn)}
 const sh=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,wireframe:true}));sh.scale.set(a.w+1.3,a.y+1.4,a.d+1.3);sh.position.y=a.y;g.add(sh);r.xSh=sh;
 /* aureola dell'Ascesa (boss del giro 5): anello rosso scuro tra due bordi neri che pulsa rosso/nero, tre anelli cinetici a tratti
    che girano orizzontali a velocita' diverse e una luce morbida SG al centro (r.impM colore che pulsa, r.impK anelli, r.impH luce) */
 const xo=new THREE.Group();r.impY=Math.min(a.top+1.5,3.7);xo.position.set(0,r.impY,a.top+1.5>3.7?-.9:0);/* tetto: sopra ~5,4 m la barra del boss la coprirebbe; sui boss alti sta dietro la testa */g.add(xo);r.xImp=xo;const xi=new THREE.Group();xi.rotation.x=.3;xo.add(xi);r.impT=xi;/* aureola inclinata verso la camera (si legge come anello), anelli cinetici orizzontali */r.impM=new THREE.MeshBasicMaterial({color:0x5a0008});const bk=MS(0x080003);
 const tr=(rad,th,mt)=>{const t=P('tor',mt,rad*2,rad*2,th,0,0,0,xi);t.rotation.x=Math.PI/2;return t};
 tr(1.25,3.2,r.impM);tr(1.47,1.3,bk);tr(1.04,1.3,bk);P('sph',MS(0x050002),1,1,1,0,0,0,xi);/* eclisse: sfera nera al centro, la luce rossa le fa da corona */
 r.impK=[[1.85,22,GL(0x8a0010),.06,.55,.07],[2.3,16,bk,-.14,-.38,-.05],[2.8,30,ADDM(0x5a0008),.12,.9,.03]].map(([rad,n,mt,y,sp,tx])=>{const k=new THREE.Group();k.position.y=y;k.rotation.x=tx;xo.add(k);
  for(let i=0;i<n;i++){const an=i/n*Math.PI*2;P('box',mt,rad*Math.PI*2/n*.55,.06,.1,Math.cos(an)*rad,0,Math.sin(an)*rad,k).rotation.y=-an+Math.PI/2}k.userData.sp=sp;return k});
 r.impH=esHalo(xi,0xb0001a,.75,2.6,2.6,2.6,0,0,0,0);r.impH.userData.vis=xo;r.impH.userData.off=-.45;delete xi.userData.sgl;SG.ext.push(r.impH);
 for(const k of['xSpk','xPl','xOrb','xHorn','xSh','xImp'])r[k].visible=false}
function bsVariant(e){const b=e.bs,r=e.r,d=e.d,pl=b.pl;b.mods=[];b.vs=1;b.imp=0;
 for(const k of['xSpk','xPl','xOrb','xHorn','xSh','xImp'])r[k].visible=false;r.bM.color.setHex(d.col);r.accM.color.setHex(d.acc).multiplyScalar(HG);
 if(cycle<1)return'';
 const n=cycle>=4?3:cycle>=2?2:1,keys=Object.keys(BSMOD).sort(()=>Math.random()-.5);b.mods=keys.slice(0,n);
 r.bM.color.setHex(pick(BSCOL[pl]));const ac=pick(BSACC[pl]);r.accM.color.setHex(ac).multiplyScalar(HG);b.ac=ac;
 b.vs=rnd(.94,1.08);for(const m of b.mods){const M2=BSMOD[m];if(M2.look)r[M2.look].visible=true;if(M2.sc)b.vs*=M2.sc}
 if(Math.random()<.5){const ex=pick(['xSpk','xPl','xOrb','xHorn']);r[ex].visible=true}
 /* Ascesa: corpo scurito, accenti rosso scuro, aureola, sempre Rabbioso */
 if(impCyc()){b.imp=1;r.xImp.visible=true;{/* boss bassi: aureola sopra la testa; boss alti (la testa finirebbe sotto la barra del boss): nimbo inclinato verso la camera dietro la parte alta del corpo */
  const sc=1.45*b.vs,top=BSAN[pl].top,tall=(top+1.5)*sc>5.1;r.impY=tall?4.35/sc:top+1.5;r.xImp.position.set(0,r.impY,tall?-1.4:0);r.impT.rotation.x=tall?1.05:.3;r.xImp.scale.setScalar(tall?1.3:1)}r.bM.color.multiplyScalar(.5);r.accM.color.setHex(0xc0001a).multiplyScalar(HG);b.ac=0xc0001a;if(!b.mods.includes('rabbioso'))b.mods.push('rabbioso')}
 r.g.scale.setScalar(1.45*b.vs);return b.mods.map(m=>BSMOD[m].adj).join(' · ')}
const bsHas=(b,m)=>b.mods&&b.mods.includes(m);
function bsShield(e){const b=e.bs;b.shield=true;e.inv=true;e.r.xSh.visible=true;e.tchg=0;arWarnHide();b.st='rec';b.tt=1.2;banner($t('Scudo attivo','Shield up'),$t('Distruggi i nuclei','Destroy the cores'));SND.shieldUp();
 for(let k=0;k<3;k++){const n=spawnE('nucleo',e.x,e.z+2,{w:0,ang:k*2.094,boss:e});fx.portal(e.x,2.4,e.z+2,0x00e5ff,.5)}}
function nuBuild(g,r,d){P('oct',GL(0x00e5ff),.5,.8,.5,0,0,0,g);P('oct',MS(0x2b2f36),.7,.4,.7,0,0,0,g);r.ring=P('tor',GL(0xffffff),1,1,1,0,0,0,g);r.ring.rotation.x=Math.PI/2;r.beam=P('box',ADDM(0x00e5ff),.06,.06,1,0,0,0,g)}
function nuBeh(e,dt){const B=e.boss;if(!B||B.dead){killE(e,null);return 0}e.ang+=dt*(.55+(B.bs.ph>1?.25:0));const R2=BSAN[B.bs.pl].w*1.45+2.2;e.x=e.bx=B.x+Math.cos(e.ang)*R2;e.z=B.z+1.2+Math.sin(e.ang)*1.4;return 0}
function nuAnim(e,dt,yy){const r=e.r,B=e.boss;r.ring.rotation.z+=dt*4;e.m.rotation.y+=dt*2;yy+=Math.sin(e.t*3)*.2;
 if(B&&!B.dead){const dx=B.x-e.x,dz=B.z-e.z,dy=(B.y+2.5)-yy,l=Math.hypot(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2);r.beam.scale.set(.08,.08,l);r.beam.lookAt(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2)}return yy}
function bsSpawn(e){const pl=+e.type.slice(4);e.bs={pl,st:'enter',t:0,cd:1.4,ph:1,seq:0,q:[],lanes:[],tt:0,t0:1};e.inv=true;e.z=-46;e.x=e.bx=0;AR.boss=e;const vt0=bsVariant(e),vt=e.bs.imp?$t('Asceso','Ascended')+(vt0?' · '+vt0:''):vt0;e.bs.vt=vt;if(e.bs.imp){e.hp*=1.7;e.hp0=e.hp}
 ui('bossN').textContent=BOSS[pl].name;ui('bossS').textContent=vt||BOSS[pl].sub;ui('bossH').classList.toggle('var',!!vt);ui('bossH').classList.toggle('imp',!!e.bs.imp);ui('bossH').hidden=false;ui('bossH').classList.remove('p2');AR.bhp=1;AR.btr=1;
 shake(.2);SND.ar('bossRise',0);fx.portal(0,2,-40,ARACC[pl],1.2)}
function bsBeh(e,dt,vz){const b=e.bs,d=e.d,B=BOSS[b.pl];b.t+=dt;
 for(let i=b.q.length-1;i>=0;i--){b.q[i].t-=dt;if(b.q[i].t<=0){const f=b.q[i].f;b.q.splice(i,1);f()}}
 if(b.st==='enter'){const u=Math.min(1,b.t/2.8);e.z=lerp(-46,-16,E.outC(u));if(Math.random()<dt*30)fx.smoke(rnd(-2.5,2.5),.2,e.z+rnd(-1,1),PL.dust,1,1,{scroll:0});
  if(u>=1){b.st='idle';e.inv=false;b.cd=1;shake(.4);fovKick=3;fx.ring(e.x,.06,e.z,ARACC[b.pl],7,.7);fx.flash(e.x,2,e.z,ARACC[b.pl],5,.35);SND.ar('bossRoar',e.x);banner(B.name,b.vt?$t('Variante: ','Variant: ')+b.vt:B.sub);if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>BSMOD[m].adj+': '+BSMOD[m].txt).join(' · '),'warn')},1400)}return 0}
 if(b.shield){if(!enemies.some(n=>n.type==='nucleo'&&!n.dead&&n.boss===e)){b.shield=false;e.inv=false;e.r.xSh.visible=false;fx.ring(e.x,2,e.z,0x00e5ff,6,.5);fx.flash(e.x,2.5,e.z,0xffffff,4,.3);shake(.3);SND.ar('bossPhase',e.x);banner($t('Scudo distrutto','Shield down'),'');b.st='rec';b.tt=.8}else{e.r.xSh.rotation.y+=dt*.8;e.r.xSh.material.opacity=.18+.1*Math.sin(T*8);return 0}}
 if(bsHas(b,'blindato')&&!b.sh1&&e.hp<e.hp0*.75&&b.st!=='enter'){b.sh1=1;bsShield(e);return 0}
 if(bsHas(b,'blindato')&&!b.sh2&&e.hp<e.hp0*.35){b.sh2=1;bsShield(e);return 0}
 const amp=b.ph>1?2.3:1.5;if(b.dash){e.x=e.bx=damp(e.x,b.dash,7,dt)}else e.x=e.bx=damp(e.x,Math.sin(e.t*.42)*amp,1.4,dt);
 if(b.ph===1&&e.hp<e.hp0*(bsHas(b,'rabbioso')?.65:.5)){b.ph=2;b.st='rec';b.tt=1.2;arWarnHide();e.tchg=0;banner($t('Furia!','Rage!'),B.name);SND.ar('bossPhase',e.x);shake(.4);flashScreen(hex(ARACC[b.pl]),.45,.6);ui('bossH').classList.add('p2');
  fx.ring(e.x,.06,e.z,0xffffff,8,.6);for(let k=0;k<3;k++)fx.fire(e.x+rnd(-1.5,1.5),rnd(1,3),e.z+rnd(-1,1),1.2);bsSummon(e,2)}
 if(b.st==='idle'){b.cd-=dt;if(b.cd<=0&&!dying)bsPick(e)}
 else if(b.st==='tele'){b.tt-=dt;const u=1-b.tt/b.t0;e.tchg=u;
  if(b.atk==='lanes'||b.atk==='beam')b.lanes.forEach((x,i)=>{const w=arWarn(i),l=Math.max(.1,3-(e.z+2));w.visible=true;w.position.set(x,.05,(e.z+2+3)/2);w.scale.set(1.3,.02,l);w.userData.mat.opacity=(.18+.42*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u)});
  if(Math.random()<dt*20){const c=pick(B.lane);FXG.add({x:e.x+rnd(-1.5,1.5),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(.5,2),vz:0,life:.4,s0:.14,s1:0,c:CC(c),scroll:0})}
  if(b.tt<=0){e.tchg=0;bsExec(e)}}
 else if(b.st==='rec'){b.tt-=dt;if(b.tt<=0){b.st='idle';b.dash=0;b.cd=(b.ph>1?rnd(.7,1.2):rnd(1.3,2))*(bsHas(b,'rabbioso')?.75:1)*(b.imp?.7:1)}}
 return 0}
function bsMinions(){return enemies.filter(e=>!e.dead&&!e.d.boss&&!e.d.crate).length}
function bsPick(e){const b=e.bs,seq=b.pl===1?(b.imp?['beam','nova','spin','summon','beam','nova','spin','beam']:['beam','summon','spin','beam','rain','spin','summon','beam']):b.imp?['volley','nova','lanes','rain','volley','nova','summon','lanes']:['volley','lanes','rain','summon','lanes','volley','rain','lanes'];if(bsHas(b,'impetuoso')&&b.pl!==1){seq[2]='charge';seq[6]='charge'}if(bsHas(b,'evocatore'))seq[5]='summon';let a=b.forced||seq[b.seq++%seq.length];b.forced=0;if(a==='summon'&&bsMinions()>=(bsHas(b,'evocatore')?6:4))a='volley';
 const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);if(a==='charge'){a='lanes';b.dash=clamp(R.x,-XMAX+1,XMAX-1);b.lanes=[LANES[pli]];b.chg=1}else b.chg=0;
 b.atk=a;b.st='tele';b.t0=b.tt=(b.chg?.65:a==='lanes'?(b.ph>1?1:1.25):a==='beam'?(b.ph>1?1.05:1.3):a==='spin'?.7:a==='volley'?.75:a==='summon'?.9:a==='nova'?.85:.45)*(b.imp?.82:1);
 if(a==='beam'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}SND.ar('bossCharge',e.x,b.t0);
 if(a==='lanes'&&!b.chg){if(bsHas(b,'martellante')){let safe=rint(0,4);if(safe===pli)safe=(safe+rint(1,4))%5;const ids=[0,1,2,3,4].filter(i=>i!==safe);if(Math.random()<.5)ids.reverse();b.lanes=ids.map(i=>LANES[i]);b.sweep=1}else{const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}}}
function bsExec(e){const b=e.bs,d=e.d,B=BOSS[b.pl],mx=e.x,my=e.y+(d.my||2),mz=e.z+1.6;b.st='rec';b.tt=.7;
 if(b.atk==='volley'&&bsHas(b,'vorticoso')){const n=b.ph>1?20:14,dir=Math.random()<.5?1:-1;for(let k=0;k<n;k++)b.q.push({t:k*.06,f:()=>{if(e.dead)return;const a=dir*Math.sin(k/n*Math.PI*2)*.9,sx=e.x+Math.sin(a)*1.2;if(d.ek==='el')bsShot(d,sx,my,mz,Math.sin(a)*4,7,d.dmg*.6,1);else bsShot(d,sx,my,mz,Math.sin(a)*9,Math.cos(a)*9,d.dmg*.45,0);if(k%3===0){eFlash(sx,my,mz,B.lane[0],1.4,.12);SND.ar('bossShot',e.x)}}});e.pu=1;b.tt=n*.06+.5}
 else if(b.atk==='volley'){const burst=()=>{if(e.dead)return;const n=(b.ph>1?7:5)+(bsHas(b,'rabbioso')?2:0),base=Math.atan2(R.x-e.x,-mz);for(let k=0;k<n;k++){const a=base+(k/(n-1)-.5)*1.1;if(d.ek==='el')bsShot(d,e.x+Math.sin(a)*1.2,my,mz,Math.sin(a)*4,7,d.dmg*.7,1);else bsShot(d,e.x+Math.sin(a)*.8,my,mz,Math.sin(a)*10,Math.cos(a)*10,d.dmg*.55,0)}
   eFlash(e.x,my,mz,B.lane[0],2.4,.2);fx.spark(e.x,my,mz,B.lane[0],10,6);SND.ar('bossShot',e.x);e.pu=1};burst();b.q.push({t:.45,f:burst});if(b.ph>1)b.q.push({t:.9,f:burst});b.tt=1.1}
 else if(b.atk==='lanes'&&b.sweep){b.lanes.forEach((x,i)=>{b.q.push({t:i*.2,f:()=>{const w=AR.warn[i];if(w)w.visible=false;fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.4);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.35);for(let k=0;k<4;k++){const z=lerp(e.z+2,1.5,k/3);fx.flash(x,.4,z,B.lane[0],1.6,.16);fx.debris(x,.3,z,B.deb,2,4,.12)}shake(.15);SND.ar('bossSlam'+b.pl,x);if(!dying&&Math.abs(R.x-x)<.85&&!b.hitS){b.hitS=1;hurt(d.dmg,true)}}})});b.hitS=0;e.pu=1.4;b.tt=b.lanes.length*.2+.5}
 else if(b.atk==='lanes'){arWarnHide();let hit=false;for(const x of b.lanes){fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.5);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.42);
   for(let k=0;k<7;k++){const z=lerp(e.z+2,1.5,k/6);b.q.push({t:k*.035,f:()=>{fx.flash(x,.4,z,B.lane[0],1.8,.18);fx.debris(x,.3,z,B.deb,3,4,.14);if(k%2===0)fx.smoke(x,.3,z,PL.dust,1,.6,{scroll:0})}})}
   if(!dying&&!hit&&Math.abs(R.x-x)<.85){hit=true;b.q.push({t:.2,f:()=>hurt(d.dmg,true)})}}
  shake(.3);fovKick=2.5;lightX(0,1,-6,B.lane[0],4);PP.ca=Math.max(PP.ca,.6);SND.ar('bossSlam'+b.pl,e.x);e.pu=1.6;b.tt=.9}
 else if(b.atk==='rain'){const pl=LANES.reduce((v,l)=>Math.abs(l-R.x)<Math.abs(v-R.x)?l:v),xs=[R.x,...LANES.filter(l=>l!==pl).sort(()=>Math.random()-.5).slice(0,(b.ph>1?3:2)+(bsHas(b,'tempestoso')?2:0))];if(bsHas(b,'tempestoso'))xs.push(R.x+rnd(-.4,.4));xs.forEach((x,k)=>arHazard(x,k*(bsHas(b,'tempestoso')?.16:.25),e.type));SND.ar('bossCall',e.x);b.tt=1.4}
 else if(b.atk==='beam'){/* Serafino aperto: un raggio dal nucleo a ogni corsia segnata, colpisce chi ci resta sopra (GELO) */arWarnHide();const w=e.r.body.matrixWorld.elements,cx=w[12],cy=w[13],cz=w[14];let hit=false;
  b.lanes.forEach((x,i)=>{b.q.push({t:i*.07,f:()=>{if(e.dead)return;SG.beam(cx,cy,cz,x,.45,3.5,B.lane[0],1.2,.6,1);SG.beam(cx,cy,cz,x,.45,3.5,0xffffff,.34,.42,1.1);SG.flash(cx,cy,cz,0xdff6ff,2.6,.25);
   for(let k=0;k<6;k++){const z=lerp(e.z+2,1.5,k/5);b.q.push({t:k*.03,f:()=>{eFlash(x,.4,z,B.lane[0],1.5,.18);fx.debris(x,.3,z,B.deb,2,4,.12)}})}
   if(!dying&&!hit&&Math.abs(R.x-x)<.85){hit=true;if(hurt(d.dmg,false)>0)stApply('gelo',1.4)}}})});
  shake(.3);fovKick=2.5;PP.ca=Math.max(PP.ca,.5);lightX(0,1,-6,B.lane[0],4);SND.ar('bossSlam1',e.x);e.pu=1.4;b.tt=1.05}
 else if(b.atk==='spin'){/* Serafino che ruota: bracci di gemme a spirale in ogni direzione (bullet hell), in furia piu' bracci e verso invertito a meta' */
  const D=b.ph>1?3:2.4,arms=b.ph>1?5:4,stp=b.ph>1?.1:.09,n=Math.round(D/stp),o0=rnd(0,6.28);b.spin=D;
  for(let k=0;k<n;k++)b.q.push({t:k*stp,f:()=>{if(e.dead)return;const w=e.r.body.matrixWorld.elements,dir=b.ph>1&&k>n/2?-1:1,base=o0+(dir>0?k:n-k)*.22*dir;
   for(let j=0;j<arms;j++){const a=base+j*Math.PI*2/arms,ca=Math.cos(a),sa=Math.sin(a);bsShot(d,w[12]+sa*1.9,w[13]-.3,w[14]+ca*1.9,sa*6.2,ca*6.2,d.dmg*.3,0)}if(k%4===0)SND.ar('bossShot',e.x)}});e.pu=1;b.tt=D+.5}
 else if(b.atk==='nova'){/* Ascesa: onde di sfere dell'abisso a ventaglio largo, sfalsate di mezzo passo tra un'onda e l'altra */const W=b.ph>1?3:2;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;const n=15,off=(w%2)*.5;for(let k=0;k<n;k++){const a=((k+off)/(n-.5)-.5)*2.5;bsShot(d,e.x+Math.sin(a)*1.4,my,mz+Math.cos(a)*.4,Math.sin(a)*8.5,Math.cos(a)*8.5,d.dmg*.5,0)}
   eFlash(e.x,my,mz,0xb0001a,3,.25);fx.ring(e.x,my,e.z,0x8a0010,6,.6);SND.ar('bossShot',e.x);shake(.15)}});e.pu=1.4;b.tt=W*.5+.6}
 else bsSummon(e,(b.ph>1?4:3)+(bsHas(b,'evocatore')?1:0))}
function bsSummon(e,n){const B=BOSS[e.bs.pl];for(let k=0;k<n;k++){const x=clamp(e.x+(k-(n-1)/2)*1.8,-XMAX,XMAX),z=e.z+2.5,t=B.minion[k%2];fx.portal(x,1.1,z,ARACC[e.bs.pl],.6);
  e.bs.q.push({t:.35+k*.12,f:()=>{if(state!=='play')return;const m=spawnE(t,x,z,{w:0});if(m&&bsHas(e.bs,'evocatore')){m.hp*=2.2;m.hp0=m.hp;m.elite=1}fx.flash(x,1,z,ARACC[e.bs.pl],2,.25)}})}SND.warp(e.x,e.z);e.pu=1.2}
function bsAnim(e,dt,yy){const b=e.bs,r=e.r,c=e.chg,ph2=b&&b.ph>1;if(r.xOrb.visible){r.xOrb.rotation.y+=dt*(ph2?2.6:1.4);r.xOrb.children.forEach((o,i)=>o.rotation.y+=dt*3)}if(r.xHorn.visible)r.xHorn.children.forEach((h,i)=>{if(h.geometry===GEO.sph)h.scale.setScalar(.12*(1+.4*Math.sin(T*6+i)+c))});if(r.core)r.core.scale.setScalar((1+.15*Math.sin(e.t*(ph2?10:5))+c*.6)*(r.core===r.iris?1:1));
 if(b.pl===0){const w=e.t*7;r.legs.forEach((l,i)=>{l.rotation.y=Math.sin(w+i*1.3)*.25;l.userData.f.rotation.z=Math.sin(w+i*1.3+1)*.25});r.claws.forEach((cl,i)=>{const o=(b.atk==='lanes'&&b.st==='tele')?.7*c:.15+.1*Math.sin(e.t*3+i);cl.userData.u.rotation.y=(i?-1:1)*o*.9;cl.userData.lo.rotation.y=(i?1:-1)*o*.25;cl.rotation.x=(b.atk==='lanes'&&b.st==='tele')?-c*.6:(b.st==='rec'&&b.atk==='lanes'?.3:0);cl.rotation.y=(i?-1:1)*(.15+Math.sin(e.t*1.4+i)*.1)});
  r.tail.forEach((s,i)=>{s.rotation.x=(i?.5:.45)+(b.atk==='volley'&&b.st==='tele'?c*.12:0)+Math.sin(e.t*2.2-i*.6)*.04;s.rotation.y=Math.sin(e.t*2-i*.5)*.12});r.stg.scale.setScalar(.32*(1+c));r.body.rotation.z=Math.sin(e.t*1.5)*.03;yy+=Math.abs(Math.sin(w))*.04}
 else if(b.pl===1){/* Serafino: si apre a loto per i raggi (petali in fuori e inclinati), ruota per il bullet hell, resta chiuso per evocare */
  const tele=b.st==='tele',bm=b.atk==='beam',tgt=bm&&(tele||(b.st==='rec'&&b.tt>.35))?1:b.spin>0?.22:b.atk==='summon'&&tele?.1:0;
  r.op=damp(r.op,tgt,tgt>r.op?(tele?3:6):4.5,dt);const o=r.op;for(const q of r.pet){q.p.position.set(o*1.4,q.s*o*.3,0);q.p.rotation.set(q.s*o*.25,0,-q.s*o*1.15)}r.core.scale.setScalar((.45+o*.75)*(1+.15*Math.sin(e.t*8)));
  if(b.spin>0){b.spin-=dt;r.spin=damp(r.spin,ph2?9:6.5,4,dt)}else r.spin=damp(r.spin,.45,2,dt);r.body.rotation.y+=dt*r.spin;
  r.body.position.y=2.6+Math.sin(e.t*1.3)*.12;r.body.rotation.z=Math.sin(e.t*.7)*.05;r.orb.rotation.y-=dt*(1.1+r.spin*.35);r.base.rotation.y+=dt*(.35+r.spin*.08);
  r.coreH.userData.i=.04+o*.8+(tele&&bm?c*.5:0)+(b.spin>0?.25:0);
  if(tele&&bm&&Math.random()<dt*40){const w=r.body.matrixWorld.elements,a=rnd(0,6.28),rr=rnd(2.4,3.4),dx=Math.cos(a)*rr,dy=rnd(-1.4,1.4),dz=Math.sin(a)*rr*.6;
   SG.add({x:w[12]+dx,y:w[13]+dy,z:w[14]+dz,vx:-dx/.32,vy:-dy/.32,vz:-dz/.32,life:.32,s0:.06,s1:.02,c:CC(0xdff6ff),k:1.2,scroll:0})}}
 else if(b.pl===2){const open=b.st==='tele'?c:(b.st==='rec'?.5:.15+.1*Math.sin(e.t*2));r.pet.forEach((p,i)=>p.rotation.x=-.2-open*1.1+Math.sin(e.t*3+i)*.05);r.stem.rotation.z=Math.sin(e.t*1.1)*.06;r.stem.rotation.x=Math.sin(e.t*.9)*.05;
  r.head.rotation.x=-.25-c*.2;r.sacs.forEach((s,i)=>s.scale.setScalar(.5*(1+.2*Math.sin(e.t*4+i*2))));r.ten.forEach((segs,k)=>segs.forEach((s,j)=>{s.rotation.x=Math.sin(e.t*2+k+j*.6)*.35;s.rotation.z=Math.cos(e.t*1.7+k*2+j*.5)*.3}))}
 else if(b.pl===3){r.neck.forEach((s,i)=>{s.rotation.x=Math.sin(e.t*1.4-i*.5)*.12+(i>3?-.08:0)-(b.st==='tele'?c*.06:0);s.rotation.z=Math.sin(e.t*1.1-i*.6)*.1});r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.6,.6),3,dt);
  r.jaw.rotation.x=b.st==='tele'?c*.9:b.st==='rec'?.4:.08+.05*Math.sin(e.t*4);if(Math.random()<dt*10)FXG.add({x:e.x+rnd(-1.7,1.7),y:.1,z:e.z+rnd(-1.7,1.7),vx:0,vy:rnd(1.5,3),vz:0,g:4,life:.6,s0:.12,s1:0,c:CC(pick([0xff6a00,0xffb000])),scroll:0})}
 else{const dx=R.x-e.x;r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(dx,-e.z),-.6,.6),5,dt);r.eye.rotation.x=damp(r.eye.rotation.x,.2,3,dt);const op=b.st==='tele'?1:.55+.1*Math.sin(e.t*2);r.lidT.position.y=3.75+op*.3;r.lidB.position.y=1.8-op*.25;
  r.pup.scale.set(b.st==='tele'?.45:1,1,b.st==='tele'?.45:1);r.rings.forEach((m,k)=>{m.rotation.z+=dt*(.5+k*.3)*(ph2?2:1)});r.crown.rotation.y=Math.sin(e.t*.7)*.2;r.ten.forEach((t,k)=>{t.rotation.x=Math.sin(e.t*2+k)*.3;t.rotation.z=Math.cos(e.t*1.6+k)*.3});yy+=Math.sin(e.t*1.2)*.2}
 if(b.imp&&r.xImp.visible){/* aureola: pulsa da nero a rosso scuro (piu' veloce in furia, piena durante la carica), anelli cinetici, onda orizzontale a ogni picco */
  const tl=b.st==='tele',pu=.5+.5*Math.sin(e.t*(ph2?7.5:5.2)),hi=Math.min(1,pu+(tl?c*.8:0));
  r.impM.color.setRGB(.02+.42*hi,0,.006+.03*hi).multiplyScalar(HG);r.impH.userData.i=.12+.95*hi*hi;
  r.impT.rotation.y+=dt*(ph2?1.1:.6);r.xImp.position.y=r.impY+Math.sin(e.t*1.3)*.08;for(const k of r.impK)k.rotation.y+=dt*k.userData.sp*(ph2?1.7:1)*(tl?1+2.5*c:1);
  if(pu>.96&&!b.ipk){b.ipk=1;const w=r.xImp.matrixWorld.elements;fx.ring(w[12],w[13],w[14],0x8a0010,4.6,.9);SG.cross(w[12],w[13],w[14],0xb0001a,ph2?4.2:3,.22,.45,.55)}else if(pu<.5)b.ipk=0}
 if(ph2&&Math.random()<dt*12)FXG.add({x:e.x+rnd(-1.6,1.6),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(1,2),vz:0,life:.5,s0:.12,s1:0,c:CC(ARACC[b.pl]),scroll:0});
 return yy}
function bsDie(e){const b=e.bs,B=BOSS[b.pl];AR.boss=null;arWarnHide();ui('bossH').hidden=true;b.q.length=0;
 AR.chain={x:e.x,z:e.z,n:12,t:0,pl:b.pl,imp:b.imp};AR.slowT=performance.now()+1100;timeScale=.3;SND.ar('bossDie',e.x);flashScreen('#ffffff',.8,.6);shake(.5);hitstop=.12;HAPT.bossBlow();
 for(const o of enemies)if(!o.dead&&!o.d.boss&&!o.d.crate)killE(o,null);for(const q of eshots)put(q.k,q.m);eshots.length=0;
 SV.bossK=(SV.bossK||0)+1;run.boss=(run.boss||0)+1}
function arBossUI(){const e=AR.boss;if(!e)return;const f=clamp(e.hp/e.hp0,0,1);AR.bhp=f;AR.btr=Math.max(f,damp(AR.btr,f,3,1/60));ui('bossI').style.transform=`scaleX(${f})`;ui('bossTr').style.transform=`scaleX(${AR.btr})`}
function arTick(dt){
 if(AR.slowT&&performance.now()>AR.slowT){AR.slowT=0;if(!dying)timeScale=1}
 if(phase==='arena'&&arena&&!dying&&state==='play'){
  if(!AR.boss&&!arena.bd&&arena.pause<=0&&arena.wave>0){AR.hzT-=dt;if(AR.hzT<=0){AR.hzT=rnd(3.4,5.6)/(1+.1*cycle);arHazard(Math.random()<.6?R.x:LANES[rint(0,4)],0)}}}
 arHzUpd(dt);arBossUI();
 const c=AR.chain;if(c){c.t+=dt;if(c.t>=.11){c.t=0;c.n--;const x=c.x+rnd(-2,2),y=rnd(.5,3.5),z=c.z+rnd(-1.2,1.2),k=rnd(.6,1.2);explode(x,y,z,pick(BOSS[c.pl].lane),k,{debris:BOSS[c.pl].deb});SND.boom(x,z,1,true);shake(.12);if(c.n>0)HAPT.bossPop((k-.6)/.6);
   if(c.n<=0){AR.chain=null;explode(c.x,1.5,c.z,ARACC[c.pl],2,{debris:BOSS[c.pl].deb});fx.ring(c.x,.06,c.z,0xffffff,9,.7);fx.flash(c.x,2,c.z,0xffffff,8,.4);shake(.5);fovKick=4;HAPT.bossFinal();
    for(let i=0;i<24;i++)spawnCoin(c.x+rnd(-2,2),c.z+rnd(-1,1)+6,coinVal()*2,true);banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name);SND.ar('bossClear',c.x);if(arena)arena.bd=2;if(c.imp){impUnlock();/* fine dell'Ascesa: croce di luce rosso scuro e anelli cinetici che si allargano */SG.cross(c.x,2.4,c.z,0xd0102a,17,1.1,1.9,2.2);SG.cross(c.x,2.4,c.z,0xffe0e0,8,.4,.85,1.4);flashScreen('#3a0004',.55,1);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,1.2+k*.9,c.z,0x8a0010,9+k*3,1.1),k*160)}}}}
}
function arClear(){for(const h of AR.hz){if(h.obj){h.obj.visible=false;AR.objPool[h.k].push(h.obj)}}AR.hz.length=0;arWarnHide();AR.boss=null;AR.chain=null;ui('bossH').hidden=true;if(AR.slowT){AR.slowT=0}AR.hzT=4}
function arRings(){for(const h of AR.hz){if(h.t<0)continue;const u=h.u||0,bl=Math.abs(Math.sin(u*u*Math.PI*7))>.35;ring(h.x,h.z,1.1*(1.25-.25*u),0xff2a2a);if(bl||u>.8)ring(h.x,h.z,1.32*(1.25-.25*u),0xff2a2a);ring(h.x,h.z,Math.max(.08,1.05*u),0xff2a2a);warnAt(h.x,1.35+Math.sin(T*9)*.1,h.z)}}
