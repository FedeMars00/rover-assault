//@@DATA
//@@CODE
/* ================= NUMEN (5.10.0, richiesta utente: "altissima qualita' e design, animato, anelli che ruotano con gli occhi animati, top del top") =================
   Pezzi fatti in Blender (tools/blender, n_numen). Sfera armillare viva: tre anelli di pietra uno dentro l'altro che girano ognuno sul suo asse, 56 occhi incastonati
   (iride che cerca il rover, palpebre che si chiudono a onda), al centro un grande occhio con palpebre, ciglia d'oro e iride a ingranaggi, sei ali di penne di fuoco.
   Il corpo dice l'attacco: ali alzate = filamenti, ali davanti agli occhi e anelli allineati = ninna nanna, anelli impazziti = costellazione.
   Furia: gli anelli si spezzano in archi sospesi, frammenti in orbita. Tutto istanziato: anelli 3x2, occhi 2, penne 1. */
const NMC=3.2,NMR=[[2.62,.2,3,.56],[2.0,.17,2,.46],[1.45,.14,2,.34]],NMW=[[.42,.115,4.3,.5,1.5],[1.2,.12,4.7,.1,1.25],[2.02,.12,3.3,-.35,1.05]];/* ali: [angolo della prima penna, passo, lunghezza, quota della radice, larghezza] */
const NQ1=new THREE.Quaternion(),NQ2=new THREE.Quaternion(),NE1=new THREE.Euler(),NM1=new THREE.Matrix4(),NM2=new THREE.Matrix4(),NM3=new THREE.Matrix4(),NMI=new THREE.Matrix4(),NV1=new THREE.Vector3(),NV2=new THREE.Vector3(),NVX=new THREE.Vector3(),NVY=new THREE.Vector3(),NVZ=new THREE.Vector3(),NVP=new THREE.Vector3(),NS1=new THREE.Vector3(1,1,1),NMG=[new THREE.Matrix4(),new THREE.Matrix4(),new THREE.Matrix4(),new THREE.Matrix4()];
const NMSS=.71;/* grandezza della stella nel corpo, rispetto a quella del cielo */
const NM={fall:null},ngeo={};
const nmG=(k,gl)=>ngeo[k+(gl?1:0)]||(ngeo[k+(gl?1:0)]=wmPart('n_numen',k+(gl?'_g':''),gl));
function nmBuild(r,G,g){
 const st=r.nst=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.55,metalness:.05}),gl=r.ngl=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true}),fi=r.nfi=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,side:THREE.DoubleSide,fog:false});
 r.nk={value:.2};st.onBeforeCompile=s=>{s.uniforms.nmK=r.nk;s.fragmentShader='uniform float nmK;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*nmK;')};st.customProgramCacheKey=()=>'numen';r.nfk={value:0};fi.onBeforeCompile=s=>{s.uniforms.nmF=r.nfk;s.fragmentShader='uniform float nmF;\n'+s.fragmentShader.replace('#include <color_fragment>','vec3 nc=vColor.rgb;diffuseColor.rgb*=mix(nc,vec3(nc.r*.38+nc.b*.5,nc.g*.55,nc.r*.95),nmF);')};fi.customProgramCacheKey=()=>'numenF';/* la pietra risplende del proprio colore: l'arena di notte non la spegne */
 const C=r.cen=new THREE.Group();G.add(C);const put=(par,k,sh)=>{const h=new THREE.Group();par.add(h);const a=nmG(k),b2=nmG(k,1);if(a){const m=new THREE.Mesh(a,st);m.castShadow=!!sh;h.add(m)}if(b2)h.add(new THREE.Mesh(b2,k==='fea'?fi:gl));return h};
 const inst=(geo,m,n,sh)=>{const i=new THREE.InstancedMesh(geo,m,n);i.frustumCulled=false;i.castShadow=!!sh;i.instanceMatrix.setUsage(THREE.DynamicDrawUsage);C.add(i);return i};
 /* anelli: quattro archi istanziati l'uno; r.ring e r.pet restano per chi li usa da fuori */
 r.rg=['arcA','arcB','arcC'].map((k,i)=>({s:inst(nmG(k),st,4,i===0),e:inst(nmG(k,1),gl,4),q:new THREE.Quaternion(),a:i*1.1,b:i*.9+.4,z:0,o:[0,0,0,0],f:[0,0,0,0]}));
 /* occhi: matrice fissa rispetto al proprio arco (posizione, mandorla lungo l'anello, faccia davanti o dietro) */
 r.ey=[];NMR.forEach(([R1,th,n,sz],ri)=>{for(let k=0;k<4;k++)for(let j=0;j<n;j++)for(const f of[1,-1]){const a=(j+.5)/n*Math.PI/2,m=new THREE.Matrix4().makeRotationZ(a+Math.PI/2);if(f<0)m.multiply(NM1.makeRotationY(Math.PI));m.setPosition(Math.cos(a)*R1,Math.sin(a)*R1,f*th*.62);
  r.ey.push({ri,k,f,m,sz,w:(k*Math.PI/2+a),o:0,x:0,y:0,ph:rnd(0,9),sp:rnd(.12,.3),sq:0})}});
 r.iri=inst(nmG('iris',1),gl,r.ey.length);r.lids=inst(nmG('lid'),st,r.ey.length*2);r.weyes={length:14};
 /* grande occhio */
 r.ceF=new THREE.Group();r.ceF.position.set(0,NMC,0);r.ceF.scale.setScalar(1.12);C.add(r.ceF);r.sock=put(C,'sock',1);r.sock.position.set(0,NMC,0);put(r.ceF,'big');
 r.ce=new THREE.Group();r.ce.position.z=.67;r.ceF.add(r.ce);r.irB=put(r.ce,'irisB');r.irC=put(r.ce,'irisC');r.irC.position.z=.02;r.pup=put(r.ce,'pup');r.pup.position.z=.085;
 r.inner=new THREE.Group();r.inner.position.z=.11;r.ce.add(r.inner);const wh=GL(0xfff4e0);const gt=new THREE.Mesh(nmG('pup',1),new THREE.MeshBasicMaterial({color:0xffffff}));gt.position.set(-.17,.2,.1);gt.scale.set(.7,.36,1);gt.rotation.z=-.7;r.ce.add(gt);/* riflesso fermo sull'iride: fa vivo lo sguardo */P('oct',wh,.1,.5,.02,0,0,0,r.inner);P('oct',wh,.5,.1,.02,0,0,0,r.inner);r.inner.scale.setScalar(.01);
 r.lU=put(r.ceF,'lidU',1);r.lD=put(r.ceF,'lidD',1);
 /* stella dietro l'occhio (la stessa del cielo: da qui partono i filamenti) */
 r.star=new THREE.Group();r.star.position.set(0,NMC,-.55);C.add(r.star);/* 8.17.0 (richiesta utente): e' la stessa stella del cielo, stessa forma e stessi colori (skyStarG), grande abbastanza da uscire a croce dietro gli anelli */{const o=new THREE.Mesh(skyStarG(4),SKYE.material);o.scale.setScalar(NMSS);r.star.add(o)}
 r.starH=esHalo(r.star,0xd8c8ff,.55,1.6,1.6,1.6,0,0,0,0);delete r.star.userData.sgl;r.starH.userData.i=.3;SG.ext.push(r.starH);
 /* sei ali, sei penne l'una */
 r.fe=inst(nmG('fea',1),fi,36);r.fd=[];for(let t=0;t<3;t++)for(const sd of[-1,1])for(let i=0;i<6;i++)r.fd.push({t,sd,i,ph:rnd(0,6.28),l:rnd(.94,1.06)});
 /* frammenti in furia */
 r.sh=inst(nmG('shd'),st,14,1);r.sh.visible=false;r.rip=[0,1,2].map(()=>{const m=P('tor',ADDM(0xffb08a).clone(),2,2,1,0,.06,0,g);m.rotation.x=Math.PI/2;return m});
 /* braccia a lancia piantate nel mare: si alzano e si chiudono nell'artiglio (vsArm) */
 r.hug=[-1,1].map(sd=>{const up=put(G,'armU',1),fo=put(G,'armF',1),hp=put(G,'claw');const qR=new THREE.Quaternion(),qC=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,-sd*Math.PI/2)),a={sd,S:new THREE.Vector3(sd*1.7,1.25,-.25),H:new THREE.Vector3(sd*3.9,.75,.6),up,fo,h:hp,qR,qC};vsArm(a,0);return a});
 r.al=1;r.wr=0;r.sprd=0;r.brk=0;r.sp=1;r.wd=1;r.go=0;r.px=0;r.py=NMC;r.pz=20;r.all=1;r.bM=r.bM||st;nmPose({bs:null},r,.5,2);r.all=0;r.star.scale.setScalar(.001)}/* gia' in posa: il bestiario misura la sagoma */
