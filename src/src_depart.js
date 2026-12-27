//@@DATA
/* DECOLLO DALLA STRADA (5.3.0, richiesta utente): battuto il boss, VAI SU <pianeta> chiude il menu e il rover riparte da dov'e': avanza, accende i razzi, si stacca da terra,
   sale nel cielo e passa SENZA stacco al volo sulla mappa (gxLaunch(1), che salta l'accensione). Prima si vedevano l'hangar e la mappa in mezzo.
   Tempi in secondi: G razzi che si accendono, B spinta (si stacca), E fine (passaggio allo spazio). Un tocco dopo 1 s salta alla salita */
const DPT={G:1.75,B:2.75,E:5};
//@@CODE
const DP={t:0,nx:0,y:0,p:0,jk:0,g:0,b:0,on:0,j:null,w:0,cl:0,f:new V3(),u:new V3()};
/* mappa e pezzi del volo costruiti mentre si legge la schermata di vittoria, cosi' il passaggio non si inceppa */
function depWarm(){if(state!=='over'||DP.w)return;DP.w=1;if(!GX.ok)gxBuild();else if(GX.pls!==SV.planets)gxPlanets();gxRig();depJets();
 /* un disegno di prova della mappa col rover, gli sbuffi e i getti: gli shader si compilano adesso, sotto il menu fermo, non al momento del passaggio */
 const X=GX.wr,g=new THREE.Group(),t=gxTex('rgba(196,164,255,.95)','rgba(120,88,214,.8)',5),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,opacity:.5,depthWrite:false})),im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:0xffffff}),1);im.setColorAt(0,new THREE.Color(1,1,1));
 g.add(gxClone(R.g),sp,im,...X.jets);X.pl.visible=X.tr.visible=X.ring.visible=true;g.add(X.pl);GX.sc.add(g);const vs=GX.spd.visible,h=[];GX.spd.visible=true;g.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;h.push(o)}});
 try{const rt=renderer.getRenderTarget();renderer.setRenderTarget(PP.rt||null);renderer.render(GX.sc,GX.cam);renderer.setRenderTarget(rt)}catch(e){}
 for(const o of h)o.frustumCulled=true;GX.spd.visible=vs;X.pl.visible=X.tr.visible=X.ring.visible=false;for(const o of[...X.jets,X.pl])g.remove(o);GX.sc.remove(g);t.dispose();im.dispose()}
function depJets(){if(DP.j)return;const A=c=>new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}),m0=A(0x00b8e0),m1=new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),nz=M(0x2b2f36),g0=new THREE.ConeGeometry(.2,1.3,8),g1=new THREE.ConeGeometry(.1,.7,6),g2=new THREE.CylinderGeometry(.13,.2,.34,8);
 DP.j=[-.42,.42].map(x=>{const g=new THREE.Group(),fl=new THREE.Group(),n=new THREE.Mesh(g2,nz),a=new THREE.Mesh(g0,m0),b=new THREE.Mesh(g1,m1);n.rotation.x=-Math.PI/2;a.rotation.x=b.rotation.x=Math.PI/2;a.position.z=.65;b.position.z=.35;fl.position.z=.16;fl.add(a,b);g.add(n,fl);g.position.set(x,.42,.72);g.userData.fl=fl;for(const q of[n,a,b])q.frustumCulled=false;return g})}
function depGo(nx){if(state!=='over')return;depJets();DP.nx=nx;DP.t=DP.y=DP.p=DP.jk=DP.g=DP.b=DP.cl=0;DP.on=1;DP.ri=rim.intensity;state='dep';for(const e of enemies.splice(0)){put(e.pk,e.m);if(e.aim)e.aim.visible=false}for(const s of eshots.splice(0))put(s.k,s.m);
 show(null);ui('hud').hidden=true;cinOn(true);PP.fadeG=0;timeScale=1;R.tx=0;R.look=0;S=2;tS=2;camMode='dep';camK=2.4;R.g.visible=true;for(const g of DP.j){g.scale.setScalar(.001);R.g.add(g)}droneStop();SND.rev();HAPT.play([10],1)}
