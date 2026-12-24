//@@DATA
Object.assign(ENEMY,{
 boss0:{sk:'ferraglia',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x7a3416,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'eb',my:2.6},
 boss1:{sk:'gemma',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x6fa8e0,acc:0x9ff3ff,cus:1,boss:1,boom:0x9ff3ff,ek:'ei',my:3.6},
 boss2:{sk:'baccello',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x3c9a2a,acc:0xd8ff3c,cus:1,boss:1,boom:0xd8ff3c,ek:'ea',my:2.4},
 boss3:{sk:'fuocodrago',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x2a1a17,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'el',my:4.3},
 nucleo:{hp:20,spd:0,r:.55,y:2.4,xp:2,coin:[1,2],dmg:0,col:0x2b2f36,acc:0x00e5ff,cus:1,nuc:1,boom:0x00e5ff},
 boss4:{sk:'lacrima',hp:1850,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x9c9a94,acc:0xff9a4a,cus:1,boss:1,boom:0xffb08a,ek:'ev',my:5.2},
});
//@@CODE
/* ================= ARENE: scenografie, pericoli, boss ================= */
const BOSS=[
 {name:'Divoraferro',sub:'Tiranno di Ferrox',minion:['scarabeo','sciame'],lane:[0xff6a00,0xffe23a],deb:[0x8a3a1a,0x5a2a12,0x2b2f36]},
 {name:'Serafino di Cristallo',sub:'Custode di Nivalis',minion:['sciame','scarabeo'],lane:[0x9ff3ff,0xffffff],deb:[0xdff6ff,0x9fd0f0,0x3f7ae0]},
 {name:'Strangoliana',sub:'Cuore di Viridia',minion:['mantide','sporina'],lane:[0xd8ff3c,0xff3cac],deb:[0xff3cac,0x2a3a20,0xd8ff3c]},
 {name:'Drago Scuoiato',sub:'Signore di Pyros',minion:['magmite','fenice'],lane:[0xff6a00,0xffee55],deb:[0x2a1a17,0xff6a00,0x4a3a3a]},
 {name:'Vespera',sub:'La stella che ricade',minion:['spettro','scarabeo'],lane:[0xff9a4a,0xd8fff0],deb:[0xe8dcd0,0xff9a4a,0x7fffd0]},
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
/* --- Vespera (boss finale di Umbra): aiuti senza allocazioni per fotogramma --- */
const VSA=new THREE.Vector3(),VSB=new THREE.Vector3(),VSC=new THREE.Vector3(),VSU=new THREE.Vector3(0,1,0),VSM=new THREE.Matrix4(),VF=[];
/* cilindro m (alto 1 lungo y) steso tra i punti a e c */
function vsSeg(m,a,c){VSC.subVectors(c,a);const L=VSC.length()||1e-3;m.position.addVectors(a,c).multiplyScalar(.5);m.scale.y=L;m.quaternion.setFromUnitVectors(VSU,VSC.multiplyScalar(1/L))}
/* braccio di sotto: spalla S, mano H, gomito alzato tanto piu' quanto il braccio e' steso (hw) */
function vsArm(a,hw){VSB.addVectors(a.S,a.H).multiplyScalar(.5);VSB.x+=a.sd*(.35+hw*.4);VSB.y+=.15+hw*1.4;VSB.z-=.1;vsSeg(a.up,a.S,VSB);vsSeg(a.fo,VSB,a.H);a.h.position.copy(a.H)}
/* i filamenti del cielo di Umbra si spengono mentre Vespera scende (sono lei) */
function vsSky(k){if(!SKYF.h)return;for(const m of[SKYF.h,SKYF.c]){const t=m.material;if(!t.userData.c0)t.userData.c0=t.color.clone();t.color.copy(t.userData.c0).multiplyScalar(k)}SKYF.g.visible=k>.01}
/* ===== ingresso di Vespera: la stella si stacca dal cielo e si fionda sul pianeta (cinematica prima della lotta) =====
   lassu' la stella batte sempre piu' in fretta e i filamenti si accendono; il cielo tace di colpo; la stella precipita come un meteorite
   con una scia di luce; impatto sul mare cremisi; si rialza, si apre, gli occhi si aprono uno alla volta, poi la scheda col nome.
   Completa la prima volta e nelle Ascese, breve negli altri giri (SV.vsN = volte in cui e' stata vista). */
const VSI={L:[['Hai mai guardato le stelle troppo a lungo?','Have you ever looked at the stars for too long?'],['Una di loro ha guardato te.','One of them was looking back.'],['Ora scende a cancellarti.','Now it descends to unmake you.']],
 F:[["Nessuno l'ha mai vista due volte.",'No one has ever seen her twice.'],['Si ricorda di te.','She remembers you.'],['Ha contato ogni tua corsa.','She has counted every one of your runs.'],['Stavolta non chiude gli occhi.','This time she will not close her eyes.']],
 FI:['Ha aperto tutti gli occhi.','She has opened every eye.']};
function cinOn(v){const c=ui('cin');if(v){c.hidden=false;void c.offsetWidth;c.classList.add('on');ui('app').classList.add('cinO')}
 else{if(c.hidden)return;c.classList.remove('on','card','sk');ui('app').classList.remove('cinO');ui('cinL').innerHTML='';setTimeout(()=>{if(!c.classList.contains('on'))c.hidden=true},600)}}
/* testo lettera per lettera (ogni parola intera su una riga); restituisce i tempi di ogni lettera per il suono dedicato (vsType) */
function cinLine(it,en,snd){const el=ui('cinL');el.classList.remove('out','all');let h='',d=0;const ds=[],js=[];for(const w of $t(it,en).split(' ')){h+='<span class="w">';for(const ch of w){d+=.045+Math.random()*.06;const j=Math.random()<.14;ds.push(d);js.push(j);h+=`<i style="animation-delay:${d.toFixed(2)}s"${j?' class="j"':''}>${ch}</i>`}h+='</span> ';d+=.16}el.innerHTML=h;if(snd!==false)SND.ar('vsType',0,{d:ds,j:js});const e=AR.boss;if(e&&e.bs)e.bs.lnEnd=performance.now()+(d+.35)*1000;return d}
function cinCard(e,on){const c=ui('cin');if(!on){c.classList.remove('card');return}const b=e.bs,f=b.imp?VSI.FI:VSI.F[Math.min(SV.vsN||0,VSI.F.length-1)];
 ui('cinK').textContent=b.imp?$t('ASCESA · BOSS FINALE','ASCENSION · FINAL BOSS'):$t('BOSS FINALE · UMBRA','FINAL BOSS · UMBRA');ui('cinN').textContent=BOSS[4].name;ui('cinS').textContent=b.vt||BOSS[4].sub;ui('cinF').textContent=$t(f[0],f[1]);c.classList.add('card')}
/* LA DISCESA — sceneggiatura dell'ingresso di Vespera (tempi di fine di ogni scena; orologio proprio b.ct in tempo reale, il mondo intanto va al rallentatore).
   0 SILENZIO: la musica e' gia' muta (arena di Umbra), il mondo rallenta, le bande si chiudono, calo di pressione; camera bassa dietro il rover.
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
  for(let i=0;i<(SV.fx?4:2);i++)SG.add({x:e.x+rnd(-1.2,1.2),y:wy+rnd(-1,1.5),z:e.z+rnd(-1,1),vx:rnd(-.8,.8),vy:rnd(2,6),vz:rnd(-1.5,0),g:0,life:rnd(.4,.8),s0:rnd(.1,.22),s1:0,c:CC(Math.random()<.5?0xff9a2f:0x6ae0c0),k:1,scroll:0});
  trauma=Math.max(trauma,k*.55);
  CIN.p.set(R.x*.1,lerp(2.9,4.6,k),lerp(11,9,k));CIN.l.set(e.x,lerp(wy,3.6,Math.sqrt(k)),e.z);CIN.f=lerp(63,52,k)}
 else{/* 5 IMPATTO, 6 SI RIALZA, 7 LO SGUARDO DI LEI, 8 IL NOME */
  if(once('imp')){e.z=-16;b.ilegs=1;shake(1);fovKick=9;flashScreen('#fff4e0',.9,.55);SND.ar('vsImpact',0);SND.ar('vsRing',0);HAPT.bossFinal();AR.dk=0;
   for(let i=0;i<4;i++)setTimeout(()=>{if(AR.boss===e)fx.ring(e.x,.08,e.z,i%2?0x6ae0c0:0xfff4e0,7+i*4.5,.9)},i*110);
   SG.cross(e.x,3.2,e.z+.4,0xfff4e0,10,.55,.85,1.4);SG.cross(e.x,3.2,e.z+.4,0xff7a2a,6,.3,.7,1.2);fx.flash(e.x,1.5,e.z,0xfff4e0,9,.4);
   for(let i=0;i<(SV.fx?64:32);i++){const a=rnd(0,6.28),v=rnd(3,11);SG.add({x:e.x+Math.cos(a)*1.4,y:.3,z:e.z+Math.sin(a)*1.4,vx:Math.cos(a)*v,vy:rnd(3,9),vz:Math.sin(a)*v*.6,g:-14,dr:1.2,life:rnd(.7,1.4),s0:rnd(.1,.24),s1:0,c:CC(Math.random()<.6?0x8a1420:0xff7a2a),k:1,scroll:0})}}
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
/* IL RISVEGLIO — ingresso del Divoraferro (Ferrox), senza testo. Orologio proprio b.ct in tempo reale; il mondo non rallenta, ma il rover non spara (AR.cin) ed e' invulnerabile.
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
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__wfT!=null)b.ct=window.__wfT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 if(t<q.TR){/* 0 TREMORE */CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.75);
  CIN.p.set(R.x*.4,2.2,7.6);CIN.l.set(R.x*.15,.7,-14);CIN.f=56;
  const TH=q.full?[.3,.84,1.3]:[.22];for(let i=0;i<TH.length;i++)if(t>=TH[i]&&once('th'+i)){const k=q.full?(i+1)/TH.length:.8,z=q.full?-34+i*8:-20;
   SND.ar('wfThud',0,k);trauma=Math.max(trauma,.16+k*.24);HAPT.play([Math.round(16+k*34)]);
   fx.smoke(rnd(-1.5,1.5),.2,z,PL.dust,Math.round(4+k*8),1.1+k*.8,{vy:rnd(1,2.5),scroll:0});fx.ring(0,.05,z,0xc47a40,2+k*3,.6);
   fx.debris(R.x,.05,-2,WFS,Math.round(6+k*10),1.4,.05,{scroll:0});fx.debris(rnd(-2,2),.05,z+4,WFS,Math.round(4+k*8),2,.08,{scroll:0})}}
 else if(t<q.SC){/* 1 LA SCIA: la gobba gira attorno al rover come uno squalo */const u=t-q.TR;
  if(once('sc')){CIN.cut=1;b.mo=get('wmnd',wmMk);b.mo.scale.setScalar(1.55);wfPath(q,0,WFA);b.mpx=WFA.x;b.mpz=WFA.z-1;b.clx=WFA.x;b.clz=WFA.z;SND.ar('wfSurge',0)}
  wfPath(q,u,WFA);const vx=WFA.x-b.mpx,vz=WFA.z-b.mpz,sp=Math.hypot(vx,vz)/Math.max(1e-3,rd);b.mpx=WFA.x;b.mpz=WFA.z;
  const m=b.mo;if(m){m.position.set(WFA.x+Math.sin(t*19)*.04,-.14+Math.sin(t*9)*.05,WFA.z);if(sp>.5)m.rotation.y=Math.atan2(vx,vz);m.userData.f.rotation.z=Math.sin(t*7)*.16}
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
/* IL CANTO DEL GHIACCIO — ingresso del Serafino di Cristallo (Nivalis), senza testo. Tono sacro e solenne; orologio proprio b.ct in tempo reale.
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
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__niT!=null)b.ct=window.__niT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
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
/* IL RITO DELLA PALUDE — ingresso della Strangoliana (Viridia), senza testo. Tono rituale, tribale; orologio proprio b.ct in tempo reale.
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
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__vrT!=null)b.ct=window.__vrT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const sap=imp?0x8a0010:0xd8ff3c,mud=0x2a4a14;
 /* colpi di tamburo: una liana sfonda la palude */while(b.beatN<8&&t>=b.tb[b.beatN]){const i=b.beatN++;b.ivis=1;SND.ar('vrDrum',0,i);trauma=Math.max(trauma,.1+i*.025);
  const k=VRO[i],a=r.ten[k].a,x=Math.sin(a)*1.5,z=-16+Math.cos(a)*1.45;fx.smoke(x,.2,z,0x3a5a1a,6,.9,{vy:rnd(1.5,3.5),life:.8,scroll:0});
  for(let j=0;j<(SV.fx?14:7);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:z+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(4,8),vz:rnd(-2,2),g:-16,life:rnd(.5,.8),s0:rnd(.05,.1),s1:0,c:CC(Math.random()<.5?sap:0x9fe060),k:.9,scroll:0});fx.ring(x,.05,z,0x9fe060,1.6,.5)}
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
function vrIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';e.inv=false;b.ivis=1;e.m.visible=true;r.mant.position.y=1.15;r.mant.scale.setScalar(1);for(const tn of r.ten)tn.segs[0].parent.position.y=.3;b.ta=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',vrTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.vrN=(SV.vrN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* LA CARCASSA — ingresso del Drago Scuoiato (Pyros), senza testo. Horror: attese lunghe, scatti improvvisi, movimenti a passo uno; niente voci ne' cori.
   0 IL POZZO: bande, la musica si spegne; davanti al rover si apre il pozzo di lava che ribolle. Camera bassa dietro il rover.
   1 IL BATTITO: stacco a filo della lava. Un cuore batte sotto la superficie (lub-dub), ogni battito accende il pozzo e fa sobbalzare il suolo; tra un battito e l'altro silenzio.
   2 LA MANO: dopo il terzo battito, una pausa... e un braccio da ragno sfonda la lava; poco dopo il secondo; si abbattono sul bordo.
   3 LA RISALITA: inquadratura larga e ferma. La carcassa si tira fuori a strappi (passo uno), testa che penzola, lava che gocciola dalle ossa.
   4 GLI OCCHI: immobile. Gli occhi del collo si aprono uno alla volta, fuori tempo; poi la testa scatta verso la camera e si piega di lato.
   5 L'URLO: la mandibola si divide e scopre il volto pallido, le costole si aprono sul cuore, le ali si spiegano; onda di braci, la musica rientra, si torna a giocare.
   Completo la prima volta (SV.dsN) e nelle Ascese; breve negli altri giri (un tocco salta alla risalita). */
const DSQ={full:{PO:1.5,BT:3.75,MA:5.15,RS:6.95,VO:8.45,UR:10},short:{PO:.45,BT:1.25,MA:1.85,RS:3.05,VO:3.75,UR:5.3}};
const DSV=new THREE.Vector3(),DSD=2.7;let DSL=null;/* lava del pozzo durante l'ingresso: un disco luminoso, costruito una volta */
function dsLava(v,k){if(!DSL){DSL=new THREE.Mesh(GEO.cyl6,new THREE.MeshBasicMaterial({color:0xff6a00,fog:false}));DSL.scale.set(5.8,.02,5.8);DSL.position.set(0,.2,-16);scene.add(DSL)}DSL.visible=v;if(v){DSL.material.color.setHex(AR.boss&&AR.boss.bs&&AR.boss.bs.imp?0x8a0010:0xff6a00).multiplyScalar(k);}}
function dsTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==3)return;const b=e.bs;if(b.ct<b.iq.RS-.05){b.ct=b.iq.RS+.01;b.skip=1}}
function dsIntroStart(e){const b=e.bs,full=!SV.dsN||!!b.imp,q=Object.assign({full,s:{}},full?DSQ.full:DSQ.short);
 b.iq=q;b.ct=0;b.ipit=.001;b.idep=DSD;b.iar=[0,0];b.ihang=1;b.ihx=0;b.itz=0;b.ijaw=0;b.irib=0;b.iwg=1;b.ihb=0;b.eyN=0;b.skip=0;b.pullN=0;
 b.bt=q.full?[q.PO+.45,q.PO+1.25,q.PO+1.85]:[q.PO+.25];b.btN=0;
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',dsTap)}
function dsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp,lava=imp?0x8a0010:0xff6a00,emb=imp?0xb0001a:0xff9a2f;
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__dsT!=null)b.ct=window.__dsT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 b.ihb=Math.max(0,b.ihb-rd*3.5);dsLava(b.ipit>.05&&t<q.VO,(1+b.ihb*1.2)*Math.min(1,b.ipit)*(t<q.RS?1:Math.max(.25,1-(t-q.RS)/(q.VO-q.RS))));if(DSL&&DSL.visible)DSL.scale.set(5*b.ipit,.02,5*b.ipit);
 /* battiti del cuore sotto la lava */while(b.btN<b.bt.length&&t>=b.bt[b.btN]){const i=b.btN++;SND.ar('dsBeat',0,i);b.ihb=1;trauma=Math.max(trauma,.14+i*.06);HAPT.play([30,90,20]);
  fx.ring(0,.08,-16,lava,4+i*1.2,.5);fx.flash(0,.5,-16,lava,3+i,.3);for(let j=0;j<(SV.fx?18:9);j++)SG.add({x:rnd(-2,2),y:.2,z:-16+rnd(-1.6,1.6),vx:rnd(-1,1),vy:rnd(3,7),vz:rnd(-1,1),g:-12,life:rnd(.5,.9),s0:rnd(.05,.1),s1:0,c:CC(emb),k:1,scroll:0})}
 if(Math.random()<rd*(t<q.RS?10:4)&&b.ipit>.5)SG.add({x:rnd(-1.8,1.8),y:.12,z:-16+rnd(-1.5,1.5),vy:rnd(.3,.8),life:.4,s0:.1,s1:.25,c:CC(lava),k:.5,scroll:0});
 if(t<q.PO){/* 0 IL POZZO */const u=t/q.PO;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
  CIN.p.set(R.x*.4,1.9,7.4);CIN.l.set(R.x*.15,.9,-14);CIN.f=56;
  const o=Math.min(1,Math.max(0,(t-.2)/.5));b.ipit=Math.max(.001,E.outB(o));if(t>.2&&once('pit')){SND.ar('dsBoil',0,q.UR);fx.flash(0,.4,-16,lava,4,.3);fx.smoke(0,.3,-16,0x2a1a17,8,1.2,{vy:rnd(1,2.5),life:1,scroll:0});trauma=Math.max(trauma,.2)}}
 else if(t<q.BT){/* 1 IL BATTITO: a filo della lava */const u=(t-q.PO)/(q.BT-q.PO);
  if(once('bt')){CIN.cut=1;AR.mk=0;b.ipit=1}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(-.8,-.5,u),lerp(5,4.5,u),lerp(-10.6,-11.3,u));CIN.l.set(0,0,-16.1);CIN.f=50}
 else if(t<q.MA){/* 2 LA MANO: pausa, poi i bracci sfondano la lava e si abbattono sul bordo */const u=t-q.BT,f=q.full,A0=f?.38:.05,A1=f?.78:.05,SL=f?1.15:.4;
  b.ipit=1;for(const[i,ta]of[[0,A0],[1,A1]]){if(u>=ta&&once('ar'+i)){SND.ar('dsBurst',0);flashScreen(imp?'#5a0008':'#ff7a2a',.18,.15);trauma=Math.max(trauma,.55);HAPT.play([60,20,30]);
    const x=(i?1:-1)*1.5;fx.smoke(x,.3,-15.2,0x2a1a17,6,1,{vy:rnd(1.5,3),life:.8,scroll:0});for(let j=0;j<(SV.fx?24:12);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:-15.2+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(5,10),vz:rnd(-1,2),g:-16,life:rnd(.6,1),s0:rnd(.06,.12),s1:0,c:CC(Math.random()<.6?lava:emb),k:1,scroll:0})}
   const v=(u-ta)/.14;b.iar[i]=u<ta?0:v<1?-2.2*E.outB(v):-2.2+Math.sin(t*30+i)*.04}
  if(u>=SL){const v=Math.min(1,(u-SL)/.12);for(let i=0;i<2;i++)b.iar[i]=lerp(-2.2,-.85,v*v);if(once('slam')){SND.ar('dsSlam',0);trauma=Math.max(trauma,.45);shake(.4);HAPT.play([50,30,40]);for(const x of[-1,1])fx.debris(x*2.3,.3,-14.6,[0x8a7a68,0x2a1a17,0x4a3a3a],8,3,.1,{scroll:0})}}
  /* inquadratura: il primo braccio esce davanti alla camera, il secondo arriva alle spalle (panoramica a schiaffo), poi campo largo frontale sull'abbattuta */
  const wp=ss(Math.min(1,Math.max(0,(u-A1)/.16))),bk=ss(Math.min(1,Math.max(0,(u-SL+.05)/.3)));CIN.k=1;CIN.lk=1;
  CIN.p.set(lerp(lerp(-.6,.6,wp),0,bk),lerp(.9,1.9,bk),lerp(-9.6,-5.6,bk));CIN.l.set(lerp(lerp(-3.3,3.3,wp),0,bk),lerp(1.1,1,bk),lerp(-14.8,-15.6,bk));CIN.f=lerp(52,60,bk)}
 else if(t<q.RS){/* 3 LA RISALITA: a strappi, inquadratura larga e ferma */const u=t-q.MA,f=q.full,N=f?4:2,step=f?.42:.5;
  if(once('rs')){CIN.cut=1;b.pullN=0}
  const k=Math.min(N,Math.floor(u/step)),fr=Math.min(1,(u-k*step)/.16),done=(k+(k<N?E.outB(fr):0))/N;
  if(k>b.pullN-1&&k<N&&once('pl'+k)){SND.ar('dsPull',0,k);trauma=Math.max(trauma,.22);b.pullN=k+1}
  b.idep=DSD*(1-Math.min(1,done));b.ihang=1;b.iwg=1-.6*Math.min(1,done);for(let i=0;i<2;i++)b.iar[i]=-.85*(b.idep/DSD)+Math.sin(t*40+i*2)*.03*(fr<1?1:0);
  if(Math.random()<rd*30){r.tor.getWorldPosition(DSV);SG.add({x:rnd(-1.6,1.6),y:Math.max(.3,DSV.y+rnd(1,4)),z:-16+rnd(-.8,1.2),vy:-rnd(.5,2),g:-9,life:.7,s0:.08,s1:0,c:CC(lava),k:1,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(2.2,1.5,-5.4);CIN.l.set(0,1.9,-16);CIN.f=60}
 else if(t<q.VO){/* 4 GLI OCCHI: immobile, gli occhi si aprono fuori tempo, poi la testa scatta */const u=t-q.RS,f=q.full,E5=f?[.2,.36,.43,.74,.83]:[.05,.1,.15,.2,.25],SN=f?1.08:.38;
  if(once('vo')){b.idep=0;b.iar[0]=b.iar[1]=0;b.iwg=.4;b.cp=CIN.p.clone();b.cl=CIN.l.clone();AR.mk=0}
  let n=0;for(const x of E5)if(u>=x)n++;if(n>b.eyN){b.eyN=n;SND.ar('dsEye',0,n)}
  if(u>=SN){if(once('snap')){SND.ar('dsSnap',0);trauma=Math.max(trauma,.3);HAPT.play([25])}b.ihang=0;b.ihx=.06;b.itz=.42}else b.ihang=1;
  r.head.getWorldPosition(DSV);const g=ss(Math.min(1,u/(q.VO-q.RS)));
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(b.cp.x,DSV.x+.9,g),lerp(b.cp.y,DSV.y-.35,g),lerp(b.cp.z,DSV.z+4.6,g));CIN.l.set(lerp(b.cl.x,DSV.x,g),lerp(b.cl.y,DSV.y,g),lerp(b.cl.z,DSV.z,g));CIN.f=lerp(54,42,g)}
 else{/* 5 L'URLO */const u=(t-q.VO)/(q.UR-q.VO);
  if(once('ur')){SND.ar('dsScream',0);SND.ar('bossRoar',0);shake(.6);fovKick=6;HAPT.play([50,20,80]);flashScreen(imp?'#5a0008':'#ff7a2a',.3,.3);fx.ring(0,.08,-15,lava,12,.9);fx.ring(0,.08,-15,emb,16,1.2);
   for(let i=0;i<(SV.fx?60:30);i++){const a=rnd(-.4,3.54),v=rnd(5,12);SG.add({x:0,y:2.5,z:-15,vx:Math.cos(a)*v,vy:rnd(1,6),vz:Math.abs(Math.sin(a))*v*.8+2,g:-8,drag:.8,life:rnd(.8,1.4),s0:rnd(.06,.13),s1:0,c:CC(Math.random()<.6?emb:lava),k:1,scroll:0})}}
  b.ijaw=Math.min(1,u/.15)*(u<.7?1:1-(u-.7)/.3*.85);b.irib=Math.min(1,u/.2)*(u<.6?1:Math.max(0,1-(u-.6)/.4));b.iwg=-.35*Math.min(1,u/.2)*(u<.6?1:Math.max(0,1-(u-.6)/.4));b.ihb=Math.max(b.ihb,(Math.sin(t*22)>.4?1:0)*(1-u));b.itz=.42*(1-ss(u));
  AR.mk=Math.min(1,Math.max(0,u-.15)*1.8);CIN.p.z+=rd*(u<.3?5:0);
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.25)/.75));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.UR)dsIntroEnd(e)}
 return 0}
function dsIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';dsLava(false);for(const sg of r.neck)sg.rotation.z=0;e.inv=false;r.tor.position.y=-.3;r.face.scale.setScalar(.01);b.iar=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',dsTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.dsN=(SV.dsN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* filamento che ricade: anello rosso di preavviso, poi una curva di luce dalla stella fino a terra (8 tratti SG disegnati in .22 s), croce di luce all'impatto */
function vfTick(dt){for(let i=VF.length-1;i>=0;i--){const f=VF[i];f.t+=dt;if(f.t<f.W-.24)continue;
  if(!f.S){const st=f.e&&!f.e.dead&&f.e.r.star;if(st){const w=st.matrixWorld.elements;f.S=[w[12],w[13],w[14]]}else f.S=[f.x,14,-30];f.C=[f.S[0]+f.sd*rnd(3,5.5),f.S[1]+rnd(2,3.5),lerp(f.S[2],f.z,.3)];SND.ar('vsFall',f.x)}
  const N=8,p=Math.min(1,(f.t-(f.W-.24))/.22),S=f.S,C=f.C,q=(u,k)=>(1-u)*(1-u)*S[k]+2*(1-u)*u*C[k]+u*u*(k===0?f.x:k===1?.25:f.z);
  while(f.si<N&&f.si<=p*N){const u0=f.si/N,u1=(f.si+1)/N,ax=q(u0,0),ay=q(u0,1),az=q(u0,2),bx=q(u1,0),by=q(u1,1),bz=q(u1,2);
   SG.beam(ax,ay,az,bx,by,bz,0xff5a1a,.55,.55,.9);SG.beam(ax,ay,az,bx,by,bz,0xffd2b0,.13,.5,1.15);
   if(f.si===3||f.si===5)SG.beam(bx,by,bz,bx+f.sd*rnd(.6,1.2),by-rnd(.8,1.4),bz,0xff7a3a,.25,.45,.8);f.si++}
  if(f.t>=f.W&&!f.hit){f.hit=1;SG.cross(f.x,.7,f.z,0x7fffd0,2.4,.18,.9,1.2);SG.cross(f.x,.9,f.z,0x7fffd0,1.2,.07,1.8,.7);eFlash(f.x,.4,f.z,0xff9a5a,2,.2);sgSpark(f.x,.4,f.z,0xffb08a,8,5);fx.ring(f.x,.06,f.z,0xffb08a,2.4,.4);
   if(!dying&&Math.abs(R.x-f.x)<.75&&Math.abs(f.z)<.95){if(hurt(f.dmg,false)>0)stApply('fuoco',1.6,{dps:f.dmg*.05})}}
  if(f.hit&&f.si>=N)VF.splice(i,1)}}
function vfClear(){VF.length=0}
/* costellazione: due catene a zigzag di stelle a terra attorno al rover, separate da un varco (sx); xc = punti dove le linee tagliano la riga del rover */
function vsCons(W){const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);let si=clamp(pli+rint(-2,2),0,4);if(si===pli&&Math.random()<.7)si=clamp(pli+(Math.random()<.5?-1:1),0,4);
 const sx=LANES[si],pts=[],segs=[],xc=[];
 const chain=(x0,x1)=>{if(x1-x0<.3)return;const n=Math.max(2,Math.ceil((x1-x0)/.7)+1);let pv=null;for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),z=i%2?rnd(1.1,1.7):-rnd(2.6,4.4);pts.push([x,z]);
   if(pv){segs.push([pv[0],pv[1],x,z]);xc.push(pv[0]+(x-pv[0])*(-pv[1])/(z-pv[1]))}pv=[x,z]}};
 chain(-XMAX-.6,sx-1.15);chain(sx+1.15,XMAX+.6);return{pts,segs,xc,t:0,W,f:0,et:0}}
