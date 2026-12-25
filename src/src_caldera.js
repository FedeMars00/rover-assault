//@@DATA
/* ossa del relitto: [nome, padre, x, y, z] in unita' del modello */
const CDB=[['tor',-1,0,0,0],['sp',0,0,.9,-.9],['ch',1,0,1.9,-1],['n0',2,0,3.8,-.5],['n1',3,0,4.25,-.35],['n2',4,0,4.7,-.15],['n3',5,0,5.1,.05],['hd',6,0,5.4,.25],['t0',7,.1,5.2,.7],['t1',8,.14,4.75,.95],['t2',9,.2,4.2,1.15],['t3',10,.3,3.65,1.25],['t4',11,.42,3.1,1.3],['ht',2,0,2.95,1.35],['eL',7,-.46,5.62,1.1],['eR',7,.46,5.62,1.1],['rL0',2,-1.05,3.4,1.1],['rL1',2,-1.05,3.1,1.1],['rL2',2,-1.05,2.8,1.1],['rL3',2,-1.05,2.5,1.1],['rL4',2,-1.05,2.2,1.1],['rL5',2,-1.05,1.9,1.1],['rL6',2,-1.05,1.6,1.1],['rR0',2,1.05,3.4,1.1],['rR1',2,1.05,3.1,1.1],['rR2',2,1.05,2.8,1.1],['rR3',2,1.05,2.5,1.1],['rR4',2,1.05,2.2,1.1],['rR5',2,1.05,1.9,1.1],['rR6',2,1.05,1.6,1.1],['aL',2,-1.35,4.1,0],['fL',30,-2.95,3.05,.3],['hL',31,-2.2,1.2,2.1],['cL0',32,-2.6500000000000004,1.15,2.45],['cL1',32,-2.35,1.15,2.45],['cL2',32,-2.0500000000000003,1.15,2.45],['cL3',32,-1.7500000000000002,1.15,2.45],['aR',2,1.4,4,0],['fR',37,2.98,2.85,-.15],['hR',38,2.45,1.05,1.7],['cR0',39,2.0,1.0,2.05],['cR1',39,2.3000000000000003,1.0,2.05],['cR2',39,2.6,1.0,2.05],['cR3',39,2.9000000000000004,1.0,2.05],['wL',2,-1,3.7,-1],['vL',44,-2.1,4.9,-1.6],['dL0',45,-2.9,5.9,-1.5],['eL0',46,-5.35,6.4,-1.5],['dL1',45,-2.9,5.9,-1.5],['eL1',48,-5.22,4.98,-1.62],['dL2',45,-2.9,5.9,-1.5],['eL2',50,-4.6,4.08,-1.74],['dL3',45,-2.9,5.9,-1.5],['eL3',52,-3.58,3.5,-1.8599999999999999],['wR',2,1,3.7,-1],['vR',54,2.1,4.9,-1.6],['dR0',55,2.9,5.9,-1.5],['eR0',56,5.35,6.4,-1.5],['dR1',55,2.9,5.9,-1.5],['eR1',58,5.22,4.98,-1.62],['dR2',55,2.9,5.9,-1.5],['eR2',60,4.6,4.08,-1.74],['dR3',55,2.9,5.9,-1.5],['eR3',62,3.58,3.5,-1.8599999999999999],['z0',0,0,3,0],['z1',0,0,3,0],['z2',0,0,3,0],['z3',0,0,3,0],['z4',0,0,3,0],['z5',0,0,3,0]];
//@@CODE
/* ================= DERIVA, boss di Favilla (4.4.0, richiesta utente: un rover relitto, corrotto, oscuro, alla deriva; le ali erano pannelli solari, ormai sfilacciate e un po' fantasma) =================
 Sostituisce il drago (modello in tools/caldera e nella storia di git) ma ne tiene lo scheletro e lo stato A, quindi mosse e ingresso funzionano come prima:
 testa = torretta con due fari, lingua = fascio di cavi strappati, braccia = bracci delle sospensioni con le ruote in fondo, costole = pannelli della corazza che si aprono sul nucleo spento, ali = pannelli solari.
 E' UN solo SkinnedMesh costruito a codice (cdGeo, pezzi rigidi legati a un osso): una draw call + ombra. Ossa z0..z5 = rottami che la corrente porta via.
 Opacita' 0.25 = marcatore alfa: su Favilla lo shader finale aggiunge GHOSTPAL (viola freddi), altrimenti il relitto finirebbe su arancio e grigio.
 Attributo aG (x luce propria, y distanza dal nucleo, z svolazzo e trasparenza a retino delle ali, w tipo: 0 metallo, 1 lamiera tinta dalla variante, 3 pannello, 4 cavo o crepa, 5 faro, 6 gola).
 cdPose applica le ossa partendo dallo stato A (r.A); chi anima scrive solo A: cdFight (scontro), cdIntroPose (ingresso), cdFirma (tuffo e volo), cdFall (morte: va alla deriva e svanisce), cdIdle (bestiario).
 A.fl = quanto galleggia, A.df = quanto la corrente lo gira: non guarda mai davvero il rover, si raddrizza solo quando attacca.
 Unita' del modello x CDS = unita' del gruppo boss (che ha scala 1,45). */
