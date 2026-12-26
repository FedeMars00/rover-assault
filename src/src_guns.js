//@@DATA
/* ARMI RIFATTE (5.4.0, scelte a voce con l'utente: ogni arma ha un gesto suo). Colpi in GNF, bivi in WFK (src_feel.js), modelli da Blender, suoni in KR (audio.js).
   Gatling: si scalda restando nella stessa corsia. Perforante: ogni nemico in fila la rende piu' forte. Ventaglio: devastante da vicino. Aculei: restano piantati e contagiano */
Object.assign(WFK,{
 gatling:{5:[{n:['Canne roventi','Red-hot barrels'],d:['A pieno regime i colpi incendiano','At full speed your shots set enemies on fire'],ic:'M12 3c4 5 5 7 5 10a5 5 0 0 1-10 0c0-2 1-3 2-5 1 2 2 2 3-5z'},
             {n:['Volano','Flywheel'],d:['Cambiare corsia non la raffredda quasi più','Changing lane barely cools it down'],ic:'M12 4a8 8 0 1 0 8 8M20 4v5h-5'}],
          10:[{n:['Sfogo','Heat vent'],d:['Se ti sposti a pieno regime, il calore esplode davanti a te','Move at full speed and the heat blasts out in front of you'],ic:'M4 12h5M9 6l8 6-8 6M19 5v14'},
              {n:['Traccianti','Tracers'],d:['Un colpo su cinque trapassa tutta la fila','One shot in five pierces the whole line'],ic:'M3 12h18M7 8h3M13 8h3M7 16h3M13 16h3'}]},
 perforante:{5:[{n:['Ricarica lampo','Snap reload'],d:['Se trapassa tre nemici, è subito pronta','Pierce three enemies and it is ready again at once'],ic:'M13 2 6 13h5l-2 9 8-12h-5z'},
                {n:['Sponda','Rebound'],d:['In fondo alla strada rimbalza e torna indietro','At the end of the road it bounces and comes back'],ic:'M5 5h12a4 4 0 0 1 0 9H6M10 10l-4 4 4 4'}],
             10:[{n:['Prisma','Prism'],d:['Dal secondo nemico si apre in tre','From the second enemy it splits in three'],ic:'M12 21v-8M12 13 5 4M12 13l7-9M12 13V3'},
                 {n:['Colpo di grazia','Finisher'],d:['Chi resta con poca vita viene distrutto','Anyone left with little health is destroyed'],ic:'M5 5l14 14M19 5 5 19'}]},
 ventaglio:{5:[{n:['Contraccolpo','Kickback'],d:['Da vicino scaglia indietro i nemici','Up close it hurls enemies back'],ic:'M20 12H6M11 6l-6 6 6 6M21 5v14'},
               {n:['Strozzatura','Choke'],d:['Rosa stretta sulla tua corsia, arriva più lontano','A tight burst in your lane that reaches farther'],ic:'M9 21V9l3-6 3 6v12'}],
            10:[{n:['A bruciapelo','Point blank'],d:['Distruggi da vicino e sei subito pronto a sparare','Destroy up close and you can fire again at once'],ic:'M12 3v6M12 15v6M3 12h6M15 12h6'},
                {n:['Sterzata','Swerve shot'],d:['Ogni cambio di corsia spara una raffica in più','Every lane change fires an extra burst'],ic:'M5 20c0-8 14-6 14-15M14 6l5-2 2 5'}]},
 aculei:{5:[{n:['Veleno','Venom'],d:['Più aculei ha addosso, più il veleno fa male','The more spines stuck in, the worse the venom'],ic:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM12 12v5'},
            {n:['Richiamo','Recall'],d:['Cambia corsia: gli aculei tornano da te e strappano','Change lane: the spines tear free and fly back to you'],ic:'M19 5 9 15M9 8v7h7M5 20h6'}],
         10:[{n:['Istrice','Porcupine'],d:['Al decimo aculeo il nemico scoppia','At the tenth spine the enemy bursts'],ic:'M12 12V3M12 12l8-4M12 12l7 6M12 12l-7 6M12 12 4 8'},
             {n:['Schegge','Splinters'],d:['Ogni aculeo ferisce anche il nemico accanto','Every spine also wounds the enemy next to it'],ic:'M12 21 9 10l3-7 3 7zM5 8l3 4M19 8l-3 4'}]}});
Object.assign(WHT,{gatling:{k:.35,c:0},perforante:{k:3.2,c:2},ventaglio:{k:.8,c:0},aculei:{k:.15,c:0}});
//@@CODE
const GN={t:0,gn:0,vt:0,im:null,n:0,c0:new THREE.Color(0xfff2d0),rc:0};
const gnHot=()=>SV.sel==='gatling'?AX.spin:0;
const GNF={
 /* 35 m; a freddo spara piano, dopo un secondo e mezzo nella stessa corsia e' una tempesta */
 gatling(o){const k=AX.spin,id=o.id,tr=wfk(id,10,1)&&++GN.gn%5===0,hot=k>.85;AX.spinT=.24;AX.alt=!AX.alt;const a=rnd(-.022,.022)*(1+k),x=o.x+(AX.alt?.1:-.1),d=o.st.dmg*o.cm*(.85+.75*k),c=tr?0x9ff3ff:hot?0xff8a2a:o.W.col;
  const s=tr?addShot('p',c,x,o.y,o.z-.4,0,-46,d*2.2,id,{hit:new Set(),pierce:1,life:.76}):addShot('b',c,x,o.y,o.z,Math.sin(a)*40,-Math.cos(a)*40,d,id,{life:.88,onHit:hot&&wfk(id,5,0)?gnBurn:null});if(tr)s.m.scale.set(.6,.6,.7);else s.m.scale.set(.8,.8,1.15);
  flMuz(AX.alt?.08:-.08,c,.55+.5*k);if(k>.5&&Math.random()<.5)casing();if(hot){shake(.022);PP.ca=Math.max(PP.ca,.08)}SND.shot('gatling',x,o.L,k);return lerp(o.st.rate*1.35,o.st.rate*.38,k)},
 /* lancia: +50% a ogni nemico attraversato, e si vede crescere */
 perforante(o){const id=o.id;gnLance(o.x,o.y,o.z-.6,0,-58,o.st.dmg*o.cm,.62);fx.beam(o.x,o.y,o.z,-34,o.W.col,.13,.11);flMuz(0,o.W.col,2.1);R.rc.v+=6;shake(.09);fovKick=2.5;PP.ca=Math.max(PP.ca,.22);SND.shot('perforante',o.x,o.L);
  if(wfk(id,5,1)){const x=o.x,y=o.y,d=o.st.dmg*o.cm*.75;flAt(.6,()=>{SG.flash(x,y,-34,o.W.col,2,.2);fx.ring(x,y,-34,0xffffff,1.6,.25);SND.shot('perfR',x,1);gnLance(x,y,-34,0,52,d,.63)})}return o.st.rate},
 ventaglio(o){gnBlast(o,1);return o.st.rate},
 aculei(o){AX.alt=!AX.alt;const two=o.L>=5,xs=two?[-.13,.13]:[AX.alt?.07:-.07];for(const q of xs){const a=rnd(-.03,.03);addShot('n',0xfff2d0,o.x+q,o.y,o.z,Math.sin(a)*42,-Math.cos(a)*42,o.st.dmg*o.cm*(two?.62:1),o.id,{life:.84,onHit:gnStick}).m.scale.set(1.5,1.5,1.25)}
  flMuz(0,o.W.col,.5);SND.shot('aculei',o.x,o.L);return o.st.rate}};
/* ---- gatling ---- */
function gnBurn(s,e){if(!e.d.crate)axDot(e,s.dmg*1.5,1.6,0xff6a00,s.wid)}
function gnVent(x0){const st=wst('gatling'),d=st.dmg*16;SND.shot('gatV',x0,1);shake(.22);fovKick=3;hitstop=Math.max(hitstop,.03);HAPT.play([24],2);flashScreen('#ff8a2a',.16,.2);fx.ring(x0,.06,-2,0xff8a2a,4.5,.4);
 for(let i=0;i<34;i++){const u=Math.random(),a=rnd(-.3,.3),v=rnd(16,34);FXG.add({x:x0+rnd(-.4,.4),y:rnd(.3,1.1),z:-1,vx:Math.sin(a)*v,vy:rnd(0,3),vz:-Math.cos(a)*v,drag:2.2,life:rnd(.3,.6),s0:rnd(.2,.45),s1:0,c:CC(u<.3?0xfff0c0:u<.7?0xff8a2a:0xff4a10),scroll:1})}
 for(const e of enemies){if(!axOk(e)||e.inv||e.z>0||e.z<-17)continue;if(Math.abs(e.x-x0)<1.1+(-e.z)*.12){e.kb=Math.max(e.kb||0,flRm(e)?0:7);if(!e.d.crate)axDot(e,st.dmg*4,2,0xff6a00,'gatling');hitE(e,d,'gatling')}}}
/* ---- perforante ---- */
function gnLance(x,y,z,vx,vz,d,life,nosp){const s=addShot('p',WEAPONS.perforante.col,x,y,z,vx,vz,d,'perforante',{hit:new Set(),pierce:1,life,onHit:gnPierce,n:0,d0:d,ns:nosp});s.m.scale.set(1.15,1.15,.9);return s}
function gnPierce(s,e){if(e.d.crate)return;const n=++s.n;s.dmg=s.d0*(1+.5*Math.min(n,6));const k=Math.min(2.6,1.15+n*.28);s.m.scale.set(k,k,.9+n*.12);SG.cross(e.x,e.y+.4,e.z+.3,0xffffff,.6+n*.25,.1+n*.02,.09,1);fx.ring(e.x,e.y+.4,e.z,s.col,1+n*.45,.25);SND.shot('perfH',e.x,n);
 if(n>=2){shake(.05+n*.02);hitstop=Math.max(hitstop,.014)}
 if(n===3&&s.vz<0&&wfk('perforante',5,0)){fireT=Math.min(fireT,.04);FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);fx.ring(R.x,.06,0,0xffffff,2,.25);SG.flash(FLP.x,FLP.y,FLP.z,0xffffff,1,.14);HAPT.play([8],1)}
 if(n===2&&!s.ns&&wfk('perforante',10,0))for(const q of[-1,1])gnLance(e.x,s.y,e.z,q*17,s.vz*.94,s.d0*.8,.5,1).hit.add(e);
 if(!e.dead&&!e.d.boss&&!e.d.mid&&wfk('perforante',10,1)&&e.hp<(e.hp0||e.d.hp*D.hp)*.35){SG.flash(e.x,e.y+.5,e.z,0xffffff,1.8,.14);hitE(e,e.hp+1,'perforante')}}