/* bestiario: gira, guarda in giro e ogni tanto mostra ali alzate, ninna nanna e furia */
function nmIdle(e,dt){const r=e.r,t=e.t,u=t%16,P0=NP;P0.al=0;P0.wr=0;P0.up=0;P0.sprd=0;P0.jit=0;P0.ey=null;P0.wd=1;P0.brk=0;P0.sp=1;P0.op=.9;P0.big=.75;if(u>4&&u<6)P0.up=1;else if(u>8&&u<10.5){P0.wr=1;P0.al=1;P0.op=0;P0.big=0;P0.jit=1;P0.sp=.3}else if(u>12.5&&u<15){P0.brk=1;P0.sp=3;P0.op=1;P0.big=1}
 r.px=Math.sin(t*.7)*9;r.py=NMC+Math.sin(t*.5)*3;r.pz=12;r.all=1;r.ceF.rotation.y=Math.sin(t*.7)*.4;r.ceF.rotation.x=.05-Math.sin(t*.5)*.15;nmPose(e,r,dt,t);r.inner.scale.setScalar(.01+Math.min(1,r.brk));r.star.scale.setScalar(.001);r.legK=0;return 0}
/* p = posa richiesta dall'attacco: al allineamento degli anelli (0 liberi, 1 piatti verso di te), wr ali davanti agli occhi, up ali alzate, sprd ali spalancate, sp velocita', op occhi (0..1), big grande occhio, brk anelli spezzati */
const NP={al:0,wr:0,up:0,sprd:0,sp:1,op:.85,big:.62,brk:0,wd:1,jit:0};
function nmPose(e,r,dt,t){const p=NP,D=(k,v,sp)=>r[k]=damp(r[k]||0,v,sp,dt);D('al',p.al,3.2);D('wr',p.wr,3);D('up',p.up,p.up>(r.up||0)?3.4:1.8);D('sprd',p.sprd,4);D('sp',p.sp,3);D('brk',p.brk,2.2);D('wd',p.wd,3);r.nk.value=.2+.22*Math.min(1,r.brk);
 {const m=r.bM.emissive,q=r.nst.emissive;q.setRGB(m.r*.3,m.g*.3,m.b*.3)}const pul=1+.06*Math.sin(t*5);if(e.bs&&e.bs.imp){/* Asceso: pietra scura, fuoco viola (il rosso resta ai pericoli) */r.nst.color.setRGB(.46,.38,.56);r.nfk.value=1}else{r.nst.color.setRGB(1,1,1);r.nfk.value=0}r.nfi.color.setScalar(pul);
 /* --- anelli --- */
 const s=r.sp*dt;let ne=0;/* occhi scritti: quelli girati di spalle non si disegnano */r.rg.forEach((q,i)=>{q.z+=s*[.32,-.5,.75][i];q.a+=s*[.2,.62,.95][i];q.b+=s*[.13,.17,.4][i];
  if(i===0)NE1.set(.34*Math.sin(q.a*1.3),.62*Math.sin(q.a),0);else if(i===1)NE1.set(.5+.35*Math.sin(q.b),q.a,0);else NE1.set(q.a,.5*Math.sin(q.b),0,'YXZ');
  NQ1.setFromEuler(NE1);NE1.order='XYZ';NE1.set(-.06,0,0);NQ2.setFromEuler(NE1);NQ1.slerp(NQ2,Math.min(1,E.ioC(sat(r.al))));q.q.copy(NQ1);
  const vb=p.jit?Math.sin(t*46+i*2)*.02*p.jit:0;q.hs=damp(q.hs==null?1:q.hs,q.out?.001:1,q.out?16:5,dt);const sc=(1+vb)*q.hs;/* out = anello lanciato (Anelli) */NVP.set(0,NMC,0);NM1.compose(NVP,NQ1,NS1.setScalar(sc));NM2.makeRotationZ(q.z);NM1.multiply(NM2);
  for(let k=0;k<4;k++){const f=NM.fall&&NM.fall.r===r?NM.fall.a[i*4+k]:null,out=r.brk*(.34+.16*Math.sin(t*1.5+k*1.7+i))+q.o[k];NM2.makeRotationZ(k*Math.PI/2);NMG[k].copy(NM1).multiply(NM2);const mid=Math.PI/4;NM2.makeTranslation(Math.cos(mid)*out,Math.sin(mid)*out,0);NMG[k].multiply(NM2);
   if(r.brk>.02){NM2.makeRotationFromEuler(NE1.set(r.brk*.14*Math.sin(t*1.1+k*2+i),r.brk*.14*Math.cos(t*.9+k+i),0));NMG[k].multiply(NM2)}
   if(f&&f.on){/* morte: l'arco si stacca e cade nell'oceano */NM2.makeRotationFromEuler(NE1.set(f.t*f.rx,0,f.t*f.rz));NMG[k].premultiply(NM3.makeTranslation(f.x*f.t,2*f.t-9*f.t*f.t,f.z*f.t)).multiply(NM2)}
   q.s.setMatrixAt(k,NMG[k]);q.e.setMatrixAt(k,NMG[k])}
  q.s.instanceMatrix.needsUpdate=q.e.instanceMatrix.needsUpdate=true;
  for(let n=0;n<r.ey.length;n++){const o=r.ey[n];if(o.ri!==i)continue;NM2.multiplyMatrices(NMG[o.k],o.m);const m=NM2.elements;
   /* dove guarda: il rover visto dal piano dell'occhio, con scatti come gli occhi veri */
   let dx=r.px-m[12],dy=r.py-m[13],dz=r.pz-m[14];const l=Math.hypot(dx,dy,dz)||1,lx=(dx*m[0]+dy*m[1]+dz*m[2])/l,ly=(dx*m[4]+dy*m[5]+dz*m[6])/l,lz=(dx*m[8]+dy*m[9]+dz*m[10])/l,k1=lz>-.3?1:.2,jx=.16*Math.sin(Math.floor(t*o.sp*6+o.ph)*7.3)*(1-p.op*.6);
   o.x=damp(o.x,clamp(lx*1.25+jx,-1,1)*k1,9,dt);o.y=damp(o.y,clamp(ly*1.1,-1,1)*k1,9,dt);
   /* palpebra: onda di battito che corre lungo l'anello, piu' battiti sparsi; chi e' stato colpito strizza */
   o.sq=Math.max(0,o.sq-dt*3);const wv=((t*.16+o.w/6.283+i*.33)%1)<.055,bl=((t*o.sp+o.ph)%1)<.045;let op=p.ey!=null?(p.ey*28>((n*11)%28)+.5?1:0):p.op;if(p.op<1&&p.op>.2&&(wv||bl))op=0;op*=1-Math.min(1,o.sq);
   o.o=damp(o.o,op,op>o.o?11:20,dt);if(lz<-.4&&!r.all)continue;const S1=o.sz,big=1+.16*(p.op>=1?1:0);
   NM3.makeTranslation(o.x*S1*.2,o.y*S1*.09,S1*.262*Math.sqrt(Math.max(.2,1-(o.x*o.x)*.17))-.03*S1);NM1.multiplyMatrices(NM2,NM3);NM1.scale(NS1.set(S1*.185*big,S1*.185*big,S1*.2));r.iri.setMatrixAt(ne,NM1);
   for(let d=0;d<2;d++){NM3.makeRotationX((d?1:-1)*(-.02+1.42*o.o));NM1.copy(NM2);if(d)NM1.multiply(NMI.makeRotationZ(Math.PI)).multiply(NM3.makeRotationX(-1*(-.02+1.42*o.o)));else NM1.multiply(NM3.makeRotationX(-1*(-.02+1.42*o.o)));NM1.scale(NS1.setScalar(S1*.525));r.lids.setMatrixAt(ne*2+d,NM1)}ne++}});
 r.iri.count=ne;r.lids.count=ne*2;NS1.set(1,1,1);r.iri.instanceMatrix.needsUpdate=r.lids.instanceMatrix.needsUpdate=true;
 /* --- penne --- */
 let n=0;for(const f of r.fd){const W=NMW[f.t],u=f.i/5,wr=f.t===1?sat(r.wr*1.35-u*.35):f.t===2?sat(r.wr*1.2-.2-u*.2)*.8:0,fl=Math.sin(t*1.5-f.t*.7-f.i*.28)*(.06+.03*u)*(1+r.sp*.25)+Math.sin(t*7+f.ph)*.012*(1+r.sp);
  let a=W[0]+W[1]*f.i*(1+.35*r.sprd-.1*r.brk)+fl;a=lerp(a,.16+f.i*.1+f.t*.3,r.up*(f.t===2?.55:.9));
  NVP.set(f.sd*(.62+.1*f.t),NMC+W[3]*.8,-.62-.05*f.i-.12*f.t);NVY.set(f.sd*Math.sin(a),Math.cos(a),-.16+.05*Math.sin(t*1.5-f.t)+.1*r.sprd);
  if(wr>0){const w=E.ioC(wr);NV1.set(f.sd*(2.5-.12*f.i),NMC-2.35+f.i*.5+(f.t===2?-.6:0),1.75+.06*f.i);NVP.lerp(NV1,w);NV2.set(-f.sd*(.92-.05*f.i),.55+.16*f.i,.05);NVY.lerp(NV2,w)}
  NVY.normalize();NVZ.set(f.sd*.25*Math.sin(t*1.5-f.t+f.i*.4),0,1);NVX.crossVectors(NVY,NVZ).normalize();NVZ.crossVectors(NVX,NVY);const L=W[2]*f.l*(1-.09*Math.abs(f.i-2.4))*(1+.12*r.sprd)*lerp(1,.72,wr)*r.wd,w2=2.6*W[4]*(1-.05*f.i)*(.8+.2*r.wd);
  NM1.makeBasis(NVX.multiplyScalar(w2),NVY.multiplyScalar(Math.max(.001,L)),NVZ).setPosition(NVP);r.fe.setMatrixAt(n++,NM1)}
 r.fe.instanceMatrix.needsUpdate=true;
 /* --- frammenti in orbita --- */
 r.sh.visible=r.brk>.05;if(r.sh.visible){for(let i=0;i<14;i++){const a=i*2.4+t*(.5+.05*(i%4)),R1=3.1+.5*Math.sin(i*1.9),y=Math.sin(i*2.2+t*.7)*1.9;NE1.set(t+i,t*.7+i,0);NM1.compose(NV1.set(Math.cos(a)*R1,NMC+y,Math.sin(a)*R1*.7),NQ1.setFromEuler(NE1),NV2.setScalar(r.brk*(.7+.6*((i*37%10)/10))));r.sh.setMatrixAt(i,NM1)}r.sh.instanceMatrix.needsUpdate=true}
 /* --- grande occhio: palpebre, iride, pupilla --- */
 const o=r.eo=damp(r.eo||0,p.big,p.big>(r.eo||0)?7:5,dt);r.lU.rotation.x=-(.0+1.18*o);r.lD.rotation.x=1.05*o;r.irB.rotation.z+=dt*(.25+r.sp*.2);r.irC.rotation.z-=dt*(.6+r.sp*.6);
 const di=damp(r.di||1,p.big>=1?.55:1.15,6,dt);r.di=di;r.pup.scale.set(di*(1+.05*Math.sin(t*2.1)),1.25-.2*di,1);r.irC.scale.setScalar(.92+.2*di);r.sock.rotation.z=Math.sin(t*.2)*.2+r.rg[0].z*.3}