const CDS=.53,CDY=-.15,CDI={},CDH=[0,2.95,1.35];CDB.forEach((b,i)=>CDI[b[0]]=i);
const CD={geo:null,fall:null,n:0};
function cdGeo(){if(CD.geo)return CD.geo;
 const P=[],NR=[],C=[],G=[],SI=[],V=CDV[0],W=CDV[1],X=CDV[2],cc=new THREE.Color();let sd=9;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const PR={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,8),oct:new THREE.OctahedronGeometry(.5),cone:new THREE.ConeGeometry(.5,1,5),ico:new THREE.IcosahedronGeometry(.5,0)};for(const k in PR)if(PR[k].index)PR[k]=PR[k].toNonIndexed();
 const tri=(a,b,c,bn,col,kd,lv,z)=>{cc.setHex(col);const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),l=Math.hypot(nx,ny,nz)||1,j=.88+rr()*.24;
  for(const p of[a,b,c]){P.push(p[0],p[1],p[2]);NR.push(nx/l,ny/l,nz/l);C.push(cc.r*j,cc.g*j,cc.b*j);G.push(lv/255,Math.min(1,Math.hypot(p[0]-CDH[0],p[1]-CDH[1],p[2]-CDH[2])*24/255),z||0,kd*30/255);SI.push(CDI[bn],0,0,0)}};
 const ad=(k,bn,m,col,kd,lv,z)=>{const a=PR[k].attributes.position,q=[];for(let i=0;i<a.count;i++){V.fromBufferAttribute(a,i).applyMatrix4(m);q.push([V.x,V.y,V.z])}for(let i=0;i<q.length;i+=3)tri(q[i],q[i+1],q[i+2],bn,col,kd||0,lv||0,z)};
 const m4=CDM4[0],q4=CDQ[0];
 const B=(k,bn,sx,sy,sz,x,y,z,col,o)=>{o=o||{};CDE.set(o.rx||0,o.ry||0,o.rz||0);m4.compose(W.set(x,y,z),q4.setFromEuler(CDE),X.set(sx,sy,sz));ad(k,bn,m4,col,o.k,o.l,o.z)};
 /* trave da a a b */const L=(bn,a,b,w,col,o)=>{o=o||{};W.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=W.length();q4.setFromUnitVectors(X.set(0,1,0),W.normalize());m4.compose(W.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q4,X.set(w,l,o.w2||w));ad(o.g||'box',bn,m4,col,o.k,o.l,o.z)};
 const bp=n=>CDB[CDI[n]].slice(2),K0=0x14122a,K1=0x2e2a52,K2=0x4a4578,K3=0x7f78b4,PA=0xcac4ee;
 /* scafo: basso e lungo, spezzato davanti dove si vede il nucleo */
 B('box','ch',2.5,.9,3,0,2.95,-.75,K1,{k:1});B('box','ch',2.1,.3,2.5,.05,3.5,-.7,K2,{k:1,rz:.03});B('box','ch',1.3,.22,1.2,-.2,3.72,-.9,K1,{rz:-.05});B('box','ch',2.3,.2,1.5,0,2.42,.9,K1,{k:1,rx:.08});B('box','ch',2.2,.16,.9,-.05,3.52,.95,K3,{rx:.2,rz:-.06});B('box','ch',1.7,.95,.1,0,2.95,.76,K0);
 for(let k=0;k<6;k++)B('box','ch',.1,.1,.1,-1+k*.4,3.68,.42,PA);B('box','ch',1.2,.5,.5,0,3,-2.4,K0);for(const s of[-1,1])B('cyl','ch',.42,.5,.42,s*.55,3.05,-2.5,K2,{rx:1.57});
 /* crepe scure che pulsano sul ponte */[[-.9,.2,-.4,-.5],[-.4,-.5,.2,-1.1],[.2,-1.1,.9,-1.3],[.7,.3,.3,-.4]].forEach(c=>L('ch',[c[0],3.86-.18*(Math.abs(c[0])>.8),c[1]],[c[2],3.86-.18*(Math.abs(c[2])>.8),c[3]],.07,K3,{k:4,l:120}));
 /* nucleo spento in una gabbia, dietro ai pannelli che si aprono (ossa rL/rR) */B('ico','ht',.86,.86,.86,0,2.95,1.35,0x06050c);for(let k=0;k<4;k++)B('box','ht',.05,.3+.1*k,.05,-.24+.16*k,2.98-.05*(k%2),1.74-.05*Math.abs(k-1.5),0,{k:4,l:90,rz:.5-.4*k});for(let k=0;k<3;k++)B('box','ch',.06,1,.06,-.45+k*.45,2.95,1.85,K0);
 for(const s of[-1,1]){const q=s<0?'L':'R';B('box','r'+q+1,.98,.42,.12,s*.55,3.28,1.98,K2,{k:1,rx:-.12});B('box','r'+q+3,.98,.42,.12,s*.55,2.78,1.98,K1,{k:1,rx:.08,rz:s*.05});B('box','r'+q+1,.3,.05,.04,s*.55,3.3,2.06,PA);
  for(let k=4;k<7;k++)L('r'+q+k,[s*1.05,2.4,.9-.7*(k-4)],[s*(1.15-.12*k),1.5+.12*k,1.1-.75*(k-4)],.09,K3)}
 /* cingoli: a sinistra intero ma allentato, a destra ne resta meta' */
 for(const s of[-1,1]){const n=s<0?4.1:1.9,z0=s<0?-.55:-1.5;B('box','ch',.42,.6,n-.5,s*1.62,2.55,z0,K0);for(let k=0;k<(s<0?4:2);k++)B('cyl','ch',.72,.5,.72,s*1.62,2.5,z0-n/2+.55+k*1.02,K2,{rz:1.57});
  const N=s<0?11:5;for(let k=0;k<N;k++){const z=z0-n/2+.2+k*(n/N);B('box','ch',.62,.1,.28,s*1.62,2.98+.05*Math.sin(k*2),z,k%3?K1:K3,{rx:.1*Math.sin(k)});if(s<0||k<3)B('box','ch',.62,.1,.28,s*1.62,2.08-(s<0?.3*Math.sin(k/10*3.14):0),z,K1,{rx:.12*Math.cos(k)})}}
 for(let k=0;k<4;k++)B('box','ch',.56,.09,.26,1.62+.05*k,2.62-.27*k,-.35+.1*k,k%2?K3:K1,{rx:1.2+.2*k,rz:.15*k});
 /* albero e torretta coi due fari: a destra manca un pezzo di carena */
 const NK=['n0','n1','n2','n3','hd'].map(bp);for(let k=0;k<4;k++){L('n'+k,NK[k],NK[k+1],.34,K2);B('cyl','n'+k,.5,.16,.5,...NK[k],K0,{rz:1.57});L('n'+k,[NK[k][0]+.24,NK[k][1],NK[k][2]-.1],[NK[k+1][0]+.2,NK[k+1][1],NK[k+1][2]-.12],.07,PA)}
 B('box','hd',1.9,.78,1.05,-.05,5.62,.42,K1,{k:1,rz:.03});B('box','hd',1.5,.2,.95,-.2,6.08,.35,K2,{k:1,rz:.07});B('box','hd',1.05,.14,.55,-.42,5.98,1.08,K3,{rx:.3,rz:.05});B('box','hd',.4,.5,.6,1.02,5.5,.25,K0,{ry:.3});
 for(const s of[-1,1]){B('cyl','hd',s<0?.84:.74,.42,s<0?.84:.74,s*.46,5.62,.98,K0,{rx:1.57});B('cyl','e'+(s<0?'L':'R'),s<0?.6:.46,.12,s<0?.6:.46,s*.46,5.62,1.17,0xffffff,{k:5,rx:1.57})}
 L('hd',[-.8,6.1,.1],[-1.05,7.1,-.15],.06,K3);L('hd',[-1.05,7.1,-.15],[-.7,7.55,-.3],.05,K3);L('hd',[.55,6,.1],[.75,6.6,0],.06,PA);B('oct','hd',.16,.16,.16,-.7,7.6,-.3,0,{k:4,l:200});B('box','hd',.8,.1,.3,0,5.2,.62,0,{k:6});
 /* cavi strappati al posto della lingua */
 const TG=['t0','t1','t2','t3','t4'].map(bp);for(let k=0;k<4;k++)for(let c=0;c<3;c++){const o=(c-1)*(.1+.035*k),o2=(c-1)*(.1+.035*(k+1));if(c===2&&k===3)continue;L('t'+k,[TG[k][0]+o,TG[k][1],TG[k][2]+.05*c],[TG[k+1][0]+o2,TG[k+1][1],TG[k+1][2]+.05*c],.09,c===1?K0:c?K3:K1,{g:'cyl'})}
 for(let c=0;c<2;c++){L('t4',[TG[4][0]-.2+c*.2,TG[4][1],TG[4][2]],[TG[4][0]-.3+c*.35,TG[4][1]-.45,TG[4][2]+.1],.07,K1);B('oct','t4',.14,.14,.14,TG[4][0]-.3+c*.35,TG[4][1]-.5,TG[4][2]+.1,0,{k:4,l:230})}
 /* bracci delle sospensioni, con la ruota in fondo e brandelli di cingolo */
 for(const q of['L','R']){const s=q==='L'?-1:1,a=bp('a'+q),f=bp('f'+q),h=bp('h'+q);B('cyl','a'+q,.6,.5,.6,...a,K0,{rx:1.57});L('a'+q,[a[0],a[1]+.12,a[2]],[f[0],f[1]+.12,f[2]],.2,K2);L('a'+q,[a[0],a[1]-.16,a[2]+.1],[f[0],f[1]-.12,f[2]+.05],.12,PA);B('cyl','f'+q,.56,.5,.56,...f,K1,{rx:1.57});L('f'+q,f,h,.26,K1);L('f'+q,[f[0]+s*.2,f[1],f[2]-.1],[h[0]+s*.2,h[1]+.5,h[2]-.1],.08,K3);
  B('cyl','h'+q,1.35,.55,1.35,...h,K0,{rz:1.57});B('cyl','h'+q,.8,.62,.8,...h,K2,{rz:1.57});B('cyl','h'+q,.26,.7,.26,...h,PA,{rz:1.57});for(let k=0;k<8;k++){const u=k*.785;if(s>0&&k>5)continue;B('box','h'+q,.66,.12,.32,h[0],h[1]+Math.sin(u)*.68,h[2]+Math.cos(u)*.68,k%2?K1:K3,{rx:-u+1.57})}
  for(let k=0;k<4;k++){const c=bp('c'+q+k);for(let i=0;i<2+k%2;i++)B('box','c'+q+k,.2,.26,.07,c[0],c[1]-.5-.3*i,c[2]+.2+.05*i,i%2?K3:K1,{rx:.2*i})}}
 /* ali: quattro pannelli solari per lato, celle che mancano sempre di piu' verso la punta (z = svolazzo e trasparenza a retino) */
 for(const q of['L','R']){const s=q==='L'?-1:1,w=bp('w'+q),v=bp('v'+q),d=bp('d'+q+0);L('w'+q,w,v,.24,K2);L('w'+q,[w[0],w[1]-.4,w[2]],v,.1,PA);L('v'+q,v,d,.2,K2);B('cyl','v'+q,.44,.5,.44,...d,K0,{rx:1.57});
  for(let k=0;k<4;k++){const e=bp('e'+q+k),ux=(e[0]-d[0])/2.5,uy=(e[1]-d[1])/2.5,px=-uy,py=ux,R9=9,ln=[5.1,5.4,4.9,4][k],ch=ln/R9,p=(j,t)=>{const wd=.44+.16*j/R9;return[d[0]+ux*(.35+j*ch)+px*t*wd,d[1]+uy*(.35+j*ch)+py*t*wd,-1.5-.05*k*j/3-.1*k]};
   const bn=j=>(j<4.4?'d':'e')+q+k,zf=j=>Math.pow(j/R9,2.3);
   L('d'+q+k,d,p(4.4,0),.09,K3);L('e'+q+k,p(4.4,0),p(7.6,0),.07,K3,{z:.3});
   for(let j=0;j<R9;j++){const zz=zf(j+.5);for(let c=0;c<3;c++){if(rr()<.02+.5*Math.pow(j/R9,2.6))continue;const t0=-1.5+c+.05,t1=t0+.9,tr=rr()<.2+.5*zz?rr()*.55:0,a=p(j+.05,t0),b=p(j+.05,t1),c2=p(j+.95-tr,t1),d2=p(j+.95,t0),g0=rr(),col=g0<.2?0x8f86e0:g0<.65?0x4a42a8:0x2a256a;tri(a,b,c2,bn(j),col,3,80+rr()*150,zz);tri(a,c2,d2,bn(j),col,3,80+rr()*150,zz)}
    if(j%3===0&&j<7)L(bn(j),p(j,-1.5),p(j,1.5),.06,PA,{z:zz*.5})}
   /* sfilacci in punta */for(let c=0;c<4;c++){const t=-1.3+c*.85,j=6.4+rr()*1.6,a=p(j,t-.12),b=p(j,t+.12),c2=p(j+2.2+rr()*2.2,t+(rr()-.5)*1.2);c2[1]-=.3;tri(a,b,c2,'e'+q+k,0x8f86e0,3,200,1)}}}
 /* rottami alla deriva (centrati sull'osso) */
 const Z=(k,...a)=>{const n='z'+k,c=bp(n);B(a[0],n,a[1],a[2],a[3],c[0]+a[4],c[1]+a[5],c[2]+a[6],a[7],a[8])};
 Z(0,'box',.7,.08,.5,0,0,0,K2);Z(0,'box',.2,.3,.1,.2,.1,0,PA);Z(1,'cyl',.8,.25,.8,0,0,0,K1);Z(1,'cyl',.3,.32,.3,0,0,0,PA);Z(2,'box',.62,.1,.28,0,0,0,K3);Z(2,'box',.62,.1,.28,0,-.05,.32,K1,{rx:.4});Z(3,'box',.9,.04,.6,0,0,0,0x3a3490,{k:3,l:150});Z(4,'oct',.34,.6,.3,0,0,0,K2);Z(5,'box',.5,.5,.08,0,0,0,K1);Z(5,'box',.1,.7,.06,.3,0,0,K3);
 const n=P.length/3,g=new THREE.BufferGeometry(),SW=new Uint8Array(n*4);for(let i=0;i<n;i++)SW[i*4]=255;const at=(nm,a,z,nr)=>g.setAttribute(nm,new THREE.BufferAttribute(a,z,nr));
 at('position',new Float32Array(P),3);at('normal',new Float32Array(NR),3);at('color',new Float32Array(C),3);at('aG',new Float32Array(G),4);at('skinIndex',new Uint8Array(SI),4);at('skinWeight',SW,4,true);g.computeBoundingSphere();return CD.geo=g}
