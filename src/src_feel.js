//@@DATA
/* COLPI CHE PESANO E BIVI DELLE ARMI (5.2.0, richieste utente: "nessuna arma mi da' la potenza del colpo", "una sorta di skill tree"). Per ora Blaster e Fulmine.
   WFK: due scelte a Lv.5 e due a Lv.10; la scelta sta in SV.weapons[id].b = {5:0|1,10:0|1} e dura quanto l'arma. n nome, d cosa cambia (devono cambiare il gesto, non i numeri) */
const WFK={
 blaster:{5:[{n:['Rimbalzo','Ricochet'],d:['I colpi a segno saltano sul nemico più vicino','Hits jump to the nearest enemy'],ic:'M4 18 10 8l4 6 6-10'},
             {n:['Colpo carico','Charged shot'],d:['Resta nella stessa corsia: parte un colpo che trapassa tutto','Stay in the same lane: you fire a shot that pierces everything'],ic:'M3 12h9M12 6l8 6-8 6z'}],
          10:[{n:['Sciame','Swarm'],d:['Ogni nemico distrutto libera tre dardi che inseguono','Every kill releases three homing darts'],ic:'M12 4v5M5 18l4-4M19 18l-4-4'},
             {n:['Martello','Hammer'],d:['Un colpo ogni otto esplode','One shot in eight explodes'],ic:'M5 5h14v6H5zM12 11v9'}]},
 fulmine:{5:[{n:['Catena lunga','Long chain'],d:['La scarica salta più lontano e più volte: raggruppali','The bolt jumps farther and more often: bunch them up'],ic:'M4 6l5 4-3 3 6 3-2 4M14 5l5 5-4 2 5 6'},
             {n:['Paletto','Lightning rod'],d:['Dove colpisce resta un paletto che fulmina chi gli sta vicino','Leaves a rod where it strikes: it zaps anyone nearby'],ic:'M12 3v18M7 21h10M8 7l8 0'}],
          10:[{n:['Fronte','Storm front'],d:['Una scarica ogni tre prende anche le corsie accanto','One bolt in three also hits the lanes beside you'],ic:'M5 4v16M12 3v18M19 4v16'},
             {n:['Sovraccarico','Overload'],d:['Chi muore fulminato esplode e fulmina i vicini','Enemies killed by lightning burst and shock their neighbours'],ic:'M13 2 6 13h5l-2 9 8-12h-5z'}]}};
/* quanto spinge un colpo a segno (metri al secondo), quanto ferma il nemico (secondi), schegge */
const WHT={blaster:{k:1.5,c:1},fulmine:{k:2.4,s:.17,c:2}};
//@@CODE
const FL={q:[],ln:-1,lt:0,ch:0,n:0,nf:0,sw:0,dk:0,fxn:0,rod:[],cg:null};
const wfk=(id,l,i)=>{const w=SV.weapons[id];return !!(w&&w.lvl>=l&&w.b&&w.b[l]===i)};
const wfkNext=id=>{const w=SV.weapons[id];if(!WFK[id]||!w)return 0;for(const l of[5,10])if(w.lvl>=l&&!(w.b&&w.b[l]!=null))return l;return 0};
const wfkList=id=>{const w=SV.weapons[id];return w&&w.b&&WFK[id]?[5,10].filter(l=>w.b[l]!=null&&w.lvl>=l).map(l=>wfkO(id,l,w.b[l])):[]};
const flRm=e=>e.d.boss||e.d.crate||e.d.fo||e.d.mid||e.d.nuc;
function flAt(t,f){FL.q.push({t,f})}
/* ---- a segno: spinta, fermo, schegge dalla parte del rover, stella d'impatto. Al massimo 7 effetti per fotogramma ---- */
function flHit(e,dmg,wid,hx){const W=WHT[wid];if(!W)return;if(GCH[wid]&&wfkG(wid))gnChill(e,wid);if(GRU[wid]&&wfkR(wid))ruHit(e,wid);
 if(!flRm(e)){const m=Math.max(.45,e.d.r||.5);e.kb=Math.min(7,(e.kb||0)+W.k*(1+Math.min(1.4,dmg/Math.max(1,e.hp0||e.d.hp||30)))/m*.6);if(W.s)e.stn=Math.max(e.stn||0,W.s)}
 if(++FL.fxn>7||e.z<-34)return;const x=hx!=null?hx:e.x,y=e.y+.35,z=e.z+(e.d.r||.5)*.7;
 if(GIM[wid])GIM[wid](e,x,y,z);else SG.cross(x,y,z,0xffffff,.5,.085,.07,1);if(!W.c)return;
 const c=e.d.acc!=null?e.d.acc:e.d.col;for(let i=0;i<W.c+1;i++)FXD.add({x,y,z,vx:rnd(-3,3),vy:rnd(1.5,4),vz:rnd(1.5,5),g:16,life:rnd(.35,.6),s0:rnd(.05,.09),s1:0,ease:E.late,vr:rnd(-14,14),c:CC(i?e.d.col:c),scroll:1,bounce:1,floor:.03,sq:[1,.5,1.4]})}