/* punto del rover nelle coordinate del corpo (per lo sguardo), una volta per fotogramma */
function nmLook(r,x,y,z){NMI.copy(r.cen.matrixWorld).invert();NV1.set(x,y,z).applyMatrix4(NMI);r.px=NV1.x;r.py=NV1.y;r.pz=NV1.z}
function nmSquint(r){for(let i=0;i<5;i++)r.ey[Math.random()*r.ey.length|0].sq=1.4}
function nmAnim(e,dt,yy,c){const r=e.r,b=e.bs,t=e.t;
 const tl=b.st==='tele',rc=b.st==='rec',at=b.atk,p2=b.ph>1,fm=b.st==='firma',ent=b.st==='enter',P0=NP;
 if(ent){yy+=b.iy||0;r.skyK=b.isk==null?1:b.isk;const sc=b.isc||1,sq=Math.sqrt(sc);r.vg.scale.set(.86/sq,.86*sc,.86/sq)}else{r.skyK=damp(r.skyK==null?1:r.skyK,0,1.5,dt);if(r.vg.scale.y!==.86)r.vg.scale.setScalar(.86)}
 const sf=ent&&b.sf;r.vg.visible=!sf;for(const m of r.rip)m.visible=!sf;for(const h of r.hug)h.up.visible=h.fo.visible=h.h.visible=!ent||!!b.ilegs;if(!sf&&SKYE.visible)SKYE.visible=false;/* la stella nel cielo E' Numen: finche' e' solo stella (b.sf) il corpo non si vede; quando si rivela, in cielo non c'e' piu' */if(Math.abs(r.skyK-(r.skyL==null?-1:r.skyL))>.004){r.skyL=r.skyK;vsSky(r.skyK)}
 yy+=.35+Math.sin(t*.9)*.15;r.cen.rotation.z=Math.sin(t*.45)*.035;r.cen.rotation.x=Math.sin(t*.37)*.03;
 if(e.fl>0&&!r.flL)nmSquint(r);r.flL=e.fl>0;
 const act=tl||rc&&b.tt>.3,sing=at==='lull'&&(tl||rc&&b.tt>.4);
 P0.al=0;P0.wr=0;P0.up=0;P0.sprd=0;P0.jit=0;P0.ey=null;P0.wd=1;P0.brk=p2?1:0;P0.sp=p2?1.9:1;P0.op=p2?1:.86;P0.big=p2?.92:.62;
 if(ent){P0.ey=b.ieye||0;P0.big=b.ceO?1:0;P0.up=b.ilift||0;P0.al=b.ceO&&b.ct<b.iq.GZ+.4?1:1-sat((b.ieye||0)*1.1)*.6;/* durante il primo piano nessun anello passa davanti all'occhio */P0.wr=0;P0.wd=b.iwd==null?1:b.iwd;P0.sp=.6+(b.ilift||0)*3+(b.irg<3?4:0);P0.brk=0;const ic=b.ice==null?1:b.ice;r.ceF.scale.setScalar(1.12*ic);r.sock.scale.setScalar(ic);r.inS=1}
 else if(r.inS){r.inS=0;r.ceF.scale.setScalar(1.12);r.sock.scale.setScalar(1)}
 if(ent);
 else if(sing){/* le ali coprono gli occhi, gli anelli si allineano e vibrano come corde */P0.al=1;P0.wr=1;P0.jit=1;P0.sp=.35;P0.op=0;P0.big=0}
 else if(at==='fall'&&act){P0.up=1;P0.op=1;P0.big=1;P0.sp*=.6}
 else if(at==='stars'&&act){P0.sprd=1;P0.op=1;P0.big=1;P0.sp=1+(tl?c:1)*6;P0.al=.25}
 else if(at==='nova'&&act){P0.al=1;P0.sprd=1;P0.op=1;P0.big=1;P0.sp=4;P0.brk=Math.max(P0.brk,tl?c*1.2:.4)}
 else if((at==='volley'||at==='summon'||at==='file')&&act){P0.op=1;P0.big=1;P0.al=at==='volley'?.75:0;P0.sprd=.6}
 else if(at==='ecl'&&act){/* eclissi: anelli in fila, ali spalancate, la stella dietro avvampa */P0.al=1;P0.sprd=1;P0.op=1;P0.big=1;P0.sp=2.5}
 else if(at==='eye'&&act){/* sguardo: tutti gli occhi si chiudono e si riaprono insieme */const o=NA.eye&&NA.eye.op;P0.al=.6;P0.sprd=o?.8:-.3;P0.op=o?1:0;P0.big=o?1:0;P0.sp=o?.15:2.4}
 else if(at==='ring'&&act){P0.al=1;P0.sprd=.5;P0.op=1;P0.big=1;P0.sp=tl?1+7*c:2}
 else if(at==='hug'&&act){P0.sprd=-.6;P0.big=1;P0.op=1;P0.sp*=.5}
 else if(fm){P0.sprd=.8;P0.up=.35;P0.op=1;P0.big=1;P0.sp=3}
 nmLook(r,R.x,.9,0);r.ceF.rotation.y=damp(r.ceF.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*1.25,-.55,.55),4,dt);r.ceF.rotation.x=damp(r.ceF.rotation.x,ent?.1:.2+.03*Math.sin(t*1.7),4,dt);
 nmPose(e,r,dt,t);
 if(r.eo>.85&&!r.eoL){r.eoL=1;SND.ar('vsOpen',e.x);const w=r.ce.matrixWorld.elements;SG.cross(w[12],w[13],w[14]+.3,0xfff4e0,2.6,.12,.45,1)}else if(r.eo<.4)r.eoL=0;
 r.part=damp(r.part||0,p2?1:0,3,dt);r.inner.scale.setScalar(.01+r.part*(1+.12*Math.sin(t*6)));r.inner.rotation.z-=dt*.9;
 const fl=(at==='stars'&&tl?c:0)+(at==='fall'&&tl?c*.5:0)+(p2?.25:0)+(at==='ecl'?(tl?1.6*c:NA.ecl?3:0):0),ist=ent?b.istar||0:0;r.star.rotation.z=Math.sin(t*.3)*.1;/* 8.18.0 (richiesta utente): dopo l'atterraggio le punte bianche rientrano nel corpo e in combattimento non si vedono; tornano solo nella morte */const sk=ent&&b.stk!=null?b.stk:0;r.star.scale.set(Math.max(.001,sk*.86/r.vg.scale.x),Math.max(.001,sk*.86/r.vg.scale.y),1);r.starH.userData.i=.26+.1*Math.sin(t*3)+fl*.28+ist*1.8;
 if(SV.fx&&!ent&&Math.random()<dt*(p2?16:7)){const s=Math.random()<.5?-1:1,w=r.star.matrixWorld.elements;SG.add({x:w[12]+s*rnd(1.5,5),y:w[13]+rnd(-1.5,3.5),z:w[14]+rnd(-.5,.5),vx:s*rnd(.2,1),vy:rnd(.6,2),vz:rnd(-.3,.6),g:0,life:rnd(.5,1),s0:rnd(.09,.18),s1:0,c:CC(Math.random()<.5?0xff8a2a:0xffd24a),k:.9,scroll:0})}
 r.rip.forEach((m,k)=>{const q=(t*.32+k/3)%1,sc=1.6+q*4.4;m.scale.set(sc,sc,1);m.material.opacity=(1-q)*.45;m.position.y=.04-yy/r.g.scale.y});
 return yy}
