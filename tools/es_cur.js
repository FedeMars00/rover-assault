/* ================= COLPI NEMICI DEDICATI =================
 Ogni nemico che spara ha un proiettile proprio (ES[k]): modello, traiettoria, scia, impatto, suono ed effetto sul rover.
 Gli effetti (STX) appartengono a 5 meccaniche (sterzo lento, danno nel tempo, munizioni corrose, arma inceppata,
 vista ridotta) piu' spinta e attrazione; ognuno ha nome, colore, icona e resa propri. Il cerchio rosso a terra resta il
 segnale di pericolo per tutti (per i colpi a parabola e' sul punto d'arrivo). Modelli con primitive GEO e materiali
 condivisi: passano da get() e quindi dal batcher. */
const ST={},STM={steer:14,jam:1};
const STX={
 gelo:{n:'GELO',m:'steer',v:4.6,c:0x9ff3ff,ic:'flake',fx:'frost'},
 torpore:{n:'TORPORE',m:'steer',v:5.2,c:0xc6a8ff,ic:'wisp',fx:'wisp'},
 visco:{n:'INVISCHIATO',m:'steer',v:5.6,c:0xd8ff3c,ic:'drop',fx:'goo'},
 fuoco:{n:'FUOCO',m:'dot',c:0xff6a00,ic:'flame',fx:'fire'},
 veleno:{n:'VELENO',m:'dot',c:0x8ad62a,ic:'drop',fx:'bubble'},
 spine:{n:'SPINE',m:'dot',c:0xff3cac,ic:'spike',fx:'spine'},
 acido:{n:'ACIDO',m:'ammo',c:0xd8ff3c,ic:'drop',fx:'acid'},
 risucchio:{n:'RISUCCHIO',m:'ammo',c:0xc6a8ff,ic:'swirl',fx:'drain'},
 emp:{n:'EMP',m:'jam',v:1.9,c:0xffe23a,ic:'bolt',fx:'zap'},
 gelarma:{n:'ARMA GELATA',m:'jam',v:1.75,c:0xdff6ff,ic:'flake',fx:'frostgun'},
 buio:{n:'BUIO',m:'eye',c:0xc6a8ff,ic:'eye',ov:'void'},
 cenere:{n:'CENERE',m:'eye',c:0xc8b8a8,ic:'eye',ov:'ash'},
 abbaglio:{n:'ABBAGLIO',m:'eye',c:0xffffff,ic:'sun',ov:'glare'},
};
const STIC={flake:'<rect x="3" y="0" width="2" height="8"/><rect x="0" y="3" width="8" height="2"/><rect x="1" y="1" width="1" height="1"/><rect x="6" y="1" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/><rect x="6" y="6" width="1" height="1"/>',
 wisp:'<rect x="2" y="1" width="4" height="4"/><rect x="1" y="2" width="6" height="2"/><rect x="2" y="5" width="1" height="2"/><rect x="5" y="5" width="1" height="3"/><rect x="3" y="2" width="1" height="1" fill="#000"/><rect x="5" y="2" width="1" height="1" fill="#000"/>',
 drop:'<rect x="3" y="0" width="2" height="2"/><rect x="2" y="2" width="4" height="2"/><rect x="1" y="4" width="6" height="3"/><rect x="2" y="7" width="4" height="1"/>',
 flame:'<rect x="3" y="0" width="2" height="2"/><rect x="2" y="2" width="3" height="2"/><rect x="1" y="4" width="6" height="3"/><rect x="2" y="7" width="4" height="1"/><rect x="3" y="5" width="2" height="2" fill="#000"/>',
 spike:'<rect x="1" y="1" width="1" height="1"/><rect x="2" y="2" width="1" height="1"/><rect x="3" y="3" width="2" height="2"/><rect x="5" y="5" width="2" height="2"/><rect x="6" y="1" width="1" height="1"/><rect x="5" y="2" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/>',
 swirl:'<rect x="2" y="0" width="5" height="1"/><rect x="1" y="1" width="1" height="5"/><rect x="2" y="6" width="5" height="1"/><rect x="7" y="2" width="1" height="4"/><rect x="3" y="3" width="3" height="1"/><rect x="5" y="2" width="1" height="1"/>',
 bolt:'<rect x="4" y="0" width="2" height="3"/><rect x="2" y="3" width="4" height="1"/><rect x="2" y="4" width="2" height="1"/><rect x="1" y="5" width="2" height="3"/><rect x="5" y="2" width="1" height="2"/>',
 eye:'<rect x="2" y="2" width="4" height="1"/><rect x="0" y="3" width="8" height="2"/><rect x="2" y="5" width="4" height="1"/><rect x="3" y="3" width="2" height="2" fill="#000"/>',
 sun:'<rect x="2" y="2" width="4" height="4"/><rect x="3" y="0" width="2" height="1"/><rect x="3" y="7" width="2" height="1"/><rect x="0" y="3" width="1" height="2"/><rect x="7" y="3" width="1" height="2"/>'};
/* applica (o rinnova) uno stato: o.dps danno al secondo, o.amm munizioni %/s, o.ammo munizioni % subito */
function stApply(k,dur,o){if(dying||state!=='play')return;const def=STX[k],s=ST[k];o=o||{};
 if(!s){(window.__stLog=window.__stLog||[]).push(k);const n=ST[k]={t:dur,dps:o.dps||0,amm:o.amm||0,ce:T+dur};dmgNum(R.x,1.95,0,def.n,def.c,'st');SND.es('st_'+def.m,R.x,0);stChip(k,dur);if(def.fx==='spine')stSpines()}
 else{s.t=Math.max(s.t,dur);s.dps=Math.max(s.dps,o.dps||0);s.amm=Math.max(s.amm,o.amm||0);
  /* il riquadro si riscrive solo se la scadenza si allunga di almeno 0,3 s (nelle zone lo stato si rinnova a ogni fotogramma) */
  if(T+s.t-s.ce>.3){s.ce=T+s.t;stChip(k,s.t)}}
 if(o.ammo)ammoHit(o.ammo)}
/* SPINE: aculei piantati nella carrozzeria (creati una volta, figli del rover) */
function stSpines(){if(R.spines)return;R.spines=[];const pts=[[-.42,.78,.25,.6],[.4,.7,.1,-.7],[-.2,1.05,.45,.3],[.25,.95,-.35,-.4],[-.45,.55,-.3,.9]];
 for(const[x,y,z,a]of pts){const c=P('cone',GL(0xff3cac),.06,.36,.06,x,y,z,R.g);c.rotation.set(-.9+a*.3,0,a);c.visible=false;R.spines.push(c)}}
/* munizioni corrose: l'arma in uso (mai il drone) perde una quota; a zero la prossima raffica passa al ripiego */
let ammoAcc=0;
function ammoHit(p){const w=SV.weapons[SV.sel];if(!w||SV.sel==='drone'||window.__god)return;w.cond=Math.max(0,w.cond-p);barDirty=true;retrig(ui('armTab'),'drain')}
function ammoDrain(p){ammoAcc+=p;if(ammoAcc>=1){const n=Math.floor(ammoAcc);ammoAcc-=n;ammoHit(n)}}
/* danno nel tempo: niente scossa, niente pausa, niente vibrazione; un numero piccolo ogni mezzo secondo */
let dotAcc=0,dotT=0,dotC=0xff6a00;
function hurtDot(v,col){if(dying||window.__god)return;let d=v*D.dmg*(1-defense());if(shield>0){const a=Math.min(shield,d);shield-=a;d-=a}if(d<=0)return;
 hp-=d;dotAcc+=d;dotC=col;if(hp<=0){hp=0;die()}}
function stTick(dt){let steer=14,jam=1,eye=null,ea=0;
 for(const k in ST){const s=ST[k],def=STX[k];s.t-=dt;if(s.t<=0){delete ST[k];stChip(k,0);continue}
  if(def.m==='steer')steer=Math.min(steer,def.v);else if(def.m==='jam')jam=Math.max(jam,def.v);
  else if(def.m==='eye'){const a=Math.min(1,s.t/.4);if(a>ea){ea=a;eye=def.ov}}
  if(s.dps)hurtDot(s.dps*dt,def.c);if(s.amm)ammoDrain(s.amm*dt);stFx(def,dt,s)}
 STM.steer=steer;STM.jam=jam;stView(eye,ea);
 dotT-=dt;if(dotT<=0&&dotAcc>=.5){dotT=.5;dmgNum(R.x,1.3,0,'-'+Math.round(dotAcc),dotC);dotAcc=0}
 if(R.spines){const on=!!ST.spine;for(const sp of R.spines)if(sp.visible!==on)sp.visible=on}}
