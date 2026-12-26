//@@DATA
Object.assign(ENEMY,{
 boss0:{sk:'ferraglia',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x7a3416,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'eb',my:2.6},
 boss1:{sk:'gemma',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x6fa8e0,acc:0x9ff3ff,cus:1,boss:1,boom:0x9ff3ff,ek:'ei',my:3.6},
 boss2:{sk:'baccello',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x3c9a2a,acc:0xd8ff3c,cus:1,boss:1,boom:0xd8ff3c,ek:'ea',my:2.4},
 boss3:{sk:'fuocodrago',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x2a2646,acc:0x8a7cff,cus:1,boss:1,boom:0xd8d2ff,ek:'el',my:4.3},
 nucleo:{hp:20,spd:0,r:.55,y:2.4,xp:2,coin:[1,2],dmg:0,col:0x2b2f36,acc:0x00e5ff,cus:1,nuc:1,boom:0x00e5ff},
 boss4:{sk:'lacrima',hp:1850,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x9c9a94,acc:0xff9a4a,cus:1,boss:1,boom:0xffb08a,ek:'ev',my:5.2},
});
//@@CODE
/* ================= ARENE: scenografie, pericoli, boss ================= */
const BOSS=[
 {name:'Fameterna',sub:'Caduto per fame',minion:['scarabeo','sciame'],lane:[0xff6a00,0xffe23a],deb:[0x8a3a1a,0x5a2a12,0x2b2f36]},
 {name:'Candore',sub:'Caduto per troppa luce',minion:['sciame','scarabeo'],lane:[0x9ff3ff,0xffffff],deb:[0xdff6ff,0x9fd0f0,0x3f7ae0]},
 {name:'Dilago',sub:'Caduto per troppe evoluzioni',minion:['mantide','sporina'],lane:[0xd8ff3c,0xff3cac],deb:[0xff3cac,0x2a3a20,0xd8ff3c]},
 {name:'Deriva',sub:'Andato alla deriva',minion:['magmite','fenice'],lane:[0xb8b0ff,0xffffff],deb:[0x2a2646,0x8a8a8a,0x4a3a3a]},
 {name:'Numen',sub:'La stella che osserva',minion:['spettro','scarabeo'],lane:[0xff9a4a,0xf0e8ff],deb:[0xe8dcd0,0xff9a4a,0xb8a0ff]},
];
const ARACC=[0xff6a00,0x9ff3ff,0xff3cac,0xffb000,0xffb08a];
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
/* ===== Arene: scenografia di fondo per pianeta (dietro il boss), emblema a terra per pianeta, furia del boss =====
   Ogni scenografia e' costruita una volta (pigra), vive nel gruppo walls (visibile solo in arena), sale dal terreno con i pilastri
   e ha poche parti animate (an: spin/sway/bob/flick). Registrata nel batcher. */
/* scenografie di fondo dell'arena (arSet/ARSET) tolte su richiesta dell'utente: coprivano nemici e boss */
function arEmblem(pl,mt){const em=new THREE.Group(),B=(sx,sz,x,z,ry)=>{const m=new THREE.Mesh(GEO.box,mt);m.scale.set(sx,.01,sz);m.position.set(x,0,z);m.rotation.y=ry||0;em.add(m);return m},
  Rg=(r,w)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r-w,r,64),mt);m.rotation.x=-Math.PI/2;em.add(m)};
 if(pl===0){Rg(3.4,.08);Rg(2.2,.06);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;B(.5,.45,Math.cos(a)*3.62,Math.sin(a)*3.62,-a)}for(let k=0;k<6;k++){const a=k/6*Math.PI*2;B(.08,1.1,Math.cos(a)*2.8,Math.sin(a)*2.8,-a+Math.PI/2)}}
 else if(pl===1){for(let k=0;k<6;k++){const a=k/6*Math.PI*2,am=a+Math.PI/6;B(3.4,.07,Math.cos(am)*2.95,Math.sin(am)*2.95,-am+Math.PI/2);B(.07,3.3,Math.cos(a)*1.65,Math.sin(a)*1.65,-a+Math.PI/2);for(const q of[-1,1])B(.06,.8,Math.cos(a)*2.2+Math.cos(a+q*1.2)*.3,Math.sin(a)*2.2+Math.sin(a+q*1.2)*.3,-(a+q*.6)+Math.PI/2)}}
 else if(pl===2){Rg(3.5,.07);for(let k=0;k<10;k++){const a=k*.9,r=.6+k*.29,m=new THREE.Mesh(GEO.oct,mt);m.scale.set(.32,.01,.9);m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.rotation.y=-a;em.add(m)}}
 else if(pl===3){Rg(2.9,.09);Rg(1.6,.05);for(let k=0;k<16;k++){const a=k/16*Math.PI*2,L=k%2?.7:1.3;B(.1,L,Math.cos(a)*(3.1+L/2),Math.sin(a)*(3.1+L/2),-a+Math.PI/2)}}
 else{Rg(3.6,.06);Rg(2.4,.04);for(let k=0;k<4;k++){const a=k*Math.PI/2,m=new THREE.Mesh(GEO.oct,mt);m.scale.set(.5,.01,3.4);m.position.set(Math.cos(a)*1.7,0,Math.sin(a)*1.7);m.rotation.y=-a+Math.PI/2;em.add(m)}for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;B(.08,1.4,Math.cos(a)*1.1,Math.sin(a)*1.1,-a+Math.PI/2)}}
 em.position.set(0,.035,-9);return em}
function arTheme(pl){if(AR.theme===pl)return;AR.theme=pl;
 for(const w of wallP){if(!w.base){w.base=[...w.p.children];w.th={}}w.base.forEach(c=>c.visible=false);for(const k in w.th)w.th[k].g.visible=false;
  if(!w.th[pl]){w.th[pl]=arPillar(pl,w.s,w.i);w.p.add(w.th[pl].g)}const t=w.th[pl];t.g.visible=true;w.lm=t.lm;w.lc=t.lc;w.tt=t}
 if(!walls.userData.emm){walls.userData.emm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});walls.userData.ems={}}
 const ems=walls.userData.ems;for(const k in ems)ems[k].visible=false;if(!ems[pl]){ems[pl]=arEmblem(pl,walls.userData.emm);walls.add(ems[pl])}ems[pl].visible=true;walls.userData.em=ems[pl];
 walls.userData.emm.color.setHex(ARACC[pl]).multiplyScalar(.7)}
const ARRAGE=new THREE.Color(0xff2a2a);
function arWallsAnim(dt){const rage=AR.boss&&AR.boss.bs.ph>1?1:0;AR.rage=damp(AR.rage||0,rage,2,dt);
 for(const w of wallP){const t=w.tt;if(!t)continue;if(t.spin)t.spin.rotation.y+=dt*(t.fl?1:2.2);if(t.float){t.float.position.y=1.75+Math.sin(T*1.6+w.i)*.18;t.float.rotation.y+=dt*.6}if(t.fl)t.fl.scale.y=-(.5+Math.random()*.3);
  /* furia del boss: le luci dei pilastri pulsano rosse, veloci */if(AR.rage>.02&&w.lm)w.lm.color.lerp(ARRAGE,AR.rage*(.45+.45*Math.sin(T*11-w.i*.7)))}
 if(walls.userData.emm){walls.userData.emm.opacity=walls.userData.fm.opacity*(.55+.35*AR.rage);const em=walls.userData.em;if(em)em.rotation.y+=dt*(.12+AR.rage*.9)}}
/* --- pericoli d'arena: cerchio rosso, poi colpo --- */
/* lastre di vetro di Candore: servono anche ai pericoli e agli ostacoli di Manes, che possono comparire prima del boss */
function cndGeo(){if(!MC.cndE)MC.cndE=new THREE.MeshBasicMaterial({color:0x9ff3ff});
  if(!GEO.cndO){GEO.cndO=[];GEO.cndI=[];
   for(const q of[[[-.5,-.5],[.38,-.5],[.5,-.3],[.44,.28],[.12,.5],[-.36,.4]],[[-.42,-.5],[.5,-.42],[.4,.12],[.5,.36],[-.06,.5],[-.5,.2]],[[-.5,-.34],[-.2,-.5],[.5,-.5],[.46,.44],[.2,.34],[-.3,.5]]]){
    const O=[],I=[],n=q.length,v=(A,x,p)=>A.push(x,p[1],-p[0]);/* faccia fuori +x, appena sfaccettata; dentro e bordi nello stesso pezzo luminoso */
    for(let k=0;k<n;k++){const a=q[k],b2=q[(k+1)%n],c0=[.08,-.05],m=.68;v(O,m,c0);v(O,.5,a);v(O,.5,b2);v(I,-.5,c0);v(I,-.5,b2);v(I,-.5,a);v(I,.5,a);v(I,-.5,a);v(I,-.5,b2);v(I,.5,a);v(I,-.5,b2);v(I,.5,b2)}
    for(const[A,L] of[[O,GEO.cndO],[I,GEO.cndI]]){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g2.computeVertexNormals();L.push(g2)}}}}
