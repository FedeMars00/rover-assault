//@@DATA
/* ROVER 11 E ARMATURE (6.2.0, richiesta utente: rifatti da zero). Modelli in tools/blender/rover.py; qui colori, montaggio e movimenti.
   Ordine dei colori: body bodyD plate plateD dark steel steelD acc accD x1 x2 x3 x4 glowS glowA glowW. La visiera e l'11 in coda restano SEMPRE ciano: e' sempre lui. */
const RVP={
 telaio:[0x2b6a92,0x1c4661,0xd3dbe0,0x9aa9b3,0x20242c,0x8a95a0,0x555e69,0xf2b430,0xb37a18,0xc89a62,0xb0522e,0,0,0x37e0ff,0xffb000,0xfff0c8],
 rottame:[0x55504a,0x39332e,0x8d8578,0x6e665c,0x1e1a18,0x8a8a88,0x4c4a48,0xe0a02a,0x9a5a1c,0x9a4a20,0xd0782c,0xd8ccb4,0,0x37e0ff,0xffb000,0xfff0c8],
 brina:[0x27528f,0x1b3a68,0xe4ecf4,0xb4c6da,0x1a2030,0x9fb0c4,0x5a6a80,0x1f4a8a,0x16356a,0xa8dcf4,0x74b4e4,0xe8faff,0,0x9ff3ff,0x9ff3ff,0xffffff],
 corteccia:[0x4a5a58,0x303c3c,0xa8b4a8,0x7c8a7e,0x1a1e1a,0x8a948c,0x545e58,0xb8902a,0x7a5a1c,0x3f7a34,0x7ab42e,0x4a2e18,0xff5ab4,0xa8f03a,0xffd24a,0xf4ffd0],
 brace:[0x2a2638,0x1b1826,0x4a4660,0x3a364e,0x121018,0x6a6680,0x403c54,0xc8923a,0x8a5a20,0x1e2c6a,0x2c4290,0x6a86d8,0,0x6a78ff,0xffb52a,0xfff0c0],
 velo:[0x3a3040,0x271f2e,0xe4d8cc,0xb8a8a4,0x18121c,0x9a8c98,0x5e5060,0xe0a040,0x8e5a26,0xf8f0e2,0,0,0x1a0c10,0xffd9a0,0xff7a1a,0xfff4d8]};
const RVG=['glowS','glowA','glowW'];
//@@CODE
/* legge un gruppo del modello (stesso formato compatto dei paesaggi): posizioni in millesimi, ombra + colore in un byte, indici */
const RVC=new Map();
function rvRaw(m,g){const k=m+'|'+g;let r=RVC.get(k);if(r!==undefined)return r;const d=RVM[m][g];if(!d){RVC.set(k,null);return null}const s=atob(d);let o=0;const vi=()=>{let n=0,h=0,b;do{b=s.charCodeAt(o++);n|=(b&127)<<h;h+=7}while(b&128);return n>>>1^-(n&1)},v=vi(),q=vi(),p=new Float32Array(v*3);
 for(let a=0;a<3;a++)for(let i=0,c=0;i<v;i++)p[i*3+a]=(c+=vi())/1000;const A=new Uint8Array(v);for(let i=0;i<v;i++)A[i]=s.charCodeAt(o++);const I=new Uint16Array(q);for(let i=0,c=0;i<q;i++)I[i]=c+=vi();r={p,A,I};RVC.set(k,r);return r}
