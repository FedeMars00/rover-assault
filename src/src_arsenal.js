//@@DATA
Object.assign(WEAPONS,{
 fulmine:{name:'Fulmine',pl:1,price:1400,wear:.25,rep:2,col:0xfff07a,rate:.46,dmg:26,desc:'Scarica che percorre tutta la corsia e salta da un nemico all’altro'},
 aculei:{name:'Aculei',pl:2,price:2600,wear:.05,rep:1.8,col:0xd8ff3c,rate:.07,dmg:10.5,desc:'Gli aculei restano piantati: chi muore li scaglia sui vicini'},
 fiamma:{name:'Lanciafiamme',pl:3,price:4200,wear:.06,rep:2.6,col:0xff6a00,rate:.07,dmg:5,desc:'Getto corto: il fuoco salta da un nemico all’altro'},
 gatling:{name:'Gatling',pl:3,price:6000,wear:.04,rep:3,col:0xffee55,rate:.16,dmg:10,desc:'Si scalda se resti nella stessa corsia, si raffredda se ti sposti'},
 sonico:{name:'Onda sonica',pl:4,price:10000,wear:.3,rep:3.2,col:0x00ffd0,rate:.85,dmg:37,desc:'Cancella i colpi nemici, e ogni colpo cancellato la rende più forte'},
 });
//@@CODE
/* ================= ARSENALE ESTESO ================= */
const AX={spin:0,heat:0,spinT:0,alt:false,gn:0,pc:0,zones:[],zpool:[]};
Object.assign(ICON,{
 fulmine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
 aculei:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20 17 7M9 21 20 10M3 15 14 4"/><path d="m17 7 3-3M20 10l2-2M14 4l2-2"/></svg>',
 fiamma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6z"/></svg>',
 gatling:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="12" r="5.5"/><circle cx="9" cy="9.3" r=".9"/><circle cx="9" cy="14.7" r=".9"/><circle cx="6.3" cy="12" r=".9"/><circle cx="11.7" cy="12" r=".9"/><path d="M15 12h6"/></svg>',
 sonico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h2M8 7c2 3 2 7 0 10M12 5c3 4 3 10 0 14M16 3c4 5 4 13 0 18"/></svg>',
 });
const axOk=e=>!e.dead&&!e.inv&&e.w>=.5;
function axDot(e,dps,t,col,wid){if(e.dead)return;if(!e.dot||e.dot.dps<=dps)e.dot={dps,t,col,wid,acc:e.dot?e.dot.acc:0};else e.dot.t=Math.max(e.dot.t,t)}
function axStatus(e,dt,vz){
 if(e.frT>0){vz=e.hold!=null&&e.z>=e.hold?0:Math.max(S,phase==='run'?0:4);e.st=Math.max(e.st||0,.8);e.dot=null;return vz}
 if(e.slow>0){e.slow-=dt;vz*=.4;if(Math.random()<dt*9)FXG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(0,.8),z:e.z+rnd(-.3,.3),vx:0,vy:-.4,vz:0,life:.5,s0:.08,s1:0,c:CC(0xdff6ff),scroll:1})}
 if(e.dot){const d=e.dot;d.t-=dt;d.acc+=dt;if(Math.random()<dt*16)FXG.add({x:e.x+rnd(-.35,.35),y:e.y+rnd(0,.7),z:e.z+rnd(-.3,.3),vx:0,vy:rnd(1,2.2),vz:0,drag:1,life:rnd(.25,.45),s0:.1,s1:0,c:CC(Math.random()<.5?d.col:0xffffff),scroll:1});
  if(d.acc>=.25){d.acc-=.25;hitE(e,d.dps*.25,d.wid)}if(d.t<=0)e.dot=null}
 if(e.zcd>0)e.zcd-=dt;
 if(e.kb>.05){if(e.d.boss)e.kb=0;/* i boss non arretrano: spinti oltre la portata non si potevano piu' colpire */if(e.z>-42)e.z-=e.kb*dt;e.kb=damp(e.kb,0,5,dt)}
 return vz;
}
function axTint(e,m){if(vxHit(e,m))return;const b=m.userData.b.emissive;if(e.fl>0)b.setRGB(.9,.85,.8);else if(rdTint(e,b));else if(e.frT>0)b.setRGB(.02,.26,.55);else if(e.ruS>0){const k=.6+.4*Math.sin(T*9+(e.bx||0));b.setRGB(.34*k,.12*k,.01)}/* scoperto dalla ruggine */else if(e.slow>0)b.setRGB(.06,.24,.34);else if(e.dot){const c=CC(e.dot.col);b.setRGB(c.r*.3,c.g*.3,c.b*.3)}else if(e.sh)b.setRGB(.18,.02,.3);else if(e.elite)b.setRGB(.28,.2,0);else b.setRGB(0,0,0)}
/* zone a terra: pozze acide e lava */
const AXZG=new THREE.CylinderGeometry(1,1,.04,20);
function axZone(kind,x,z,r,life,dps,col,wid){let m=AX.zpool.pop();if(!m){m=new THREE.Group();const a=new THREE.Mesh(AXZG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));const b=new THREE.Mesh(GEO.ring,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));b.rotation.x=-Math.PI/2;m.add(a,b);scene.add(m)}
 m.visible=true;m.children[0].material.color.setHex(col).multiplyScalar(.55);m.children[1].material.color.setHex(col).multiplyScalar(HDR);m.position.set(x,.03,z);
 AX.zones.push({kind,x,z,r,life,t:0,dps,col,wid,m,acc:0})}