function depSkip(){if(DP.t>1&&DP.t<DPT.E-1.2){if(!DP.b){DP.y=Math.max(DP.y,2)}DP.t=DPT.E-1.2}}
/* mondo che scorre e regia; chiamata al posto di update() */
function depTick(dt){const t=DP.t+=dt,{G,B,E:Z}=DPT,c=t-B;
 tS=t<.35?3:t<B?15:26;S=lerp(S,tS,1-Math.exp(-(t<B?1.5:1.1)*dt));gtex.offset.y+=S*dt*REP/LEN;bdUpd(S*dt);ptWorldTick(dt);pyTick(dt);umTick(dt,S);
 for(const p of props){p.position.z+=S*dt;if(p.position.z>16)p.position.z-=170}
 const ox=R.x;R.x=damp(R.x,0,2.2,dt);R.vx=(R.x-ox)/Math.max(dt,1e-4);
 /* controluce colorato dei nemici: da dietro il rover diventava un riflesso rosa */rim.intensity=DP.ri*(1-.9*pbSm(0,.8,t));
 /* razzi: ugelli che escono, fiamma che tremola, poi piena */
 if(t>G-.35&&!DP.g){DP.g=1;SND.rocketAt('ign',Math.max(0,G-t));HAPT.play([12,60,12,40,18],1)}
 DP.jk=t<G?0:t<B?lerp(.12,.55,(t-G)/(B-G))*(.7+Math.random()*.5):1.35+Math.random()*.25;
 const out=pbSm(G-.45,G-.05,t);for(const g of DP.j){g.scale.setScalar(Math.max(.001,out));g.userData.fl.visible=DP.jk>.02;g.userData.fl.scale.set(1+DP.jk*.25,1+DP.jk*.25,Math.max(.01,DP.jk*1.25))}
 if(t>G&&DP.y<6&&Math.random()<dt*(t<B?26:60))for(const s of[-1,1])FXS.add({x:R.x+s*rnd(.2,.7),y:.12,z:1.1+rnd(0,.7),vx:s*rnd(.6,3),vy:rnd(.2,1.4),vz:rnd(1,4),drag:2,life:rnd(.5,1),s0:.05,s1:rnd(.35,.75),ease:E.bell,vr:rnd(-2,2),c:CC(PL.dust),scroll:1});
 if(t>=B&&!DP.b){DP.b=1;SND.rocketAt('boost');fx.ring(R.x,.06,.8,0x00e5ff,5,.5);fx.ring(R.x,.05,.8,0xffffff,3,.35);shake(.5);fovKick=4;PP.ca=.5;flashScreen('#9fefff',.22,.25);lightX(R.x,1,1.5,0x00e5ff,4);HAPT.play([30,20,50],2);
  for(let i=0;i<26;i++){const a=i/26*6.283,v=rnd(5,9);FXS.add({x:R.x,y:.15,z:.9,vx:Math.cos(a)*v,vy:rnd(.2,1.2),vz:Math.sin(a)*v,drag:3,life:rnd(.6,1.1),s0:.1,s1:rnd(.5,1),ease:E.bell,vr:rnd(-2,2),c:CC(PL.dust),scroll:1})}}
 /* salita: prima il muso si alza, poi il rover se ne va */
 if(c>0){DP.p=pbSm(-.15,1.7,c)*1.02;DP.y=.55*c*c+4.3*c*c*c*.62;if(c<.6)shake(.08)}else DP.p=-.05*pbSm(G,B,t);
 DP.f.set(0,Math.sin(DP.p),-Math.cos(DP.p));
 /* strato di polvere o nuvole che si attraversa salendo, poi scie di velocita' */
 if(DP.y>2.5&&DP.cl<3&&DP.y>2.5+DP.cl*5){DP.cl++;for(let i=0;i<16;i++){const a=rnd(0,6.283),r=rnd(2.6,8);FXS.add({x:R.x+Math.cos(a)*r,y:DP.y+DP.f.y*rnd(16,30)+Math.sin(a)*r*.7,z:DP.f.z*rnd(14,28),vx:0,vy:-DP.f.y*30,vz:-DP.f.z*30,life:rnd(1,1.4),s0:rnd(.5,1.3),s1:rnd(1.2,2.6),ease:E.late,vr:rnd(-.6,.6),c:CC(i%3?PL.dust:PL.sky),scroll:0})}}
 if(c>.6)for(let n=dt*150;n>Math.random();n--){const a=rnd(0,6.283),r=rnd(1.8,8),v=rnd(50,85);FXG.add({x:R.x+Math.cos(a)*r,y:DP.y+DP.f.y*24+Math.sin(a)*r*.6,z:DP.f.z*24,vx:0,vy:-DP.f.y*v,vz:-DP.f.z*v,life:.6,s0:.05,s1:.04,str:12,c:CC(Math.random()<.3?0xffffff:0x9fd0f0),scroll:0})}
 SND.rocket(DP.jk<.02?0:Math.min(1.2,.25+DP.jk*.65),1-pbSm(1.4,2.5,c));
 if(t>=Z-.1&&!DP.fl){DP.fl=1;flashScreen('#00b8e0',.3,.28)}if(t>=Z)depEnd()}
/* dopo rigRobot: quota e muso */
function depPose(){R.g.position.y=R.y+DP.y+(DP.b?Math.sin(T*31)*.02:DP.jk*.03*Math.sin(T*67));R.g.rotation.x=DP.p;R.g.rotation.z=DP.b?Math.sin(T*2.1)*.05:0}
/* camera: di tre quarti dietro mentre avanza, bassa sui razzi quando si accendono, poi incollata alle spalle nella salita, con la stessa inquadratura con cui comincia il volo */
function depCam(){const t=DP.t,{G,B,E:Z}=DPT,a=pbSm(.2,G,t),b=pbSm(B-.05,B+1.5,t),x=R.x,y=DP.y,U=DP.u.set(0,Math.cos(DP.p),Math.sin(DP.p)),k=7.2;
 gP.set(lerp(x*.2,x+2.7,a),lerp(5.6,1.55,a)+y*.55,lerp(6.6,5.3,a));gL.set(x,lerp(.2,.95,a)+y,lerp(-6,-1.6,a));
 if(b>0){FXM.set(x-DP.f.x*k,y+.4-DP.f.y*k+2.4*lerp(U.y,1,.6),-DP.f.z*k+1.2*U.z);FXM.y=Math.max(.7,FXM.y);gP.lerp(FXM,b);FXM.set(x,y+.4+DP.f.y*15,DP.f.z*15);gL.lerp(FXM,b)}
 camK=t<G?2.6:t<B?4:lerp(5,30,pbSm(0,1.4,t-B));return lerp(56,70,b)}
const FXM=new V3();
/* arrivo in quota: base del pianeta nuovo pronta sotto, poi si vola gia' in spinta */
function depEnd(){for(const g of DP.j)R.g.remove(g);R.g.rotation.x=R.g.rotation.z=0;DP.on=DP.fl=DP.w=0;rim.intensity=DP.ri;const nx=DP.nx,t0=performance.now();/* 7.0.0: la corsa e' in SV.rs, gia' pronta sul pianeta nuovo */run=null;SV.planet=nx;save();toMenu();mNav('pl',true);gxFocus(nx,1);gxLaunch(1);PP.fade=0;DP.ms=performance.now()-t0}