/* L = [[modello, gruppo], ...] fusi in una geometria sola coi colori dell'armatura; mx = specchia/gira ogni pezzo */
function rvGeo(L,pal,glow){const R0=L.map(([m,g])=>rvRaw(m,g+(glow?'_g':''))).filter(Boolean),B=glow&&L[0][0]==='base'&&rvRaw('base',L[0][1]+'_g');if(!R0.length)return null;let v=0,n=0;for(const r of R0){v+=r.A.length;n+=r.I.length}
 const p=new Float32Array(v*3),c=new Float32Array(v*3),I=new Uint16Array(n);let o=0,q=0;const K1=pal.map(h=>new THREE.Color(h)),K0=RVP.telaio.map(h=>new THREE.Color(h));
 for(const r of R0){const K=r===B?K0:K1;/* le luci del rover (visiera, 11 in coda) non cambiano mai colore */p.set(r.p,o*3);for(let i=0;i<r.A.length;i++){const a=(r.A[i]>>4)/15,b=K[r.A[i]&15],k=glow?1:.2+.8*Math.min(1,a*a*1.2),j=(o+i)*3;c[j]=b.r*k;c[j+1]=b.g*k;c[j+2]=b.b*Math.min(1,k*1.04)}for(let i=0;i<r.I.length;i++)I[q++]=r.I[i]+o;o+=r.A.length}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setIndex(new THREE.BufferAttribute(I,1));g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();return g}
/* nastro: giro attorno alle tre ruote (cerchi [z, y, raggio] visti di fianco), campionato a passo regolare: [y, z, angolo] */
function rvPath(C,N){const hull=[],n=C.length;for(let i=0;i<n;i++){const a=C[i],b=C[(i+1)%n],dz=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dz,dy),th=Math.atan2(dy,dz)-Math.PI/2+Math.asin((a[2]-b[2])/L);hull.push([a,b,th])}
 const P=[];for(let i=0;i<n;i++){const pr=hull[(i+n-1)%n],cu=hull[i],c=C[i];let t0=pr[2],t1=cu[2];while(t1<t0)t1+=Math.PI*2;for(let k=0;k<=8;k++){const t=t0+(t1-t0)*k/8;P.push([c[0]+Math.cos(t)*c[2],c[1]+Math.sin(t)*c[2]])}}
 let L=0;const S=[0];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];L+=Math.hypot(b[0]-a[0],b[1]-a[1]);S.push(L)}const out=new Float32Array(N*3);let j=0;
 for(let i=0;i<N;i++){const s=i/N*L;while(S[j+1]<s)j++;const a=P[j%P.length],b=P[(j+1)%P.length],u=(s-S[j])/Math.max(1e-6,S[j+1]-S[j]);out[i*3]=a[1]+(b[1]-a[1])*u;out[i*3+1]=a[0]+(b[0]-a[0])*u;out[i*3+2]=Math.atan2(b[1]-a[1],b[0]-a[0])}return{t:out,N,L}}
/* ================= ROBOT ================= */
const R={g:new THREE.Group(),ch:new THREE.Group(),head:new THREE.Group(),gun:new THREE.Group(),bar:new THREE.Group(),x:0,tx:0,vx:0,ry:0,y:0,hop:0,
 rc:{x:0,v:0},hl:{x:0,v:0},an:{x:0,v:0},anx:{x:0,v:0},roll:{x:0,v:0},pitch:{x:0,v:0},hit:0,rev:0,look:0,lastS:0,exT:0,dT:0,
 pods:[],off:[0,0],blT:3,bl:0,eye:0,eyeT:0,mB:{color:new THREE.Color()},mA:{color:new THREE.Color()}};
