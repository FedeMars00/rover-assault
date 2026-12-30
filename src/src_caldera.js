//@@DATA
/* ossa del relitto: [nome, padre, x, y, z] in unita' del modello */
const CDB=[['tor',-1,0,0,0],['sp',0,0,0.9,-0.4],['ch',1,0,1.9,-0.4],['n0',2,0,4.1,-0.3],['n1',3,0,4.45,-0.2],['n2',4,0,4.8,-0.05],['n3',5,0,5.1,0.05],['hd',6,0,5.4,0.15],['t0',2,0.1,1.7,-0.1],['t1',8,0.15,1.2,-0.15],['t2',9,0.05,0.65,-0.25],['t3',10,0.2,0.1,-0.4],['t4',11,0.1,-0.45,-0.55],['ht',2,0,3.05,0.35],['eL',7,0,5.42,0.95],['eR',7,0.42,5.02,0.7],['rL0',2,-0.95,3.9,0.3],['rL1',2,-0.95,3.55,0.3],['rL2',2,-0.95,3.2,0.3],['rL3',2,-0.95,2.85,0.3],['rL4',2,-0.95,2.5,0.3],['rL5',2,-0.95,2.15,0.3],['rL6',2,-0.95,1.8,0.3],['rR0',2,0.95,3.9,0.3],['rR1',2,0.95,3.55,0.3],['rR2',2,0.95,3.2,0.3],['rR3',2,0.95,2.85,0.3],['rR4',2,0.95,2.5,0.3],['rR5',2,0.95,2.15,0.3],['rR6',2,0.95,1.8,0.3],['aL',2,-0.95,3.8,0],['fL',30,-2.05,2.7,0.35],['hL',31,-1.75,0.95,0.9],['cL0',32,-1.99,0.95,0.9],['cL1',32,-1.83,0.95,1.02],['cL2',32,-1.67,0.95,0.9],['cL3',32,-1.51,0.95,1.02],['aR',2,0.9,3.6,0],['fR',37,1.8,2.6,0.2],['hR',38,1.9,1.1,0.7],['cR0',39,1.66,1.1,0.7],['cR1',39,1.82,1.1,0.82],['cR2',39,1.98,1.1,0.7],['cR3',39,2.14,1.1,0.82],['wL',2,-0.35,3.9,-0.8],['vL',44,-0.7,4.15,-1],['dL0',45,-1,4.35,-1.05],['eL0',46,-3.08,5.91,-1.05],['dL1',45,-1,4.07,-1.11],['eL1',48,-3.52,4.64,-1.11],['dL2',45,-1,3.79,-1.17],['eL2',50,-3.5,3.06,-1.17],['dL3',45,-1,3.51,-1.23],['eL3',52,-2.92,1.77,-1.23],['wR',2,0.35,3.9,-0.8],['vR',54,0.7,4.15,-1],['dR0',55,1,4.35,-1.05],['eR0',56,3.08,5.91,-1.05],['dR1',55,1,4.07,-1.11],['eR1',58,3.52,4.64,-1.11],['dR2',55,1,3.79,-1.17],['eR2',60,3.5,3.06,-1.17],['dR3',55,1,3.51,-1.23],['eR3',62,2.92,1.77,-1.23],['z0',0,0,3,0],['z1',0,0,3,0],['z2',0,0,3,0],['z3',0,0,3,0],['z4',0,0,3,0],['z5',0,0,3,0]];
//@@CODE
/* ================= DERIVA, boss di Favilla (4.6.0, richiesta utente) =================
 Un essere oscuro alla deriva. NON deve sembrare un drago, un demone, un toro (niente corna), ne' un rover: si deve appena indovinare che all'inizio lo era.
 Corpo = un manto di lamiere strappate attorno al vuoto, che in basso svanisce; al posto del volto una parabola rotta con una luce sola; ai lati due velature di celle solari, sfilacciate e spettrali, diverse tra loro;
 due lembi lunghi al posto delle braccia. Unici indizi del rover: un mozzo di ruota dentro il petto, qualche maglia di cingolo nel manto e tra i rottami.
 4.12.0 (richiesta utente: animazioni e attacchi molto migliori; idea di Claude): la lampada e' un faro vero (cdCone) che spazza la strada e comanda gli attacchi, la luce corre nelle celle delle velature, i lembi si vedono
 sferzare (cdLash), i pezzi che perde sono schegge di velatura (cdShard), i rinforzi escono da pozzi di buio (cdWell). Niente fuoco. Tempi, danni e larghezze non sono cambiati.
 E' UN solo SkinnedMesh costruito a codice (cdGeo, pezzi rigidi legati a un osso): una draw call + ombra. Ossa: hd parabola, eL/eR luci, n0..n3 fascio di fili, t0..t4 coda del manto, rL/rR lamiere del petto che si aprono,
 a/f/h/c lembi, w/v/d/e velature, z0..z5 rottami che la corrente porta via. Le funzioni si chiamano ancora cd* (Caldera, il drago che c'era prima: modello in tools/caldera).
 Opacita' 0.25 = marcatore alfa: su Favilla lo shader finale aggiunge GHOSTPAL (viola freddi).
 Attributo aG (x luce propria, y distanza dal nucleo, z svolazzo e trasparenza a retino, w tipo: 0 metallo, 1 lamiera tinta dalla variante, 3 cella o velo, 4 filo acceso, 5 luce, 6 fondo della parabola).
 cdPose applica le ossa partendo dallo stato A (r.A); chi anima scrive solo A: cdFight (scontro), cdIntroPose (ingresso), cdFirma (tuffo e volo), cdFall (morte: va alla deriva e svanisce), cdIdle (bestiario).
 A.fl = quanto galleggia, A.df = quanto la corrente lo gira (si raddrizza solo quando attacca), A.yw/A.rl giro e inclinazione comandati dall'ingresso, A.zi rottami che salgono dal pozzo.
 Unita' del modello x CDS = unita' del gruppo boss (che ha scala 1,45). */