/* ---- ventaglio: danno per distanza (vicino x2,4, oltre i 15 m meno di meta'); contro i boss il minimo e' piu' alto ---- */
const gnFall=(d,ch)=>{const lo=AR.boss&&!AR.boss.dead?.95:ch?.8:.42,n=ch?10:6;return d<n?2.4:Math.max(lo,lerp(2.4,lo,Math.min(1,(d-n)/7)))};
function gnBlast(o,main){const id='ventaglio',ch=wfk(id,5,1),n=o.L>=5?9:7,sp=ch?.1:.44,x=o.x;for(let i=0;i<n;i++){const a=-sp+2*sp*i/(n-1)+rnd(-.03,.03),v=rnd(33,38);const s=addShot('b',o.W.col,x+a*.5,o.y+rnd(-.08,.08),o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg*o.cm,id,{life:ch?.92:.62,fo:ch?2:1,d0:o.st.dmg*o.cm,onHit:gnNear});s.m.scale.set(.85,.85,.7)}
 flMuz(-.18,o.W.col,1.6);flMuz(.18,o.W.col,1.6);R.rc.v+=9;shake(.12);fovKick=2.2;PP.ca=Math.max(PP.ca,.18);fx.smoke(x,o.y,o.z-.5,0xcfd5dc,3,.4,{scroll:0});SND.shot('ventaglio',x,o.L);HAPT.play([10],1);
 for(let i=0;i<9;i++){const a=rnd(-sp-.1,sp+.1),v=rnd(14,26);FXG.add({x,y:o.y,z:o.z-.4,vx:Math.sin(a)*v,vy:rnd(-.5,1.5),vz:-Math.cos(a)*v,drag:4,life:rnd(.12,.25),s0:.09,s1:0,str:3,c:CC(i%3?0xffc23d:0xffffff),scroll:0})}}