function axZonesUpd(dt){const sc=phase==='run'||phase==='toArena'?S:0;
 for(let i=AX.zones.length-1;i>=0;i--){const q=AX.zones[i];q.t+=dt;q.z+=sc*dt;q.acc+=dt;const u=q.t/q.life,k=u<.12?E.outB(u/.12):1;
  if(q.wid==='fiamma'){/* Terra bruciata: fiamme vere (VX), niente disco luminoso */q.m.visible=false;vxBurnt(q,dt,u)}else{
  q.m.position.z=q.z;q.m.children[0].scale.set(q.r*k,1,q.r*k);q.m.children[0].material.opacity=.75*(1-E.inC(u));q.m.children[1].scale.setScalar(q.r*k*(1+.06*Math.sin(q.t*9)));q.m.children[1].material.opacity=.9*(1-u);
  if(Math.random()<dt*q.r*14){const a=rnd(0,6.28),rr=Math.sqrt(Math.random())*q.r;FXG.add({x:q.x+Math.cos(a)*rr,y:.05,z:q.z+Math.sin(a)*rr,vx:0,vy:rnd(.6,1.6),vz:0,life:rnd(.3,.6),s0:rnd(.06,.12),s1:0,c:CC(Math.random()<.3?0xffffff:q.col),scroll:1})}}
  if(q.acc>=.2){q.acc-=.2;for(const e of enemies)if(axOk(e)&&!e.d.crate&&e.y<1.6&&!(e.zcd>0)&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+e.d.r*.5){e.zcd=.19;hitE(e,q.dps*.2,q.wid);if(q.kind==='lava')axDot(e,q.dps*.5,1.2,0xff6a00,q.wid)}}
  if(q.t>=q.life||q.z>8){q.m.visible=false;AX.zpool.push(q.m);AX.zones.splice(i,1)}}}