const CDS=.53,CDY=-.15,CDI={},CDH=[0,3.05,.35];CDB.forEach((b,i)=>CDI[b[0]]=i);
const CD={geo:null,fall:null,n:0};
function cdGeo(){if(CD.geo)return CD.geo;
 const P=[],NR=[],C=[],G=[],SI=[],V=CDV[0],W=CDV[1],X=CDV[2],cc=new THREE.Color();let sd=9;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const PR={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,8),oct:new THREE.OctahedronGeometry(.5),cone:new THREE.ConeGeometry(.5,1,5),ico:new THREE.IcosahedronGeometry(.5,0)};for(const k in PR)if(PR[k].index)PR[k]=PR[k].toNonIndexed();
 const tri=(a,b,c,bn,col,kd,lv,z)=>{cc.setHex(col);const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),l=Math.hypot(nx,ny,nz)||1,j=.88+rr()*.24;
  for(const p of[a,b,c]){P.push(p[0],p[1],p[2]);NR.push(nx/l,ny/l,nz/l);C.push(cc.r*j,cc.g*j,cc.b*j);G.push((lv||0)/255,Math.min(1,Math.hypot(p[0]-CDH[0],p[1]-CDH[1],p[2]-CDH[2])*24/255),z||0,(kd||0)*30/255);SI.push(CDI[bn],0,0,0)}};
 const ad=(k,bn,m,col,kd,lv,z)=>{const a=PR[k].attributes.position,q=[];for(let i=0;i<a.count;i++){V.fromBufferAttribute(a,i).applyMatrix4(m);q.push([V.x,V.y,V.z])}for(let i=0;i<q.length;i+=3)tri(q[i],q[i+1],q[i+2],bn,col,kd||0,lv||0,z)};
 const m4=CDM4[0],q4=CDQ[0];
 const B=(k,bn,sx,sy,sz,x,y,z,col,o)=>{o=o||{};CDE.set(o.rx||0,o.ry||0,o.rz||0);m4.compose(W.set(x,y,z),q4.setFromEuler(CDE),X.set(sx,sy,sz));ad(k,bn,m4,col,o.k,o.l,o.z)};
 /* trave da a a b */const L=(bn,a,b,w,col,o)=>{o=o||{};W.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=W.length();q4.setFromUnitVectors(X.set(0,1,0),W.normalize());m4.compose(W.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q4,X.set(w,l,o.w2||w));ad(o.g||'box',bn,m4,col,o.k,o.l,o.z)};
 const bp=n=>CDB[CDI[n]].slice(2),K0=0x14122a,K1=0x2e2a52,K2=0x4a4578,K3=0x7f78b4,PA=0xcac4ee;
 /* manto: file di lamiere strappate attorno al vuoto; dalla vita in giu' diventano velo e svaniscono */
 const RW=[[4.15,.62,.75],[3.65,.98,.85],[3.1,1.12,.95],[2.5,1,.95],[1.9,.78,.95],[1.3,.54,.95],[.7,.32,.95],[.1,.16,.9]];
 RW.forEach(([y,rd,h],j)=>{const n=j<5?9:6,vl=j>3,bn=j<4?'ch':j<6?'t0':'t2';for(let k=0;k<n;k++){const a=k/n*6.283+j*.37;if(j>0&&j<4&&Math.cos(a)>.62)continue;/* davanti: ci sono le lamiere che si aprono */
   const w=rd*6.283/n*(.62+rr()*.3),o=rd*(1+rr()*.1),dn=h*(.75+rr()*.55),c0=Math.sin(a),c1=Math.cos(a),p=(t,yy,r2)=>[c0*r2+c1*t,yy,-.4+c1*r2-c0*t],t0=p(-w*.5,y+.1,o*.92),t1=p(w*.5,y+.05,o*.92),b0=p(-w*(.3+rr()*.25),y-dn,o*(1.06+rr()*.12)),b1=p(w*(.1+rr()*.4),y-dn*(.6+rr()*.45),o*1.1),z=vl?(j-3)*.21:0,col=rr()<.18?K2:rr()<.6?K1:K0,kd=vl?3:1,lv=vl?70:0;
   tri(t0,b0,t1,bn,col,kd,lv,z);tri(t1,b0,b1,bn,col,kd,lv,Math.min(1,z*1.15));if(rr()<.45&&!vl)L(bn,t0,b0,.035,PA)}});
 /* il vuoto dentro, fili accesi, e il mozzo di una ruota: quello che resta */
 B('ico','ht',1.1,1.5,.9,0,3.05,-.2,0x05040a);B('cyl','ht',.72,.16,.72,.04,3.05,.34,K0,{rx:1.57});B('cyl','ht',.5,.2,.5,.04,3.05,.36,K2,{rx:1.57});B('cyl','ht',.2,.26,.2,.04,3.05,.36,0,{rx:1.57,k:4,l:150});for(let k=0;k<5;k++){const a=k*1.257+.3;B('box','ht',.07,.24,.1,.04+Math.sin(a)*.24,3.05+Math.cos(a)*.24,.46,K0,{rz:-a})}
 /* lamiere del petto, chiuse come una mantella: si aprono sul vuoto (ossa rL/rR) */
 for(const s of[-1,1]){const q=s<0?'L':'R';[[1,3.72,.95,.6],[3,3.1,1.05,.68],[5,2.5,.9,.62]].forEach(([k,y,w,h],i)=>{const x0=s*.95,a=[x0,y+h*.5,.3],b=[s*(.02+.1*i),y+h*(.42-.1*i),.74],c=[s*(.06+.12*rr()),y-h*(.5+.25*rr()),.7],d=[x0*.97,y-h*.6,.34];tri(a,s<0?c:b,s<0?b:c,'r'+q+k,i===1?K2:K1,1);tri(a,s<0?d:c,s<0?c:d,'r'+q+k,i?K1:K2,1);L('r'+q+k,b,c,.05,PA);if(i<2)L('r'+q+k,a,b,.04,K3)})}
 /* tre maglie di cingolo affondate nel fianco */for(let k=0;k<3;k++)B('box','ch',.42,.09,.2,.86-.05*k,2.62-.24*k,.32-.05*k,k&1?K1:K3,{rz:.35,ry:.9,rx:.2*k});
 /* coda del velo */for(let c=0;c<7;c++){const a=c*.9,x=Math.sin(a)*.3,z=-.5+Math.cos(a)*.3,y1=-.2-rr()*1.5;tri([x-.1,.9,z],[x+.1,.95,z],[x+(rr()-.5)*.5,y1,z-.3],'t'+(2+c%3),c%3?K2:0x8f86e0,3,90,.6+.05*c)}
 /* collo: solo fili */for(let c=0;c<5;c++){const NK=['n0','n1','n2','n3','hd'].map(bp),a=c*1.257,o=k=>[NK[k][0]+Math.sin(a+k*.5)*(.26-.03*k),NK[k][1]-(k?0:.25),NK[k][2]+Math.cos(a+k*.5)*(.22-.03*k)];for(let k=0;k<4;k++)L('n'+k,o(k),o(k+1),c?.05:.09,c===1?PA:c?K2:K0,c===2?{k:4,l:120}:0)}
 /* parabola rotta: conca di spicchi, due mancano, uno pende; il fondo si accende quando grida */
 {const N=12,R0=1.32,cz=.12,rm=k=>{const a=k/N*6.283+.12;const q=R0*(1+.07*Math.sin(k*2.7));return[Math.sin(a)*q,5.42+Math.cos(a)*q*.94,.72+.1*Math.sin(k*1.9)]},mi=k=>{const a=k/N*6.283+.12;return[Math.sin(a)*.6,5.42+Math.cos(a)*.57,.3]},ce=[0,5.42,cz];
  for(let k=0;k<N;k++){const a=rm(k),b=rm(k+1),c=mi(k),d=mi(k+1);tri(ce,d,c,'hd',K0,6);if(k===2||k===3)continue;const sg=k===4?-.32:0,a2=[a[0]+sg*.3,a[1]+sg,a[2]+sg*.4],b2=[b[0]+sg*.5,b[1]+sg*1.2,b[2]+sg*.5];tri(c,d,b2,'hd',k%4===1?K2:K1,1);tri(c,b2,a2,'hd',k%3?K1:K2,1);tri(d,c,b2,'hd',K0);tri(c,a2,b2,'hd',K0);L('hd',a2,b2,.055,k%3?K3:PA)}
  B('cyl','hd',.34,.3,.34,0,5.42,-.05,K0,{rx:1.57});for(let k=0;k<3;k++){const a=k*2.094+.5;L('hd',[Math.sin(a)*.8,5.42+Math.cos(a)*.76,.42],[0,5.42,.98],.035,K3)}
  B('oct','eL',.3,.3,.3,0,5.42,.98,0xffffff,{k:5});B('oct','eR',.13,.13,.13,.42,5.02,.7,0xffffff,{k:5})}
 /* lembi: due strisce lunghe e spezzate, che finiscono in sfilacci */
 for(const q of['L','R']){const a=bp('a'+q),f=bp('f'+q),h=bp('h'+q),st=(bn,p,e,w0,w1,c,o)=>{const A0=[p[0]-w0,p[1],p[2]],A1=[p[0]+w0,p[1]-.06,p[2]+.08],B0=[e[0]-w1,e[1],e[2]],B1=[e[0]+w1,e[1]+.06,e[2]+.06];tri(A0,B0,A1,bn,c,o?3:1,60,o||0);tri(A1,B0,B1,bn,c,o?3:1,60,o||0)};
  st('a'+q,a,f,.34,.3,K1);st('a'+q,[a[0]+.1,a[1]-.2,a[2]-.12],[f[0]-.12,f[1]-.25,f[2]-.1],.26,.2,K2,.2);st('f'+q,f,h,.3,.2,K2,.12);st('f'+q,[f[0]+.12,f[1]-.1,f[2]-.1],[h[0]+.16,h[1]-.35,h[2]-.1],.2,.12,K1,.3);L('f'+q,f,[h[0]+.05,h[1]+.3,h[2]],.03,K3);
  for(let k=0;k<4;k++){const c=bp('c'+q+k),l=1.2+rr()*1.1;tri([c[0]-.12,c[1]+.12,c[2]],[c[0]+(rr()-.5)*.3,c[1]-l,c[2]+.25],[c[0]+.12,c[1]+.12,c[2]],'c'+q+k,k&1?0x8f86e0:K2,3,110,.35+.12*k)}}
 /* velature: file di celle solari strette in punta; mancano sempre piu' celle e l'estremita' e' quasi trasparente. La destra e' piu' corta: gli manca un pezzo */
 for(const q of['L','R']){const lf=q==='L',LN=lf?[5.4,6.3,5.6,4.3]:[3.7,5.7,4.4,2.6];for(let k=0;k<4;k++){const d=bp('d'+q+k),e=bp('e'+q+k),ux=(e[0]-d[0])/2.6,uy=(e[1]-d[1])/2.6,px=-uy,py=ux,ln=LN[k],R9=Math.round(ln/.46),ch=ln/R9,bw=j=>Math.sin(Math.min(1,(j+1.2)/R9*1.05)*2.75)*.36+.06,bd=j=>-.09*Math.pow(j*ch,1.55)*(k<2?1:.6),p=(j,t)=>[d[0]+ux*j*ch+px*t*bw(j),d[1]+uy*j*ch+py*t*bw(j)+bd(j),d[2]-.02*j-.12*Math.abs(t)*.3];
   const jb=2.6/ch,bn=j=>(j<jb?'d':'e')+q+k,zf=j=>Math.pow(j/R9,1.9);
   for(let j=0;j<R9;j++){const zz=zf(j+.5);L(bn(j),p(j,0),p(j+1,0),.055*(1-.6*j/R9)+.015,j<R9*.6?K3:0x8f86e0,j<R9*.6?0:{k:3,l:90,z:zz});for(let c=0;c<4;c++){if(rr()<.02+.46*Math.pow(j/R9,2.1))continue;const t0=-2+c+.05,t1=t0+.9,cut0=rr()<.25+.4*zz?rr()*.6:0,a=p(j+.04,t0),b=p(j+.04,t1),c2=p(j+.95-(c<2?0:cut0),t1),d2=p(j+.95-(c<2?cut0:0),t0),g0=rr(),v0=j/R9,col=g0<.05?0x9a90ea:v0<.28?(c===1||c===2?0x5a50b4:0x3e3784):v0<.62?(c===1||c===2?0x443c92:0x2e285e):g0<.4?0x37316e:0x28224e,lv=62+(c===1||c===2?38:0)+rr()*26;if(lf){tri(a,b,c2,bn(j),col,3,lv,zz);tri(a,c2,d2,bn(j),col,3,lv,zz)}else{tri(a,c2,b,bn(j),col,3,lv,zz);tri(a,d2,c2,bn(j),col,3,lv,zz)}}}
   for(let c=0;c<5;c++){const j=R9*(.5+rr()*.45),t=(rr()-.5)*4,a=p(j,t-.2),b=p(j,t+.2),c2=[a[0]+ux*.5+(rr()-.5)*.5,a[1]-.7-rr()*1.3,a[2]-.1];tri(a,b,c2,bn(j),K2,3,90,.75+.05*c)}}}
 /* rottami alla deriva (centrati sull'osso) */
 const Z=(k,...a)=>{const n='z'+k,c=bp(n);B(a[0],n,a[1],a[2],a[3],c[0]+a[4],c[1]+a[5],c[2]+a[6],a[7],a[8])};
 Z(0,'box',.7,.08,.5,0,0,0,K2);Z(0,'box',.2,.3,.1,.2,.1,0,PA);Z(1,'oct',.5,.9,.3,0,0,0,K1);Z(1,'box',.05,.9,.05,.1,0,.1,PA);Z(2,'box',.62,.1,.28,0,0,0,K3);Z(2,'box',.62,.1,.28,0,-.05,.32,K1,{rx:.4});Z(3,'box',.9,.04,.6,0,0,0,0x3a3490,{k:3,l:150});Z(4,'oct',.34,.6,.3,0,0,0,K2);Z(5,'box',.5,.5,.08,0,0,0,K1);Z(5,'box',.1,.7,.06,.3,0,0,K3);
 const n=P.length/3,g=new THREE.BufferGeometry(),SW=new Uint8Array(n*4);for(let i=0;i<n;i++)SW[i*4]=255;const at=(nm,a,z,nr)=>g.setAttribute(nm,new THREE.BufferAttribute(a,z,nr));
 at('position',new Float32Array(P),3);at('normal',new Float32Array(NR),3);at('color',new Float32Array(C),3);at('aG',new Float32Array(G),4);at('skinIndex',new Uint8Array(SI),4);at('skinWeight',SW,4,true);g.computeBoundingSphere();return CD.geo=g}