function gnNear(s,e){const d=-e.z;if(d<8&&!flRm(e)){const st=wfk('ventaglio',5,0);e.kb=Math.min(st?15:8,Math.max(e.kb||0,st?12:5));if(st)e.stn=Math.max(e.stn||0,.12)}}
/* ---- aculei: fino a dieci per nemico, disegnati in un'unica InstancedMesh ---- */
function gnStick(s,e){if(e.d.crate||e.dead)return;gnAdd(e,1);const id='aculei',st=wst(id);if(wfk(id,5,0))axDot(e,st.dmg*.42*e.sps,1.4,0xff7ae0,id);
 if(wfk(id,10,1)&&!s.sg&&Math.random()<.6){let b=null,bd=3.4;for(const q of enemies){if(q===e||!axOk(q)||q.inv||q.d.crate)continue;const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<bd){bd=d;b=q}}if(b){SG.beam(e.x,e.y+.5,e.z,b.x,b.y+.5,b.z,0xfff2d0,.05,.12,.9);gnAdd(b,1);hitE(b,s.dmg*.55,id)}}
 if(e.sps>=10&&wfk(id,10,0)&&!e.dead){const n=e.sps;e.sps=0;SG.flash(e.x,e.y+.5,e.z,0xfff2d0,2.2,.18);fx.ring(e.x,.06,e.z,0xfff2d0,2.6,.3);shake(.08);hitE(e,st.dmg*(e.d.boss?9:16),id);if(!e.dead)gnBurst(e,n)}}