function stReset(){for(const k in ST){delete ST[k];stChip(k,0)}STM.steer=14;STM.jam=1;stView(null,0);dotAcc=0;ammoAcc=0;if(R.spines)R.spines.forEach(s=>s.visible=false)}
/* resa sul rover: particelle leggere (dimezzate senza effetti visivi) */
function stFx(def,dt,s){const k=SV.fx?1:.5,x=R.x,rr=()=>rnd(-.55,.55);
 switch(def.fx){
  case'frost':if(Math.random()<dt*16*k)FXG.add({x:x+rr(),y:rnd(.2,1.3),z:rr(),vx:0,vy:rnd(-.2,.4),vz:0,life:rnd(.4,.7),s0:.07,s1:0,c:CC(Math.random()<.5?0xffffff:0x9ff3ff),scroll:0});if(Math.random()<dt*4*k)fx.smoke(x,.4,0,0xdff6ff,1,.5,{vy:.3,life:.8,scroll:0});break;
  case'wisp':if(Math.random()<dt*10*k)FXS.add({x:x+rr(),y:rnd(.3,1),z:rr(),vx:0,vy:rnd(.5,1),vz:0,drag:1,life:.8,s0:.05,s1:.22,ease:E.bell,vr:3,c:CC(0x8a5cff),scroll:0});break;
  case'goo':if(Math.random()<dt*12*k)FXG.add({x:x+rr(),y:rnd(.4,1),z:rr()*.6,vx:0,vy:0,vz:0,g:9,life:.5,s0:.09,s1:.03,c:CC(Math.random()<.6?0xd8ff3c:0x8ad62a),scroll:0});break;
  case'fire':if(Math.random()<dt*8*k)fx.fire(x+rr()*.8,rnd(.4,1.1),rr()*.6,rnd(.28,.42));if(Math.random()<dt*12*k)FXG.add({x:x+rr(),y:rnd(.5,1.2),z:rr(),vx:rnd(-.3,.3),vy:rnd(1.5,2.5),vz:0,life:.5,s0:.06,s1:0,c:CC(0xffb000),scroll:0});break;
  case'bubble':if(Math.random()<dt*12*k)FXG.add({x:x+rr(),y:rnd(.3,1),z:rr(),vx:0,vy:rnd(.6,1.2),vz:0,life:.6,s0:.04,s1:.11,ease:E.bell,c:CC(Math.random()<.5?0x8ad62a:0xd8ff3c),scroll:0});break;
  case'spine':if(Math.random()<dt*5*k)fx.glow(x+rr(),rnd(.5,1.1),rr(),0xff3cac,.1,.25,{scroll:0});break;
  case'acid':if(Math.random()<dt*10*k)FXG.add({x:x+rr(),y:rnd(.3,1),z:rr()*.6,vx:0,vy:0,vz:0,g:7,life:.55,s0:.08,s1:.02,c:CC(0xd8ff3c),scroll:0});if(Math.random()<dt*6*k)fx.smoke(x+rr()*.5,.6,0,0x8a9a4a,1,.45,{vy:1,life:.7,scroll:0});break;
  case'drain':if(Math.random()<dt*14*k){const a=rnd(0,6.28);FXG.add({x:x+Math.cos(a)*.9,y:rnd(.3,1.2),z:Math.sin(a)*.9,vx:-Math.cos(a)*2.2,vy:.6,vz:-Math.sin(a)*2.2,life:.4,s0:.07,s1:0,c:CC(Math.random()<.5?0xc6a8ff:0xa020ff),scroll:0})}break;
  case'zap':if(Math.random()<dt*12*k)fx.spark(x+rnd(-.2,.2),.95,-.6,Math.random()<.5?0xffe23a:0xffffff,2,3,{scroll:0});break;
  case'frostgun':if(Math.random()<dt*12*k)FXG.add({x:x+rnd(-.25,.25),y:rnd(.8,1.1),z:rnd(-.9,-.3),vx:0,vy:rnd(.2,.6),vz:0,life:.5,s0:.08,s1:0,c:CC(Math.random()<.5?0xffffff:0xdff6ff),scroll:0});break;}}
/* riquadri degli stati sotto la barra della vita: si scrivono solo quando uno stato comincia, si rinnova o finisce;
   la barra che si consuma e' un'animazione CSS (nessuna scrittura per fotogramma) */
function stChip(k,t){const box=ui('sts');let el=box.querySelector(`[data-s="${k}"]`);
 if(t<=0){if(el)el.remove();return}const def=STX[k];
 if(!el){box.insertAdjacentHTML('beforeend',`<span class="sx" data-s="${k}" style="--c:${hex(def.c)}"><svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor">${STIC[def.ic]}</svg><b>${def.n}</b><u><s></s></u></span>`);el=box.lastElementChild}
 const b=el.querySelector('s');b.style.animationDuration=t.toFixed(2)+'s';retrig(b,'go')}
/* vista ridotta (BUIO, CENERE, ABBAGLIO): un solo velo a tutto schermo, opacita' scritta solo quando cambia */
function stView(ov,a){const v=ui('stV'),q=ov?Math.round(a*20)/20:0;if(ov&&v.dataset.o!==ov){v.dataset.o=ov;v.className=ov}hs(v,'opacity',String(q))}

/* --------- proiettili --------- */
const esAim=(mx,mz,tx,spd)=>{const dx=tx-mx,dz=-mz,l=Math.hypot(dx,dz)||1;return[dx/l*spd,dz/l*spd]};
const esRate=r=>r*(SV.fx?1:.5);
function esFire(k,x,y,z,o){const def=ES[k],m=get('x'+k,def.mk);m.position.set(x,y,z);m.rotation.set(0,0,0);m.scale.setScalar(1);
 const s=Object.assign({k:'x'+k,type:k,def,m,x,y,z,vx:0,vy:0,vz:10,dmg:10,t:0,ex:def.ex?1:0,col:def.c},o);if(def.init)def.init(s);eshots.push(s);return s}
