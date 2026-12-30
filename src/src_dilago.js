//@@DATA
//@@CODE
/* ================= DILAGO, boss di Persona (4.3.0, richiesta utente: non piu' un polpo) =================
 Un rover evoluto fino a perdere la forma: una massa viva tra un frutto troppo maturo e un'infezione. Niente occhi, niente zampe, niente tentacoli: non e' un animale.
 Il corpo e' UNA mesh (sfera a 1280 triangoli, colori per vertice) deformata nello shader (DLU): ribolle, si gonfia (uInf), si scioglie (uMelt), si spacca davanti come un frutto (uOpen)
 e mostra polpa, semi e nocciolo luminoso. r.mant gruppo della massa, r.eye e r.siph punti vuoti (spaccatura e cima), r.ten 8 colonie [{a,g,b}] che gli girano attorno,
 r.bub bolle che crescono e scoppiano, r.core nocciolo. Del rover restano solo sagome (r.wr) che si travedono nella melma: mai evidenti (richiesta utente).
 4.11.0 (richiesta utente: animazioni del boss e degli attacchi molto migliori; idea di Claude): la massa recita. Molle (r.sq schiacciamento, r.tx/r.tz inclinazione, r.L quattro lobi che si gonfiano e si staccano, r.rp
 increspatura quando viene colpita); tutto cio' che lancia o allaga parte dal corpo. Sistemi istanziati: DLG carne (schizzi, sacche, gobbe), DLO bolle fluo, DLF colate (una mesh sola deformata nello shader).
 Tempi, danni e larghezze dei colpi non sono cambiati.
 Mosse (chiavi interne di prima): whip = si scioglie e allaga le corsie segnate; grab = contagio, macchie che ti inseguono una dopo l'altra e scoppiano; ink = si divide e lancia pezzi di se'. */
/* 4.7.1 (scelta dell'utente): il corpo e' carne livida, il fluo sta SOLO nelle bolle e nel nocciolo. FLM(c) = materiale con opacita' 0.35 senza trasparenza: marcatore alfa, lo shader finale aggiunge FLESHPAL. */
const FLK=.35,DLC={a:0x7a3444,b:0x864552,c:0x4a1a2c,d:0x260c1a};
const FLM=c=>MC['fl'+c]||(MC['fl'+c]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,metalness:0,opacity:FLK}));
const DLU={uT:{value:0},uInf:{value:0},uMelt:{value:0},uOpen:{value:0},uRp:{value:0},uLw:{value:.5},uL:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,1,0,0))}};
/* carne con colori per vertice (petali, colate, ostacoli): marcatore alfa come FLM */
const dlVM=()=>MC.dlV||(MC.dlV=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.9,metalness:0,opacity:FLK,side:THREE.DoubleSide}));
function dlBody(){if(!GEO.dlB){const g=new THREE.IcosahedronGeometry(1,7),p=g.attributes.position,n=p.count,c=new Float32Array(n*3),A=[DLC.a,DLC.b,DLC.c,DLC.d,0x86404a].map(h=>new THREE.Color(h));
  for(let i=0;i<n;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;
   const v=Math.sin(x*5.1+z*3.3)+Math.sin(y*6.3-x*2.7)+Math.sin(z*5.7+y*4.1),m=Math.sin(x*11+y*7)*Math.sin(z*9-y*8);let q=A[0];if(y<-.45+.18*Math.sin(x*6+z*5))q=A[2];if(Math.abs(v)<.13)q=A[3];else if(v>1.5)q=A[1];else if(m>.72)q=A[4];
   for(let k=0;k<3;k++){c[(i+k)*3]=q.r;c[(i+k)*3+1]=q.g;c[(i+k)*3+2]=q.b}}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));GEO.dlB=g}
 if(!MC.dlM){const m=MC.dlM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.92,metalness:0,opacity:FLK});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,DLU);s.vertexShader='uniform float uT,uInf,uMelt,uOpen,uRp,uLw;uniform vec4 uL[4];varying float vK;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 n0=normalize(position);
   float f=.15*sin(n0.x*3.1+uT*1.3)*sin(n0.y*2.7-uT*.9+1.)+.11*sin(n0.z*4.3+uT*1.7+n0.x*2.)+.07*sin(n0.y*7.+uT*2.6+n0.z*5.)+.05*sin(n0.x*9.-uT*2.1)+uRp*.13*sin(n0.y*11.+n0.x*4.-uT*19.);
   float dn=max(0.,-n0.y),dF=dot(n0,vec3(0.,.17,.985)),ca=uOpen*smoothstep(.74,.95,dF),li=uOpen*smoothstep(.5,.7,dF)*(1.-smoothstep(.7,.86,dF));vK=ca;
   vec3 transformed=n0*vec3(1.32,1.42,1.26)*(1.+f+.24*uInf+.2*li);transformed.xz*=1.+.62*pow(dn,1.4)+uMelt*(.75+.5*dn);transformed.y*=1.-.86*uMelt;
   for(int i=0;i<4;i++){float a=clamp((1.-dot(n0,uL[i].xyz))/(1.-uLw),0.,1.),k=(1.-a)*(1.-.35*a);transformed+=uL[i].xyz*uL[i].w*k;}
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
 r.ten=[];for(let k=0;k<8;k++){const a=k*.785+.39,q=new THREE.Group();q.position.set(Math.sin(a)*2,0,Math.cos(a)*1.9);g.add(q);P('sph',FLM(k%2?DLC.a:DLC.c),1,.62,.9,0,.1,0,q);const t=P('sph',k%2?lime:pink,.34,.34,.34,.1,.42,.12,q);P('sph',FLM(DLC.b),.6,.4,.6,.42,.05,-.2,q);r.ten.push({a,g:q,b:t})}
 r.sq={p:1,v:0,T:1};r.tx={p:0,v:0,T:0};r.tz={p:0,v:0,T:0};r.rp=0;r.ev=1;r.L=[];for(let i=0;i<4;i++)r.L.push({x:0,y:1,z:0,p:0,v:0,T:0,n:0,b:P('sph',i&1?pink:lime,.4,.4,.4,0,0,0,r.mant)});
 /* corolla (Notte in fiore): dieci petali della sua stessa carne, chiusi attorno al corpo; r.pt.o angolo, r.pt.g crescita */
 const im=new THREE.InstancedMesh(dlPetG(),MC.dlPt||(MC.dlPt=Object.assign(dlVM().clone(),{emissive:new THREE.Color(0x5a2434)})),10);im.frustumCulled=false;im.visible=false;im.castShadow=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);g.add(im);r.pt={im,o:1.35,v:0,T:1.35,g:0}}