/* anelli rossi dei preavvisi di Vespera (chiamata da arRings) */
function vsRings(){for(const f of VF)if(!f.hit&&f.t>-.35){const u=clamp(f.t/f.W,0,1);ring(f.x,f.z,.85*(1.15-.15*u)*(1+.08*Math.sin(T*(10+12*u))),0xff2a2a);if(u>.55)ring(f.x,f.z,Math.max(.08,.6*u),0xff2a2a)}
 const e=AR.boss;if(!e||e.bs.pl!==4)return;const b=e.bs;
 if(b.atk==='hug'&&b.hw&&!b.hc&&b.hgX!=null){ring(b.hgX,0,.95*(1+.06*Math.sin(T*12)),0xff2a2a);ring(b.hgX,0,.55,0xff2a2a)}
 if(b.cs&&!b.cs.f)for(const x of b.cs.xc)ring(x,0,.5*(1+.1*Math.sin(T*14)),0xff2a2a)}
function bsBuild(t,g0,b,dk,mid,r,d){const pl=+t.slice(4),acc=GL(d.acc).clone(),g=new THREE.Group();g.scale.setScalar(1.45);g0.add(g);r.g=g;r.accM=acc;r.bM=b;bsExtras(pl,g,r);
 if(pl===0){
  /* Divoraferro: verme di ferraglia che esce dalla duna. r.wb radice (si inabissa con r.dv), r.segs anelli di lamiera a catena (onda),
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
  r.roll=[-1,1].map(sd2=>{const c=P('cyl6',steel,.32,1.3,.32,sd2*.28,.5,0,r.head);c.rotation.z=Math.PI/2;return c});
  r.cut=new THREE.Group();r.cut.position.y=.62;r.head.add(r.cut);const tr=P('tor',steel,2.1,2.1,3,0,0,0,r.cut);tr.rotation.x=Math.PI/2;
  for(let k=0;k<3;k++){const sp=P('box',steel,1.9,.1,.16,0,.02,0,r.cut);sp.rotation.y=k*Math.PI/3}
  for(let k=0;k<12;k++){const a=k*Math.PI/6,t=P('cone',k%2?steel:MS(0x5a5f68),.2,.42,.2,Math.cos(a)*1.0,.14,Math.sin(a)*1.0,r.cut);t.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);P('cone',GL(0xffb000),.08,.12,.08,Math.cos(a)*1.08,.36,Math.sin(a)*1.08,r.cut).rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}
  for(let k=0;k<6;k++){const a=k*Math.PI/3+.5;P('cone',steel,.14,.3,.14,Math.cos(a)*.5,.1,Math.sin(a)*.5,r.cut).rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8)}}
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
  /* Strangoliana: polpo vegetale nella palude. r.mant mantello a bulbo di foglie (respira, si gonfia), r.eye occhio a fessura con palpebre di foglia
     (r.lids), r.siph sifone, r.ten 8 fruste di liana (catene di 7 segmenti con foglie e ventose rosa), r.core occhio luminoso */
  const vine=MS(0x6a8a2a),vdk=MS(0x3a5a1a),leaf=M(0x3c9a2a),lf2=M(0x1f5a18),pink=MS(0xff3cac);
  P('cyl',M(0x2a4a14),5.4,.03,5.4,0,.015,0,g);P('cyl',MS(0x1a2a12),4.2,.04,4.2,0,.02,0,g);for(let k=0;k<6;k++){const a=k*1.05+.4;P('cyl',leaf,.7,.03,.7,Math.cos(a)*2.4,.04,Math.sin(a)*2.2,g)}
  r.mant=new THREE.Group();r.mant.position.y=1.15;g.add(r.mant);
  P('sph',b,2.3,2.5,2.2,0,1.1,-.15,r.mant);P('sph',vdk,2.4,1.1,2.3,0,.2,-.1,r.mant);
  for(let k=0;k<10;k++){const a=k*.628,y=.5+(k%2)*.75;const l=P('oct',k%3?leaf:lf2,.9,.08,1.7,Math.cos(a)*1.02,y,Math.sin(a)*.98,r.mant);l.rotation.set(0,-a+Math.PI/2,0);l.rotateX(-1.05)}
  for(let k=0;k<5;k++){const a=k*1.257;const l=P('oct',k%2?leaf:pink,.45,.06,1.1,Math.cos(a)*.35,2.35,Math.sin(a)*.35-.15,r.mant);l.rotation.set(0,-a+Math.PI/2,0);l.rotateX(-.5)}
  for(let k=0;k<4;k++){const a=k*1.57+.8;P('box',MS(0xff3cac),.05,1.3,.05,Math.cos(a)*1.13,1.3,Math.sin(a)*1.08-.15,r.mant).rotation.z=Math.cos(a)*.35}
  r.eye=new THREE.Group();r.eye.position.set(0,1.05,.95);r.mant.add(r.eye);P('sph',MS(0xb8c870),.95,.7,.5,0,0,0,r.eye);r.core=P('sph',MS(0xd8ff3c),.62,.5,.32,0,0,.1,r.eye);P('box',MS(0x0a0605),.5,.13,.1,0,0,.26,r.eye);P('sph',MS(0x0a0605),.12,.12,.08,0,0,.27,r.eye);
  r.lids=[1,-1].map(sd=>{const l=P('oct',lf2,1.15,.12,.75,0,sd*.3,.05,r.eye);l.rotation.x=sd*.2;return l});
  r.siph=P('cyl6',vdk,.32,.7,.32,.85,.75,.55,r.mant);r.siph.rotation.set(1.1,0,-.5);P('cyl6',pink,.22,.08,.22,1.03,.98,.82,r.mant).rotation.set(1.1,0,-.5);
  r.ten=[];for(let k=0;k<8;k++){const a=k*.785+.39,tg=new THREE.Group();tg.position.set(Math.sin(a)*1.05,.3,Math.cos(a)*1.0);tg.rotation.y=a;g.add(tg);let par=tg;const segs=[];
   for(let j=0;j<7;j++){const sg=new THREE.Group();sg.position.z=j?.56:0;sg.userData.b0=j?(j>4?-.38:.1):-.4;/* stese sulla palude, punta arricciata */sg.rotation.x=sg.userData.b0;par.add(sg);const w=.46-j*.05;
    P('cyl6',j%2?vine:vdk,w,.6,w,0,0,.28,sg).rotation.x=Math.PI/2;if(j%2===0&&j<6)P('sph',pink,w*.45,w*.3,w*.45,0,-w*.42,.22,sg);
    if(j%2===1){const l=P('oct',j%4===1?leaf:lf2,.42,.05,.7,(k%2?.22:-.22),.06,.24,sg);l.rotation.set(0,k%2?.5:-.5,k%2?-.6:.6)}segs.push(sg);par=sg}
   P('cone',pink,.12,.36,.12,0,0,.56,par).rotation.x=Math.PI/2;r.ten.push({segs,a,front:Math.abs(Math.sin(a))<.6&&Math.cos(a)>0})}}
 else if(pl===3){
  /* Drago Scuoiato (rifatto, dicembre 2026). Idea: un drago morto da secoli che il NUCLEO di Pyros ha riportato in vita. E' mozzato in vita
     (niente zampe posteriori ne' coda: dietro c'e' un moncone strappato con la colonna spezzata), scuoiato (muscoli scoperti, brandelli di pelle
     che pendono), e resta attaccato al pianeta da cordoni ombelicali di magma che escono dal moncone e dal ventre aperto e affondano nella lava.
     Il cuore e' un pezzo del nucleo incastrato nel petto (r.core): magma vivo in un guscio di crosta crepata, con aorte di lava che salgono lungo
     il collo fino al cranio e scendono nei cordoni; tutte le vene pulsano col battito (r.veinM) e l'onda risale il collo (r.nvm, una per vertebra).
     Le ali sono da pipistrello, leggibili (omero, avambraccio, quattro dita, artiglio del pollice) ma inutili: la destra e' a brandelli, la sinistra
     e' spezzata e si trascina a terra con l'osso che buca la membrana. Il collo e' una colonna di vertebre scuoiate con i fasci muscolari ai lati e
     le due arterie di magma davanti: gli occhi (r.neyes) sono vesciche di lava sulle arterie, gli occhi del nucleo, che si aprono fuori tempo.
     Si trascina con le braccia (r.arms, invariate): sotto le mani i solchi degli artigli, attorno al pozzo le crepe del suolo da cui e' uscito. */
  /* luce del magma dal basso: emissivo caldo sulle parti grandi, altrimenti con la luce alle spalle il davanti diventa una macchia nera */
  const EM=(c,e,k)=>M(c,{emissive:e,emissiveIntensity:k,roughness:.85,metalness:.04});
  const ob=EM(0x3a2420,0x2a0c06,.6),bone=EM(0xc8b89a,0x5a2a12,.3),bdk=EM(0x8a7462,0x4a200c,.4),meat=EM(0x9a2418,0x6a0e06,.7),meat2=EM(0xb8402a,0x7a1a0a,.6),hide=EM(0xa88270,0x4a2416,.55),pale=MS(0xfff07a),blk=MS(0x0a0605),
   lav=GL(0xff6a00),V=THREE.Vector3,vm=GL(0xff6a00).clone();vm.userData.c0=vm.color.clone();r.veinM=vm;
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const sgm=(a,c,rr,m,par)=>{const d=new V(c[0]-a[0],c[1]-a[1],c[2]-a[2]),L=d.length(),o=P('cyl6',m,rr,L,rr,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,par);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o};
  const memb=(T,A,B,m,par,k)=>{const t=new V(...T),a=new V(...A),c=new V(...B),mid=a.clone().add(c).multiplyScalar(.5),y=t.clone().sub(mid),h=y.length();y.normalize();const x=c.clone().sub(a),w=x.length();x.addScaledVector(y,-x.dot(y)).normalize();const z=new V().crossVectors(x,y);
   const o=P('tri3',m,w/.87*k,h,.05,(t.x+mid.x)/2,(t.y+mid.y)/2,(t.z+mid.z)/2,par);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));return o};
  const L3=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
  let sd0=11;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
  /* cordone di magma: curva per 4 punti (Catmull-Rom), tratti alternati crosta / magma pulsante, si assottiglia verso il fondo */
  const cord=(pts,r0,r1,par,n)=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new V(...p))),N=n||9;let pa=cv.getPoint(0);for(let i=1;i<=N;i++){const pb=cv.getPoint(i/N),rad=r0+(r1-r0)*i/N;sgm([pa.x,pa.y,pa.z],[pb.x,pb.y,pb.z],i%2?rad:rad*1.12,i%2?vm:ob,par);pa=pb}};
  /* il pozzo: bordo basso, lava, crepe del suolo che si irradiano (niente sassi: il suolo si e' spaccato quando e' uscito) */
  P('cyl6',ob,5,.16,5,0,.02,0,g);P('cyl6',GL(0x9a2a06),3.9,.06,3.9,0,.07,0,g);P('cyl6',lav,4.15,.04,4.15,0,.06,0,g);P('cyl6',MS(0x1a0d0a),5.3,.04,5.3,0,.005,0,g);
  for(let k=0;k<13;k++){const a=k/13*Math.PI*2+rr()*.3,r0=2.5,Lc=.7+rr()*1.3,mx=Math.cos(a),mz=Math.sin(a);const c=P('box',lav,.05,.02,Lc,mx*(r0+Lc/2),.03,mz*(r0+Lc/2),g);c.rotation.y=Math.atan2(mx,mz);
   if(k%3===0){const a2=a+.25,L2=Lc*.6,x0=mx*(r0+Lc*.55),z0=mz*(r0+Lc*.55);const c2=P('box',lav,.035,.02,L2,x0+Math.cos(a2)*L2/2,.03,z0+Math.sin(a2)*L2/2,g);c2.rotation.y=Math.atan2(Math.cos(a2),Math.sin(a2))}}
  r.tor=new THREE.Group();r.tor.position.y=-.3;r.tor.scale.setScalar(1.2);g.add(r.tor);const T0=r.tor;
  /* solchi degli artigli: dalle mani verso il pozzo (si e' tirato avanti), con la lava che trasuda */
  for(const sd of[-1,1]){const hx=sd*2.4,hz=2.05,dx=-hx,dz=-hz,dl=Math.hypot(dx,dz),ux=dx/dl,uz=dz/dl,px=-uz,pz=ux;for(let f=-1;f<=1;f++){const L=1.05-Math.abs(f)*.2,cx=hx+ux*L/2+px*f*.16,cz=hz+uz*L/2+pz*f*.16;
   const s=P('box',blk,.1,.03,L,cx,.035,cz,g);s.rotation.y=Math.atan2(ux,uz);const s2=P('box',lav,.03,.035,L*.8,cx,.04,cz,g);s2.rotation.y=s.rotation.y}}
  /* colonna sul dorso: vertebre con spine, l'ultima spezzata nel moncone */
  for(let k=0;k<6;k++){const z=-1.0+k*.38,y=1.95+Math.sin(k/5*Math.PI)*.12;P('cyl6',k%2?bone:bdk,.26,.22,.3,0,y,z,T0).rotation.x=Math.PI/2;P('cone',bone,.08,.44,.08,0,y+.3,z-.05,T0).rotation.x=-.55;
   for(const sd of[-1,1])P('cone',bdk,.05,.26,.05,sd*.17,y-.02,z,T0).rotation.z=-sd*1.25;P('cyl6',meat,.42,.14,.34,0,y-.14,z,T0).rotation.x=Math.PI/2}
  sgm([0,1.92,-1.15],[0,1.85,-1.62],.13,bone,T0);P('cone',pale,.12,.3,.12,0,1.83,-1.78,T0).rotation.x=-Math.PI/2;P('cone',pale,.06,.18,.06,.07,1.9,-1.72,T0).rotation.set(-1.4,0,.5);
  /* moncone: anello di carne strappata dietro il torace, brandelli che pendono, cordoni di magma che scendono nella lava */
  const st=new THREE.Group();st.position.set(0,1.15,-1.32);T0.add(st);P('sph',meat,1.25,1.05,.45,0,0,0,st);P('sph',lav,.7,.55,.3,0,-.05,-.12,st);P('tor',meat2,1.5,1.25,2.2,0,0,-.08,st);
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2,rad=.62;const t=P('tri3',k%3?meat:hide,.2,.3+rr()*.35,.06,Math.cos(a)*rad,Math.sin(a)*rad*.85,-.18,st);t.rotation.set(-Math.PI/2+.3,0,a-Math.PI/2)}
  r.cords=[];[[-.45,-.1,.95],[.4,-.2,1.05],[-.1,-.35,1.2],[.2,.25,.85]].forEach(([x,y,s],i)=>{const sx=x*1.0;cord([[sx,1.15+y,-1.42],[sx*1.5,.95+y*.5,-1.85],[sx*1.7,.55,-1.95],[sx*1.4,.28,-1.6]],.12*s,.07*s,T0,8)});
  /* cuore: frammento del nucleo. Magma vivo (colore della variante) in un guscio di crosta crepata, due atri, aorta e cordone che lo tiene piantato nel pianeta */
  r.core=new THREE.Group();r.core.position.set(0,1.05,-.2);T0.add(r.core);P('sph',acc,.72,.84,.68,0,0,0,r.core);
  /* guscio di crosta: piastre su una sfera di Fibonacci (coprono quasi tutto, il magma si vede dalle crepe) */
  for(let k=0;k<14;k++){const u=1-2*(k+.5)/14,a=k*2.39996,q=Math.sqrt(1-u*u),x=q*Math.cos(a)*.4,y=u*.46,z=q*Math.sin(a)*.38;const pz=P('dode',k%4?ob:bdk,.3,.27,.14,x,y,z,r.core);pz.quaternion.setFromUnitVectors(new V(0,0,1),new V(x,y,z).normalize())}
  for(const sd of[-1,1]){P('sph',ob,.32,.3,.3,sd*.18,.42,-.05,r.core);P('sph',acc,.14,.12,.14,sd*.18,.5,.06,r.core)}
  P('tor',ob,.62,.62,1.4,0,.05,0,r.core).rotation.x=Math.PI/2;
  r.coreH=esHalo(T0,0xff6a00,.6,2.6,2.6,2.6,0,1.05,-.2,0);delete T0.userData.sgl;r.coreH.userData.i=.2;SG.ext.push(r.coreH);
  cord([[0,1.3,-.25],[0,1.75,.05],[0,1.95,.4],[0,2.0,.62]],.11,.09,T0,6);/* aorta verso il collo */
  for(const sd of[-1,1])cord([[sd*.1,1.3,-.3],[sd*.35,1.75,-.55],[sd*.42,2.0,-.72],[sd*.45,2.05,-.75]],.07,.05,T0,5);/* arterie delle ali */
  cord([[-.12,.6,-.2],[-.2,.45,-.1],[-.15,.32,.05],[-.05,.28,.15]],.15,.12,T0,5);cord([[.15,.6,-.3],[.3,.42,-.45],[.32,.3,-.4],[.25,.28,-.25]],.12,.1,T0,5);/* cordoni nel ventre aperto */
  /* gabbia toracica: costole con muscoli strappati e lembi di pelle */
  r.ribs=[];for(let k=0;k<5;k++)for(const sd of[-1,1]){const rb=new THREE.Group(),z=-.95+k*.4,sp=1-Math.abs(k-1.8)*.12;rb.position.set(sd*.1,1.9,z);T0.add(rb);
   const A=[0,0,0],B=[sd*.75*sp,-.3,.05],C=[sd*.92*sp,-.95,.1],D=[sd*.5*sp,-1.5,.12];sgm(A,B,.1,bone,rb);sgm(B,C,.085,bone,rb);sgm(C,D,.065,bdk,rb);P('cone',pale,.055,.2,.055,D[0]-sd*.06,D[1]-.08,D[2],rb).rotation.z=Math.PI-sd*.9;
   if((k+(sd>0?1:0))%2===0)sgm(L3(B,C,.2),[B[0]*.9,-.9-rr()*.35,.2],.05,meat,rb);
   if(k%2===1&&sd>0||k===2&&sd<0){const fl=P('tri3',hide,.22,.55+rr()*.35,.05,C[0]+sd*.05,C[1]-.25,C[2]+.05,rb);fl.rotation.z=Math.PI+sd*.15}
   rb.userData.sd=sd;rb.userData.z0=0;r.ribs.push(rb)}
  /* ali da pipistrello: omero, avambraccio, artiglio del pollice, quattro dita, membrana a brandelli (bordo strappato a denti) con vene di brace.
     La destra e' mezza alzata e lacera, la sinistra e' spezzata al polso, l'osso esce dalla membrana e le dita strisciano a terra */
  r.wstr=[];
  const rag=(T,A,B,par,n,lo)=>{for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,f=lo+(1-lo)*rr();if(rr()<.07)continue;memb(T,L3(T,L3(A,B,u0),f),L3(T,L3(A,B,u1),f*(.8+rr()*.2)),i%2?meat:meat2,par,.98)}};
  const strip=(p,par,len)=>{const s=new THREE.Group();s.position.set(...p);par.add(s);P('tri3',i3%2?meat:hide,.12,len,.04,0,-len/2,0,s).rotation.z=Math.PI;s.userData.ph=rr()*6;r.wstr.push(s);i3++};let i3=0;
  r.wings=[-1,1].map(sd=>{const w=new THREE.Group();w.position.set(sd*.45,2.0,-.72);T0.add(w);const brk=sd<0;
   const E=brk?[sd*1.35,1.15,-.35]:[sd*1.25,.95,-.35],T=brk?[sd*2.35,.15,-.6]:[sd*2.7,2.1,-.65];
   const F=brk?[[sd*3.3,-1.55,-.9],[sd*2.85,-1.65,-.7],[sd*2.3,-1.65,-.5],[sd*1.7,-1.35,-.35]]:[[sd*4.15,1.0,-.95],[sd*3.9,-.15,-.85],[sd*3.0,-.8,-.7],[sd*1.95,-.6,-.5]];
   sgm([0,0,0],E,.13,bone,w);P('sph',bdk,.24,.22,.24,...E,w);sgm(E,T,.1,bone,w);P('sph',bdk,.2,.2,.2,...T,w);
   P('cone',pale,.09,.42,.09,T[0]+sd*.05,T[1]+.24,T[2]+.12,w).rotation.set(.4,0,-sd*.5);/* artiglio del pollice */
   if(brk){const m=L3(E,T,.45);P('cone',pale,.09,.45,.09,m[0]+sd*.18,m[1]+.12,m[2]+.05,w).rotation.set(-.3,0,-sd*.9);P('cone',pale,.05,.22,.05,m[0]+sd*.05,m[1]+.18,m[2]+.12,w).rotation.set(.2,0,-sd*.5);P('sph',meat,.16,.12,.16,...m,w)}/* osso spezzato che buca la membrana */
   F.forEach((f,i)=>{const kn=L3(T,f,.45);sgm(T,kn,.06-i*.006,bone,w);sgm(kn,f,.05-i*.006,bdk,w);P('sph',bdk,.1,.1,.1,...kn,w);P('cone',pale,.05,.18,.05,f[0],f[1]-.07,f[2],w).rotation.z=Math.PI;sgm(L3(T,f,.05),L3(T,f,.85),.018,vm,w)});
   rag(T,F[0],F[1],w,4,brk?.6:.55);rag(T,F[1],F[2],w,4,.6);rag(T,F[2],F[3],w,3,brk?.7:.68);rag(E,T,F[3],w,3,.8);rag([0,0,0],E,F[3],w,2,.7);
   [[F[0],F[1],.3],[F[1],F[2],.5],[F[2],F[3],.4]].forEach(([a,b2,u],i)=>{if(brk&&i===0)return;strip(L3(T,L3(a,b2,u),.6),w,.35+rr()*.45)});
   return w});
  /* braccia da ragno aggrappate al bordo (invariate) */
  r.arms=[-1,1].map(sd=>{const a=new THREE.Group();a.position.set(sd*.7,1.55,.4);T0.add(a);const E=[sd*.95,.75,.45],W=[sd*1.35,-1.35,1.25];sgm([0,0,0],E,.15,bdk,a);sgm(E,W,.11,bone,a);P('cone',bone,.1,.45,.1,E[0]+sd*.1,E[1]+.25,E[2]-.1,a).rotation.z=-sd*.4;
   sgm(L3([0,0,0],E,.1),L3(E,W,.35),.07,meat,a);
   const h=new THREE.Group();h.position.set(...W);a.add(h);for(let f=0;f<4;f++){const an=(f-1.5)*.45+sd*.2,F=[Math.sin(an)*.75,-.15,Math.cos(an)*.75];sgm([0,0,0],F,.05,bone,h);P('cone',pale,.05,.22,.05,F[0]*1.12,F[1]-.06,F[2]*1.12,h).rotation.x=2.2}a.userData.h=h;return a});
  /* collo: vertebre scuoiate (corpo, disco, apofisi), fasci muscolari ai lati (uno strappato che pende), due arterie di magma davanti con l'onda del
     battito che risale (r.nvm), occhi = vesciche di lava sulle arterie (r.neyes), lembi di pelle che pendono */
  r.neck=[];r.neyes=[];r.nvm=[];const nb=[.35,.3,.2,.05,-.15,-.3];let par=T0;for(let k=0;k<6;k++){const sg=new THREE.Group();if(k)sg.position.y=.32;else sg.position.set(0,1.95,.6);sg.userData.b0=nb[k];sg.rotation.x=nb[k];par.add(sg);
   const w=1-k*.06,am=GL(0xff6a00).clone();am.userData.c0=am.color.clone();r.nvm.push(am);
   P('cyl6',k%2?bone:bdk,.22*w,.22,.22*w,0,.13,0,sg);P('cyl6',meat2,.25*w,.06,.25*w,0,.27,0,sg);P('cone',bone,.06,.3,.06,0,.27,-.15,sg).rotation.x=-.85;
   for(const sd of[-1,1]){P('cone',bdk,.045,.2,.045,sd*.15,.13,-.02,sg).rotation.z=-sd*1.3;if(!(k===3&&sd>0))P('cyl6',meat,.075*w,.34,.075*w,sd*.13,.17,.06,sg).rotation.x=.06;P('cyl6',am,.055*w,.34,.055*w,sd*.065,.17,.15,sg)}
   if(k===3){const t=new THREE.Group();t.position.set(.14,.32,.06);sg.add(t);P('cyl6',meat,.07,.42,.07,0,-.21,0,t);t.rotation.z=.5;t.userData.ph=1;r.wstr.push(t)}
   if(k===1||k===4){const s=new THREE.Group();s.position.set(k===1?-.17:.17,.25,-.04);sg.add(s);P('tri3',hide,.16,.45,.04,0,-.22,0,s).rotation.z=Math.PI;s.userData.ph=k;r.wstr.push(s)}
   if(k>0){const sd=k%2?1:-1,ey=new THREE.Group();ey.position.set(sd*.075,.18,.22);ey.rotation.y=sd*.25;sg.add(ey);P('sph',ob,.25,.25,.16,0,0,-.03,ey);P('sph',pale,.19,.17,.12,0,0,0,ey);const pu=P('sph',blk,.05,.15,.05,0,0,.05,ey);const lid=P('sph',ob,.23,.21,.15,0,.02,.005,ey);
    const gl=esHalo(ey,0xfff07a,.5,.5,.5,.5,0,0,.1,0);delete ey.userData.sgl;gl.userData.i=0;SG.ext.push(gl);lid.userData.s0=lid.scale.clone();pu.userData.s0=pu.scale.clone();r.neyes.push({gl,ey,pu,lid,ph:rnd(0,9),sp:rnd(.18,.42)})}r.neck.push(sg);par=sg}
  /* cranio scuoiato: osso scoperto sopra, orbite vuote con una brace rossa, corna, grappolo di occhietti, arterie che entrano alla base */
  r.head=new THREE.Group();r.head.position.set(0,.38,.05);r.head.rotation.x=-.25;par.add(r.head);
  P('sph',bdk,.72,.58,.82,0,.05,0,r.head);P('sph',bone,.62,.36,.7,0,.2,-.02,r.head);P('cone',bdk,.44,1.05,.28,0,-.02,.72,r.head).rotation.x=Math.PI/2;P('box',bone,.1,.08,1.15,0,.17,.55,r.head);P('box',bone,.78,.1,.18,0,.26,.22,r.head).rotation.x=-.3;
  P('sph',meat,.5,.34,.4,0,-.16,-.22,r.head);for(const sd of[-1,1])sgm([sd*.07,-.36,-.3],[sd*.12,-.05,-.28],.06,vm,r.head);
  for(const sd of[-1,1]){P('sph',blk,.22,.17,.17,sd*.23,.1,.38,r.head);P('sph',GL(0xff2a2a),.05,.05,.05,sd*.23,.1,.46,r.head);P('cone',bone,.13,.95,.13,sd*.26,.32,-.42,r.head).rotation.set(-1.15,0,sd*.35);P('cone',bdk,.08,.5,.08,sd*.36,.12,-.38,r.head).rotation.set(-1.3,0,sd*.8)}
  [[-.13,.3,.2],[.02,.36,.14],[.15,.31,.22],[-.05,.27,.32],[.09,.25,.36]].forEach(q=>P('sph',pale,.08,.08,.06,q[0],q[1],q[2],r.head));
  for(let k=0;k<6;k++)for(const sd of[-1,1])P('cone',pale,.045,.24-k*.02,.045,sd*.16,-.2,.35+k*.16,r.head).rotation.x=Math.PI;
  r.jaw=new THREE.Group();r.jaw.position.set(0,-.18,.15);r.head.add(r.jaw);
  r.mand=[-1,1].map(sd=>{const m=new THREE.Group();m.position.x=sd*.15;r.jaw.add(m);P('box',bdk,.12,.1,1.15,0,0,.55,m);for(let t=0;t<5;t++)P('cone',pale,.04,.24,.04,-sd*.03,.14,.2+t*.2,m);return m});
  r.face=new THREE.Group();r.face.position.set(0,-.06,.5);r.head.add(r.face);P('sph',MS(0xd8d0c8),.34,.42,.12,0,0,0,r.face);for(const sd of[-1,1])P('sph',blk,.07,.09,.04,sd*.08,.06,.07,r.face);P('box',blk,.14,.025,.04,0,-.1,.07,r.face);P('box',blk,.03,.03,.04,-.075,-.085,.07,r.face);P('box',blk,.03,.03,.04,.075,-.085,.07,r.face);r.face.scale.setScalar(.01)}
 else{
  /* Vespera, la stella che ricade (boss finale di Umbra), dal concept dell'utente: tre anelli a mandorla di pietra pallida che salgono da un punto comune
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
 const parent=[r.head,r.body,r.mant,r.tor,r.cen][pl],root=new THREE.Group();parent.add(root);r.xPl=root;r.baParts=[];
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
   const p=part(side*.97,1.32,row?-.67:.48,side*Math.PI/2,-side*.22);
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
const BSAN=[{y:1.7,w:1.15,d:1.1,top:3.4},{y:2.6,w:1.35,d:.8,top:4.35},{y:2.2,w:1.3,d:1.1,top:3.6},{y:2.8,w:1,d:.9,top:4.8},{y:2.6,w:1.2,d:.9,top:4.8}];
const BSCOL=[[0x5a2a12,0x2b2f36,0xc45a1a,0x7a5a3a],[0x5f98d8,0x8a7cf0,0x4fb8c8,0x7fb0e8],[0xff8800,0x7a4a1a,0xd8ff3c,0xc0308a],[0x2a1a17,0x7a2a10,0x4a3a3a,0x5a1a10],[0x968ca4,0xa49c8a,0x8c9c96,0xa08e8c]];
const BSACC=[[0xffe23a,0x00e5ff,0xff2a2a],[0xff6ec7,0xffffff,0x7dffb0],[0xff3cac,0xffe23a,0x00e5ff],[0xffee55,0xff2a2a,0x00e5ff],[0xffd060,0x7fffd0,0xff7a3a]];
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
 if(!(run&&run.boss>0))return'';/* il primo boss della corsa e' sempre nella forma base */
 const n=impCyc()?3:cycle>=2?2:1,keys=Object.keys(BSMOD).sort(()=>Math.random()-.5);b.mods=keys.slice(0,n);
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
function bsSpawn(e){const pl=+e.type.slice(4);if(SND.bossPl)SND.bossPl(pl);/* voce del boss: timbro del suo mondo (audio.js bossVoice) */e.bs={pl,st:'enter',t:0,cd:1.4,ph:1,seq:0,q:[],lanes:[],tt:0,t0:1};e.inv=true;e.z=-46;e.x=e.bx=0;AR.boss=e;const vt0=bsVariant(e);{/* bestiario: varianti viste di questo boss (SV.bxv) */const o=(SV.bxv||(SV.bxv={}))['boss'+pl]||(SV.bxv['boss'+pl]={});for(const m of e.bs.mods)o[m]=1;if(e.bs.imp)o.imp=1}const vt=e.bs.imp?$t('Asceso','Ascended')+(vt0?' · '+vt0:''):vt0;e.bs.vt=vt;{const k=Math.min(2,run.boss||0);e.hp*=[1.85,1.75,1.6][k]*(e.bs.imp?1.45:1);e.hp0=e.hp;e.bs.Tn=[40,46,52][k]}bsArmorInit(e);
 ui('bossN').textContent=BOSS[pl].name;ui('bossS').textContent=vt||BOSS[pl].sub;ui('bossH').classList.toggle('var',!!vt);ui('bossH').classList.toggle('imp',!!e.bs.imp);ui('bossH').classList.remove('p2');AR.bhp=1;AR.btr=1;bhArm(-1);
 shake(.2);if(pl===4){/* Vespera: cinematica d'ingresso (vsIntro) */const r=e.r;r.skyK=1;r.skyL=-1;r.eo=0;r.eoL=0;r.part=0;r.lift=0;r.hwC=0;r.hcC=0;e.bs.cs=null;e.bs.hgX=null;vsIntroStart(e)}else if(pl===0)wfIntroStart(e);else if(pl===1)niIntroStart(e);else if(pl===2)vrIntroStart(e);else if(pl===3)dsIntroStart(e);/* Drago Scuoiato: cinematica d'ingresso (dsIntro) *//* Strangoliana: cinematica d'ingresso (vrIntro) *//* Serafino: cinematica d'ingresso (niIntro) *//* Divoraferro: cinematica d'ingresso (wfIntro) */else{SND.ar('bossRise',0);fx.portal(0,2,-40,ARACC[pl],1.2)}}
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
 if(b.ph===1&&e.hp<e.hp0*(bsHas(b,'rabbioso')?.65:.5)){b.ph=2;b.st='rec';b.tt=1.2;arWarnHide();e.tchg=0;banner($t('Furia!','Rage!'),B.name);SND.ar('bossPhase',e.x);shake(.4);flashScreen(hex(ARACC[b.pl]),.45,.6);ui('bossH').classList.add('p2');
  fx.ring(e.x,.06,e.z,0xffffff,8,.6);for(let k=0;k<3;k++)fx.fire(e.x+rnd(-1.5,1.5),rnd(1,3),e.z+rnd(-1,1),1.2);bsSummon(e,2)}
 if(b.grind>0){b.grind-=dt;/* risucchio: tira il rover verso la corsia del boss; la ferraglia parte dalla trivella verso il rover con un po' di dispersione */
  if(!dying&&state==='play'){const dx=e.x-R.x;if(Math.abs(dx)>.12){const p=Math.sign(dx)*(b.ph>1?2.5:1.9)*dt;R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}
  b.gT-=dt;if(b.gT<=0&&!e.dead){b.gT=b.ph>1?.13:.17;const w=e.r.cut.matrixWorld.elements,a=Math.atan2(R.x-w[12],-w[14])+rnd(-.3,.3);bsShot(d,w[12],w[13]-.3,w[14]+.5,Math.sin(a)*11,Math.cos(a)*11,d.dmg*.32,0)}}
 if(b.sub&&b.st==='idle'){b.sub=0;e.inv=false}/* sicurezza: mai restare sotto la sabbia fuori dall'attacco */
 if(b.st==='idle'&&!dying&&sgWant(e,b)){sgStart(e);return 0}
 if(b.st==='idle'){b.cd-=dt;if(b.cd<=0&&!dying)bsPick(e)}
 else if(b.st==='tele'){b.tt-=dt;const u=1-b.tt/b.t0;e.tchg=u;
  if(b.atk==='lanes'||b.atk==='beam'||b.atk==='whip')b.lanes.forEach((x,i)=>{const w=arWarn(i),l=Math.max(.1,3-(e.z+2));w.visible=true;w.position.set(x,.05,(e.z+2+3)/2);w.scale.set(1.3,.02,l);w.userData.mat.opacity=(.18+.42*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u)});
  if(Math.random()<dt*20){const c=pick(B.lane);FXG.add({x:e.x+rnd(-1.5,1.5),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(.5,2),vz:0,life:.4,s0:.14,s1:0,c:CC(c),scroll:0})}
  if(b.tt<=0){e.tchg=0;bsExec(e)}}
 else if(b.st==='rec'){b.tt-=dt;if(b.tt<=0){b.st='idle';b.dash=0;b.cd=(b.ph>1?rnd(.7,1.2):rnd(1.3,2))*(bsHas(b,'rabbioso')?.75:1)*(b.imp?.7:1)}}
 return 0}
/* --- Strangoliana: fruste di liana che si abbattono sulle corsie e radici che si chiudono sotto il rover --- */
const VL=[];
function vlMk(){const g=new THREE.Group(),v=MS(0x4a5a1a),dk=MS(0x2a3a20),lf=M(0x3c9a2a),pk=MS(0xff3cac),seg=[];for(let i=0;i<16;i++){const sg=new THREE.Group();g.add(sg);const w=.42-i*.017;
  P('cyl6',i%2?v:dk,w,1.12,w,0,0,0,sg).rotation.x=Math.PI/2;if(i%3===1){const l=P('oct',lf,.42,.05,.75,.25,.08,0,sg);l.rotation.set(0,.4,-.6)}if(i%2===0)P('sph',pk,w*.5,w*.3,w*.5,0,-w*.4,0,sg);seg.push(sg)}
 P('cone',pk,.14,.4,.14,0,0,.7,seg[15]).rotation.x=Math.PI/2;g.userData.seg=seg;return g}
function vineLash(x,e,d,delay){VL.push({x,z0:e.z+1.6,t:-delay,d,m:null,hit:0,e})}
function vgMk(){const g=new THREE.Group(),c=[];P('cyl',MS(0x2a3a20),1.9,.04,1.9,0,.02,0,g);for(let i=0;i<7;i++){const a=i*.9,t=new THREE.Group();t.position.set(Math.cos(a)*.95,0,Math.sin(a)*.95);t.rotation.y=-a;g.add(t);
  P('cone',MS(0x4a5a1a),.22,1.4,.22,0,.7,0,t);P('cone',MS(0xff3cac),.08,.3,.08,0,1.45,0,t);P('oct',M(0x3c9a2a),.3,.04,.5,0,.5,.1,t).rotation.x=.6;c.push(t)}g.userData.c=c;return g}
const VG=[];function vineGrab(x,d,delay){VG.push({x,z:-.4,t:-delay,d,m:null,hit:0,w:null})}
function vineTick(dt){
 for(let i=VL.length-1;i>=0;i--){const o=VL[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('vlash',vlMk);o.m.position.set(0,0,0)}
  const seg=o.m.userData.seg,L=o.z0-(-.6)>0?0:0,len=2.2-o.z0,dz=(Math.abs(o.z0)+1.2)/16,t=o.t,sl=Math.min(1,t/.32),ret=t>.9?Math.min(1,(t-.9)/.5):0;
  for(let j=0;j<16;j++){const u=j/15,z=o.z0+u*(-o.z0+1.2)*(1-ret*.95),lag=clamp(sl*1.6-u*.6,0,1),y=(1-lag)*(3.2*Math.sin(u*Math.PI*.9)+1.2*(1-u))+.18+ret*u*.3;seg[j].position.set(o.x+Math.sin(u*9+t*6)*.06*(1-lag),y,z);seg[j].rotation.set(-(1-lag)*1.1*(1-u),0,Math.sin(u*7)*.1);seg[j].scale.set(1,1,dz*16/(1.12*16)*1.05)}
  if(!o.hit&&sl>=1){o.hit=1;shake(.32);fovKick=2;SND.boom(o.x,-1,.8,false);HAPT.play([18,30,12]);for(let k=0;k<10;k++){const z=lerp(o.z0,1,k/9);fx.smoke(o.x+rnd(-.5,.5),.2,z,0x2a3a20,1,.6,{vy:rnd(.5,1.5),life:.6,scroll:0});if(k%3===0)SG.add({x:o.x,y:.3,z,vx:rnd(-2,2),vy:rnd(1,3),vz:0,g:9,life:.5,s0:.08,s1:0,c:CC(0x8ad62a),k:1,scroll:0})}
   if(!dying&&Math.abs(R.x-o.x)<.95){if(hurt(o.d.dmg*.9,false)>0)esKnock(o.x,.9)}}
  if(t>1.45){put('vlash',o.m);VL.splice(i,1)}}
 for(let i=VG.length-1;i>=0;i--){const o=VG[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('vgrab',vgMk);o.m.position.set(o.x,0,o.z);o.w=get('vgring',()=>{const r=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.7,depthWrite:false}));r.rotation.x=Math.PI/2;return r});o.w.position.set(o.x,.06,o.z);o.w.scale.set(2.2,2.2,.5);SND.es('lock',o.x,o.z)}
  const t=o.t,c=o.m.userData.c,pre=.8;o.w.visible=t<pre+.1;o.w.material.opacity=.35+.4*Math.abs(Math.sin(t*14));
  const up=t<pre?t/pre*.25:t<pre+.12?.25+(t-pre)/.12*.75:t<pre+.8?1:Math.max(0,1-(t-pre-.8)/.4),cl=t<pre?0:Math.min(1,(t-pre)/.18);
  c.forEach((q,k)=>{q.scale.set(1,up,1);q.rotation.z=-cl*.85;q.position.y=-.2+up*.2});
  if(t<pre&&Math.random()<dt*25)fx.smoke(o.x+rnd(-.9,.9),.1,o.z+rnd(-.9,.9),0x2a3a20,1,.35,{vy:.8,life:.4,scroll:0});
  if(!o.hit&&t>=pre+.1){o.hit=1;shake(.2);SND.es('h_goo',o.x,o.z);if(!dying&&Math.abs(R.x-o.x)<1.05){if(hurt(o.d.dmg*.6,false)>0)stApply('visco',2.4)}}
  if(t>pre+1.25){put('vgrab',o.m);put('vgring',o.w);VG.splice(i,1)}}}