/* materiali del pozzo e della coda, con lo stesso marcatore della tavolozza fredda */
const cdMk=c=>MC['dv'+c]||(MC['dv'+c]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,metalness:.05,opacity:.25})),cdGl=c=>MC['dg'+c]||(MC['dg'+c]=new THREE.MeshBasicMaterial({color:c,opacity:.25,fog:false}));
/* un materiale per esemplare (colpito, varianti, furia); lo shader e' uno solo */
function cdMat(){const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,side:THREE.DoubleSide,roughness:.82,metalness:.03,opacity:.25});
 const c=h=>({value:new THREE.Color(h)}),u=m.userData.u={uT:{value:0},uFl:{value:.12},uB:{value:0},uG:{value:1},uEye:{value:1},uTh:{value:0},uWg:{value:.16},uTk:{value:0},uDk:{value:1},uGo:{value:0},uBody:c(0x2a2646),uAcc:c(0x7a6cff),uHot:c(0xe8e4ff)};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aG;varying vec4 vG;uniform float uT,uFl;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aG;{float f=aG.z*uFl;transformed.z+=f*(sin(uT*3.1+position.x*1.3+position.y*1.7)+.5*sin(uT*7.3+position.x*3.1));transformed.x+=f*.45*sin(uT*2.3+position.y*2.1);}');
  sh.fragmentShader=sh.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance=emissive*(.07+.3*dot(vColor.rgb,vec3(.36,.4,.24)));/* colpito: un lampo, non una sagoma bianca */').replace('#include <common>','#include <common>\nvarying vec4 vG;uniform float uB,uG,uEye,uTh,uWg,uTk,uDk,uGo;uniform vec3 uBody,uAcc,uHot;')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat kd=floor(vG.w*8.5+.5);{/* fantasma: le punte delle ali (e tutto il corpo quando muore, uGo) svaniscono a retino */vec2 gq=mod(floor(gl_FragCoord.xy),2.);float gb=(gq.x<.5?(gq.y<.5?.12:.62):(gq.y<.5?.87:.37));if(max(kd>2.5&&kd<3.5?vG.z*.62:0.,uGo)>gb)discard;}float lm=dot(vColor.rgb,vec3(.36,.4,.24));if(kd>.5&&kd<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,uBody*(lm*4.6+.12),uTk);else diffuseColor.rgb*=uDk;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float ph=fract(uB-vG.y*1.15),pw=pow(1.-ph,4.)+.6*pow(max(0.,1.-abs(ph-.22)*7.),2.);vec3 q;'+
    'if(kd<3.5){if(kd>2.5){float wv=max(0.,1.-abs(fract(uB*.5-vG.y*.8)-.5)*4.5);q=vColor.rgb*uAcc*uWg*vG.x*(3.6+5.*wv*wv*uG)+vColor.rgb*(.24+.2*wv*wv);}else q=vColor.rgb*uDk*vec3(.12,.12,.2)+uAcc*vG.x*(.3+.75*pw*uG)*(.35+lm);}'+
    'else if(kd<4.5)q=uAcc*(.45+.95*vG.x)*(.7+1.*pw*uG)+uHot*smoothstep(.7,1.,vG.x)*(.4+1.1*pw*uG)+uAcc*vG.x*.7*(1.-smoothstep(.04,.13,vG.y));'+
    'else if(kd<5.5)q=uHot*uEye*1.7+uAcc*uEye*.4;'+
    'else if(kd<6.5)q=vColor.rgb*.35+uAcc*uTh*1.5+uHot*uTh*uTh*.9;else q=vec3(0.);totalEmissiveRadiance+=q;}')};
 m.customProgramCacheKey=()=>'deriva';return m}
const CDV=[0,1,2,3,4,5,6,7].map(()=>new THREE.Vector3()),CDQ=[0,1,2,3].map(()=>new THREE.Quaternion()),CDM4=[0,1,2,3].map(()=>new THREE.Matrix4()),CDE=new THREE.Euler();
const CDW=[.05,.3,.3,.2,.1],CDX=[.1,.5,.55,.35,.2],CDS1=[.3,.16,.05,-.05],CDF1=[.95,.6,.28,.02],CDS2=[.12,.08,.04,0],CDF2=[.4,.28,.12,0],CDHD=[[0,0,0,0,0],[0,0,0,0,0]];/* lingua, dita delle ali aperte/chiuse, mani: costanti */
const cdA0=()=>({lean:0,sway:0,twist:0,nx:0,ny:0,nz:0,wv:1,hx:0,hy:0,hz:0,rib:0,ext:0,lash:.12,wl:0,ws:0,wf:0,sp:0,tw:0,fa:.07,fr:1.5,th:0,ey:1,ey0:1,ey1:1,gl:1,hb:0,dep:0,fl:0,df:1,yw:0,rl:0,zi:-1,sk:0,bt:1.2,tuck:0,hang:1,h:[{x:0,y:0,z:0,p:0,c:0},{x:0,y:0,z:0,p:0,c:0}]});
/* costruisce il drago dentro il gruppo g del boss */
function cdBuild(g,g0,r,d){
 const T0=r.tor=new THREE.Group();T0.scale.setScalar(CDS);T0.position.y=CDY;g.add(T0);
 const mat=r.cdm=cdMat(),m=new THREE.SkinnedMesh(cdGeo(),mat),B=[],inv=[];m.frustumCulled=false;T0.add(m);g0.userData.b=mat;r.B={};
 for(const [n,p,x,y,z] of CDB){const b=new THREE.Bone(),q=p<0?null:CDB[p];b.position.set(x-(q?q[2]:0),y-(q?q[3]:0),z-(q?q[4]:0));if(q)B[p].add(b);else m.add(b);B.push(b);r.B[n]=b;inv.push(new THREE.Matrix4().makeTranslation(-x,-y,-z))}
 m.bind(new THREE.Skeleton(B,inv),new THREE.Matrix4());r.sk=m;const b=n=>r.B[n];
 r.head=b('hd');r.core=b('ht');r.nk=[0,1,2,3].map(k=>b('n'+k));r.tg=[0,1,2,3,4].map(k=>b('t'+k));
 r.rb=[];for(const [q,s] of[['L',-1],['R',1]])for(let k=0;k<7;k++)r.rb.push({b:b('r'+q+k),s,k});
 r.wg=[['L',1],['R',-1]].map(([q,s])=>({s,w:b('w'+q),v:b('v'+q),d:[0,1,2,3].map(k=>b('d'+q+k)),e:[0,1,2,3].map(k=>b('e'+q+k))}));
 r.ar=[['L',-1],['R',1]].map(([q,s])=>{const P=n=>new THREE.Vector3(...CDB[CDI[n]].slice(2)),S=P('a'+q),E=P('f'+q),W=P('h'+q),u=E.clone().sub(S),f=W.clone().sub(E);
  return{s,a:b('a'+q),f:b('f'+q),h:b('h'+q),c:[0,1,2,3].map(k=>b('c'+q+k)),S:b('a'+q).position.clone(),W,L1:u.length(),L2:f.length(),u:u.clone().normalize(),fn:f.normalize(),el:u}});
 r.eyes=[b('eL'),b('eR')];r.neyes=[0,1,0,1,0].map(i=>({ey:r.eyes[i]}));/* cinque lampi alternati tra le due orbite */
 r.eyH=r.eyes.map(e=>{const h=esHalo(e,0xcfc8ff,.5,.8,.8,.8,0,0,.1,0);delete e.userData.sgl;h.userData.i=0;SG.ext.push(h);return h});
 r.coreH=esHalo(r.core,0x7a6cff,.5,2.8,2.8,2.8,0,0,.5,0);delete r.core.userData.sgl;r.coreH.userData.i=.2;SG.ext.push(r.coreH);
 r.thH=esHalo(r.head,0x9a8cff,.5,2.4,2.4,2.4,0,-.3,1.1,0);delete r.head.userData.sgl;r.thH.userData.i=0;SG.ext.push(r.thH);
 r.A=cdA0();r.bph=0;r.fph=0;
 /* segni delle varianti */
 const k=1/CDS;r.core.parent.add(r.xHorn);r.xHorn.scale.setScalar(k*.55);r.xHorn.rotation.set(Math.PI,0,0);r.xHorn.position.set(0,BSAN[3].top*k*.55+.2,-.3);/* niente corna (richiesta utente): le schegge pendono sotto */
 r.core.parent.add(r.xSpk);r.xSpk.scale.setScalar(k*.8);r.xSpk.position.set(0,-BSAN[3].top*k*.8+2.2,-1.1);r.xSpk.rotation.set(0,0,0);
 cdPose(r,0,1,r.A)}
/* lembo k: punta su un punto del modello (riposo + A.h), gomito in fuori come a riposo */
function cdArm(r,a,h,A){const [T,n,p,E,F]=CDV,[qa,qf,qw,qc]=CDQ,ch=r.B.ch;
 a.a.position.copy(a.S);T.set(a.W.x+h.x,a.W.y+h.y,a.W.z+h.z).applyMatrix4(CDM4[3]);
 if(A.tuck>0){p.set(a.s*2.1,-.4,1.2);T.lerp(p,A.tuck)}
 T.sub(a.a.position);let L=T.length();const L1=a.L1,L2=a.L2,mx=L1+L2-.02,mn=Math.abs(L1-L2)+.05;if(L>mx||L<mn){const q=clamp(L,mn,mx);T.multiplyScalar(q/Math.max(1e-4,L));L=q}
 n.copy(T).multiplyScalar(1/L);p.copy(a.el);p.x+=a.s*.25;p.addScaledVector(n,-p.dot(n)).normalize();
 const x=(L1*L1-L2*L2+L*L)/(2*L),y=Math.sqrt(Math.max(0,L1*L1-x*x));E.copy(n).multiplyScalar(x).addScaledVector(p,y);F.copy(T).sub(E).normalize();E.normalize();
 qa.setFromUnitVectors(a.u,E);a.a.quaternion.copy(qa);qf.setFromUnitVectors(a.fn,F);a.f.quaternion.copy(qa).invert().multiply(qf);
 CDE.set(h.p,0,0);qw.setFromEuler(CDE);qc.copy(r.B.sp.quaternion).multiply(ch.quaternion).multiply(qf).invert();a.h.quaternion.copy(qc).multiply(qw);
 for(let k=0;k<4;k++)a.c[k].rotation.x=h.c+(h.t?h.t*Math.max(0,Math.sin(r.t*9-k*1.1)):0)}
