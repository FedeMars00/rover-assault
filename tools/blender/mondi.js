/* legge un paesaggio: geometria a colori per vertice (ombre negli angoli gia' calcolate) come quelle di fhGeometry; le parti luminose stanno in userData.glow,
   il pezzo che si muove da solo (ruota, bilanciere, anello) in userData.mov */
const WMB=new Map();
function wmPart(n,g,glow){const d=WMD[n][g];if(!d)return null;const s=atob(d);let o=0;const vi=()=>{let n=0,h=0,b;do{b=s.charCodeAt(o++);n|=(b&127)<<h;h+=7}while(b&128);return n>>>1^-(n&1)},v=vi(),m=vi(),P=new Int16Array(v*3);
 for(let a=0;a<3;a++)for(let i=0,q=0;i<v;i++)P[i*3+a]=q+=vi();const A=new Uint8Array(v);for(let i=0;i<v;i++)A[i]=s.charCodeAt(o++);const I=new Uint16Array(m);for(let i=0,q=0;i<m;i++)I[i]=q+=vi();const W=WMC[WMP[n]],c=new THREE.Color();
 const p=new Float32Array(v*3),C=new Float32Array(v*3);for(let i=0;i<v;i++){for(let j=0;j<3;j++)p[i*3+j]=P[i*3+j]/(/[NZVJ]/.test(WMP[n])?1000:100);const a=(A[i]>>4)/15,k=glow?1:.3+.7*Math.min(1,a*a*1.25);c.setHex(W[A[i]&15]);C[i*3]=c.r*k;C[i*3+1]=c.g*k;C[i*3+2]=c.b*Math.min(1,k*1.05)}
 const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(p,3));q.setAttribute('color',new THREE.BufferAttribute(C,3));q.setIndex(new THREE.BufferAttribute(I,1));q.computeVertexNormals();q.computeBoundingSphere();return q}
/* perni e moti dei pezzi mobili: [x,y,z, asse, velocita' (giri continui) o ampiezza (negativa = dondola, poi quanto svelta)] */
const WMV={r_bagger:[1.7,3.9,-7.2,'x',.55],r_pump:[2.2,4.6,.4,'x',-.2],m_vault:[3.4,6.6,0,'y',.16],f_turbine:[1.5,3.3,0,'x',.5],a_relics:[5,4.6,0,'y',.14],m_beacon:[3,10.3,0,'y',.9],p_drum:[.9,5.6,-.1,'z',-.3,2.6],f_swing:[1.7,4.6,1.5,'z',-.42,1.5],a_lid:[2.6,2.9,0,'z','b']};
function wmGeo(n){let g=WMB.get(n);if(g)return g;g=wmPart(n,'base');g.userData.glow=wmPart(n,'base_g',1);const m=wmPart(n,'mov');if(m){g.userData.mov=m;m.userData.glow=wmPart(n,'mov_g',1);g.userData.mv=WMV[n]}WMB.set(n,g);return g}
/* un livello (InstancedMesh) per ogni parte, con le stesse posizioni */
const WMQ=new THREE.Matrix4(),WMR=new THREE.Matrix4();
function wmLay(n,its,mat,gm){if(!its.length)return;const g=wmGeo(n),put=(q,m,mv)=>{if(!q)return;bdLayer(q,m,its.length,i=>({...its[i]}),'=fh');const L=BD[BD.length-1];L.m.userData.fh=1;L.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(mv)L.mv=mv};
 put(g,mat);put(g.userData.glow,gm);if(g.userData.mov){put(g.userData.mov,mat,g.userData.mv);put(g.userData.mov.userData.glow,gm,g.userData.mv)}}
/* matrice del pezzo mobile, una volta per fotogramma e per livello */
function wmMove(v){const a=v[4]==='b'?/* palpebra: sbatte ogni 6,5 s */-.5+1.7*Math.max(0,1-Math.abs(T%6.5-.35)/.3)+.08*Math.sin(T*.8):v[4]<0?Math.sin(T*(v[5]||1.1))*-v[4]:T*v[4];WMQ.makeTranslation(v[0],v[1],v[2]);if(v[3]==='x')WMR.makeRotationX(a);else if(v[3]==='z')WMR.makeRotationZ(a);else WMR.makeRotationY(a);return WMQ.multiply(WMR)}
/* posa a passo regolare sui due lati; n totale, [x min, x max, scala min, scala max, rotazione] */
function wmIts(n,b,ph){const per=Math.ceil(n/2),its=[];for(let i=0;i<n;i++){const side=i%2?1:-1,j=i>>1,s=rnd(b[2],b[3]);its.push({side,x:rnd(b[0],b[1]),z:((j+(ph||0)+rnd(.2,.8))*170/per+(side>0?85/per:0))%170-154,y:b[5]||0,sx:s,sy:s,sz:s,ry:rnd(-b[4],b[4])+(side<0?Math.PI:0),bob:b[6]||0})}return its}