/* ---- morte: gli anelli rallentano, si staccano un arco alla volta e cadono nell'oceano, le ali si spengono; il grande occhio guarda ancora una volta il rover, poi si chiude e resta la stella ---- */
/* ================= MOSSE SOLO SUE (8.15.0, richiesta utente: piu' unico e piu' pericoloso) =================
   ecl ECLISSI: la stella inonda la strada di luce, l'unico riparo e' un'ombra che cambia corsia. Si segue l'ombra.
   eye SGUARDO: a palpebre chiuse un filamento cade sul rover e bisogna spostarsi; quando gli occhi si aprono chi cambia corsia viene fulminato. Si sta fermi.
   ring ANELLI: lancia i suoi tre anelli di pietra e fuoco, si passa dentro. Finche' non tornano l'occhio e' scoperto e prende un quarto di danno in piu' (naExp).
   NA = stato; naTick ogni passo dell'arena, naClear alla fine. Rosso = dove colpisce, come ovunque */
const NMT={ecl:.8,eye:.7,ring:.9};
const NA={ecl:null,eye:null,gt:[],gq:null,exp:0,m:null,n:[0,0,0]};
const naExp=e=>NA.exp>0&&e.bs&&e.bs.pl===4?1.25:1;
function naBox(i,x0,x1,z0,z1,y){if(x1-x0<.02||NA.n[i]>=16)return;dummy.position.set((x0+x1)/2,y,(z0+z1)/2);dummy.rotation.set(0,0,0);dummy.scale.set(x1-x0,.02,z1-z0);dummy.updateMatrix();NA.m[i].setMatrixAt(NA.n[i]++,dummy.matrix)}
function naInit(){if(NA.m)return;NA.m=[[0xff2a2a,.5,0],[0xff2a2a,1,0],[0xffc890,.55,1]].map(([c,o,a])=>{const m=new THREE.InstancedMesh(GEO.box,new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,blending:a?THREE.AdditiveBlending:THREE.NormalBlending}),16);m.frustumCulled=false;m.count=0;m.visible=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m})}
const NAX=4.35;/* bordo della strada */
function naEcl(e,b,d){const p2=b.ph>1,near=foNear(),L=[0,1,2,3,4].filter(i=>i!==near&&Math.abs(i-near)<3),v=(p2?3.1:2.6)+(b.imp?.3:0),P=[[0,LANES[pick(L)]]],W=p2?.9:1.05;let t=W+.45,i=LANES.indexOf(P[0][1]);P.push([t,P[0][1]]);
 for(let k=0;k<(p2?4:3)+(b.imp?1:0);k++){let j;do j=clamp(i+pick([-2,-1,1,2]),0,4);while(j===i);t+=Math.abs(LANES[j]-LANES[i])/v;P.push([t,LANES[j]]);t+=p2?.22:.34;P.push([t,LANES[j]]);i=j}
 NA.ecl={e,d,t:0,W,P,T:t+.1,hw:p2?1.02:1.1,tk:0,on:0,x:P[0][1]};b.tt=t+.55;SND.ar('bossCharge',e.x,W)}