function arObj(k){const p=AR.objPool[k]||(AR.objPool[k]=[]);let g=p.pop();if(!g){g=new THREE.Group();
  if(k===0){P('box',MS(0x5a2a12),.7,.5,.9,0,0,0,g).rotation.set(.3,.5,.2);P('box',MS(0x8a3a1a),.5,.4,.5,.2,.3,.1,g).rotation.set(-.2,.3,.6);P('box',MS(0x2b2f36),.12,.7,.12,-.2,.1,.2,g).rotation.z=.8}
  else if(k===1){/* una delle lastre di Candore, di punta */cndGeo();const q=new THREE.Group();q.rotation.z=.5;q.scale.set(.3,2.5,1.15);q.position.y=.4;g.add(q);q.add(new THREE.Mesh(GEO.cndO[1],MS(0x2a5cb8)));q.add(new THREE.Mesh(GEO.cndI[1],MC.cndE));q.rotation.x=.5}
  else if(k===2){P('cyl',ADDM(0xd8ff3c),.9,1,.9,0,0,0,g);P('cyl',ADDM(0xff3cac),.5,1,.5,0,0,0,g)}
  else if(k===3){P('cyl',cdGl(0x8f86e0),.62,1,.62,0,0,0,g);P('cyl',cdGl(0x37316e),.3,1.04,.3,.42,0,.1,g);P('cyl',cdGl(0x6a5fc0),.26,.9,.26,-.4,0,-.15,g)}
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
  else if(k===1){fx.debris(h.x,.6,h.z,BOSS[1].deb,16,6,.18);cnSpike(h.x,h.z-.2,1.25,0,.6);for(let j=0;j<6;j++){const an=j*1.047;cnSpike(h.x+Math.cos(an)*.85,h.z+Math.sin(an)*.7,.55,.03+.02*j,.45)}fx.flash(h.x,.8,h.z,0x9ff3ff,2.4,.2);fx.ring(h.x,.06,h.z,0xffffff,1.8,.3);SND.ax('shatter',h.x,h.z)}
  else{const o=arObj(k);o.position.set(h.x,2.4,h.z);o.scale.set(1,.01,1);let t0=0;const col=o;emit(.55,(dt,u)=>{u=Math.min(1,u);col.scale.set(1-u*.6,Math.max(.01,4.8*E.outB(Math.min(1,u*4))*(1-E.inC(u))),1-u*.6);if(u>=.98&&col.visible){col.visible=false;AR.objPool[k].push(col);col.scale.set(1,1,1)}});
   fx.flash(h.x,1.2,h.z,c[0],3,.25);fx.spark(h.x,.5,h.z,c[0],14,7,{vy:8});fx.ring(h.x,.06,h.z,c[0],2,.35);if(k===3){cdIms();cdShard(h.x,.4,h.z,9,6,.45);fx.smoke(h.x,.4,h.z,0x0a0814,4,.9,{vy:2,scroll:0})}SND.ar('column'+k,h.x)}
  if(h.obj){h.obj.visible=false;AR.objPool[k].push(h.obj);h.obj=null}
  shake(.14);if(!dying&&Math.abs(R.x-h.x)<1)hurt(h.src?ENEMY[h.src].dmg*.8:15,k===0||k===3);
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
const VSI={L:[['Ti osservava da quando sei atterrato.','It has been watching you since you landed.'],['Adesso guardare da lontano non gli basta più.','Now, watching from afar is no longer enough.'],['Scende, incuriosito. Ti scruta. Quasi ti annusa.','It descends, curious. It studies you. It almost sniffs at you.']],
 F:[['Non è odio. È istinto, come il tuo.','It isn’t hatred. It’s instinct, like yours.'],['Si ricorda di te.','It remembers you.'],['Ha contato ogni tua corsa.','It has counted every one of your runs.'],['Stavolta non chiude gli occhi.','This time it will not close its eyes.']],
 FI:['Due istinti. Uno solo può restare.','Two instincts. Only one can stay.']};
function cinOn(v){const c=ui('cin');if(v){c.hidden=false;void c.offsetWidth;c.classList.add('on');ui('app').classList.add('cinO')}
 else{if(c.hidden)return;c.classList.remove('on','card','sk');ui('app').classList.remove('cinO');ui('cinL').innerHTML='';setTimeout(()=>{if(!c.classList.contains('on'))c.hidden=true},600)}}
/* testo lettera per lettera (ogni parola intera su una riga); restituisce i tempi di ogni lettera per il suono dedicato (vsType) */
function cinLine(it,en,snd){const el=ui('cinL');el.classList.remove('out','all');let h='',d=0;const ds=[],js=[];for(const w of $t(it,en).split(' ')){h+='<span class="w">';for(const ch of w){d+=.045+Math.random()*.06;const j=Math.random()<.14;ds.push(d);js.push(j);h+=`<i style="animation-delay:${d.toFixed(2)}s"${j?' class="j"':''}>${ch}</i>`}h+='</span> ';d+=.16}el.innerHTML=h;if(snd!==false)SND.ar('vsType',0,{d:ds,j:js});const e=AR.boss;if(e&&e.bs)e.bs.lnEnd=performance.now()+(d+.35)*1000;return d}
function cinCard(e,on){const c=ui('cin');if(!on){c.classList.remove('card');return}const b=e.bs,f=b.imp?VSI.FI:VSI.F[Math.min(SV.vsN||0,VSI.F.length-1)];
 ui('cinK').textContent=b.imp?$t('ASCESA · BOSS FINALE','ASCENSION · FINAL BOSS'):$t('BOSS FINALE · AUGURA','FINAL BOSS · AUGURA');ui('cinN').textContent=BOSS[4].name;ui('cinS').textContent=b.vt||BOSS[4].sub;ui('cinF').textContent=$t(f[0],f[1]);c.classList.add('card')}
/* LA DISCESA — sceneggiatura dell'ingresso di Numen (tempi di fine di ogni scena; orologio proprio b.ct in tempo reale, il mondo intanto va al rallentatore).
   0 SILENZIO: la musica e' gia' muta (arena di Augura), il mondo rallenta, le bande si chiudono, calo di pressione; camera bassa dietro il rover.
   1 LO SGUARDO: la camera alza lentamente gli occhi dalla strada al cielo, fino alla stella. Prima frase.
   2 IL RICHIAMO: zoom lento sulla stella; batte come un cuore, sempre piu' in fretta, e i filamenti del cielo si accendono a ogni battito. Seconda frase. Coro che si gonfia.
   3 IL CIELO TACE: stacco netto su un campo lungo, rover minuscolo sotto il cielo spento. Silenzio totale: si sentono solo le lettere della terza frase.
   4 LA CADUTA: la stella precipita (prima piano, poi come un meteorite), la camera la segue fino al mare.
   5 L'IMPATTO: lampo, onde, scossa; un attimo sospeso con le orecchie che fischiano.
   6 SI RIALZA: inquadratura dal basso, come davanti a un idolo; gli occhi si aprono uno alla volta, ognuno col suo schiocco.
   7 LO SGUARDO DI LEI: carrello sul grande occhio, che si apre e ti fissa; respiro enorme.
   8 IL NOME: la camera arretra, scheda col nome; poi si combatte (senza musica).
   Completa la prima volta e nelle Ascese (dalla seconda volta si puo' saltare con un tocco), breve e senza testi negli altri giri. */
const VSQ={full:{L0:1.1,LK:4.6,CL:8.2,HU:9.7,FA:11.8,FZ:.4,RI:14.3,GZ:16.2,CD:19.2},short:{L0:.3,LK:1.1,CL:1.7,HU:1.95,FA:2.95,FZ:.18,RI:4,GZ:4.6,CD:6.2}};
const VSV=new THREE.Vector3(),VSP=new THREE.Vector3(),VSL=new THREE.Vector3();
/* il testo avanza solo col tocco: alla fine di ogni frase la scena si ferma (b.hk = frase attesa) finche' il giocatore non tocca; un tocco mentre la frase si scrive la mostra intera */
function vsTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter')return;const b=e.bs,q=b.iq;if(!q.full)return;const el=ui('cinL');
 if(b.wait){b.wait=0;b.hk++;ui('cin').classList.remove('sk');SND.ar('vsNext',0);return}
 if(performance.now()<b.lnEnd){el.classList.add('all');b.lnEnd=performance.now()+350}}
function vsIntroStart(e){const b=e.bs,full=!SV.vsN||!!b.imp;
 b.iq=Object.assign({full,s:{}},full?VSQ.full:VSQ.short);b.ct=0;b.hk=0;b.wait=0;b.lnEnd=0;b.hph=0;b.hbk=0;b.eyN=0;
 e.z=-72;b.iy=34;b.isk=1;b.istar=.5;b.isc=1;b.ilift=0;b.ieye=0;b.ceO=0;b.ilegs=0;e.r.legK=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;
 cinOn(true);AR.dk=full?.5:.4;timeScale=.2;esClear();R.inv=Math.max(R.inv||0,1);SND.ar('vsHushIn',0);
 if(full)window.addEventListener('pointerdown',vsTap)}
function vsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),Z0=-72,Y0=34,ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 const rd=dt/Math.max(.05,timeScale);
 /* fermate del testo: fine dello sguardo, del richiamo e del silenzio */if(q.full&&b.hk<3){const H=[q.LK,q.CL,q.HU][b.hk];if(b.ct+rd>=H){b.ct=H-1e-4;if(!b.wait&&performance.now()>=b.lnEnd){b.wait=1;ui('cin').classList.add('sk')}}else b.ct+=rd}else b.ct+=rd;
 const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const SY=Y0+3.2;/* la stella */
 if(t<q.HU){e.z=Z0;b.iy=Y0+Math.sin(t*1.3)*.35;b.isc=1;b.ilift=0}
 if(t<q.L0){/* 0 SILENZIO */const u=ss(t/q.L0);CIN.k=u;CIN.lk=u*.6;
  CIN.p.set(R.x*.3,1.5,5.4);CIN.l.set(R.x*.2,1.9,-12);CIN.f=60}
 else if(t<q.LK){/* 1 LO SGUARDO: dalla strada al cielo */const u=ss((t-q.L0)/(q.LK-q.L0));CIN.k=1;CIN.lk=Math.min(1,CIN.lk+rd*.8);
  if(q.full&&t>q.L0+.25&&once('l1'))cinLine(VSI.L[0][0],VSI.L[0][1]);
  CIN.p.set(R.x*.3,lerp(1.5,1.05,u),lerp(5.4,4.7,u));CIN.l.set(lerp(R.x*.2,e.x,u),lerp(1.9,SY,u*u),lerp(-12,Z0,u));CIN.f=lerp(60,55,u);
  b.istar=.5+u*.3;b.isk=1+u*.2}
 else if(t<q.CL){/* 2 IL RICHIAMO: zoom sulla stella che batte come un cuore */const u=(t-q.LK)/(q.CL-q.LK),ue=ss(u);CIN.lk=1;
  if(once('call')){SND.ar('vsCall',0,q.CL-q.LK);AR.dk=q.full?.45:.35}
  if(q.full&&t>q.LK+.5&&once('l2')){ui('cinL').classList.add('out');setTimeout(()=>{if(AR.boss===e&&b.st==='enter')cinLine(VSI.L[1][0],VSI.L[1][1])},420)}
  b.hph+=rd*(q.full?.85+u*u*3.6:2.2);if(b.hph>=1){b.hph-=1;b.hbk=1;SND.ar('vsBeat',0,.45+u*.75);if(u>.55)trauma=Math.max(trauma,.12+u*.18)}
  b.hbk=Math.max(0,b.hbk-rd*4.5);b.istar=.8+ue*.55+b.hbk*1;b.isk=1.2+ue*.75+b.hbk*.35;
  const sw=.06*ue;CIN.p.set(R.x*.3,1.05,4.7);CIN.l.set(e.x+Math.sin(t*1.7)*sw*6,SY+Math.sin(t*2.3)*sw*4,Z0);CIN.f=lerp(55,q.full?27:36,ue)}
 else if(t<q.HU){/* 3 IL CIELO TACE: stacco su un campo lungo, silenzio */const u=(t-q.CL)/(q.HU-q.CL);
  if(once('snap')){b.isk=0;b.istar=.12;SND.ar('vsSnap',0);AR.dk=0;SND.dread(0,1);flashScreen('#d8fff0',.22,.2);CIN.cut=1;ui('cinL').classList.add('out')}
  if(q.full&&t>q.CL+.55&&once('l3'))cinLine(VSI.L[2][0],VSI.L[2][1]);
  b.istar=.12+Math.max(0,u-.7)*1.2;/* la stella si riaccende appena prima di cadere */
  CIN.p.set(R.x*.15,2.4+u*.5,10.8);CIN.l.set(0,13+u*1.5,-40);CIN.f=63}
 else if(t<q.FA){/* 4 LA CADUTA */const d=q.FA-q.HU,u=(t-q.HU)/d,k=u<.3?.035*u/.3:.035+.965*Math.pow((u-.3)/.7,2.6);
  if(once('pl')){SND.ar('vsPlunge',0,d);b.ipx=e.x;b.ipy=b.iy;b.ipz=e.z;b.itr=0;ui('cinL').classList.add('out')}
  e.z=lerp(Z0,-16,k);b.iy=lerp(Y0,0,k);b.isc=1+.35*Math.min(1,u*2);b.ilift=1;b.istar=1.3;
  const wy=b.iy+3.2;b.itr-=rd;if(b.itr<=0){b.itr=.03;SG.beam(e.x,b.ipy+3.2,b.ipz,e.x,wy,e.z,0xff7a2a,1.1,.45,1);SG.beam(e.x,b.ipy+3.2,b.ipz,e.x,wy,e.z,0xfff4e0,.26,.35,1.25);b.ipy=b.iy;b.ipz=e.z}
  for(let i=0;i<(SV.fx?4:2);i++)SG.add({x:e.x+rnd(-1.2,1.2),y:wy+rnd(-1,1.5),z:e.z+rnd(-1,1),vx:rnd(-.8,.8),vy:rnd(2,6),vz:rnd(-1.5,0),g:0,life:rnd(.4,.8),s0:rnd(.1,.22),s1:0,c:CC(Math.random()<.5?0xff9a2f:0xb8a0ff),k:1,scroll:0});
  trauma=Math.max(trauma,k*.55);
  CIN.p.set(R.x*.1,lerp(2.9,4.6,k),lerp(11,9,k));CIN.l.set(e.x,lerp(wy,3.6,Math.sqrt(k)),e.z);CIN.f=lerp(63,52,k)}
 else{/* 5 IMPATTO, 6 SI RIALZA, 7 LO SGUARDO DI LEI, 8 IL NOME */
  if(once('imp')){e.z=-16;b.ilegs=1;shake(1);fovKick=9;flashScreen('#fff4e0',.9,.55);SND.ar('vsImpact',0);SND.ar('vsRing',0);HAPT.bossFinal();AR.dk=0;
   for(let i=0;i<4;i++)setTimeout(()=>{if(AR.boss===e)fx.ring(e.x,.08,e.z,i%2?0xb8a0ff:0xfff4e0,7+i*4.5,.9)},i*110);
   SG.cross(e.x,3.2,e.z+.4,0xfff4e0,10,.55,.85,1.4);SG.cross(e.x,3.2,e.z+.4,0xff7a2a,6,.3,.7,1.2);fx.flash(e.x,1.5,e.z,0xfff4e0,9,.4);
   for(let i=0;i<(SV.fx?64:32);i++){const a=rnd(0,6.28),v=rnd(3,11);SG.add({x:e.x+Math.cos(a)*1.4,y:.3,z:e.z+Math.sin(a)*1.4,vx:Math.cos(a)*v,vy:rnd(3,9),vz:Math.sin(a)*v*.6,g:-14,dr:1.2,life:rnd(.7,1.4),s0:rnd(.1,.24),s1:0,c:CC(Math.random()<.6?0x7a58e0:0xff7a2a),k:1,scroll:0})}}
  const r0=q.FA+q.FZ,v=Math.max(0,(t-r0)/(q.RI-r0)),vc=Math.min(1,v);
  b.iy=-2.4*(1-E.outB(vc));b.isc=1-.45*Math.exp(-4*vc)*Math.cos(9*vc);b.ilift=Math.max(0,1-vc*1.5);b.istar=.15+vc*.35;b.ieye=vc*1.25;
  if(t>r0)AR.dk=Math.min(.75,(t-r0)*.35);
  const N=e.r.weyes?e.r.weyes.length:0,no=Math.min(N,Math.floor(Math.min(1,b.ieye)*N+.5));if(no>b.eyN){b.eyN=no;SND.ar('vsEye',0,no)}
  if(t<q.RI){/* 6 dal basso, come davanti a un idolo */const k2=ss(Math.min(1,(t-q.FA)/1.2));CIN.p.set(lerp(R.x*.1,R.x*.1+2.6,k2),lerp(4.6,1.1,k2),lerp(9,6.4,k2));CIN.l.set(e.x,lerp(3.6,4.9,k2),-16);CIN.f=lerp(52,58,k2)}
  else if(t<q.GZ){/* 7 carrello sul grande occhio */const g=ss((t-q.RI)/(q.GZ-q.RI));
   if(once('eye')){b.ceO=1;SND.ar('vsOpen',0);SND.ar('vsGaze',0);AR.dk=.9}
   e.r.ce.getWorldPosition(VSV);VSP.set(R.x*.1+2.6,1.1,6.4);VSL.set(e.x,4.9,-16);
   CIN.p.set(lerp(VSP.x,VSV.x,g*.85),lerp(VSP.y,VSV.y-.25,g),lerp(VSP.z,VSV.z+5.4,g));CIN.l.set(lerp(VSL.x,VSV.x,g),lerp(VSL.y,VSV.y,g),lerp(VSL.z,VSV.z,g));CIN.f=lerp(58,36,g);trauma=Math.max(trauma,.05+g*.05)}
  else{/* 8 il nome: la camera arretra */const g=ss(Math.min(1,(t-q.GZ)/.9));
   if(once('card')){cinCard(e,true);SND.ar('vsName',0);setTimeout(()=>{if(AR.boss===e)SND.ar('bossRoar',0)},420);shake(.35);AR.dk=1}
   e.r.ce.getWorldPosition(VSV);CIN.p.set(lerp(VSV.x,R.x*.1,g),lerp(VSV.y-.25,2.1,g),lerp(VSV.z+5.4,7.6,g));CIN.l.set(lerp(VSV.x,e.x,g),lerp(VSV.y,4.4,g),-16);CIN.f=lerp(36,60,g);
   if(t>=q.CD){cinCard(e,false);vsIntroEnd(e)}}}
 return 0}
function vsIntroEnd(e){const b=e.bs;b.st='idle';e.inv=false;b.cd=1.2;b.iy=0;b.isc=1;b.ilift=0;b.ceO=0;b.istar=0;CIN.k=0;CIN.lk=0;AR.dk=null;if(!dying)timeScale=1;window.removeEventListener('pointerdown',vsTap);cinOn(false);bhArm(.3);b.cd=Math.max(b.cd,bhDur(b.imp)+.3);SV.vsN=(SV.vsN||0)+1;save();
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},600)}
/* IL RISVEGLIO — ingresso di Fameterna (Robigo), senza testo. Orologio proprio b.ct in tempo reale; il mondo non rallenta, ma il rover non spara (AR.cin) ed e' invulnerabile.
   0 TREMORE: bande che si chiudono, musica che si spegne; camera bassa dietro il rover. Tre colpi sotto la sabbia, sempre piu' vicini: il suolo sobbalza, i sassi saltano.
   1 LA SCIA: stacco su una gru alta. Una gobba di sabbia con le pinne di lamiera arriva da lontano, gira attorno al rover come uno squalo (passa a un soffio, sabbia addosso) e va al centro dell'arena.
   2 SILENZIO: stacco a filo di sabbia. La gobba si ferma e si gonfia in una duna; silenzio totale, solo sabbia che scivola e due rintocchi di metallo con un bagliore rosso sotto la sabbia.
   3 ERUZIONE: la duna esplode, il verme sale di colpo e la camera alza gli occhi e arretra per contenerlo; piove ferraglia.
   4 LA TRIVELLA: la testa si abbassa verso il rover, i quattro sensori si accendono uno alla volta, la trivella accelera fino a urlare; la camera stringe sulla bocca.
   5 RUGGITO: la testa scatta in avanti, onda di sabbia, la musica rientra, la camera torna in gioco e si accende la barra della vita.
   Completo la prima volta e nelle Ascese; breve (senza il giro attorno al rover) negli altri giri, e lo si puo' saltare con un tocco (salta alla duna che esplode). */