/* materiali del pozzo e della coda, con lo stesso marcatore della tavolozza fredda */
const cdMk=c=>MC['dv'+c]||(MC['dv'+c]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,metalness:.05,opacity:.25})),cdGl=c=>MC['dg'+c]||(MC['dg'+c]=new THREE.MeshBasicMaterial({color:c,opacity:.25,fog:false}));
/* un materiale per esemplare (colpito, varianti, furia); lo shader e' uno solo */
function cdMat(){const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,skinning:true,side:THREE.DoubleSide,roughness:.82,metalness:.03,opacity:.25});
 const c=h=>({value:new THREE.Color(h)}),u=m.userData.u={uT:{value:0},uFl:{value:.12},uB:{value:0},uG:{value:1},uEye:{value:1},uTh:{value:0},uWg:{value:.2},uTk:{value:0},uDk:{value:1},uGo:{value:0},uBody:c(0x2a2646),uAcc:c(0x7a6cff),uHot:c(0xe8e4ff)};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aG;varying vec4 vG;uniform float uT,uFl;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aG;{float f=aG.z*uFl;transformed.z+=f*(sin(uT*3.1+position.x*1.3+position.y*1.7)+.5*sin(uT*7.3+position.x*3.1));transformed.x+=f*.45*sin(uT*2.3+position.y*2.1);}');
  sh.fragmentShader=sh.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance=emissive*(.07+.3*dot(vColor,vec3(.36,.4,.24)));/* colpito: un lampo, non una sagoma bianca */').replace('#include <common>','#include <common>\nvarying vec4 vG;uniform float uB,uG,uEye,uTh,uWg,uTk,uDk,uGo;uniform vec3 uBody,uAcc,uHot;')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat kd=floor(vG.w*8.5+.5);{/* fantasma: le punte delle ali (e tutto il corpo quando muore, uGo) svaniscono a retino */vec2 gq=mod(floor(gl_FragCoord.xy),2.);float gb=(gq.x<.5?(gq.y<.5?.12:.62):(gq.y<.5?.87:.37));if(max(kd>2.5&&kd<3.5?vG.z*.8:0.,uGo)>gb)discard;}float lm=dot(vColor,vec3(.36,.4,.24));if(kd>.5&&kd<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,uBody*(lm*4.6+.12),uTk);else diffuseColor.rgb*=uDk;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float ph=fract(uB-vG.y*1.15),pw=pow(1.-ph,4.)+.6*pow(max(0.,1.-abs(ph-.22)*7.),2.);vec3 q;'+
    'if(kd<3.5){if(kd>2.5)q=vColor*uAcc*uWg*vG.x*3.2+vColor*.18;else q=vColor*uDk*vec3(.12,.12,.2)+uAcc*vG.x*(.3+.75*pw*uG)*(.35+lm);}'+
    'else if(kd<4.5)q=uAcc*(.45+.95*vG.x)*(.7+1.*pw*uG)+uHot*smoothstep(.7,1.,vG.x)*(.4+1.1*pw*uG)+uAcc*vG.x*.7*(1.-smoothstep(.04,.13,vG.y));'+
    'else if(kd<5.5)q=uHot*uEye*1.7+uAcc*uEye*.4;'+
    'else if(kd<6.5)q=vColor*.35+uAcc*uTh*1.5+uHot*uTh*uTh*.9;else q=vec3(0.);totalEmissiveRadiance+=q;}')};
 m.customProgramCacheKey=()=>'deriva';return m}