function naEye(e,b,d){const p2=b.ph>1;NA.eye={e,d,t:0,k:0,n:(p2?4:3)+(b.imp?1:0),C:p2?.9:1.02,O:p2?1:1.05,op:0,x:R.x,hit:0};b.tt=NA.eye.n*(NA.eye.C+NA.eye.O)+.35;naBlink();
 if((SV.nmE||0)<3){SV.nmE=(SV.nmE||0)+1;toast($t('Quando gli occhi si aprono, non cambiare corsia','When the eyes open, don’t change lanes','Cuando los ojos se abran, no cambies de carril'),'warn')}}
/* occhi chiusi: un filamento cade dove sei, ci si deve spostare prima che si riaprano */
function naBlink(){const o=NA.eye;o.op=0;o.t=0;VF.push({x:clamp(R.x,-XMAX,XMAX),z:-.1,t:0,W:o.C*.8,dmg:o.d.dmg*.6,sd:Math.random()<.5?-1:1,si:0,hit:0,e:o.e})}
function naRing(e,b,d){const p2=b.ph>1;NA.gq={e,d,t:0,k:0,n:3,gap:p2?.72:.9,v:p2?13:11.5,i:foNear(),p2};NA.exp=1;dmgNum(e.x,6.6,e.z+1,$t('SCOPERTO','EXPOSED','AL DESCUBIERTO'),0xffc83d,'st');b.tt=3*NA.gq.gap+2.1}
function naGate(k){const g=new THREE.Group();feGeo();const b=feMat(g);b.emissive=new THREE.Color(0x3a2c26);const K=['arcA','arcB','arcC'][k],s=1.27/NMR[k][0];for(let j=0;j<4;j++){const m=new THREE.Mesh(nmG(K),b);m.rotation.z=j*Math.PI/2;m.scale.set(s,s,s*1.6);g.add(m);const q=new THREE.Mesh(nmG(K,1),FE.gm);q.rotation.z=j*Math.PI/2;q.scale.set(s,s,s*1.6);g.add(q);
  const a=(j+.5)*Math.PI/2,w=new THREE.Mesh(nmG('iris',1),FE.gm);w.position.set(Math.cos(a)*1.27,Math.sin(a)*1.27,.22);w.scale.setScalar(.15);g.add(w)}return g}