const WFQ={full:{TR:1.65,SC:4.1,SI:5.35,ER:6.4,DR:7.95,RO:9.3},short:{TR:.55,SC:1.85,SI:2.3,ER:3.1,DR:3.8,RO:4.95}};
const WFV=new THREE.Vector3(),WFA=new THREE.Vector3(),WFS=[0xc47a40,0xa8622f,0x8a5a3a,0x6b4428],WFM=[0x5a2a12,0x2b2f36,0x8a3a1a,0x5a5f68];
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
 else if(t<q.SI){/* 2 SILENZIO: la gobba si ferma e si gonfia in una duna; due rintocchi sotto la sabbia */const u=(t-q.SC)/(q.SI-q.SC);
  if(once('si')){if(b.mo){put('wmnd',b.mo);b.mo=null}b.ivis=1;b.isw=0;CIN.cut=1;AR.mk=0;SND.ar('wfSettle',0);fx.smoke(0,.3,-16,PL.dust,b.skip?4:10,1.2,{vy:rnd(.4,1.2),scroll:0});fx.debris(0,.4,-16,WFS,8,1.6,.07,{scroll:0})}
  b.isw=E.outB(Math.min(1,u*2.4));
  /* a ogni rintocco la trivella buca la duna per un attimo e ricade sotto */{let pk=0;for(const c of(q.full?[.42,.74]:[.35])){const v=(u-c)*(q.SI-q.SC)/.32;if(v>0&&v<1)pk=Math.max(pk,Math.sin(v*Math.PI)*(1-v*.3))}b.idv=1-.46*pk;b.idr=pk>0?6:0;b.eyN=pk>.6?1:0;if(pk>.2&&Math.random()<rd*40)fx.debris(rnd(-.6,.6),.7,-16+rnd(-.5,.5),WFS,1,2.4,.05,{scroll:0})}
  if(Math.random()<rd*7){const a=rnd(0,6.28);fx.debris(Math.cos(a)*2.3,.5,-16+Math.sin(a)*1.6,WFS,1,.6,.045,{scroll:0})}
  if(q.full){for(const[k,i]of[[.42,0],[.74,1]])if(u>k&&once('clk'+i)){SND.ar('wfClank',0,i);trauma=Math.max(trauma,.05+i*.04);SG.add({x:rnd(-.4,.4),y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.6,s0:.9+i*.35,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0});fx.debris(0,.9,-16,WFS,3+i*3,1,.05,{scroll:0})}}
  else if(u>.35&&once('clk0')){SND.ar('wfClank',0,1);SG.add({x:0,y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.5,s0:1,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(3.5,2.5,u),lerp(3.4,2.5,u),lerp(-8.2,-10.4,u));CIN.l.set(0,.3,-16);CIN.f=lerp(44,40,u)}
 else if(t<q.ER){/* 3 ERUZIONE */const u=(t-q.SI)/(q.ER-q.SI),col=imp?0x8a0010:0xff6a00;
  if(once('er')){b.ivis=1;b.eyN=0;b.isw=1;AR.mk=0;explode(0,.9,-15.2,col,2.2,{debris:WFM});fx.debris(0,.5,-16,WFS,SV.fx?44:22,9,.15,{scroll:0});fx.debris(0,1.2,-16,WFM,10,7,.14,{scroll:0});
   for(let i=0;i<16;i++)fx.smoke(rnd(-2.6,2.6),rnd(.3,2.5),-16+rnd(-1.6,1.6),PL.dust,1,1.6,{vy:rnd(1.5,5),life:rnd(1,1.6),scroll:0});
   fx.ring(0,.06,-16,imp?0x8a0010:0xffb000,9,.7);fx.ring(0,.06,-16,0xc47a40,13,1);flashScreen(imp?'#5a0008':'#ffb060',.5,.35);
   shake(1);fovKick=8;trauma=Math.max(trauma,.9);HAPT.play([70,30,90,40,30]);SND.ar('wfErupt',0)}
  const v=Math.min(1,u/.36);b.idv=1-E.outB(v);b.irear=-.26*(1-ss((u-.45)/.55)*.5);b.icore=.3*v;b.idr=lerp(0,3,v);
  if(Math.random()<rd*26){r.head.getWorldPosition(WFV);fx.smoke(WFV.x+rnd(-1.4,1.4),WFV.y-rnd(0,2.5),WFV.z+rnd(-.4,.6),PL.dust,1,.55,{vy:-1.6,life:.8,scroll:0})}
  r.head.getWorldPosition(WFV);const g=ss(Math.min(1,u/.7));CIN.k=1;CIN.lk=.75;
  CIN.p.set(lerp(2.5,2.8,g),lerp(2.5,1.5,g),lerp(-10.4,-4.2,g));CIN.l.set(lerp(0,WFV.x,g),lerp(.3,WFV.y*.86,ss(Math.min(1,u/.28))),lerp(-16,WFV.z,g));CIN.f=lerp(40,57,g)}
 else if(t<q.DR){/* 4 LA TRIVELLA: la testa si abbassa, i sensori si accendono, la trivella urla */const u=(t-q.ER)/(q.DR-q.ER);
  if(once('dr')){SND.ar('wfDrill',0,q.DR-q.ER+.5);b.cp=CIN.p.clone();b.cl=CIN.l.clone()}
  b.idv=0;b.irear=lerp(-.13,.12,ss(u*1.4));b.idr=3+22*u*u;b.icore=.3+.7*u;
  const n=Math.min(4,Math.floor(u/.6*4+.001));if(n>b.eyN){b.eyN=n;SND.ar('wfEye',0,n)}
  r.head.getWorldPosition(WFV);
  if(u>.3&&once('vent')){SND.ar('wfVent',0);for(const i of[2,4]){r.segs[i].getWorldPosition(WFA);for(let j=0;j<5;j++)fx.smoke(WFA.x+.6,WFA.y+.5,WFA.z-.8,0xd8d0c8,1,.5,{vx:rnd(1,2.5),vy:rnd(.5,1.5),vz:-rnd(.5,1.5),life:.7,scroll:0})}}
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
   0 QUIETE: bande, la musica si spegne, il vento cade; la neve rallenta e resta sospesa nell'aria (il freddo ferma tutto). Camera bassa dietro il rover.
   1 IL RICHIAMO: la neve si avvita in un vortice che converge sopra il centro dell'arena, campanelle che salgono e un coro che si gonfia; gru lenta che sale e scopre l'arena.
   2 CRISTALLIZZAZIONE: stacco su un'orbita di tre quarti. Le schegge della base salgono dal ghiaccio, i 12 petali arrivano in volo uno alla volta (prima la corona di sotto, poi quella di sopra) e si incastrano, ognuno con la sua nota; per ultima scende l'aureola come una corona.
   3 SILENZIO: il cristallo chiuso e spento sospeso nel vuoto, inquadratura frontale; un solo battito di luce dentro.
   4 L'APERTURA: il loto si apre, il nucleo si accende, lampo freddo, anelli di brina, la base gira; inquadratura dal basso come davanti a un altare.
   5 IL CANTO: il cristallo si richiude mentre un'onda di gelo corre verso il rover; la musica rientra, la camera torna in gioco, barra della vita.
   Completo la prima volta (SV.niN) e nelle Ascese; breve negli altri giri (un tocco salta al silenzio). */
const NIQ={full:{QU:1.6,RI:3.9,CR:6.5,SI:7.3,AP:8.9,CA:10.2},short:{QU:.5,RI:1.5,CR:2.85,SI:3.2,AP:4.1,CA:5.2}};
const NIV=new THREE.Vector3(),NIO=[1,3,5,7,9,11,0,2,4,6,8,10];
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
   0 LA GIUNGLA TACE: bande, la musica si spegne; dagli alberi si alzano in volo gli uccelli, gridano e spariscono, poi silenzio. Camera bassa dietro il rover.
   1 I TAMBURI: stacco su un campo alto. Tamburi rituali sempre piu' in fretta: a ogni colpo una frusta di liana sfonda la palude e si drizza verso il cielo.
   2 LA DANZA: stacco basso tra le liane, che ondeggiano tutte insieme come in una danza; la palude ribolle, un sonaglio di semi.
   3 L'EMERSIONE: il mantello di foglie sale dall'acqua grondando, con un richiamo di conchiglia; la camera alza lo sguardo.
   4 L'OCCHIO: carrello sull'occhio chiuso, le palpebre di foglia si aprono sulla fessura gialla, fischio della morte.
   5 IL GRIDO: il mantello si gonfia, il sifone sputa spore, le liane si abbattono sulla palude una dopo l'altra, onda d'acqua; la musica rientra, si torna a giocare.
   Completo la prima volta (SV.vrN) e nelle Ascese; breve negli altri giri (un tocco salta all'emersione). */
const VRQ={full:{GT:1.6,TA:4.3,AT:5.3,EM:6.7,OC:7.9,GR:9.3},short:{GT:.45,TA:1.75,AT:2.05,EM:3.0,OC:3.55,GR:4.85}};
const VRV=new THREE.Vector3(),VRO=[0,4,2,6,1,5,3,7],VRD=6.2;
function vrTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==2)return;const b=e.bs;if(b.ct<b.iq.AT-.05){b.ct=b.iq.AT+.01;b.skip=1}}
function vrIntroStart(e){const b=e.bs,full=!SV.vrN||!!b.imp,q=Object.assign({full,s:{}},full?VRQ.full:VRQ.short);
 b.iq=q;b.ct=0;b.ivis=0;b.ibow=0;b.idep=4.6;b.ilid=0;b.iinf=0;b.iup=1;b.skip=0;b.beatN=0;
 /* colpi di tamburo che accelerano: a ogni colpo sale una liana */const n=8,T0=q.GT+(q.full?.25:.1),T1=q.TA-(q.full?.35:.15);b.tb=[];let w=0;for(let i=0;i<n;i++)w+=1/(1+i*.22);let acc=T0;for(let i=0;i<n;i++){b.tb.push(acc);acc+=(T1-T0)/w/(1+i*.22)}
 b.ta=[];VRO.forEach((k,i)=>{b.ta[k]={t0:b.tb[i],d:q.full?.42:.3,sl:q.OC+(q.full?.3:.15)+i*(q.full?.075:.05)}});
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',vrTap)}
function vrIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp;
 const rd=dt/Math.max(.05,timeScale);b.ct+=rd;if(window.__vrT!=null)b.ct=window.__vrT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const sap=imp?0x8a0010:0xd8ff3c,mud=0x2a4a14;
 /* colpi di tamburo: una liana sfonda la palude */while(b.beatN<8&&t>=b.tb[b.beatN]){const i=b.beatN++;b.ivis=1;SND.ar('vrDrum',0,i);trauma=Math.max(trauma,.1+i*.025);
  const k=VRO[i],a=r.ten[k].a+e.t*.12,x=Math.sin(a)*6.4,z=-16+Math.cos(a)*6;fx.smoke(x,.2,z,0x4a1236,6,.9,{vy:rnd(1.5,3.5),life:.8,scroll:0});
  for(let j=0;j<(SV.fx?14:7);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:z+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(4,8),vz:rnd(-2,2),g:-16,life:rnd(.5,.8),s0:rnd(.05,.1),s1:0,c:CC(Math.random()<.5?sap:0xff3cac),k:.9,scroll:0});fx.ring(x,.05,z,0xff3cac,2.2,.5)}
 if(t<q.GT){/* 0 LA GIUNGLA TACE */const u=t/q.GT;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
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
   0 IL POZZO: bande, la musica si spegne; davanti al rover si apre il pozzo di lava che ribolle. Camera bassa dietro il rover.
   1 IL BATTITO: stacco a filo della lava. Un cuore batte sotto la superficie (lub-dub), ogni battito accende il pozzo e fa sobbalzare il suolo.
   2 GLI ARTIGLI: dopo il terzo battito, una pausa... e una mano sfonda la lava; poco dopo la seconda; si abbattono sul bordo e gli artigli tamburellano.
   3 LA RISALITA: il drago si tira fuori a strappi, ali chiuse addosso, cranio che penzola con la lingua, magma che gocciola.
   4 LE ORBITE: immobile. Un'orbita sfarfalla e si accende, poi l'altra; il cranio scatta verso la camera e si piega di lato.
   5 IL GRIDO: le ali esplodono aperte, le costole si spalancano sul cuore, il cranio senza mascella urla; onda di braci, la musica rientra.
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
 if(t<q.PO){/* 0 IL POZZO */const u=t/q.PO;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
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
function dsIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';dsLava(false);e.inv=false;b.ihy=null;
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
  /* Fameterna: verme di ferraglia che esce dalla duna. r.wb radice (si inabissa con r.dv), r.segs anelli di lamiera a catena (onda),
     r.head testa con collare, r.cut trivella rotante (denti), r.roll rulli nella bocca, r.core magma in fondo alla gola, r.eyes sensori rossi */
  let sd=7;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,rust=[b,MS(0x5a2a12),MS(0x8a3a1a)],steel=MS(0x2b2f36),yel=MS(0xffe23a),sand=MS(0xa8622f);
  P('sph',sand,3.6,.7,3.2,0,-.05,-.6,g);for(let k=0;k<9;k++){const a=k*.7+.3,rd=1.5+rr()*.6;P('box',rust[k%3],.3+rr()*.4,.1,.25+rr()*.3,Math.cos(a)*rd,.12,Math.sin(a)*rd*.8-.6,g).rotation.set(rr()*.6,rr()*3,rr()*.6)}
  r.wb=new THREE.Group();g.add(r.wb);r.dv=0;r.segs=[];let par=r.wb;const N=6,L=.62;
  for(let k=0;k<N;k++){const sg=new THREE.Group();if(k){sg.position.y=L}else sg.position.set(0,-.35,-1.25);sg.userData.b0=k?.28:-.1;sg.rotation.x=sg.userData.b0;par.add(sg);
   const rad=1.02-k*.02;P('cyl',rust[k%3],rad*2,L*.78,rad*2,0,L*.42,0,sg);P('cyl',steel,rad*1.84,L*.26,rad*1.84,0,L*.9,0,sg);
   const rv=P('tor',steel,rad*2.04,rad*2.04,1.6,0,L*.06,0,sg);rv.rotation.x=Math.PI/2;if(k%2)P('cyl',yel,rad*2.03,.06,rad*2.03,0,L*.62,0,sg);
   for(let j=0;j<3;j++){const a=rr()*6.28;const pn=P('box',rust[(k+j)%3],.55+rr()*.35,L*.5,.08,Math.sin(a)*rad*1.02,L*.4,Math.cos(a)*rad*1.02,sg);pn.rotation.y=a}
   const fin=P('box',rust[(k+1)%3],.1,.5,.55,0,L*.5,-rad*1.05,sg);fin.rotation.x=-.5;
   if(k===2||k===4){P('cyl6',steel,.18,.6,.18,.45,L*.4,-rad*.9,sg).rotation.x=-.9;P('cyl6',GL(0xff6a00),.12,.06,.12,.45,L*.72,-rad*1.18,sg).rotation.x=-.9}
   r.segs.push(sg);par=sg}
  r.head=new THREE.Group();r.head.position.y=L;r.head.rotation.x=.25;par.add(r.head);
  P('cyl',b,2.5,.5,2.5,0,.25,0,r.head);P('cyl',steel,2.62,.12,2.62,0,.52,0,r.head);for(let k=0;k<8;k++){const a=k*Math.PI/4;P('box',k%2?yel:steel,.3,.14,.1,Math.cos(a)*1.3,.5,Math.sin(a)*1.3,r.head).rotation.y=-a}
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,pi=P('cyl6',steel,.14,.9,.14,Math.cos(a)*1.15,-.1,Math.sin(a)*1.15,r.head);pi.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);P('cyl6',yel,.18,.2,.18,Math.cos(a)*1.2,.25,Math.sin(a)*1.2,r.head)}
  r.eyes=[];for(const a of[.55,-.55,Math.PI-.55,Math.PI+.55])r.eyes.push(P('box',GL(0xff2a2a),.16,.08,.1,Math.sin(a)*1.22,.36,Math.cos(a)*1.22,r.head));
  P('cyl',MS(0x0a0605),1.9,.08,1.9,0,.58,0,r.head);r.core=P('sph',acc,.9,.3,.9,0,.42,0,r.head);
  /* quello che resta del rover, incastrato in fondo alla gola: si vede solo a bocca aperta (r.mo 0..1, wfMaw) */
  {const w=r.wrk=new THREE.Group(),gr=MS(0x5a5f68),bl=MS(0x14161c);w.visible=false;r.head.add(w);const q=new THREE.Group();q.rotation.set(.12,.35,.2);w.add(q);P('box',gr,.62,.62,.5,0,0,0,q);P('box',MS(0x3c4048),.4,.34,.3,.04,.12,.34,q);P('box',bl,.12,.5,.12,.06,.42,.38,q);for(const s2 of[-1,1]){P('box',bl,.2,s2<0?.86:.5,.56,s2*.42,s2<0?0:-.14,-.02,q);for(let k=0;k<(s2<0?4:2);k++)P('box',gr,.26,.08,.62,s2*.42,-.3+k*.2,-.02,q)}
   P('box',yel,.64,.08,.04,0,-.12,.27,q);r.lmp=[-1,1].map(s2=>P('cyl',GL(0xfff0c0),.15,.06,.15,s2*.18,.33,.1,q))}
  r.roll=[-1,1].map(sd2=>{const c=P('cyl6',steel,.32,1.3,.32,sd2*.28,.5,0,r.head);c.rotation.z=Math.PI/2;return c});
  r.cut=new THREE.Group();r.cut.position.y=.62;r.head.add(r.cut);const tr=P('tor',steel,2.1,2.1,3,0,0,0,r.cut);tr.rotation.x=Math.PI/2;
  r.mo=0;r.spk=[];for(let k=0;k<6;k++){const pv=new THREE.Group();pv.rotation.y=k*Math.PI/3;r.cut.add(pv);r.spk.push(P('box',steel,.95,.1,.16,.475,.02,0,pv))}/* sei bracci: a bocca aperta rientrano nell'anello */
  for(let k=0;k<12;k++){const a=k*Math.PI/6,t=P('cone',k%2?steel:MS(0x5a5f68),.2,.42,.2,Math.cos(a)*1.0,.14,Math.sin(a)*1.0,r.cut);t.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);P('cone',GL(0xffb000),.08,.12,.08,Math.cos(a)*1.08,.36,Math.sin(a)*1.08,r.cut).rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}
  for(let k=0;k<6;k++){const a=k*Math.PI/3+.5;P('cone',steel,.14,.3,.14,Math.cos(a)*.5,.1,Math.sin(a)*.5,r.cut).rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8)}}
 else if(pl===1){
  /* Candore (rifatto nella 4.2.0, richiesta utente: niente bipiramide, troppo simile a un angelo di Evangelion): dodici lastre di vetro spesse, storte e scheggiate,
     strette attorno a cio' che resta di un rover col faro ancora acceso; la luce esce dalle fessure. r.pet = [{p,s}] lastre (p si allontana verso +x locale quando
     si apre, s=1 le sei alte vicine al rover, s=-1 le sei basse fuori), r.op apertura 0..1, r.body corpo (gira), r.orb corona spezzata di schegge,
     r.base schegge che girano a terra, r.core faro, r.coreH luce SG del faro (in SG.ext). Tre forme di lastra condivise: restano istanziate */
  const H=1.6;
  cndGeo();
  r.body=new THREE.Group();r.body.position.y=2.6;g.add(r.body);r.op=0;r.spin=0;
  const pale=MS(0xcfe2f0),mid=MS(0x2a5cb8),deep=MS(0x14305e),inn=MC.cndE;/* vetro blu scuro con dentro e bordi azzurri, senza bagliore: si legge sul suolo bianco */
  /* lastre: [larghezza, altezza, spessore, raggio, y, inclinazione, giro] */
  const UP=[[.9,.95,.24,.86,1.2,.12,.1],[1.1,1.9,.3,.8,.02,-.13,-.2],[.9,2.9,.22,.7,.42,.07,.1],[1.14,2.1,.32,.82,.1,.17,-.12],[.96,2.65,.26,.76,.36,-.08,.22],[.9,1.75,.28,.78,-.06,.14,-.16]],
   LO=[[.95,.8,.3,1.1,-1,-.2,.2],[.92,1.7,.26,1.08,-.5,.12,-.14],[1.2,1.1,.34,1.2,-.84,-.1,.1],[1,1.5,.28,1.12,-.62,.22,.24],[1.18,1.25,.32,1.18,-.78,-.16,-.22],[.8,.95,.26,1.06,-.92,.08,.12]];
  r.pet=[];for(let i=0;i<6;i++)for(const sd of[1,-1]){const L=(sd>0?UP:LO)[i],pv=new THREE.Group();pv.rotation.y=i*Math.PI/3+(sd<0?Math.PI/6:0);r.body.add(pv);const p=new THREE.Group();pv.add(p);
   const q=new THREE.Group();q.position.set(L[3],L[4],0);q.rotation.set(L[5],L[6],-L[5]*.7);q.scale.set(L[2],L[1],L[0]);p.add(q);const k=(i+(sd<0?1:0))%3;
   const o=new THREE.Mesh(GEO.cndO[k],sd>0?[mid,deep,b,deep,mid,deep][i]:[deep,mid,deep,mid,b,mid][i]),n2=new THREE.Mesh(GEO.cndI[k],inn);o.castShadow=true;q.add(o);q.add(n2);r.pet.push({p,s:sd,pv,q})}
  r.rvG=new THREE.Group();r.body.add(r.rvG);
  /* il rover dentro: scafo, cingoli, torretta mozza e il faro (r.core) */
  {const dk=MS(0x1a2436),gr=MS(0x6a8ab0),rv=new THREE.Group();rv.position.set(-.08,-.5,0);rv.rotation.y=Math.PI/2;rv.scale.setScalar(1.3);r.rvG.add(rv);/* guarda verso la fessura piu' larga (lastra 0) */P('box',gr,.62,.3,.86,0,0,0,rv);for(const sd of[-1,1])P('box',dk,.17,.3,.98,sd*.38,-.12,0,rv);P('box',gr,.42,.24,.42,0,.27,-.06,rv).rotation.z=.12;P('box',dk,.09,.09,.42,.05,.3,.3,rv).rotation.x=.5}
  r.core=P('ico',acc,.5,.5,.5,.42,-.12,0,r.rvG);P('ico',GL(0xffffff),.3,.3,.3,.48,-.12,0,r.rvG);
  r.orb=new THREE.Group();r.orb.position.y=H+.75;r.orb.rotation.z=.14;r.body.add(r.orb);
  for(let k=0;k<7;k++){const a=k*.72,q=P('box',k%2?GL(0x9ff3ff):pale,.3+.1*(k%3),.1,.16,Math.cos(a)*1.02,.06*Math.sin(k*2.3),Math.sin(a)*1.02,r.orb);q.rotation.set(.3*Math.sin(k),-a+Math.PI/2,.25*Math.cos(k*1.7))}
  r.base=new THREE.Group();r.base.position.y=.35;g.add(r.base);P('cyl6',ADDM(0x2a5a8a),3.2,.03,3.2,0,-.3,0,r.base);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;P('oct',k%2?MS(0x9fd0f0):MS(0xe6f6ff),.3,.8,.3,Math.cos(a)*1.7,0,Math.sin(a)*1.7,r.base).rotation.z=.25}
  r.coreH=esHalo(r.rvG,0x9ff3ff,.6,2.1,2.1,2.1,.7,-.05,0,0);r.coreH.userData.i=.05;delete r.rvG.userData.sgl;SG.ext.push(r.coreH)}
 else if(pl===2){
  /* Dilago: tutto in src_dilago.js */dlBuild(r,g,b)}
 else if(pl===3){
  /* Deriva: il pozzo resta qui, senza lava (e' buio che sale), il relitto e' in src_caldera.js */
  const ob=cdMk(0x1a1730),blk=cdMk(0x06050c),lav=cdGl(0x6a5cd8);let sd0=11;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
  r.pit=new THREE.Group();g.add(r.pit);P('cyl6',ob,4.2,.16,4.2,0,.02,0,r.pit);P('cyl6',blk,3.1,.06,3.1,0,.08,0,r.pit);P('cyl6',lav,3.35,.04,3.35,0,.075,0,r.pit);P('cyl6',blk,4.5,.04,4.5,0,.005,0,r.pit);
  for(let k=0;k<13;k++){const a=k/13*Math.PI*2+rr()*.3,r0=2.1,Lc=.7+rr()*1.3,mx=Math.cos(a),mz=Math.sin(a);const c=P('box',k%2?lav:blk,.06,.02,Lc,mx*(r0+Lc/2),.03,mz*(r0+Lc/2),r.pit);c.rotation.y=Math.atan2(mx,mz)}
  cdBuild(g,g0,r,d)}
 else{
  /* Numen, la stella che ricade (boss finale di Augura), dal concept dell'utente: tre anelli a mandorla di pietra pallida che salgono da un punto comune
     (r.pet, petali con tagli a sfaccettature) e un grande anello orizzontale (r.ring) che gira piano, tutti pieni di occhi (r.weyes {lid,ph,sp}: si chiudono
     schiacciandosi); grande occhio a rombo sul davanti dell'anello (r.ceF/r.ce, pupilla r.pup, stella interna r.inner in furia); in alto la stella del cielo
     (r.star + alone r.starH) da cui si aprono a ventaglio sedici lame di fuoco con venature gialle (r.fil {root,sd,a0,ph}); due lunghe zampe a lancia
     (r.hug) piantate nel mare ai lati, che si alzano e chiudono come una tenaglia sull'attacco "artiglio"; r.rip increspature sul mare */
  const V=THREE.Vector3,pr=b,kin=acc,blk=MS(0x0a0605),wh=GL(0xfff4e0),scl=GLE(0xfff0d8),rim=MS(0x3a0a08),iri=GLE(0xff5a1a),bod=GLE(0xff6a14),vein=GL(0xffd24a);
  g0.userData.em0=new THREE.Color(.56,.48,.42);/* pietra pallida che risplende appena da sola: resta leggibile sotto la luce cremisi (axTint) */
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const G=new THREE.Group();G.scale.setScalar(.86);G.position.y=-.55;g.add(G);r.vg=G;
  r.rip=[0,1,2].map(k=>{const m=P('tor',ADDM(0xffb08a).clone(),2,2,1,0,.06,0,g);m.rotation.x=Math.PI/2;return m});
  r.cord=[];r.weyes=[];
  const C=new THREE.Group();G.add(C);r.cen=C;
  /* occhio a mandorla appoggiato su una fascia: guarda verso +z del suo gruppo */
  const eye=(par,x,y,z,sz,rz)=>{const e2=new THREE.Group();e2.position.set(x,y,z);e2.rotation.z=rz||0;par.add(e2);P('tor',rim,.8*sz,.42*sz,.4,0,0,0,e2);P('sph',scl,.36*sz,.19*sz,.05,0,0,0,e2);P('cyl',iri,.15*sz,.02,.15*sz,0,0,.025,e2).rotation.x=Math.PI/2;P('sph',blk,.05*sz,.08*sz,.03,0,0,.035,e2);
   r.weyes.push({lid:e2,ph:rnd(0,9),sp:rnd(.15,.4)});return e2};
  /* fascia piatta lungo un percorso chiuso nel piano XY del gruppo (larghezza nel piano, spessore verso z): sfaccettata come nel concept */
  const band=(par,pts,w)=>{for(let i=0;i<pts.length;i++){const p0=pts[i],p1=pts[(i+1)%pts.length],dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy);const o=P('box',pr,w,L*1.06,.07,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,0,par);o.rotation.z=Math.atan2(dy,dx)-Math.PI/2}};
  /* mandorla (vesica): punte in (0,0) e (0,H), mezza larghezza a; due archi di cerchio */
  const vesica=(H,a,n)=>{const b2=H/2,R2=(a*a+b2*b2)/(2*a),cx=R2-a,ph=Math.asin(b2/R2),pts=[];for(const sd of[1,-1])for(let i=0;i<n;i++){const t=sd>0?-ph+2*ph*i/n:ph-2*ph*i/n,aa=sd>0?t:Math.PI-t;pts.push([Math.cos(aa)*R2-sd*cx,b2+Math.sin(aa)*R2])}
   return pts};
  const yb=.85;r.pet=[];
  [[0,0,3.65,.78,4],[.6,.32,3.05,.66,3],[-.6,-.32,3.05,.66,3]].forEach(([rz,ry,H,aw,ne],j)=>{const pg=new THREE.Group();pg.position.set(0,yb,0);pg.rotation.set(0,ry,rz);C.add(pg);
   const pts=vesica(H,aw,10);band(pg,pts,.3);
   /* occhi sulla fascia: meta' sui due archi */
   for(let i=0;i<ne;i++){const k=Math.round((i+.5)/ne*pts.length)%pts.length,q=pts[k],q2=pts[(k+1)%pts.length];eye(pg,q[0],q[1],.05,1,Math.atan2(q2[1]-q[1],q2[0]-q[0]))}
   r.pet.push(pg)});
  /* anello orizzontale */
  r.ring=new THREE.Group();r.ring.position.set(0,2.15,0);r.ring.rotation.x=Math.PI/2-.28;C.add(r.ring);{const n=28,R2=1.95,pts=[];for(let i=0;i<n;i++){const a2=i/n*Math.PI*2;pts.push([Math.cos(a2)*R2,Math.sin(a2)*R2])}band(r.ring,pts,.34);
   for(let i=0;i<8;i++){const a2=(i+.5)/8*Math.PI*2,e2=eye(r.ring,Math.cos(a2)*R2,Math.sin(a2)*R2,-.05,.95,a2+Math.PI/2);e2.rotation.x=Math.PI}}
  /* grande occhio a rombo sul davanti dell'anello */
  r.ceF=new THREE.Group();r.ceF.position.set(0,2.15+Math.sin(.28)*0,1.95*Math.cos(.28)+.12);C.add(r.ceF);P('oct',rim,1.25,.62,.16,0,0,0,r.ceF);
  r.ce=new THREE.Group();r.ce.position.z=.05;r.ceF.add(r.ce);P('oct',scl,1.0,.46,.12,0,0,0,r.ce);P('cyl',iri,.3,.02,.3,0,0,.07,r.ce).rotation.x=Math.PI/2;P('tor',rim,.42,.42,.5,0,0,.08,r.ce);r.pup=P('sph',blk,.07,.2,.04,0,0,.09,r.ce);
  r.inner=new THREE.Group();r.inner.position.z=.1;r.ce.add(r.inner);P('sph',wh,.08,.08,.04,0,0,0,r.inner);P('box',wh,.34,.02,.02,0,0,0,r.inner);P('box',wh,.02,.4,.02,0,0,0,r.inner);r.inner.scale.setScalar(.01);
  /* stella e ali di fuoco */
  r.star=new THREE.Group();r.star.position.set(0,3.25,.25);C.add(r.star);const sr=GLE(0xfff4e0);P('sph',wh,.16,.16,.16,0,0,0,r.star);P('tri3',sr,.12,.7,.02,0,.35,0,r.star);P('tri3',sr,.12,.7,.02,0,-.35,0,r.star).rotation.z=Math.PI;P('tri3',sr,.12,.7,.02,.35,0,0,r.star).rotation.z=-Math.PI/2;P('tri3',sr,.12,.7,.02,-.35,0,0,r.star).rotation.z=Math.PI/2;
  r.starH=esHalo(r.star,0xffd8b0,.45,1.3,1.3,1.3,0,0,0,0);delete r.star.userData.sgl;r.starH.userData.i=.3;SG.ext.push(r.starH);
  r.fil=[];for(let j=0;j<8;j++)for(const sd of[-1,1]){const a0=.72+j*.2+rnd(-.03,.03),Lb=5.2-Math.abs(j-2.5)*.2+rnd(-.25,.25),root=new THREE.Group();root.rotation.set(rnd(-.12,.12),0,-sd*a0);r.star.add(root);
   /* lama in due pezzi leggermente piegati: base larga verso la stella, punta sottile */
   const L1=Lb*.42,L2=Lb*.62,w=.72-j*.03;P('tri3',bod,w,L1,.05,0,L1/2,0,root).rotation.set(0,Math.PI/6,Math.PI);P('tri3',vein,w*.3,L1*.9,.03,0,L1*.5,.03,root).rotation.set(0,Math.PI/6,Math.PI);/* base stretta sulla stella, larga a meta' lama: penna di fuoco */
   const t2=new THREE.Group();t2.position.y=L1*.55;t2.rotation.z=sd*.1;root.add(t2);P('tri3',bod,w*.75,L2,.05,0,L2/2,0,t2).rotation.y=Math.PI/6;P('tri3',vein,w*.22,L2*.85,.03,sd*.02,L2*.45,.03,t2).rotation.y=Math.PI/6;
   r.fil.push({root,sd,a0,ph:rnd(0,6.28)})}
  /* due zampe a lancia piantate nel mare (stesso sistema dell'artiglio: vsArm) */
  const seg=(tip)=>{const s2=new THREE.Group();G.add(s2);if(tip){P('cone',bod,.2,1,.2,0,0,0,s2);P('cone',vein,.08,.95,.08,0,0,.02,s2)}else{P('box',bod,.18,1,.08,0,0,0,s2);P('box',vein,.06,1,.09,0,0,0,s2)}return s2};
  r.hug=[-1,1].map(sd=>{const up=seg(0),fo=seg(1),hp=new THREE.Group();G.add(hp);P('sph',wh,.1,.1,.1,0,0,0,hp);for(const k of[-1,1]){P('cone',vein,.05,.32,.05,k*.06,-.14,0,hp).rotation.z=Math.PI+k*.35}
   const qR=new THREE.Quaternion(),qC=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,-sd*Math.PI/2));
   const a2={sd,S:new V(sd*.22,3.05,.1),H:new V(sd*3.7,.75,.6),up,fo,h:hp,qR,qC};vsArm(a2,0);return a2})}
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
function bsExtras(pl,g,r){const a=BSAN[pl],ac=r.accM,mt=MS(0x8b93a1),dk=MS(0x2b2f36);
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
function bsSpawn(e){const pl=+e.type.slice(4);if(SND.bossPl)SND.bossPl(pl);/* voce del boss: timbro del suo mondo (audio.js bossVoice) */e.bs={pl,st:'enter',t:0,cd:1.4,ph:1,seq:0,q:[],lanes:[],tt:0,t0:1};e.inv=true;e.z=-46;e.x=e.bx=0;AR.boss=e;const vt0=bsVariant(e);if(e.r.cdm)cdLook(e.r,e.bs);{/* bestiario: varianti viste di questo boss (SV.bxv) */const o=(SV.bxv||(SV.bxv={}))['boss'+pl]||(SV.bxv['boss'+pl]={});for(const m of e.bs.mods)o[m]=1;if(e.bs.imp)o.imp=1}const vt=e.bs.imp?$t('Asceso','Ascended')+(vt0?' · '+vt0:''):vt0;e.bs.vt=vt;{e.hp*=1.6*(e.bs.imp?1.45:1);e.hp0=e.hp;e.bs.Tn=52}bsArmorInit(e);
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
  fx.ring(e.x,.06,e.z,0xffffff,8,.6);if(b.pl===0||b.pl===4)for(let k=0;k<3;k++)fx.fire(e.x+rnd(-1.5,1.5),rnd(1,3),e.z+rnd(-1,1),1.2);bsSummon(e,2)}
 if(b.grind>0){b.grind-=dt;/* risucchio: tira il rover verso la corsia del boss; la ferraglia parte dalla trivella verso il rover con un po' di dispersione */
  if(!dying&&state==='play'){const dx=e.x-R.x;if(Math.abs(dx)>.12){const p=Math.sign(dx)*(b.ph>1?2.5:1.9)*dt;R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}
  b.gT-=dt;if(b.gT<=0&&!e.dead){b.gT=b.ph>1?.13:.17;const w=e.r.cut.matrixWorld.elements,a=Math.atan2(R.x-w[12],-w[14])+rnd(-.3,.3);bsShot(d,w[12],w[13]-.3,w[14]+.5-1.45*e.r.wb.position.z/* la testa si sporge, il colpo parte sempre da dove partiva */,Math.sin(a)*11,Math.cos(a)*11,d.dmg*.32,0)}}
 if(b.sub&&b.st==='idle'){b.sub=0;e.inv=false}/* sicurezza: mai restare sotto la sabbia fuori dall'attacco */
 if(b.st==='idle'&&!dying&&sgWant(e,b)){sgStart(e);return 0}
 if(b.st==='idle'){b.cd-=dt;if(b.cd<=0&&!dying)bsPick(e)}
 else if(b.st==='tele'){b.tt-=dt;const u=1-b.tt/b.t0;e.tchg=u;
  if(b.atk==='lanes'||b.atk==='beam'||b.atk==='whip')b.lanes.forEach((x,i)=>{const w=arWarn(i),l=Math.max(.1,3-(e.z+2));w.visible=true;w.position.set(x,.05,(e.z+2+3)/2);w.scale.set(BHW*2,.02,l);w.userData.mat.opacity=(.18+.42*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u)});
  if(Math.random()<dt*20){const c=pick(B.lane);FXG.add({x:e.x+rnd(-1.5,1.5),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(.5,2),vz:0,life:.4,s0:.14,s1:0,c:CC(c),scroll:0})}
  if(b.tt<=0){e.tchg=0;bsExec(e)}}
 else if(b.st==='rec'){b.tt-=dt;if(b.tt<=0){b.st='idle';b.dash=0;b.cd=(b.ph>1?rnd(.7,1.2):rnd(1.3,2))*(bsHas(b,'rabbioso')?.75:1)*(b.imp?.7:1)}}
 return 0}
/* --- Dilago: fruste di liana che si abbattono sulle corsie e radici che si chiudono sotto il rover --- */

/* --- Fameterna sotto la strada (rifatto nella 4.9.0, richiesta utente: stesso concetto e stessi tempi, animazioni nuove) ---
 1 il boss si impenna, si piega ad arco e si tuffa di testa (posa in bsAnim, wfDive); 2 il dorso corre lungo la corsia come un serpente di mare: trivella a pelo di sabbia,
 schiena ad anelli che ondeggia, lastre di strada che si alzano al passaggio (WTK); 3 la terra si gonfia e la testa esplode verso l'alto, gira, si piega e ricade nel cratere; 4 il boss riemerge girando su se' stesso. */
const WM=[],WTN=18;
function wmMk(){const g=new THREE.Group(),f=new THREE.Group(),dr=new THREE.Group(),st=MS(0x2b2f36),s2=MS(0x3c4048),r1=MS(0x5a3420),r2=MS(0x7a4628),sand=MS(0xb06a34),ye=MS(0xd99a1a);
 for(const s of[-1,1]){P('dode',sand,1,.62,1.3,s*.55,-.05,.5,g).rotation.y=s*.5;P('dode',MS(0x96562c),.7,.5,1,s*.72,-.08,-.35,g)}P('dode',sand,1.1,.5,.8,0,-.08,1.05,g);
 dr.position.set(0,.3,.35);dr.rotation.order='YXZ';dr.rotation.x=-.12;g.add(dr);const co=P('cone',st,1.15,1.5,1.15,0,0,.55,dr);co.rotation.x=Math.PI/2;for(let k=0;k<12;k++){const u=k/12,a=k*1.15,q=.56*(1-u*.8);const t=P('cone',k%2?s2:ye,.2,.36,.2,Math.cos(a)*q,Math.sin(a)*q,-.1+u*1.15,dr);t.rotation.set(0,0,a-Math.PI/2)}
 const cl=P('cyl',r2,1.4,.3,1.4,0,.2,-.36,g);cl.rotation.x=Math.PI/2;const c3=P('cyl',ye,1.46,.08,1.46,0,.2,-.24,g);c3.rotation.x=Math.PI/2;const c2=P('cyl',st,1.5,.34,1.5,0,.2,-.62,g);c2.rotation.x=Math.PI/2;for(const s of[-1,1])P('box',GL(0xff2a2a),.14,.1,.2,s*.5,.72,-.4,g);
 const hs=[];for(let k=0;k<5;k++){const h=new THREE.Group(),q=1.42-.15*k;h.position.z=-1.35-k*1.02;g.add(h);let o=P('cyl',k%2?r1:r2,q,.62,q,0,0,0,h);o.rotation.x=Math.PI/2;o=P('cyl',st,q*.9,.9,q*.9,0,0,0,h);o.rotation.x=Math.PI/2;P('box',k%2?r2:r1,.12,.55-.08*k,.5,0,q*.5+.12,-.05,h).rotation.x=-.5;P('box',GL(0xff6a00),q*.5,.05,.08,0,q*.46,.34,h);hs.push(h)}
 g.add(f);g.userData={f,dr,hs};return optModel(g)}
/* posa del dorso: ph fase, k 0..1 quanto e' fuori dalla sabbia */
function wmPose(m,t,k,dt){const u=m.userData;u.dr.rotation.z+=dt*20;u.dr.position.y=.16+.08*Math.sin(t*13)-.9*(1-k);u.hs.forEach((h,i)=>{const w=Math.sin(t*9-i*1.35);h.position.y=-.06+.5*w-1.7*(1-k);h.position.x=Math.sin(t*6-i*1.1)*.26*(1+i*.2);h.rotation.x=.5*Math.cos(t*9-i*1.35);h.rotation.z=Math.sin(t*4-i)*.3})}
/* lastre di strada divelte lungo la corsia, a coppie */
function wtMk(){const g=new THREE.Group(),C=[MS(0x8a4a24),MS(0x6e3a1e),MS(0xa85a2a)],p=[];let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<WTN;i++){const q=P('box',C[i%3],.5+r()*.35,.13,.55+r()*.4,0,-1,0,g);q.userData={a:(r()-.5)*.8,b:.7+r()*.5,h:.2+r()*.24};p.push(q)}g.userData.p=p;return g}
/* cratere e testa che erutta: lastre a raggiera (sl), collo ad anelli (n) che si piega, corona di denti che gira (c) e si chiude */
function wjMk(){const g=new THREE.Group(),st=MS(0x2b2f36),s2=MS(0x3c4048),r1=MS(0x5a3420),r2=MS(0x7a4628),ye=MS(0xd99a1a),C=[MS(0x8a4a24),MS(0x6e3a1e),MS(0xa85a2a)],sl=[];
 P('cyl',MS(0x0a0605),2.1,.05,2.1,0,.04,0,g);P('cyl',GL(0xff6a00),1.5,.05,1.5,0,.06,0,g);for(let k=0;k<11;k++){const a=k*.571,h=new THREE.Group();h.position.set(Math.cos(a)*.98,0,Math.sin(a)*.98);h.rotation.y=-a;g.add(h);const q=P('box',C[k%3],.95+(k*3%4)*.12,.16,.55+(k%2)*.12,.42,0,0,h);sl.push(h)}
 const n=new THREE.Group();g.add(n);let par=n;const sg=[];for(let k=0;k<4;k++){const h=new THREE.Group();h.position.y=k?.66:-.5;par.add(h);const q=1.5-.03*k;P('cyl',k%2?r1:r2,q,.5,q,0,.28,0,h);P('cyl',st,q*.9,.68,q*.9,0,.33,0,h);if(k%2)P('cyl',ye,q*1.02,.07,q*1.02,0,.42,0,h);for(let j=0;j<3;j++){const a=j*2.1+k;P('box',r1,.12,.46,.42,Math.cos(a)*q*.52,.3,Math.sin(a)*q*.52,h).rotation.y=-a}sg.push(h);par=h}
 const hd=new THREE.Group();hd.position.y=.68;par.add(hd);P('cyl',r2,1.72,.42,1.72,0,.2,0,hd);P('cyl',st,1.84,.14,1.84,0,.44,0,hd);P('cyl',MS(0x0a0605),1.4,.06,1.4,0,.5,0,hd);P('sph',GL(0xffb000),.95,.34,.95,0,.46,0,hd);for(let k=0;k<4;k++){const a=k*1.571+.78;P('box',GL(0xff2a2a),.16,.1,.1,Math.sin(a)*.86,.24,Math.cos(a)*.86,hd).rotation.y=a}
 const c=new THREE.Group();c.position.y=.52;hd.add(c);const te=[];for(let k=0;k<10;k++){const a=k*.6283,h=new THREE.Group();h.position.set(Math.cos(a)*.78,0,Math.sin(a)*.78);h.rotation.y=-a;c.add(h);P('cone',k%2?s2:ye,.3,.85,.26,0,.4,0,h);te.push(h)}
 g.userData={sl,n,sg,c,te};return optModel(g)}