function cdPose(r,t,dt,A){const B=r.B,u=r.cdm.userData.u,sk=A.sk;r.t=t;r.bph+=dt*A.bt;r.fph+=dt*A.fr;const br=Math.sin(t*1.5),j=sk?Math.sin(t*61)*sk:0,j2=sk?Math.sin(t*47+1)*sk:0;
 if(!A.fly){/* la corrente: lo porta di lato, lo gira e lo inclina senza mai farlo smettere di galleggiare */const f=A.fl,d=f*A.df;r.tor.position.set(Math.sin(t*.43)*.8*d,CDY-A.dep+f*(.72+.3*Math.sin(t*1.05)),Math.sin(t*.31)*.5*d);r.tor.rotation.set(.1*Math.sin(t*.53)*d,(.4*Math.sin(t*.27)+.24*Math.sin(t*.61+1))*d+A.yw,.26*Math.sin(t*.39+2)*d+A.rl)}
 for(let i=0;i<6;i++){/* rottami: si staccano, vanno con la corrente e tornano da capo; nell'ingresso (A.zi) salgono dal pozzo senza peso */const b=B['z'+i];if(A.zi>=0){const v=sat(A.zi*1.25-i*.05),a=i*2.1+v*1.2;b.position.set(Math.sin(a)*(1.2+v*1.6),A.dep/CDS-.6+v*(4+i%3*1.8),Math.cos(a)*(1+v)+.4);b.rotation.set(v*2+i,v*1.6+i*2,v);b.scale.setScalar(Math.max(.001,Math.min(1,v*5)));continue}
  const u=(t*.075+i*.167)%1,s=Math.sin(u*Math.PI)*A.fl*(1-u*.4),sd=i&1?1:-1;b.position.set(sd*(1.3+u*4.6)+Math.sin(t*.5+i)*.3,2.2+(i*37%5)*.75+u*1.3,(i%3-1)*1.1+.6);b.rotation.set(t*.5+i,t*.37+i*2,t*.21);b.scale.setScalar(Math.max(.001,s))}
 B.sp.rotation.set(A.lean*.4,A.twist*.4,A.sway*.4);B.ch.rotation.set(A.lean*.6+br*.014+j*.02,A.twist*.6,A.sway*.6);
 B.sp.updateMatrix();B.ch.updateMatrix();CDM4[3].multiplyMatrices(B.sp.matrix,B.ch.matrix).invert();
 for(let i=0;i<4;i++)r.nk[i].rotation.set(A.nx*.25+Math.sin(t*1.1-i*.7)*.03*A.wv+j*.03,A.ny*.25+Math.sin(t*.8-i*.6)*.045*A.wv+j2*.03,A.nz*.25+Math.sin(t*.6-i*.5)*.03*A.wv);
 r.head.rotation.set(A.hx+j2*.04,A.hy,A.hz+j*.05);
 /* lingua: pende a piombo qualunque sia la testa (A.hang), si tende in avanti con A.ext, frusta con A.lash */
 const tx=-(A.lean+A.nx+A.hx)*A.hang,tz=-(A.sway+A.nz+A.hz)*A.hang;for(let i=0;i<5;i++){const w=CDW[i],s=Math.sin(t*(2.2+A.lash*14)-i*.95);r.tg[i].rotation.set(tx*w-A.ext*CDX[i]+s*A.lash*(.25+i*.2),Math.sin(t*1.7-i*.8)*A.lash*.5*(i+1)*.3,tz*w+Math.sin(t*1.3-i*.7)*(.05+A.lash*.35)*(.4+i*.15))}
 for(const q of r.rb)q.b.rotation.y=q.s*(A.rib*(.62-.05*Math.abs(q.k-3))+.028*br+.02);
 const ph=((r.bph%1)+1)%1,bp=dsBp(ph),hs=1+bp*.13*A.gl+A.rib*.14+A.hb*.3;r.core.scale.set(hs,hs*1.02,hs);
 r.coreH.userData.i=((.05+bp*.08)*A.gl+A.hb*.12)*(.3+A.rib);
 const th=r.fph,f0=Math.sin(th)*A.fa,l0=Math.sin(th-.9)*A.fa;
 for(let i=0;i<2;i++){const w=r.wg[i],s=w.s,q=i?.04:0;w.w.rotation.set(A.tw+l0*.2,s*A.ws,-s*(A.wl+f0+q));w.v.rotation.set(0,s*A.wf*.25,-s*(l0*.45-A.wf*.12+A.sp*.08));
  for(let k=0;k<4;k++){const lg=Math.sin(th-1.3-k*.18)*A.fa*(1-k*.18)+Math.sin(t*2.1+k+i*2)*.012;w.d[k].rotation.set(0,0,-s*(A.sp*CDS1[k]-A.wf*CDF1[k]+lg*.55));w.e[k].rotation.set(0,0,-s*(A.sp*CDS2[k]-A.wf*CDF2[k]+lg*.6))}}
 for(let i=0;i<2;i++)cdArm(r,r.ar[i],A.h[i],A);
 for(let i=0;i<2;i++){const e=A.ey*(i?A.ey1:A.ey0);r.eyes[i].scale.setScalar(Math.max(.01,e*(1+.08*Math.sin(t*23+i*2))));r.eyH[i].userData.i=e*.03}
 r.thH.userData.i=A.th*A.th*.1;
 u.uT.value=t%1000;u.uFl.value=.1+Math.min(.22,A.fa*.5+A.sk*.12);u.uB.value=r.bph%64;u.uG.value=A.gl*(.75+A.rib*.6)+A.hb;u.uEye.value=Math.min(1.25,A.ey);u.uTh.value=A.th;u.uWg.value=.13+A.sp*.12+A.th*.1+A.gl*.03;
 const ac=r.accM.color,k=1/HG;u.uAcc.value.setRGB(ac.r*k,ac.g*k,ac.b*k);u.uBody.value.copy(r.bM.color)}
/* colori della variante: ossidiana tinta, ossa scurite e magma rosso scuro nell'Ascesa */
function cdLook(r,b){const u=r.cdm.userData.u,v=b&&b.mods&&b.mods.length;u.uTk.value=v?(b.imp?.85:.7):0;u.uDk.value=b&&b.imp?.5:1;u.uHot.value.setHex(b&&b.imp?0xff5040:0xe8e4ff);u.uGo.value=0;
 for(const h of r.eyH.concat(r.coreH,r.thH)){const c=CC(b&&b.imp?0xc0001a:h===r.coreH?0x7a6cff:0xcfc8ff),q=h.userData;q.r=c.r*.375*HDR;q.g=c.g*.375*HDR;q.b=c.b*.375*HDR}}
/* bestiario: respira, guarda attorno, ogni tanto apre le ali e lancia il grido muto */
function cdIdle(e,dt){const r=e.r,A=r.A,t=e.t,u=(t%9)/9,s=u>.62&&u<.9?Math.sin((u-.62)/.28*Math.PI):0,k=s*s*(3-2*s);
 A.nx=-.25*k;A.hx=-.45*k;A.lean=-.1*k;A.hy=Math.sin(t*.5)*.25*(1-k);A.ny=Math.sin(t*.5-.4)*.2*(1-k);A.hz=Math.sin(t*.37)*.12;A.rib=.6*k;A.sp=k;A.wl=.05+.2*k;A.ws=-.1*k;A.fa=.06;A.th=k;A.ext=.7*k;A.lash=.12+.25*k;A.sk=k*.3;A.fl=.8;A.df=1;cdPose(r,t,dt,A)}