function dlPetG(){if(GEO.dlT)return GEO.dlT;const V=[],C=[],A=[DLC.a,DLC.b,DLC.c,DLC.d].map(h=>new THREE.Color(h)),NU=6,NS=9,pt=(i,j)=>{const u=i/NU*2-1,s=j/NS,w=.4*Math.pow(Math.sin(3.1416*(.13+.8*s)),.7)*(1+.09*Math.sin(j*2.3+i));return[u*w,-.05*Math.sin(3.1416*s)+.2*s*s*s+.2*u*u*(.4+s)+.03*Math.sin(i*2.1+j*1.7),s]};
 for(let j=0;j<NS;j++)for(let i=0;i<NU;i++){const a=pt(i,j),b=pt(i+1,j),c=pt(i,j+1),d=pt(i+1,j+1);[[a,c,b],[b,c,d]].forEach((T,q)=>{const e=i===0||i===NU-1||j===NS-1,m=(i*7+j*5+q*3)%11,cl=e?A[2]:m<2?A[3]:m<5?A[0]:A[1];for(const p of T){V.push(...p);C.push(cl.r,cl.g,cl.b)}})}
 const g=GEO.dlT=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
function dlPet(r,dt,on){const p=r.pt;p.g=damp(p.g,on?1:0,on?3:6,dt);p.im.visible=p.g>.02;if(!p.im.visible){p.o=1.35;p.v=0;return}p.v+=(p.T-p.o)*70*dt;p.v*=Math.exp(-7*dt);p.o+=p.v*dt;
 for(let i=0;i<10;i++){const I=i>4,k=i%5,L=(I?2.6:4.1)*p.g*(1+.03*Math.sin(DLU.uT.value*2+i));dummy.rotation.order='YXZ';dummy.position.set(Math.sin(k*1.2566+(I?.628:0))*(I?.8:1.1),I?.42:.16,Math.cos(k*1.2566+(I?.628:0))*(I?.8:1.1));dummy.rotation.set(-(p.o+(I?.32:0)+.05*Math.sin(DLU.uT.value*1.6+i*1.9)),k*1.2566+(I?.628:0),0);dummy.scale.set(L*1.05,L,L);dummy.updateMatrix();p.im.setMatrixAt(i,dummy.matrix)}dummy.rotation.order='XYZ';p.im.instanceMatrix.needsUpdate=true}
/* molle: schiacciamento (volume costante), inclinazione, lobi */
const dlSpr=(q,K,D,dt)=>{q.v+=(q.T-q.p)*K*dt;q.v*=Math.exp(-D*dt);q.p+=q.v*dt};
function dlLb(r,i,x,y,z,T){const l=r.L[i],n=Math.hypot(x,y,z)||1,f=l.p<.12?1:.16;l.x+=(x/n-l.x)*f;l.y+=(y/n-l.y)*f;l.z+=(z/n-l.z)*f;const m=Math.hypot(l.x,l.y,l.z)||1;l.x/=m;l.y/=m;l.z/=m;l.T=T}
function dlSp(e,dt){const r=e.r,h=dt>.02?2:1,d=dt/h;for(let j=0;j<h;j++){dlSpr(r.sq,150,6.5,d);dlSpr(r.tx,90,6,d);dlSpr(r.tz,90,5,d);for(const l of r.L)dlSpr(l,190,9,d)}
 const s=clamp(r.sq.p,.3,1.9),w=1/Math.sqrt(s);r.wx=damp(r.wx||1,r.wT||1,9,dt);DLU.uLw.value=damp(DLU.uLw.value,r.lw||.5,10,dt);r.mant.scale.set(w*r.wx,s,w);r.mant.position.y=1.15*s;r.mant.rotation.x=clamp(r.tx.p,-.5,.5);r.mant.rotation.z=clamp(r.tz.p,-.5,.5)+Math.sin(e.t*.8)*.04;r.rp=Math.max(0,r.rp-dt*1.9);DLU.uRp.value=r.rp;
 r.L.forEach((l,i)=>{const p=Math.max(0,l.p),m=1-.5*DLU.uMelt.value;DLU.uL.value[i].set(l.x,l.y,l.z,p);l.b.visible=p>.18;if(l.b.visible){const q=1.3+p*.93+.1*DLU.uInf.value;l.b.position.set(l.x*q*m,l.y*q*(1-.75*DLU.uMelt.value)+.1,l.z*q*m);l.b.scale.setScalar(.2+.34*Math.min(1,p)*(1+.12*Math.sin(e.t*11+i)))}})}
/* movimento comune (gioco, ingresso, bestiario): inf gonfio, melt sciolto, op spaccatura */
function dlPose(e,dt,inf,melt,op){const r=e.r;DLU.uT.value+=dt*(1+inf);DLU.uInf.value=inf;DLU.uMelt.value=melt;DLU.uOpen.value=op;MC.dlM.emissive.copy(r.bM.emissive);MC.dlM.emissiveIntensity=r.bM.emissiveIntensity;
 const h=e.bs&&e.bs.imp?.55:1;MC.dlM.color.setRGB(h,h*(h<1?.7:1),h);r.core.visible=r.seed.visible=op>.12;if(op>.12){const k=Math.min(1,op*1.2);r.core.scale.set(.5*k*(1+.12*Math.sin(e.t*6)),.6*k,.4*k);r.seed.scale.setScalar(k)}
 const s1=1-melt;for(const o of r.bub){const u=(e.t*.45+o.p)%1,k=u<.86?Math.sin(u/.86*1.57):(1-u)/.14*1.5;o.q.scale.setScalar(Math.max(.01,o.s*k*(1+inf*.6)*Math.max(.05,s1)))}
 r.wr.rotation.y+=dt*.16;r.wr.position.y=Math.sin(e.t*.7)*.1-melt*.6;r.wr.scale.setScalar(.93+.09*Math.sin(e.t*.8)-.1*inf);r.pud.scale.set((6+melt*3+.25*Math.sin(e.t*1.7)),1,(5.6+melt*2.6+.25*Math.cos(e.t*1.4)));r.pud.rotation.y+=dt*.05}
function dlTen(e,k,rad,s){const q=e.r.ten[k],a=q.a+e.t*.12;q.g.position.set(Math.sin(a)*rad,0,Math.cos(a)*rad*.95);const w=1+.14*Math.sin(e.t*2.6+k*1.3);q.g.scale.set(Math.max(.001,s*w),Math.max(.001,s*(2-w)),Math.max(.001,s*w));q.b.scale.setScalar(.34*(1+.35*Math.sin(e.t*4+k*2)))}
function dlIdle(e,d){const r=e.r;dlPose(e,d,.12*Math.sin(e.t*.9),0,sat(Math.sin(e.t*.55)*2-.6));dlEv(r,d,.5);r.sq.T=1+.05*Math.sin(e.t*1.7);dlSp(e,d);r.ten.forEach((q,k)=>dlTen(e,k,1.9,.72))}
/* attesa: ogni tanto un lobo si gonfia sotto la pelle, scoppia la sua bolla e rientra di colpo */
function dlEv(r,dt,k){r.ev-=dt;const i=r.evI||0,l=r.L[i];if(r.ev<=0){if(l.T>0){l.T=0;l.v-=3;r.rp=Math.max(r.rp,.35);r.ev=rnd(.35,1.1)*k}else{r.evI=rint(0,3);const a=rnd(-1.5,1.5);dlLb(r,r.evI,Math.sin(a),rnd(.1,.9),Math.cos(a)*.9+.2,rnd(.35,.6));r.ev=rnd(.5,.9)}}}
function dlAnim(e,dt){const b=e.bs,r=e.r,c=e.chg||0,t=e.t;dlIms();
 if(b.st==='enter'&&b.iq){/* ingresso (vrIntro): a ogni tamburo spunta una colonia, poi confluiscono e la massa sale; b.idep profondita', b.ilid spaccatura, b.iinf gonfiore */e.m.visible=!!b.ivis;const t=b.ct,up=1-b.idep/4.6;
  r.mant.position.y=1.15;r.mant.scale.setScalar(1);r.mant.visible=up>.01;DLU.uRp.value=0;for(const l of r.L){l.p=l.v=l.T=0;l.b.visible=false}DLU.uL.value.forEach(q=>q.w=0);dlPose(e,dt,b.iinf,Math.max(0,1-up),b.ilid);const cv=sat((t-b.iq.TA+.2)/(b.iq.EM-b.iq.TA));r.pud.scale.multiplyScalar(Math.max(.05,Math.min(1,.12*b.beatN)));r.pud.scale.y=1;
  r.ten.forEach((q,k)=>{const a=b.ta&&b.ta[k];let s=0,rad=lerp(4.4,1.9,E.ioC(cv));if(a){const u=(t-a.t0)/a.d;s=u<=0?0:u<1?E.outB(u)*1.15:1.15;const v=(t-a.sl)/.25;if(v>0)rad+=Math.sin(Math.min(1,v)*3.14)*1.5}dlTen(e,k,rad,s*lerp(1,.72,cv))});return}
 const tl=b.st==='tele',rc=b.st==='rec',a=b.atk,ph2=b.ph>1,fm=b.st==='firma',L=r.L;r.wT=1;r.lw=.5;let S=1+.045*Math.sin(t*2.1),inf=.04*Math.sin(t*1.3)+(ph2?.07+.05*Math.sin(t*8):0),melt=0,op=0,rad=1.9,cs=.72,km=5,tx=0,ev=0;
 if(r.lx==null)r.lx=e.x;const vx=dt>0?(e.x-r.lx)/dt:0;r.lx=e.x;
 /* furia: si gonfia di colpo, tutti i lobi scattano fuori, schizzi */
 if(ph2&&!r.fu){r.fu=1;r.rp=1.4;r.sq.v+=9;L.forEach((l,i)=>{const n=i*1.57+.6;dlLb(r,i,Math.sin(n),.5,Math.cos(n),0);l.v+=11});dlGobs(e.x,2,e.z+.5,18,6,.34);for(let k=0;k<8;k++)dlBub(e.x+rnd(-3,3),.2,e.z+rnd(0,3),rnd(.5,.9),rnd(0,.4),rnd(.4,.8))}else if(!ph2)r.fu=0;
 /* colpito: la carne ondeggia dal punto d'impatto */
 if(r.hpL!=null&&r.hpL-e.hp>e.hp0*.01){r.hpL=e.hp;r.rp=Math.min(1.2,r.rp+.5);r.sq.v-=1.6;r.tx.v-=1.4;r.tz.v+=rnd(-1.6,1.6);if(Math.random()<.5)dlGobs(e.x+rnd(-1,1),rnd(1.5,3),e.z+1.4,2,3,.2)}else if(r.hpL==null||r.hpL<e.hp)r.hpL=e.hp;
 const st=b.st+a;if(r.lst!==st){if(rc)r.sq.v-=a==='whip'?9:a==='grab'?4:3;if(tl&&a==='ink'){const n=ph2?6:4;L.forEach((l,i)=>l.n=n>i+4?2:1)}r.lst=st;r.tk=0}
 if(!tl&&!rc||!(a==='volley'||a==='summon'||a==='file'))r.pk=0;
 if(fm){/* sboccia: il corpo si abbassa e si apre, i petali si stendono; prima di ogni colata si richiudono, poi si abbattono a terra */melt=.3;op=1;rad=2.9;const v=b.sl!=null?b.ft-b.st0:-1,wv=cycle<2?.75:.6;r.pt.T=b.ft<1?lerp(1.3,.12,E.outC(b.ft)):v>=0&&v<wv?lerp(.12,.95,E.outC(v/wv)):v>=wv&&v<wv+.5?-.1:.12;S=v>=0&&v<wv?.8+.4*v/wv:v>=wv&&v<wv+.4?.55:.78}
 else if(a==='whip'&&(tl||rc&&b.tt>.3)){/* si alza come un'onda con un lobo sopra ogni corsia segnata, poi si schianta e cola */const up=tl?E.outC(sat(c/.5)):0,dn=tl?E.inC(sat((c-.62)/.38)):1;r.wT=1+.55*up;r.lw=.6;S=lerp(1+.34*up,tl?.75:.9+.08*Math.sin(t*15),dn);melt=.86*dn;km=tl?14:9;tx=-.16*up*(1-dn)+.1*dn;rad=1.9+1.7*dn;cs=.72+.5*dn;
  b.lanes.forEach((x,i)=>i<4&&dlLb(r,i,(x-e.x)*.5,lerp(.95,.02,dn),lerp(.7,1.1,dn),(tl?.3+.65*up:.9)*(rc?sat(b.tt-.3):1)))}
 else if(a==='grab'&&(tl||rc&&b.tt>.35)){/* affonda un lobo nel terreno davanti a se' e ci pompa dentro l'infezione */op=tl?.35*c:.55;S=tl?1+.2*Math.sin(c*3.1):1.04+.1*Math.sin(t*9.5);tx=tl?.24*c:.2;inf+=.14*(rc?Math.max(0,Math.sin(t*9.5)):c);dlLb(r,0,clamp((R.x-e.x)*.12,-.3,.3),lerp(.5,-.42,tl?E.ioC(c):1),1,tl?1.25*E.outC(c):1.1+.3*Math.sin(t*9.5+1));dlLb(r,1,-.9,.2,.5,.25*c);dlLb(r,2,.9,.2,.5,.25*c)}
 else if(a==='ink'&&(tl||rc)){/* gemma: quattro lobi crescono a ventaglio, ognuno si stacca e parte (dlBud) */inf+=tl?.3*c:.05;r.lw=.72;S=tl?.94+.05*Math.sin(t*26)*c:1.02;L.forEach((l,i)=>{if(l.n>0)dlLb(r,i,[-1,1,-.5,.5][i],[.42,.42,1,1][i],.35,tl?1.2*E.outC(sat((c-.08*i)/.7)):.95)})}
 else if(a==='summon'&&(tl||rc&&b.tt>.2)){/* spinge: tre contrazioni, le sacche si gonfiano a terra davanti a lui */const w=Math.abs(Math.sin((tl?c*b.t0:b.t0+.3)*10.4));S=1.12-.36*w;melt=.22;rad=2.1+.7*w;cs=.8+.2*w;inf+=.1*w;km=12}
 else if(a==='volley'&&(tl||rc&&b.tt>.15)){/* si spacca e sputa a colpi */op=tl?E.outC(c):.8;inf+=.22*c;tx=tl?-.18*c:.06;S=tl?1+.14*c:1+.15*Math.sin(t*17)}
 else if(a==='file'&&(tl||rc&&b.tt>.2)){/* si schiaccia e a ogni contrazione spinge fuori una fila */const w=rc?Math.sin((b.t1||0)*7.39):0;melt=tl?.6*E.inC(c):.66;km=9;r.wT=1.35;S=tl?1+.18*Math.sin(c*3.1):1+.22*w;rad=1.9+1.2*melt;cs=1;for(let i=0;i<3;i++)dlLb(r,i,(i-1)*.8,-.05,1,rc?.45+.4*w:.4*c)}
 else if(a==='nova'&&(tl||rc)){inf+=tl?.75*c:.3+.35*Math.sin(t*12.6);S=tl?1+.1*Math.sin(t*30)*c:1+.12*Math.sin(t*12.6);op=rc?.3:0}
 else if(tl){inf+=.5*c;S=1+.15*c}
 else ev=1;
 if(a==='file'&&rc)b.t1=(b.t1||0)+dt;else b.t1=0;
 if(ev){for(let i=0;i<4;i++)if(i!==(r.evI||0))L[i].T=0;dlEv(r,dt,ph2?.45:1)}else if(!(a==='whip'||a==='grab'||a==='ink'||a==='file')||fm)for(const l of L)l.T=0;
 if(!ev&&a==='whip'&&b.lanes)for(let i=b.lanes.length;i<4;i++)L[i].T=0;if(!ev&&a==='grab')L[3].T=0;if(!ev&&a==='file')L[3].T=0;if(a==='ink'&&rc)for(const l of L)if(!(l.n>0))l.T=0;
 r.sq.T=S;r.tx.T=tx;r.tz.T=clamp(vx*-.07,-.2,.2);
 b.dM=damp(b.dM||0,melt,km,dt);b.dI=damp(b.dI||0,inf,9,dt);b.dO=damp(b.dO||0,op,6,dt);
 dlPose(e,dt,b.dI,b.dM,b.dO);dlSp(e,dt);dlPet(r,dt,fm);r.mant.rotation.y=damp(r.mant.rotation.y,fm?0:clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),3,dt);
 b.rd=damp(b.rd||1.9,rad,8,dt);b.rs=damp(b.rs||.72,cs,8,dt);for(let k=0;k<8;k++)dlTen(e,k,b.rd+.12*Math.sin(t+k),b.rs);
 if(Math.random()<dt*(ph2?5:2.4)){const n=rnd(-1.9,1.9);dlBub(e.x+Math.sin(n)*rnd(2.6,3.6),.03,e.z+Math.cos(n)*rnd(2.2,3.2),rnd(.2,.42),0,rnd(.5,1))}}
