//@@DATA
/* I CINQUE PIANETI (7.5.0, richiesta utente: "aggiorniamo il design del modello 3D dei pianeti"; i soggetti sono idee di Claude). Un modello solo per tutto: mappa stellare, volo, striscia della home,
   oblo' e cieli. Ognuno racconta chi ci abita: Robigo deserto con un canyon, altopiani e un anello di sassi e sabbia (7.8.1, prima era una miniera); Manes ghiacciai e crepacci; Persona che porta una maschera;
   Favilla crosta spaccata, vulcani e magma (7.11.0); Augura mare con un gorgo, un'onda che gli gira attorno e l'astrolabio.
   La sfera si calcola qui (quote e colori per faccia), i pezzi sopra vengono da Blender (tools/blender/varchi_pianeti.py, w_*). Il davanti e' +z */
const PLN=['w_robigo','w_manes','w_persona','w_favilla','w_augura'],PLM={};
//@@CODE
/* celle sulla sfera: [distanza dal centro piu' vicino, distanza dal secondo, numero della cella] */
function plCells(n,seed){const r=pvRng(seed),P=[];for(let k=0;k<n;k++){const y=1-2*(k+.5)/n,q=Math.sqrt(1-y*y),a=k*2.39996+(r()-.5)*.9,v=new THREE.Vector3(Math.cos(a)*q+(r()-.5)*.22,y+(r()-.5)*.22,Math.sin(a)*q+(r()-.5)*.22).normalize();P.push(v.x,v.y,v.z,r())}
 const o=[0,0,0,0];return(x,y,z)=>{let a=-2,b=-2,c=0;for(let k=0;k<n;k++){const d=x*P[k*4]+y*P[k*4+1]+z*P[k*4+2];if(d>a){b=a;a=d;c=k}else if(d>b)b=d}o[0]=Math.acos(Math.min(1,a));o[1]=Math.acos(Math.min(1,b));o[2]=c;o[3]=P[c*4+3];return o}}