const cdT=(A,k,v,rt,dt)=>{A[k]=damp(A[k],v,rt,dt)};
/* punto del cranio nel mondo (coordinate del modello relative all'osso della testa) */
function cdPt(o,x,y,z,v){return v.set(x,y,z).applyMatrix4(o.matrixWorld)}
function cdDust(x,z,n,s){for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(1.5,4)*(s||1);fx.smoke(x+Math.cos(a)*.5,.2,z+Math.sin(a)*.4,PL.dust,1,.7,{vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.3,1),life:.6,scroll:0})}}
/* ---------- scontro ---------- */
function cdFight(e,dt){const b=e.bs,r=e.r,A=r.A,c=e.chg,p2=b.ph>1,at=b.atk,tl=b.st==='tele',rc=b.st==='rec',id=b.st==='idle',t=e.t,H=A.h,rt=b.rtT=b.st===b.rtS?(b.rtT||0)+dt:0;b.rtS=b.st;
 /* scatti nervosi della testa */b.twT=(b.twT||0)-dt;if(b.twT<=0){b.twT=rnd(.9,3.2);b.twx=rnd(-.12,.1);b.twy=rnd(-.25,.25);b.twz=rnd(-.4,.4)}
 if(b.st!=='enter')cdReact(e,dt,p2,tl||rc);
 const aim=clamp(Math.atan2(R.x-e.x,-e.z)*.9,-.6,.6);
 let lean=.03,nx=.1+b.twx*.5,ny=aim*.35+b.twy*.5,nz=b.twz*.3,hx=.12+b.twx,hy=aim*.65,hz=b.twz*.7,rib=0,ext=0,lash=.12,wl=p2?.36:.22,ws=.02,wf=0,sp=p2?.85:.6,fa=p2?.16:.11,fr=p2?2.3:1.5,th=p2?.18:0,ey=p2?1.25:.9,sk=0,wv=1,Rn=6,Rw=5,Rb=6;
 const hd=CDHD;hd[0].fill(0);hd[1].fill(0);
 if(at==='gaze'&&(tl||rc&&rt<.55)){/* si abbassa come un cobra, ali chiuse, le orbite si accendono; dopo i raggi il contraccolpo */
  if(tl){const lk=c>.75;lean=.16;nx=.42;hx=-.34;ny=aim*.4;hy=aim*.75;nz=0;hz=0;wf=.75;sp=0;ws=.3;wl=-.06;ey=1+c*.9;sk=lk?.5:c*.2;wv=.2;Rn=9}else{lean=-.2;nx=-.3;hx=-.34;nz=hz=0;ey=1.7;sk=.6;wf=0;sp=1;wl=.4;Rn=22;Rw=16}}
 else if(at==='scream'&&(tl||rc&&b.tt>.4)){/* si inarca e aspira, le costole si gonfiano; poi spalanca il cranio senza mascella e frusta la lingua */
  if(tl){lean=-.2*c;nx=-.55*c;hx=.35*c;nz=hz=0;ny=hy=aim*.4;rib=.45*c;wf=.5*c;ws=.25*c;wl=.12;sp=0;th=c*.8;ext=-.2;Rn=7}
  else{lean=.14;nx=.2;hx=-.62;nz=hz=0;ny=hy=aim*.3;sp=1;wl=.32;ws=-.15;wf=0;fa=.16;fr=9;th=1;ext=1;lash=.5;sk=1;ey=1.4;rib=.25;Rn=18;Rw=11;Rb=14}}
 else if(at==='heart'&&(tl||rc&&b.tt>.3)){/* offre il petto: costole come porte, braccia larghe */
  const k=tl?c:1;lean=-.16*k;nx=-.2*k;hx=.25*k;rib=k;sp=.8*k;wl=.2*k;wf=0;ws=-.1*k;fa=.05;th=.3*k;for(let i=0;i<2;i++){hd[i][0]=(i?1:-1)*.9*k;hd[i][2]=-.3*k;hd[i][4]=-.25*k}Rb=8}
 else if(at==='lanes'&&(tl||rc&&b.tt>.25)){/* leva le braccia e le abbatte; nella carica laterale si trascina di colpo */
  if(tl){const k=E.outC(c);lean=-.2*k;nx=-.15*k;hx=.2*k;wl=.45*k;sp=.5*k;wf=0;ws=.15*k;for(let i=0;i<2;i++){hd[i][0]=(i?1:-1)*1.25*k;hd[i][1]=(b.sweep&&i?2.6:4.6)*k;hd[i][2]=.25*k;hd[i][3]=-1*k;hd[i][4]=-.45*k}sk=c>.8?.4:0;Rb=10}
  else{lean=.26;nx=.3;hx=-.35;wl=-.28;sp=.2;fa=.12;ext=.4;lash=.3;Rn=20;Rb=26;Rw=14;for(let i=0;i<2;i++){hd[i][2]=1.6;hd[i][1]=-1.3;hd[i][3]=.6;if(b.sweep)hd[i][1]=1.6*Math.max(0,Math.sin(rt*Math.PI/.2+i*Math.PI))}
   if(!b.slm){b.slm=1;for(let i=0;i<2;i++){const w=r.ar[i].h.matrixWorld.elements;cdDust(w[12],w[14]+1,SV.fx?6:3)}}}}
 else if((at==='volley'||at==='nova')&&(tl||rc)){/* collo a S, poi sputa: ogni raffica (e.pu) e' uno scatto in avanti */const nv=at==='nova';
  if(tl){nx=-.45*c;hx=.3*c;lean=-.1*c;th=c;ey=1+.3*c;wl=.1+.25*c;sp=nv?c:.3;wf=0}else{const k=Math.min(1,e.pu*1.3);nx=-.2+.65*k;hx=.15-.6*k;lean=-.05+.2*k;th=.35+.65*k;ext=.5*k;lash=.3;wl=.25-.3*k;sp=nv?1:.3;wf=0;rib=nv?.5:0;Rn=24;Rb=18;Rw=14}}
 else if(at==='summon'&&(tl||rc&&rt<1)){/* due gran colpi d'ala che attizzano la lava */
  if(tl){wl=.75*c;ws=.1;sp=.6*c;wf=0;lean=-.12*c;nx=-.2*c;hx=-.2*c;th=.4*c}else{const q=Math.sin(rt*Math.PI*2-.4);wl=.2-q*.6;A.tw=damp(A.tw,q*.12,12,dt);sp=.9;wf=0;lean=.05+.08*q;fa=.02;hx=-.35;ext=.3;Rw=16;if(rt<dt*1.5||rt>=.5&&rt-dt<.5){SND.ar('cdFlap',e.x);cdDust(e.x,e.z+2,SV.fx?10:5,1.6)}}}
 else if(at==='file'&&(tl||rc)){/* la corrente risucchia le velature e le ributta avanti: ogni raffica spinge una fila di relitti */const N=cycle<2?3:4,u=rc?((N*.85+.4)-b.tt)/.85:0,k=tl?c:0,i=Math.floor(u)%2,v=u-Math.floor(u);
  lean=.05;hx=-.1;sp=.3;wf=0;wl=.2;if(tl){hd[0][1]=3.4*k;hd[0][3]=-.8*k;wl=.7*k;sp=k;ws=.35*k;lean=-.22*k}else if(u<N){const o=1-i,up=E.outC(sat((v-.3)/.6));hd[o][1]=3.4*up;hd[o][3]=-.8*up;lean=lerp(.34,-.2,E.ioC(sat(v*1.15)));wl=lerp(-.35,.7,E.ioC(sat(v*1.15)));ws=lerp(-.3,.35,sat(v*1.15));sp=1;Rw=18;A.sway=damp(A.sway,(i?.07:-.07),10,dt);Rb=22}}
 else if(id){/* a riposo: ogni tanto si tira avanti, una mano per volta, o tamburella con gli artigli */
  b.crT=(b.crT==null?1.2:b.crT)-dt;if(b.crT<=0){b.crT=rnd(1.8,3);b.crK=1-(b.crK||0);b.crU=0;b.crM=Math.random()<.6}
  if(b.crU!=null){b.crU+=dt/(b.crM?.75:1);const v=b.crU,i=b.crK;if(v>=1)b.crU=null;else if(b.crM){hd[i][1]=1.1*Math.sin(Math.PI*Math.min(1,v*1.25))*(v<.8?1:0);hd[i][2]=.9*Math.sin(Math.PI*v);hd[i][3]=-.5*Math.sin(Math.PI*v);lean=.03+.1*v;A.sway=damp(A.sway,(i?-.05:.05),5,dt);if(v>.78&&!b.crH){b.crH=1;const w=r.ar[i].h.matrixWorld.elements;cdDust(w[12],w[14]+.8,3,.7);SND.ar('cdClaw',e.x)}}else H[i].t=.35*Math.sin(Math.PI*v)}else{b.crH=0;H[0].t=H[1].t=0}}
 if(!id)H[0].t=H[1].t=0;if(tl)b.slm=0;
 cdT(A,'yw',id?b.dw||0:0,id?2.2:4,dt);cdT(A,'rl',0,2.5,dt);if(A.zi>=0)A.zi=-1;cdT(A,'fl',1,1.4,dt);cdT(A,'df',tl||rc&&rt<.5?.18:1,tl?4:1.2,dt);A.sway=damp(A.sway,-e.x*.02,2,dt);cdT(A,'lean',lean,Rb,dt);cdT(A,'nx',nx,Rn,dt);cdT(A,'ny',ny,Rn,dt);cdT(A,'nz',nz,Rn,dt);cdT(A,'hx',hx,Rn*1.2,dt);cdT(A,'hy',hy,Rn,dt);cdT(A,'hz',hz,Rn,dt);cdT(A,'rib',rib,7,dt);cdT(A,'ext',ext,12,dt);cdT(A,'lash',lash,8,dt);
 cdT(A,'wl',wl,Rw,dt);cdT(A,'ws',ws,Rw,dt);cdT(A,'wf',wf,Rw,dt);cdT(A,'sp',sp,Rw,dt);cdT(A,'tw',0,4,dt);cdT(A,'fa',fa,6,dt);cdT(A,'fr',fr,6,dt);cdT(A,'th',th,14,dt);cdT(A,'ey',ey,14,dt);cdT(A,'sk',sk,16,dt);cdT(A,'wv',wv,6,dt);cdT(A,'dep',0,6,dt);cdT(A,'tuck',0,6,dt);
 A.ey0=A.ey1=b.lmp!=null?b.lmp:1;A.gl=(p2?1.5:1.15)+(tl?.8*c:0);A.bt=p2?1.7:1.15;b.hbt=Math.max(0,(b.hbt||0)-dt*3.2);A.hb=b.hbt;
 for(let i=0;i<2;i++){const h=H[i],q=hd[i];h.x=damp(h.x,q[0],Rb,dt);h.y=damp(h.y,q[1],Rb,dt);h.z=damp(h.z,q[2],Rb,dt);h.p=damp(h.p,q[3],Rb,dt);h.c=damp(h.c,q[4],Rb,dt)}
 cdPose(r,t,dt,A);
 /* il faro (4.12.0): cono di luce vero che esce dalla parabola. A riposo spazza la strada, in ogni attacco dice dove guardare; nella mira si stringe fino alla larghezza del colpo */
 {const W=CDV[7];r.eyes[0].getWorldPosition(W);let x=Math.sin(t*.55)*2.8+Math.sin(t*1.3)*.5,z=-5+2.6*Math.cos(t*.37),R1=1.5,I=(p2?.55:.42),k=4;
  if(at==='gaze'&&(tl||rc&&rt<.7)){const lk=c>.75;if(tl&&!lk)b.gzX=damp(b.gzX==null?R.x:b.gzX,R.x,10,dt);x=b.gzX;z=.1;k=30;R1=tl?lerp(1.9,BHW,E.ioC(sat(c/.75))):BHW*(1+.5*Math.sin(rt*50)*(1-rt));I=tl?lerp(.5,1.5,c)*(lk?.65+.5*(Math.sin(t*60)>0):1):2.6*(1-sat(rt/.7));
   if(tl){b.gzT=(b.gzT||0)-dt;if(b.gzT<=0){b.gzT=.05;SG.beam(W.x,W.y,W.z,b.gzX,.4,.4,0xff2a2a,lk?.13:.05,.07,lk?1.3:.8)}}}
  else if(at==='scream'&&(tl||rc)){x=e.x*.3;z=-1;R1=tl?1.4:4.4;I=tl?.5*(1-c):.5+.35*Math.sin(t*12.6);k=8}
  else if(at==='lanes'&&tl){x=b.lanes[Math.floor(b.tt*7)%b.lanes.length];z=-2.5;R1=1;I=.9;k=16}
  else if(at==='heart'&&(tl||rc)){I=tl?.4*(1-c):0;x=e.x;z=-9}
  else if(at==='summon'&&(tl||rc)){x=e.x+Math.sin(t*5)*2.4;z=e.z+2.6;R1=1.2;I=.8;k=9}
  else if((at==='volley'||at==='file')&&(tl||rc)){x=R.x;z=-1.5;R1=1.4;I=.6}
  cdCone(W,x,z,R1,I*(b.lmp!=null?b.lmp:1),k,dt,b.imp)}
 cdFx(e,dt,p2,tl&&(at==='scream'||at==='heart')?c:0)}