function axTick(dt){
 if(AX.spinT>0)AX.spinT-=dt;else AX.spin=Math.max(0,AX.spin-dt*1.1);
 if(R.wm&&R.wm.children[0]&&R.wm.children[0].userData.spin)R.wm.children[0].userData.spin.rotation.z+=dt*(2+AX.spin*46);
 axZonesUpd(dt);
}
function axClear(sh){if(sh)for(const s of sh)if(s.mk){s.mk.parent&&s.mk.parent.remove(s.mk);(efxPool.ring||(efxPool.ring=[])).push(s.mk);s.mk=null}for(const q of AX.zones){q.m.visible=false;AX.zpool.push(q.m)}AX.zones.length=0;AX.spin=0;AX.heat=0;AX.spinT=0}
/* proiettili: forme */
const AXB={
 /* aculeo: stelo e punta conica, guaina sottile, scia */
 n(g,col){P('box',SHOT.hot(col),.04,.04,.5,0,0,0,g);P('cone',SHOT.hot(col),.07,.22,.07,0,0,-.36,g).rotation.x=-Math.PI/2;P('box',ADDM(col),.11,.11,.7,0,0,0,g);SHOT.tail(g,col,.09,.6,.3)},
 /* fiamma: nucleo bianco caldo dentro due lingue additive */
 fl(g,col){P('ico',ADDM(0xff6a00),.55,.55,.55,0,0,0,g);P('ico',ADDM(0xffb000),.32,.32,.32,0,0,0,g);P('sph',GL(0xfff2b0),.13,.13,.13,0,0,0,g)},
 w(g,col){if(!GEO.arc){GEO.arc=new THREE.TorusGeometry(1,.07,4,28,Math.PI*.62);GEO.arc.rotateZ(Math.PI/2-Math.PI*.31);GEO.arc.rotateX(-Math.PI/2);GEO.arc.translate(0,0,1)}
  const a=new THREE.Mesh(GEO.arc,ADDM(col));g.add(a);const b=new THREE.Mesh(GEO.arc,ADDM(0xffffff));b.scale.set(.96,.5,.96);b.position.z=.12;g.add(b);const c=new THREE.Mesh(GEO.arc,ADDM(col));c.scale.set(1.04,1.6,1.04);c.position.z=-.25;g.add(c)},
};
/* gittata minima nell'arena: le armi corte (il lanciafiamme) arrivano sempre al boss o, prima di lui, al nemico piu' vicino:
   torrette e occhi stanno fermi in fondo e senza questo l'ondata non finiva mai. 0 = fuori dall'arena */
function axBD(){if(phase!=='arena'&&!(PT.foe&&foAlive()))return 0;let d=1e9;for(const e of enemies){if(!axOk(e)||e.d.crate)continue;const q=Math.max(0,-e.z-e.d.r*.5);if(e.d.boss)return q;if(q<d)d=q}return d>40?0:d}
/* FULMINE: scariche a nastro rivolte alla camera (anima chiara + alone del colore dell'arma), percorso spezzato rifatto
   ogni 40 ms (crepitio). Tutte le scariche in DUE mesh dinamiche (2 draw call), pool fisso, niente allocazioni per fotogramma.
   amp>0 = scarica di corsia: ampiezza costante (resta nella corsia), larghezza che cresce un po' in lontananza (si legge fino in fondo). */