const RVB=16;/* maglie per cingolo */
{
 const g=R.g;
 R.m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.5,metalness:.22});R.m.userData.vcb=1;heroMat(R.m,'other');
 R.gm=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true});R.gm.userData.vcb=1;
 g.add(R.ch);R.head.position.set(0,.86,.02);R.ch.add(R.head);R.exh=new V3(.3,1.08,.56);
 R.gun.position.set(0,.7,-.36);R.ch.add(R.gun);{const m=M(0x2b2f36);R.gbox=P('box',m,.3,.24,.24,0,0,0,R.gun);heroMat(m,'dark')}R.gun.add(R.bar);
 R.muzZ=-.7;R.wcache={};R.wpop=1;R.wk=1;
 R.pad=new THREE.Group();R.pad.visible=false;
 R.shield=new THREE.Mesh(GEO.ico,new THREE.MeshBasicMaterial({color:0xffd76a,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,wireframe:true}));R.shield.scale.setScalar(2.2);R.shield.position.y=.7;R.shield.visible=false;g.add(R.shield);
 /* quattro cingoli: gruppo che si alza e si piega (b), pezzi fissi (f, dietro girati di mezzo giro), ruote */
 for(const z of[-1,1])for(const s of[-1,1]){const b=new THREE.Group(),f=new THREE.Group();b.position.set(s*(z<0?.74:.61),.435,z<0?-.52:.43);/* 7.2.2: davanti piu' larghi e piu' avanti, cosi' da dietro se ne vedono quattro */if(z>0)f.rotation.y=Math.PI;b.add(f);g.add(b);const w=[-.2,.2].map(q=>{const h=new THREE.Group();h.position.set(0,-.29,q);b.add(h);return h}),t=new THREE.Group();b.add(t);R.pods.push({b,f,w,t,s,z,bx:z<0?.74:.61,y:0,v:0,yw:0,wv:0,sp:0,lx:0,lv:0,bt:.4+Math.random(),ph:Math.random()*6});b.rotation.order='YZX'}
 /* quattro ammortizzatori: stelo e molla ambra (due mesh a istanze) */
 {const rs=[];for(let i=0;i<6;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.066,.026,4,8));t.rotation.x=Math.PI/2;t.position.y=-.42+i*.168;t.updateMatrix();rs.push(t)}const mk=(ge,m)=>{const q=new THREE.InstancedMesh(ge,m,4);q.frustumCulled=false;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);const m4=new THREE.Matrix4();for(let i=0;i<4;i++)q.setMatrixAt(i,m4);g.add(q);return q};R.sus=[mk(new THREE.CylinderGeometry(.026,.036,1,6),MS(0x4c5563)),mk(mergeGeos(rs),MS(0xffb000))]}
 /* nastri: una sola InstancedMesh per tutti e quattro (maglia = piastra + dente), matrici scritte a mano */
 {const a=new THREE.BoxGeometry(.25,.034,.078),d=new THREE.BoxGeometry(.2,.03,.03);d.translate(0,-.03,0);const ge=mergeGeos([new THREE.Mesh(a),new THREE.Mesh(d)]),n=ge.attributes.position.count,c=new Float32Array(n*3),A=new THREE.Color(0x2c3038),B=new THREE.Color(0x14161b);for(let i=0;i<n;i++){const q=i<n/2?B:A;c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b}ge.setAttribute('color',new THREE.BufferAttribute(c,3));
  R.belt=new THREE.InstancedMesh(ge,R.m,RVB*4);R.belt.frustumCulled=false;R.belt.castShadow=R.belt.receiveShadow=true;R.belt.instanceMatrix.setUsage(THREE.DynamicDrawUsage);const m=new THREE.Matrix4();for(let i=0;i<RVB*4;i++)R.belt.setMatrixAt(i,m);g.add(R.belt);
  R.path=rvPath([[-.2,-.29,.118],[.2,-.29,.118],[0,0,.13]],128)}
 /* visiera e pupille: gli occhi del rover */
 R.face=new THREE.Group();R.head.add(R.face);R.visor=new THREE.Mesh(rvGeo([['base','vis']],RVP.telaio,1),R.gm);R.face.add(R.visor);R.pup=new THREE.Mesh(rvGeo([['base','pup']],RVP.telaio),R.m);R.face.add(R.pup);R.face.children.forEach(o=>{o.geometry.translate(0,-.235,0);o.position.y=.235});
 R.ant=new THREE.Group();R.ant.position.set(.21,.42,.14);R.head.add(R.ant);
 castAll(g);R.shield.castShadow=false;pruneShadows(g,.22);btReg(g);scene.add(g);
}
/* pezzi di ogni armatura: cosa si fonde con lo scafo, cosa resta mobile */
function rvBuild(id){const A=id==='telaio'?null:id,pal=RVP[id],old=R.lk;if(old)for(const o of old.all){btUnreg(o);o.parent.remove(o);if(o.isMesh&&!old.geos.has(o.geometry))o.geometry.dispose()}if(old)for(const q of old.geos)q.dispose();
 const L=R.lk={id,all:[],geos:new Set(),anim:null},put=(par,geo,mat,sh)=>{if(!geo)return null;const m=new THREE.Mesh(geo,mat);m.castShadow=!!sh;m.receiveShadow=!!sh;par.add(m);L.all.push(m);return m},
  duo=(par,list)=>{put(par,rvGeo(list,pal),R.m,1);put(par,rvGeo(list,pal,1),R.gm)},shr=(pars,list)=>{const a=rvGeo(list,pal),b=rvGeo(list,pal,1);for(const q of[a,b])if(q)L.geos.add(q);for(const p of pars){put(p,a,R.m,1);put(p,b,R.gm)}};
 duo(R.ch,[['base','ch'],A?[A,'ch']:['base','gear']]);duo(R.head,[['base','hd']].concat(A?[[A,'hd']]:[]));if(!A)duo(R.ant,[['base','ant']]);
 shr(R.pods.map(p=>p.f),[['base','pod'],[A||'base','fen']]);shr(R.pods.flatMap(p=>p.w),[['base','whl']]);shr(R.pods.map(p=>p.t),[['base','spr']]);
 R.wardO=null;if(A){const grp=(par,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);par.add(o);L.all.push(o);return o};
  const part=(g,names)=>duo(g,names.map(n=>[A,n]));L.anim=RVA[A]({grp,part,put,pal,geo:(n,gl)=>rvGeo([[A,n]],pal,gl),shr})}
 for(const o of L.all)btReg(o)}
