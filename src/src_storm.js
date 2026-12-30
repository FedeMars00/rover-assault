//@@DATA
/* TEMPESTA (5.0.0, scelta dell'utente tra le idee di Claude): tappa quasi senza nemici. Il vento sposta il rover a raffiche annunciate e la vista si accorcia; dalla foschia escono file di ostacoli.
   Un pianeta, un tempo: c colori (scia, foschia), w forza del vento, n nome, ob ostacolo, far fin dove si vede, sz forma delle particelle, slk presa dello sterzo.
   8.18.0 (richiesta utente): nella tempesta si va piu' veloci che in strada (TMV 17 contro 15-16; prima 9). La vista si allunga di 12 per lasciare 2,5 s a schivare; le file arrivano con gli stessi secondi di prima */
const TMV=17;
const TMP=[
 {n:['Tempesta di sabbia','Sandstorm'],c:[0xe0a060,0x6a3416,0xffd08a],w:3.1,ob:'barr',far:42,sz:[.05,1.5],slk:1},
 {n:['Bufera','Blizzard'],c:[0xffffff,0x3a5a8a,0xdff6ff],w:2.2,ob:'lastra',far:42,sz:[.08,.2],slk:.36},
 {n:['Diluvio di spore','Spore Deluge'],c:[0x8ad62a,0x1c3414,0xd8ff3c],w:2.9,ob:'uovo',far:41,sz:[.15,.22],slk:1},
 {n:['Pioggia di cenere','Ashfall'],c:[0x8a7a72,0x2a1512,0xff8a2a],w:2.4,ob:'rock',far:42,sz:[.1,.24],slk:1},
 {n:['Notte dei fulmini','Night of Lightning'],c:[0xb8a0ff,0x07050f,0xffffff],w:2.5,ob:'stella',far:46,sz:[.04,1.7],slk:1}];
//@@CODE
/* WS: t orologio, g secondi alla prossima raffica, d verso, u avanzamento della raffica (<0 = annuncio), z prossima fila, st corsie sicure, hz pericoli del pianeta */
const WS={on:0,k:0,t:0,g:0,d:1,u:9,z:0,st:null,hz:0,im:null,it:[],vx:0,vl:null},WSN=130;
function tmIm(){if(WS.im)return;const m=new THREE.MeshBasicMaterial({color:0xffffff,fog:false,transparent:true,depthWrite:false}),im=WS.im=new THREE.InstancedMesh(GEO.box,m,WSN);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(WSN*3),3);im.frustumCulled=false;im.renderOrder=2;im.visible=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(im);
 for(let i=0;i<WSN;i++)WS.it.push({x:rnd(-11,11),y:rnd(.15,6.5),z:rnd(-34,5),v:rnd(.7,1.35),s:rnd(.6,1.5)});
 /* parete di foschia: copre l'orizzonte appena oltre il punto in cui la nebbia chiude */const v=WS.vl=new THREE.Mesh(new THREE.PlaneGeometry(260,60),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0,depthWrite:false,fog:false}));v.position.set(0,18,-40);v.renderOrder=-1;v.visible=false;scene.add(v)}
function tmOn(){tmIm();const P=TMP[SV.planet];WS.on=1;WS.k=0;WS.t=0;WS.g=2.6;WS.u=9;WS.d=Math.random()<.5?-1:1;WS.z=2.4;WS.st={l:2};WS.hz=3;WS.vx=0;runLen=99;PT.done=0;
 const c0=CC(P.c[0]).clone(),c1=new THREE.Color(P.c[2]);for(let i=0;i<WSN;i++){const c=i%5===0?c1:c0;WS.im.setColorAt(i,c)}WS.im.instanceColor.needsUpdate=true;WS.im.count=SV.fx?WSN:70;WS.im.visible=true;WS.vl.material.color.setHex(P.c[1]);WS.vl.visible=true;WS.fc=scene.fog.color.clone();WS.rg=skyRing.visible;
 ptSay(rgT(P.n),$t('Resisti fino in fondo','Hold on till the end'));SND.wave();if(!SV.tmT){SV.tmT=1;setTimeout(()=>{if(WS.on)toast($t('Il vento ti sposta: tieni la corsia libera','The wind pushes you: hold the clear lane'),'warn')},1500)}}
