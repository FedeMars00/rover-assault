const ZKEYE=ZKC.indexOf(0xffc83d,7),ZKG={},ZKS={0x3aa05c:0x1c4a32,0x9ad86a:0x3aa05c,0xe0f0a8:0xc08a40,0xff7ac0:0x8a2e5a,0xfff6e6:0xc08a40,0xffc83d:0x8a4f28,0xff9a2a:0xc0502a,0xff6a3d:0x8a2e1a};/* ombra di ogni tinta: scurire e basta la farebbe cadere su un altro colore della tavolozza calda */
/* un gruppo del modello = una mesh sola a colori per vertice (piu' una per le parti che brillano) */
function zkPut(par,grp){let L=ZKG[grp];if(!L){L=ZKG[grp]=[];const s=atob(ZKM[grp]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const h=new Uint16Array(u.buffer,0,2),n=h[0],m=h[1],P=new Int16Array(u.buffer,4,n*3),A=u.subarray(4+n*6,4+n*7),M=u.subarray(4+n*7,4+n*8);let o=4+n*8;if(o%2)o++;const I=new Uint16Array(u.buffer,o,m),c=new THREE.Color(),d=new THREE.Color();
  const p=new Float32Array(n*3),C=new Float32Array(n*3);for(let i=0;i<n;i++){const a=A[i]/255,h0=ZKC[M[i]],w=M[i]===ZKEYE?1:Math.min(1,a*a*1.35),sh=ZKS[h0],k=sh?1:.35+.65*w;c.setHex(h0);if(sh)c.lerp(d.setHex(sh),1-w);for(let j=0;j<3;j++)p[i*3+j]=P[i*3+j]/8000;C[i*3]=c.r*k;C[i*3+1]=c.g*k;C[i*3+2]=c.b*Math.min(1,k*1.05)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setIndex([...I]);g.computeVertexNormals();L.push(g)}
 const o=new THREE.Mesh(L[0],/^(eye|pup)/.test(grp)?ZKEM():ZKMAT());par.add(o);return o}
let zkmt=null;const ZKMAT=()=>zkmt||(zkmt=Object.assign(new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.6,metalness:.04,opacity:ZMK})));
const ZKEM=()=>zkem||(zkem=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,opacity:ZMK}));let zkem=null;/* occhi: luce propria, sempre leggibili */
/* Zarko: stesso scheletro usato da rigLizard, dagli umori e dalla sfuriata */
function buildLizard(){
 const lz=new THREE.Group(),r={};lz.userData.r=r;const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g};
 const TO=r.torso=G(lz,0,0,0);zkPut(TO,'torso');
 const H=r.head=G(TO,0,.93,0);zkPut(H,'head');r.jaw=G(H,0,0,0);zkPut(r.jaw,'jaw');
 r.pup=[];r.lids=[];r.eyes=[-1,1].map(sd=>{const e=G(H,sd*.235,.3,.13);e.rotation.y=sd*.3;zkPut(e,sd<0?'eyeL':'eyeR');const p=G(e,-sd*.02,0,.146);zkPut(p,'pup');r.pup.push(p);const l=G(H,sd*.235,.3,.13);l.rotation.y=sd*.3;zkPut(l,sd<0?'lidL':'lidR');r.lids.push(l);return e});
 r.brows=[-1,1].map(sd=>{const b=G(H,sd*.25,.46,.17);zkPut(b,'brow');return b});
 r.frills=[-1,1].map(sd=>{const f=G(H,sd*.33,.12,-.1);zkPut(f,sd<0?'frL':'frR');return f});
 r.crest=[];for(let k=0;k<5;k++){const c=G(H,0,.4-.035*k-.012*k*k,-.02-.085*k);c.scale.setScalar(1.05-.13*k);zkPut(c,'crest');r.crest.push(c)}
 r.gog=G(H,0,.5,.0);zkPut(r.gog,'gog');r.tongue=G(H,0,.02,.44);zkPut(r.tongue,'tong');r.tongue.scale.z=.001;
 r.arms=[];r.fore=[];r.hands=[];for(const sd of[-1,1]){const a=G(TO,sd*.33,.77,0);zkPut(a,'arm');const f=G(a,0,-.36,0);zkPut(f,'fore');const h=G(f,0,-.27,0);zkPut(h,'hand');r.arms.push(a);r.fore.push(f);r.hands.push(h)}
 r.glass=G(r.hands[0],0,-.12,.07);P('cyl',ZA(0x3a3328),.14,.18,.14,0,0,0,r.glass);P('cyl',ZA(0x5a4a30),.15,.012,.15,0,.09,0,r.glass);P('cyl',ZM(0xfff6e6,.2),.12,.015,.12,0,-.09,0,r.glass);r.glass.visible=false;
 r.rag=P('box',ZM(0xfff6e6,.85),.16,.03,.18,0,-.1,.06,r.hands[1]);r.rag.visible=false;
 r.tail=[];let par=TO;for(let i=0;i<4;i++){const sg=G(par,0,i?0:.16,i?-.22:-.2);zkPut(sg,'t'+i);r.tail.push(sg);par=sg}
 r.st={blink:2,bt:0,tg:4,tt:0,wave:0,happy:0,act:'idle',at:2,ap:0,poke:0};
 return lz;
}