/* parabola verso un punto (tx,tz) nel riferimento del rover, in T secondi, con apice h */
function esLob(s,tx,tz,T,h){s.lob=1;s.x0=s.x;s.y0=s.y;s.z0=s.z;s.tx=clamp(tx,-XMAX,XMAX);s.tz=tz;s.T=T;s.h=h}
/* cerchio di pericolo all'arrivo: un po' prima che arrivi per gli altri colpi, sul punto d'arrivo per le parabole */
const esLand=()=>S>2?-Math.min(3.2,S*.5):0;
function esPick(spd){/* bersaglio: la corsia del rover adesso (niente previsioni: si schiva sempre cambiando corsia) */return R.x}
/* alone additivo attenuato (niente macchie di bagliore) e anello scuro di contorno: il colpo si legge su ogni suolo */
const ADK=(c,k)=>ADDM(new THREE.Color(c).multiplyScalar(k).getHex());
function esRim(g,sc){if(!GEO.erim){GEO.erim=new THREE.TorusGeometry(.5,.13,4,14);GEO.erim.rotateX(Math.PI/2)}const r=new THREE.Mesh(GEO.erim,BLKM());r.scale.setScalar(sc);g.add(r);return r}
const ES={
 /* FERROX ------------------------------------------------------------------ */
 bullone:{n:'Bullone rovente',d:'Bullone d’acciaio arroventato: colpisce forte e spinge il rover fuori corsia.',c:0xff6a00,
  mk(){const g=new THREE.Group();P('dode',MS(0x4a3a3a),.52,.52,.52,0,0,0,g);P('ico',GL(0xff6a00),.13,.13,.13,.19,.1,.13,g);P('ico',GL(0xffb000),.11,.11,.11,-.16,-.12,.15,g);esRim(g,.66);g.userData.h=P('ico',ADK(0xff6a00,.25),.55,.55,.55,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.userData.sp.rotation.z+=dt*18},
  tr(s,dt){if(Math.random()<dt*esRate(26))FXG.add({x:s.x+rnd(-.1,.1),y:s.y,z:s.z-.3,vx:rnd(-1,1),vy:rnd(.5,2),vz:rnd(-2,-.5),g:12,life:.35,s0:.06,s1:0,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:0});
   if(Math.random()<dt*esRate(8))fx.smoke(s.x,s.y,s.z-.4,0x4a4038,1,.25,{vy:.4,life:.5,scroll:0})},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),11.5);esFire('bullone',mx,my,mz,{vx,vz,dmg:d.dmg*.8});fx.flash(mx,my,mz,0xff9a2f,1,.12);fx.smoke(mx,my,mz,0x4a4d55,3,.5);fx.spark(mx,my,mz,0xffb000,6,4);SND.es('bullone',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xffb000,1.5,.14);fx.spark(s.x,.8,0,0xffe23a,12,6);fx.debris(s.x,.8,0,[0x2b2522,0x3b302b],5,4,.1);SND.es('h_metal',s.x,0);if(ok)esKnock(s.x,1.1)}},
 tracciante:{n:'Raffica tracciante',d:'Il radar aggancia la corsia con un laser, poi spara tre traccianti. L’impulso EMP inceppa l’arma.',c:0xffe23a,
  mk(){const g=new THREE.Group();P('box',GL(0xffe8a0),.08,.08,.5,0,0,.05,g);P('box',MS(0x2b2522),.13,.13,.2,0,0,-.3,g);g.userData.h=P('box',ADK(0xffb000,.35),.15,.15,.95,0,0,-.1,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){if(Math.random()<dt*esRate(14))fx.glow(s.x,s.y,s.z-.5,0xffb000,.09,.12,{scroll:0})},
  fire(e,mx,my,mz,d){esLaser(e,mx,my,mz,.5,0xff2a2a,tx=>{for(let i=0;i<3;i++)esQ(i*.085,()=>{if(e.dead)return;const ox=e.x+Math.sin(e.yaw)*(e.r.mz||.6),oz=e.z+Math.cos(e.yaw)*(e.r.mz||.6),[vx,vz]=esAim(ox,oz,tx,19);
    esFire('tracciante',ox,my,oz,{vx,vz,dmg:d.dmg*.38});fx.flash(ox,my,oz,0xffe23a,.6,.06);e.rc.v+=4;SND.es('tracciante',ox,oz)})});SND.es('lock',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xffe23a,1.2,.1);fx.spark(s.x,.8,0,0xffffff,6,5);if(ok)stApply('emp',1.5);SND.es('h_zap',s.x,0)}},
 colata:{n:'Colata di minerale',d:'Un blocco di minerale fuso lanciato ad arco: dove cade lascia una pozza di lava che brucia.',c:0xff6a00,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('dode',MS(0x2a1a17),.55,.47,.55,0,0,0,g);P('ico',GL(0xff6a00),.4,.4,.4,.07,.09,.06,g);P('ico',GL(0xffb000),.22,.22,.22,-.11,-.05,.13,g);esRim(g,.72);g.userData.h=P('ico',ADK(0xff6a00,.35),.75,.75,.75,0,0,0,g);return g},
  an(s,dt){s.m.rotation.x+=dt*5;s.m.rotation.z+=dt*3},
  tr(s,dt){if(Math.random()<dt*esRate(18))FXG.add({x:s.x+rnd(-.15,.15),y:s.y-.15,z:s.z,vx:0,vy:-1,vz:0,g:14,life:.5,s0:.09,s1:.02,c:CC(Math.random()<.6?0xff6a00:0xffb000),scroll:0});if(Math.random()<dt*esRate(10))fx.smoke(s.x,s.y+.2,s.z,0x3a3030,1,.3,{vy:.6,life:.6,scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('colata',e.x,my,e.z+.3,{dmg:d.dmg});esLob(s,esPick(),esLand(),1.15,2.2);fx.flash(e.x,my,e.z+.3,0xff6a00,.9,.12);fx.spark(e.x,my,e.z+.3,0xffb000,8,4);SND.es('colata',e.x,e.z)},
  land(s,hit){explode(s.x,.4,s.z,0xff6a00,.55);fx.debris(s.x,.3,s.z,[0x2a1a17,0xff6a00],8,5,.12);SND.es('h_splash',s.x,s.z);if(hit)stApply('fuoco',2,{dps:s.dmg*.22});esZone('lava',s.x,s.z,.9,2.8,s.dmg)}},
 /* NIVALIS ----------------------------------------------------------------- */
 zanna:{n:'Zanna di ghiaccio',d:'Una zanna affilata e velocissima: chi viene colpito si ritrova i cingoli gelati e sterza a fatica.',c:0x9ff3ff,
  mk(){const g=new THREE.Group();const c=P('cone',GL(0xffffff),.22,.8,.22,0,0,.2,g);c.rotation.x=Math.PI/2;const c2=P('cone',MS(0x2a4a7a),.3,.5,.3,0,0,-.42,g);c2.rotation.x=-Math.PI/2;
   P('cyl',GL(0x9ff3ff),.3,.06,.3,0,0,-.18,g).rotation.x=Math.PI/2;g.userData.h=P('oct',ADK(0x9ff3ff,.3),.3,.3,1,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.rotation.z+=dt*3},
  tr(s,dt){if(Math.random()<dt*esRate(20))FXG.add({x:s.x+rnd(-.1,.1),y:s.y+rnd(-.1,.1),z:s.z-.5,vx:0,vy:-.2,vz:-1,life:.4,s0:.07,s1:0,c:CC(Math.random()<.5?0xffffff:0x9ff3ff),scroll:0});if(Math.random()<dt*esRate(6))fx.smoke(s.x,s.y,s.z-.6,0xdff6ff,1,.22,{vy:0,life:.45,scroll:0})},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),14.5);esFire('zanna',mx,my,mz,{vx,vz,dmg:d.dmg*.75});fx.flash(mx,my,mz,0x9ff3ff,.8,.1);fx.spark(mx,my,mz,0xffffff,6,3);SND.es('zanna',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xdff6ff,1.6,.15);fx.debris(s.x,.8,0,[0xdff6ff,0x9ff3ff,0xffffff],9,5,.1);SND.es('h_ice',s.x,0);if(ok)stApply('gelo',1.6)}},
 fiocco:{n:'Fiocco frattale',d:'Un fiocco di brina che a metà strada si spezza in tre schegge: congela l’arma, che spara più lenta.',c:0xdff6ff,
  mk(){const g=new THREE.Group(),f=new THREE.Group();g.add(f);for(let i=0;i<3;i++){P('box',MS(0x1e3a66),.15,.78,.05,0,0,-.04,f).rotation.z=i*Math.PI/3;P('box',GL(0xffffff),.08,.7,.07,0,0,0,f).rotation.z=i*Math.PI/3}
   for(let i=0;i<6;i++){const a=i*Math.PI/3;P('oct',GL(0x9ff3ff),.14,.14,.1,Math.sin(a)*.35,Math.cos(a)*.35,.02,f)}P('ico',MS(0x2a4a7a),.26,.26,.16,0,0,.02,f);P('ico',GL(0xdff6ff),.12,.12,.1,0,0,.08,f);
   g.userData.h=P('ico',ADK(0x9ff3ff,.3),.7,.7,.2,0,0,0,g);g.userData.f=f;return g},
  an(s,dt){s.m.userData.f.rotation.z+=dt*4},
  tr(s,dt){if(Math.random()<dt*esRate(14))FXG.add({x:s.x+rnd(-.3,.3),y:s.y+rnd(-.3,.3),z:s.z-.2,vx:0,vy:-.3,vz:-.5,life:.5,s0:.06,s1:0,c:CC(0xffffff),scroll:0})},
  mv(s,dt){if(!s.sp&&s.z>-12.5){s.sp=1;s.dead=1;const b=Math.atan2(R.x-s.x,-s.z);for(const k of[-1,0,1]){const a=b+k*.3;esFire('scheggia',s.x,s.y,s.z,{vx:Math.sin(a)*12,vz:Math.cos(a)*12,dmg:s.dmg})}
    fx.flash(s.x,s.y,s.z,0xffffff,1.1,.12);fx.spark(s.x,s.y,s.z,0x9ff3ff,10,5,{scroll:0});SND.es('split',s.x,s.z)}},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.5);esFire('fiocco',mx,my,mz,{vx,vz,dmg:d.dmg*.42});fx.flash(mx,my,mz,0xdff6ff,.8,.1);SND.es('fiocco',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xffffff,1.4,.12);fx.debris(s.x,.8,0,[0xffffff,0x9ff3ff],6,4,.08);SND.es('h_ice',s.x,0);if(ok)stApply('gelarma',1.8)}},
 scheggia:{n:'Scheggia di brina',c:0x9ff3ff,child:1,
  mk(){const g=new THREE.Group();P('oct',GL(0xdff6ff),.18,.18,.36,0,0,.05,g);P('oct',MS(0x2a4a7a),.22,.22,.2,0,0,-.14,g);g.userData.h=P('oct',ADK(0x9ff3ff,.3),.3,.3,.55,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.rotation.z+=dt*12},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.glow(s.x,s.y,s.z-.3,0x9ff3ff,.07,.15,{scroll:0})},
  hit(s,ok){ES.fiocco.hit(s,ok)}},
 aurora:{n:'Cortina d’aurora',d:'Una tenda di luce larga due corsie che avanza ondeggiando: chi la attraversa resta abbagliato.',c:0x9ff3ff,hw:1.3,
  mk(){const g=new THREE.Group(),r=[];for(let i=0;i<5;i++){const x=(i-2)*.6,b=new THREE.Group();b.position.x=x;g.add(b);
    P('box',GLm(i%2?0x35e08a:0x8a5cff),.46,1.5,.05,0,0,0,b);P('box',GL(0xffffff),.1,1.5,.07,.12,0,0,b);P('box',GL(0xdff6ff),.52,.1,.08,0,.8,0,b);r.push(b)}
   P('box',MS(0x1e3a66),3.1,.1,.12,0,-.8,0,g);g.userData.r=r;g.userData.h=P('box',ADK(0x7dffb0,.3),3,.08,.3,0,-.72,0,g);return g},
  an(s,dt){s.m.userData.r.forEach((b,i)=>{b.scale.y=.75+.25*Math.sin(s.t*5+i*1.1);b.position.z=Math.sin(s.t*3+i*.9)*.12;b.position.y=Math.sin(s.t*4+i)*.06})},
  tr(s,dt){if(Math.random()<dt*esRate(22))FXG.add({x:s.x+rnd(-1.4,1.4),y:s.y+rnd(-.7,.7),z:s.z,vx:0,vy:rnd(.3,.8),vz:0,life:.6,s0:.07,s1:0,c:CC(Math.random()<.5?0x7dffb0:0xffffff),scroll:0})},
  rg(s){for(const o of[-.85,0,.85])ring(s.x+o,s.z,.36*(1+.12*Math.sin(T*16)),0xff2a2a)},
  fire(e,mx,my,mz,d){/* centrata sul confine tra la corsia del rover e una vicina: una delle due corsie libere e' sempre a portata */
   const li=LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0),o=li===0?1:li===4?-1:Math.random()<.5?1:-1,x=(LANES[li]+LANES[li+o])/2;
   esFire('aurora',e.x,.95,e.z+.5,{vx:(x-e.x)/Math.max(1.5,-e.z/6.5),vz:6.5,dmg:d.dmg*.6,lx:x});fx.flash(e.x,my,e.z,0x9ff3ff,1.1,.2);SND.es('aurora',e.x,e.z)},
  mv(s){if(Math.abs(s.x-s.lx)<.08){s.x=s.lx;s.vx=0}},
  hit(s,ok){fx.flash(R.x,.9,0,0xffffff,1.5,.18);fx.spark(R.x,.9,0,0x7dffb0,10,4);SND.es('h_glare',R.x,0);if(ok)stApply('abbaglio',1.3)}},
 /* VIRIDIA ----------------------------------------------------------------- */
 seme:{n:'Seme rimbalzante',d:'Un seme corazzato che arriva a balzi e scoppia in spore velenose.',c:0x8ad62a,hy:1.3,
  mk(){const g=new THREE.Group();P('sph',MS(0x7a4a1a),.46,.38,.54,0,0,0,g);for(let i=0;i<3;i++){P('box',GL(0xd8ff3c),.48,.05,.08,0,.02,(i-1)*.16,g)}
   P('cone',MS(0x4a6a30),.16,.2,.16,0,.2,-.18,g).rotation.x=-.6;esRim(g,.62);g.userData.h=P('ico',ADK(0x8ad62a,.35),.58,.58,.58,0,0,0,g);return g},
  init(s){s.vy=4.5;s.y=.8},
  mv(s,dt){s.vy-=19*dt;s.y+=s.vy*dt;if(s.y<.24&&s.vy<0){s.y=.24;s.vy=Math.max(2.6,-s.vy*.66);fx.smoke(s.x,.1,s.z,PL.dust,2,.3,{scroll:1});FXG.add({x:s.x,y:.1,z:s.z,vx:0,vy:0,vz:0,life:.2,s0:.3,s1:0,c:CC(0x8ad62a),scroll:1});SND.es('bounce',s.x,s.z)}},
  an(s,dt){s.m.rotation.x+=dt*9},
  tr(s,dt){if(Math.random()<dt*esRate(8))FXG.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:.3,vz:0,life:.45,s0:.04,s1:.1,ease:E.bell,c:CC(0xd8ff3c),scroll:0})},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.5);esFire('seme',mx,my,mz,{vx,vz,dmg:d.dmg*.7});fx.flash(mx,my,mz,0x8ad62a,.8,.12);fx.smoke(mx,my,mz,0x4a6a30,2,.4);SND.es('seme',mx,mz)},
  hit(s,ok){for(let i=0;i<14;i++)FXG.add({x:s.x,y:s.y,z:0,vx:rnd(-3,3),vy:rnd(.5,3),vz:rnd(-3,3),drag:2,life:rnd(.5,.9),s0:.05,s1:.14,ease:E.bell,c:CC(Math.random()<.5?0x8ad62a:0xd8ff3c),scroll:0});fx.flash(s.x,s.y,0,0x8ad62a,1.5,.16);SND.es('h_spore',s.x,0);if(ok)stApply('veleno',3,{dps:s.dmg*.17})}},
 aculeo:{n:'Pioggia di aculei',d:'Cinque spine sparate a ventaglio stretto: quelle che si piantano nella carrozzeria continuano a pungere.',c:0xff3cac,hw:.5,
  mk(){const g=new THREE.Group();P('oct',GL(0xff3cac),.08,.08,.5,0,0,0,g);P('cone',GL(0xffffff),.08,.16,.08,0,0,.3,g).rotation.x=Math.PI/2;P('oct',MS(0x2a3a20),.11,.11,.16,0,0,-.22,g);g.userData.h=P('oct',ADK(0xff3cac,.35),.14,.14,.6,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){if(Math.random()<dt*esRate(8))fx.glow(s.x,s.y,s.z-.3,0xff3cac,.06,.12,{scroll:0})},
  fire(e,mx,my,mz,d){const tx=esPick();for(let i=0;i<5;i++)esQ(i*.07,()=>{if(e.dead)return;const ox=e.x+Math.sin(e.yaw)*.5,oz=e.z+Math.cos(e.yaw)*.5,[vx,vz]=esAim(ox,oz,tx+rnd(-.55,.55),15.5);esFire('aculeo',ox,my,oz,{vx,vz,dmg:d.dmg*.26});e.rc.v+=2;fx.spark(ox,my,oz,0xff3cac,2,3);if(i%2===0)SND.es('aculeo',ox,oz)})},
  hit(s,ok){fx.spark(s.x,.8,0,0xff3cac,5,4);fx.flash(s.x,.8,0,0xff3cac,.8,.08);SND.es('h_prick',s.x,0);if(ok)stApply('spine',2.2,{dps:s.dmg*.12})}},
 bolla:{n:'Bolla acida',d:'Una vescica gonfia di acido lanciata ad arco: la pozza che lascia corrode le munizioni dell’arma in uso.',c:0xd8ff3c,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('sph',GL(0xd8ff3c),.32,.32,.32,0,0,0,g);esRim(g,.56);g.userData.h=P('sph',ADK(0x8ad62a,.45),.58,.58,.58,0,0,0,g);
   const b=g.userData.b=[];for(let i=0;i<3;i++)b.push(P('sph',GL(0xffffff),.08,.08,.08,0,0,0,g));return g},
  an(s,dt){const k=1+.12*Math.sin(s.t*14);s.m.userData.h.scale.set(.62*k,.62/k,.62*k);s.m.userData.b.forEach((b,i)=>{const a=s.t*5+i*2.1;b.position.set(Math.cos(a)*.2,Math.sin(a*1.3)*.15,Math.sin(a)*.2)})},
  tr(s,dt){if(Math.random()<dt*esRate(16))FXG.add({x:s.x+rnd(-.12,.12),y:s.y-.2,z:s.z,vx:0,vy:-.5,vz:0,g:10,life:.45,s0:.07,s1:.02,c:CC(0xd8ff3c),scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('bolla',e.x,my,e.z+.3,{dmg:d.dmg*.8});esLob(s,esPick(),esLand(),1.2,2);fx.flash(e.x,my,e.z+.3,0xd8ff3c,.8,.12);SND.es('bolla',e.x,e.z)},
  land(s,hit){fx.flash(s.x,.3,s.z,0xd8ff3c,2.2,.2);for(let i=0;i<16;i++)FXG.add({x:s.x,y:.3,z:s.z,vx:rnd(-3.5,3.5),vy:rnd(1,4),vz:rnd(-3,3),g:12,life:rnd(.4,.7),s0:.1,s1:.03,c:CC(Math.random()<.6?0xd8ff3c:0x8ad62a),scroll:1});SND.es('h_acid',s.x,s.z);if(hit)stApply('acido',1.6,{ammo:6});esZone('acido',s.x,s.z,.9,3,s.dmg)}},
 linfa:{n:'Linfa collosa',d:'Tre spruzzi di linfa digestiva a ventaglio: incollano i cingoli e il rover sterza a fatica.',c:0xd8ff3c,
  mk(){const g=new THREE.Group();P('sph',GL(0xd8ff3c),.32,.32,.38,0,0,0,g);P('sph',MS(0x5a6a10),.3,.2,.34,0,-.08,0,g);P('sph',GL(0xffffff),.1,.1,.1,.07,.09,.1,g);esRim(g,.5);g.userData.h=P('sph',ADK(0xff3cac,.3),.5,.5,.58,0,0,0,g);return g},
  an(s,dt){const k=1+.18*Math.sin(s.t*18);s.m.scale.set(1/k,1/k,k);s.y=s.y0+Math.sin(s.t*7)*.12},
  init(s){s.y0=s.y;s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){if(Math.random()<dt*esRate(14))FXG.add({x:s.x,y:s.y-.15,z:s.z,vx:0,vy:0,vz:0,g:11,life:.4,s0:.07,s1:.02,c:CC(Math.random()<.6?0xd8ff3c:0xffe23a),scroll:0})},
  fire(e,mx,my,mz,d){for(const k of[-1,0,1]){const a=Math.atan2(esPick()-mx,-mz)+k*.2;esFire('linfa',mx,my,mz,{vx:Math.sin(a)*9,vz:Math.cos(a)*9,dmg:d.dmg*.7})}fx.flash(mx,my,mz,0xd8ff3c,.8,.12);fx.spark(mx,my,mz,0xd8ff3c,6,4);SND.bx('spit',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xd8ff3c,1.4,.14);for(let i=0;i<10;i++)FXG.add({x:s.x,y:.8,z:0,vx:rnd(-2.5,2.5),vy:rnd(1,3),vz:rnd(-2,2),g:12,life:.5,s0:.09,s1:.03,c:CC(0xd8ff3c),scroll:0});SND.es('h_goo',s.x,0);if(ok)stApply('visco',1.5)}},
 /* PYROS ------------------------------------------------------------------- */
 masso:{n:'Masso di basalto',d:'Un masso rovente che rotola sulla corsia: travolge e spinge via il rover.',c:0xff6a00,hy:1.6,
  mk(){const g=new THREE.Group(),r=new THREE.Group();g.add(r);P('dode',MS(0x2a1a17),.9,.86,.9,0,0,0,r);P('box',GL(0xff6a00),.94,.06,.08,0,0,0,r);P('box',GL(0xff6a00),.08,.06,.94,0,.1,0,r).rotation.y=.6;P('ico',GL(0xffb000),.2,.2,.2,.3,.25,.2,r);
   g.userData.h=P('ico',ADK(0xff6a00,.3),1,1,1,0,0,0,g);g.userData.r=r;return g},
  init(s){s.y=.45},
  an(s,dt){s.m.userData.r.rotation.x+=dt*Math.hypot(s.vx,s.vz)/.45},
  tr(s,dt){if(Math.random()<dt*esRate(16))FXG.add({x:s.x+rnd(-.3,.3),y:.08,z:s.z-.3,vx:0,vy:rnd(.5,1.5),vz:0,life:.5,s0:.08,s1:0,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:1});if(Math.random()<dt*esRate(10))fx.smoke(s.x,.1,s.z-.3,PL.dust,1,.35,{scroll:1})},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(e.x,e.z+.6,esPick(),7.6);esFire('masso',e.x,.45,e.z+.6,{vx,vz,dmg:d.dmg*.85});fx.smoke(e.x,.2,e.z+.6,0x4a3a3a,4,.6);shake(.04);SND.es('masso',e.x,e.z)},
  hit(s,ok){explode(s.x,.5,0,0xff6a00,.5);fx.debris(s.x,.5,0,[0x2a1a17,0x4a3a3a,0xff6a00],10,6,.16);shake(.18);if(ok)esKnock(s.x,1.5)}},
 lapillo:{n:'Lapillo',d:'Un getto di lava sparato in alto che ricade sulla corsia del rover: chi resta sotto prende fuoco.',c:0xff6a00,lobT:1,
  mk(){const g=new THREE.Group();P('dode',GL(0xff6a00),.38,.38,.38,0,0,0,g);P('ico',GL(0xfff07a),.2,.2,.2,0,0,.05,g);P('dode',MS(0x2a1a17),.26,.26,.26,-.12,.1,-.1,g);esRim(g,.56);g.userData.h=P('ico',ADK(0xff6a00,.35),.68,.68,.68,0,0,0,g);return g},
  an(s,dt){s.m.rotation.y+=dt*6},
  tr(s,dt){if(Math.random()<dt*esRate(26))FXG.add({x:s.x+rnd(-.1,.1),y:s.y,z:s.z,vx:rnd(-.3,.3),vy:-.5,vz:0,life:.35,s0:.12,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:0});if(Math.random()<dt*esRate(8))fx.smoke(s.x,s.y,s.z,0x3a3030,1,.3,{vy:.3,life:.6,scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('lapillo',mx,my,mz,{dmg:d.dmg*.9});esLob(s,esPick(),0,1.15,4.6);fx.flash(mx,my,mz,0xff6a00,1.1,.15);for(let i=0;i<8;i++)FXG.add({x:mx,y:my,z:mz,vx:rnd(-1,1),vy:rnd(4,7),vz:rnd(-1,1),g:12,life:.6,s0:.1,s1:0,c:CC(0xffb000),scroll:1});fx.smoke(mx,my,mz,0x3a3030,3,.6);SND.es('lapillo',mx,mz)},
  land(s,hit){fx.fire(s.x,.3,s.z,.7);fx.flash(s.x,.3,s.z,0xff6a00,2,.2);fx.spark(s.x,.3,s.z,0xffb000,10,5);fx.decal(s.x,s.z,.7,2.5);SND.es('h_lava',s.x,s.z);if(hit)stApply('fuoco',2.2,{dps:s.dmg*.2})}},
 cenere:{n:'Bomba di cenere',d:'Una sacca di cenere ardente lanciata ad arco: la nube toglie la vista e scotta.',c:0xc8b8a8,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('dode',MS(0x4a3a3a),.5,.5,.5,0,0,0,g);P('ico',GL(0xff6a00),.12,.12,.12,.18,.1,.12,g);P('ico',GL(0xffb000),.1,.1,.1,-.15,-.12,.14,g);g.userData.h=P('ico',ADDM(0xff6a00),.55,.55,.55,0,0,0,g);return g},
  an(s,dt){s.m.rotation.x+=dt*4},
  tr(s,dt){if(Math.random()<dt*esRate(20))fx.smoke(s.x,s.y,s.z,0x6a5a50,1,.35,{vy:.2,life:.8,scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('cenere',e.x,my,e.z+.3,{dmg:d.dmg*.55});esLob(s,esPick(),esLand(),1.2,2);fx.smoke(e.x,my,e.z+.3,0x6a5a50,3,.5);SND.es('cenere',e.x,e.z)},
  land(s,hit){fx.flash(s.x,.4,s.z,0xff6a00,1.6,.16);fx.smoke(s.x,.4,s.z,0x5a4a40,8,1.2,{scroll:1});SND.es('h_ash',s.x,s.z);if(hit)stApply('cenere',1.8);esZone('cenere',s.x,s.z,1.1,3,s.dmg)}},
 meteora:{n:'Meteora di magma',d:'Il golem scaglia un macigno di magma: all’impatto un’onda d’urto larga quasi tre corsie e fuoco a terra.',c:0xff6a00,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('dode',MS(0x2a1a17),1,.95,1,0,0,0,g);P('box',GL(0xff6a00),1.04,.08,.1,0,0,0,g);P('box',GL(0xff6a00),.1,.08,1.04,0,.12,0,g).rotation.y=.8;P('ico',GL(0xfff07a),.3,.3,.3,.25,.3,.25,g);esRim(g,1.25);
   g.userData.h=P('ico',ADK(0xff6a00,.3),1.35,1.35,1.35,0,0,0,g);return g},
  an(s,dt){s.m.rotation.x+=dt*3;s.m.rotation.y+=dt*2},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.fire(s.x+rnd(-.2,.2),s.y,s.z,.5);if(Math.random()<dt*esRate(12))fx.smoke(s.x,s.y+.3,s.z,0x2a2020,1,.5,{vy:.5,life:.8,scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('meteora',e.x,my,e.z+.7,{dmg:d.dmg});esLob(s,esPick(),0,1.35,3.4);fx.flash(e.x,my,e.z+.7,0xff9a2f,1.2,.15);fx.smoke(e.x,my,e.z+.7,0x4a4d55,4,.6);SND.es('meteora',e.x,e.z)},
  hw:1.35,
  land(s,hit){explode(s.x,.5,s.z,0xff6a00,1.1);fx.ring(s.x,.08,s.z,0xff6a00,2.8,.4);fx.ring(s.x,.08,s.z,0xffb000,1.8,.3);fx.debris(s.x,.4,s.z,[0x2a1a17,0x4a3a3a,0xff6a00],14,7,.18);fx.decal(s.x,s.z,1.5,4);shake(.4);SND.es('h_quake',s.x,s.z);if(hit)stApply('fuoco',2.2,{dps:s.dmg*.18});esZone('lava',s.x,s.z,.75,1.9,s.dmg*.7)}},
 /* UMBRA ------------------------------------------------------------------- */
 gravita:{n:'Sfera gravitazionale',d:'Una sfera di vuoto lenta che segue il rover e lo attira verso di sé: se tocca, cala il buio.',c:0xa020ff,hw:.75,
  mk(){const g=new THREE.Group();P('sph',MS(0x100620),.52,.52,.52,0,0,0,g);P('ico',GL(0xff7ae0),.14,.14,.14,0,0,.2,g);const a=P('tor',GL(0xa020ff),1.05,1.05,1.05,0,0,0,g),b=P('tor',GL(0xff7ae0),.8,.8,.8,0,0,0,g);a.rotation.x=1.2;b.rotation.y=1.1;
   g.userData.a=a;g.userData.b=b;g.userData.h=P('ico',ADK(0xa020ff,.35),.85,.85,.85,0,0,0,g);return g},
  an(s,dt){const u=s.m.userData;u.a.rotation.z+=dt*3;u.b.rotation.x+=dt*4},
  mv(s,dt){s.vx=damp(s.vx,clamp((R.x-s.x)*1.4,-1.3,1.3),3,dt);
   if(!dying&&s.z>-8.5&&s.z<.5){const dx=s.x-R.x;if(Math.abs(dx)>.15&&Math.abs(dx)<3.6){const p=Math.sign(dx)*1.5*dt*(1-Math.abs(dx)/4);R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}},
  tr(s,dt){if(Math.random()<dt*esRate(16)){const a=rnd(0,6.28),r=rnd(.8,1.2);FXG.add({x:s.x+Math.cos(a)*r,y:s.y+rnd(-.4,.4),z:s.z+Math.sin(a)*r,vx:-Math.cos(a)*3,vy:0,vz:-Math.sin(a)*3+s.vz,life:.3,s0:.06,s1:0,c:CC(Math.random()<.5?0xa020ff:0xff7ae0),scroll:0})}},
  fire(e,mx,my,mz,d){esFire('gravita',mx,my,mz,{vx:0,vz:5.6,dmg:d.dmg*.75});fx.portal(mx,my,mz,0xa020ff,.4);SND.es('gravita',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xa020ff,1.4,.18);fx.portal(s.x,.9,0,0xa020ff,.35);SND.es('h_void',s.x,0);if(ok)stApply('buio',1.8)}},
 rifrazione:{n:'Raggio rifratto',d:'Un cristallo che rimbalza sul bordo della pista e torna sul rover da un’angolazione inattesa.',c:0xff7ae0,
  mk(){const g=new THREE.Group();P('oct',GL(0xff7ae0),.22,.22,.5,0,0,.04,g);P('oct',GL(0xffffff),.09,.09,.32,0,0,.1,g);P('oct',MS(0x2a0a5a),.24,.24,.18,0,0,-.2,g);g.userData.h=P('oct',ADK(0xff7ae0,.32),.36,.36,.8,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.rotation.z+=dt*10},
  mv(s){const W=XMAX+.35;if(s.b<2&&Math.abs(s.x)>W){s.x=Math.sign(s.x)*W*2-s.x;s.vx=-s.vx;s.b=(s.b||0)+1;s.m.rotation.y=Math.atan2(s.vx,s.vz);fx.flash(s.x,s.y,s.z,0xffffff,.9,.1);fx.spark(s.x,s.y,s.z,0xff7ae0,6,4,{scroll:0});SND.es('ricochet',s.x,s.z)}},
  tr(s,dt){if(Math.random()<dt*esRate(24))fx.glow(s.x,s.y,s.z,[0xff7ae0,0x9ff3ff,0xffffff][(s.t*20|0)%3],.09,.22,{scroll:0})},
  fire(e,mx,my,mz,d){/* mira al riflesso del rover nel bordo piu' vicino: dopo il rimbalzo arriva sulla sua corsia */
   const W=XMAX+.35,sd=R.x===0?(Math.random()<.5?-1:1):Math.sign(R.x),xm=sd*W*2-esPick(),[vx,vz]=esAim(mx,mz,xm,12);esFire('rifrazione',mx,my,mz,{vx,vz,dmg:d.dmg*.65,b:0});fx.flash(mx,my,mz,0xff7ae0,.8,.12);SND.es('rifrazione',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xffffff,1.6,.14);fx.debris(s.x,.8,0,[0xff7ae0,0xffffff,0x9ff3ff],7,5,.08);SND.es('h_crystal',s.x,0);if(ok)stApply('abbaglio',1.1)}},
 ombra:{n:'Bomba d’ombra',d:'Un nodo d’ombra sganciato dall’alto: apre una crepa nel vuoto che risucchia energia dalle armi.',c:0xa020ff,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('sph',MS(0x100620),.48,.48,.48,0,0,0,g);for(let i=0;i<4;i++){const a=i*1.57;P('cone',GL(0xa020ff),.13,.34,.13,Math.sin(a)*.25,0,Math.cos(a)*.25,g).rotation.set(Math.cos(a)*1.57,0,-Math.sin(a)*1.57)}
   const r=P('tor',GL(0xff7ae0),.8,.8,.8,0,0,0,g);r.rotation.x=Math.PI/2;g.userData.h=P('ico',ADK(0xa020ff,.35),.72,.72,.72,0,0,0,g);return g},
  an(s,dt){s.m.rotation.y+=dt*5},
  tr(s,dt){if(Math.random()<dt*esRate(14))FXS.add({x:s.x,y:s.y,z:s.z,vx:0,vy:.3,vz:0,drag:1,life:.6,s0:.08,s1:.25,ease:E.bell,vr:2,c:CC(0x3a1060),scroll:0})},
  fire(e,mx,my,mz,d){const s=esFire('ombra',e.x,my,e.z+.3,{dmg:d.dmg*.7});esLob(s,esPick(),esLand(),1.2,1.8);fx.portal(e.x,my,e.z+.3,0xa020ff,.3);SND.es('ombra',e.x,e.z)},
  land(s,hit){fx.flash(s.x,.3,s.z,0xa020ff,2,.2);fx.portal(s.x,.4,s.z,0xa020ff,.5);SND.es('h_void',s.x,s.z);if(hit)stApply('risucchio',1.6,{ammo:5});esZone('vuoto',s.x,s.z,.95,2.8,s.dmg)}},
 lamento:{n:'Lamento spettrale',d:'Un’anima che avanza serpeggiando e svanisce a tratti: chi viene toccato si intorpidisce.',c:0xff7ae0,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('sph',GL(0xffd0f4),.36,.36,.36,0,.04,0,c);P('sph',BLKM(),.09,.11,.06,-.075,.08,.16,c);P('sph',BLKM(),.09,.11,.06,.075,.08,.16,c);
   const t=P('cone',ADK(0xff7ae0,.5),.3,.6,.3,0,0,-.38,g);t.rotation.x=-Math.PI/2;g.userData.h=P('sph',ADK(0xff00d8,.3),.52,.52,.6,0,0,0,g);g.userData.c=c;return g},
  init(s){s.x0=s.x;s.ph=rnd(0,6.28)},
  mv(s,dt){s.x0+=s.vx*dt;s.x=s.x0+Math.sin(s.t*4.2+s.ph)*.95;s.y=s.y0+Math.sin(s.t*6)*.1},
  an(s,dt){s.m.userData.c.visible=Math.sin(s.t*9)>-.55;s.m.rotation.y=Math.cos(s.t*4.2+s.ph)*.6},
  tr(s,dt){if(Math.random()<dt*esRate(14))FXS.add({x:s.x,y:s.y,z:s.z-.3,vx:0,vy:.2,vz:-.3,drag:1,life:.5,s0:.12,s1:0,ease:E.late,vr:2,c:CC(0xff7ae0),scroll:0})},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.8);esFire('lamento',mx,my,mz,{vx,vz,dmg:d.dmg*.7,y0:my});fx.portal(mx,my,mz,0xff00d8,.3);SND.es('lamento',mx,mz)},
  hit(s,ok){fx.flash(s.x,.8,0,0xff7ae0,1.8,.18);fx.portal(s.x,.9,0,0xff00d8,.3);SND.es('h_ghost',s.x,0);if(ok)stApply('torpore',1.6)}},
 /* BOSS (raffiche: vel. e danno li decide l'attacco) ------------------------- */
 pungiglione:{n:'Pungiglione',d:'Raffiche di pungiglioni avvelenati.',c:0xffb000,
  mk(){const g=new THREE.Group();P('cone',GL(0xffb000),.17,.42,.17,0,0,.12,g).rotation.x=Math.PI/2;P('cyl',MS(0x2b2522),.15,.36,.15,0,0,-.2,g).rotation.x=Math.PI/2;P('sph',GL(0x8ad62a),.13,.13,.13,0,0,.36,g);g.userData.h=P('oct',ADK(0xff6a00,.3),.3,.3,.75,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){if(Math.random()<dt*esRate(10))FXG.add({x:s.x,y:s.y-.05,z:s.z-.2,vx:0,vy:0,vz:0,g:8,life:.35,s0:.05,s1:0,c:CC(0x8ad62a),scroll:0})},
  hit(s,ok){fx.flash(s.x,.8,0,0xffb000,1.3,.12);fx.spark(s.x,.8,0,0x8ad62a,6,4);SND.es('h_prick',s.x,0);if(ok)stApply('veleno',2.6,{dps:s.dmg*.14})}},
 grandine:{n:'Grandine',d:'Raffiche di chicchi di ghiaccio grossi come pugni.',c:0x9ff3ff,
  mk(){const g=new THREE.Group();P('oct',MS(0x9fc8e8),.38,.32,.38,0,0,0,g);P('ico',GL(0xffffff),.18,.18,.18,.08,.08,.08,g);esRim(g,.5);g.userData.h=P('ico',ADK(0x9ff3ff,.3),.55,.55,.55,0,0,0,g);return g},
  an(s,dt){s.m.rotation.x+=dt*7;s.m.rotation.y+=dt*5},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.glow(s.x,s.y,s.z-.2,0xdff6ff,.07,.18,{scroll:0})},
  hit(s,ok){ES.zanna.hit(s,ok)}},
 sporamadre:{n:'Spora madre',d:'Raffiche di spore acide che corrodono le munizioni.',c:0xff3cac,
  mk(){const g=new THREE.Group();P('sph',GL(0xff3cac),.34,.34,.34,0,0,0,g);for(let i=0;i<4;i++){const a=i*1.57;P('sph',GL(0xd8ff3c),.1,.1,.1,Math.sin(a)*.15,Math.cos(a)*.15,.1,g)}esRim(g,.52);g.userData.h=P('sph',ADK(0xff3cac,.3),.55,.55,.55,0,0,0,g);return g},
  an(s,dt){const k=1+.1*Math.sin(s.t*12);s.m.scale.setScalar(k);s.m.rotation.z+=dt*3},
  tr(s,dt){if(Math.random()<dt*esRate(10))FXG.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:.4,vz:0,life:.4,s0:.04,s1:.1,ease:E.bell,c:CC(0xd8ff3c),scroll:0})},
  hit(s,ok){fx.flash(s.x,.8,0,0xff3cac,1.4,.14);for(let i=0;i<8;i++)FXG.add({x:s.x,y:.8,z:0,vx:rnd(-2,2),vy:rnd(1,3),vz:rnd(-2,2),drag:2,life:.6,s0:.05,s1:.12,ease:E.bell,c:CC(0xd8ff3c),scroll:0});SND.es('h_acid',s.x,0);if(ok)stApply('acido',1.4,{ammo:3})}},
 fuocodrago:{n:'Palla di fuoco',d:'Raffiche di palle di fuoco che esplodono e incendiano.',c:0xff6a00,ex:1,
  mk(){const g=new THREE.Group();P('sph',GL(0xfff07a),.3,.3,.3,0,0,0,g);P('ico',GL(0xff6a00),.46,.46,.46,0,0,-.05,g);esRim(g,.6);g.userData.h=P('ico',ADK(0xff6a00,.4),.8,.8,1,0,0,-.1,g);return g},
  an(s,dt){s.m.rotation.x+=dt*8;s.m.rotation.z+=dt*6},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.fire(s.x,s.y,s.z-.2,.32);if(Math.random()<dt*esRate(8))fx.smoke(s.x,s.y,s.z-.3,0x3a3030,1,.3,{vy:.5,life:.5,scroll:0})},
  hit(s,ok){if(ok)stApply('fuoco',1.8,{dps:s.dmg*.16})}},
 frammento:{n:'Frammento del vuoto',d:'Raffiche di schegge del vuoto che inseguono il rover e spengono la vista.',c:0xff00d8,
  mk(){const g=new THREE.Group();P('oct',MS(0x2a0a5a),.26,.26,.52,0,0,0,g);P('oct',GL(0xff00d8),.11,.11,.58,0,0,0,g);g.userData.h=P('oct',ADK(0xa020ff,.3),.38,.38,.8,0,0,0,g);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  mv(s,dt){if(s.z<-4)s.vx=damp(s.vx,clamp((R.x-s.x)*1.2,-2.2,2.2),1.2,dt);s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.rotation.z+=dt*9},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.glow(s.x,s.y,s.z-.3,0xa020ff,.08,.2,{scroll:0})},
  hit(s,ok){ES.gravita.hit(s,ok)}},
};
/* raffiche dei boss: il proiettile del boss se ce l'ha, altrimenti il colpo generico */
function bsShot(d,x,y,z,vx,vz,dmg,ex){if(d.sk&&ES[d.sk]){const s=esFire(d.sk,x,y,z,{vx,vz,dmg});if(!ES[d.sk].ex)s.ex=0;return s}return eShot(x,y,z,vx,vz,dmg,ex,d.ek)}
/* spinta laterale (bullone, masso): via dal punto d'impatto, dentro la pista; se il dito trascina si sposta anche il suo riferimento */
function esKnock(x,p){const sd=Math.abs(R.x-x)>.05?Math.sign(R.x-x):(R.x>0?-1:1);let nx=clamp(R.tx+sd*p,-XMAX,XMAX);if(nx===R.tx)nx=clamp(R.tx-sd*p,-XMAX,XMAX);const dd=nx-R.tx;R.tx=nx;if(dragId!=null)srx+=dd;R.x+=dd*.35;
 fx.smoke(R.x,.15,0,PL.dust,3,.5,{scroll:1});SND.es('knock',R.x,0);if(SND.tread)SND.tread()}
