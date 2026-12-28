//@@DATA
/* CIELI E ORIZZONTI (7.2.0, richiesta utente: cielo piu' ricco ma con dettagli chiari, che abbia un senso con lo spazio e col pianeta). Prima all'orizzonte c'era nero.
   Per pianeta: h = colore dell'aria all'orizzonte (anche della nebbia: la strada ci sfuma dentro), g = sfumatura [quota, colore], a/b = sagome lontane e vicine,
   e = luci accese sulle sagome, n = pianeta che si vede basso sull'orizzonte: SEMPRE il prossimo della corsa (da Augura si vede Favilla, da dove si arriva) */
const SKD=[
 {h:0x5a2412,g:[[-20,0x5a2412],[7,0xc05a28],[13,0x9a401e],[24,0x4e1c14],[46,0x140709],[90,0x070305]],a:0x7a3018,b:0x34120c,e:0xffb000,n:1,x:-31,y:18.5,s:8.5,st:0xffd0a0},
 {h:0x35588c,g:[[-20,0x35588c],[7,0x5f86bc],[13,0x3a5f94],[24,0x1f3a6a],[46,0x0c1a38],[90,0x050a18]],a:0x4a70a8,b:0x223f70,e:0xffe9a0,n:2,x:30,y:19,s:9,st:0xffffff},
 {h:0x1c4a30,g:[[-20,0x1c4a30],[7,0x6aa850],[13,0x3f8658],[24,0x1e5244],[46,0x071a18],[90,0x030a0a]],a:0x2c6a40,b:0x0b2a1c,e:0xffe23a,n:3,x:-30,y:19.5,s:8.5,st:0xd8ffb0},
 {h:0x3a0e0a,g:[[-20,0x3a0e0a],[7,0xc0401a],[12,0x842412],[24,0x40100e],[46,0x120506],[90,0x080203]],a:0x5a160c,b:0x240807,e:0xff6a00,n:4,x:31,y:19.5,s:9,st:0xffc09a},
 {h:0x2a1858,g:[[-20,0x2a1858],[7,0x7a58d0],[13,0x4c36a0],[24,0x261858],[46,0x0c0820],[90,0x05040e]],a:0x3e2a80,b:0x1c1040,e:0xf0e8ff,n:3,x:-31,y:22.5,s:6,st:0xf0e8ff}];