/* nel ciclo dei nemici, dopo il movimento: la spinta rallenta da sola, chi e' fulminato trema sul posto */
function flMove(e,dt,z0){if(e.stn>0){e.stn-=dt;e.z=lerp(z0,e.z,.12);e.zx=rnd(-.05,.05);if(Math.random()<dt*22)SG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(0,.9),z:e.z+.3,vx:rnd(-2,2),vy:rnd(-1,2),vz:0,life:.12,s0:.09,s1:0,c:CC(0xfff07a),k:.9,scroll:1})}else e.zx=0;
 if(e.kb>0){e.z-=e.kb*dt;e.kb=Math.max(0,e.kb-20*dt)}}
/* ---- partenza: contraccolpo, fiammata a stella, camera che scatta indietro ---- */
const FLP=new V3();
function flMuz(x,col,k){FLP.set(x,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);SG.cross(FLP.x,FLP.y,FLP.z-.1,col,.55*k,.1*k,.06,1);SG.flash(FLP.x,FLP.y,FLP.z-.15,0xffffff,.42*k,.05);
 if(k>1)fx.smoke(FLP.x,FLP.y,FLP.z-.1,0xcfd5dc,2,.22,{scroll:0});R.rc.v+=3.5*k;fovKick=Math.max(fovKick,.35*k)}
/* BLASTER. Portata 35 m (prima 61): i nemici muoiono dove si vedono */
function flBlaster(o){const {x,y,z,bs,cm}=o,L=bs.L,W=WEAPONS.blaster,bars=R.wm&&R.wm.children[0]&&R.wm.children[0].userData.barrels;let sd=0;
 if(L>=5){sd=R.bside=(R.bside||1)*-1;if(bars&&bars.length>1)bars[sd<0?0:1].userData.k=1}else if(bars&&bars[0])bars[0].userData.k=1;
 const ox=x+sd*.13,dmg=bs.dmg*cm;wearW('blaster',W.wear*(sd?.7:1));
 if(wfk('blaster',5,1)&&FL.ch>=1){/* colpo carico: lancia piena che trapassa */FL.ch=0;FL.lt=0;const s=addShot('p',W.col,x,y,z-.5,0,-40,dmg*6,'blaster',{hit:new Set(),pierce:1,life:.95});s.m.scale.set(1.5,1.5,1.25);
  fx.beam(x,y,z,-36,W.col,.4,.16);flMuz(0,W.col,2.6);fx.ring(x,.05,-1,W.col,1.6,.25);shake(.16);fovKick=3;hitstop=Math.max(hitstop,.03);PP.ca=Math.max(PP.ca,.25);SND.shot('blasterC',x,L);HAPT.play([18],2);return bs.rate*2.2}
 const cr=L>=10&&Math.random()<.15,hm=wfk('blaster',10,1)&&++FL.n%8===0,k=dmg*(cr?2:1);
 if(hm){/* martello: ogni ottavo colpo esplode */const s=addShot('p',0xffc23d,ox,y,z,0,-30,dmg*2.4,'blaster',{ex:2.1,life:1.15});s.m.scale.set(1.25,1.25,.5);flMuz(sd*.12,0xffc23d,1.7);shake(.07);SND.shot('blasterH',x,L)}
 else{const s=addShot('b',cr?0xffc23d:W.col,ox,y,z,0,-30,k,'blaster',{life:1.17,onHit:flBlHit,cr});s.m.scale.set(1.35,1.35,1.25);if(cr)s.m.scale.setScalar(1.9);flMuz(sd*.12,W.col,cr?1.5:1);SND.shot('blaster',x+sd*.3,L)}
 fx.muzzle(R.bar,sd*.12,0,R.muzZ,W.col,.38);return (bs.rate/(.75+.25*cm))/(sd?1.25:1)}
