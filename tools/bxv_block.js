/* anteprima 3D della creatura (giradischi): retinatura e tavolozza del suo pianeta, si ruota col dito.
   Tutte le creature hanno la stessa grandezza apparente (area media della sagoma misurata sulla GPU una volta
   sola), con un piccolo scarto (BXSZ) che dice quale e' piu' grande; un controllo sul cilindro che le contiene
   garantisce che non escano mai dal riquadro, da qualunque lato e inclinazione le si guardi. */
const BXV={ok:false,W:200,H:150,t:0,acc:0,cache:{},yaw:-.5,pitch:.2,vy:0,dir:1,idle:9,drag:null,raf:0,rl:0,frz:0,
 P0:.2,PMIN:.02,PMAX:.78,D:6.4,FOV:30,T:1.62};
/* scarto di grandezza: dalla stazza reale (unita' di gioco) a un fattore tra .86 e 1.12, in scala logaritmica */
const BXSZ={m0:.45,m1:9,f0:.86,f1:1.12,cls:[[.75,'XS'],[1.25,'S'],[2,'M'],[3.4,'L'],[1/0,'XL']]};
function bxSzF(mr){return lerp(BXSZ.f0,BXSZ.f1,sat(Math.log(mr/BXSZ.m0)/Math.log(BXSZ.m1/BXSZ.m0)))}
function bxSzC(mr){const c=BXSZ.cls;for(let i=0;i<c.length;i++)if(mr<c[i][0])return i;return c.length-1}
function bxvInit(){if(BXV.ok||BXV.fail)return;
 try{BXV.r=new THREE.WebGLRenderer({canvas:ui('bxC'),antialias:false,alpha:false,powerPreference:'low-power'});BXV.r.setPixelRatio(1);BXV.r.setSize(BXV.W,BXV.H,false);
  const sc=BXV.sc=new THREE.Scene();sc.background=new THREE.Color(0x05070b);sc.add(new THREE.HemisphereLight(0xffffff,0x334455,1.05));const l=new THREE.DirectionalLight(0xffffff,1.25);l.position.set(3,5,4);sc.add(l);BXV.rim=new THREE.PointLight(0xffffff,1.2,12);BXV.rim.position.set(-2.5,2,-2.5);sc.add(BXV.rim);
  BXV.cam=new THREE.PerspectiveCamera(BXV.FOV,BXV.W/BXV.H,.1,80);
  /* pedana girevole: disco, anello del colore della creatura e tacche che ruotano col modello (si vede il giro anche sulle forme simmetriche) */
  const tn=BXV.turn=new THREE.Group();sc.add(tn);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.28,.1,40),MS(0x151b24));ped.position.y=-.05;tn.add(ped);
  BXV.ring=new THREE.Mesh(new THREE.TorusGeometry(1.2,.02,4,64),new THREE.MeshBasicMaterial({color:0x00e5ff}));BXV.ring.rotation.x=Math.PI/2;BXV.ring.position.y=.01;tn.add(BXV.ring);
  const NT=24,nt=BXV.notch=new THREE.InstancedMesh(new THREE.BoxGeometry(.035,.012,.13),new THREE.MeshBasicMaterial({color:0x334455}),NT),o3=new THREE.Object3D();
  for(let i=0;i<NT;i++){const a=i/NT*Math.PI*2,r=i?1.07:1.02;o3.position.set(Math.sin(a)*r,.006,Math.cos(a)*r);o3.rotation.set(0,a,0);o3.scale.set(i?1:1.6,1,i?1:1.9);o3.updateMatrix();nt.setMatrixAt(i,o3.matrix)}
  tn.add(nt);
  BXV.piv=new THREE.Group();sc.add(BXV.piv);
  if(!PVW.ok)pvInit();
  if(PVW.ok){BXV.rt=new THREE.WebGLRenderTarget(BXV.W,BXV.H,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
   BXV.mat=new THREE.ShaderMaterial({uniforms:{t:{value:BXV.rt.texture},pal:{value:[...Array(16)].map(()=>new THREE.Color())},sig:{value:1},time:{value:0},res:{value:new THREE.Vector2(BXV.W,BXV.H)}},vertexShader:PVW.mat.vertexShader,fragmentShader:PVW.mat.fragmentShader,depthTest:false,depthWrite:false});
   BXV.qs=new THREE.Scene();BXV.qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),BXV.mat));BXV.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1)}
  bxvInput();BXV.ok=true}catch(err){BXV.fail=true}}