const CDV=[0,1,2,3,4,5,6,7].map(()=>new THREE.Vector3()),CDQ=[0,1,2,3].map(()=>new THREE.Quaternion()),CDM4=[0,1,2,3].map(()=>new THREE.Matrix4()),CDE=new THREE.Euler();
const CDW=[.05,.3,.3,.2,.1],CDX=[.1,.5,.55,.35,.2],CDS1=[.3,.16,.05,-.05],CDF1=[.95,.6,.28,.02],CDS2=[.12,.08,.04,0],CDF2=[.4,.28,.12,0],CDHD=[[0,0,0,0,0],[0,0,0,0,0]];/* lingua, dita delle ali aperte/chiuse, mani: costanti */
const cdA0=()=>({lean:0,sway:0,twist:0,nx:0,ny:0,nz:0,wv:1,hx:0,hy:0,hz:0,rib:0,ext:0,lash:.12,wl:0,ws:0,wf:0,sp:0,tw:0,fa:.07,fr:1.5,th:0,ey:1,ey0:1,ey1:1,gl:1,hb:0,dep:0,fl:0,df:1,sk:0,bt:1.2,tuck:0,hang:1,h:[{x:0,y:0,z:0,p:0,c:0},{x:0,y:0,z:0,p:0,c:0}]});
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
 r.eyH=r.eyes.map(e=>{const h=esHalo(e,0xcfc8ff,.5,.95,.95,.95,0,0,.25,0);delete e.userData.sgl;h.userData.i=0;SG.ext.push(h);return h});
 r.coreH=esHalo(r.core,0x7a6cff,.5,2.8,2.8,2.8,0,0,.5,0);delete r.core.userData.sgl;r.coreH.userData.i=.2;SG.ext.push(r.coreH);
 r.thH=esHalo(r.head,0x9a8cff,.5,2.4,2.4,2.4,0,-.3,1.1,0);delete r.head.userData.sgl;r.thH.userData.i=0;SG.ext.push(r.thH);
 r.A=cdA0();r.bph=0;r.fph=0;
 /* segni delle varianti: corna di brace sul cranio, spine accese sul dorso */
 const k=1/CDS;r.head.add(r.xHorn);r.xHorn.scale.setScalar(k*.8);r.xHorn.position.set(.05,-BSAN[3].top*k*.8+.9,.7);
 r.core.parent.add(r.xSpk);r.xSpk.scale.setScalar(k*.8);r.xSpk.position.set(0,-BSAN[3].top*k*.8+2.2,-1.1);r.xSpk.rotation.set(0,0,0);
 cdPose(r,0,1,r.A)}