function vineClear(){for(const o of VL)if(o.m)put('vlash',o.m);for(const o of VG){if(o.m)put('vgrab',o.m);if(o.w)put('vgring',o.w)}VL.length=VG.length=0}
/* --- Divoraferro: gobbe di sabbia che corrono lungo una corsia e trivella che erutta alla fine --- */
const WM=[];
function wmMk(){const g=new THREE.Group(),sand=MS(0xc47a40);P('sph',sand,1.7,.6,2.3,0,0,0,g);P('sph',MS(0xa8662f),1.1,.42,1.5,0,.12,-.35,g);
 const f=new THREE.Group();g.add(f);for(let k=0;k<3;k++){const p=P('box',k%2?MS(0x5a2a12):MS(0x8a3a1a),.1,.62-k*.1,.5,0,.4,(k-1)*.48,f);p.rotation.x=-.45}P('box',GL(0xff2a2a),.12,.06,.1,0,.5,.62,f);g.userData.f=f;return g}
function wjMk(){const g=new THREE.Group(),st=MS(0x2b2f36);P('cyl',MS(0x7a3416),2.3,.7,2.3,0,-.2,0,g);P('cyl',MS(0x0a0605),1.8,.06,1.8,0,.16,0,g);P('sph',GL(0xff6a00),.9,.25,.9,0,.05,0,g);
 const c=new THREE.Group();c.position.y=.2;g.add(c);for(let k=0;k<12;k++){const a=k*Math.PI/6,t=P('cone',k%2?st:MS(0x5a5f68),.24,.62,.24,Math.cos(a)*.95,.25,Math.sin(a)*.95,c);t.rotation.set(Math.sin(a)*-.35,0,Math.cos(a)*.35)}
 g.userData.c=c;return g}