function flBlHit(s,e){if(s.cr){/* niente scritta: il critico si vede dal colpo dorato e dallo scoppio */fx.flash(s.x,s.y,e.z,0xffffff,1.6,.16);fx.ring(s.x,s.y,e.z,0xfff2b0,1.1,.25);SND.blip()}
 if(!s.bn&&wfk('blaster',5,0)){let b=null,bd=6;for(const q of enemies){if(q===e||q.dead||q.inv||q.d.crate||q.w<.5||q.z>-1)continue;const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<bd){bd=d;b=q}}
  if(b){const dx=b.x-e.x,dz=b.z-e.z,l=Math.hypot(dx,dz)||1;addShot('b',0x9ff3ff,e.x+dx/l*.3,s.y,e.z+dz/l*.3,dx/l*30,dz/l*30,s.dmg*.55,'blaster',{life:.32,bn:1,skip:e,onHit:flBlHit})}}}
/* chi muore per mano di un'arma coi bivi */
function flKill(e,wid){ruKill(e);if(e.frT>0)gnShat(e,0);gnKill(e,wid);if(e.d.crate||e.d.nuc)return;
 if(wid==='blaster'&&wfk('blaster',10,0)&&T-FL.sw>.12){FL.sw=T;const st=wst('blaster');for(let i=0;i<3;i++){const a=(i-1)*1.1+rnd(-.2,.2);addShot('b',0x9ff3ff,e.x,e.y+.5,e.z,Math.sin(a)*9,-Math.cos(a)*9,st.dmg*.7,'blaster',{hom:1,tg:null,life:1.1,skip:e,bn:1}).m.scale.setScalar(.75)}}
 if(wid==='fulmine'&&wfk('fulmine',10,1)&&!e.ov){const d=wst('fulmine').dmg*.7,x=e.x,y=e.y+.5,z=e.z;SG.flash(x,y,z,0xfff07a,2.4,.2);fx.ring(x,.06,z,0xfff07a,3,.3);SND.shot('fulmineS',x,8);
  let n=0;for(const q of enemies){if(q===e||q.dead||q.inv||q.d.crate||n>4)continue;if(Math.hypot(q.x-x,q.z-z)<3.4){n++;q.ov=1;ZAP.bolt(x,y,z,q.x,q.y+.45,q.z,0xfff07a,{w:.07,life:.2,jag:.35,n:10});flAt(.04+n*.03,()=>{if(!q.dead)hitE(q,d,'fulmine');q.ov=0})}}}}