/* reazioni: colpita (sobbalzo, la lampada salta), furia (le velature si spalancano di schianto), strattoni della corrente e lampada che si spegne e riparte */
function cdReact(e,dt,p2,busy){const b=e.bs,r=e.r,A=r.A,t=e.t,V=CDV[6];
 if(p2&&!r.fu){r.fu=1;A.sk=1.6;A.wl=1;A.lean=-.4;A.hb=1;b.lk=.5;r.core.getWorldPosition(V);cdShard(V.x,V.y,V.z,SV.fx?26:14,9,.6);fx.ring(V.x,V.y,V.z,0xd8d2ff,7,.6)}else if(!p2)r.fu=0;
 if(r.hpL!=null&&r.hpL-e.hp>e.hp0*.011){r.hpL=e.hp;A.lean-=.16;A.hx-=.2;A.hz+=rnd(-.35,.35);A.sway+=rnd(-.12,.12);A.sk=Math.max(A.sk,.7);if(!busy)b.lk=Math.max(b.lk||0,.12);if(Math.random()<.6){r.wg[Math.random()<.5?0:1].e[rint(0,3)].getWorldPosition(V);cdShard(V.x,V.y,V.z,2,3,.4)}}else if(r.hpL==null||r.hpL<e.hp)r.hpL=e.hp;
 b.drT=(b.drT==null?1.5:b.drT)-dt;if(b.drT<=0){if(b.dw){b.dw=0;b.drT=rnd(1.4,2.8)*(p2?.6:1)}else{b.dw=(A.yw>0?-1:1)*rnd(.6,1.05);b.drT=rnd(.8,1.3);A.sway+=b.dw*.15}}
 b.lkT=(b.lkT==null?3:b.lkT)-dt;if(b.lkT<=0){b.lkT=rnd(3.5,6);if(!busy)b.lk=.42}
 if(busy)b.lk=Math.min(b.lk||0,.1);b.lk=Math.max(0,(b.lk||0)-dt);b.lmp=b.lk>.14?0:b.lk>0?(Math.sin(t*90)>0?1.3:.15):1}
/* ---------- cono di luce: due mesh sole (cono e chiazza a terra), additive senza toccare l'alfa ---------- */
function cdConeMk(){const v='varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',mk=f=>new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0xb8b0ff)},k:{value:0}},vertexShader:v,fragmentShader:'uniform vec3 c;uniform float k;varying vec3 vP;void main(){'+f+'}',transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,premultipliedAlpha:true});
 const g=new THREE.CylinderGeometry(1,.09,1,20,1,true);g.rotateX(Math.PI/2);g.translate(0,0,.5);const a=new THREE.Mesh(g,mk('float z=vP.z;gl_FragColor=vec4(c*k*(.30*pow(max(0.,1.-z),1.6)+.055)*smoothstep(0.,.03,z),0.);')),d=new THREE.CircleGeometry(1,28);d.rotateX(-Math.PI/2);const q=new THREE.Mesh(d,mk('float r=length(vP.xz);gl_FragColor=vec4(c*k*(.26*(1.-r*r)+.20*smoothstep(.72,.95,r)*(1.-smoothstep(.96,1.,r))),0.);'));
 a.frustumCulled=q.frustumCulled=false;a.renderOrder=q.renderOrder=3;scene.add(a);scene.add(q);return CD.cn={a,q,x:0,z:-6,r:1.5,i:0,f:0}}
function cdCone(W,x,z,R1,I,k,dt,imp){const o=CD.cn||cdConeMk();o.x=damp(o.x,x,k,dt);o.z=damp(o.z,z,k,dt);o.r=damp(o.r,R1,k*1.4,dt);o.i=damp(o.i,I,22,dt);o.f=3;const on=o.i>.02;o.a.visible=o.q.visible=on;if(!on)return;const C=imp?0xd01028:0xb8b0ff;o.a.material.uniforms.c.value.setHex(C);o.q.material.uniforms.c.value.setHex(C);o.a.material.uniforms.k.value=o.q.material.uniforms.k.value=o.i;
 o.a.position.copy(W);const L=Math.hypot(o.x-W.x,W.y,o.z-W.z);o.a.lookAt(o.x,.05,o.z);o.a.scale.set(o.r,o.r,L);o.q.position.set(o.x,.07,o.z);o.q.scale.set(o.r,1,o.r*1.25)}
/* ---------- schegge di velatura: lastre che girano, un solo InstancedMesh. gr = gravita' (negativa: la corrente le porta su), dx = spinta laterale ---------- */
const CDP=[],CDPN=110,CDPC=[0x2e2a52,0x4a4578,0x7f78b4,0xcac4ee,0x4a429a];
function cdShard(x,y,z,n,v,s,o){for(let i=0;i<n&&CDP.length<CDPN;i++){const a=rnd(0,6.28),w=rnd(.25,1)*v;CDP.push({x,y,z,vx:Math.cos(a)*w+(o&&o.dx||0),vy:rnd(.2,1)*v+(o&&o.vy||0),vz:Math.sin(a)*w*.8,g:o&&o.g!=null?o.g:13,rx:rnd(0,6),ry:rnd(0,6),rz:0,w:rnd(-11,11),w2:rnd(-9,9),s:s*rnd(.5,1.4),q:rnd(.5,1.5),t:0,l:o&&o.l?o.l*rnd(.7,1.2):rnd(.8,1.4),c:pick(CDPC)})}}
/* ---------- lembi (attacco 'lanes'): striscia di lamiera e velo che parte dalla mano, un'onda la percorre e schiaffeggia la corsia fino al rover; poi si ritira ---------- */
const CDL=[],CDLN=6,CDU={value:0};
function cdLash(x,h,delay,T,s){const w=h.matrixWorld.elements;CDL.push({x,hb:h,x0:w[12],y0:Math.max(1.2,w[13]),z0:w[14]+.4,t:-delay,T,s:s||rnd(0,6.28),h:0})}
function cdIms(){if(CD.sh)return;const g=new THREE.BoxGeometry(.8,.07,.55),m=new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:.8,opacity:.25,emissive:0x1c183a}),im=CD.sh=new THREE.InstancedMesh(g,m,CDPN);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(CDPN*3),3);im.instanceColor.setUsage(THREE.DynamicDrawUsage);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.count=0;im.frustumCulled=false;scene.add(im);
 const V=[],C=[],A=[0x28224e,0x4a429a,0x7f78b4,0xcac4ee,0x14122a].map(c=>new THREE.Color(c)),NU=5,NS=44;for(let j=0;j<NS;j++)for(let i=0;i<NU;i++){if(j>6&&(i*7+j*13)%17<2)continue;const p=(a,b)=>[a/NU*2-1,0,b/NS],T=[p(i,j),p(i,j+1),p(i+1,j),p(i+1,j),p(i,j+1),p(i+1,j+1)],k=(i*5+j*3)%11,cl=j%9===8?A[4]:i===2?(j%9<6?A[3]:A[2]):i===1||i===3?(k<2?A[0]:A[1]):k<3?A[4]:A[0];for(const q of T){V.push(...q);C.push(cl.r,cl.g,cl.b)}}
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(V,3));b.setAttribute('color',new THREE.Float32BufferAttribute(C,3));b.computeVertexNormals();const aS=new THREE.InstancedBufferAttribute(new Float32Array(CDLN*4),4),aU=new THREE.InstancedBufferAttribute(new Float32Array(CDLN*4),4);aS.setUsage(THREE.DynamicDrawUsage);aU.setUsage(THREE.DynamicDrawUsage);b.setAttribute('aS',aS);b.setAttribute('aU',aU);
 const lm=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.8,opacity:.25,emissive:0x2a2458,side:THREE.DoubleSide});lm.onBeforeCompile=s=>{s.uniforms.uT=CDU;s.vertexShader='uniform float uT;attribute vec4 aS,aU;\n'+s.vertexShader.replace('#include <begin_vertex>',`float px=position.x,e1=aU.y-.03*sin(px*5.+aU.w)*step(.1,aU.y),s=min(position.z,max(0.,e1)),k=smoothstep(0.,.2,s);
   float cr=exp(-(s-aU.x)*(s-aU.x)*90.)*aU.z,wd=.78*mix(.4,1.,k)*(.88+.1*sin(s*31.+aU.w+sign(px))+.09*sin(s*67.+aU.w*3.));
   vec3 transformed=vec3(mix(aS.x,aS.w,k)+px*wd+.12*sin(s*14.-uT*9.)*(1.-k),mix(aS.y,.1,smoothstep(0.,.22,s))+cr*2.7+.05*abs(sin(s*46.+px*2.-uT*24.))*(.4+aU.z)+.03,mix(aS.z,3.4,s)-cr*.5);`)};
 const f=CD.ls=new THREE.InstancedMesh(b,lm,CDLN);f.count=0;f.frustumCulled=false;f.instanceMatrix.setUsage(THREE.DynamicDrawUsage);f.userData={aS,aU};scene.add(f)}
/* ---------- pozzi di buio che si aprono e si richiudono (rinforzi) ---------- */
const CDQW=[],CDPT=[];
/* pozza che erompe sulla riga del rover: cerchio rosso per T secondi, poi colpisce chi c'e' sopra; st = lascia a terra il buio per poco */
function cdPit(x,T,d,st){CDPT.push({x:clamp(x,-XMAX,XMAX),z:-.2,T,d,st,t:0,w:null})}
function cdPitTick(dt){for(let i=CDPT.length-1;i>=0;i--){const o=CDPT[i];o.t+=dt;if(!o.w){o.w=get('vgring',()=>{const r=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.7,depthWrite:false}));r.rotation.x=Math.PI/2;return r});o.w.position.set(o.x,.06,o.z);cdWell(o.x,o.z,1,o.T*.95,o.T*.3)}
  const u=sat(o.t/o.T);o.w.scale.set(2.15,2.15,.5);o.w.material.opacity=.4+.45*Math.abs(Math.sin(u*u*19));
  if(u>=1){put('vgring',o.w);CDPT.splice(i,1);shake(.18);SND.ar('bossSlam3',o.x/4);cdShard(o.x,.3,o.z,9,6,.3,{vy:4});vxBurst('ombra',o.x,.35,o.z-.5,.6,{ring:false});for(let k=0;k<4;k++)SG.beam(o.x+rnd(-.5,.5),0,o.z+rnd(-.3,.3),o.x+rnd(-.7,.7),rnd(2,3.6),o.z,k%2?0xb8b0ff:0xd8d2ff,.4,.3,.8);
   if(!dying&&Math.abs(R.x-o.x)<BHW+.15&&hurt(o.d.dmg*.45,false)>0)stApply('risucchio',1.2,{ammo:4});if(o.st)esZone('ombra',o.x,o.z,.95,1.15,o.d.dmg*.4)}}}