function wormMound(x,z0,T,delay,d){WM.push({x,z0,z:z0,T,t:-delay,d,m:null,j:null,ph:0,wi:WM.length%5})}
function wormTick(dt){for(let i=WM.length-1;i>=0;i--){const o=WM[i];o.t+=dt;if(o.t<0)continue;
 if(o.ph===0){if(!o.m){o.m=get('wmnd',wmMk);o.m.rotation.set(0,0,0);SND.ar('bossCall',o.x)}const u=Math.min(1,o.t/o.T);o.z=lerp(o.z0,-1.1,u*u*(1.6-.6*u));
  o.m.position.set(o.x+Math.sin(o.t*18)*.05,-.12+Math.sin(o.t*9)*.06,o.z);o.m.userData.f.rotation.z=Math.sin(o.t*6)*.15;
  const w=arWarn(o.wi),l=Math.max(.1,3-(o.z+.5));w.visible=true;w.position.set(o.x,.05,(o.z+.5+3)/2);w.scale.set(1.3,.02,l);w.userData.mat.opacity=(.2+.4*Math.abs(Math.sin(u*u*Math.PI*6)))*(.5+.5*u);
  if(Math.random()<dt*40)fx.smoke(o.x+rnd(-.8,.8),.2,o.z+rnd(-.6,.9),PL.dust,1,.7,{vy:rnd(1,2.2),vz:rnd(1,3),life:.7,scroll:0});if(Math.random()<dt*10)shake(.04);
  if(u>=1){o.ph=1;o.t2=0;put('wmnd',o.m);o.m=null;const ww=AR.warn[o.wi];if(ww)ww.visible=false;o.j=get('wjaw',wjMk);o.j.position.set(o.x,-2,-1.1);o.j.rotation.set(-.35,0,0);
   explode(o.x,.6,-1.1,0xff6a00,1.1,{debris:[0x5a2a12,0x2b2f36,0xc47a40]});for(let k=0;k<12;k++)fx.smoke(o.x+rnd(-1.2,1.2),.3,-1.1+rnd(-1,1),PL.dust,1,1.4,{vy:rnd(2,5),life:1,scroll:0});
   shake(.4);fovKick=3;SND.boom(o.x,-1,1.2,true);HAPT.play([30,40,20]);
   if(!dying&&Math.abs(R.x-o.x)<1){if(hurt(o.d.dmg*1.15,true)>0)esKnock(o.x,1.5)}}}
 else{o.t2+=dt;const u=o.t2,up=u<.22?E.outB(u/.22):u<.7?1:Math.max(0,1-(u-.7)/.45);o.j.position.y=-2+up*2.3;o.j.userData.c.rotation.y+=dt*16;
  const cl=u<.22?0:Math.min(1,(u-.22)/.18);o.j.userData.c.scale.set(1-cl*.35,1+cl*.2,1-cl*.35);
  if(u>1.2){put('wjaw',o.j);WM.splice(i,1)}}}}