const ZAP=(()=>{/* + contorno scuro sotto (fusione normale, mezza opacita'): la scarica si legge anche sulla neve */const N=24,P=40,B=[],tn=new V3(),vw=new V3(),sd=new V3(),cc=new THREE.Color(),cg=new THREE.Color(),u=new V3(),v=new V3(),d=new V3(),WH=new THREE.Color(0xffffff);
 const idx=[];for(let b=0;b<N;b++)for(let i=0;i<P-1;i++){const a=(b*P+i)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 let glow=null,core=null,shade=null,snow=false,live=0,dirty=false;const DK=new THREE.Color(0x140f26);
 const mk=sh=>{const g=new THREE.BufferGeometry(),n=N*P*2*3;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));g.setIndex(idx);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:sh?.5:1,blending:sh?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  m.frustumCulled=false;m.renderOrder=sh?1:2;m.visible=false;scene.add(m);return m};
 for(let i=0;i<N;i++)B.push({on:false,pts:Array.from({length:P},()=>new V3()),A:new V3(),B:new V3(),n:P,jag:.3,amp:0,w:.1,life:.2,t:0,rt:0,col:new THREE.Color(),sc:1});
 function path(b){const n=b.n;d.subVectors(b.B,b.A);const L=d.length()||1;u.set(-d.z,0,d.x);if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize();v.crossVectors(d,u).normalize();
  const amp=b.amp||b.jag*L*.5;let ou=0,ov=0;
  for(let i=0;i<P;i++){if(i>=n){b.pts[i].copy(b.B);continue}const k=i/(n-1),ta=b.amp?Math.min(1,k*16,(1-k)*16):Math.sin(k*Math.PI);ou=ou*.55+rnd(-1,1);ov=ov*.55+rnd(-1,1);
   b.pts[i].copy(b.A).addScaledVector(d,k).addScaledVector(u,ou*amp*ta).addScaledVector(v,ov*amp*ta*.7)}}
 function ribbon(m,bi,b,wk,col,f){const pa=m.geometry.attributes.position,ca=m.geometry.attributes.color,cp=camera.position,o=bi*P*2,n=b.n;
  for(let i=0;i<P;i++){const j=o+i*2;if(!b.on||i>=n){pa.setXYZ(j,0,-50,0);pa.setXYZ(j+1,0,-50,0);ca.setXYZ(j,0,0,0);ca.setXYZ(j+1,0,0,0);continue}
   const p=b.pts[i],pa0=b.pts[Math.max(0,i-1)],pb=b.pts[Math.min(n-1,i+1)];tn.subVectors(pb,pa0);vw.subVectors(cp,p);sd.crossVectors(tn,vw);
   const L=sd.length()||1,k=i/(n-1),ww=b.w*wk*(b.amp?(.45+.55*Math.min(1,k*12))*(1+.5*k):(.35+.65*Math.min(1,k*5))*(1-.5*k*k));sd.multiplyScalar(ww/L);
   pa.setXYZ(j,p.x+sd.x,p.y+sd.y,p.z+sd.z);pa.setXYZ(j+1,p.x-sd.x,p.y-sd.y,p.z-sd.z);ca.setXYZ(j,col.r*f,col.g*f,col.b*f);ca.setXYZ(j+1,col.r*f,col.g*f,col.b*f)}}
 return{
  bolt(ax,ay,az,bx,by,bz,col,o){let b=null;for(const x of B)if(!x.on){b=x;break}if(!b){b=B[0];for(const x of B)if(x.t/x.life>b.t/b.life)b=x}
   b.on=true;b.A.set(ax,ay,az);b.B.set(bx,by,bz);b.col.setHex(col);b.w=o.w||.08;b.life=o.life||.2;b.jag=o.jag||.3;b.amp=o.amp||0;b.n=Math.max(2,Math.min(P,o.n||12));b.sc=o.sc==null?1:o.sc;b.t=0;b.rt=.04;path(b);live++;return b},
  update(dt,S){if(!live)return;live=0;for(const b of B){if(!b.on)continue;b.t+=dt;if(b.t>=b.life){b.on=false;dirty=true;continue}live++;
   const dz=S*dt*b.sc;if(dz){b.A.z+=dz;b.B.z+=dz;for(const p of b.pts)p.z+=dz}b.rt-=dt;if(b.rt<=0){b.rt=.04;path(b)}}},
  sync(){if(!live&&!dirty)return;if(!glow){shade=mk(1);glow=mk();core=mk()}dirty=false;/* sulla neve sommare luce da' solo bianco: li' il fulmine e' pieno e saturo, anima chiara e contorno scuro (5.2.0) */const sn=true;if(sn!==snow){snow=sn;for(const m of[glow,core])m.material.blending=sn?THREE.NormalBlending:THREE.AdditiveBlending}
   for(let i=0;i<N;i++){const b=B[i];let f=0;if(b.on){const q=b.t/b.life;f=(Math.random()<.16?.45:1)*(1-q*q)}
    cg.copy(b.col).multiplyScalar(HG*.24);cc.copy(WH).lerp(b.col,.45).multiplyScalar(HG*.95);if(sn){cg.copy(b.col);if(!(cg.r>.6&&cg.b>.9)){cg.g*=.72;cg.b*=.2}cc.setRGB(1.25,1.2,.9);const q=Math.sqrt(f);ribbon(shade,i,b,3.4*q,DK,1);ribbon(glow,i,b,2.3*q,cg,1);ribbon(core,i,b,.8*f,cc,1);continue}
    ribbon(shade,i,b,1.9*f,DK,1);ribbon(glow,i,b,2.8,cg,f);ribbon(core,i,b,1,cc,f)}
   for(const m of[shade,glow,core]){m.geometry.attributes.position.needsUpdate=true;m.geometry.attributes.color.needsUpdate=true;m.visible=live>0}},
  clear(){for(const b of B)b.on=false;dirty=live>0;live=0},
  get n(){return live},hit:new Set(),ln:[],st:[]}})();