function gnAdd(e,n){if(!e.spa)e.spa=new Float32Array(40);const i=(e.spi=(e.spi||0)+1)%10,o=i*4,r=e.d.r||.5;e.spa[o]=rnd(-r,r)*.95;e.spa[o+1]=rnd(.35,Math.max(.8,r*2.3));e.spa[o+2]=r*rnd(1.05,1.35);e.spa[o+3]=rnd(-.5,.5);e.sps=Math.min(10,(e.sps||0)+n)}
/* chi muore scaglia i suoi aculei sui vicini, che se li ritrovano piantati: la catena si allarga */
function gnBurst(e,n){const st=wst('aculei'),near=[];for(const q of enemies)if(q!==e&&axOk(q)&&!q.inv&&!q.d.crate&&Math.hypot(q.x-e.x,q.z-e.z)<9)near.push(q);SND.shot('acuB',e.x,n);
 const m=Math.min(8,n,Math.max(0,110-shots.length));for(let i=0;i<m;i++){const a=i/m*6.283+rnd(-.2,.2),tg=near.length?near[i%near.length]:null;const s=addShot('n',0xfff2d0,e.x,e.y+.5,e.z,Math.sin(a)*13,-Math.cos(a)*13,st.dmg*1.7,'aculei',{life:tg?.75:.3,hom:tg?1:0,tg,skip:e,onHit:gnStick,sg:1});s.m.scale.set(1.5,1.5,1.1)}
 for(let i=0;i<8;i++)FXD.add({x:e.x,y:e.y+.5,z:e.z,vx:rnd(-6,6),vy:rnd(2,6),vz:rnd(-5,5),g:14,life:.5,s0:.07,s1:0,ease:E.late,vr:rnd(-16,16),c:GN.c0,scroll:1,sq:[.4,.4,3]})}