/* parti che non contano per la grandezza: nascoste, additive (aloni, cariche) o quasi trasparenti */
function bxSkip(o,root){for(let p=o;p;p=p.parent){if(!p.visible)return true;if(p===root)break}const mt=o.material;return !!(mt&&(mt.blending===THREE.AdditiveBlending||(mt.transparent&&mt.opacity<.3)))}
/* misura una volta per modello (in userData.bxm): cilindro verticale che lo contiene (centro, raggio, altezze)
   e area media della sagoma vista da 4 lati, in unita' di gioco */
function bxMeas(m){if(m.userData.bxm)return m.userData.bxm;
 const par=m.parent,p=m.position.clone(),r=m.rotation.clone(),s=m.scale.clone();if(par)par.remove(m);m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);m.visible=true;m.updateMatrixWorld(true);
 const v=new V3(),im=new THREE.Matrix4(),wm=new THREE.Matrix4(),pts=[],skip=[];let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0,z0=1/0,z1=-1/0;
 m.traverse(o=>{if(!o.isMesh)return;if(bxSkip(o,m)){if(o.visible){o.visible=false;skip.push(o)}return}
  const pa=o.geometry.attributes.position,n=o.isInstancedMesh?o.count:1;
  for(let k=0;k<n;k++){if(o.isInstancedMesh){o.getMatrixAt(k,im);wm.multiplyMatrices(o.matrixWorld,im)}else wm.copy(o.matrixWorld);
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(wm);pts.push(v.x,v.y,v.z);
    if(v.x<x0)x0=v.x;if(v.x>x1)x1=v.x;if(v.y<y0)y0=v.y;if(v.y>y1)y1=v.y;if(v.z<z0)z0=v.z;if(v.z>z1)z1=v.z}}});
 if(!pts.length){x0=y0=z0=-.5;x1=y1=z1=.5}
 const cx=(x0+x1)/2,cz=(z0+z1)/2;let rh=.05;for(let i=0;i<pts.length;i+=3){const d=Math.hypot(pts[i]-cx,pts[i+2]-cz);if(d>rh)rh=d}
 const h=Math.max(.05,y1-y0);
 /* sagoma: 4 viste ortografiche (inclinazione 20 gradi) in un bersaglio 128x128, una sola lettura */
 let A=0;try{const S=128,Q=64,rt=BXV.srt||(BXV.srt=new THREE.WebGLRenderTarget(S,S,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true})),
   ss=BXV.ss||(BXV.ss=new THREE.Scene()),R0=Math.hypot(rh,h/2)*1.03,oc=new THREE.OrthographicCamera(-R0,R0,R0,-R0,.01,R0*8),
   c=new V3(cx,(y0+y1)/2,cz),buf=BXV.sbuf||(BXV.sbuf=new Uint8Array(S*S*4)),rr=BXV.r,ac=rr.autoClear;
  ss.overrideMaterial=BXV.smat||(BXV.smat=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));ss.add(m);
  rt.scissorTest=false;rt.viewport.set(0,0,S,S);rr.setRenderTarget(rt);rr.setClearColor(0x000000,1);rr.clear();rr.autoClear=false;rt.scissorTest=true;
  for(let q=0;q<4;q++){const a=q*Math.PI/4,el=.35;oc.position.set(c.x+Math.sin(a)*Math.cos(el)*R0*3,c.y+Math.sin(el)*R0*3,c.z+Math.cos(a)*Math.cos(el)*R0*3);oc.lookAt(c);oc.updateMatrixWorld();
   rt.viewport.set((q&1)*Q,(q>>1)*Q,Q,Q);rt.scissor.copy(rt.viewport);rr.setRenderTarget(rt);rr.render(ss,oc)}
  rr.autoClear=ac;rt.scissorTest=false;rr.readRenderTargetPixels(rt,0,0,S,S,buf);rr.setRenderTarget(null);ss.remove(m);
  const cnt=[0,0,0,0];for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(buf[(y*S+x)*4]>127)cnt[(x>=Q?1:0)+(y>=Q?2:0)]++;
  A=cnt.reduce((a,b)=>a+b,0)/4/(Q*Q)*(2*R0)*(2*R0)}catch(err){A=0}
 if(!(A>0))A=2*rh*h*.6;
 for(const o of skip)o.visible=true;if(m.parent)m.parent.remove(m);m.position.copy(p);m.rotation.copy(r);m.scale.copy(s);if(par)par.add(m);
 /* stazza: media geometrica tra sagoma (pieno) e ingombro (cilindro), cosi' le forme rade non diventano giganti */
 const E=Math.sqrt(2*rh*h),Sa=Math.sqrt(A),mr=Math.sqrt(Sa*E);
 return m.userData.bxm={cx,cz,y0,h,rh,A,E,mr}}
/* fattore di scala: grandezza apparente comune x scarto per stazza, limitato perche' il cilindro (con margine
   per le animazioni) resti nel riquadro a ogni inclinazione permessa */