const plN=(x,y,z,f)=>Math.sin(x*f+Math.sin(y*f*.7+1.7)*1.6)*Math.sin(y*f*1.1+Math.sin(z*f*.8)*1.4)*Math.sin(z*f+x*f*.4);
/* superficie: f(x,y,z,o) scrive o.h (quota) e o.c (colore); o.g = si illumina da sola */
function plSurf(i){
 if(i===0){/* 7.8.1 (richiesta utente: niente ferro ne' miniere): dune, altopiani a strati e un canyon enorme che attraversa il pianeta */const C=plCells(46,5),B=[0xe8a45c,0xc8703a,0xa8522a,0x7c3a1c,0x4a2414];
  return(x,y,z,o)=>{const d=Math.abs(y*.86-x*.42+.1+.17*Math.sin(x*4.2+1)+.07*Math.sin(x*9.5+z*5)),R=.2+.05*Math.sin(x*3+2);if(d<R){const k=Math.min(4,Math.floor((1-d/R)*5));o.h=-.034*k-.01;o.c=B[k];return}
   const c=C(x,y,z),e=c[1]-c[0];if(c[3]>.66){/* altopiano: pareti a fasce, cima piatta */const k=e<.045?0:e<.085?1:e<.12?2:3;o.h=[.015,.05,.085,.105][k];o.c=[0x6a3218,0xb8602e,0x8a4422,c[3]>.84?0xf0b878:0xdc8c48][k];return}
   const w=Math.sin((y+.16*plN(x,y,z,2.2))*20);o.h=.012*w;o.c=w>.55?0xf4bc7c:w>-.35?0xe09a54:0xc27038}}
 if(i===1){/* 7.11.0 (scelta dell'utente: ghiacciai e crepacci, niente volto): lastroni quasi bianchi spaccati da cinque crepacci diversi che partono da un punto davanti, due larghi e lunghi, a gradini fino al turchese acceso in fondo; crepe sottili fra un lastrone e l'altro */
  const C=plCells(34,9),Q=[-.119,.02,.993],U=[.993,0,.119],W=[Q[1]*U[2]-Q[2]*U[1],Q[2]*U[0]-Q[0]*U[2],Q[0]*U[1]-Q[1]*U[0]],zz=v=>Math.abs((v%1+1)%1-.5)*4-1,B=[0xd8f0ff,0x8cc8f0,0x3f86cc,0x1f4c96];
  return(x,y,z,o)=>{const d=Math.acos(clamp(x*Q[0]+y*Q[1]+z*Q[2],-1,1)),a=Math.atan2(x*W[0]+y*W[1]+z*W[2],x*U[0]+y*U[1]+z*U[2]);let m=9;
   for(let k=0;k<5;k++){const L=[2.1,1.15,1.6,2.2,1.3][k];if(d>L)continue;let q=a-([.25,1.75,2.5,3.55,5.2][k]+(k%2?-.24:.26)*zz(d*[1.3,1.5,1.2,1.15,1.6][k]+k*.21)*Math.min(1,d*2));q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))*Math.sin(Math.min(d,1.57));const w=(.035+(k%3?.115:.15)*Math.min(1,d*3))*(1-(d/L)*(d/L)*.75);m=Math.min(m,q/w)}
   if(d<.1)m=Math.min(m,d/.1*.7);
   if(m<1){const k=m<.24?4:m<.46?3:m<.68?2:m<.86?1:0;o.h=[-.02,-.05,-.085,-.115,-.13][k];if(k===4){o.g=1;o.c=0x7ff0ff}else o.c=B[k];return}
   const c=C(x,y,z),e=c[1]-c[0],n=plN(x+1,y,z,3.4);
   o.h=.01+c[3]*.045+.008*n;o.c=e<.055?0x8fc6ee:n>.28?0xb8daf4:c[3]>.55?0xffffff:c[3]>.25?0xeef7fe:0xd4e9fa}}
 if(i===2){const C=plCells(150,3);return(x,y,z,o)=>{const r=plN(x+2,y,z,2.1),w=Math.abs(r);if(w<.045){o.h=-.03;o.c=w<.018?0x9ff0f0:0x2ab4c4;return}if(w<.075){o.h=-.005;o.c=0xd8a850;return}
   const c=C(x,y,z),k=1-Math.min(1,c[0]/.16);o.h=.012+.05*Math.sqrt(k);o.c=c[1]-c[0]<.03?0x143a18:c[3]>.93?0xff4fb4:c[3]>.72?(k>.45?0x9ae04a:0x6abf3a):c[3]>.38?(k>.45?0x5cb040:0x3a8a30):(k>.45?0x3a8a30:0x236426)}}
 if(i===3){/* 7.11.0 (scelta dell'utente: crosta spaccata e magma, niente catene): poche placche nere e spesse, a quote diverse, col magma nelle fenditure; davanti uno squarcio dove la crosta e' saltata e si vede il mare di magma */
  const C=plCells(36,14),I=plCells(230,5),Q=[-.17,-.2,.96],l=Math.hypot(...Q);Q.forEach((v,k)=>Q[k]=v/l);
  return(x,y,z,o)=>{const d=Math.acos(clamp(x*Q[0]+y*Q[1]+z*Q[2],-1,1))+.05*plN(x,y,z,5);
   if(d<.56){const c=I(x,y,z),e=c[1]-c[0],n=plN(x+2,y,z,6);if(c[3]<.16+.55*d&&d>.2&&e>.02){o.h=-.055;o.c=c[3]<.2?0x5a2418:0x36201e;return}o.h=-.085;o.g=1;o.c=d<.2+.07*n?0xfff07a:d<.4+.1*n?0xffb000:0xff6a00;return}
   const c=C(x,y,z),e=c[1]-c[0]+.02*plN(x,y,z,8),w=.056+.03*plN(x+3,y,z,2);if(e<w){o.h=-.07;o.g=1;o.c=e<w*.3?0xfff07a:e<w*.68?0xffb000:0xff6a00;return}
   const n=plN(x+5,y,z,4);o.h=.004+c[3]*.075+.01*n;o.c=e<w+.03?0x9a3414:e<w+.06?0x5a2a20:n>.3?0x2a1a1a:c[3]>.7?0x64443c:c[3]>.35?0x482e2a:0x362224}}
 const m=[.42,-.38,.82],l=Math.hypot(...m);m.forEach((v,k)=>m[k]=v/l);const T=[.89,0,-.456],B=[m[1]*T[2]-m[2]*T[1],m[2]*T[0]-m[0]*T[2],m[0]*T[1]-m[1]*T[0]];
 return(x,y,z,o)=>{const d=Math.acos(clamp(x*m[0]+y*m[1]+z*m[2],-1,1));if(d<.5){const a=Math.atan2(x*B[0]+y*B[1]+z*B[2],x*T[0]+y*T[1]+z*T[2]),s=Math.sin(a*2+Math.log(d+.03)*5.2);o.h=-.1*(1-d/.5)*(1-d/.5)+.01*s;o.c=d<.07?0x0e0826:s>.72?0xe6dcff:s>.35?0x9a80f0:s>-.4?0x5a3fb0:0x32227a;return}
  const s=Math.sin((y+.16*plN(x,y,z,2.4)+.05*plN(x,y,z,6))*21);o.h=.013*s;o.c=s>.9&&plN(x+3,y,z,4)>.02?0xf0e8ff:s>.55?0x8468ea:s>-.1?0x5a40b8:s>-.65?0x3c2a8c:0x271a62}}