/* braccio k: mano su un punto del modello (riposo + A.h), gomito in fuori come a riposo */
function cdArm(r,a,h,A){const [T,n,p,E,F]=CDV,[qa,qf,qw,qc]=CDQ,D=A.dep/CDS,ch=r.B.ch;
 a.a.position.copy(a.S);const sh=Math.max(0,(h.y<-3.4?-3.4:-.6)-(4.1-D))*(1-A.tuck);a.a.position.y+=sh;/* bracci che sfondano la lava mentre il corpo e' ancora sotto: le spalle salgono (non si vedono) */
 T.set(a.W.x+h.x,a.W.y+h.y+D,a.W.z+h.z).applyMatrix4(CDM4[3]);
 if(A.tuck>0){p.set(a.s*2.1,-.4,1.2);T.lerp(p,A.tuck)}
 T.sub(a.a.position);let L=T.length();const L1=a.L1,L2=a.L2,mx=L1+L2-.02,mn=Math.abs(L1-L2)+.05;if(L>mx||L<mn){const q=clamp(L,mn,mx);T.multiplyScalar(q/Math.max(1e-4,L));L=q}
 n.copy(T).multiplyScalar(1/L);p.copy(a.el);p.x+=a.s*.25;p.addScaledVector(n,-p.dot(n)).normalize();
 const x=(L1*L1-L2*L2+L*L)/(2*L),y=Math.sqrt(Math.max(0,L1*L1-x*x));E.copy(n).multiplyScalar(x).addScaledVector(p,y);F.copy(T).sub(E).normalize();E.normalize();
 qa.setFromUnitVectors(a.u,E);a.a.quaternion.copy(qa);qf.setFromUnitVectors(a.fn,F);a.f.quaternion.copy(qa).invert().multiply(qf);
 CDE.set(h.p,0,0);qw.setFromEuler(CDE);qc.copy(r.B.sp.quaternion).multiply(ch.quaternion).multiply(qf).invert();a.h.quaternion.copy(qc).multiply(qw);
 for(let k=0;k<4;k++)a.c[k].rotation.x=h.c+(h.t?h.t*Math.max(0,Math.sin(r.t*9-k*1.1)):0)}