/* coda di azioni a tempo (raffiche, laser): svuotata a ogni pulizia del mondo */
const EQ=[];function esQ(t,f){EQ.push({t,f})}
function esQTick(dt){for(let i=EQ.length-1;i>=0;i--){const q=EQ[i];q.t-=dt;if(q.t<=0){EQ.splice(i,1);q.f()}}}
/* laser di puntamento (Vedetta): segue la bocca dell'arma, punta la corsia del rover, poi blocca il bersaglio e spara */
const ELZ=[];
function esLaser(e,mx,my,mz,T,col,done){const m=get('xlaser',()=>{const g=new THREE.Group();P('box',ADDM(0xff2a2a),.05,.05,1,0,0,.5,g);g.userData.h=P('box',ADDM(0xff6a5a),.14,.02,1,0,0,.5,g);return g});
 ELZ.push({e,m,t:0,T,my,done,tx:R.x})}
function esLaserTick(dt){for(let i=ELZ.length-1;i>=0;i--){const L=ELZ[i],e=L.e;L.t+=dt;
  if(e.dead||dying){put('xlaser',L.m);ELZ.splice(i,1);continue}
  const lock=L.t>L.T*.7;if(!lock)L.tx=R.x;const mz=e.r.mz||.6,ox=e.x+Math.sin(e.yaw)*mz,oz=e.z+Math.cos(e.yaw)*mz,dx=L.tx-ox,dz=-oz,len=Math.hypot(dx,dz);
  L.m.position.set(ox,L.my,oz);L.m.rotation.set(0,Math.atan2(dx,dz),0);const w=lock?(Math.sin(L.t*60)>0?1.8:.6):1;L.m.scale.set(w,w,len);
  if(L.t>=L.T){put('xlaser',L.m);ELZ.splice(i,1);L.done(L.tx)}}}