function wormMound(x,z0,T,delay,d){WM.push({x,z0,z:z0,T,t:-delay,d,m:null,j:null,k:null,ph:0,wi:WM.length%5,sd:R.x>=x?-1:1})}
function wormTrk(o,dt){const p=o.k.userData.p,L=-1.6-o.z0;p.forEach((q,i)=>{const s=i&1?1:-1,u=(i>>1)/(WTN/2-1),z=o.z0+u*L+q.userData.a*.5;if(q.userData.t==null){if(o.z>z-.2){q.userData.t=0;fx.smoke(o.x+s*.7,.1,z,PL.dust,1,.55,{vx:s*rnd(1,2),vy:rnd(.6,1.4),life:.6,scroll:0})}else{q.position.set(0,-3,0);return}}
  const t=q.userData.t+=dt,up=E.outB(Math.min(1,t/.2)),dn=sat((t-1.1-u*.3)/.5);q.position.set(o.x+s*(.7+.2*up),-.06+q.userData.h*up-.5*dn,z);q.rotation.set(q.userData.a*.35*up,q.userData.a,s*q.userData.b*up*(1-dn*.6))})}
function wormTick(dt){for(let i=WM.length-1;i>=0;i--){const o=WM[i];o.t+=dt;if(o.t<0)continue;
 if(!o.k){o.k=get('wtrk',wtMk);for(const q of o.k.userData.p)q.userData.t=null}
 if(o.ph===0){if(!o.m){o.m=get('wmnd',wmMk);o.m.rotation.set(0,0,0);o.m.scale.setScalar(1);SND.ar('bossCall',o.x);SND.ar('wfSurge',o.x/4);o.gr=0}const u=Math.min(1,o.t/o.T);o.z=lerp(o.z0,-1.1,u*u*(1.6-.6*u));
  o.m.position.set(o.x+Math.sin(o.t*14)*.07,.04,o.z);wmPose(o.m,o.t,Math.min(1,o.t/.18)*(1-.75*sat((u-.88)/.12)),dt);
  const w=arWarn(o.wi),l=Math.max(.1,3-(o.z+.9));w.visible=true;w.position.set(o.x,.05,(o.z+.9+3)/2);w.scale.set(BHW*2,.02,l);w.userData.mat.opacity=(.2+.4*Math.abs(Math.sin(u*u*Math.PI*6)))*(.5+.5*u);
  /* prua: due ventagli di sabbia e scintille dalla trivella */if(Math.random()<dt*52){const s=Math.random()<.5?-1:1;FXD.add({x:o.x+s*.5,y:.25,z:o.z+rnd(.2,.9),vx:s*rnd(2,4.5),vy:rnd(2.5,5),vz:rnd(-1,2.5),g:17,life:rnd(.4,.7),s0:rnd(.09,.19),s1:0,ease:E.late,vr:rnd(-12,12),c:CC(pick(WFS)),scroll:0,bounce:0,floor:.02})}
  if(Math.random()<dt*16){const s=Math.random()<.5?-1:1;fx.smoke(o.x+s*rnd(.9,1.3),.1,o.z-rnd(.5,5),PL.dust,1,.45,{vx:s*rnd(1,2.4),vy:rnd(.3,.9),life:.6,scroll:0})};if(Math.random()<dt*26)FXG.add({x:o.x+rnd(-.3,.3),y:.55,z:o.z+1.1,vx:rnd(-3,3),vy:rnd(2,5),vz:rnd(1,4),g:14,life:.3,s0:.06,s1:0,str:2,c:CC(Math.random()<.5?0xffe23a:0xff6a00),scroll:0});
  o.gr-=dt;if(o.gr<=0){o.gr=.1;SND.ar('wfGrind',o.x/4,.35+.5*u);trauma=Math.max(trauma,.08+.12*u)}
  if(u>=1){o.ph=1;o.t2=0;put('wmnd',o.m);o.m=null;const ww=AR.warn[o.wi];if(ww)ww.visible=false;o.j=get('wjaw',wjMk);o.j.position.set(o.x,0,-1.1);o.j.rotation.set(0,rnd(0,6),0);o.j.userData.n.rotation.y=-o.j.rotation.y;
   explode(o.x,.6,-1.1,0xff6a00,1.1,{debris:[0x5a3420,0x2b2f36,0xa85a2a]});fx.ring(o.x,.06,-1.1,0xffb000,3.2,.45);for(let k=0;k<(SV.fx?22:10);k++){const a=rnd(0,6.28),v=rnd(1,3.4);FXD.add({x:o.x+Math.cos(a)*.5,y:.3,z:-1.1+Math.sin(a)*.5,vx:Math.cos(a)*v,vy:rnd(6,12),vz:Math.sin(a)*v,g:20,life:rnd(.8,1.3),s0:rnd(.1,.26),s1:0,ease:E.late,vr:rnd(-14,14),c:CC(pick(k%3?WFS:WFM)),scroll:0,bounce:1,floor:.06,sq:[1,rnd(.4,1),rnd(.8,1.5)]})}
   for(let k=0;k<9;k++){const a=k*.7;fx.smoke(o.x+Math.cos(a)*.9,.2,-1.1+Math.sin(a)*.9,k%3?0x9a5c34:PL.dust,1,.95,{vx:Math.cos(a)*2.6,vz:Math.sin(a)*2.6,vy:rnd(1,2.4),life:.9,scroll:0})}
   shake(.45);fovKick=3.2;SND.boom(o.x,-1,1.2,true);SND.ar('wfThud',o.x/4,.9);HAPT.play([30,40,20]);
   if(!dying&&Math.abs(R.x-o.x)<BHW){if(hurt(o.d.dmg*1.15,true)>0)esKnock(o.x,1.5)}}}
 else if(o.j){o.t2+=dt;const u=o.t2,q=o.j.userData,up=u<.24?E.outB(u/.24):1,fl=E.inC(sat((u-.52)/.55)),be=E.outC(sat((u-.14)/.4));/* sale, si piega di lato lontano dal rover, ricade nel buco */
  q.n.position.y=-3.6+3.75*up-4.6*fl;q.sg.forEach((h,k)=>{h.rotation.z=o.sd*-(.05+.1*be+.26*fl)*(k?1:.4);h.rotation.x=.05*Math.sin(u*16-k*.9)});q.c.rotation.y+=dt*(20-12*fl);
  const cl=u<.2?-.55:lerp(-.55,.62,E.ioC(sat((u-.2)/.16)))*(1-fl*.4);for(const t of q.te)t.rotation.z=cl;/* denti: spalancati, poi si chiudono di scatto */if(!o.sn&&u>.33){o.sn=1;SND.ar('wfClank',o.x/4);shake(.12)}
  q.sl.forEach((h,k)=>{const g=E.outB(sat((u-.01*k)/.2)),d=sat((u-.95)/.25);h.rotation.z=(.42+.3*((k*5)%3)/2)*g*(1-d);h.position.y=.02+.1*g-.4*d});
  if(u<.9&&Math.random()<dt*30)FXD.add({x:o.x+rnd(-.8,.8),y:rnd(1,3),z:-1.1+rnd(-.6,.6),vx:rnd(-.5,.5),vy:0,vz:0,g:14,life:.6,s0:rnd(.05,.12),s1:0,ease:E.late,vr:6,c:CC(pick(WFS)),scroll:0,bounce:0,floor:.02});
  if(u>1.2){put('wjaw',o.j);o.j=null;o.sn=0}}
 wormTrk(o,dt);if(o.ph===1&&!o.j&&o.t2!=null&&(o.t2+=dt)>1.9){put('wtrk',o.k);WM.splice(i,1)}}}