function cdWell(x,z,r,life,delay){CDQW.push({x,z,r,l:life,t:-(delay||0),m:null})}
/* scia che lega il corpo a un punto della strada: granelli pallidi e fumo nero */
function cdLink(x0,y0,z0,x,z,T){for(let i=0;i<(SV.fx?16:8);i++){const l=T*rnd(.75,1.15),vy=rnd(1,4);SG.add({x:x0+rnd(-.3,.3),y:y0+rnd(-.3,.3),z:z0,vx:(x-x0)/l,vy:-y0/l+vy,vz:(z-z0)/l,g:2*vy/l,life:l,s0:.13,s1:.05,c:CC(i%3?0xb8b0ff:0xffffff),k:1.2,scroll:0})}for(let i=0;i<5;i++){const u=(i+1)/6;fx.smoke(lerp(x0,x,u),lerp(y0,.3,u*u)+.4,lerp(z0,z,u),0x0a0814,1,.55,{vy:-.4,vz:2,life:.45,scroll:0})}}
function cdTick(dt){CDU.value=(CDU.value+dt)%1000;if(CD.fall)cdFall(dt);if(CD.cn&&CD.cn.f>0&&--CD.cn.f===0){CD.cn.a.visible=CD.cn.q.visible=false;CD.cn.i=0}
 cdPitTick(dt);for(let i=CDQW.length-1;i>=0;i--){const o=CDQW[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('zombra',ZN.ombra.mk);o.m.position.set(o.x,.03,o.z)}const u=o.t/o.l;if(u>=1){put('zombra',o.m);CDQW.splice(i,1);continue}const k=E.outB(Math.min(1,o.t/.24))*(1-E.inC(sat((u-.72)/.28)));o.m.scale.set(Math.max(.01,o.r*k),1,Math.max(.01,o.r*k));const v=(o.t*1.6)%1;o.m.userData.r.scale.set(1.7*(1-v)+.05,1.7*(1-v)+.05,.5);if(Math.random()<dt*24)fx.smoke(o.x+rnd(-.5,.5),.2,o.z+rnd(-.4,.4),0x0a0814,1,.7,{vy:rnd(1.5,3.5),scroll:0});if(Math.random()<dt*16)SG.add({x:o.x+rnd(-.7,.7),y:.1,z:o.z+rnd(-.5,.5),vx:0,vy:rnd(2,4.5),vz:0,g:-1,life:.5,s0:.08,s1:0,c:CC(0xd8d2ff),k:1.1,scroll:0})}
 if(!CD.sh)return;let n=0;for(let i=CDP.length-1;i>=0;i--){const o=CDP[i];o.t+=dt;const u=o.t/o.l;if(u>=1){CDP.splice(i,1);continue}o.vy-=o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<.08&&o.vy<0){o.y=.08;o.vy*=-.3;o.vx*=.6;o.vz*=.6;o.w*=.5;o.w2*=.4}o.rx+=o.w*dt;o.ry+=o.w2*dt;const k=o.s*(u<.7?1:(1-u)/.3);dummy.position.set(o.x,o.y,o.z);dummy.rotation.set(o.rx,o.ry,0);dummy.scale.set(k*o.q,k,k);dummy.updateMatrix();CD.sh.setMatrixAt(n,dummy.matrix);CD.sh.setColorAt(n,CC(o.c));n++}
 if(n||CD.sh.count){CD.sh.count=n;CD.sh.instanceMatrix.needsUpdate=CD.sh.instanceColor.needsUpdate=true}n=0;
 const aS=CD.ls.userData.aS,aU=CD.ls.userData.aU;for(let i=CDL.length-1;i>=0;i--){const o=CDL[i];o.t+=dt;if(o.t<0)continue;const u=o.t/o.T,bk=E.inC(sat((o.t-o.T-.32)/.3));if(AR.boss){const w=o.hb.matrixWorld.elements;o.x0=w[12];o.y0=Math.max(.5,w[13]);o.z0=w[14]+.2}if(bk>=1){CDL.splice(i,1);continue}
  if(u<1&&Math.random()<dt*70){const z=lerp(o.z0,3.4,Math.min(1,u));fx.smoke(o.x+rnd(-.6,.6),.3,z,PL.dust,1,.6,{vy:rnd(.5,1.5),scroll:0});cdShard(o.x+rnd(-.5,.5),.3,z,1,4,.35)}
  if(!o.h&&u>=1){o.h=1;for(let k=0;k<6;k++)cdShard(o.x+rnd(-.6,.6),.2,lerp(-9,2.4,k/5),2,5,.4);SG.beam(o.x,.25,o.z0,o.x,.25,3.4,0xb8b0ff,.5,.22,.8);cdDust(o.x,-.4,SV.fx?6:3,1.2);shake(.16)}
  if(n<CDLN){dummy.position.set(0,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();CD.ls.setMatrixAt(n,dummy.matrix);aS.setXYZW(n,o.x0,o.y0*(1-.6*bk),o.z0,o.x);aU.setXYZW(n,Math.min(u,1.2),Math.min(1,u*1.04)*(1-bk),u<1?1:Math.max(0,1-(o.t-o.T)/.12),o.s);n++}}
 if(n||CD.ls.count){CD.ls.count=n;CD.ls.instanceMatrix.needsUpdate=aS.needsUpdate=aU.needsUpdate=true}}
function cdClear(){for(const o of CDPT)if(o.w)put('vgring',o.w);CDPT.length=0;for(const o of CDQW)if(o.m)put('zombra',o.m);CDQW.length=CDP.length=CDL.length=0;if(CD.sh)CD.sh.count=CD.ls.count=0;if(CD.cn){CD.cn.a.visible=CD.cn.q.visible=false;CD.cn.i=0;CD.cn.f=0}}
/* braci dal pozzo, gocce di magma da artigli, ali e lingua, sbuffi dalle narici, scintille aspirate verso la gola */
function cdFx(e,dt,p2,suck){const r=e.r,b=e.bs,k=SV.fx?1:.45,hot=b.imp?0xb0001a:0xd8d2ff,V=CDV[6];
 if(Math.random()<dt*6*k){const a=rnd(0,6.28),q=rnd(.5,2.6);SG.add({x:e.x+Math.cos(a)*q,y:.3,z:e.z+Math.sin(a)*q,vx:rnd(-.3,.3),vy:rnd(1.2,2.6),vz:rnd(-.2,.2),g:-.4,life:rnd(1,1.8),s0:rnd(.05,.09),s1:0,c:CC(hot),k:1,scroll:0})}
 if(Math.random()<dt*(p2?7:4)*k){const j=Math.random()*8|0,o=j<4?r.wg[j&1].e[j>>1]:j<7?r.ar[j&1].h:r.tg[4];cdPt(o,j<4?(j&1?1:-1)*.9:0,j<4?-1.4:-.5,j<4?-.8:.6,V);SG.add({x:V.x,y:V.y,z:V.z,vx:0,vy:-.2,vz:0,g:7,life:Math.min(.9,Math.sqrt(Math.max(.05,V.y)/3.5)),s0:.08,s1:.04,c:CC(hot),k:1.1,scroll:0})}
 /* il vento nero: strisce scure che attraversano il boss */if(Math.random()<dt*9*k){const w=Math.sin(e.t*.27)>=0?1:-1;fx.smoke(e.x-w*rnd(2,5),rnd(.8,6),e.z+rnd(-1.5,1.5),0x0a0814,1,rnd(.35,.7),{vx:w*rnd(5,9),vy:rnd(-.2,.5),life:rnd(.6,1),scroll:0})}
 b.nsT=(b.nsT||1.5)-dt;if(b.nsT<=0){b.nsT=p2?rnd(1,1.6):rnd(1.8,3);for(let i=0;i<2;i++){cdPt(r.core,i?.5:-.5,-1.4,-.2,V);fx.smoke(V.x,V.y,V.z,0x14122a,2,.45,{vx:(i?1:-1)*rnd(.6,1.2),vy:rnd(-.1,.4),vz:rnd(-1,0),life:.7,scroll:0});for(let n=0;n<(p2?5:3)*k;n++)SG.add({x:V.x,y:V.y,z:V.z,vx:(i?1:-1)*rnd(.4,1.4),vy:rnd(-.4,.5),vz:rnd(1.5,3),g:-1,drag:1.5,life:rnd(.4,.8),s0:.07,s1:0,c:CC(hot),k:1.1,scroll:0})}}
 if(suck>0&&Math.random()<dt*46*k){const o=b.atk==='heart'?r.core:r.head;cdPt(o,0,0,o===r.head?.6:0,V);const a=rnd(0,6.28),q=rnd(2,3.4),dx=Math.cos(a)*q,dy=Math.sin(a)*q;SG.add({x:V.x+dx,y:Math.max(.2,V.y+dy),z:V.z+1.5,vx:-dx/.34,vy:-dy/.34,vz:-4.4,life:.34,s0:.07,s1:.02,c:CC(hot),k:1.1,scroll:0})}}
/* ---------- ingresso: pose comandate da dsIntro (b.idep profondita', b.ihy mani, b.ihang testa che penzola, b.iwf ali chiuse, b.isc grido, b.eyN occhi) ---------- */
function cdIntroPose(e,dt){const b=e.bs,r=e.r,A=r.A,t=e.t,hg=b.ihang,s=b.isc,H=A.h;
 A.dep=b.idep;A.fly=0;A.fl=damp(A.fl,b.idep>.5?0:.8,2,dt);A.df=.35;A.yw=b.iyw;A.rl=b.irl;A.zi=b.izi;r.cdm.userData.u.uGo.value=b.igo||0;A.tuck=0;A.lean=.12*hg-.08*s;A.sway=b.isw||0;A.twist=0;A.nx=.5*hg-.15*s;A.ny=0;A.nz=.25*hg;A.wv=.6;A.hx=.7*hg-.1*s;A.hz=.35*hg+b.itz;A.hy=0;
 A.rib=b.irib;A.ext=s*.4;A.lash=.12+.3*s;A.wf=b.iwf;A.sp=b.isp;A.wl=-.15*b.iwf+.2*b.isp;A.ws=.3*b.iwf-.1*b.isp;A.tw=0;A.fa=.05+.1*s;A.fr=s>.3?7:1.2;A.th=s;A.sk=s*.7+(b.ijt||0);A.hb=b.ihb;A.gl=.6+.6*s;A.bt=.6+s;A.hang=1;
 A.ey=1+.4*s;A.ey0=b.iey[0];A.ey1=b.iey[1];
 for(let i=0;i<2;i++){H[i].x=(i?1:-1)*(.2+1.3*s);H[i].y=-.4+2.6*s;H[i].z=.4*s;H[i].p=-.6*s;H[i].c=-.3*s;H[i].t=0}
 cdPose(r,t,dt,A)}