/* FULMINE. La corsia si accende, poi la scarica corre da un nemico all'altro, uno alla volta (si vede e si sente la catena). Portata 33 m */
function flFulmine(o){const lg=wfk('fulmine',5,0),hops=(o.L>=10?7:o.L>=5?5:3)+(lg?3:0),rg=lg?8.5:5.5,fall=lg?.93:.86,X=clamp(o.x,-XMAX,XMAX),y0=(FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld),FLP.y),xm=FLP.x,z0=o.z-.55,ZE=-33,col=o.W.col,sn=PL===PLANETS[1]?.45:1/* sulla neve la luce che si somma sbianca tutto: colonna e alone ridotti */,front=wfk('fulmine',10,0)&&++FL.nf%3===0;
 const run=(X,dmg0,hops,side)=>{const hit=new Set(),ln=[];for(const e of enemies){if(!axOk(e)||e.inv||e.z>z0||e.z<ZE)continue;if(Math.abs(e.x-X)<(e.d.r||.5)+.42)ln.push(e)}ln.sort((a,b)=>b.z-a.z);
  const xa=side?o.x:xm,w=side?.7:1;ZAP.bolt(xa,y0,z0,X,.8,ZE,col,{w:.11*w*(sn<1?.75:1),life:.26,amp:.2,n:40,sc:0});ZAP.bolt(xa,y0,z0,X,.8,ZE,col,{w:.04,life:.34,amp:.55,n:40,sc:0});
  if(sn===1)SG.beam(X,.05,z0-.4,X,.05,ZE,col,.13,.3,.22);if(sn===1)SG.flash(X,.8,ZE,col,2.2*w,.22);
  for(let z=z0-2;z>ZE+2;z-=rnd(2.4,4))SG.add({x:X+rnd(-.25,.25),y:.07,z,vx:rnd(-.9,.9),vy:rnd(1,3),vz:0,g:8,drag:1,life:rnd(.2,.4),s0:rnd(.05,.09),s1:0,c:CC(col),k:.9,scroll:1});
  for(let i=0;i<(side?1:3);i++){const z=rnd(ZE+6,z0-3),y=lerp(y0,.8,(z0-z)/(z0-ZE));ZAP.bolt(X,y,z,X+rnd(-1.5,1.5),y+rnd(-.6,1.2),z+rnd(-1.6,1.6),col,{w:.035,life:.14,jag:.55,n:8,sc:0})}
  let left=hops,dmg=dmg0,t=0;const st=[];
  const strike=(e,i)=>{if(e.dead)return;const ty=e.y+.45;if(sn===1)SG.flash(e.x,ty,e.z,col,1.3,.13);else fx.flash(e.x,ty,e.z,0xffc23d,.9,.14);sgSpark(e.x,ty,e.z,col,6,6);ZAP.bolt(e.x+rnd(-.5,.5),ty+rnd(.3,.8),e.z+rnd(-.4,.4),e.x+rnd(-.5,.5),.05,e.z+rnd(-.4,.4),0xffffff,{w:.03,life:.16,jag:.6,n:6});
   if(o.L>=10)e.slow=Math.max(e.slow||0,.8);hitE(e,i,o.id);if(!side)SND.shot('fulmineS',e.x,st.indexOf(e))};
  for(const e of ln){if(left<=0)break;hit.add(e);const d=dmg,q=e;flAt(t,()=>strike(q,d));dmg*=fall;left--;t+=.028;if(!e.d.crate)st.push(e)}
  if(side)return;
  if(!st.length&&left>0){const q=nearest(X,o.z,-1);if(q&&q.z>-30&&!hit.has(q)){hit.add(q);const bz=Math.min(z0-.5,q.z+1.4),by=lerp(y0,.8,(z0-bz)/(z0-ZE)),d=dmg;ZAP.bolt(X,by,bz,q.x,q.y+.45,q.z,col,{w:.09,life:.24,jag:.3,n:14});flAt(0,()=>strike(q,d));st.push(q);left--;dmg*=fall;t+=.05}}
  if(wfk('fulmine',5,1)&&st.length&&FL.rod.length<2){const e=st[0];FL.rod.push({x:e.x,z:e.z,t:2.6,k:.25,d:dmg0*.42})}
  while(left>0&&st.length){let bs=null,bt=null,bd=rg;for(const e of enemies){if(!axOk(e)||e.inv||hit.has(e)||e.d.crate||e.z>-.6)continue;for(const s of st){const dd=Math.hypot(e.x-s.x,e.z-s.z);if(dd<bd){bd=dd;bs=s;bt=e}}}
   if(!bt)break;hit.add(bt);const a=bs,b=bt,d=dmg;t+=.045;flAt(t,()=>{ZAP.bolt(a.x,a.y+.45,a.z,b.x,b.y+.45,b.z,col,{w:.09,life:.24,jag:.34,n:14});strike(b,d)});st.push(bt);dmg*=fall;left--}
  return st.length};
 const n=run(X,o.st.dmg,hops,0);if(front)for(const s of[-1,1]){const x=X+s*1.75;if(Math.abs(x)<=XMAX+.1)run(x,o.st.dmg*.6,3,1)}
 /* bocca: croce di luce; il mondo si abbassa un istante, cosi' la scarica si legge anche sulla neve (non con RIDUCI LAMPI) */
 flMuz(0,col,front?2.4:1.7);SG.cross(xm,y0,z0,0xffffff,.9,.17,.12,1);if(!SV.lowFl)FL.dk=Math.max(FL.dk,PL===PLANETS[1]?.6:.34);
 lightX(X,1.4,-4,col,2.8);PP.ca=Math.max(PP.ca,.3);shake(front?.16:n?.1:.05);if(n)hitstop=Math.max(hitstop,.022);SND.shot('fulmine',o.x,o.L)}