/* un lobo si stacca: punto di partenza del brandello (mondo) in WFV */
function dlBud(e,k){const r=e.r,i=k%4,l=r.L[i];r.mant.updateWorldMatrix(true,false);const q=1.25+Math.max(.3,l.p);WFV.set(l.x*q,l.y*q+.1,l.z*q).applyMatrix4(r.mant.matrixWorld);l.n--;l.p*=.25;l.v=-7;r.sq.v-=1.5;r.tz.v+=l.x*3;r.rp=Math.max(r.rp,.6);dlGobs(WFV.x,WFV.y,WFV.z,4,3,.2);return WFV}
/* ---------- carne e bolle istanziate ---------- */
const DLG=[],DLO=[],DLGN=130,DLON=90,DL={fall:null,g:null,o:null,f:null},DLK=[DLC.a,DLC.b,DLC.c],DLB2=[0xd8ff3c,0xff3cac,0x8ad62a,0xd8ff3c];
function dlIms(){if(DL.g)return;const mk=(m,n)=>{const im=new THREE.InstancedMesh(GEO.dlI||(GEO.dlI=new THREE.IcosahedronGeometry(.5,1)),m,n);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);im.frustumCulled=false;im.count=0;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.instanceColor.setUsage(THREE.DynamicDrawUsage);scene.add(im);return im};
 DL.g=mk(new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:.9,metalness:0,opacity:FLK}),DLGN);DL.o=mk(new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:0}),DLON);
 /* colata: striscia di carne continua; aF = fronte, inizio, svanimento, seme; aH = altezza della testa */const V=[],C=[],A=[DLC.a,DLC.b,DLC.c,DLC.d].map(h=>new THREE.Color(h)),NU=8,NS=26;for(let j=0;j<NS;j++)for(let i=0;i<NU;i++){const f=s=>s<.35?s*.62:.217+(s-.35)*1.2046,p=(a,b)=>[a/NU*2-1,0,f(b/NS)],T=[p(i,j),p(i+1,j),p(i,j+1),p(i+1,j),p(i+1,j+1),p(i,j+1)];for(let q=0;q<2;q++){const e=i===0||i===NU-1,m=(i*5+j*7+q*4)%13,cl=e?A[2]:m<2?A[3]:m<6?A[0]:A[1];for(let k=0;k<3;k++){V.push(...T[q*3+k]);C.push(cl.r,cl.g,cl.b)}}}
 const BHWV=BHW.toFixed(2),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();const aF=new THREE.InstancedBufferAttribute(new Float32Array(32),4),aH=new THREE.InstancedBufferAttribute(new Float32Array(8),1);aF.setUsage(THREE.DynamicDrawUsage);aH.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aF',aF);g.setAttribute('aH',aH);
 const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.85,metalness:0,opacity:FLK,side:THREE.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.uT=DLU.uT;s.vertexShader='uniform float uT;attribute vec4 aF;attribute float aH;\n'+s.vertexShader.replace('#include <begin_vertex>',`float dl=max(0.,aF.x+.5-aF.y),d=position.z*dl,z=aF.x+.5-d,px=position.x;
   /* fronte frastagliato e largo quanto la corsia: un'onda bassa che si frange, mai una lingua a punta */
   float of=.42+.26*sin(px*3.3+aF.w)+.2*sin(px*7.7-aF.w*2.+uT*3.)+.25*px*px,q=max(0.,d-of),lp=.5*sin(z*2.1+aF.w)+.4*sin(z*3.7-aF.w*2.+px*3.2)+.34*sin(z*1.3+px*4.1+uT*2.6),cr=aH*exp(-(q-.75)*(q-.75)*1.7)*(1.+.3*sin(px*4.+aF.w*3.+uT*4.)),ns=smoothstep(0.,.22,q);
   float wd=${BHWV}*(1.02+.1*sin(z*2.7+aF.w*3.+sign(px))+.07*sin(z*6.1+uT*3.))*(1.+.45*smoothstep(-9.,-13.5,z))*(1.-.5*aF.z);
   float pr=1.-px*px*px*px,h=(.17+.09*lp+1.05*cr)*pr*ns*(1.-aF.z);vec3 transformed=vec3(px*wd,h+.02-.12*aF.z,min(z,aF.x+.5-of)+cr*pr*.5*smoothstep(.35,1.,h));`)};
 const f=DL.f=new THREE.InstancedMesh(g,m,8);f.frustumCulled=false;f.count=0;f.receiveShadow=true;f.instanceMatrix.setUsage(THREE.DynamicDrawUsage);f.userData={aF,aH};scene.add(f)}