function bxFit(m,fly){const b=bxMeas(m),lift=fly?.3:0,want=BXV.T/b.mr*bxSzF(b.mr),cam=BXV.fc||(BXV.fc=new THREE.PerspectiveCamera(BXV.FOV,BXV.W/BXV.H,.1,80)),v=new V3();
 const ok=k=>{const rh=b.rh*k*1.06,ya=lift-b.h*k*.04,yb=lift+b.h*k*1.06,ty=lift+b.h*k/2;
  for(const pt of[BXV.PMIN,BXV.P0,(BXV.P0+BXV.PMAX)/2,BXV.PMAX]){bxCamAt(cam,pt,ty);
   for(let j=0;j<20;j++){const a=j/20*Math.PI*2;for(const y of[ya,yb]){v.set(Math.sin(a)*rh,y,Math.cos(a)*rh).project(cam);if(v.x<-.92||v.x>.92||v.y>.86||v.y<-.9)return false}}}return true};
 let k=want;if(!ok(k)){let lo=0,hi=k;for(let i=0;i<22;i++){const md=(lo+hi)/2;if(ok(md))lo=md;else hi=md}k=lo}
 return{k,want,cx:b.cx,cz:b.cz,oy:-b.y0+lift/k,ty:lift+b.h*k/2,lift,mr:b.mr,cls:bxSzC(b.mr)}}
function bxCamAt(c,pt,ty){c.position.set(0,ty+Math.sin(pt)*BXV.D,Math.cos(pt)*BXV.D);c.lookAt(0,ty,0);c.updateMatrixWorld();c.updateProjectionMatrix()}
function bxvShow(id){bxvInit();if(!BXV.ok)return;const i=bxInfo(id),s=SPEC[id];
 if(BXV.m)BXV.piv.remove(BXV.m);
 let m=BXV.cache[id];if(!m){m=s?buildSpecies(s):buildEnemy(id);BXV.cache[id]=m}
 m.visible=true;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);if(m.userData.b&&m.userData.b.emissive)m.userData.b.emissive.setHex(0);
 const f=bxFit(m,i.d.y>.3);BXV.piv.add(m);BXV.m=m;BXV.f=f;BXV.piv.scale.setScalar(f.k);m.position.set(-f.cx,f.oy,-f.cz);BXV.oy=f.oy;
 BXV.yaw=-.5;BXV.pitch=BXV.P0;BXV.vy=0;BXV.dir=1;BXV.idle=0;BXV.rst=0;BXV.drag=null;BXV.frz=0;
 BXV.ring.material.color.setHex(i.d.acc);BXV.notch.material.color.setHex(i.d.acc).lerp(CC(0x151b24),.62);BXV.rim.color.setHex(i.d.acc);BXV.pal=PLANETS[i.pl].pal;
 const sz=ui('bxSz'),ci=f.cls;sz.querySelectorAll('i').forEach((e,j)=>e.classList.toggle('on',j<=ci));sz.querySelector('b').textContent=BXSZ.cls[ci][1];
 sz.setAttribute('aria-label','Taglia '+BXSZ.cls[ci][1]);ui('bxC').setAttribute('aria-label',i.name+', modello 3D: trascina per ruotarlo');
 const hn=ui('bxHint');hn.classList.remove('off');clearTimeout(BXV.hT);BXV.hT=setTimeout(()=>hn.classList.add('off'),3200);
 BXV.e={t:0,r:m.userData.r,m,d:i.d,vx:0,chg:0,rc:{x:0,v:0},yaw:0,x:0,z:-12,pv:1};BXV.s=s;BXV.t=0;BXV.acc=0;bxvStep(0)}
/* comandi: trascina = ruota (orizzontale) e inclina (verticale), lancio con inerzia, dopo 2,2 s riprende il giro
   da solo nel verso dell'ultimo lancio, doppio tocco = vista iniziale; frecce da tastiera */