function naTick(dt){const o=NA.ecl,y=NA.eye,q=NA.gq;if(!o&&!y&&!q&&!NA.gt.length){if(NA.m&&NA.m[0].visible)for(const m of NA.m)m.visible=false;if(NA.exp>0)naHome();return}
 naInit();NA.n[0]=NA.n[1]=NA.n[2]=0;PT.lanes.length=0;
 if(o){o.t+=dt;const P=o.P;let i=0;while(i<P.length-2&&P[i+1][0]<=o.t)i++;const u=sat((o.t-P[i][0])/Math.max(.01,P[i+1][0]-P[i][0]));o.x=lerp(P[i][1],P[i+1][1],E.ioC(u));const lit=o.t>=o.W,z0=o.e.z+2.4,a=o.x-o.hw,c=o.x+o.hw;
  if(lit&&!o.on){o.on=1;flashScreen('#ffe0b0',.35,.35);shake(.3);fovKick=3;PP.ca=Math.max(PP.ca,.5);SND.ar('vsOpen',o.e.x);SND.ar('bossSlam4',0);HAPT.play([30,20,30])}
  naBox(lit?2:0,-NAX,a,z0,4,.05);naBox(lit?2:0,c,NAX,z0,4,.05);if(lit){naBox(0,-NAX,a,z0,4,.045);naBox(0,c,NAX,z0,4,.045)}naBox(1,a-.05,a+.05,z0,4,.07);naBox(1,c-.05,c+.05,z0,4,.07);
  const w=sat(o.t/o.W);NA.m[0].material.opacity=lit?.2:.22+.4*Math.abs(Math.sin(w*w*Math.PI*5));NA.m[2].material.opacity=.52;
  if(lit){lightX(0,3,-5,0xffd8a0,3.5);if(SV.fx||Math.random()<.5)for(let k=0;k<2;k++){let x=rnd(-NAX,NAX);if(Math.abs(x-o.x)<o.hw)x+=x>o.x?o.hw:-o.hw;if(Math.abs(x)<4.6)VX.add({k:12,r:o.e.bs.imp?3:8,x,y:rnd(2.2,4),z:rnd(-11,1),md:3,ax:0,ay:-1,az:0,vy:-15,w0:.06,w1:.03,h0:1.5,h1:1.9,life:.2,sc:0,a:.85})}
   o.tk-=dt;const out=Math.abs(R.x-o.x)>o.hw-.12;if(out&&!dying&&o.tk<=0&&o.t>o.W+.12){o.tk=.55;hurt(o.d.dmg*.42,false);vxPix(8,R.x,1,0,8,6,{sc:0})}}
  for(const l of LANES)if(Math.abs(l-o.x)>.85)PT.lanes.push(l);if(o.t>=o.T){NA.ecl=null;fx.ring(o.x,.06,0,0xcbb0ff,3,.4)}}
 if(y){y.t+=dt;if(!y.op){if(y.t>=y.C){y.op=1;y.t=0;y.x=null;y.hit=0;SND.ar('vsOpen',y.e.x);dmgNum(R.x,2.3,0,$t('FERMO!','FREEZE!','¡QUIETO!'),0xffffff,'st');VX.add({k:3,r:3,x:R.x,y:.08,z:0,md:2,w0:7,w1:2.3,e:1,life:.3,sc:0});HAPT.play([18],1)}}
  else{if(y.x==null&&y.t>.3)y.x=R.x;/* tempo per frenare */const k=y.t/y.O;VX.add({k:3,r:y.hit?4:3,x:y.x==null?R.x:y.x,y:.07,z:0,md:2,w0:2.5-.5*k,w1:2.5-.5*k,life:.04,a:.95,sc:0});
   if(y.x!=null&&!y.hit&&!dying&&Math.abs(R.x-y.x)>.55){y.hit=1;const w=y.e.r.ce.matrixWorld.elements;SG.beam(w[12],w[13],w[14],R.x,.9,0,0xffb060,1.5,.4,1);SG.beam(w[12],w[13],w[14],R.x,.9,0,0xffffff,.5,.45,1.2);for(let j=0;j<5;j++){const z=rnd(0,6.28);SG.beam(w[12]+Math.cos(z)*2.2,w[13]+Math.sin(z)*2.2,w[14],R.x,.9,0,0xff9a5a,.18,.3,.9)}vxBurst('fuoco',R.x,.8,-.3,1.1);shake(.4);fovKick=3;SND.ar('vsClap',R.x);HAPT.play([40,20,30]);if(hurt(y.d.dmg*.95,false)>0)stApply('torpore',1.1)}
   if(y.t>=y.O){if(++y.k>=y.n)NA.eye=null;else naBlink()}}}
 if(q){q.t-=dt;if(q.t<=0&&q.k<q.n){q.t=q.gap;const e=q.e,j=clamp(q.i+(q.k?pick([-2,-1,1,2]):pick([-1,1])),0,4),i1=j===q.i?(j?j-1:1):j,m=get('nmgate'+q.k,()=>naGate(q.k));m.visible=true;const s=clamp(LANES[i1]+(q.p2?pick([-1.6,1.6]):0),-3.2,3.2);NA.gt.push({m,k:q.k,e,x:s,x0:s,x1:LANES[i1],z:e.z+2,z0:e.z+2,v:q.v,d:q.d,h:0});if(e.r.rg[q.k])e.r.rg[q.k].out=1;q.i=i1;q.k++;SND.whoosh(e.x,'corazzato');SND.ar('bossShot',e.x);shake(.16);e.pu=1;fx.ring(e.x,3.2,e.z+1,0xffb060,4,.35)}if(q.k>=q.n&&!NA.gt.length)NA.gq=null}
 for(let i=NA.gt.length-1;i>=0;i--){const g=NA.gt[i],z1=g.z;g.z+=g.v*dt;const u=sat((g.z-g.z0)/-g.z0);g.x=lerp(g.x0,g.x1,E.ioC(sat(u*1.35)));g.m.position.set(g.x,1.32,g.z);g.m.rotation.set(0,0,T*2.2*(i%2?1:-1)+g.k);const near=sat(1.3-(-g.z)/g.v);
  /* cortina di fuoco ai lati e riga rossa dove arriva */if(g.z<1.5)for(let j=0;j<(SV.fx?3:1);j++){let x=rnd(-NAX,NAX);if(Math.abs(x-g.x)>1.25)VX.add({k:25,r:g.e.bs.imp?3:4,x,y:rnd(.25,1.5),z:g.z+.2,vz:g.v*.8,vy:rnd(.4,1.8),w0:.75,w1:1.35,e:1,rot:rnd(0,6),vr:rnd(-2,2),life:.3,p1:-.25,sc:0})}
  if(g.z<.3){naBox(0,-NAX,g.x1-1.02,-.45,.45,.05);naBox(0,g.x1+1.02,NAX,-.45,.45,.05);naBox(1,g.x1-1.07,g.x1-1,-.45,.45,.07);naBox(1,g.x1+1,g.x1+1.07,-.45,.45,.07);if(!o)NA.m[0].material.opacity=.3+.45*near*Math.abs(Math.sin(T*11));if(near>.15&&PT.lanes.length===0)for(const l of LANES)if(Math.abs(l-g.x1)>.7)PT.lanes.push(l)}
  if(!g.h&&z1<0&&g.z>=0){g.h=1;if(Math.abs(R.x-g.x1)>.9){if(!dying){shake(.3);if(hurt(g.d.dmg*.62,false)>0)stApply('fuoco',1.6,{dps:g.d.dmg*.05})}}else{fx.ring(R.x,1,0,0xffe0a0,2.4,.3);vxPix(8,R.x,1.2,0,8,6,{sc:0});SND.ar('bossSlam4',0)}}
  if(g.z>5.5){put('nmgate'+g.k,g.m);NA.gt.splice(i,1)}}
 NA.m.forEach((m,i)=>{m.count=NA.n[i];m.visible=m.count>0;if(m.count)m.instanceMatrix.needsUpdate=true})}