/* ogni fotogramma di gioco */
function flTick(dt){FL.fxn=0;gnTick(dt);rdTick(dt);ruTick(dt);for(let i=FL.q.length-1;i>=0;i--){const q=FL.q[i];if((q.t-=dt)<=0){FL.q.splice(i,1);q.f()}}
 if(FL.dk>0)FL.dk=Math.max(0,FL.dk-dt*2.6);
 /* colpo carico: conta il tempo nella stessa corsia; un anello di luce si stringe attorno alla bocca */
 const on=SV.sel==='blaster'&&wfk('blaster',5,1),l=LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0);if(l!==FL.ln){if(FL.ln>=0)gnLane(LANES[FL.ln]);FL.ln=l;FL.lt=0;FL.ch=0}
 if(on&&!AR.cin){FL.lt+=dt;const c0=FL.ch;FL.ch=Math.min(1,FL.lt/1.35);if(FL.ch>.15&&FL.ch<1&&Math.random()<dt*34){const a=rnd(0,6.28),r=.55*(1-FL.ch)+.18;FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);SG.add({x:FLP.x+Math.cos(a)*r,y:FLP.y+Math.sin(a)*r,z:FLP.z-.05,vx:-Math.cos(a)*r*5,vy:-Math.sin(a)*r*5,vz:0,life:.18,s0:.07,s1:.02,c:CC(0x37e0ff),k:1,scroll:0})}
  if(c0<1&&FL.ch>=1){SND.shot('blasterR',R.x,1);SG.flash(FLP.x,FLP.y,FLP.z,0x37e0ff,.9,.18)}}
 for(let i=FL.rod.length-1;i>=0;i--){const r=FL.rod[i];r.t-=dt;r.z+=S*dt;r.k-=dt;if(Math.random()<dt*20)SG.add({x:r.x+rnd(-.1,.1),y:rnd(.1,1.3),z:r.z,vx:0,vy:rnd(0,2),vz:0,life:.18,s0:.1,s1:0,c:CC(0xfff07a),k:1,scroll:1});
  if(r.k<=0){r.k=.42;ZAP.bolt(r.x,.03,r.z,r.x+rnd(-.1,.1),1.5,r.z,0xfff07a,{w:.06,life:.3,jag:.12,n:8});let n=0;for(const e of enemies){if(n>2||!axOk(e)||e.inv||e.d.crate)continue;if(Math.hypot(e.x-r.x,e.z-r.z)<3.6){n++;ZAP.bolt(r.x,1.4,r.z,e.x,e.y+.45,e.z,0xfff07a,{w:.06,life:.2,jag:.35,n:10});hitE(e,r.d,'fulmine')}}if(n)SND.shot('fulmineS',r.x,3)}
  if(r.t<=0||r.z>-1.2)FL.rod.splice(i,1)}}
function flClear(){FL.q.length=0;FL.rod.length=0;FL.dk=0;FL.lt=FL.ch=0;gnClear();rdClear();ruClear()}
/* ---- bivio dell'arma: due schede alla fine dell'evoluzione, si tocca quella voluta ---- */
function wfkAsk(id){const l=wfkNext(id);if(!l)return false;/* gelo o ruggine: quattro volte su dieci uno dei due prende il posto di una delle due schede, mai due volte sulla stessa arma */const op=[0,1],xf=wfkFx(id);if(xf&&(window.__gel||Math.random()<.4))op[Math.random()*2|0]=window.__gel===3&&!wfkR(id)?3:xf;FL.ask={id,l,op,t:performance.now()};const el=ui('evoFk');el.innerHTML=`<p>${$t('Scegli come cresce','Choose how it grows')}</p>`;
 op.forEach((oi,i)=>{const o=wfkO(id,l,oi),b=document.createElement('button');b.className='px'+(oi===2?' gel':oi===3?' rug':'');b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="${o.ic}"/></svg><b>${$t(o.n[0],o.n[1])}</b><span>${$t(o.d[0],o.d[1])}</span>`;b.addEventListener('click',e=>{e.stopPropagation();wfkPick(i)});b.addEventListener('pointerdown',e=>e.stopPropagation());el.appendChild(b)});
 el.hidden=false;ui('evoSt').hidden=true;ui('evoInfo').hidden=true;retrig(el,'in');return true}
function wfkPick(i){const q=FL.ask;if(!q||performance.now()-q.t<350&&!window.__fkA)return;const w=SV.weapons[q.id];(w.b||(w.b={}))[q.l]=q.op[i];FL.ask=null;save();barDirty=true;SND.rg('take');HAPT.play([10,24,14],1);flashScreen(hex(WEAPONS[q.id].col),.3,.3);
 if(wfkAsk(q.id))return;ui('evoFk').hidden=true;ui('evoSt').hidden=false;resumeEvo()}