function plSphere(i,det){const g=new THREE.IcosahedronGeometry(1,det),P=g.attributes.position,F=plSurf(i),o={h:0,c:0,g:0},n=P.count,A=[[],[]],K=[[],[]],V=new THREE.Vector3(),mem=new Map(),c=new THREE.Color(),q=[0,0,0,0,0,0,0,0,0];
 for(let k=0;k<n;k+=3){let cx=0,cy=0,cz=0;for(let j=0;j<3;j++){V.fromBufferAttribute(P,k+j).normalize();cx+=V.x;cy+=V.y;cz+=V.z;const key=Math.round(V.x*2e3)*16e6+Math.round(V.y*2e3)*4e3+Math.round(V.z*2e3);let h=mem.get(key);if(h===undefined){o.g=0;F(V.x,V.y,V.z,o);h=1+o.h;mem.set(key,h)}q[j*3]=V.x*h;q[j*3+1]=V.y*h;q[j*3+2]=V.z*h}
  const l=Math.hypot(cx,cy,cz);o.g=0;F(cx/l,cy/l,cz/l,o);const t=o.g?1:0;c.setHex(o.c);const s=t?1:.94+(((k*7919)>>3)%13)*.01;for(let j=0;j<9;j++)A[t].push(q[j]);for(let j=0;j<3;j++)K[t].push(c.r*s,c.g*s,c.b*s)}
 g.dispose();return[A,K]}
/* unisce la sfera coi pezzi di Blender: [superficie, parti luminose], senza indici, colori per vertice */
function plGeo(i,det){const[A,K]=plSphere(i,det);['base','base_g'].forEach((p,t)=>{const w=wmPart(PLN[i],p,t);if(!w)return;const a=w.attributes.position.array,c=w.attributes.color.array,x=w.index.array;for(let k=0;k<x.length;k++){const v=x[k]*3;A[t].push(a[v],a[v+1],a[v+2]);K[t].push(c[v],c[v+1],c[v+2])}w.dispose()});
 return[0,1].map(t=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A[t],3));g.setAttribute('color',new THREE.Float32BufferAttribute(K[t],3));g.computeVertexNormals();return g})}
/* luce gia' dentro i colori (oblo' e cieli: un disegno solo, nessuna luce vera) */
function plLit(i,det,L){const[a,b]=plGeo(i,det),N=a.attributes.normal.array,C=a.attributes.color.array,n=C.length,m=b.attributes.color.array,g=new THREE.BufferGeometry(),P=new Float32Array(n+m.length),K=new Float32Array(n+m.length),p=a.attributes.position.array;
 for(let k=0;k<n;k+=3){const l=Math.hypot(p[k],p[k+1],p[k+2])||1,d=(N[k]*L.x+N[k+1]*L.y+N[k+2]*L.z)*.6+(p[k]*L.x+p[k+1]*L.y+p[k+2]*L.z)/l*.4,s=.1+1.12*THREE.MathUtils.smoothstep(d,-.2,.75);K[k]=C[k]*s;K[k+1]=C[k+1]*s;K[k+2]=C[k+2]*Math.min(1.2,s*1.04+.02)}
 P.set(p);P.set(b.attributes.position.array,n);K.set(m,n);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(K,3));a.dispose();b.dispose();return g}
/* il volto del pianeta resta verso chi guarda e dondola piano; con dt grande si gira subito */
const PLO=new THREE.Object3D();
function plFace(o,eye,dt,t){PLO.position.copy(o.S.position);PLO.lookAt(eye);PLO.rotateZ(o.c.tilt);const k=1-Math.exp(-dt*1.6);o.tilt.quaternion.slerp(PLO.quaternion,dt>5?1:k);o.spin.rotation.y=dt>5?0:Math.sin(t*.22)*.55}