/* schizzi di carne: volano, si spiaccicano a terra e si asciugano */
function dlGobs(x,y,z,n,v,s){if(!SV.fx)n=Math.ceil(n*.55);for(let i=0;i<n&&DLG.length<DLGN;i++){const a=rnd(0,6.28),w=rnd(.3,1)*v;DLG.push({m:0,x,y,z,vx:Math.cos(a)*w,vy:rnd(.5,1.25)*v,vz:Math.sin(a)*w,s:s*rnd(.6,1.3),t:0,l:rnd(.7,1.4),c:pick(DLK),f:0,r:a,b:0})}if(SV.fx)for(let i=0;i<n;i++)SG.add({x,y,z,vx:rnd(-v,v)*.8,vy:rnd(.4,1.2)*v,vz:rnd(-v,v)*.8,g:13,life:rnd(.35,.6),s0:.09,s1:.02,c:CC(Math.random()<.6?0xd8ff3c:0xff3cac),k:.9,scroll:0})}
/* sacca: si gonfia da terra, pulsa e scoppia; h = quanto e' alta. Chi la crea puo' spostarla (o.x, o.z) */
function dlSac(x,z,s,delay,life,h,q){const o={m:1,x,y:0,z,s,t:-(delay||0),l:life,h:h||1,c:pick(DLK),r:rnd(0,6.28),q:q||0,b:1};if(DLG.length<DLGN)DLG.push(o);return o}
function dlBub(x,y,z,s,delay,life){if(DLO.length<DLON)DLO.push({x,y,z,s,t:-(delay||0),l:life||.7,c:pick(DLB2)})}
function dlImTick(dt){if(!DL.g)return;let n=0;
 for(let i=DLG.length-1;i>=0;i--){const o=DLG[i];o.t+=dt;if(o.t<0)continue;let sx,sy,y=o.y,ry=o.r;
  if(o.m){const u=o.t/o.l;if(u>=1){DLG.splice(i,1);if(o.q)dlGobs(o.x,.4*o.s,o.z,o.q,3.6,o.s*.3);continue}const g=E.outB(Math.min(1,o.t/.28))*(.62+.38*u)*(1+.07*Math.sin(o.t*(14+22*u)));sx=o.s*g*(1-.1*u);sy=o.s*g*o.h;y=sy*.22}
  else{if(!o.f){o.vy-=17*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<=.06&&o.vy<0){o.f=o.t;o.y=.05}const st=Math.min(.7,Math.hypot(o.vx,o.vy,o.vz)*.05);sx=o.s*(1-st*.4);sy=o.s*(1+st);y=o.y}else{const u=(o.t-o.f)/o.l;if(u>=1){DLG.splice(i,1);continue}const k=1-E.inC(u);sx=o.s*(1.2+.9*E.outC(Math.min(1,u*5)))*(.5+.5*k);sy=o.s*.22*k;y=.03}}
  if(n<DLGN){dummy.position.set(o.x,y,o.z);dummy.rotation.set(0,ry,0);dummy.scale.set(Math.max(.001,sx),Math.max(.001,sy),Math.max(.001,sx));dummy.updateMatrix();DL.g.setMatrixAt(n,dummy.matrix);DL.g.setColorAt(n,CC(o.c));n++}}
 if(n||DL.g.count){DL.g.count=n;DL.g.instanceMatrix.needsUpdate=DL.g.instanceColor.needsUpdate=true}n=0;
 for(let i=DLO.length-1;i>=0;i--){const o=DLO[i];o.t+=dt;if(o.t<0)continue;const u=o.t/o.l;if(u>=1){DLO.splice(i,1);if(o.s>.3&&SV.fx)for(let j=0;j<3;j++)SG.add({x:o.x,y:o.y+o.s*.5,z:o.z,vx:rnd(-1.8,1.8),vy:rnd(1,3),vz:rnd(-1.8,1.8),g:11,life:.35,s0:.07,s1:0,c:CC(o.c),k:1,scroll:0});continue}
  const k=o.s*(u<.85?Math.sin(u/.85*1.57):1+(u-.85)*2.6);dummy.position.set(o.x,o.y+k*.32,o.z);dummy.rotation.set(0,0,0);dummy.scale.set(k,k*(1+.12*Math.sin(o.t*18)),k);dummy.updateMatrix();DL.o.setMatrixAt(n,dummy.matrix);DL.o.setColorAt(n,CC(o.c));n++}
 if(n||DL.o.count){DL.o.count=n;DL.o.instanceMatrix.needsUpdate=DL.o.instanceColor.needsUpdate=true}}