function wormClear(){for(const o of WM){if(o.m)put('wmnd',o.m);if(o.j)put('wjaw',o.j);const w=AR.warn[o.wi];if(w)w.visible=false}WM.length=0}
function bsMinions(){return enemies.filter(e=>!e.dead&&!e.d.boss&&!e.d.crate).length}
/* Drago Scuoiato: le vene di magma pulsano col cuore; l'onda del battito risale le arterie del collo una vertebra dopo l'altra; brandelli che oscillano */
/* palpebra di crosta che si apre sulla vescica (scala relativa a quella di costruzione: prima veniva portata a 1 e gli occhi diventavano sfere nere enormi) */
function dsLid(o,open,px,py){const l=o.lid.userData.s0,p=o.pu.userData.s0;o.lid.scale.set(l.x,l.y*(1-open*.85),l.z);o.lid.position.y=.02+open*.09;o.pu.scale.set(p.x*px,p.y*py,p.z)}
const dsBp=x=>{const u=((x%1)+1)%1;return u<.1?1-u*3:u<.2?.7-(u-.1)*3:u<.28?.85:Math.max(0,.85-(u-.28)*6)};
function dsVeins(r,t,rate,bp,dt){if(r.veinM){const k=bp==null?dsBp(t*rate):bp;r.veinM.color.copy(r.veinM.userData.c0).multiplyScalar(.45+.8*k);
  r.nvm.forEach((m,i)=>{const q=bp==null?dsBp(t*rate-.09*(i+1)):bp*(1-i*.08);m.color.copy(m.userData.c0).multiplyScalar(.38+.95*q)})}
 if(r.wstr)for(const s of r.wstr){s.rotation.z=Math.sin(t*1.6+s.userData.ph)*.2+(s.userData.ph===1?.5:0);s.rotation.x=Math.sin(t*1.1+s.userData.ph*2)*.12}}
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
 else if(b.atk==='lanes'&&b.sweep){b.lanes.forEach((x,i)=>{b.q.push({t:i*.2,f:()=>{const w=AR.warn[i];if(w)w.visible=false;fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.4);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.35);for(let k=0;k<4;k++){const z=lerp(e.z+2,1.5,k/3);fx.flash(x,.4,z,B.lane[0],1.6,.16);fx.debris(x,.3,z,B.deb,2,4,.12)}shake(.15);SND.ar('bossSlam'+b.pl,x);if(!dying&&Math.abs(R.x-x)<.85&&!b.hitS){b.hitS=1;hurt(d.dmg,true)}}})});b.hitS=0;e.pu=1.4;b.tt=b.lanes.length*.2+.5}
 else if(b.atk==='lanes'){arWarnHide();let hit=false;for(const x of b.lanes){fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.5);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.42);
   for(let k=0;k<7;k++){const z=lerp(e.z+2,1.5,k/6);b.q.push({t:k*.035,f:()=>{fx.flash(x,.4,z,B.lane[0],1.8,.18);fx.debris(x,.3,z,B.deb,3,4,.14);if(k%2===0)fx.smoke(x,.3,z,PL.dust,1,.6,{scroll:0})}})}
   if(!dying&&!hit&&Math.abs(R.x-x)<.85){hit=true;b.q.push({t:.2,f:()=>hurt(d.dmg,true)})}}
  shake(.3);fovKick=2.5;lightX(0,1,-6,B.lane[0],4);PP.ca=Math.max(PP.ca,.6);SND.ar('bossSlam'+b.pl,e.x);e.pu=1.6;b.tt=.9}
 else if(b.atk==='rain'){const pl=LANES.reduce((v,l)=>Math.abs(l-R.x)<Math.abs(v-R.x)?l:v),xs=[R.x,...LANES.filter(l=>l!==pl).sort(()=>Math.random()-.5).slice(0,(b.ph>1?3:2)+(bsHas(b,'tempestoso')?2:0))];if(bsHas(b,'tempestoso'))xs.push(R.x+rnd(-.4,.4));xs.forEach((x,k)=>arHazard(x,k*(bsHas(b,'tempestoso')?.16:.25),e.type));SND.ar('bossCall',e.x);b.tt=1.4}
 else if(b.atk==='fall'){/* Vespera: i filamenti ricadono dal cielo uno dopo l'altro, il primo sul rover e poi a ventaglio sulle corsie; all'impatto una croce di luce */
  const n=(b.ph>1?7:5)+(bsHas(b,'tempestoso')?2:0),W=b.ph>1?.62:.75,gp=b.ph>1?.2:.26,sd0=Math.random()<.5?1:-1,xs=[R.x],ls=LANES.slice().sort((p,q)=>sd0*(p-q));
  for(const x of ls)if(xs.length<n&&Math.abs(x-R.x)>.5)xs.push(x+rnd(-.3,.3));while(xs.length<n)xs.push(rnd(-XMAX,XMAX));
  xs.forEach((x,k)=>{x=clamp(x,-XMAX,XMAX);VF.push({x,z:rnd(-.4,.3),t:-k*gp,W,dmg:d.dmg*.7,sd:x<e.x?-1:1,si:0,hit:0,e})});SND.ar('bossCall',e.x);b.tt=n*gp+W}
 else if(b.atk==='lull'){/* Vespera canta: archi di note che ondeggiano tutti insieme, il varco (una corsia) si sposta con l'arco */const A=b.ph>1?4:3,hy=e.r.ce.matrixWorld.elements[13]-.5;let last=-1;
  for(let k=0;k<A;k++)b.q.push({t:k*.85,f:()=>{if(e.dead)return;let gi;do gi=rint(0,4);while(gi===last);last=gi;const gx=LANES[gi],ph=rnd(0,6.28),sw=b.ph>1?1:.75,n=15;
   for(let i=0;i<n;i++){const x=lerp(-XMAX-.6,XMAX+.6,i/(n-1));if(Math.abs(x-gx)<1.05)continue;const s2=esFire(b.imp?'abisso':'nota',x,hy,e.z+1.6,{vx:0,vz:5.4,dmg:d.dmg*.4});s2.bx=x;s2.ph=ph;s2.sw=sw}
   SND.ar('vsLull',e.x);fx.ring(e.x,hy,e.z+1,0xd8fff0,3.5,.6)}});b.tt=A*.85+.6}
 else if(b.atk==='hug'){/* Vespera: le braccia di sotto si allungano sul mare, le mani si aprono ai lati del rover e applaudono sul punto fissato (VISCO); in furia due volte */
  const clap=t=>{b.q.push({t,f:()=>{if(!e.dead)b.hc=1}});b.q.push({t:t+.1,f:()=>{if(e.dead)return;const X=b.hgX;SG.flash(X,1.1,-.9,0xfff4e0,3.2,.3);SG.cross(X,1.2,-.9,0xfff4e0,3.4,.16,.5,1.1);fx.ring(X,.06,-.5,0xffd2b0,3.2,.45);
    shake(.35);fovKick=2.2;SND.ar('vsClap',X);HAPT.play([30,30,15]);if(!dying&&Math.abs(R.x-X)<.95){if(hurt(d.dmg*1.05,false)>0)stApply('visco',1.8)}}})};
  clap(0);if(b.ph>1){b.q.push({t:.5,f:()=>{if(!e.dead){b.hc=0;b.hgTr=.5}}});clap(1.15);b.q.push({t:1.65,f:()=>{b.hw=0;b.hc=0}});b.tt=2.05}else{b.q.push({t:.5,f:()=>{b.hw=0;b.hc=0}});b.tt=1.1}}
 else if(b.atk==='stars'){/* Vespera apre gli occhi: una costellazione si disegna a terra attorno al rover e si accende (EMP); il varco tra le due catene e' l'unico punto sicuro */
  b.cs=vsCons(b.ph>1?.75:.85);if(b.ph>1)b.q.push({t:1.3,f:()=>{if(!e.dead)b.cs=vsCons(.75)}});SND.ar('bossCharge',e.x,.8);b.tt=b.ph>1?2.4:1.15}
 else if(b.atk==='gaze'){/* Drago Scuoiato: gli occhi del collo bruciano il punto fissato alla fine della mira, uno dopo l'altro */const tx=b.gzX;let hit=false;
  e.r.neyes.forEach((o,k)=>b.q.push({t:k*.07,f:()=>{if(e.dead)return;const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],tx,.4,.4,0xff9a2f,.5,.45,1);SG.beam(w[12],w[13],w[14],tx,.4,.4,0xffffff,.14,.3,1);eFlash(tx,.4,.4,0xff9a2f,1.6,.15);fx.smoke(tx+rnd(-.3,.3),.2,rnd(-.4,.8),0x2a1a1a,1,.6,{vy:1,life:.7,scroll:0});
   if(!dying&&!hit&&Math.abs(R.x-tx)<.8){hit=true;if(hurt(d.dmg*.85,false)>0)stApply('fuoco',2.2,{dps:d.dmg*.05})}}}));shake(.22);SND.ar('bossShot',e.x);b.tt=.9}
 else if(b.atk==='scream'){/* urlo: onde di fiammelle pallide in fila sulle corsie, ognuna lascia libera una corsia diversa */const W=b.ph>1?4:3,my=e.r.head.matrixWorld.elements[13];let last=-1;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;let gap;do gap=rint(0,4);while(gap===last);last=gap;for(let k=0;k<5;k++)if(k!==gap)esFire(b.imp?'abisso':'grido',LANES[k],my-.6,e.z+1.2,{vx:0,vz:9.5,dmg:d.dmg*.45});fx.ring(e.x,my,e.z+1,0xfff07a,5,.5);shake(.12)}});
  PP.ca=Math.max(PP.ca,.6);fovKick=2.5;SND.ar('bossCall',e.x);b.tt=W*.5+.5}
 else if(b.atk==='heart'){/* il cuore batte tre volte: a ogni battito un'onda e pozze di lava davanti al rover */const N=b.ph>1?4:3;for(let k=0;k<N;k++)b.q.push({t:k*.55,f:()=>{if(e.dead)return;const w=e.r.core.matrixWorld.elements;fx.ring(w[12],.2,w[14],0xff6a00,6,.6);eFlash(w[12],w[13],w[14],0xff6a00,3,.2);shake(.18);SND.ar('bossSlam3',e.x);HAPT.play([20,40,12]);
   for(let j=0;j<2;j++){const x=j?R.x:LANES[rint(0,4)],z=rnd(-6,-2.5);esZone('lava',x,z,.95,3.2,d.dmg*.4);for(let q=0;q<6;q++)SG.add({x,y:.3,z,vx:rnd(-2,2),vy:rnd(2,4),vz:rnd(-1,1),g:10,life:.6,s0:.08,s1:0,c:CC(0xff9a2f),k:1.2,scroll:0})}}});b.tt=N*.55+.5}
 else if(b.atk==='whip'){/* Strangoliana: una frusta di liana si abbatte su ogni corsia segnata, dal boss fino al rover */arWarnHide();b.lanes.forEach((x,i)=>vineLash(x,e,d,i*.12));e.pu=1.2;b.tt=1.1;SND.ar('bossSlam2',e.x)}
 else if(b.atk==='grab'){/* radici che spuntano sotto il rover e si chiudono: INVISCHIATO; in furia una seconda trappola sulla corsia vicina */vineGrab(R.x,d,0);if(b.ph>1)vineGrab(clamp(R.x+(Math.random()<.5?-1.7:1.7),-XMAX,XMAX),d,.45);b.tt=1.3}
 else if(b.atk==='ink'){/* mantello gonfio: il sifone spruzza grumi d'inchiostro ad arco sulle corsie */const n=b.ph>1?5:4,w=e.r.siph.matrixWorld.elements;for(let k=0;k<n;k++)b.q.push({t:k*.12,f:()=>{if(e.dead)return;const s2=esFire('inchiostro',w[12],w[13],w[14]+.3,{dmg:d.dmg*.55});esLob(s2,k===0?R.x:rnd(-XMAX,XMAX),rnd(-2.5,.5),1.05,3.2);eFlash(w[12],w[13],w[14],0x8ad62a,1,.12);fx.smoke(w[12],w[13],w[14],0x1a2a12,2,.5,{vy:1,life:.6,scroll:0})}});SND.ar('bossShot',e.x);b.tt=1.2}
 else if(b.atk==='grind'){/* Divoraferro: aspira (il rover viene tirato verso la sua corsia) e sputa ferraglia tritata, vedi bsBeh */b.grind=b.ph>1?2.6:2.1;b.gT=.25;e.pu=1;SND.ar('bossCharge',e.x,b.grind);b.tt=b.grind+.4}
 else if(b.atk==='burrow'){/* Divoraferro: si inabissa, una gobba di sabbia corre lungo la corsia e alla fine erutta la trivella (wormTick) */const T=b.ph>1?1.05:1.3,gap=.35;b.sub=1;e.inv=true;
  b.lanes.forEach((x,i)=>wormMound(x,e.z+2.5,T,i*gap,d));const end=T+(b.lanes.length-1)*gap+1;b.q.push({t:end,f:()=>{b.sub=0;e.inv=false;shake(.25);fovKick=2;SND.ar('bossRise',e.x);for(let k=0;k<10;k++)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.4,{scroll:0})}});b.tt=end+.5;SND.ar('bossSlam0',e.x)}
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
function bsAnim(e,dt,yy){const b=e.bs,r=e.r,c=e.chg,ph2=b&&b.ph>1;if(b&&b.sdy)yy+=b.sdy;if(r.xOrb.visible){r.xOrb.rotation.y+=dt*(ph2?2.6:1.4);r.xOrb.children.forEach((o,i)=>o.rotation.y+=dt*3)}if(r.xHorn.visible)r.xHorn.children.forEach((h,i)=>{if(h.geometry===GEO.sph)h.scale.setScalar(.12*(1+.4*Math.sin(T*6+i)+c))});if(r.core)r.core.scale.setScalar((1+.15*Math.sin(e.t*(ph2?10:5))+c*.6)*(r.core===r.iris?1:1));
 if(b.pl===0){/* Divoraferro: onda lungo gli anelli, testa che si impenna e sbatte, trivella che accelera, si inabissa (r.dv) */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (wfIntro): pose comandate da b.idv/irear/ilg/idr/eyN/icore, duna che si gonfia (b.isw) */e.m.visible=!!b.ivis;e.m.scale.y*=.22+.78*b.isw;
   r.dv=b.idv;r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?b.irear+b.ilg*.16:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
   r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);r.cutV=b.idr;r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
   r.eyes.forEach((o,i)=>o.visible=i<b.eyN);r.core.scale.setScalar(Math.max(.01,b.icore*(1+.15*Math.sin(e.t*9))));return yy}
  const tl=b.st==='tele',sl=b.atk==='lanes',bu=b.atk==='burrow',gr=b.grind>0;
  const dvT=b.sub?1:(bu&&tl&&c>.55)?1:0;r.dv=damp(r.dv,dvT,dvT>r.dv?5:2.2,dt);r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;
  const rear=tl&&(sl||bu)?-(bu?Math.min(1,c*1.8):c)*.22:b.st==='rec'&&sl?.12:0,lunge=gr?.08+Math.sin(e.t*30)*.015:0;
  r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?rear+lunge:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
  r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);
  const cs=gr?(ph2?18:14):tl&&(b.atk==='grind'||b.atk==='volley')?3+c*12:1.3;r.cutV=damp(r.cutV||1,cs,4,dt);r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
  const ey=(Math.sin(e.t*(gr?20:3))>-.3)||tl;r.eyes.forEach(o=>o.visible=ey);
  if(r.dv>.05&&r.dv<.95&&Math.random()<dt*30)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.2,{scroll:0});
  if(gr){const w=r.cut.matrixWorld.elements;if(Math.random()<dt*45){const a=rnd(0,6.28),rd=rnd(2.6,3.8),dx=Math.cos(a)*rd,dy=Math.sin(a)*rd*.7;SG.add({x:w[12]+dx,y:Math.max(.3,w[13]+dy),z:w[14]+2,vx:-dx/.3,vy:-dy/.3,vz:-6.6,life:.3,s0:.05,s1:.02,c:CC(Math.random()<.5?0xffb000:0xc47a40),k:1,scroll:0})}
   if(Math.random()<dt*14)fx.smoke(R.x+rnd(-1.5,1.5),.2,rnd(-3,-8),PL.dust,1,.5,{vx:(e.x-R.x)*.8,vz:-7,vy:.4,life:.6,scroll:0})}
  else if(Math.random()<dt*3)fx.smoke(e.x+rnd(-1.4,1.4),rnd(1.5,3.5),e.z+rnd(-.5,.5),PL.dust,1,.4,{vy:-1.2,life:.8,scroll:0})}
 else if(b.pl===1){/* Serafino: si apre a loto per i raggi (petali in fuori e inclinati), ruota per il bullet hell, resta chiuso per evocare */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (niIntro): petali in volo b.pa, apertura b.iop, nucleo b.icore/b.ich, base b.ibase, aureola b.iorb */e.m.visible=!!b.ivis;const o=b.iop,t=b.ct;
   for(let k=0;k<12;k++){const q=r.pet[k],a=b.pa&&b.pa[k];let x=o*1.4,y=q.s*o*.3,z=0,rx=q.s*o*.25,ry=0,rz=-q.s*o*1.15,sc=1;
    if(a){const u=(t-a.t0)/a.d;if(u<=0)sc=.001;else if(u<1){const f=1-E.outC(u);x+=a.x*f;y+=a.y*f;z+=a.z*f;rx+=a.rx*f;ry+=a.ry*f;rz+=a.rz*f;sc=Math.min(1,u*2.5)}}
    q.p.position.set(x,y,z);q.p.rotation.set(rx,ry,rz);q.p.scale.setScalar(Math.max(.001,sc))}
   r.op=o;r.core.scale.setScalar(Math.max(.001,(.2+b.icore)*(1+.15*Math.sin(e.t*8))));r.coreH.userData.i=b.ich;r.body.rotation.y+=dt*b.ispin;r.body.position.y=2.6+Math.sin(e.t*1.3)*.12*b.ibob;r.body.rotation.z=Math.sin(e.t*.7)*.05;
   r.orb.scale.setScalar(Math.max(.001,b.iorb));r.orb.rotation.y-=dt*(.6+b.ispin*.5);r.base.scale.setScalar(Math.max(.001,b.ibase));r.base.rotation.y+=dt*(.2+b.ispin*.1);return yy}
  const tele=b.st==='tele',bm=b.atk==='beam',tgt=bm&&(tele||(b.st==='rec'&&b.tt>.35))?1:b.spin>0?.22:b.atk==='summon'&&tele?.1:0;
  r.op=damp(r.op,tgt,tgt>r.op?(tele?3:6):4.5,dt);const o=r.op;for(const q of r.pet){q.p.position.set(o*1.4,q.s*o*.3,0);q.p.rotation.set(q.s*o*.25,0,-q.s*o*1.15)}r.core.scale.setScalar((.45+o*.75)*(1+.15*Math.sin(e.t*8)));
  if(b.spin>0){b.spin-=dt;r.spin=damp(r.spin,ph2?9:6.5,4,dt)}else r.spin=damp(r.spin,.45,2,dt);r.body.rotation.y+=dt*r.spin;
  r.body.position.y=2.6+Math.sin(e.t*1.3)*.12;r.body.rotation.z=Math.sin(e.t*.7)*.05;r.orb.rotation.y-=dt*(1.1+r.spin*.35);r.base.rotation.y+=dt*(.35+r.spin*.08);
  r.coreH.userData.i=.04+o*.8+(tele&&bm?c*.5:0)+(b.spin>0?.25:0);
  if(tele&&bm&&Math.random()<dt*40){const w=r.body.matrixWorld.elements,a=rnd(0,6.28),rr=rnd(2.4,3.4),dx=Math.cos(a)*rr,dy=rnd(-1.4,1.4),dz=Math.sin(a)*rr*.6;
   SG.add({x:w[12]+dx,y:w[13]+dy,z:w[14]+dz,vx:-dx/.32,vy:-dy/.32,vz:-dz/.32,life:.32,s0:.06,s1:.02,c:CC(0xdff6ff),k:1.2,scroll:0})}}
 else if(b.pl===2){/* Strangoliana: fruste che ondeggiano come tentacoli, quelle davanti si alzano per la frustata, mantello che respira e si gonfia per l'inchiostro */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (vrIntro): mantello sommerso b.idep, gonfio b.iinf, palpebre b.ilid, liane che sfondano la palude (b.ta: t0 salita, sl abbattuta) */e.m.visible=!!b.ivis;const t=b.ct,inf=b.iinf;
   r.mant.position.y=1.15-b.idep;r.mant.scale.set(1+.04*Math.sin(e.t*2)+inf*.24,1+.05*Math.sin(e.t*2+1)+inf*.14,1+.04*Math.sin(e.t*2)+inf*.24);r.mant.rotation.y=Math.sin(e.t*.6)*.08;
   r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),4,dt);const op=.32*b.ilid;r.lids[0].position.y=op;r.lids[1].position.y=-op;
   r.ten.forEach((tn,k)=>{const a=b.ta&&b.ta[k],tg=tn.segs[0].parent;let st=0,dep=0;if(a){const u=(t-a.t0)/a.d;dep=u<=0?VRD:u<1?VRD*(1-E.outC(u)):0;st=1;const v=(t-a.sl)/.2;if(v>0)st=v<1?1-v*v:0;if(Math.cos(tn.a)>.2)st*=1-(b.ibow||0)}
    tg.position.y=.3-dep;const sw=Math.sin(t*2.6)*.32,sw2=Math.sin(t*2.1+k*.3)*.12;
    tn.segs.forEach((sg,j)=>{const rest=sg.userData.b0+Math.sin(e.t*2.2-j*.8+k)*.12*(j?1:.3),up=j===0?-1.42:j<5?.05+Math.sin(t*3-j*.7+k)*.08:-.32;sg.rotation.x=lerp(rest,up,st);sg.rotation.y=lerp(Math.sin(e.t*1.6-j*.6+k*1.7)*.16,sw*(j/6)+sw2,st)})});
   return yy}
  const tl=b.st==='tele',wh=b.atk==='whip',gb=b.atk==='grab',ik=b.atk==='ink';const inf=tl&&ik?c:b.st==='rec'&&ik?Math.max(0,b.tt-.4):0;
  r.mant.scale.set(1+.04*Math.sin(e.t*2)+inf*.22,1+.05*Math.sin(e.t*2+1)+inf*.12,1+.04*Math.sin(e.t*2)+inf*.22);r.mant.rotation.y=Math.sin(e.t*.6)*.08;
  r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),4,dt);const bl=(e.t%3.4)<.14||tl&&gb?1:0,op=.32*(1-bl);r.lids[0].position.y=op;r.lids[1].position.y=-op;
  const rise=tl&&wh?c:b.st==='rec'&&wh?-Math.max(0,(b.tt-.5)*1.4):0;
  r.ten.forEach((t,k)=>{const fr=t.front;t.segs.forEach((sg,j)=>{let x=sg.userData.b0+Math.sin(e.t*2.2-j*.8+k)*.12*(j?1:.3);if(gb&&tl)x+=j?.18:.25;if(fr&&j>0)x+=-rise*.32;if(fr&&j===0)x-=rise*.9;sg.rotation.x=x;sg.rotation.y=Math.sin(e.t*1.6-j*.6+k*1.7)*.16})});
  if(tl&&gb&&Math.random()<dt*20)fx.smoke(R.x+rnd(-.6,.6),.15,rnd(-1.2,0),0x2a3a20,1,.4,{vy:rnd(.6,1.4),life:.5,scroll:0})}
 else if(b.pl===3){/* Drago Scuoiato: movimenti a scatti (tic), testa piegata di lato, occhi del collo che sbattono fuori tempo e si aprono tutti per lo sguardo,
     mandibola che si divide per l'urlo e scopre il volto, costole che si aprono sul cuore */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (dsIntro): pozzo b.ipit, profondita' b.idep, bracci b.iar, testa che penzola b.ihang / scatta b.ihx b.itz, mandibola b.ijaw, costole b.irib, ali b.iwg, battito b.ihb, occhi b.eyN */
   e.m.scale.multiplyScalar(b.ipit);r.tor.position.y=-.3-b.idep;const hg=b.ihang;
   r.neck.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+hg*(i<3?.12:.06)+Math.sin(e.t*1.1-i*.6)*.03;sg.rotation.y=0;sg.rotation.z=hg*(i<4?.3:.12)});
   r.head.rotation.x=-.25+hg*.5+b.ihx;r.head.rotation.z=b.itz+hg*.5;r.head.rotation.y=hg?0:clamp(Math.atan2(R.x-e.x,-e.z)*.8,-.6,.6);
   const jo=b.ijaw;r.jaw.rotation.x=jo*.9;r.mand.forEach((m,i)=>m.rotation.y=(i?-1:1)*jo*.55);r.face.scale.setScalar(.01+Math.max(0,jo-.35)*1.5);
   r.ribs.forEach(rb=>rb.rotation.z=rb.userData.z0+rb.userData.sd*b.irib*.7);
   const cs=1+b.ihb*.2+b.irib*.22;r.core.scale.set(1.05*cs,1.2*cs,cs);r.coreH.userData.i=.1+b.ihb*.5+b.irib*.35;
   r.wings.forEach((w,i)=>{w.rotation.x=Math.sin(e.t*1.3+i)*.04;w.rotation.z=(i?-1:1)*(-.1+b.iwg)});
   r.arms.forEach((a,i)=>{a.rotation.x=b.iar?b.iar[i]:0;a.userData.h.rotation.x=Math.sin(e.t*2.3+i)*.12});
   r.neyes.forEach((o,k)=>{const open=k<b.eyN?.95:0;dsLid(o,open,1,1);o.gl.userData.i=open*.22});
   dsVeins(r,e.t,1,.15+b.ihb*.85+b.irib*.4,dt);return yy}
  const tl=b.st==='tele',rc=b.st==='rec',gz=b.atk==='gaze',sc=b.atk==='scream',ht=b.atk==='heart',ln=b.atk==='lanes';
  b.twT=(b.twT||0)-dt;if(b.twT<=0){b.twT=rnd(1,3.5);b.twx=rnd(-.18,.18);b.twy=rnd(-.35,.35);b.twz=rnd(-.45,.45)}
  r.neck.forEach((sg,i)=>{sg.rotation.x=damp(sg.rotation.x,sg.userData.b0+Math.sin(e.t*1.1-i*.6)*.05+(i>2?b.twx*.4:0)-(tl&&sc?c*.07:0),9,dt);sg.rotation.y=damp(sg.rotation.y,b.twy*.18+Math.sin(e.t*.7-i*.4)*.06,7,dt)});
  r.head.rotation.z=damp(r.head.rotation.z,gz&&tl?0:b.twz,6,dt);r.head.rotation.x=damp(r.head.rotation.x,-.25+(sc?(tl?-c*.45:rc&&b.tt>.4?.3:0):0)+(b.twT>(b.twT0||0)?0:0),sc&&rc?14:6,dt);r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.8,-.6,.6),gz?8:3,dt);
  const jo=sc&&(tl||rc&&b.tt>.4)?(tl?c:1):(b.st==='idle'?.08+.05*Math.sin(e.t*3):.15);r.jaw.rotation.x=jo*.9;r.mand.forEach((m,i)=>m.rotation.y=(i?-1:1)*jo*.55);r.face.scale.setScalar(.01+Math.max(0,jo-.35)*1.5);
  const ro=ht&&(tl||rc&&b.tt>.3)?(tl?c:1):0;r.ribs.forEach(rb=>rb.rotation.z=rb.userData.z0+rb.userData.sd*ro*.7);
  const beat=(e.t*(ph2?1.7:1.2))%1,bp=beat<.1?1:beat<.2?.4:beat<.28?.85:0;const cs=1+bp*.15+ro*.22;r.core.scale.set(1.05*cs,1.2*cs,cs);r.coreH.userData.i=.12+bp*.3+ro*.35;dsVeins(r,e.t,ph2?1.7:1.2,ro>.5?1:null,dt);
  /* si trascina: ogni tanto si tira avanti con le braccia e ricade indietro */const lr=b.st==='idle'&&!ln?Math.max(0,Math.sin(e.t*.85))**3:0;r.tor.position.z=damp(r.tor.position.z,lr*.12,6,dt);
  r.wings.forEach((w,i)=>{w.rotation.x=Math.sin(e.t*1.3+i)*.06+(Math.random()<dt*2?rnd(-.12,.12):0);w.rotation.z=(i?-1:1)*(-.1+(sc&&tl?c*.35:0)+(ht&&(tl||rc)?.2:0))});
  r.arms.forEach((a,i)=>{a.rotation.x=damp(a.rotation.x,(ln?(tl?-c*.9:rc?.12:0):0)+Math.sin(e.t*1.7+i*2)*.04-lr*.18,ln&&rc?18:6,dt);a.userData.h.rotation.x=Math.sin(e.t*2.3+i)*.12});
  const op=gz&&(tl||rc&&b.tt>.3);r.neyes.forEach((o,k)=>{const bl=((e.t*o.sp+o.ph)%1)<.06,open=op?1:bl?0:.9-.4*Math.sin(e.t*.5+o.ph);dsLid(o,open,op?.6:1,op?1.3:1);o.gl.userData.i=open*(op?.5:.16)});
  if(gz&&tl){b.gzT=(b.gzT||0)-dt;if(b.gzT<=0){b.gzT=.05;const lock=c>.75;if(!lock)b.gzX=damp(b.gzX==null?R.x:b.gzX,R.x,10,.05);for(const o of r.neyes){const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],b.gzX,.4,.4,0xff2a2a,lock?.1:.04,.07,lock?1.2:.7)}}}
  if(Math.random()<dt*(SV.fx?7:3)){const a=rnd(0,6.28),q=rnd(.5,2.3);SG.add({x:e.x+Math.cos(a)*q,y:.3,z:e.z+Math.sin(a)*q,vx:rnd(-.3,.3),vy:rnd(1.2,2.6),vz:rnd(-.2,.2),g:-.4,life:rnd(1,1.8),s0:rnd(.05,.09),s1:0,c:CC(0xff9a2f),k:1,scroll:0})}}
 else{/* Vespera: fluttua sopra il mare; l'anello gira piano, i petali respirano, gli occhi sbattono fuori tempo, il grande occhio segue il rover,
     le lame si alzano prima che i filamenti ricadano, le zampe restano piantate nel mare e si chiudono a tenaglia sull'artiglio */
  const tl=b.st==='tele',rc=b.st==='rec',at=b.atk,d=e.d,p2=b.ph>1;
  const ent=b.st==='enter';if(ent){yy+=b.iy||0;r.skyK=b.isk==null?1:b.isk;const sc=b.isc||1,sq=Math.sqrt(sc);r.vg.scale.set(.86/sq,.86*sc,.86/sq)}else{r.skyK=damp(r.skyK==null?1:r.skyK,0,1.5,dt);if(r.vg.scale.y!==.86)r.vg.scale.setScalar(.86)}
  if(Math.abs(r.skyK-(r.skyL==null?-1:r.skyL))>.004){r.skyL=r.skyK;vsSky(r.skyK)}
  yy+=.35+Math.sin(e.t*.9)*.15;r.cen.rotation.z=Math.sin(e.t*.45)*.03;
  const sing=at==='lull'&&(tl||rc&&b.tt>.4),fast=at==='stars'&&tl?1+c*3:1;r.spin=damp(r.spin||1,(sing?.3:1)*(p2?1.8:1)*fast,3,dt);
  r.ring.rotation.z+=dt*.25*r.spin;r.pet.forEach((pg,i)=>{const q=1+.025*Math.sin(e.t*1.3+i*2)+(sing?.03*Math.sin(e.t*20+i):0);pg.scale.set(q,1/q,1)});
  /* grande occhio */
  r.ceF.rotation.y=damp(r.ceF.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*1.1,-.5,.5),3,dt);
  const opn=ent?!!b.ceO:p2||((at==='stars'||at==='fall'||at==='volley')&&(tl||rc&&b.tt>.3)),cls=ent?!b.ceO:sing;r.eo=damp(r.eo||0,opn?1:cls?0:.6,opn?7:3,dt);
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
function bsDie(e){const b=e.bs,B=BOSS[b.pl];AR.boss=null;sgClear();PT.dimT=1;b.sdy=0;baHUD(null);arWarnHide();wormClear();vineClear();vfClear();b.cs=null;b.hw=b.hc=0;
 if(b.pl===4){/* Vespera: la porcellana va in pezzi, la stella sale e si spegne */const w=e.r.star.matrixWorld.elements;SG.cross(w[12],w[13],w[14],0xfff4e0,14,.6,1.8,2);SG.cross(e.x,3,e.z,0xffb08a,9,.35,1.2,1.4);SND.ar('vsDie',e.x);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(e.x,.3+k*.8,e.z,0xd8fff0,7+k*3,1),k*180)}b.grind=0;ui('bossH').hidden=true;b.q.length=0;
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
function arBossUI(dt){const e=AR.boss;if(!e)return;baHUD(e);const f=clamp(e.hp/e.hp0,0,1);AR.bhp=f;let k=1;if(BH.on)k=bhStep(dt||0,!!e.bs.imp);if(BH.on&&BH.ph===0)return;
 const v=Math.min(f,k);AR.btr=k<1?v:Math.max(f,damp(AR.btr,f,3,dt||1/60));
 const si=`scaleX(${v.toFixed(4)})`,st=`scaleX(${AR.btr.toFixed(4)})`,sh=`translateX(${(v*100).toFixed(2)}%)`;
 if(si!==BH.i){BH.i=si;ui('bossI').style.transform=si}if(st!==BH.tr){BH.tr=st;ui('bossTr').style.transform=st}if(k<1&&sh!==BH.hd){BH.hd=sh;ui('bossHd').style.transform=sh}}