function cdPose(r,t,dt,A){const B=r.B,u=r.cdm.userData.u,sk=A.sk;r.t=t;r.bph+=dt*A.bt;r.fph+=dt*A.fr;const br=Math.sin(t*1.5),j=sk?Math.sin(t*61)*sk:0,j2=sk?Math.sin(t*47+1)*sk:0;
 if(!A.fly){/* la corrente: lo porta di lato, lo gira e lo inclina senza mai farlo smettere di galleggiare */const f=A.fl,d=f*A.df;r.tor.position.set(Math.sin(t*.43)*.55*d,CDY-A.dep+f*(.62+.16*Math.sin(t*1.1)),Math.sin(t*.31)*.35*d);r.tor.rotation.set(.1*Math.sin(t*.53)*d,(.4*Math.sin(t*.27)+.24*Math.sin(t*.61+1))*d,.17*Math.sin(t*.39+2)*d)}
 for(let i=0;i<6;i++){/* rottami: si staccano, vanno con la corrente e tornano da capo */const b=B['z'+i],u=(t*.075+i*.167)%1,s=Math.sin(u*Math.PI)*A.fl*(1-u*.4),sd=i&1?1:-1;b.position.set(sd*(1.3+u*4.6)+Math.sin(t*.5+i)*.3,2.2+(i*37%5)*.75+u*1.3,(i%3-1)*1.1+.6);b.rotation.set(t*.5+i,t*.37+i*2,t*.21);b.scale.setScalar(Math.max(.001,s))}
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
 u.uT.value=t%1000;u.uFl.value=.1+Math.min(.22,A.fa*.5+A.sk*.12);u.uB.value=r.bph%64;u.uG.value=A.gl*(.75+A.rib*.6)+A.hb;u.uEye.value=Math.min(1.25,A.ey);u.uTh.value=A.th;u.uWg.value=.22+A.sp*.3+A.th*.25+A.gl*.05;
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
 const aim=clamp(Math.atan2(R.x-e.x,-e.z)*.9,-.6,.6);
 let lean=.03,nx=.1+b.twx*.5,ny=aim*.35+b.twy*.5,nz=b.twz*.3,hx=.12+b.twx,hy=aim*.65,hz=b.twz*.7,rib=0,ext=0,lash=.12,wl=p2?.3:.16,ws=.02,wf=0,sp=p2?.6:.35,fa=p2?.11:.07,fr=p2?2.3:1.5,th=p2?.18:0,ey=p2?1.25:.9,sk=0,wv=1,Rn=6,Rw=5,Rb=6;
 const hd=CDHD;hd[0].fill(0);hd[1].fill(0);
 if(at==='gaze'&&(tl||rc&&rt<.55)){/* si abbassa come un cobra, ali chiuse, le orbite si accendono; dopo i raggi il contraccolpo */
  if(tl){const lk=c>.75;lean=.16;nx=.42;hx=-.34;ny=aim*.4;hy=aim*.75;nz=0;hz=0;wf=.75;sp=0;ws=.3;wl=-.06;ey=1+c*.9;sk=lk?.5:c*.2;wv=.2;Rn=9}else{lean=-.05;nx=-.12;hx=-.18;nz=hz=0;ey=1.7;sk=.4;wf=.3;Rn=16}}
 else if(at==='scream'&&(tl||rc&&b.tt>.4)){/* si inarca e aspira, le costole si gonfiano; poi spalanca il cranio senza mascella e frusta la lingua */
  if(tl){lean=-.2*c;nx=-.55*c;hx=.35*c;nz=hz=0;ny=hy=aim*.4;rib=.45*c;wf=.5*c;ws=.25*c;wl=.12;sp=0;th=c*.8;ext=-.2;Rn=7}
  else{lean=.14;nx=.2;hx=-.62;nz=hz=0;ny=hy=aim*.3;sp=1;wl=.32;ws=-.15;wf=0;fa=.16;fr=9;th=1;ext=1;lash=.5;sk=1;ey=1.4;rib=.25;Rn=18;Rw=11;Rb=14}}
 else if(at==='heart'&&(tl||rc&&b.tt>.3)){/* offre il petto: costole come porte, braccia larghe */
  const k=tl?c:1;lean=-.16*k;nx=-.2*k;hx=.25*k;rib=k;sp=.8*k;wl=.2*k;wf=0;ws=-.1*k;fa=.05;th=.3*k;for(let i=0;i<2;i++){hd[i][0]=(i?1:-1)*.9*k;hd[i][2]=-.3*k;hd[i][4]=-.25*k}Rb=8}
 else if(at==='lanes'&&(tl||rc&&b.tt>.25)){/* leva le braccia e le abbatte; nella carica laterale si trascina di colpo */
  if(tl){const k=E.outC(c);lean=-.2*k;nx=-.15*k;hx=.2*k;wl=.45*k;sp=.5*k;wf=0;ws=.15*k;for(let i=0;i<2;i++){hd[i][0]=(i?1:-1)*1.25*k;hd[i][1]=(b.sweep&&i?2.6:4.6)*k;hd[i][2]=.25*k;hd[i][3]=-1*k;hd[i][4]=-.45*k}sk=c>.8?.4:0;Rb=10}
  else{lean=.26;nx=.3;hx=-.35;wl=-.28;sp=.2;fa=.12;ext=.4;lash=.3;Rn=20;Rb=26;Rw=14;for(let i=0;i<2;i++){hd[i][2]=.9;if(b.sweep)hd[i][1]=1.6*Math.max(0,Math.sin(rt*Math.PI/.2+i*Math.PI))}
   if(!b.slm){b.slm=1;for(let i=0;i<2;i++){const w=r.ar[i].h.matrixWorld.elements;cdDust(w[12],w[14]+1,SV.fx?6:3)}}}}
 else if((at==='volley'||at==='nova')&&(tl||rc)){/* collo a S, poi sputa: ogni raffica (e.pu) e' uno scatto in avanti */const nv=at==='nova';
  if(tl){nx=-.45*c;hx=.3*c;lean=-.1*c;th=c;ey=1+.3*c;wl=.1+.25*c;sp=nv?c:.3;wf=0}else{const k=Math.min(1,e.pu*1.3);nx=-.2+.65*k;hx=.15-.6*k;lean=-.05+.2*k;th=.35+.65*k;ext=.5*k;lash=.3;wl=.25-.3*k;sp=nv?1:.3;wf=0;rib=nv?.5:0;Rn=24;Rb=18;Rw=14}}
 else if(at==='summon'&&(tl||rc&&rt<1)){/* due gran colpi d'ala che attizzano la lava */
  if(tl){wl=.75*c;ws=.1;sp=.6*c;wf=0;lean=-.12*c;nx=-.2*c;hx=-.2*c;th=.4*c}else{const q=Math.sin(rt*Math.PI*2-.4);wl=.2-q*.6;A.tw=damp(A.tw,q*.12,12,dt);sp=.9;wf=0;lean=.05+.08*q;fa=.02;hx=-.35;ext=.3;Rw=16;if(rt<dt*1.5||rt>=.5&&rt-dt<.5){SND.ar('cdFlap',e.x);cdDust(e.x,e.z+2,SV.fx?10:5,1.6)}}}
 else if(at==='file'&&(tl||rc)){/* martella il suolo con una mano alla volta, a tempo con le file di massi */const N=cycle<2?3:4,u=rc?((N*.85+.4)-b.tt)/.85:0,k=tl?c:0,i=Math.floor(u)%2,v=u-Math.floor(u);
  lean=.05;hx=-.1;sp=.3;wf=0;wl=.2;if(tl){hd[0][1]=3.4*k;hd[0][3]=-.8*k}else if(u<N){const o=1-i,up=E.outC(sat((v-.3)/.6));hd[o][1]=3.4*up;hd[o][3]=-.8*up;lean=.05+.16*(1-sat(v*4));A.sway=damp(A.sway,(i?.07:-.07),10,dt);Rb=22}}
 else if(id){/* a riposo: ogni tanto si tira avanti, una mano per volta, o tamburella con gli artigli */
  b.crT=(b.crT==null?1.2:b.crT)-dt;if(b.crT<=0){b.crT=rnd(1.8,3);b.crK=1-(b.crK||0);b.crU=0;b.crM=Math.random()<.6}
  if(b.crU!=null){b.crU+=dt/(b.crM?.75:1);const v=b.crU,i=b.crK;if(v>=1)b.crU=null;else if(b.crM){hd[i][1]=1.1*Math.sin(Math.PI*Math.min(1,v*1.25))*(v<.8?1:0);hd[i][2]=.9*Math.sin(Math.PI*v);hd[i][3]=-.5*Math.sin(Math.PI*v);lean=.03+.1*v;A.sway=damp(A.sway,(i?-.05:.05),5,dt);if(v>.78&&!b.crH){b.crH=1;const w=r.ar[i].h.matrixWorld.elements;cdDust(w[12],w[14]+.8,3,.7);SND.ar('cdClaw',e.x)}}else H[i].t=.35*Math.sin(Math.PI*v)}else{b.crH=0;H[0].t=H[1].t=0}}
 if(!id)H[0].t=H[1].t=0;if(tl)b.slm=0;
 cdT(A,'fl',1,1.4,dt);cdT(A,'df',tl||rc&&rt<.5?.18:1,tl?4:1.2,dt);A.sway=damp(A.sway,-e.x*.02,2,dt);cdT(A,'lean',lean,Rb,dt);cdT(A,'nx',nx,Rn,dt);cdT(A,'ny',ny,Rn,dt);cdT(A,'nz',nz,Rn,dt);cdT(A,'hx',hx,Rn*1.2,dt);cdT(A,'hy',hy,Rn,dt);cdT(A,'hz',hz,Rn,dt);cdT(A,'rib',rib,7,dt);cdT(A,'ext',ext,12,dt);cdT(A,'lash',lash,8,dt);
 cdT(A,'wl',wl,Rw,dt);cdT(A,'ws',ws,Rw,dt);cdT(A,'wf',wf,Rw,dt);cdT(A,'sp',sp,Rw,dt);cdT(A,'tw',0,4,dt);cdT(A,'fa',fa,6,dt);cdT(A,'fr',fr,6,dt);cdT(A,'th',th,14,dt);cdT(A,'ey',ey,14,dt);cdT(A,'sk',sk,16,dt);cdT(A,'wv',wv,6,dt);cdT(A,'dep',0,6,dt);cdT(A,'tuck',0,6,dt);
 A.ey0=A.ey1=1;A.gl=p2?1.25:1;A.bt=p2?1.7:1.15;b.hbt=Math.max(0,(b.hbt||0)-dt*3.2);A.hb=b.hbt;
 for(let i=0;i<2;i++){const h=H[i],q=hd[i];h.x=damp(h.x,q[0],Rb,dt);h.y=damp(h.y,q[1],Rb,dt);h.z=damp(h.z,q[2],Rb,dt);h.p=damp(h.p,q[3],Rb,dt);h.c=damp(h.c,q[4],Rb,dt)}
 cdPose(r,t,dt,A);
 /* mira: dalle due orbite partono linee sottili che seguono il rover e si bloccano nell'ultimo quarto */
 if(at==='gaze'&&tl){b.gzT=(b.gzT||0)-dt;if(b.gzT<=0){b.gzT=.05;const lk=c>.75;if(!lk)b.gzX=damp(b.gzX==null?R.x:b.gzX,R.x,10,.05);for(const o of r.eyes){const w=o.matrixWorld.elements;SG.beam(w[12],w[13],w[14],b.gzX,.4,.4,0xff2a2a,lk?.13:.05,.07,lk?1.3:.8)}}}
 cdFx(e,dt,p2,tl&&(at==='scream'||at==='heart')?c:0)}