/* --- allagamento: la massa corre lungo la corsia, travolge e lascia uno strato appiccicoso --- */
const DLF=[];
function dlFlow(x,e,d,delay){dlIms();DLF.push({x,z0:e.z+1.4,t:-delay,d,hit:0,st:0,s:rnd(0,6.28),on:0,bz:0})}
/* --- contagio: una gobba corre sotto la strada dal corpo di Dilago fino al rover, attorno al punto segnato crescono pustole che si chiudono a corona e scoppiano; la gobba riparte verso dove sei andato --- */
const DLS=[];
function dlSpot(x,n,d,pre,fr){dlIms();DLS.push({x,z:-.4,n,d,pre,t:0,m:null,w:null,hit:0,fx:fr?fr[0]:x,fz:fr?fr[1]:-.4,g:null,p:null})}
function dlTick(dt){if(DL.fall)dlFall(dt);dlImTick(dt);let n=0;const FI=DL.f;
 for(let i=DLF.length-1;i>=0;i--){const o=DLF[i];o.t+=dt;if(o.t<0)continue;if(!o.on){o.on=1;SND.es('h_goo',o.x,-6);o.bz=o.z0}
  const u=sat(o.t/.46),fr=lerp(o.z0,1.6,u*u*(1.6-.6*u)),out=sat((o.t-1.5)/.5);
  if(n<8){dummy.position.set(o.x,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();FI.setMatrixAt(n,dummy.matrix);FI.userData.aF.setXYZW(n,fr+(u<1?0:.9*E.outC(sat((o.t-.46)/.3))),o.z0-.9,E.ioC(out),o.s);FI.userData.aH.setX(n,u<1?Math.min(1,o.t/.12)*(1+.12*Math.sin(o.t*40)):Math.max(0,1-(o.t-.46)/.2));n++}
  while(o.bz<fr-1.6){o.bz+=rnd(.45,.95);dlBub(o.x+rnd(-.55,.55),.28,o.bz,rnd(.24,.6),rnd(0,.4),rnd(.6,1.1))}
  if(u<1&&Math.random()<dt*34)dlGobs(o.x+rnd(-.5,.5),1.2,fr,1,4,.2);
  if(!o.hit&&fr>-.9){o.hit=1;shake(.26);fovKick=2;SND.boom(o.x,-1,.6,false);HAPT.play([18,30,12]);dlGobs(o.x,.8,.2,9,5,.26);if(!dying&&Math.abs(R.x-o.x)<BHW&&hurt(o.d.dmg*.9,false)>0)stApply('visco',1.8)}
  else if(o.hit&&!o.st&&o.t<1.5&&!dying&&Math.abs(R.x-o.x)<.7){o.st=1;stApply('visco',.9)}
  if(out>=1)DLF.splice(i,1)}
 if(FI&&(n||FI.count)){FI.count=n;FI.instanceMatrix.needsUpdate=FI.userData.aF.needsUpdate=FI.userData.aH.needsUpdate=true}
 for(let i=DLS.length-1;i>=0;i--){const o=DLS[i];o.t+=dt;if(!o.w){o.w=get('vgring',()=>{const r=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.7,depthWrite:false}));r.rotation.x=Math.PI/2;return r});o.w.position.set(o.x,.06,o.z);o.w.scale.set(2.2,2.2,.5);SND.es('lock',o.x,o.z);o.g=dlSac(o.fx,o.fz,1.15,0,o.pre*.5+.05,.8);o.g.s=1.7;o.tr=0}
  const mv=E.ioC(sat(o.t/(o.pre*.46)));if(o.g){o.g.x=lerp(o.fx,o.x,mv)+Math.sin(o.t*20)*.12;o.g.z=lerp(o.fz,o.z,mv);o.tr-=dt;if(mv<1&&o.tr<=0){o.tr=.035;dlSac(o.g.x+rnd(-.2,.2),o.g.z,rnd(.8,1.25),0,.42,.45);if(Math.random()<.6)dlBub(o.g.x+rnd(-.5,.5),.06,o.g.z,rnd(.15,.34),.05,.4)}}
  if(!o.p&&o.t>o.pre*.34){o.p=1;const L=o.pre-o.t;for(let k=0;k<8;k++){const a=k*.785+.2,bk=Math.sin(a)<0;dlSac(o.x+Math.cos(a)*1.02,o.z+Math.sin(a)*.86,bk?.92:.72,k*.018,L-k*.018,bk?1.6:.85,2);dlBub(o.x+Math.cos(a)*.98,bk?.62:.28,o.z+Math.sin(a)*.82,bk?.46:.34,.05+k*.018,L-.05-k*.018)}}
  o.w.visible=!o.hit;o.w.material.opacity=.35+.4*Math.abs(Math.sin(o.t*14));
  if(!o.hit&&o.t>=o.pre){o.hit=1;shake(.2);SND.es('h_goo',o.x,o.z);eFlash(o.x,.5,o.z,0xff3cac,2.2,.16);fx.ring(o.x,.06,o.z,0xd8ff3c,2.4,.35);dlGobs(o.x,.6,o.z,11,5.4,.3);
   if(!dying&&Math.abs(R.x-o.x)<1.05&&hurt(o.d.dmg*.55,false)>0)stApply('veleno',2.2,{dps:o.d.dmg*.05});
   if(o.n>1&&AR.boss){const dx=clamp(R.x-o.x,-1.9,1.9);dlSpot(clamp(Math.abs(dx)<.5?R.x:o.x+dx,-XMAX,XMAX),o.n-1,o.d,Math.max(.5,o.pre*.92),[o.x,o.z])}}
  if(o.hit){put('vgring',o.w);DLS.splice(i,1)}}}