function bxvInput(){const cv=ui('bxC');let tap=0,tx=0,ty=0;
 const hot=()=>{if(!BXV.raf){BXV.rl=performance.now();BXV.raf=requestAnimationFrame(bxvRaf)}};
 cv.addEventListener('pointerdown',e=>{if(BXV.drag!=null)return;const now=performance.now();
  if(now-tap<320&&Math.hypot(e.clientX-tx,e.clientY-ty)<24){BXV.rst=1;BXV.vy=0;tap=0}else{tap=now;tx=e.clientX;ty=e.clientY}
  BXV.drag=e.pointerId;BXV.lx=e.clientX;BXV.ly=e.clientY;BXV.lt=now;BXV.vy=0;BXV.idle=0;ui('bxHint').classList.add('off');
  try{cv.setPointerCapture(e.pointerId)}catch(_){}hot()});
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==BXV.drag)return;const now=performance.now(),dx=e.clientX-BXV.lx,dy=e.clientY-BXV.ly,dts=Math.max(8,now-BXV.lt)/1000,k=5.4/Math.max(160,cv.clientWidth);
  if(Math.abs(dx)+Math.abs(dy)>2)BXV.rst=0;BXV.yaw+=dx*k;BXV.pitch=clamp(BXV.pitch+dy*k*.8,BXV.PMIN,BXV.PMAX);BXV.vy=lerp(BXV.vy,dx*k/dts,.5);if(Math.abs(dx)>.5)BXV.dir=Math.sign(dx);BXV.lx=e.clientX;BXV.ly=e.clientY;BXV.lt=now;BXV.idle=0});
 const end=e=>{if(e.pointerId!==BXV.drag)return;BXV.drag=null;BXV.idle=0;if(performance.now()-BXV.lt>90)BXV.vy=0;BXV.vy=clamp(BXV.vy,-12,12)};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('lostpointercapture',end);
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();
  BXV.vy=k[0]*3.2;if(k[0])BXV.dir=k[0];BXV.pitch=clamp(BXV.pitch+k[1]*.12,BXV.PMIN,BXV.PMAX);BXV.idle=0;ui('bxHint').classList.add('off');hot()})}
/* finche' il dito trascina o il modello gira per inerzia: disegno a ritmo di schermo (max 60) solo della piccola anteprima;
   il resto del tempo la anima il ciclo principale a 30 fps */
function bxvRaf(now){const hot=BXV.drag!=null||Math.abs(BXV.vy)>.35||BXV.rst;
 if(!hot||ui('bxD').hidden){BXV.raf=0;return}BXV.raf=requestAnimationFrame(bxvRaf);
 const ms=now-BXV.rl;if(ms<14)return;BXV.rl=now;bxvStep(Math.min(.05,ms/1000))}
function bxvDraw(dt){if(!BXV.ok||!BXV.m||BXV.raf)return;BXV.acc+=dt;if(BXV.acc<1/30-.004)return;const d=Math.min(.05,BXV.acc);BXV.acc=0;bxvStep(d)}
function bxvStep(d){if(!BXV.ok||!BXV.m)return;BXV.t+=d;
 if(BXV.drag==null){BXV.idle+=d;
  if(BXV.rst){const g=-.5+Math.round((BXV.yaw+.5)/(Math.PI*2))*Math.PI*2;BXV.yaw=damp(BXV.yaw,g,9,d);BXV.pitch=damp(BXV.pitch,BXV.P0,9,d);BXV.idle=0;if(Math.abs(BXV.yaw-g)<.004&&Math.abs(BXV.pitch-BXV.P0)<.004){BXV.yaw=g;BXV.pitch=BXV.P0;BXV.rst=0}}
  else{const au=sat((BXV.idle-2.2)/1.4),sp=.45*BXV.dir*au;BXV.vy*=Math.exp(-2.6*d);if(Math.abs(BXV.vy)<Math.abs(sp)&&au>0)BXV.vy=sp;BXV.yaw+=BXV.vy*d;
   if(Math.abs(BXV.vy)<=.45&&au===0)BXV.yaw+=0;if(au>0)BXV.pitch=damp(BXV.pitch,BXV.P0,1.2,d)}}
 if(BXV.frz){BXV.yaw=BXV.frz.y;BXV.pitch=BXV.frz.p}
 const e=BXV.e,r=e.r;e.t+=d;e.chg=Math.pow(Math.max(0,Math.sin(BXV.t*1.3)),4);let yy=0;
 if(BXV.s)yy=BXV.s.an(e,d,0,2.5);else yy=Math.sin(BXV.t*2)*.08;
 if(r&&r.ch){r.ch.visible=e.chg>.05;r.ch.scale.setScalar(.06+e.chg*.42)}
 BXV.m.position.y=BXV.oy+yy;BXV.piv.rotation.y=BXV.yaw;BXV.turn.rotation.y=BXV.yaw;BXV.ring.scale.setScalar(1+.04*Math.sin(BXV.t*3));
 bxCamAt(BXV.cam,BXV.pitch,BXV.f.ty);
 if(BXV.mat){BXV.r.setRenderTarget(BXV.rt);BXV.r.render(BXV.sc,BXV.cam);BXV.r.setRenderTarget(null);BXV.mat.uniforms.pal.value.forEach((c,j)=>c.setHex(BXV.pal[j]));BXV.mat.uniforms.time.value=BXV.t;BXV.r.render(BXV.qs,BXV.qc)}
 else BXV.r.render(BXV.sc,BXV.cam);BXV.drawn=(BXV.drawn||0)+1}