/* ---------- attacco unico: tuffo nel pozzo, poi il volo ad arco sopra la strada (guidati da sgDrago: b.dv tuffo 0..1, b.fv volo 0..1 o null, b.ls verso) ---------- */
function cdTail(r){if(!r.tail){const g=fhGeometry('cd_tail2',a=>{a('box',0x2e2a52,0,-.38,0,.95,.6,.3);a('box',0x7f78b4,0,-.38,.18,.7,.12,.1);for(const s of[-1,1])a('box',0x14122a,s*.4,-.38,0,.2,.95,.42);a.G=1;a('box',0x8f86e0,0,-.8,0,.4,.1,.12);a.G=0});const cm=MC.dvV||(MC.dvV=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.8,opacity:.25})),cg=MC.dvG||(MC.dvG=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,opacity:.25}));
  let p=null;r.tl=[];for(let i=0;i<8;i++){const q=new THREE.Group();q.position.set(0,i?-.86:-.1,i?0:-.45);q.scale.setScalar(i?.9:1.15);q.add(new THREE.Mesh(g,cm),new THREE.Mesh(g.userData.glow,cg));if(p)p.add(q);else r.tail=q;r.tl.push(q);p=q}}return r.tail}
function cdFirma(e,dt){const b=e.bs,r=e.r,A=r.A,t=e.t,H=A.h,F=b.fv,T0=r.tor;
 for(let i=0;i<2;i++){H[i].t=0;H[i].c=damp(H[i].c,0,8,dt)}A.hb=0;A.bt=2.2;A.gl=1.3;A.ey0=A.ey1=1;cdT(A,'ey',1.4,8,dt);A.rib=damp(A.rib,0,6,dt);A.sway=damp(A.sway,0,6,dt);
 if(F!=null){/* volo: corpo disteso, ali che battono, la spina spezzata che gocciola magma dietro */
  if(!A.fly){A.fly=1;T0.add(cdTail(r))}const L=b.ls,a=Math.PI*F,gs=r.g.scale.x,W=CDV[7],q=T0.quaternion;
  CDE.set(1.02-Math.cos(a)*.62,L*1.12,-L*.3*Math.cos(a),'YXZ');q.setFromEuler(CDE);CDE.order='XYZ';
  W.set(0,3.4*CDS,0).applyQuaternion(q);T0.position.set((-L*Math.cos(a)*14-e.x)/gs-W.x,(Math.sin(a)*6-1.6)/gs-W.y,(-12.5+Math.sin(a)*1.5-e.z)/gs-W.z);
  A.dep=0;A.tuck=1;A.lean=0;A.nx=-.5;A.hx=-.42;A.ny=-L*.25;A.hy=-L*.45;A.nz=A.hz=0;A.wv=1.2;A.wf=0;A.sp=1;A.wl=.12;A.ws=-.1;A.fa=.5;A.fr=8.5;A.ext=.8;A.lash=.3;A.hang=.2;A.th=1;A.sk=.15;
  for(let i=0;i<8;i++)r.tl[i].rotation.set(.16+Math.sin(t*6-i*.7)*.09,0,Math.sin(t*4.3-i*.6)*.1);
  /* mentre passa, il faro illumina i punti dove stanno per cadere le colonne */r.eyes[0].getWorldPosition(W);if(W.y>.5)cdCone(W,-L*Math.cos(a)*4.5,-.6,1.5,1.1*Math.sin(a),12,dt,b.imp)}
 else{A.fl=damp(A.fl,0,7,dt);if(A.fly){A.fly=0;T0.remove(r.tail);T0.rotation.set(0,0,0);A.fa=.1;A.hang=1}
  const v=b.dv||0,up=b.dup||0;/* giu': ali che si chiudono, testa nel pozzo; su: ali che esplodono aperte */
  A.dep=6.4*(up?1-E.outC(up):E.inC(sat((v-.28)/.72)));const k=up?1-up:sat(v/.28),d=up?0:sat((v-.28)/.5);A.tuck=0;
  cdT(A,'lean',up?-.1:-.15*k+.55*d,14,dt);cdT(A,'nx',up?-.2:-.2*k+.9*d,14,dt);cdT(A,'hx',up?-.5*Math.sin(up*Math.PI):.5*d,14,dt);cdT(A,'ny',0,8,dt);cdT(A,'hy',0,8,dt);cdT(A,'nz',0,8,dt);cdT(A,'hz',0,8,dt);
  A.wf=up?1-E.outB(sat((up-.35)/.4)):damp(A.wf,v>.2?1:0,16,dt);A.sp=up?sat((up-.35)/.3):damp(A.sp,v<.2?1:0,14,dt);A.wl=up?.35*sat((up-.35)/.3):damp(A.wl,v<.2?.5:-.15,14,dt);A.ws=up?.45*(1-up):damp(A.ws,.45*d,12,dt);
  cdT(A,'th',up?1:.4,8,dt);cdT(A,'ext',up?.8:0,10,dt);cdT(A,'fa',up?.14:.05,6,dt);cdT(A,'fr',2.4,6,dt);cdT(A,'sk',up?.5:.3,10,dt);A.lash=.2;
  for(let i=0;i<2;i++){H[i].x=damp(H[i].x,0,10,dt);H[i].y=damp(H[i].y,A.dep>2?-A.dep*.4:0,10,dt);H[i].z=damp(H[i].z,0,10,dt);H[i].p=damp(H[i].p,0,10,dt)}}
 cdPose(r,t,dt,A)}
function cdLand(r){const A=r.A;if(A.fly){A.fly=0;if(r.tail)r.tor.remove(r.tail)}r.tor.rotation.set(0,0,0);A.dep=0;A.tuck=0;A.hang=1}
/* ---------- morte: i fari sfarfallano, le ali si chiudono e la corrente se lo porta via, di lato e verso l'alto, finche' svanisce ---------- */
function cdDie(e){cdLand(e.r);e.r.pit.visible=false;e.r.fu=0;e.r.hpL=null;CD.fall={m:e.m,r:e.r,t:0,x:e.x,z:e.z,tm:e.t,imp:e.bs.imp,s:0,d:e.x>0?-1:1}}
function cdFall(dt){const F=CD.fall;if(!F)return;const m=F.m,r=F.r,A=r.A,H=A.h;F.t+=dt;const t=F.t,T2=2.6,u=t/T2;if(u>=1){cdFallEnd();return}
 if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);const k=sat((t-.35)/.8),w=u*u;m.position.set(F.x+F.d*w*7,w*4.5,F.z-w*3);m.rotation.set(0,F.d*w*1.4,-F.d*w*.7);F.tm+=dt;r.cdm.emissive.setRGB(0,0,0);r.cdm.userData.u.uGo.value=sat((u-.35)/.6);
 A.sk=(1-k)*1.1;A.fl=1;A.df=1;cdT(A,'lean',-.15+.4*k,4,dt);cdT(A,'nx',1.1*k,4,dt);cdT(A,'hx',.6*k,4,dt);cdT(A,'hz',.5*k,3,dt);cdT(A,'nz',.3*k,3,dt);cdT(A,'ny',0,8,dt);cdT(A,'hy',0,8,dt);cdT(A,'rib',.7,3,dt);cdT(A,'sp',.5*(1-k),4,dt);cdT(A,'wl',-.5*k,3,dt);cdT(A,'wf',.55*k,3,dt);cdT(A,'ext',.2,4,dt);A.lash=.2;
 A.hb=0;A.gl=1.2*(1-k);A.th=0;A.ey=Math.max(0,1.3*(1-sat((t-.7)/1.1))*(Math.random()<.35?.2:1));A.fa=.05;A.bt=.4;A.dep=0;for(let i=0;i<2;i++){H[i].y=damp(H[i].y,-.4,2,dt);H[i].z=damp(H[i].z,-.8,2,dt);H[i].c=damp(H[i].c,.4,2,dt);H[i].t=0}
 cdPose(r,F.tm,dt,A);if(!F.s){F.s=1;SND.ar('dsPull',F.x,1);VX.add({k:3,r:3,x:F.x,y:.08,z:F.z,md:2,w0:1,w1:16,e:1,life:.9})}m.userData.dx=F.d;bsDs(m,15,(t-1)/1.55,m.position.x,m.position.y+3,m.position.z,4,dt);
 /* le velature si sfilacciano e la corrente se le porta via; l'ultima luce resta accesa un attimo da sola */if(t>.35&&u<.8&&Math.random()<dt*30){const w=r.wg[Math.random()<.5?0:1],V=CDV[5];w.e[rint(0,3)].getWorldPosition(V);cdShard(V.x,Math.max(.3,V.y),V.z,1,1.4,.55,{g:-1.6,dx:F.d*rnd(1.5,4.5),l:1.3})}
 if(u>.72&&!F.p){F.p=1;const V=CDV[5];r.eyes[0].getWorldPosition(V);vxPop(V.x,V.y,V.z,1.7,3,15);VX.add({k:20,r:15,x:V.x,y:V.y,z:V.z+.8,p1:4,p2:.3,w0:1,w1:4.2,e:1,life:.45});cdShard(V.x,V.y,V.z,10,3,.4,{g:-.8,dx:F.d*2,l:1.2})}
 if(Math.random()<dt*34){const V=cdPt(r.core,rnd(-3,3),rnd(-2,3),rnd(-1,1),CDV[6]);SG.add({x:V.x,y:Math.max(.2,V.y),z:V.z,vx:F.d*rnd(1,4),vy:rnd(.5,2),vz:rnd(-1,1),g:-.6,life:rnd(.7,1.3),s0:.1,s1:0,c:CC(F.imp?0xb0001a:0xd8d2ff),k:1,scroll:0})}}
function cdFallEnd(){const F=CD.fall;if(!F)return;CD.fall=null;bsDs(F.m);if(F.m.parent===scene)scene.remove(F.m);F.m.visible=false;F.m.scale.setScalar(1);F.m.rotation.set(0,0,0);F.r.cdm.userData.u.uGo.value=0;F.r.pit.visible=true;Object.assign(F.r.A,cdA0())}
/* animazione del boss nel ciclo di gioco (chiamata da bsAnim) */
function cdAnim(e,dt){const b=e.bs;cdIms();if(b.st==='enter')cdIntroPose(e,dt);else if(b.st==='firma')cdFirma(e,dt);else cdFight(e,dt)}