function wormClear(){for(const o of WM){if(o.m)put('wmnd',o.m);if(o.j)put('wjaw',o.j);if(o.k)put('wtrk',o.k);const w=AR.warn[o.wi];if(w)w.visible=false}WM.length=0}
function bsMinions(){return enemies.filter(e=>!e.dead&&!e.d.boss&&!e.d.crate).length}
/* battito lub-dub del cuore di Caldera (0..1 per fase 0..1) */
const dsBp=x=>{const u=((x%1)+1)%1;return u<.1?1-u*3:u<.2?.7-(u-.1)*3:u<.28?.85:Math.max(0,.85-(u-.28)*6)};
function bsPick(e){const b=e.bs,seq=b.pl===4?(b.imp?['fall','nova','hug','stars','nova','summon','lull','hug']:['fall','lull','hug','stars','volley','fall','summon','hug','lull','stars']):b.pl===3?(b.imp?['gaze','nova','scream','gaze','nova','summon','scream','lanes']:['gaze','scream','heart','volley','gaze','summon','scream','lanes']):b.pl===2?(b.imp?['whip','nova','grab','whip','nova','summon','grab','whip']:['whip','grab','ink','summon','whip','volley','grab','whip']):b.pl===0?(b.imp?['grind','nova','burrow','volley','nova','burrow','summon','grind']:['grind','burrow','volley','summon','burrow','lanes','rain','grind']):b.pl===1?(b.imp?['beam','nova','spin','summon','beam','nova','spin','beam']:['beam','summon','spin','beam','rain','spin','summon','beam']):b.imp?['volley','nova','lanes','rain','volley','nova','summon','lanes']:['volley','lanes','rain','summon','lanes','volley','rain','lanes'];if(bsHas(b,'impetuoso')&&b.pl!==1&&b.pl!==4){seq[2]='charge';seq[6]='charge'}if(bsHas(b,'evocatore'))seq[5]='summon';let a=b.forced||seq[b.seq++%seq.length];b.forced=0;if(a==='summon'&&bsMinions()>=(bsHas(b,'evocatore')?6:4))a='volley';if(b.ph>1&&(b.nr=(b.nr||0)+1)%3===0)a='file';/* seconda meta': il nuovo attacco ogni tre */
 const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);if(a==='charge'){a='lanes';b.dash=clamp(R.x,-XMAX+1,XMAX-1);b.lanes=[LANES[pli]];b.chg=1}else b.chg=0;
 b.atk=a;b.st='tele';b.t0=b.tt=(b.chg?.65:a==='lanes'?(b.ph>1?1:1.25):a==='beam'?(b.ph>1?1.05:1.3):a==='spin'?.7:a==='fall'?(b.ph>1?.85:1):a==='lull'?.8:a==='hug'?(b.ph>1?.9:1.05):a==='stars'?.7:a==='gaze'?(b.ph>1?1.05:1.3):a==='scream'?.9:a==='heart'?.85:a==='whip'?(b.ph>1?.95:1.15):a==='grab'?.7:a==='ink'?.9:a==='grind'?.85:a==='burrow'?.95:a==='volley'?.75:a==='summon'?.9:a==='nova'?.85:a==='file'?.9:.45)*(b.imp?.82:1);
 if(a==='gaze')b.gzX=R.x;
 if(a==='hug'){b.hw=1;b.hc=0;b.hgX=R.x;b.hgTr=0}
 if(a==='whip'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='burrow'){const n=b.ph>1?2:1,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='beam'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}SND.ar('bossCharge',e.x,b.t0);
 if(a==='lanes'&&!b.chg){if(bsHas(b,'martellante')){let safe=rint(0,4);if(safe===pli)safe=(safe+rint(1,4))%5;const ids=[0,1,2,3,4].filter(i=>i!==safe);if(Math.random()<.5)ids.reverse();b.lanes=ids.map(i=>LANES[i]);b.sweep=1}else{const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}}}