/* zone a terra lasciate dai colpi a parabola: scorrono col terreno, il cerchio rosso ne segna il bordo */
const ZN={
 lava:{st:'fuoco',sd:2,dps:.32,o:d=>({dps:d*.16}),c:0xff6a00,
  mk(){const g=new THREE.Group();P('cyl',MS(0x2a1a17),2,.04,2,0,.02,0,g);P('cyl',GL(0xff6a00),1.6,.05,1.6,0,.03,0,g);P('cyl',GL(0xffb000),.7,.06,.7,.15,.04,-.1,g);g.userData.b=[0,1,2].map(i=>P('sph',GL(0xfff07a),.16,.16,.16,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{const u=(z.t*1.3+i*.37)%1;b.position.set(Math.sin(i*2.2)*.45,.05+u*.15,Math.cos(i*2.2)*.4);b.scale.setScalar(.16*Math.sin(u*Math.PI)+.01)});
   if(Math.random()<dt*esRate(6))fx.smoke(z.x+rnd(-.4,.4),.2,z.z+rnd(-.4,.4),0x3a3030,1,.4,{scroll:1})}},
 acido:{st:'acido',sd:1,dps:.12,o:()=>({amm:4}),c:0xd8ff3c,
  mk(){const g=new THREE.Group();P('cyl',GL(0x8ad62a),2,.04,2,0,.02,0,g);P('cyl',GL(0xd8ff3c),1.3,.05,1.3,-.1,.03,.05,g);g.userData.b=[0,1,2,3].map(i=>P('sph',GL(0xffffff),.12,.12,.12,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{const u=(z.t*1.8+i*.29)%1;b.position.set(Math.sin(i*1.7)*.5,.05+u*.1,Math.cos(i*1.7)*.45);b.scale.setScalar(.13*Math.sin(u*Math.PI)+.01)});
   if(Math.random()<dt*esRate(5))fx.smoke(z.x+rnd(-.4,.4),.15,z.z+rnd(-.4,.4),0x8a9a4a,1,.35,{scroll:1})}},
 cenere:{st:'cenere',sd:1.4,dps:.1,o:()=>({}),c:0xc8b8a8,
  mk(){const g=new THREE.Group();P('cyl',MS(0x3a3430),2,.03,2,0,.015,0,g);g.userData.b=[0,1,2,3,4].map(i=>P('ico',GL(0xff6a00),.08,.08,.08,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{b.position.set(Math.sin(i*1.3+z.t*.3)*.6,.05,Math.cos(i*1.9)*.55);b.visible=Math.sin(z.t*5+i*2)>-.3});
   if(Math.random()<dt*esRate(14))FXS.add({x:z.x+rnd(-.8,.8),y:rnd(.2,1.4),z:z.z+rnd(-.8,.8),vx:rnd(-.3,.3),vy:rnd(.1,.4),vz:0,drag:1,life:rnd(1,1.6),s0:.3,s1:.8,ease:E.bell,vr:1,c:CC(Math.random()<.5?0x5a4a40:0x3a3430),scroll:1})}},
 vuoto:{st:'risucchio',sd:1.2,dps:.1,o:()=>({amm:4}),c:0xa020ff,
  mk(){const g=new THREE.Group();P('cyl',MS(0x100620),2,.04,2,0,.02,0,g);const r=P('tor',ADDM(0xa020ff),1.9,1.9,1.9,0,.05,0,g);r.rotation.x=Math.PI/2;const r2=P('tor',ADDM(0xff7ae0),1.2,1.2,1.2,0,.06,0,g);r2.rotation.x=Math.PI/2;g.userData.r=[r,r2];return g},
  an(z,dt){z.m.userData.r[0].rotation.z+=dt*1.5;z.m.userData.r[1].rotation.z-=dt*2.4;
   if(Math.random()<dt*esRate(12)){const a=rnd(0,6.28);FXG.add({x:z.x+Math.cos(a)*.9,y:.1,z:z.z+Math.sin(a)*.9,vx:-Math.cos(a)*1.2,vy:rnd(.8,1.6),vz:-Math.sin(a)*1.2,life:.6,s0:.07,s1:0,c:CC(Math.random()<.5?0xa020ff:0xff7ae0),scroll:1})}}},
};
const EZ=[];
function esZone(k,x,z,r,life,dmg){const def=ZN[k],m=get('z'+k,def.mk);m.position.set(x,.01,z);m.scale.setScalar(.01);EZ.push({k,def,m,x,z,r,life,t:0,dmg,in:0})}
function esZoneTick(dt){for(let i=EZ.length-1;i>=0;i--){const z=EZ[i],def=z.def;z.t+=dt;z.z+=S*dt;
  const u=z.t/z.life,k=u<.12?E.outB(u/.12):u>.82?1-(u-.82)/.18:1;z.m.position.set(z.x,.01,z.z);z.m.scale.setScalar(Math.max(.01,z.r*k));def.an(z,dt);
  const ins=!dying&&state==='play'&&k>.5&&Math.abs(z.x-R.x)<z.r*.82&&Math.abs(z.z)<z.r*.75;
  if(ins){if(!z.in){z.in=1;SND.es('zone',R.x,0)}stApply(def.st,def.sd,def.o(z.dmg));hurtDot(z.dmg*def.dps*dt,def.c)}else z.in=0;
  if(u>=1||z.z>4){put('z'+z.k,z.m);EZ.splice(i,1)}}}
function esClear(){for(const z of EZ)put('z'+z.k,z.m);EZ.length=0;for(const L of ELZ)put('xlaser',L.m);ELZ.length=0;EQ.length=0}
/* passo di un colpo dedicato: movimento, animazione, scia, impatto; true = da togliere */
function esStep(s,dt){const f=s.def;s.t+=dt;
 if(s.lob){const u=Math.min(1,s.t/s.T);s.x=lerp(s.x0,s.tx,u);s.z=lerp(s.z0,s.tz,u);s.y=lerp(s.y0,.3,u)+s.h*4*u*(1-u);
  s.m.position.set(s.x,s.y,s.z);s.m.userData.h.scale.setScalar(1+.18*Math.sin(T*24));if(f.an)f.an(s,dt);if(f.tr)f.tr(s,dt);
  if(u>=1){const hit=!dying&&Math.abs(s.x-R.x)<(f.hw||.9)&&Math.abs(s.z)<.9;let ok=false;
   if(hit){if(passive('velo')&&Math.random()<.3)esReflect(s);else ok=hurt(s.dmg,!!s.ex)>0}f.land(s,ok);return true}
  return false}
 if(f.mv)f.mv(s,dt);if(s.dead)return true;const pz=s.z;s.x+=s.vx*dt;s.z+=s.vz*dt;
 s.m.position.set(s.x,s.y,s.z);s.m.userData.h.scale.setScalar(1+.2*Math.sin(T*28+s.x));if(f.an)f.an(s,dt);if(f.tr)f.tr(s,dt);
 if(pz<.6&&s.z>=.6&&!dying&&Math.abs(s.x-R.x)>=.6&&Math.abs(s.x-R.x)<2)SND.whizz(s.x,s.ex);
 if(!dying&&Math.abs(s.z)<.6&&Math.abs(s.x-R.x)<(f.hw||.6)&&(f.hy==null||s.y<f.hy)){
  if(passive('velo')&&Math.random()<.3)esReflect(s);
  else{const ok=hurt(s.dmg,!!s.ex)>0;if(s.ex)explode(s.x,.6,0,f.c,.6);f.hit(s,ok)}return true}
 return s.z>6||Math.abs(s.x)>9}
function esReflect(s){addShot('b',0xc6a8ff,s.x,.7,-1,0,-26,s.dmg*2,null);fx.flash(s.x,.7,-.3,0xc6a8ff,1.3,.2);fx.spark(s.x,.7,-.3,0xc6a8ff,8,5);SND.reflect();HAPT.parry()}