/* spegne tutto: a fine tappa sfuma (k), alla morte o all'uscita subito */
function tmOff(){PT.slk=1;if(!WS.im||!WS.im.visible&&!WS.on)return;WS.on=0;WS.k=0;WS.im.visible=WS.vl.visible=false;PP.olD=70;skyOrb.visible=true;skyRing.visible=WS.rg;if(WS.fc)scene.fog.color.copy(WS.fc)}
const TMC=new THREE.Color();
/* particelle e foschia, a ogni passo finche' si vedono */
function tmFx(dt){if(!WS.im||!WS.im.visible)return;const P=TMP[SV.planet],live=WS.on&&!PT.done;WS.k=damp(WS.k,live?1:0,live?1.3:1.9,dt);if(!live&&WS.k<.02){tmOff();return}
 const k=WS.k,F=scene.fog;F.color.copy(WS.fc).lerp(TMC.setHex(P.c[1]),k);F.near=lerp(PT.fN,13,k);PP.olD=lerp(70,P.far+4,k);skyOrb.visible=k<.5;skyRing.visible=k<.5&&WS.rg;F.far=lerp(PT.fF,P.far,k);WS.vl.position.z=-P.far-3;WS.vl.material.opacity=k;
 const gu=WS.u<0?.35*(1+WS.u/.95):WS.u<1.7?Math.sin(Math.min(1,WS.u/.35)*1.57)*(WS.u>1.3?(1.7-WS.u)/.4:1):0,goal=WS.d*(3+17*gu);WS.vx=damp(WS.vx,goal,4,dt);
 const vx=WS.vx,rn=SV.planet===4,vy=rn?-26:SV.planet===3?-3.5:-1.2,vz=S+5,L=Math.hypot(vx,vy,vz),n=WS.im.count,ry=Math.atan2(vx,vz),rx=-Math.asin(vy/L);
 for(let i=0;i<n;i++){const o=WS.it[i],q=dt*o.v;o.x+=vx*q;o.y+=vy*q;o.z+=vz*q;if(o.x>11)o.x-=22;else if(o.x<-11)o.x+=22;if(o.y<.1)o.y+=6.6+(rn?3:0);if(o.z>5)o.z-=39;dummy.position.set(o.x,o.y,o.z);dummy.rotation.order='YXZ';dummy.rotation.set(rx,ry,0);const s=P.sz[0]*o.s;dummy.scale.set(s,s,P.sz[1]*o.s*(.6+L/22)*k);dummy.updateMatrix();WS.im.setMatrixAt(i,dummy.matrix)}dummy.rotation.order='XYZ';WS.im.instanceMatrix.needsUpdate=true}
function tmTick(dt){const P=TMP[SV.planet],pl=SV.planet;tS=TMV+.25*cycle;WS.t+=dt;const T0=21,end=WS.t>T0;PT.slk=PT.done?1:P.slk;
 if(PT.pz>0){PT.pz-=dt;runLen=phaseT+20;if(PT.pz<=0&&!evoQ.length){PT.pz=0;ptPrize('tempesta',0)}else if(PT.pz<=0)PT.pz=.2;return}
 if(PT.done)return;runLen=phaseT+20;PT.dimT=pl===4?.2:pl===3?.6:.8;
 /* raffica: mezzo secondo abbondante di avviso (le scie si piegano, fischio), poi spinge; il dito resta agganciato (ptHold) */
 if(WS.u<1.7){const u0=WS.u;WS.u+=dt;if(u0<0&&WS.u>=0){SND.ar('wfSurge',-WS.d);HAPT.play([14,20,14],1)}
  if(WS.u>0&&WS.u<1.5&&!dying){const w=P.w*(.9+.06*cycle)*Math.sin(Math.min(1,WS.u/.3)*1.57);ptHold(clamp(R.tx+WS.d*w*dt,-XMAX,XMAX));if(SV.fx&&Math.random()<dt*30)fx.smoke(R.x-WS.d*rnd(.4,1),rnd(.1,.5),rnd(-.5,.8),P.c[0],1,.35,{vx:WS.d*rnd(4,8),vy:.3,life:.4,scroll:1})}}
 else if(!end){WS.g-=dt;if(WS.g<=0){WS.g=pl===2?rnd(.5,1):rnd(1.1,2.1);WS.u=-.95;WS.d=pl===2?-WS.d:Math.abs(R.x)>1.7&&Math.random()<.7?-Math.sign(R.x):Math.random()<.5?-1:1;SND.whoosh(-WS.d*4,'sciame')}}
 /* file di ostacoli dalla foschia, con corsie libere concatenate; nella corsia libera ogni tanto una cassa */
 if(!end){WS.z-=dt;if(WS.z<=0){WS.z=pl===2?2:2.25-.1*cycle;const z=-P.far-6,sf=ptSafe(WS.st,cycle<2?3:2,0,4);ptRow(P.ob,z,sf,{d:15,hp:pl===2?1.6*rgU():0});if(Math.random()<.45)spawnE('crate',LANES[WS.st.l],z+2)}
  WS.hz-=dt;if(WS.hz<=0){if(pl===3){WS.hz=rnd(1.8,2.8);arHazard(Math.random()<.5?R.x:LANES[rint(0,4)],0)}
   else if(pl===4){WS.hz=rnd(1.7,2.7);const x=(Math.random()<.5?-1:1)*rnd(5.5,13),z=rnd(-26,-10);ZAP.bolt(x+rnd(-2,2),16,z,x,.2,z,0xd8ccff,{w:.3,life:.32,jag:.9,n:9});PT.dim=1.9;SND.thunder();shake(.12);SG.flash(x,.6,z,0xb8a0ff,4,.25)}
   else WS.hz=9}}
 else if(!PTO.length&&!AR.hz.length){PT.done=1;PT.pz=1.5;PT.slk=1;PT.dimT=1;WS.u=9;SND.unlock()}}