function bsExec(e){const b=e.bs,d=e.d,B=BOSS[b.pl],mx=e.x,my=e.y+(d.my||2),mz=e.z+1.6;b.st='rec';b.tt=.7;if(b.atk==='file'){sgRows(e);return}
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
  const n=(b.ph>1?7:5)+(bsHas(b,'tempestoso')?2:0),W=b.ph>1?.62:.75,gp=b.ph>1?.2:.26,sd0=Math.random()<.5?1:-1,xs=[R.x],ls=LANES.slice().sort((p,q)=>sd0*(p-q));
  for(const x of ls)if(xs.length<n&&Math.abs(x-R.x)>.5)xs.push(x+rnd(-.3,.3));while(xs.length<n)xs.push(rnd(-XMAX,XMAX));
  xs.forEach((x,k)=>{x=clamp(x,-XMAX,XMAX);VF.push({x,z:rnd(-.4,.3),t:-k*gp,W,dmg:d.dmg*.7,sd:x<e.x?-1:1,si:0,hit:0,e})});SND.ar('bossCall',e.x);b.tt=n*gp+W}
 else if(b.atk==='lull'){/* Numen canta: archi di note che ondeggiano tutti insieme, il varco (una corsia) si sposta con l'arco */const A=b.ph>1?4:3,hy=e.r.ce.matrixWorld.elements[13]-.5;let last=-1;
  for(let k=0;k<A;k++)b.q.push({t:k*.85,f:()=>{if(e.dead)return;let gi;do gi=rint(0,4);while(gi===last);last=gi;const gx=LANES[gi],ph=rnd(0,6.28),sw=b.ph>1?1:.75,n=15;
   for(let i=0;i<n;i++){const x=lerp(-XMAX-.6,XMAX+.6,i/(n-1));if(Math.abs(x-gx)<1.05)continue;const s2=esFire(b.imp?'abisso':'nota',x,hy,e.z+1.6,{vx:0,vz:5.4,dmg:d.dmg*.4});s2.bx=x;s2.ph=ph;s2.sw=sw}
   SND.ar('vsLull',e.x);fx.ring(e.x,hy,e.z+1,0xd8fff0,3.5,.6)}});b.tt=A*.85+.6}
 else if(b.atk==='hug'){/* Numen: le braccia di sotto si allungano sul mare, le mani si aprono ai lati del rover e applaudono sul punto fissato (VISCO); in furia due volte */
  const clap=t=>{b.q.push({t,f:()=>{if(!e.dead)b.hc=1}});b.q.push({t:t+.1,f:()=>{if(e.dead)return;const X=b.hgX;SG.flash(X,1.1,-.9,0xfff4e0,3.2,.3);SG.cross(X,1.2,-.9,0xfff4e0,3.4,.16,.5,1.1);fx.ring(X,.06,-.5,0xffd2b0,3.2,.45);
    shake(.35);fovKick=2.2;SND.ar('vsClap',X);HAPT.play([30,30,15]);if(!dying&&Math.abs(R.x-X)<.95){if(hurt(d.dmg*1.05,false)>0)stApply('visco',1.8)}}})};
  clap(0);if(b.ph>1){b.q.push({t:.5,f:()=>{if(!e.dead){b.hc=0;b.hgTr=.5}}});clap(1.15);b.q.push({t:1.65,f:()=>{b.hw=0;b.hc=0}});b.tt=2.05}else{b.q.push({t:.5,f:()=>{b.hw=0;b.hc=0}});b.tt=1.1}}
 else if(b.atk==='stars'){/* Numen apre gli occhi: una costellazione si disegna a terra attorno al rover e si accende (EMP); il varco tra le due catene e' l'unico punto sicuro */
  b.cs=vsCons(b.ph>1?.75:.85);if(b.ph>1)b.q.push({t:1.3,f:()=>{if(!e.dead)b.cs=vsCons(.75)}});SND.ar('bossCharge',e.x,.8);b.tt=b.ph>1?2.4:1.15}
 else if(b.atk==='gaze'){/* Deriva: i due fari si puntano dove eri alla fine della mira; chi e' colpito resta al buio */const tx=b.gzX;let hit=false;
  e.r.neyes.forEach((o,k)=>b.q.push({t:k*.07,f:()=>{if(e.dead)return;const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],tx,1,-.2,0xb8b0ff,k?.4:1.1,k?.34:.45,.8);SG.beam(w[12],w[13],w[14],tx,1,-.2,0xffffff,k?.14:.4,k?.26:.4,1);if(!k){cdShard(tx,.3,.4,7,5,.35);fx.ring(tx,.08,.4,0xd8d2ff,3.4,.4)}eFlash(tx,.4,.4,0xd8d2ff,1.6,.15);fx.smoke(tx+rnd(-.3,.3),.2,rnd(-.4,.8),0x2a1a1a,1,.6,{vy:1,life:.7,scroll:0});
   if(!dying&&!hit&&Math.abs(R.x-tx)<BHW){hit=true;if(hurt(d.dmg*.95,false)>0)stApply('buio',1.2)}}}));shake(.22);SND.ar('bossShot',e.x);b.tt=.9}
 else if(b.atk==='scream'){/* urlo: onde di fiammelle pallide in fila sulle corsie, ognuna lascia libera una corsia diversa */const W=b.ph>1?4:3,my=e.r.head.matrixWorld.elements[13];let last=-1;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;let gap;do gap=rint(0,4);while(gap===last);last=gap;for(let k=0;k<5;k++)if(k!==gap)esFire(b.imp?'abisso':'grido',LANES[k],my-.6,e.z+1.2,{vx:0,vz:9.5,dmg:d.dmg*.45});fx.ring(e.x,my,e.z+1,0xd8d2ff,5,.5);shake(.12)}});
  PP.ca=Math.max(PP.ca,.6);fovKick=2.5;SND.ar('bossCall',e.x);b.tt=W*.5+.5}
 else if(b.atk==='heart'){/* il nucleo spento pulsa: a ogni colpo un'onda e pozze di buio davanti al rover */const N=b.ph>1?4:3;for(let k=0;k<N;k++)b.q.push({t:k*.55,f:()=>{if(e.dead)return;b.hbt=1;const w=e.r.core.matrixWorld.elements;fx.ring(w[12],.2,w[14],0xb8b0ff,6,.6);eFlash(w[12],w[13],w[14],0xb8b0ff,3,.2);shake(.18);SND.ar('bossSlam3',e.x);HAPT.play([20,40,12]);
   for(let j=0;j<2;j++){const x=j?R.x:LANES[rint(0,4)],z=rnd(-6,-2.5);cdLink(w[12],w[13],w[14],x,z,.3);esZone('ombra',x,z,.95,3.2,d.dmg*.4);for(let q=0;q<6;q++)SG.add({x,y:.3,z,vx:rnd(-2,2),vy:rnd(2,4),vz:rnd(-1,1),g:10,life:.6,s0:.08,s1:0,c:CC(0xd8d2ff),k:1.2,scroll:0})}}});b.tt=N*.55+.5}
 else if(b.atk==='whip'){/* Dilago: si scioglie e allaga le corsie segnate, fino al rover */arWarnHide();b.lanes.forEach((x,i)=>dlFlow(x,e,d,i*.14));e.pu=1.2;b.tt=1.25;SND.ar('bossSlam2',e.x)}
 else if(b.atk==='grab'){/* contagio: macchie che inseguono il rover una dopo l'altra */const n=b.ph>1?5:3,pre=b.ph>1?.66:.8;dlSpot(R.x,n,d,pre,[e.x,e.z+3]);b.tt=n*pre*.95+.3}
 else if(b.atk==='ink'){/* si divide: pezzi vivi lanciati ad arco sulle corsie, dove cadono resta una pozza */const n=b.ph>1?6:4,o=[2,3,0,1,2,3];for(let k=0;k<n;k++)b.q.push({t:k*.13,f:()=>{if(e.dead)return;const w=dlBud(e,o[k]),wx=w.x,wy=w.y,wz=w.z,s2=esFire('inchiostro',wx,wy,wz,{dmg:d.dmg*.55});esLob(s2,k===0?R.x:rnd(-XMAX,XMAX),rnd(-2.5,.5),1.05,3.6);eFlash(wx,wy,wz,0xff3cac,1.2,.12)}});SND.ar('bossShot',e.x);b.tt=1.3}
 else if(b.atk==='grind'){/* Fameterna: aspira (il rover viene tirato verso la sua corsia) e sputa ferraglia tritata, vedi bsBeh */b.grind=b.ph>1?2.6:2.1;b.gT=.25;e.pu=1;SND.ar('bossCharge',e.x,b.grind);b.tt=b.grind+.4}
 else if(b.atk==='burrow'){/* Fameterna: si inabissa, una gobba di sabbia corre lungo la corsia e alla fine erutta la trivella (wormTick) */const T=b.ph>1?1.05:1.3,gap=.35;b.sub=1;e.inv=true;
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
function bsSummon(e,n){const B=BOSS[e.bs.pl];for(let k=0;k<n;k++){const x=clamp(e.x+(k-(n-1)/2)*1.8,-XMAX,XMAX),z=e.z+2.5,t=B.minion[k%2];if(e.bs.pl===1){/* escono da un blocco di ghiaccio che si spacca */cnSpike(x,z,1.5,0,.3+k*.12);cnSpike(x+.4,z+.2,.9,.05,.3+k*.12);cnSpike(x-.4,z+.1,1,.08,.3+k*.12)}else if(e.bs.pl===2){/* nascono da sacche che scoppiano */const l=.35+k*.12;dlIms();dlSac(x,z,1.7,0,l,1.25,7);dlSac(x+.7,z+.25,.8,.04,l,1,2);dlSac(x-.65,z+.2,.9,.07,l,1,2);dlBub(x+.3,.9,z+.35,.6,.05,l-.05);dlBub(x-.4,.6,z+.45,.45,.08,l-.08)}else if(e.bs.pl===3){/* salgono da pozzi di buio */cdIms();cdWell(x,z,1.05,1+k*.12,k*.05);cdShard(x,.3,z,3,3,.4,{g:-1,l:.8})}else if(e.bs.pl===0)/* rigurgitati: palle di rottami che si aprono */wfSpit(e,x,z,.35+k*.12);else fx.portal(x,1.1,z,ARACC[e.bs.pl],.6);
  e.bs.q.push({t:.35+k*.12,f:()=>{if(state!=='play')return;const m=spawnE(t,x,z,{w:0});if(m&&bsHas(e.bs,'evocatore')){m.hp*=2.2;m.hp0=m.hp;m.elite=1}fx.flash(x,1,z,e.bs.pl===3?0xd8d2ff:ARACC[e.bs.pl],2,.25)}})}SND.warp(e.x,e.z);e.pu=1.2}
/* bocca di Fameterna: i bracci della trivella rientrano, i rulli si scostano e in fondo si vede il rover divorato, coi fari che sfarfallano */
function wfMaw(e,r,o){r.mo=o;const k=1-o;for(const s of r.spk){s.scale.x=.95*Math.max(.12,k);s.position.x=.95-.475*Math.max(.12,k)}r.roll[0].position.x=-.28-.52*o;r.roll[1].position.x=.28+.52*o;r.cut.scale.set(1+.1*o,1,1+.1*o);r.wrk.visible=o>.04;if(o>.04){r.core.scale.y*=1-.8*o;r.wrk.position.y=.05+.95*o;r.wrk.rotation.set(Math.sin(e.t*9)*.05,Math.sin(e.t*2.3)*.12,Math.sin(e.t*7)*.06);const on=Math.sin(e.t*13)+Math.sin(e.t*31)>-.5;r.lmp[0].visible=on;r.lmp[1].visible=on&&Math.sin(e.t*5)>-.2}}
/* ---------- Fameterna affamata (4.13.0, richiesta utente: aspirazione, evocazione e morte; idea di Claude) ----------
 aspirazione: vortice di sabbia (cono a strisce, una mesh) e rottami veri che spiraleggiano dai bordi fino in bocca; ogni boccone e' un rigonfiamento che scende negli anelli (wfGulp, r.gu).
 evocazione: il rigonfiamento risale e la bocca rigurgita palle di rottami, che atterrano e si aprono (stessi tempi di nascita). morte (wfFall): si strozza, si drizza, gli anelli saltano dal basso, crolla sulla strada,
 sputa il rover che aveva divorato, i fari si spengono e la sabbia se li riprende. Tempi, danni e trazione non sono cambiati. */
const WG=[],WGN=96,WFX={g:null,v:null,k:0,fall:null},WFC=[0x5a2a12,0x2b2f36,0x8a3a1a,0x5a5f68,0x6b4428,0xd99a1a],WFP=new THREE.Vector3();
function wfIms(){if(WFX.g)return;const im=WFX.g=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.5,0),new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:.85,metalness:.05}),WGN);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(WGN*3),3);im.instanceColor.setUsage(THREE.DynamicDrawUsage);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.count=0;im.frustumCulled=false;scene.add(im);
 const g=new THREE.CylinderGeometry(1,.3,1,30,8,true);g.rotateX(Math.PI/2);g.translate(0,0,.5);const v=WFX.v=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{t:{value:0},k:{value:0},a:{value:new THREE.Color(0xffd08a)},b:{value:new THREE.Color(0x4a1e0c)}},side:THREE.FrontSide,depthWrite:false,vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t,k;uniform vec3 a,b;varying vec3 vP;void main(){float n=atan(vP.y,vP.x)*.95493,q=n+vP.z*2.3+t,i=floor(q),s=fract(q),z=fract(vP.z*1.6+t*1.5+i*.37);if(vP.z>k||s>.17*(1.15-.45*vP.z)*k||z>.66)discard;gl_FragColor=vec4(mod(i,2.)<.5?a:b,1.);}'}));v.frustumCulled=false;v.visible=false;v.renderOrder=2;scene.add(v)}