/* braci dal pozzo, gocce di magma da artigli, ali e lingua, sbuffi dalle narici, scintille aspirate verso la gola */
function cdFx(e,dt,p2,suck){const r=e.r,b=e.bs,k=SV.fx?1:.45,hot=b.imp?0xb0001a:0xd8d2ff,V=CDV[6];
 if(Math.random()<dt*6*k){const a=rnd(0,6.28),q=rnd(.5,2.6);SG.add({x:e.x+Math.cos(a)*q,y:.3,z:e.z+Math.sin(a)*q,vx:rnd(-.3,.3),vy:rnd(1.2,2.6),vz:rnd(-.2,.2),g:-.4,life:rnd(1,1.8),s0:rnd(.05,.09),s1:0,c:CC(hot),k:1,scroll:0})}
 if(Math.random()<dt*(p2?7:4)*k){const j=Math.random()*8|0,o=j<4?r.wg[j&1].e[j>>1]:j<7?r.ar[j&1].h:r.tg[4];cdPt(o,j<4?(j&1?1:-1)*.9:0,j<4?-1.4:-.5,j<4?-.8:.6,V);SG.add({x:V.x,y:V.y,z:V.z,vx:0,vy:-.2,vz:0,g:7,life:Math.min(.9,Math.sqrt(Math.max(.05,V.y)/3.5)),s0:.08,s1:.04,c:CC(hot),k:1.1,scroll:0})}
 /* il vento nero: strisce scure che attraversano il boss */if(Math.random()<dt*9*k){const w=Math.sin(e.t*.27)>=0?1:-1;fx.smoke(e.x-w*rnd(2,5),rnd(.8,6),e.z+rnd(-1.5,1.5),0x0a0814,1,rnd(.35,.7),{vx:w*rnd(5,9),vy:rnd(-.2,.5),life:rnd(.6,1),scroll:0})}
 b.nsT=(b.nsT||1.5)-dt;if(b.nsT<=0){b.nsT=p2?rnd(1,1.6):rnd(1.8,3);for(let i=0;i<2;i++){cdPt(r.head,i?.8:-.8,.1,-.2,V);fx.smoke(V.x,V.y,V.z,0x14122a,2,.45,{vx:(i?1:-1)*rnd(.6,1.2),vy:rnd(-.1,.4),vz:rnd(-1,0),life:.7,scroll:0});for(let n=0;n<(p2?5:3)*k;n++)SG.add({x:V.x,y:V.y,z:V.z,vx:(i?1:-1)*rnd(.4,1.4),vy:rnd(-.4,.5),vz:rnd(1.5,3),g:-1,drag:1.5,life:rnd(.4,.8),s0:.07,s1:0,c:CC(hot),k:1.1,scroll:0})}}
 if(suck>0&&Math.random()<dt*46*k){const o=b.atk==='heart'?r.core:r.head;cdPt(o,0,o===r.head?-.2:0,o===r.head?.9:0,V);const a=rnd(0,6.28),q=rnd(2,3.4),dx=Math.cos(a)*q,dy=Math.sin(a)*q;SG.add({x:V.x+dx,y:Math.max(.2,V.y+dy),z:V.z+1.5,vx:-dx/.34,vy:-dy/.34,vz:-4.4,life:.34,s0:.07,s1:.02,c:CC(hot),k:1.1,scroll:0})}}
/* ---------- ingresso: pose comandate da dsIntro (b.idep profondita', b.ihy mani, b.ihang testa che penzola, b.iwf ali chiuse, b.isc grido, b.eyN occhi) ---------- */
function cdIntroPose(e,dt){const b=e.bs,r=e.r,A=r.A,t=e.t,hg=b.ihang,s=b.isc,H=A.h;
 A.dep=b.idep;A.fly=0;A.fl=damp(A.fl,b.idep>0||hg?0:.6,2,dt);A.df=.4;r.cdm.userData.u.uGo.value=0;A.tuck=0;A.lean=.1*hg-.05*s;A.sway=b.isw||0;A.twist=0;A.nx=.75*hg+.1*s;A.ny=0;A.nz=.4*hg;A.wv=.4;A.hx=.6*hg+b.ihx-.62*s;A.hz=.45*hg+b.itz;A.hy=hg?0:clamp(Math.atan2(R.x-e.x,-e.z)*.8,-.5,.5)*(1-s);
 A.rib=b.irib;A.ext=s;A.lash=.1+.4*s;A.wf=b.iwf;A.sp=b.isp;A.wl=-.12*b.iwf+.34*b.isp;A.ws=.45*b.iwf-.15*b.isp;A.tw=0;A.fa=.02+.12*s;A.fr=s>.3?9:1.5;A.th=s;A.sk=s+(b.ijt||0);A.hb=b.ihb;A.gl=.6+.6*s;A.bt=.6+s;A.hang=1;
 A.ey=1+.4*s;A.ey0=b.iey[0];A.ey1=b.iey[1];
 for(let i=0;i<2;i++){const y=b.ihy[i],k=sat(y/3);H[i].x=(i?-1:1)*.35*k;H[i].y=y;H[i].z=-1.5*k-(y<0?1.5:0);H[i].p=-1.1*k;H[i].c=(b.icl||0)-.4*k;H[i].t=b.itp||0}
 cdPose(r,t,dt,A)}