/* gli anelli tornano al loro posto */
function naHome(){NA.exp=0;const e=AR.boss;if(e&&e.r.rg)for(const g of e.r.rg)g.out=0}
function naClear(){NA.ecl=NA.eye=NA.gq=null;for(const g of NA.gt)put('nmgate'+g.k,g.m);NA.gt.length=0;if(NA.m)for(const m of NA.m){m.count=0;m.visible=false}naHome()}
function nmDie(e){naClear();if(e.r.rg)for(const g of e.r.rg){g.out=0;g.hs=1}const r=e.r;NM.fall={e,r,t:0,x:e.x,z:e.z,y:.35,k:0,a:Array.from({length:12},(_,i)=>({on:0,t:0,x:rnd(-1.6,1.6)+(i%2?1:-1),z:rnd(.2,1.6),rx:rnd(-2.5,2.5),rz:rnd(-2,2),s:0}))}}
function nmTick(dt){const F=NM.fall;if(!F)return;const e=F.e,r=F.r,m=e.m,P0=NP;F.t+=dt;e.t+=dt;const t=F.t;if(t>4.6){nmFallEnd();return}
 if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);m.position.set(F.x,F.y+Math.max(0,t-3.2)*.5,F.z);r.bM.emissive.setRGB(.1,.1,.1);
 P0.al=.6;P0.wr=0;P0.up=0;P0.sprd=.3;P0.jit=t<.7?1.5:0;P0.ey=null;P0.brk=1.3;P0.sp=Math.max(.15,1.6-t);P0.op=t<.9?1.2:t<2.4?.7:0;P0.big=t<3?1:0;P0.wd=Math.max(.001,1-sat((t-1.5)/1.3));
 while(F.k<12&&t>.75+F.k*.15){const a=F.a[(F.k*5)%12];a.on=1;F.k++;SND.es('h_ice',F.x,F.z)}
 for(const a of F.a)if(a.on){a.t+=dt;if(!a.s&&2*a.t-9*a.t*a.t<-3.3){a.s=1;const x=F.x+a.x*2,z=F.z+a.z*1.5;VX.add({k:3,r:3,x,y:.07,z,md:2,w0:.4,w1:5.6,e:1,life:.6});vxBits(16,x,.3,z,6,6)}}
 {const w=r.star.matrixWorld.elements;bsDs(m,16,(t-1.5)/3*.74,w[12],w[13],w[14],6,dt)}nmLook(r,R.x,.9,0);r.ceF.rotation.y=damp(r.ceF.rotation.y,clamp(Math.atan2(R.x-F.x,-F.z)*1.25,-.55,.55),3,dt);r.ceF.rotation.x=damp(r.ceF.rotation.x,.22,3,dt);nmPose(e,r,dt,e.t);
 const u=sat((t-3.5)/.9);r.ceF.scale.setScalar(Math.max(.001,1.12-1.12*E.inC(u)));r.sock.scale.setScalar(Math.max(.001,1-E.inC(sat((t-2.9)/.8))));r.star.scale.setScalar(Math.max(.001,E.outC(u)*2.5));r.starH.userData.i=.4+u*.9;for(const h of r.hug){const k=Math.max(.001,1-sat((t-1)/.8));h.up.scale.x=h.up.scale.z=h.fo.scale.x=h.fo.scale.z=k;h.h.scale.setScalar(k)}
 if(t>4.3&&!F.st){F.st=1;const w=r.star.matrixWorld.elements,L=F.e.bs.imp?30:22;/* resta la stella: enorme, ciano, il colore del rover (3.17.0, richiesta utente) */SG.cross(w[12],w[13],w[14],0x00b8ff,L,1.8,3.6,1.5);SG.cross(w[12],w[13],w[14],0x37e0ff,L*.7,1.1,3.4,1.8);SG.cross(w[12],w[13],w[14],0xffffff,L*.45,.6,3,2);SG.flash(w[12],w[13],w[14]+.2,0xc8f6ff,5,.8);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(F.x,.1,F.z,k%2?0xb8a0ff:0x37e0ff,9+k*5,1.4),k*220);SND.ar('vsDie',F.x);shake(.4)}}
function nmFallEnd(){const F=NM.fall;if(!F)return;NM.fall=null;bsDs(F.e.m);const r=F.r,m=F.e.m;if(m.parent===scene)scene.remove(m);m.visible=false;r.ceF.scale.setScalar(1.12);r.sock.scale.setScalar(1);r.star.scale.setScalar(1);for(const h of r.hug){h.up.scale.x=h.up.scale.z=h.fo.scale.x=h.fo.scale.z=1;h.h.scale.setScalar(1)}r.wd=1;r.brk=0;r.eo=0}
