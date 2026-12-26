/* legge un gruppo e restituisce le geometrie gia' divise per superficie: opaca (corpo, piastre, scuro, ceramica), metallo (acciaio, oro), luce */
const MDG=new Map(),MDS=[0,0,0,1,0,1,2,0,2];
function mdGeo(id,grp){const k=id+grp;let r=MDG.get(k);if(r)return r;r=[];
 for(const [lv,b64] of MDL[id][grp]){const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const h=new Uint16Array(u.buffer,0,2),n=h[0],m=h[1],P=new Int16Array(u.buffer,4,n*3),A=u.subarray(4+n*6,4+n*7),M=u.subarray(4+n*7,4+n*8);let o=4+n*8;if(o%2)o++;const I=new Uint16Array(u.buffer,o,m);
  for(let q=0;q<3;q++){const mp=new Int32Array(n).fill(-1),p=[],a=[],mt=[],ix=[];for(let i=0;i<m;i+=3){if(MDS[M[I[i]]]!==q)continue;for(let j=0;j<3;j++){const v=I[i+j];if(mp[v]<0){mp[v]=a.length;p.push(P[v*3]/8000,P[v*3+1]/8000,P[v*3+2]/8000);a.push(A[v]/255);mt.push(M[v])}ix.push(mp[v])}}
   if(ix.length)r.push({lv,q,p:new Float32Array(p),a,mt,ix})}}
 MDG.set(k,r);return r}
const MDMAT={};
function mdMat(q,col,L){const k=q<2?'s'+q:'g'+col.getHex()+'|'+L;let m=MDMAT[k];if(m)return m;
 if(q===2)m=new THREE.MeshBasicMaterial({color:col.clone().multiplyScalar(1.05+L*.06)});else{m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:q?.36:.62,metalness:q?.62:.12});m.userData.vcb=1}
 return MDMAT[k]=m}
/* monta un gruppo del modello dentro par, fino al livello L. pal = colori delle superfici (indice MAT di base.py). I pezzi di livello >1 hanno userData.lv */
function mdPut(par,id,grp,L,pal,col){const out=[];let G=mdGeo(id,grp).filter(g=>g.lv<=L);
 if(WONE)G=[0,1,2].map(q=>{const S=G.filter(g=>g.q===q);if(S.length<2)return S[0];const r={lv:1,q,p:new Float32Array(S.reduce((t,g)=>t+g.p.length,0)),a:[],mt:[],ix:[]};let o=0;for(const g of S){r.p.set(g.p,o*3);for(const v of g.a)r.a.push(v);for(const v of g.mt)r.mt.push(v);for(const v of g.ix)r.ix.push(v+o);o+=g.a.length}return r}).filter(Boolean);
 for(const g of G){const n=g.a.length,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(g.p,3));geo.setIndex(g.ix);
  if(g.q<2){const c=new Float32Array(n*3);for(let i=0;i<n;i++){const b=pal[g.mt[i]],a=g.a[i],k=.16+.84*Math.min(1,a*a*1.18);/* ombra un filo fredda: non sporca il colore */c[i*3]=b.r*k;c[i*3+1]=b.g*k;c[i*3+2]=b.b*Math.min(1,k*1.04+.01)}geo.setAttribute('color',new THREE.BufferAttribute(c,3))}
  geo.computeVertexNormals();const o=new THREE.Mesh(geo,mdMat(g.q,col,L));if(g.lv>1)o.userData.lv=g.lv;par.add(o);out.push(o)}return out}