const RVT=new V3(),rvEmit=(o,col,vy,n,sz)=>{if(!R.g.visible||HNG.on&&!SV.fx)return;for(let i=0;i<n;i++){o.getWorldPosition(RVT);FXG.add({x:RVT.x+rnd(-.05,.05),y:RVT.y,z:RVT.z+rnd(-.05,.05),vx:rnd(-.2,.2),vy:vy*rnd(.7,1.3),vz:rnd(-.1,.3),life:rnd(.4,.8),s0:sz,s1:0,c:CC(col),scroll:0})}};
const rvMenu=()=>state==='menu';
const RVA={
 /* ROTTAMAIA: la bobina gira, un anello di campo corre da un polo all'altro; piu' veloce quando strappa essenza */
 rottame(K){const c=K.grp(R.ch,0,1.13,.42),r=K.grp(R.ch,0,1.13,.42);K.part(c,['coil']);K.part(r,['ring']);
  return dt=>{c.rotation.x+=dt*(1.3+clamp(S,0,14)*.12);const k=1+.14*Math.sin(T*5);r.scale.set(1,k,k);r.position.x=Math.sin(T*1.9)*.19;if(Math.random()<dt*2)rvEmit(r,0xffb347,.5,1,.05)}},
 /* BOREALE: lente di guardia sopra il muso, sei spicchi che si accendono con la carica (R.ward) e si frantumano parando (R.wardBrk) */
 brina(K){if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);const w=K.grp(R.ch,0,1.52,-.6),f=new THREE.Group(),WR=.26,F=[];w.rotation.x=-.35;w.add(f);const fr=new THREE.Mesh(K.geo('wfr'),R.m);fr.scale.setScalar(.87);f.add(fr);
  const a=M(0xd8f4ff,{roughness:.2,metalness:.1,emissive:0x2f6a8c}),b=M(0x9fdcf6,{roughness:.2,metalness:.1,emissive:0x1f4f78});for(let i=0;i<6;i++){const t=(i+.5)*Math.PI/3,m=P('tri3',i%2?a:b,1,1,.03,Math.cos(t)*WR*.433,Math.sin(t)*WR*.433,0,f);m.rotation.z=t+Math.PI/2;m.castShadow=false;F.push(m)}
  const core=P('oct',GL(0x9ff3ff),.1,.14,.08,0,0,.03,f);R.wardO=w;
  return dt=>{const q=rvMenu()?1:R.ward??1,bk=R.wardBrk||0;if(bk>0)R.wardBrk=Math.max(0,bk-dt*1.4);for(let i=0;i<6;i++){const k=bk>0?0:clamp(q*6-i,0,1);F[i].visible=k>.02;F[i].scale.set(WR*1.12*k,WR*.84*k,.03)}
   const full=q>=1&&bk<=0;f.rotation.z+=dt*(full?.55:.12);w.position.y=1.52+Math.sin(T*2)*.03;const s=(full?1.15+.18*Math.sin(T*5):.55+.45*q)*(bk>0?.3:1);core.scale.set(.1*s,.14*s,.08*s);if(full&&Math.random()<dt*3)rvEmit(core,Math.random()<.5?0xdff6ff:0x9ff3ff,.3,1,.04)}},
 /* SIMBIONTE: tre sacche che respirano, due foglie, un fiore che si spalanca quando divora uno stato (R.symK) */
 corteccia(K){const sac=[[-.24,1.05,.46,1.05],[-.05,1.1,.36,.8],[-.2,1.04,.24,.62]].map(([x,y,z,s])=>{const g=K.grp(R.ch,x,y,z);g.scale.setScalar(s);g.userData.s=s;return g});K.shr(sac,[['corteccia','sac']]);const bud=K.grp(R.ch,.17,1.03,.5);K.part(bud,['bud']);bud.scale.setScalar(1.25);
  const pet=[];for(let i=0;i<5;i++){const a=K.grp(bud,0,.2,0);a.rotation.y=i*Math.PI*2/5;const b=new THREE.Group();a.add(b);pet.push(b)}K.shr(pet,[['corteccia','pet']]);const lf=[[.2,1.02,.5,.75],[.27,1.0,.34,-.15]].map(([x,y,z,r])=>{const g=K.grp(R.ch,x,y,z);g.rotation.y=r;return g});K.shr(lf,[['corteccia','leaf']]);
  return dt=>{const k=rvMenu()?.35+.3*Math.sin(T*.9):R.symK||0;sac.forEach((g,i)=>{const b=1+.07*Math.sin(T*2.1+i*2)+k*.22;g.scale.set(g.userData.s*b,g.userData.s*(b+.05*Math.sin(T*3.3+i)),g.userData.s*b)});for(const p of pet)p.rotation.x+=((.25+.12*Math.sin(T*1.5)+k*1.05)-p.rotation.x)*Math.min(1,dt*9);bud.rotation.z=-.08+Math.sin(T*1.3)*.06;bud.rotation.x=.4+Math.sin(T*1.1+1)*.05;lf.forEach((g,i)=>g.rotation.z=-.75+.1*Math.sin(T*1.7+i*2));if(k>.3&&!rvMenu()&&Math.random()<dt*14)rvEmit(bud,0xd8ff3c,1,1,.05)}},
 /* MERIDIANA: due vele di celle solari; ogni tacca di carica (R.heat) accende una cella e apre le vele, il colpo le spalanca (R.heatBl) */
 brace(K){const sl=[0,1].map(i=>K.grp(R.ch,i?-.3:.3,.98,.42)),gm=new THREE.MeshBasicMaterial({color:0xffb52a}),cell=[];K.shr(sl,[['brace','sail']]);for(let i=0;i<5;i++){const g=K.geo('c'+i,1);sl.forEach((s,j)=>{const m=K.put(s,g,gm);m.userData.n=i*2+j;cell.push(m)});R.lk.geos.add(g)}
  const lamp=K.grp(R.ch,0,1.12,.4);K.part(lamp,['lamp']);let op=.5;
  return dt=>{const h=rvMenu()?5+5*Math.sin(T*.7):R.heat||0,bl=R.heatBl||0;if(bl>0)R.heatBl=Math.max(0,bl-dt*1.6);op+=((bl>0?1.15:.42+h*.05)-op)*Math.min(1,dt*(bl>0?14:4));const a=1.05-op+.03*Math.sin(T*2.3);sl[0].rotation.set(.12,-a,-.62-op*.22);sl[1].rotation.set(-.12,Math.PI+a,-.62-op*.22);
   for(const m of cell)m.visible=bl>0||m.userData.n<h-.01;gm.color.setHex(bl>.4?0xfff0c0:0xffb52a);lamp.scale.setScalar((.72+h*.045)*(1+.06*Math.sin(T*(3+h*.5)))+bl*.7);if(Math.random()<dt*(.6+h*.7))rvEmit(lamp,Math.random()<.4?0xfff0c0:0xffb52a,.8,1,.04)}},
 /* VEGLIA: due anelli d'occhi attorno a un occhio che si guarda in giro. Potere usato (R.nyet=0) = palpebre chiuse, anelli fermi; invulnerabile = tutto spalancato */
 velo(K){const y=1.27,ra=K.grp(R.ch,0,y,.4),rb=K.grp(R.ch,0,y,.4),orb=K.grp(R.ch,0,y,.4),up=K.grp(R.ch,0,y,.4),lo=K.grp(R.ch,0,y,.4);K.part(ra,['ra']);K.part(rb,['rb']);K.part(orb,['orb']);K.shr([up,lo],[['velo','lid']]);
  const ey=R.pods.map(p=>{const g=K.grp(p.f,0,.268,0);g.userData.t=rnd(1,5);g.userData.b=0;return g}),fh=K.grp(R.head,0,.445,-.33);fh.rotation.x=-1.05;fh.userData.t=2;fh.userData.b=0;K.shr(ey,[['velo','eye']]);K.part(fh,['eyh']);ey.push(fh);let op=1,sp=0,an=0;
  return dt=>{const mn=rvMenu(),inv=mn?0:R.inv||0,used=!mn&&!R.nyet&&inv<=0;for(const e of ey){const u=e.userData;u.t-=dt;if(u.t<0){u.b=.16;u.t=rnd(2.2,6.5)}if(u.b>0)u.b-=dt;const q=used?.1:inv>0?1.2:u.b>0?Math.abs(u.b-.08)/.08*.9+.1:1;e.scale.z+=(q-e.scale.z)*Math.min(1,dt*16)}
   op+=((used?0:inv>0?1.35:1)-op)*Math.min(1,dt*7);up.rotation.x=-1.2*op;lo.rotation.x=Math.PI+1.15*op;sp+=((used?.05:inv>0?5:.7)-sp)*Math.min(1,dt*3);an+=dt*sp;ra.rotation.set(.35,an,.2);rb.rotation.set(an*1.3,.5,1.2);
   orb.rotation.y=used?0:Math.sin(T*.7)*.5+(inv>0?Math.sin(T*9)*.2:0);orb.rotation.x=used?0:Math.sin(T*.43)*.25;up.rotation.y=orb.rotation.y;lo.rotation.y=-orb.rotation.y;if(!used&&Math.random()<dt*(inv>0?20:1.6))rvEmit(orb,inv>0?0xd8fff0:0xffd9a0,.6,1,.05)}}
};
let rvVw='';/* armatura solo guardata nell'hangar (rkView) */
function applyLook(){
 const w=state==='menu'&&rvVw||SV.worn,id=RVP[w]?w:'telaio',a=ARMORS[id];if(!R.lk||R.lk.id!==id)rvBuild(id);
 R.mB.color.setHex(RVP[id][0]);R.mA.color.setHex(RVP[id][7]);R.m.color.setScalar(HNG.on?1:HERO.bodyK);if(HNG.on)hgEnv(true);
 turn.userData.ring.material.color.setHex(id==='telaio'?0x37e0ff:a.glow);
}