//@@CODE
/* ================= CIELO ================= una mesh ferma (sfumatura, sagome, stelle) e un pianeta; nessuna luce, nessun aggiornamento per fotogramma tranne la lentissima rotazione */
const SKB={i:-1,m:null,p:null,g:new THREE.Group()};SKB.g.position.z=-205;scene.add(SKB.g);scene.remove(skyOrb);scene.remove(skyRing);
function skyBuild(i){if(SKB.i===i&&!SKB.re)return skyTint(i);SKB.i=i;const D=SKD[i],V=[],C=[],c=new THREE.Color(),r=stRng(911+i*7);
 const tri=(z,h,...p)=>{c.setHex(h);for(let k=0;k<6;k+=2){V.push(p[k],p[k+1],z);C.push(c.r,c.g,c.b)}},
  quad=(z,h,x0,y0,x1,y1,x2,y2,x3,y3)=>{tri(z,h,x0,y0,x1,y1,x2,y2);tri(z,h,x0,y0,x2,y2,x3,y3)},box=(z,h,x,y,w,t)=>quad(z,h,x-w/2,y,x+w/2,y,x+w/2,y+t,x-w/2,y+t),
  poly=(z,h,P,y0)=>{for(let k=0;k+3<P.length;k+=2)quad(z,h,P[k],y0,P[k+2],y0,P[k+2],P[k+3],P[k],P[k+1])},
  disk=(z,h,x,y,R,n,a0,a1,r0)=>{a0=a0||0;a1=a1==null?6.2832:a1;for(let k=0;k<n;k++){const a=a0+(a1-a0)*k/n,b=a0+(a1-a0)*(k+1)/n;if(r0)quad(z,h,x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*R,y+Math.sin(a)*R,x+Math.cos(b)*R,y+Math.sin(b)*R,x+Math.cos(b)*r0,y+Math.sin(b)*r0);else tri(z,h,x,y,x+Math.cos(a)*R,y+Math.sin(a)*R,x+Math.cos(b)*R,y+Math.sin(b)*R)}},
  star=(x,y,R,h)=>{const w=R*.13;tri(-2,h,x-w,y,x,y+R,x+w,y);tri(-2,h,x-w,y,x+w,y,x,y-R);tri(-2,h,x,y-w,x+R*.75,y,x,y+w);tri(-2,h,x,y-w,x,y+w,x-R*.75,y)};
 /* sfumatura */{const G=D.g,a=new THREE.Color(),b=new THREE.Color();for(let k=0;k<G.length-1;k++){a.setHex(G[k][0+1]);b.setHex(G[k+1][1]);const y0=G[k][0],y1=G[k+1][0];for(const[p,q]of[[y0,a],[y0,a],[y1,b],[y0,a],[y1,b],[y1,b]])C.push(q.r,q.g,q.b);V.push(-330,y0,-4,330,y0,-4,330,y1,-4,-330,y0,-4,330,y1,-4,-330,y1,-4)}}
 for(let k=0;k<26;k++)star((r()-.5)*190,17+r()*46,.35+r()*(k%6===0?1.5:.5),k%4===0?D.st:0xffffff);
 const A=D.a,B=D.b,E=D.e,cr=(n,w,f)=>{const P=[];for(let k=0;k<=n;k++){const x=-150+300*k/n;P.push(x,f(x,k))}return P},vl=x=>sat((Math.abs(x)-13)/26);/* in mezzo, dove nascono i nemici, l'orizzonte resta basso e pulito */
 if(i===0){/* ROBIGO: altopiani e tavolati di roccia */
  poly(-3,A,cr(60,5,x=>6+vl(x)*(5+3*Math.round(Math.sin(x*.07)*2+Math.sin(x*.19)))),-20);/* tavolati isolati: cime piatte e pareti ripide */for(const[x,h,w,t]of[[-54,17,13,.8],[-30,11,6,.6],[36,19,15,.82],[62,13,9,.7],[88,16,12,.8],[-86,14,14,.8]])quad(-2.5,B,x-w,0,x+w,0,x+w*t,h,x-w*t,h);
  poly(-2.2,B,cr(48,3,(x,k)=>5.4+vl(x)*(2+1.6*(k%3===0))),-20)}
 else if(i===1){/* MANES: solo creste di ghiaccio con la neve in cima */
  const M=(x,y,h,w,k,s)=>{tri(-3,k,x-w,0,x,h,x+w,0);tri(-2.9,s,x-w*.24,h*.76,x,h,x+w*.3,h*.7);tri(-2.9,s,x-w*.24,h*.76,x+w*.3,h*.7,x+w*.02,h*.6)};for(const[x,h,w]of[[-86,24,24],[-60,18,20],[-42,26,19],[52,17,18],[72,27,24],[98,21,22],[-24,11,13],[24,10,12]])M(x,0,h,w,A,0xc4dcf0);
  for(const[x,h,w]of[[-70,13,15],[40,14,16],[88,12,14]])M(x,0,h,w,B,A);poly(-2.2,B,cr(40,3,x=>5.2+vl(x)*(1.6+1.2*Math.sin(x*.4))),-20)}
 else if(i===2){/* PERSONA, faceva crescere: chiome tonde, e un albero-volto che guarda la strada con due occhi accesi */
  for(let k=0;k<26;k++){const x=-120+k*9.6+(r()-.5)*4,v=vl(x);disk(-3,A,x,4+v*4,3+v*(4+r()*4),12)}box(-3,A,0,-20,300,26);
  const T=(x,s)=>{quad(-2.6,B,x-3*s,0,x+3*s,0,x+2*s,16*s,x-2*s,16*s);disk(-2.6,B,x,20*s,9*s,14);disk(-2.6,B,x-8*s,16*s,5*s,12);disk(-2.6,B,x+8*s,17*s,5.4*s,12);disk(-2.4,E,x-3*s,20*s,1.35*s,8);disk(-2.4,E,x+3*s,20*s,1.35*s,8);disk(-2.3,B,x-3*s,20*s,.6*s,6);disk(-2.3,B,x+3*s,20*s,.6*s,6);quad(-2.4,E,x-2.4*s,15.4*s,x+2.4*s,15.4*s,x+1.6*s,16.6*s,x-1.6*s,16.6*s)};T(42,1);T(-64,.75);
  for(const x of[-46,64,78])quad(-2.5,B,x-1,0,x+1,0,x+.5,22,x-.5,22),disk(-2.5,B,x,23,4.6,10);for(let k=0;k<30;k++){const x=-120+k*8.3,v=vl(x);disk(-2.2,B,x,2+v*1.5,3+v*2,9)}}
 else if(i===3){/* FAVILLA, bruciava: il vulcano spaccato dalla lava, un secondo vulcano e coni accesi (7.8.0) */
  tri(-3,A,-84,0,-44,27,2-10,0);quad(-3,A,-52,22,-44,27,-39,27,-32,20);quad(-2.9,E,-43.6,27,-40.4,27,-39.4,17,-41.4,17);quad(-2.9,E,-41.4,17,-39.4,17,-36,9,-39,9);quad(-2.9,E,-39,9,-36,9,-36.5,0,-41,0);disk(-3.2,0xc4381a,-42,27,6,14);tri(-3,A,34,0,72,21,112,0);
  /* secondo vulcano, piu' vicino, con due colate; coni bassi all'orizzonte */quad(-2.6,B,24,0,86,0,60,23,50,23);quad(-2.5,E,51,23,59,23,58,20.6,52.5,20.6);quad(-2.5,E,53,21,55.4,21,51,10,48.4,10);quad(-2.5,E,48.4,10,51,10,49,0,45.5,0);quad(-2.5,E,57,21,58.4,21,64,8,62,8);
  for(const[x,h,w]of[[-14,8,9],[104,12,15],[-104,14,17]]){quad(-2.4,B,x-w,0,x+w,0,x+w*.2,h,x-w*.2,h);box(-2.3,E,x,h-.9,w*.36,.9)}
  poly(-2.2,B,cr(56,3,(x,k)=>5+vl(x)*(1+2.6*((k*7)%5)/5)),-20)}
 else{/* AUGURA: solo il mare fino all'orizzonte (7.3.0), del colore della nebbia, con pochi riflessi. Lo tsunami e' in umTsu */
  box(-3,D.h,0,-20,660,26.2);for(let k=0;k<16;k++){const x=(r()-.5)*220;box(-2.9,0x4a34a0,x,4.6+r()*1.3,5+r()*12,.22)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
 if(!SKB.m){SKB.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide}));SKB.m.frustumCulled=false;SKB.m.renderOrder=-5;SKB.g.add(SKB.m)}else{SKB.m.geometry.dispose();SKB.m.geometry=g}
 if(SKB.p){SKB.g.remove(SKB.p);SKB.p.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}const p=SKB.p=stPlanet(D.n);p.traverse(o=>{o.frustumCulled=false});p.scale.setScalar(D.s);p.position.set(D.x,D.y,10);SKB.g.add(p);
 if(scene.fog)scene.fog.color.setHex(D.h);if(scene.background)scene.background.setHex(D.g[D.g.length-1][1])}
function skyTint(i){const D=SKD[i];if(scene.fog)scene.fog.color.setHex(D.h);if(scene.background)scene.background.setHex(D.g[D.g.length-1][1])}
SKYOK=1;skyBuild(SV.planet);
