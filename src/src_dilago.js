//@@DATA
//@@CODE
/* ================= DILAGO, boss di Persona (4.3.0, richiesta utente: non piu' un polpo) =================
 Un rover evoluto fino a perdere la forma: una massa viva tra un frutto troppo maturo e un'infezione. Niente occhi, niente zampe, niente tentacoli: non e' un animale.
 Il corpo e' UNA mesh (sfera a 1280 triangoli, colori per vertice) deformata nello shader (DLU): ribolle, si gonfia (uInf), si scioglie (uMelt), si spacca davanti come un frutto (uOpen)
 e mostra polpa, semi e nocciolo luminoso. r.mant gruppo della massa, r.eye e r.siph punti vuoti (spaccatura e cima), r.ten 8 colonie [{a,g,b}] che gli girano attorno,
 r.bub bolle che crescono e scoppiano, r.core nocciolo. Del rover restano solo sagome (r.wr) che si travedono nella melma: mai evidenti (richiesta utente).
 Mosse (chiavi interne di prima): whip = si scioglie e allaga le corsie segnate; grab = contagio, macchie che ti inseguono una dopo l'altra e scoppiano; ink = si divide e lancia pezzi di se'. */
/* 4.7.1 (scelta dell'utente): il corpo e' carne livida, il fluo sta SOLO nelle bolle e nel nocciolo. FLM(c) = materiale con opacita' 0.35 senza trasparenza: marcatore alfa, lo shader finale aggiunge FLESHPAL. */
const FLK=.35,DLC={a:0x7a3444,b:0x864552,c:0x4a1a2c,d:0x260c1a};
const FLM=c=>MC['fl'+c]||(MC['fl'+c]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,metalness:0,opacity:FLK}));
const DLU={uT:{value:0},uInf:{value:0},uMelt:{value:0},uOpen:{value:0}};
function dlBody(){if(!GEO.dlB){const g=new THREE.IcosahedronGeometry(1,7),p=g.attributes.position,n=p.count,c=new Float32Array(n*3),A=[DLC.a,DLC.b,DLC.c,DLC.d,0x86404a].map(h=>new THREE.Color(h));
  for(let i=0;i<n;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;
   const v=Math.sin(x*5.1+z*3.3)+Math.sin(y*6.3-x*2.7)+Math.sin(z*5.7+y*4.1),m=Math.sin(x*11+y*7)*Math.sin(z*9-y*8);let q=A[0];if(y<-.45+.18*Math.sin(x*6+z*5))q=A[2];if(Math.abs(v)<.13)q=A[3];else if(v>1.5)q=A[1];else if(m>.72)q=A[4];
   for(let k=0;k<3;k++){c[(i+k)*3]=q.r;c[(i+k)*3+1]=q.g;c[(i+k)*3+2]=q.b}}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));GEO.dlB=g}
 if(!MC.dlM){const m=MC.dlM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.92,metalness:0,opacity:FLK});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,DLU);s.vertexShader='uniform float uT,uInf,uMelt,uOpen;varying float vK;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 n0=normalize(position);
   float f=.15*sin(n0.x*3.1+uT*1.3)*sin(n0.y*2.7-uT*.9+1.)+.11*sin(n0.z*4.3+uT*1.7+n0.x*2.)+.07*sin(n0.y*7.+uT*2.6+n0.z*5.)+.05*sin(n0.x*9.-uT*2.1);
   float dn=max(0.,-n0.y),dF=dot(n0,vec3(0.,.17,.985)),ca=uOpen*smoothstep(.74,.95,dF),li=uOpen*smoothstep(.5,.7,dF)*(1.-smoothstep(.7,.86,dF));vK=ca;
   vec3 transformed=n0*vec3(1.32,1.42,1.26)*(1.+f+.24*uInf+.2*li);transformed.xz*=1.+.62*pow(dn,1.4)+uMelt*(.75+.5*dn);transformed.y*=1.-.86*uMelt;
   transformed.z-=ca*1.15;transformed.y+=.1+.12*sin(uT*1.9)*(1.-uMelt);transformed.y=max(transformed.y-uMelt*.7,-1.1);`);
   s.fragmentShader='varying float vK;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.42,.06),smoothstep(.12,.4,vK));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.95,.08),smoothstep(.72,.95,vK));')}}
 return new THREE.Mesh(GEO.dlB,MC.dlM)}
/* macchia: contorno irregolare, bordo di carne e cuore scuro; usata sotto il boss, nelle corsie allagate e nel contagio */
function dlPud(){if(!GEO.dlP){const V=[],N=20,r=k=>.5*(1+.13*Math.sin(k*2.3)+.09*Math.sin(k*3.7+1));for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832;V.push(0,0,0,Math.cos(b)*r((k+1)%N),0,Math.sin(b)*r((k+1)%N)*-1,Math.cos(a)*r(k),0,-Math.sin(a)*r(k))}
  for(let i=0;i<V.length;i+=9){const t=[V[i+3],V[i+4],V[i+5]];V[i+3]=V[i+6];V[i+4]=V[i+7];V[i+5]=V[i+8];V[i+6]=t[0];V[i+7]=t[1];V[i+8]=t[2]}
  GEO.dlP=new THREE.BufferGeometry();GEO.dlP.setAttribute('position',new THREE.Float32BufferAttribute(V,3));GEO.dlP.computeVertexNormals()}
 const g=new THREE.Group();[[DLC.a,1,.012],[DLC.d,.86,.022],[DLC.c,.52,.032]].forEach(([c,s,y],i)=>{const m=new THREE.Mesh(GEO.dlP,MC['dl'+c]||(MC['dl'+c]=new THREE.MeshStandardMaterial({color:c,roughness:1,side:THREE.DoubleSide,opacity:FLK})));m.scale.set(s,1,s);m.position.y=y;m.rotation.y=i*1.9;g.add(m)});return g}
function dlBuild(r,g,b){const pink=MS(0xff3cac),lime=MS(0xd8ff3c),dk=MS(0x2a3a20),gr=MS(0x8ad62a);
 r.pud=dlPud();r.pud.scale.set(6,1,5.6);g.add(r.pud);r.mant=new THREE.Group();r.mant.position.y=1.15;g.add(r.mant);r.dlB=dlBody();r.mant.add(r.dlB);
 r.eye=new THREE.Object3D();r.eye.position.set(0,.3,1);r.siph=new THREE.Object3D();r.siph.position.set(0,1.7,.2);r.mant.add(r.eye);r.mant.add(r.siph);
 r.core=P('sph',GL(0xd8ff3c),.5,.6,.4,0,.28,.32,r.mant);r.seed=new THREE.Group();r.seed.position.set(0,.28,.45);r.mant.add(r.seed);for(let k=0;k<7;k++){const a=k*.9;P('oct',dk,.13,.26,.1,Math.cos(a)*.42,Math.sin(a)*.5,0,r.seed).rotation.z=a-1.57}
 r.bub=[];for(let k=0;k<9;k++){const a=k*2.4,y=-.3+(k*.37%1.5),q=P('sph',k%3===0?lime:k%3===1?pink:gr,.4,.4,.4,Math.cos(a)*(1.35-.25*Math.abs(y)),y,Math.sin(a)*(1.25-.25*Math.abs(y)),r.mant);r.bub.push({q,p:k*.73,s:.26+.09*(k%4)})}
 /* resti del rover, appena intravisti (richiesta utente): sagome scure e sporche a filo della superficie, affiorano solo quando la massa si assottiglia */
 r.wr=new THREE.Group();r.mant.add(r.wr);{const w1=FLM(DLC.d),w2=MS(0x2a3a20),c=new THREE.Group();c.position.set(.98,.12,.42);c.rotation.set(.3,.6,1);r.wr.add(c);for(let k=0;k<4;k++)P('box',k&1?w1:w2,.3,.13,.3,0,-.36+k*.24,0,c);const p=P('box',w1,.6,.42,.1,-.78,.55,.62,r.wr);p.rotation.set(-.3,-.8,.4);P('cyl6',w2,.4,.14,.4,-.3,.95,-.95,r.wr).rotation.set(1.2,0,.4)}
 r.ten=[];for(let k=0;k<8;k++){const a=k*.785+.39,q=new THREE.Group();q.position.set(Math.sin(a)*2,0,Math.cos(a)*1.9);g.add(q);P('sph',FLM(k%2?DLC.a:DLC.c),1,.62,.9,0,.1,0,q);const t=P('sph',k%2?lime:pink,.34,.34,.34,.1,.42,.12,q);P('sph',FLM(DLC.b),.6,.4,.6,.42,.05,-.2,q);r.ten.push({a,g:q,b:t})}}
/* movimento comune (gioco, ingresso, bestiario): inf gonfio, melt sciolto, op spaccatura */
function dlPose(e,dt,inf,melt,op){const r=e.r;DLU.uT.value+=dt*(1+inf);DLU.uInf.value=inf;DLU.uMelt.value=melt;DLU.uOpen.value=op;MC.dlM.emissive.copy(r.bM.emissive);MC.dlM.emissiveIntensity=r.bM.emissiveIntensity;
 const h=e.bs&&e.bs.imp?.55:1;MC.dlM.color.setRGB(h,h*(h<1?.7:1),h);r.core.visible=r.seed.visible=op>.12;if(op>.12){const k=Math.min(1,op*1.2);r.core.scale.set(.5*k*(1+.12*Math.sin(e.t*6)),.6*k,.4*k);r.seed.scale.setScalar(k)}
 const s1=1-melt;for(const o of r.bub){const u=(e.t*.45+o.p)%1,k=u<.86?Math.sin(u/.86*1.57):(1-u)/.14*1.5;o.q.scale.setScalar(Math.max(.01,o.s*k*(1+inf*.6)*Math.max(.05,s1)))}
 r.wr.rotation.y+=dt*.16;r.wr.position.y=Math.sin(e.t*.7)*.1-melt*.6;r.wr.scale.setScalar(.93+.09*Math.sin(e.t*.8)-.1*inf);r.pud.scale.set((6+melt*3+.25*Math.sin(e.t*1.7)),1,(5.6+melt*2.6+.25*Math.cos(e.t*1.4)));r.pud.rotation.y+=dt*.05}
function dlTen(e,k,rad,s){const q=e.r.ten[k],a=q.a+e.t*.12;q.g.position.set(Math.sin(a)*rad,0,Math.cos(a)*rad*.95);const w=1+.14*Math.sin(e.t*2.6+k*1.3);q.g.scale.set(Math.max(.001,s*w),Math.max(.001,s*(2-w)),Math.max(.001,s*w));q.b.scale.setScalar(.34*(1+.35*Math.sin(e.t*4+k*2)))}
function dlAnim(e,dt){const b=e.bs,r=e.r,c=e.chg;
 if(b.st==='enter'&&b.iq){/* ingresso (vrIntro): a ogni tamburo spunta una colonia, poi confluiscono e la massa sale; b.idep profondita', b.ilid spaccatura, b.iinf gonfiore */e.m.visible=!!b.ivis;const t=b.ct,up=1-b.idep/4.6;
  r.mant.position.y=1.15;r.mant.visible=up>.01;dlPose(e,dt,b.iinf,Math.max(0,1-up),b.ilid);const cv=sat((t-b.iq.TA+.2)/(b.iq.EM-b.iq.TA));r.pud.scale.multiplyScalar(Math.max(.05,Math.min(1,.12*b.beatN)));r.pud.scale.y=1;
  r.ten.forEach((q,k)=>{const a=b.ta&&b.ta[k];let s=0,rad=lerp(4.4,1.9,E.ioC(cv));if(a){const u=(t-a.t0)/a.d;s=u<=0?0:u<1?E.outB(u)*1.15:1.15;const v=(t-a.sl)/.25;if(v>0)rad+=Math.sin(Math.min(1,v)*3.14)*1.5}dlTen(e,k,rad,s*lerp(1,.72,cv))});return}
 const tl=b.st==='tele',rc=b.st==='rec',fl=b.atk==='whip'||b.atk==='file',ct=b.atk==='grab',sp=b.atk==='ink'||b.atk==='nova'||b.atk==='summon'||b.atk==='rain'||b.atk==='lanes';/* ogni mossa ha la sua posa: si gonfia prima di lanciare */
 b.dM=damp(b.dM||0,fl?(tl?.25+.45*c:rc&&b.tt>.3?.85:0):0,rc?9:5,dt);b.dI=damp(b.dI||0,sp&&tl?c:ct&&tl?.4*c:0,7,dt);b.dO=damp(b.dO||0,ct&&(tl||rc&&b.tt>.4)||b.atk==='volley'&&tl||b.st==='sgn'?1:sp&&rc?.5:.0,5,dt);
 dlPose(e,dt,b.dI,b.dM,b.dO);r.mant.position.y=1.15;r.mant.rotation.y=damp(r.mant.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),3,dt);r.mant.rotation.z=Math.sin(e.t*.8)*.05;for(let k=0;k<8;k++)dlTen(e,k,1.9+b.dM*1.7+.12*Math.sin(e.t+k),.72+b.dM*.5)}
/* --- allagamento: la massa corre lungo la corsia, travolge e lascia uno strato appiccicoso --- */
const DLF=[],DLN=10;
function dlfMk(){const g=new THREE.Group(),s=[];for(let i=0;i<DLN;i++){const q=dlPud(),m=P('sph',i%3===1?MS(i%2?0xff3cac:0xd8ff3c):FLM(i%2?DLC.a:DLC.b),i%3===1?.36:.8,.34,i%3===1?.36:.9,i%3===1?(i%2?.45:-.45):(i%3-1)*.35,.1,0,q);q.userData.m=m;g.add(q);s.push(q)}const h=new THREE.Group();g.add(h);P('sph',FLM(DLC.a),1.55,1.25,1.5,0,.25,0,h);P('sph',FLM(DLC.b),1.1,.8,1,.45,.2,.45,h);P('sph',MS(0xd8ff3c),.5,.5,.5,-.4,.65,.4,h);g.userData.s=s;g.userData.h=h;return g}
function dlFlow(x,e,d,delay){DLF.push({x,z0:e.z+1.4,t:-delay,d,m:null,hit:0,st:0})}
/* --- contagio: una macchia sotto il rover si gonfia e scoppia, poi ne nasce un'altra dove sei andato --- */
const DLS=[];
function dlsMk(){const g=dlPud(),q=new THREE.Group();g.add(q);P('sph',MS(0xff3cac),1,.8,1,0,.1,0,q);P('sph',MS(0xd8ff3c),.5,.5,.5,.12,.42,.15,q);P('sph',MS(0x8ad62a),.6,.4,.5,-.38,.05,.2,q);g.userData.q=q;return g}
function dlSpot(x,n,d,pre){DLS.push({x,z:-.4,n,d,pre,t:0,m:null,w:null,hit:0})}
function dlTick(dt){
 for(let i=DLF.length-1;i>=0;i--){const o=DLF[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('dlflow',dlfMk);SND.es('h_goo',o.x,-6)}
  const u=sat(o.t/.46),fr=lerp(o.z0,1.6,u*u*(1.6-.6*u)),L=1.6-o.z0,out=sat((o.t-1.5)/.5),h=o.m.userData.h;h.visible=u<1||o.t<.62;h.position.set(o.x+Math.sin(o.t*22)*.08,0,fr);h.scale.set(1+.12*Math.sin(o.t*30),(u<1?1:1-(o.t-.46)/.16)*(1+.2*Math.sin(o.t*26)),1.1);
  o.m.userData.s.forEach((q,j)=>{const z=o.z0+(j+.5)/DLN*L,k=sat((fr-z)/1.4)*(1-out);q.visible=k>.01;q.position.set(o.x,.05+j*.004,z);q.rotation.y=j*1.7;q.scale.set(1.62*k,1,L/DLN*2.1*k);q.userData.m.scale.y=.34*(1+.4*Math.sin(o.t*7+j*1.9))*k});
  if(u<1&&SV.fx&&Math.random()<dt*50)SG.add({x:o.x+rnd(-.7,.7),y:.5,z:fr,vx:rnd(-2,2),vy:rnd(2,5),vz:rnd(0,3),g:13,life:.5,s0:.1,s1:.02,c:CC(Math.random()<.6?0xff3cac:0xd8ff3c),k:.9,scroll:0});
  if(!o.hit&&fr>-.9){o.hit=1;shake(.26);fovKick=2;SND.boom(o.x,-1,.6,false);HAPT.play([18,30,12]);if(!dying&&Math.abs(R.x-o.x)<BHW&&hurt(o.d.dmg*.9,false)>0)stApply('visco',1.8)}
  else if(o.hit&&!o.st&&o.t<1.5&&!dying&&Math.abs(R.x-o.x)<.7){o.st=1;stApply('visco',.9)}
  if(out>=1){put('dlflow',o.m);DLF.splice(i,1)}}
 for(let i=DLS.length-1;i>=0;i--){const o=DLS[i];o.t+=dt;if(!o.m){o.m=get('dlspot',dlsMk);o.m.position.set(o.x,.015,o.z);o.w=get('vgring',()=>{const r=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.7,depthWrite:false}));r.rotation.x=Math.PI/2;return r});o.w.position.set(o.x,.06,o.z);o.w.scale.set(2.2,2.2,.5);SND.es('lock',o.x,o.z)}
  const u=sat(o.t/o.pre),q=o.m.userData.q,out=sat((o.t-o.pre-.25)/.5),k=(.35+.65*u)*(1-out);o.m.scale.set(2.2*k,1,2.2*k);const sw=o.hit?Math.max(.01,1-(o.t-o.pre)/.1):u*u*(1+.16*Math.sin(o.t*(18+22*u)));q.scale.set(.42*sw,1.25*sw,.42*sw);q.visible=sw>.02;
  o.w.visible=!o.hit;o.w.material.opacity=.35+.4*Math.abs(Math.sin(o.t*14));
  if(!o.hit&&o.t>=o.pre){o.hit=1;shake(.2);SND.es('h_goo',o.x,o.z);eFlash(o.x,.5,o.z,0xff3cac,2.2,.16);for(let j=0;j<(SV.fx?16:8);j++)SG.add({x:o.x,y:.5,z:o.z,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(-3,3),g:13,life:rnd(.4,.7),s0:.12,s1:.03,c:CC(Math.random()<.6?0xff3cac:0xd8ff3c),k:1,scroll:0});
   if(!dying&&Math.abs(R.x-o.x)<1.05&&hurt(o.d.dmg*.55,false)>0)stApply('veleno',2.2,{dps:o.d.dmg*.05});
   if(o.n>1&&AR.boss){const dx=clamp(R.x-o.x,-1.9,1.9);dlSpot(clamp(Math.abs(dx)<.5?R.x:o.x+dx,-XMAX,XMAX),o.n-1,o.d,Math.max(.5,o.pre*.92))}}
  if(out>=1){put('dlspot',o.m);put('vgring',o.w);DLS.splice(i,1)}}}
function dlClear(){for(const o of DLF)if(o.m)put('dlflow',o.m);for(const o of DLS){if(o.m)put('dlspot',o.m);if(o.w)put('vgring',o.w)}DLF.length=DLS.length=0}
/* morte: scoppia come un frutto marcio, schizzi ovunque e una macchia che resta */
function dlDie(e){for(let i=0;i<(SV.fx?70:36);i++){const a=rnd(0,6.28),v=rnd(3,11);SG.add({x:e.x+Math.cos(a),y:rnd(.6,3.4),z:e.z+Math.sin(a),vx:Math.cos(a)*v,vy:rnd(3,9),vz:Math.sin(a)*v*.8,g:13,life:rnd(.8,1.5),s0:rnd(.12,.3),s1:.03,c:CC(pick([0xff3cac,0xff3cac,0xd8ff3c,0x8ad62a,0xff8ad0])),k:1,scroll:0})}fx.ring(e.x,.06,e.z,0xff3cac,9,.9);fx.ring(e.x,.06,e.z,0xd8ff3c,6,.7)}