function gnRecall(){const st=wst('aculei');let n=0;for(const e of enemies){if(!e.sps||e.dead||e.inv||e.z<-36)continue;const k=e.sps;e.sps=0;for(let i=0;i<Math.min(4,k);i++){const t=rnd(.18,.3);FXG.add({x:e.x+rnd(-.3,.3),y:e.y+.5,z:e.z,vx:(R.x-e.x)/t,vy:.4,vz:-e.z/t,life:t,s0:.06,s1:.05,str:5,c:CC(0xfff2d0),scroll:0})}e.kb=0;if(!flRm(e))e.z+=.5;SG.cross(e.x,e.y+.5,e.z+.3,0xfff2d0,.5+k*.08,.1,.1,1);hitE(e,st.dmg*1.5*k,'aculei');n+=k}if(n){GN.rc=.35;SND.shot('acuR',R.x,n);shake(Math.min(.14,.04+n*.006));HAPT.play([10],1)}}
/* ---- cambio di corsia (da flTick): parte del gesto di tre armi su quattro ---- */
function gnLane(x0){const id=SV.sel;if(state!=='play'||AR.cin||dying)return;
 if(id==='gatling'){if(AX.spin>.88&&wfk(id,10,0)&&T-GN.vt>1){GN.vt=T;gnVent(x0)}AX.spin*=wfk(id,5,1)?.9:.35}
 else if(id==='ventaglio'){if(wfk(id,10,1)&&(touching||keys[' '])&&phase!=='exit'&&T-GN.vt>.22){GN.vt=T;const st=wst(id);gnBlast({W:WEAPONS[id],st,x:R.x,y:.72,z:-1.05,cm:condMul(SV.weapons[id].cond),L:st.L})}}
 else if(id==='aculei'&&wfk(id,5,1)&&GN.rc<=0)gnRecall()}
function gnKill(e,wid){if(e.sps&&!e.d.crate){const n=e.sps;e.sps=0;gnBurst(e,n)}if(wid==='ventaglio'&&e.z>-8.5&&!e.d.crate&&wfk('ventaglio',10,0)){fireT=0;fx.ring(R.x,.06,0,0xffc23d,1.8,.2)}}
const GNO=new THREE.Object3D();
function gnTick(dt){if(GN.rc>0)GN.rc-=dt;if(SV.sel==='gatling'){if(AX.spinT>0)AX.spin=Math.min(1,AX.spin+dt/1.5);const k=AX.spin;SND.spin(k);
  if(k>.6&&Math.random()<dt*26*k){FLP.set(rnd(-.12,.12),rnd(-.1,.14),R.muzZ+rnd(0,.5)).applyMatrix4(R.bar.matrixWorld);SG.add({x:FLP.x,y:FLP.y,z:FLP.z,vx:rnd(-.2,.2),vy:rnd(.4,1.2),vz:rnd(.5,1.5),life:rnd(.15,.3),s0:.1*k,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb347),k:.7,scroll:0})}}else SND.spin(0);
 for(const s of shots)if(s.fo)s.dmg=s.d0*gnFall(-s.z,s.fo===2);
 let n=0;for(const e of enemies)if(e.sps&&!e.dead&&e.m.visible&&e.z<4){n+=e.sps;if(n>150)break}if(!n){if(GN.im)GN.im.visible=false;return}
 if(!GN.im){const g=new THREE.ConeGeometry(.07,.95,5);g.rotateX(Math.PI/2);g.translate(0,0,.34);GN.im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:0xffe9b8}),160);GN.im.frustumCulled=false;scene.add(GN.im)}
 let i=0;for(const e of enemies){if(!e.sps||e.dead||!e.m.visible||e.z>=4)continue;for(let q=0;q<e.sps&&i<160;q++){const o=((e.spi-q+10)%10)*4,a=e.spa;GNO.position.set(e.x+(e.zx||0)+a[o],e.m.position.y+a[o+1]-.1,e.z+a[o+2]);GNO.rotation.set(-.35+a[o+3]*.5,a[o+3],0);GNO.updateMatrix();GN.im.setMatrixAt(i++,GNO.matrix)}}
 GN.im.count=i;GN.im.visible=i>0;GN.im.instanceMatrix.needsUpdate=true}
function gnClear(){GN.rc=0;GN.gn=0;if(GN.im)GN.im.visible=false}