function dlClear(){for(const o of DLS)if(o.w)put('vgring',o.w);DLF.length=DLS.length=DLG.length=DLO.length=0;if(DL.g){DL.g.count=DL.o.count=DL.f.count=0}}
/* morte: si gonfia oltre misura, le bolle premono da tutte le parti, scoppia, le colonie saltano una alla volta e quel che resta si affloscia e si asciuga. Niente fuoco */
function dlDie(e){DL.fall={e,t:0,s:0,x:e.x,z:e.z,k:0,bt:0}}
function dlFall(dt){const F=DL.fall,e=F.e,r=e.r,m=e.m,T0=.42;F.t+=dt;e.t+=dt;const t=F.t;if(t>3.3){dlFallEnd();return}dlIms();if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);m.position.set(F.x,0,F.z);r.mant.visible=true;dlPet(r,dt,false);
 if(t<T0){const k=t/T0;r.sq.T=1.1+.25*k;r.L.forEach((l,i)=>dlLb(r,i,Math.sin(i*1.7+t*9),.5+.4*Math.sin(i*2.6),Math.cos(i*1.7+t*9),.3+.9*k));r.rp=1.1;dlPose(e,dt,.15+.75*k,0,.9*k);dlSp(e,dt);r.ten.forEach((q,j)=>dlTen(e,j,1.9+.5*k,.72+.3*k))}
 else{if(!F.s){F.s=1;dlGobs(F.x,1.8,F.z+.4,46,8.5,.5);for(let k=0;k<22;k++){const a=rnd(0,6.28),d=rnd(1,5);dlBub(F.x+Math.cos(a)*d,.05,F.z+Math.sin(a)*d*.8,rnd(.3,.9),rnd(.05,.9),rnd(.4,.9))}VX.add({k:3,r:10,x:F.x,y:.07,z:F.z,md:2,w0:1,w1:18,e:1,life:.8});VX.add({k:3,r:7,x:F.x,y:1.6,z:F.z,md:2,w0:1,w1:12,e:1,life:.5});SND.es('h_goo',F.x,F.z);shake(.5);fovKick=4;for(const l of r.L){l.T=0;l.p=0;l.v=0}r.sq.v=-8}
  const v=t-T0,fl=E.outC(sat(v/.8)),dr=E.ioC(sat((v-1.4)/1.3));r.sq.T=lerp(1,.6,fl);dlPose(e,dt,-.28*fl,.8*fl,.9*(1-fl));dlSp(e,dt);r.mant.scale.x*=1-.75*dr;r.mant.scale.z*=1-.75*dr;r.mant.scale.y*=Math.max(.02,1-.95*dr);r.pud.scale.x*=1+.35*fl-.95*dr;r.pud.scale.z*=1+.35*fl-.95*dr;r.pud.scale.x=Math.max(.01,r.pud.scale.x);r.pud.scale.z=Math.max(.01,r.pud.scale.z);
  bsDs(m,14,(v-1)/1.7,F.x,1.1,F.z,3,dt);while(F.k<8&&v>.25+F.k*.13){const q=r.ten[(F.k*3)%8].g;q.visible=false;dlGobs(F.x+q.position.x,.5,F.z+q.position.z,5,4.5,.26);SND.es('h_goo',F.x,F.z);F.k++}
  r.ten.forEach((q,j)=>{if(q.g.visible)dlTen(e,j,2.2,.8+.35*Math.max(0,Math.sin(e.t*16+j)))});if(Math.random()<dt*9*(1-dr)){const a=rnd(0,6.28);dlBub(F.x+Math.cos(a)*rnd(0,3),.15,F.z+Math.sin(a)*rnd(0,2.4),rnd(.25,.6),0,rnd(.4,.8))}}}
function dlFallEnd(){const F=DL.fall;if(!F)return;DL.fall=null;bsDs(F.e.m);const r=F.e.r,m=F.e.m;if(m.parent===scene)scene.remove(m);m.visible=false;r.mant.scale.setScalar(1);r.mant.position.y=1.15;r.mant.rotation.set(0,0,0);r.sq.p=1;r.sq.v=0;r.tx.p=r.tx.v=r.tz.p=r.tz.v=r.rp=0;r.fu=0;r.hpL=r.lx=null;for(const q of r.ten)q.g.visible=true;for(const l of r.L){l.p=l.v=l.T=l.n=0;l.b.visible=false}r.pt.g=0;r.pt.im.visible=false}