function arTick(dt){
 if(AR.slowT&&performance.now()>AR.slowT){AR.slowT=0;if(!dying)timeScale=1}
 if(phase==='arena'&&arena&&!dying&&state==='play'){
  if(!AR.boss&&!arena.bd&&arena.pause<=0&&arena.wave>0){AR.hzT-=dt;if(AR.hzT<=0){AR.hzT=rnd(3.4,5.6)/(1+.1*cycle);arHazard(Math.random()<.6?R.x:LANES[rint(0,4)],0)}}}
 arHzUpd(dt);wormTick(dt);vineTick(dt);vfTick(dt);arBossUI(dt);
 const c=AR.chain;if(c){c.t+=dt;if(c.t>=.11){c.t=0;c.n--;const x=c.x+rnd(-2,2),y=rnd(.5,3.5),z=c.z+rnd(-1.2,1.2),k=rnd(.6,1.2);explode(x,y,z,pick(BOSS[c.pl].lane),k,{debris:BOSS[c.pl].deb});SND.boom(x,z,1,true);shake(.12);if(c.n>0)HAPT.bossPop((k-.6)/.6);
   if(c.n<=0){AR.chain=null;explode(c.x,1.5,c.z,ARACC[c.pl],2,{debris:BOSS[c.pl].deb});fx.ring(c.x,.06,c.z,0xffffff,9,.7);fx.flash(c.x,2,c.z,0xffffff,8,.4);shake(.5);fovKick=4;HAPT.bossFinal();
    banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name);SND.ar('bossClear',c.x);if(arena)arena.bd=2;if(c.imp){impUnlock();/* fine dell'Ascesa: croce di luce rosso scuro e anelli cinetici che si allargano */SG.cross(c.x,2.4,c.z,0xd0102a,17,1.1,1.9,2.2);SG.cross(c.x,2.4,c.z,0xffe0e0,8,.4,.85,1.4);flashScreen('#3a0004',.55,1);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,1.2+k*.9,c.z,0x8a0010,9+k*3,1.1),k*160)}}}}
}
function arClear(){sgClear();wormClear();vineClear();vfClear();vsSky(1);if(!ui('cin').hidden){CIN.k=0;CIN.lk=0;cinOn(false);SND.musFilter(20000);window.removeEventListener('pointerdown',vsTap);if(!dying)timeScale=1}window.removeEventListener('pointerdown',wfTap);window.removeEventListener('pointerdown',niTap);window.removeEventListener('pointerdown',vrTap);window.removeEventListener('pointerdown',dsTap);if(DSL)DSL.visible=false;if(AR.cin){AR.cin=0;CIN.k=0;CIN.lk=0;cinOn(false)}AR.mk=null;AR.dk=null;for(const h of AR.hz){if(h.obj){h.obj.visible=false;AR.objPool[h.k].push(h.obj)}}AR.hz.length=0;arWarnHide();AR.boss=null;AR.chain=null;baHUD(null);ui('bossH').hidden=true;if(AR.slowT){AR.slowT=0}AR.hzT=4}
function arRings(){vsRings();for(const h of AR.hz){if(h.t<0)continue;const u=h.u||0,bl=Math.abs(Math.sin(u*u*Math.PI*7))>.35;ring(h.x,h.z,1.1*(1.25-.25*u),0xff2a2a);if(bl||u>.8)ring(h.x,h.z,1.32*(1.25-.25*u),0xff2a2a);ring(h.x,h.z,Math.max(.08,1.05*u),0xff2a2a);warnAt(h.x,1.35+Math.sin(T*9)*.1,h.z)}}