const wfPc=(m,x,y,z,s,l)=>{if(WG.length>=WGN)return null;const o={m,x,y,z,x0:x,y0:y,z0:z,vx:0,vy:0,vz:0,s,l,t:0,c:pick(WFC),q:rnd(.25,1),p:rnd(.6,1.5),rx:rnd(0,6),ry:rnd(0,6),w:rnd(-9,9),w2:rnd(-9,9),a:rnd(0,6.28),e:null,h:0};WG.push(o);return o};
/* rottami che schizzano e rimbalzano */
function wfScrap(x,y,z,n,v,s,up){wfIms();if(!SV.fx)n=Math.ceil(n*.55);for(let i=0;i<n;i++){const o=wfPc(0,x,y,z,s*rnd(.5,1.4),rnd(.9,1.6));if(!o)return;const a=rnd(0,6.28),w=rnd(.25,1)*v;o.vx=Math.cos(a)*w;o.vz=Math.sin(a)*w;o.vy=rnd(.4,1.1)*(up||v)}}
/* boccone: d=1 scende verso la sabbia, d=-1 risale verso la bocca */
function wfGulp(r,d,k){if(!r.gu)r.gu=[];if(r.gu.length<4)r.gu.push({t:0,d,k:k||1})}
function wfBulge(r,dt){const G=r.gu;let pv=1;if(!G||!G.length){if(r.guOn){r.guOn=0;for(const s of r.segs)s.scale.set(1,1,1);r.head.scale.set(1,1,1)}return}r.guOn=1;for(let i=G.length-1;i>=0;i--){G[i].t+=dt/(G[i].d>0?.55:.4);if(G[i].t>=1)G.splice(i,1)}
 for(let i=0;i<7;i++){let s=1;for(const o of G){const p=o.d>0?7.5-o.t*9:-1.5+o.t*9,q=(i-p)/.85;s+=.24*o.k*Math.exp(-q*q)}const k=s/pv,n=i<6?r.segs[i]:r.head;n.scale.set(k,1,k);pv=s}}
/* bocca di aspirazione: cono e rottami; on 0..1 */
function wfSuck(e,dt,on){const r=e.r;wfIms();WFX.k=damp(WFX.k,on,on>WFX.k?5:9,dt);const v=WFX.v,k=WFX.k;v.visible=k>.03;if(!v.visible)return;r.cut.getWorldPosition(WFP);v.position.copy(WFP);v.lookAt(lerp(WFP.x,R.x,.75),.5,-2.6);v.scale.set(3.9,2.5,Math.hypot(WFP.z+2.6,WFP.y-.5));v.material.uniforms.t.value=(v.material.uniforms.t.value+dt*(1.2+2.4*k))%60;v.material.uniforms.k.value=k;
 if(on>.25&&Math.random()<dt*28*on){const s=Math.random()<.5?-1:1,o=wfPc(1,s*rnd(3.2,5.6),.15,rnd(-10,-1.5),rnd(.42,.95),rnd(.7,1.05));if(o)o.e=e}}
function wfgTick(dt){if(WFX.fall)wfFall(dt);if(!WFX.g)return;if(!AR.boss&&WFX.v.visible){WFX.k=0;WFX.v.visible=false}let n=0;
 for(let i=WG.length-1;i>=0;i--){const o=WG[i];o.t+=dt;const u=o.t/o.l;let k=1;
  if(u>=1){WG.splice(i,1);if(o.m===1&&o.e&&!o.e.dead){const r=o.e.r;r.chw=1;if(Math.random()<.45)wfGulp(r,1,.5+o.s);for(let j=0;j<3;j++)FXG.add({x:o.x,y:o.y,z:o.z+.3,vx:rnd(-4,4),vy:rnd(0,5),vz:rnd(1,5),g:14,life:.3,s0:.07,s1:0,str:2,c:CC(j?0xffb000:0xffe23a),scroll:0})}
   else if(o.m===2){wfScrap(o.x,.4,o.z,8,4.5,.42);fx.ring(o.x,.06,o.z,0xffb000,2.2,.3);for(let j=0;j<4;j++)fx.smoke(o.x+rnd(-.5,.5),.2,o.z+rnd(-.4,.4),PL.dust,1,.7,{vx:rnd(-2,2),vy:rnd(.6,1.8),scroll:0});SND.ar('wfThud',o.x/4,.5);shake(.08)}continue}
  if(o.m===0){o.vy-=17*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<.12&&o.vy<0){o.y=.12;o.vy*=-.35;o.vx*=.6;o.vz*=.6;o.w*=.5;o.w2*=.5}k=u<.75?1:(1-u)/.25}
  else if(o.m===1){o.e.r.cut.getWorldPosition(WFP);const u2=u*u,R1=1.5*(1-u)*Math.min(1,u*4),a=o.a+u2*11;o.x=lerp(o.x0,WFP.x,u2)+Math.cos(a)*R1;o.z=lerp(o.z0,WFP.z+.4,u2);o.y=lerp(.2,WFP.y,u*u2)+Math.abs(Math.sin(a))*R1*.7;k=Math.min(1,u*6)*(u>.86?(1-u)/.14*.7+.3:1);if(Math.random()<dt*5)fx.smoke(o.x,o.y,o.z,PL.dust,1,.3,{vz:-3,life:.4,scroll:0})}
  else{const v=u;o.x=lerp(o.x0,o.tx,v);o.z=lerp(o.z0,o.tz,v);o.y=lerp(o.y0,.35,v)+o.h*4*v*(1-v);if(Math.random()<dt*40)FXG.add({x:o.x,y:o.y,z:o.z,vx:rnd(-1,1),vy:rnd(0,2),vz:rnd(-3,0),g:9,life:.35,s0:.1,s1:0,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:0})}
  o.rx+=o.w*dt;o.ry+=o.w2*dt;if(n<WGN){const b=o.m===2?1:o.q;k*=o.s;dummy.position.set(o.x,o.y,o.z);dummy.rotation.set(o.rx,o.ry,0);dummy.scale.set(k*o.p,Math.max(.001,k*b),k);dummy.updateMatrix();WFX.g.setMatrixAt(n,dummy.matrix);WFX.g.setColorAt(n,CC(o.c));n++}}
 if(n||WFX.g.count){WFX.g.count=n;WFX.g.instanceMatrix.needsUpdate=WFX.g.instanceColor.needsUpdate=true}}
/* palla di rottami rigurgitata: esce dalla bocca e atterra dopo T secondi su (x,z) */
function wfSpit(e,x,z,T){wfIms();e.r.cut.getWorldPosition(WFP);for(let i=0;i<3;i++){const o=wfPc(i?3:2,WFP.x,WFP.y,WFP.z+.5,i?.5:1.05,T);if(!o)return;o.tx=x+(i?rnd(-.35,.35):0);o.tz=z+(i?rnd(-.3,.3):0);o.h=1.5;o.p=1}fx.smoke(WFP.x,WFP.y,WFP.z+.8,0x5a3420,3,.8,{vz:4,vy:1,scroll:0});eFlash(WFP.x,WFP.y,WFP.z+.6,0xffb000,2,.14)}
function wfDie(e){wfIms();const r=e.r;WFX.fall={m:e.m,r,t:0,x:e.x,z:e.z,n:0,s:0,cv:r.cutV||8,tm:e.t};r.gu=[];WFX.k=0;WFX.v.visible=false}
function wfFall(dt){const F=WFX.fall,r=F.r,m=F.m;F.t+=dt;F.tm+=dt;const t=F.t,tm=F.tm;if(t>3.7){wfFallEnd();return}if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);m.position.set(F.x,0,F.z);
 const jam=1-sat(t/.45),up=E.outB(sat((t-.5)/.45)),fl=E.inC(sat((t-1.4)/.5)),hit=t>=1.9,bn=hit?Math.exp(-(t-1.9)*7)*Math.sin((t-1.9)*26)*.05:0,sk=E.ioC(sat((t-2.85)/.8)),tr=t<1.9?.05*(1-fl):0;
 r.wb.visible=true;r.wb.position.set(0,1.02*fl-3.4*sk,.5*fl);r.wb.rotation.set(1.5*fl-bn,0,0);r.cutV=F.cv*jam;r.cut.rotation.y+=dt*r.cutV+(t<.5?rnd(-.09,.09):0);
 r.segs.forEach((s,i)=>{s.rotation.x=lerp(s.userData.b0,i?.01:0,up)-(1-fl)*.05*up*Math.sin(tm*9-i)+(hit?.03*Math.sin(i*2):-.05*Math.sin(3.14*fl)*(i>0));s.rotation.z=Math.sin(tm*38+i*1.9)*tr+(hit?.05*Math.sin(i*1.7):0)});wfBulge(r,dt);
 r.head.rotation.x=lerp(.25,-.35,up)*(1-fl);r.head.rotation.y*=1-Math.min(1,dt*6);r.head.rotation.z=Math.sin(tm*31)*tr;wfMaw({t:tm},r,1);for(const y of r.eyes)y.visible=t<1.3&&Math.sin(tm*27)>-.2;r.core.scale.setScalar(Math.max(.01,.3*jam));
 r.cut.getWorldPosition(WFP);
 if(t<.5){if(!F.g){F.g=1;wfGulp(r,-1,1.5);SND.ar('wfClank',F.x/4)}if(Math.random()<dt*70)FXG.add({x:WFP.x+rnd(-1.2,1.2),y:WFP.y+rnd(-1,1),z:WFP.z+.4,vx:rnd(-5,5),vy:rnd(0,6),vz:rnd(1,6),g:15,life:rnd(.25,.5),s0:.08,s1:0,str:2.4,c:CC(Math.random()<.5?0xffe23a:0xff6a00),scroll:0})}
 /* gli anelli cedono uno dopo l'altro, dal basso */while(F.n<6&&t>.62+F.n*.125){const s=r.segs[F.n];s.getWorldPosition(WFV);wfScrap(WFV.x,WFV.y+.4,WFV.z+.8,7,6.5,.55);fx.fire(WFV.x+rnd(-.8,.8),WFV.y+.4,WFV.z+1,.8);fx.spark(WFV.x,WFV.y+.4,WFV.z+1,0xffb000,8,7);SND.boom(WFV.x,WFV.z,.6,true);shake(.14);F.n++}
 if(hit&&!F.s){F.s=1;shake(.6);fovKick=4;SND.boom(F.x,F.z,1.4,true);SND.ar('wfThud',F.x/4,1);HAPT.play([60,40,30]);fx.ring(F.x,.06,F.z+4,0xffb000,8,.6);for(let k=0;k<7;k++){const z=F.z+1+k*1.15;for(const q of[-1,1])fx.smoke(F.x+q*rnd(1,1.7),.25,z,k%2?PL.dust:0x9a5c34,1,1.1,{vx:q*rnd(2.5,5),vy:rnd(.6,2),life:1,scroll:0});wfScrap(F.x+rnd(-1,1),.6,z,3,5,.45)}}
 /* il rover divorato rotola fuori dalla bocca, coi fari che muoiono (asse y della testa = verso il giocatore) */
 if(hit){const v=t-1.9,o=E.outC(sat(v/.7)),d=sat(v/.42);r.wrk.visible=true;r.wrk.position.set(.1*o,1+2*o,.1+1.3*d*d-(v>.42?.22*Math.abs(Math.sin((v-.42)*9))*Math.exp(-(v-.42)*5):0));r.wrk.rotation.set(-1.5+3.1*(1-o)*1.6,0,.25*o);const on=v<.95&&Math.sin(tm*21)+Math.sin(tm*47)>-.6;r.lmp[0].visible=on;r.lmp[1].visible=on&&v<.6;
  if(v>.95&&!F.o){F.o=1;r.wrk.getWorldPosition(WFV);fx.smoke(WFV.x,WFV.y+.3,WFV.z,0x2b2f36,3,.6,{vy:1.6,life:1.1,scroll:0})}}
 if(sk>0&&sk<1&&Math.random()<dt*40){const q=Math.random()<.5?-1:1;fx.smoke(F.x+q*rnd(.8,1.6),.15,F.z+rnd(0,8),PL.dust,1,.8,{vx:q,vy:rnd(.3,.9),scroll:0})}}