/* ---------- attacco unico: tuffo nel pozzo, poi il volo ad arco sopra la strada (guidati da sgDrago: b.dv tuffo 0..1, b.fv volo 0..1 o null, b.ls verso) ---------- */
function cdTail(r){if(!r.tail){const g=fhGeometry('cd_tail2',a=>{a('box',0x2e2a52,0,-.38,0,.95,.6,.3);a('box',0x7f78b4,0,-.38,.18,.7,.12,.1);for(const s of[-1,1])a('box',0x14122a,s*.4,-.38,0,.2,.95,.42);a.G=1;a('box',0x8f86e0,0,-.8,0,.4,.1,.12);a.G=0});const cm=MC.dvV||(MC.dvV=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.8,opacity:.25})),cg=MC.dvG||(MC.dvG=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,opacity:.25}));
  let p=null;r.tl=[];for(let i=0;i<8;i++){const q=new THREE.Group();q.position.set(0,i?-.86:-.1,i?0:-.45);q.scale.setScalar(i?.9:1.15);q.add(new THREE.Mesh(g,cm),new THREE.Mesh(g.userData.glow,cg));if(p)p.add(q);else r.tail=q;r.tl.push(q);p=q}}return r.tail}
function cdFirma(e,dt){const b=e.bs,r=e.r,A=r.A,t=e.t,H=A.h,F=b.fv,T0=r.tor;
 for(let i=0;i<2;i++){H[i].t=0;H[i].c=damp(H[i].c,0,8,dt)}A.hb=0;A.bt=2.2;A.gl=1.3;A.ey0=A.ey1=1;cdT(A,'ey',1.4,8,dt);A.rib=damp(A.rib,0,6,dt);A.sway=damp(A.sway,0,6,dt);
 if(F!=null){/* volo: corpo disteso, ali che battono, la spina spezzata che gocciola magma dietro */
  if(!A.fly){A.fly=1;T0.add(cdTail(r))}const L=b.ls,a=Math.PI*F,gs=r.g.scale.x,W=CDV[7],q=T0.quaternion;
  CDE.set(1.02-Math.cos(a)*.62,L*1.12,-L*.3*Math.cos(a),'YXZ');q.setFromEuler(CDE);CDE.order='XYZ';
  W.set(0,3.4*CDS,0).applyQuaternion(q);T0.position.set((-L*Math.cos(a)*14-e.x)/gs-W.x,(Math.sin(a)*8.6-1.6)/gs-W.y,(-12.5+Math.sin(a)*1.5-e.z)/gs-W.z);
  A.dep=0;A.tuck=1;A.lean=0;A.nx=-.5;A.hx=-.42;A.ny=-L*.25;A.hy=-L*.45;A.nz=A.hz=0;A.wv=1.2;A.wf=0;A.sp=1;A.wl=.12;A.ws=-.1;A.fa=.5;A.fr=8.5;A.ext=.8;A.lash=.3;A.hang=.2;A.th=1;A.sk=.15;
  for(let i=0;i<8;i++)r.tl[i].rotation.set(.16+Math.sin(t*6-i*.7)*.09,0,Math.sin(t*4.3-i*.6)*.1)}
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
function cdDie(e){cdLand(e.r);e.r.pit.visible=false;CD.fall={m:e.m,r:e.r,t:0,x:e.x,z:e.z,tm:e.t,imp:e.bs.imp,s:0,d:e.x>0?-1:1}}
function cdFall(dt){const F=CD.fall;if(!F)return;const m=F.m,r=F.r,A=r.A,H=A.h;F.t+=dt;const t=F.t,T2=2.6,u=t/T2;if(u>=1){cdFallEnd();return}
 if(m.parent!==scene)scene.add(m);m.visible=true;m.scale.setScalar(1);const k=sat((t-.35)/.8),w=u*u;m.position.set(F.x+F.d*w*7,w*4.5,F.z-w*3);m.rotation.set(0,F.d*w*1.4,-F.d*w*.7);F.tm+=dt;r.cdm.emissive.setRGB(0,0,0);r.cdm.userData.u.uGo.value=sat((u-.35)/.6);
 A.sk=(1-k)*1.1;A.fl=1;A.df=1;cdT(A,'lean',-.15+.4*k,4,dt);cdT(A,'nx',1.1*k,4,dt);cdT(A,'hx',.6*k,4,dt);cdT(A,'hz',.5*k,3,dt);cdT(A,'nz',.3*k,3,dt);cdT(A,'ny',0,8,dt);cdT(A,'hy',0,8,dt);cdT(A,'rib',.7,3,dt);cdT(A,'sp',.5*(1-k),4,dt);cdT(A,'wl',-.5*k,3,dt);cdT(A,'wf',.55*k,3,dt);cdT(A,'ext',.2,4,dt);A.lash=.2;
 A.hb=0;A.gl=1.2*(1-k);A.th=0;A.ey=Math.max(0,1.3*(1-sat((t-.7)/1.1))*(Math.random()<.35?.2:1));A.fa=.05;A.bt=.4;A.dep=0;for(let i=0;i<2;i++){H[i].y=damp(H[i].y,-.4,2,dt);H[i].z=damp(H[i].z,-.8,2,dt);H[i].c=damp(H[i].c,.4,2,dt);H[i].t=0}
 cdPose(r,F.tm,dt,A);if(!F.s){F.s=1;SND.ar('dsPull',F.x,1);fx.ring(F.x,.08,F.z,F.imp?0x8a0010:0xd8d2ff,8,.9)}
 if(Math.random()<dt*34){const V=cdPt(r.core,rnd(-3,3),rnd(-2,3),rnd(-1,1),CDV[6]);SG.add({x:V.x,y:Math.max(.2,V.y),z:V.z,vx:F.d*rnd(1,4),vy:rnd(.5,2),vz:rnd(-1,1),g:-.6,life:rnd(.7,1.3),s0:.1,s1:0,c:CC(F.imp?0xb0001a:0xd8d2ff),k:1,scroll:0})}}
function cdFallEnd(){const F=CD.fall;if(!F)return;CD.fall=null;if(F.m.parent===scene)scene.remove(F.m);F.m.visible=false;F.m.scale.setScalar(1);F.m.rotation.set(0,0,0);F.r.cdm.userData.u.uGo.value=0;F.r.pit.visible=true;Object.assign(F.r.A,cdA0())}
/* animazione del boss nel ciclo di gioco (chiamata da bsAnim) */
function cdAnim(e,dt){const b=e.bs;if(b.st==='enter')cdIntroPose(e,dt);else if(b.st==='firma')cdFirma(e,dt);else cdFight(e,dt)}