function wfFallEnd(){const F=WFX.fall;if(!F)return;WFX.fall=null;const r=F.r;if(F.m.parent===scene)scene.remove(F.m);F.m.visible=false;r.wb.position.set(0,0,0);r.wb.rotation.set(0,0,0);r.wrk.position.set(0,0,0);r.wrk.rotation.set(0,0,0);r.wrk.visible=false;r.lmp[0].visible=r.lmp[1].visible=true;r.head.rotation.set(.25,0,0);r.gu=[];r.guOn=1;wfBulge(r,0);r.dv=0;r.em=0;for(const s of r.segs)s.rotation.set(s.userData.b0,0,0);for(const y of r.eyes)y.visible=true;wfMaw({t:0},r,0)}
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
 if(b.pl===0){/* Fameterna: onda lungo gli anelli, testa che si impenna e sbatte, trivella che accelera, si inabissa (r.dv) */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (wfIntro): pose comandate da b.idv/irear/ilg/idr/eyN/icore, duna che si gonfia (b.isw) */e.m.visible=!!b.ivis;e.m.scale.y*=.22+.78*b.isw;
   r.dv=b.idv;r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?b.irear+b.ilg*.16:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
   r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);r.cutV=b.idr;r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
   r.eyes.forEach((o,i)=>o.visible=i<b.eyN);r.core.scale.setScalar(Math.max(.01,b.icore*(1+.15*Math.sin(e.t*9))));wfMaw(e,r,sat((b.icore-.35)/.5));return yy}
  const tl=b.st==='tele',sl=b.atk==='lanes'||b.atk==='file'||b.atk==='rain',bu=b.atk==='burrow',gr=b.grind>0;
  const dvn=wfDive(e,dt),D=WFD,fm=b.st==='firma';/* marea di ferro: si impenna e sbatte a ogni onda (b.slm), si abbassa quando l'onda gli passa sopra (b.dip) */
  if(dvn)r.dv=D.dv;else r.dv=damp(r.dv,fm&&b.dip?.72:0,fm&&b.dip?7:3.4,dt);r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8+D.zf;r.wb.rotation.y=D.tw;
  const sm=b.atk==='summon'&&!dvn&&!gr,st2=tl&&sm,sr=b.st==='rec'&&sm&&b.tt>.15,gt=tl&&b.atk==='grind';wfIms();wfSuck(e,dt,gr?1:gt?.7*c:0);r.chw=Math.max(0,(r.chw||0)-dt*7);
  /* evocazione: tre bocconi risalgono, si tira indietro gonfiandosi, poi vomita in avanti */if(st2){const i=Math.floor(c*3.4);if(i!==r.gi){r.gi=i;wfGulp(r,-1,.8+.35*i);SND.ar('wfGrind',e.x/4,.3+.2*i)}}else if(!sm)r.gi=-1;wfBulge(r,dt);
  r.wb.position.z+=gr?.55+.12*Math.sin(e.t*17):gt?-.5*c:0;
  const rear=dvn?D.rr:st2?lerp(-.2*E.outC(sat(c/.7)),.12,E.inC(sat((c-.82)/.18)))+.02*Math.sin(e.t*34)*c:sr?.09:gt?-.13*c:gr?.035+.03*Math.sin(e.t*8.5):fm?(b.slm||0):tl&&sl?-c*.22:b.st==='rec'&&sl?.12:0,lunge=gr?.02+Math.sin(e.t*30)*.02-.09*(r.chw||0):0;
  r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?rear+lunge:dvn?rear*.4:0)+(i?D.cu:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
  r.head.rotation.y=damp(r.head.rotation.y,dvn?0:clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);
  const cs=dvn?20:gr?(ph2?18:14):tl&&(b.atk==='grind'||b.atk==='volley')?3+c*12:1.3;r.cutV=damp(r.cutV||1,cs,4,dt);r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
  wfMaw(e,r,damp(r.mo,gr&&r.chw>.55?.45:gr||sr||fm||tl&&(b.atk==='grind'||b.atk==='volley'||b.atk==='summon'||b.atk==='nova'||b.atk==='rain')||b.st==='rec'&&b.atk==='volley'?1:0,gr||tl||sr?gr?16:5:3,dt));
  const ey=(Math.sin(e.t*(gr?20:3))>-.3)||tl;r.eyes.forEach(o=>o.visible=ey);
  if(!dvn&&r.dv>.05&&r.dv<.95&&Math.random()<dt*30)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.2,{scroll:0});
  if(gr){const w=r.cut.matrixWorld.elements;if(Math.random()<dt*45){const a=rnd(0,6.28),rd=rnd(2.6,3.8),dx=Math.cos(a)*rd,dy=Math.sin(a)*rd*.7;SG.add({x:w[12]+dx,y:Math.max(.3,w[13]+dy),z:w[14]+2,vx:-dx/.3,vy:-dy/.3,vz:-6.6,life:.3,s0:.05,s1:.02,c:CC(Math.random()<.5?0xffb000:0xc47a40),k:1,scroll:0})}
   if(Math.random()<dt*14)fx.smoke(R.x+rnd(-1.5,1.5),.2,rnd(-3,-8),PL.dust,1,.5,{vx:(e.x-R.x)*.8,vz:-7,vy:.4,life:.6,scroll:0})}
  else if(Math.random()<dt*3)fx.smoke(e.x+rnd(-1.4,1.4),rnd(1.5,3.5),e.z+rnd(-.5,.5),PL.dust,1,.4,{vy:-1.2,life:.8,scroll:0})}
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
 else{/* Numen: fluttua sopra il mare; l'anello gira piano, i petali respirano, gli occhi sbattono fuori tempo, il grande occhio segue il rover,
     le lame si alzano prima che i filamenti ricadano, le zampe restano piantate nel mare e si chiudono a tenaglia sull'artiglio */
  const tl=b.st==='tele',rc=b.st==='rec',at=b.atk,d=e.d,p2=b.ph>1;
  const ent=b.st==='enter';if(ent){yy+=b.iy||0;r.skyK=b.isk==null?1:b.isk;const sc=b.isc||1,sq=Math.sqrt(sc);r.vg.scale.set(.86/sq,.86*sc,.86/sq)}else{r.skyK=damp(r.skyK==null?1:r.skyK,0,1.5,dt);if(r.vg.scale.y!==.86)r.vg.scale.setScalar(.86)}
  if(Math.abs(r.skyK-(r.skyL==null?-1:r.skyL))>.004){r.skyL=r.skyK;vsSky(r.skyK)}
  yy+=.35+Math.sin(e.t*.9)*.15;r.cen.rotation.z=Math.sin(e.t*.45)*.03;
  const sing=at==='lull'&&(tl||rc&&b.tt>.4),fast=at==='stars'&&tl?1+c*3:1;r.spin=damp(r.spin||1,(sing?.3:1)*(p2?1.8:1)*fast,3,dt);
  r.ring.rotation.z+=dt*.25*r.spin;r.pet.forEach((pg,i)=>{const q=1+.025*Math.sin(e.t*1.3+i*2)+(sing?.03*Math.sin(e.t*20+i):0);pg.scale.set(q,1/q,1)});
  /* grande occhio */
  r.ceF.rotation.y=damp(r.ceF.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*1.1,-.5,.5),3,dt);
  const opn=ent?!!b.ceO:p2||((at==='stars'||at==='fall'||at==='volley'||at==='summon'||at==='nova'||at==='file')&&(tl||rc&&b.tt>.3)),cls=ent?!b.ceO:sing;r.eo=damp(r.eo||0,opn?1:cls?0:.6,opn?7:3,dt);
  if(r.eo>.85&&!r.eoL){r.eoL=1;SND.ar('vsOpen',e.x);const w=r.ce.matrixWorld.elements;SG.cross(w[12],w[13],w[14]+.3,0xfff4e0,2.2,.1,.45,1)}else if(r.eo<.4)r.eoL=0;
  r.ceBl=(r.ceBl||0)-dt;if(r.ceBl<=0&&!opn&&!cls)r.ceBl=rnd(2.5,5);const bk=r.ceBl>0&&r.ceBl<.12?.1:1;r.ce.scale.y=damp(r.ce.scale.y,Math.max(.06,(.1+r.eo*.9)*bk),12,dt);
  r.pup.scale.set(.07*(1+r.eo*.5),.2*(1-.3*r.eo),.04);r.part=damp(r.part||0,p2?1:0,3,dt);r.inner.scale.setScalar(.01+r.part*(1+.1*Math.sin(e.t*6)));r.inner.rotation.z-=dt*.8;
  r.weyes.forEach((o,i)=>{const bl=((e.t*o.sp+o.ph)%1)<.07,op=ent?((b.ieye||0)*r.weyes.length>((i*7)%r.weyes.length)+.5?1:0):sing?0:opn?1:bl?0:.85;o.lid.scale.y=damp(o.lid.scale.y,.08+op*.92,14,dt)});
  const fl=(at==='stars'&&tl?c:0)+(at==='fall'&&tl?c*.5:0)+(p2?.25:0);r.star.rotation.z=Math.sin(e.t*.3)*.08;const ist=ent?b.istar||0:0;r.star.scale.setScalar(1+.06*Math.sin(e.t*3)+fl*.18+ist*.5);r.starH.userData.i=.26+.1*Math.sin(e.t*3)+fl*.28+ist*1.8;
  /* lame di fuoco: ventaglio che respira; si alzano prima della ricaduta */
  const lift=ent?b.ilift||0:at==='fall'&&tl?c:at==='fall'&&rc&&b.tt>.3?1:0;r.lift=damp(r.lift||0,lift,lift>r.lift?3:1.5,dt);
  for(const f of r.fil)f.root.rotation.z=-f.sd*(f.a0-r.lift*.35*(f.a0/1.5)+Math.sin(e.t*1.1+f.ph)*.04+(sing?Math.sin(e.t*9+f.ph)*.03:0));
  r.rip.forEach((m,k)=>{const q=(e.t*.32+k/3)%1,sc=1.2+q*3.4;m.scale.set(sc,sc,1);m.material.opacity=(1-q)*.45;m.position.y=.04-yy/r.g.scale.y});/* increspature ferme sul pelo del mare mentre lei fluttua */
  /* zampe: a riposo le punte restano sul pelo del mare; nell'artiglio si alzano ai lati del punto fissato e si chiudono */
  b.hgTr=Math.max(0,(b.hgTr||0)-dt);if(at==='hug'&&(tl&&c<.72||b.hgTr>0))b.hgX=damp(b.hgX==null?R.x:b.hgX,R.x,6,dt);
  const hw=at==='hug'&&(tl||rc)?b.hw||0:0;r.hwC=damp(r.hwC||0,hw,hw>r.hwC?4.5:3,dt);r.hcC=damp(r.hcC||0,at==='hug'&&b.hc?1:0,b.hc?22:6,dt);if(r.hwC>.002)VSM.copy(r.vg.matrixWorld).invert();
  const sea=(.55-yy/r.g.scale.y)/.86+.02;r.tipT=(r.tipT||0)-dt;
  /* ingresso: zampe raccolte sotto il corpo finche' non tocca il mare, poi si piantano */const lk=r.legK=damp(r.legK==null?1:r.legK,ent&&!b.ilegs?0:1,ent?14:6,dt);
  for(const a of r.hug){const sd=a.sd;VSA.set(lerp(sd*1.2,sd*3.7,lk),lerp(1.7,sea,lk),.6);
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
function bsDie(e){const b=e.bs,B=BOSS[b.pl];cnRays(b);AR.boss=null;sgClear();PT.dimT=1;b.sdy=0;if(b.pl===0)wfDie(e);else if(b.pl===3)cdDie(e);else if(b.pl===2)dlDie(e);else if(b.pl===1)cnDie(e);baHUD(null);arWarnHide();wormClear();dlClear();vfClear();b.cs=null;b.hw=b.hc=0;
 if(b.pl===4){/* Numen: la porcellana va in pezzi, la stella sale e si spegne */const w=e.r.star.matrixWorld.elements;SG.cross(w[12],w[13],w[14],0x37e0ff,16,.7,2.4,2);SG.cross(w[12],w[13],w[14],0xffffff,8,.3,1.8,1.8);SND.ar('vsDie',e.x);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(e.x,.3+k*.8,e.z,0xd8fff0,7+k*3,1),k*180)}b.grind=0;ui('bossH').hidden=true;b.q.length=0;
 AR.chain={x:e.x,z:e.z,n:12,t:0,pl:b.pl,imp:b.imp};AR.slowT=performance.now()+1100;timeScale=.3;SND.ar('bossDie',e.x);flashScreen('#ffffff',.8,.6);shake(.5);hitstop=.12;HAPT.bossBlow();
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
 arHzUpd(dt);cnTick(dt);cdTick(dt);wormTick(dt);wfgTick(dt);dlTick(dt);vfTick(dt);arBossUI(dt);
 const c=AR.chain;if(c){c.t+=dt;if(c.t>=.11){c.t=0;c.n--;const x=c.x+rnd(-2,2),y=rnd(.5,3.5),z=c.z+rnd(-1.2,1.2),k=rnd(.6,1.2);if(c.pl===1){/* vetro, non fuoco */fx.debris(x,y,z,BOSS[1].deb,7,6,.15,{scroll:0});fx.flash(x,y,z,0xdff6ff,1.2,.12);SND.ax('shatter',x,z)}else if(c.pl===2){/* carne, non fuoco */dlGobs(x,y*.6,z,7,5,.34);fx.flash(x,y,z,0xd8ff3c,1.4,.12);SND.es('h_goo',x,z)}else if(c.pl===3){/* schegge e lampi freddi */cdShard(x,y+1,z,5,5,.5,{g:6});SG.flash(x,y+1,z,0xb8b0ff,2,.16)}else if(c.pl===0){/* il corpo resta in vista: solo scintille e rottami, le esplosioni le fa wfFall */fx.spark(x,y+.6,z+1,0xffb000,7,6);fx.debris(x,y,z+1,BOSS[0].deb,3,5,.16,{scroll:0})}else explode(x,y,z,pick(BOSS[c.pl].lane),k,{debris:BOSS[c.pl].deb});SND.boom(x,z,1,true);shake(.12);if(c.n>0)HAPT.bossPop((k-.6)/.6);
   if(c.n<=0){AR.chain=null;if(c.pl===4)explode(c.x,1.5,c.z,ARACC[c.pl],2,{debris:BOSS[c.pl].deb});fx.ring(c.x,.06,c.z,0xffffff,9,.7);if(c.pl!==3&&c.pl!==0)fx.flash(c.x,2,c.z,0xffffff,8,.4);shake(.5);fovKick=4;HAPT.bossFinal();
    banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name);SND.ar('bossClear',c.x);if(arena)arena.bd=2;if(c.pl===4){/* la stella sconfitta (3.17.0, richiesta utente): enorme stella ciano a quattro punte sopra l'oceano, il colore del rover */const L=c.imp?30:22;SG.cross(c.x,6,c.z,0x00b8ff,L,1.8,3.6,1.5);SG.cross(c.x,6,c.z,0x37e0ff,L*.7,1.1,3.4,1.8);SG.cross(c.x,6,c.z,0xffffff,L*.45,.6,3,2);SG.flash(c.x,6,c.z+.2,0xc8f6ff,5,.8);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,.1,c.z,k%2?0xb8a0ff:0x37e0ff,9+k*5,1.4),k*220)}impUnlock(c.imp);if(c.imp){/* fine dell'Ascesa: croce di luce rosso scuro e anelli cinetici che si allargano */{const V=c.pl===4;if(!V){SG.cross(c.x,2.4,c.z,0xd0102a,17,1.1,1.9,2.2);SG.cross(c.x,2.4,c.z,0xffe0e0,8,.4,.85,1.4)}flashScreen(V?'#c8f6ff':'#3a0004',.55,1)}for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,1.2+k*.9,c.z,0x8a0010,9+k*3,1.1),k*160)}}}}
}
function arClear(){sgClear();wfgClear();cdFallEnd();cdClear();cnClear();wormClear();dlFallEnd();dlClear();vfClear();vsSky(1);if(!ui('cin').hidden){CIN.k=0;CIN.lk=0;cinOn(false);SND.musFilter(20000);window.removeEventListener('pointerdown',vsTap);if(!dying)timeScale=1}window.removeEventListener('pointerdown',wfTap);window.removeEventListener('pointerdown',niTap);window.removeEventListener('pointerdown',vrTap);window.removeEventListener('pointerdown',dsTap);if(DSL)DSL.visible=false;if(AR.cin){AR.cin=0;CIN.k=0;CIN.lk=0;cinOn(false)}AR.mk=null;AR.dk=null;for(const h of AR.hz){if(h.obj){h.obj.visible=false;AR.objPool[h.k].push(h.obj)}}AR.hz.length=0;arWarnHide();AR.boss=null;AR.chain=null;baHUD(null);ui('bossH').hidden=true;if(AR.slowT){AR.slowT=0}AR.hzT=4}
function arRings(){vsRings();{/* Deriva: il punto preso di mira, dello stesso raggio del danno */const e=AR.boss,b=e&&e.bs;if(b&&b.pl===3&&b.atk==='gaze'&&b.gzX!=null&&(b.st==='tele'||b.st==='rec'&&b.tt>.55)){const c=e.chg,lk=b.st==='rec'||c>.75;ring(b.gzX,.2,BHW*(lk?1:1.25-.25*c),0xff2a2a);if(lk)ring(b.gzX,.2,BHW*.5,0xff2a2a)}}for(const h of AR.hz){if(h.t<0)continue;const u=h.u||0,bl=Math.abs(Math.sin(u*u*Math.PI*7))>.35;ring(h.x,h.z,1.1*(1.25-.25*u),0xff2a2a);if(bl||u>.8)ring(h.x,h.z,1.32*(1.25-.25*u),0xff2a2a);ring(h.x,h.z,Math.max(.08,1.05*u),0xff2a2a);warnAt(h.x,1.35+Math.sin(T*9)*.1,h.z)}}
