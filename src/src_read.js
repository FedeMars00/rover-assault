//@@DATA
/* LEGGIBILITA' (5.6.0, richiesta utente: "massimo focus su leggibilita'"). Regole, valgono per ogni cosa nuova:
   1. ROSSO A TERRA = QUI ARRIVA IL DANNO, e basta. Un nemico ha l'anello solo se sta per venirti addosso; un colpo segna dove cade, non dove passa.
   2. Ogni colpo nemico dice da dove viene: chi spara diventa rosso mentre carica e una riga tratteggiata corre dal nemico al punto d'arrivo.
   3. I colpi nemici sono una famiglia sola: corpo rosso, cuore chiaro, contorno nero, uguali su tutti i pianeti. L'anello colorato dice l'effetto.
   4. Chi ti ha colpito si vede: riga chiara da lui a te e il nemico lampeggia.
   5. Gli stati si vedono sul rover, non si scrivono. Un messaggio alla volta. */
//@@CODE
const RD={im:null,n:0,src:null,ht:0,hx:0,hz:0,he:null,q:[],now:0,mt:0,mp:0,bn:0,db:0,pt:0,ch:null,rl:0,ck:'',zt:0,xn:0,xs:new Float32Array(16)};
const RDR=new THREE.Color(0xff2a2a),RDW=new THREE.Color(0xfff1dc),RDD=new THREE.Color(0x8a0d18),RDO=new THREE.Object3D();
/* ---- righe a terra: trattini piatti in una sola InstancedMesh ---- */
function rdDash(x,z,ry,w,l,c){if(RD.n>=150)return;RDO.position.set(x,.055,z);RDO.rotation.set(0,ry,0);RDO.scale.set(w,1,l);RDO.updateMatrix();RD.im.setMatrixAt(RD.n,RDO.matrix);RD.im.setColorAt(RD.n++,c)}
function rdLine(x0,z0,x1,z1,w,c,gap,ph){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz);if(L<.3)return;const ry=Math.atan2(dx,dz),l=gap*.55;for(let d=ph%gap;d<L;d+=gap){const a=Math.min(l,L-d);if(a<.08)break;const u=(d+a/2)/L;rdDash(x0+dx*u,z0+dz*u,ry,w,a,c)}}
function rdBegin(){RD.n=RD.xn=0;if(!RD.im){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);RD.im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:0xffffff,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4}),150);RD.im.frustumCulled=false;RD.im.renderOrder=3;RD.im.setColorAt(0,RDR);scene.add(RD.im)}}
function rdEnd(){RD.im.count=RD.n;RD.im.visible=RD.n>0;if(RD.n){RD.im.instanceMatrix.needsUpdate=true;RD.im.instanceColor.needsUpdate=true}}
/* dove attraversa la linea del rover, e quando */
function rdShot(s,many){const f=s.def,z=s.z,vz=s.vz+(s.ex&&!f?S*.3:0);if(z<-36||z>-.5||!(vz>1))return;const t=-z/vz,hw=f&&f.hw||.6;let x=s.x+s.vx*t,b=0;
 if(s.type==='rifrazione'){const W=XMAX+.35;if(Math.abs(x)>W&&s.b<2){x=Math.sign(x)*W*2-x;b=1}}else if(s.type==='gravita')x=s.x+clamp(R.x-s.x,-1.1*t,1.1*t);else if(s.lx!=null)x=s.lx;
 if(Math.abs(x)>XMAX+.6)return;/* raffiche sullo stesso punto: una riga e un anello soli */for(let i=0;i<RD.xn;i++)if(Math.abs(RD.xs[i]-x)<.45)return;if(RD.xn<16)RD.xs[RD.xn++]=x;if(t<1.2)ring(x,0,hw*(.4+.6*(1-t/1.2)),0xff2a2a,.05);
 if(!many){if(b){const W=Math.sign(s.vx)*(XMAX+.35),tb=(W-s.x)/s.vx;rdLine(s.x,z+.3,W,z+vz*tb,.14,RDR,1.1,T*7);rdLine(W,z+vz*tb,x,-.3,.14,RDR,1.1,T*7)}else rdLine(s.x,z+.3,x,-.3,.14,RDR,1.1,T*7)}}
function rdPass(){rdBegin();if(state==='play'&&!dying){
  let n=0;for(const s of eshots)if(!s.lob)n++;for(const s of eshots){const f=s.def;
   if(f&&s.lob){const u=Math.min(1,s.t/s.T),h=f.hw||.9;ring(s.tx,s.tz,h,0xff2a2a,.05);ring(s.tx,s.tz,Math.max(.12,h*.86*u),0xff2a2a,.05);if(n+EZ.length<14&&u<.55)rdLine(s.x,s.z+.3,s.tx,s.tz-.4,.1,RDD,1.1,T*7);continue}
   if(f&&f.rg&&s.type!=='aurora'){if(s.z>-30&&s.z<2)f.rg(s);continue}rdShot(s,n>8)}
  let c=0;for(const e of enemies){if(!(e.chg>.02)||e.dead||e.d.boss||e.d.fo||e.d.mid||e.d.nuc||e.frT>0||c>4)continue;c++;const u=E.outC(Math.min(1,e.chg*1.15)),z0=e.z+(e.d.r||.5);rdLine(e.x,z0,lerp(e.x,R.x,u),lerp(z0,-.4,u),.09,RDD,1.1,0)}
  if(RD.ht>0){const e=RD.he;if(e&&!e.dead){RD.hx=e.x;RD.hz=e.z}if(RD.hz<-.8){rdLine(RD.hx,RD.hz,R.x,-.5,.2,RDW,.9,T*16);ring(RD.hx,RD.hz,(e&&e.d.r||.5)*1.6,0xfff1dc)}}}
 rdEnd()}
/* ---- chi spara: il nemico piu' vicino al punto di partenza del colpo ---- */
function rdSrc(s){let b=null,bd=2.6;for(const e of enemies){if(e.dead||e.d.crate)continue;const d=Math.hypot(e.x-s.x,e.z-s.z);if(d<bd){bd=d;b=e}}s.se=b;s.ox=s.x;s.oz=s.z}
function rdHurt(){const s=RD.src;RD.src=null;if(!s||s.ox==null||s.se&&s.se.d.boss)return;/* contro il boss si sa gia' chi e' */RD.he=s.se;RD.hx=s.ox;RD.hz=s.oz;RD.ht=.5;if(s.se&&!s.se.dead){s.se.hm=.5;s.se.pu=1.2}}
function rdTint(e,b){if(e.hm>0){const k=Math.sin(e.hm*38)>0?1:.35;b.setRGB(.95*k,.1*k,.06*k);return true}if(e.chg>.02&&!e.d.boss&&!e.d.fo&&!e.d.mid){const k=.25+.6*e.chg*(Math.sin(e.chg*26)>-.2?1:.45);b.setRGB(k,.02,.03);return true}return false}
/* ---- colpi nemici: guscio di contorno. Nero per i colpi standard (corpo gia' rosso), rosso per quelli propri dei boss ---- */
const RDH=c=>MC['rh'+c]||(MC['rh'+c]=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide}));
function rdHull(g,c,w){const L=[];g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||o.geometry===GEO.tor||o.geometry===GEO.erim)return;const m=o.material;if(!m||m.transparent||m.side===THREE.BackSide)return;const s=o.scale;L.push([s.x*s.y*s.z,o])});L.sort((a,b)=>b[0]-a[0]);
 for(const[v,o]of L.slice(0,3)){const s=o.scale;if(Math.max(s.x,s.y,s.z)>2.4||v<L[0][0]*.12)continue;const h=new THREE.Mesh(o.geometry,RDH(c));h.position.copy(o.position);h.rotation.copy(o.rotation);h.scale.set(s.x+w,s.y+w,s.z+w);o.parent.add(h)}return g}
/* COLPI NEMICI CHE SOMIGLIANO A CHI LI LANCIA (7.2.0, richiesta utente): prima erano tutti energia rossa. Ognuno e' un pezzo della creatura, coi suoi colori;
   il pericolo si riconosce dal contorno rosso acceso, dall'alone rosso e dal cuore chiaro, uguali per tutti. Il davanti e' +z. md = come si muove (esEnergyAnim) */
const ESB={
 /* Scarabeo macigno: un pezzo del suo macigno */bullone(q){q('dode',0x8e562e,.66,.6,.74,0,0,0);q('dode',0x6c3e20,.42,.4,.44,.2,.14,-.24);q('dode',0xb07a48,.34,.3,.34,-.2,-.1,.24);q('ico',0xffb000,.26,.26,.26,0,.06,.3);return['x',9]},
 /* Scorpione sepolto: il pungiglione */tracciante(q){q('cone',0xffe9a0,.2,.8,.2,0,0,.3,1.57);q('dode',0xb07a48,.3,.3,.36,0,0,-.2);q('dode',0x6c3e20,.22,.22,.26,0,.05,-.46);q('oct',0xfff1dc,.09,.09,.4,0,0,.56);return['z',0]},
 /* Formicaleone: palla di sabbia rovente */colata(q){q('dode',0xb07a48,.64,.62,.64,0,0,0);q('dode',0x8e562e,.4,.4,.4,.2,.16,-.14,.5,.6);q('ico',0xff7a1a,.52,.52,.52,-.08,-.06,.12,.6,.4);q('ico',0xffe9a0,.26,.26,.26,-.04,.04,.28);return['t',5]},
 /* Granchio dei ghiacciai: un cristallo del guscio */zanna(q){q('cone',0xeaf6ff,.34,.95,.34,0,0,.26,1.57);q('cone',0x9ff3ff,.2,.5,.2,.2,-.05,-.08,1.75);q('cone',0x9ff3ff,.2,.5,.2,-.2,-.05,-.08,1.75);q('cone',0x8fc4f4,.34,.36,.34,0,0,-.36,-1.57);return['z',0]},
 /* Stalagmite viva: tre punte che si dividono */fiocco(q){for(let i=0;i<3;i++){const a=i*2.094;q('cone',i?0x8fc4f4:0xeaf6ff,.28,.86,.28,Math.cos(a)*.24,Math.sin(a)*.24,.12,1.57);q('cone',0xeaf6ff,.16,.44,.16,Math.cos(a+1.05)*.34,Math.sin(a+1.05)*.34,-.12,1.57)}q('ico',0xff6ec7,.3,.3,.3,0,0,-.06);return['z',4]},
 scheggia(q){q('cone',0xeaf6ff,.22,.62,.22,0,0,.14,1.57);q('oct',0xff6ec7,.2,.2,.24,0,0,-.2);return['z',12]},
 /* Medusa di ghiaccio: cortina di ghiaccioli */aurora(q){for(let i=0;i<5;i++){const x=(i-2)*.58,h=1.7-Math.abs(i-2)*.22;q('cone',i&1?0x8fc4f4:0xeaf6ff,.44,h,.34,x,.04,0,Math.PI);q('cone',0xeaf6ff,.22,h*.6,.2,x+.28,.3,.05,Math.PI);q('ico',0xff6ec7,.2,.24,.17,x,h*.36,.1)}return['c',0]},
 /* Mascherone: una maschera piccola che rimbalza */seme(q){q('sph',0xc47a2a,.62,.74,.34,0,0,0);q('box',0xff3cac,.5,.08,.1,0,.24,.13);for(const s of[-1,1]){q('ico',0x140808,.17,.13,.1,s*.14,.08,.15);q('cone',0x8ad62a,.14,.34,.1,s*.22,.44,0).rotation.z=-s*.4}q('box',0x140808,.26,.1,.1,0,-.18,.14);q('box',0xfff1dc,.16,.05,.11,0,-.16,.15);return['w',3]},
 /* Totem litigioso: dardo dipinto con le penne */aculeo(q){q('cone',0xfff1dc,.14,.4,.14,0,0,.3,1.57);q('box',0x7a4a1a,.08,.08,.5,0,0,-.05);q('oct',0xff3cac,.34,.05,.3,0,0,-.28);q('oct',0xffe23a,.05,.34,.3,0,0,-.28);return['z',10]},
 /* Mongolfiera di zucca: zucca */bolla(q){for(let i=0;i<4;i++){const a=i*.785;q('sph',i&1?0xff8800:0xffa62a,.42,.6,.78,0,0,0,0,a)}q('box',0x4a6a30,.1,.2,.1,.02,.36,0).rotation.z=.3;for(const s of[-1,1])q('oct',0xfff07a,.16,.16,.1,s*.15,.08,.36);q('box',0xfff07a,.28,.07,.1,0,-.12,.36);return['t',4]},
 /* Carnivora: bocciolo coi denti */linfa(q){q('sph',0x5fae3a,.44,.44,.56,0,0,-.08);q('cone',0xff3cac,.42,.34,.42,0,0,.22,-1.57);for(let i=0;i<5;i++){const a=i*1.257;q('cone',0xfff1dc,.08,.2,.08,Math.cos(a)*.17,Math.sin(a)*.17,.42,1.57)}q('ico',0xffe23a,.16,.16,.16,0,0,.3);return['z',2]},
 /* Tartaruga di ossidiana: uno scudo rovente che rotola */masso(q){q('ico',0x2a2436,.96,.96,.96,0,0,0);q('dode',0xff6a00,.88,.88,.88,0,0,0,.5,.3);for(const[x,y,z]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const o=q('cyl6',0x5a5488,.46,.12,.46,x*.46,y*.46,z*.46);o.quaternion.setFromUnitVectors(ESV.set(0,1,0),ESW.set(x,y,z))}return['x',7]},
 /* Conetto rabbioso: un lapillo acceso */lapillo(q){q('dode',0x3a2a26,.58,.54,.58,0,0,0);q('ico',0xff6a00,.5,.5,.5,0,0,.06,.6,.4);q('ico',0xffd27a,.24,.24,.24,0,.04,.26);q('cone',0xff8a2a,.34,.6,.34,0,.42,-.1).rotation.x=-.3;return['w',5]},
 /* Bolla di magma: una goccia con la crosta */cenere(q){q('sph',0xff6a00,.58,.62,.58,0,0,0);q('ico',0xffd27a,.34,.36,.34,0,-.02,.18);for(let i=0;i<5;i++){const a=i*1.257;q('dode',0x3a2a26,.26,.2,.14,Math.cos(a)*.27,.12*(i&1?1:-1),Math.sin(a)*.27,0,1.57-a)}q('cone',0xff8a2a,.26,.4,.26,0,.42,0);return['w',4]},
 /* Bue vulcano: un masso strappato dal cratere */meteora(q){q('dode',0x3a2a26,1.3,1.2,1.3,0,0,0);q('ico',0xff6a00,1.18,1.12,1.18,0,0,0,.6,.4);q('dode',0x5a5488,.6,.5,.6,.46,.36,-.2);q('dode',0x5a5488,.5,.46,.5,-.5,-.2,.2);return['t',4]},
 /* Nautilo: una perla d'inchiostro nella sua spirale */gravita(q){q('tor',0x7a5ac8,1,1,1.8,0,0,0);q('tor',0xd8c4f8,.66,.66,1.5,.1,-.06,.06);q('sph',0x1e1238,.54,.54,.5,0,0,0);q('ico',0xa020ff,.3,.3,.3,-.06,.08,.24);return['z',3]},
 /* Anemone: l'aculeo */rifrazione(q){q('cone',0xff7ae0,.22,.9,.22,0,0,.24,1.57);q('cyl6',0xd8c4f8,.16,.4,.16,0,0,-.34,1.57);for(let i=0;i<3;i++){const a=i*2.094;q('cone',0xd8c4f8,.12,.36,.12,Math.cos(a)*.14,Math.sin(a)*.14,-.1,1.9)}q('ico',0xffffff,.14,.14,.2,0,0,.6);return['z',9]},
 /* Manta notturna: bolla d'inchiostro */ombra(q){q('sph',0x1e1238,.6,.6,.6,0,0,0);q('sph',0x7a5ac8,.5,.36,.5,0,.16,0);q('ico',0xa020ff,.26,.26,.26,.1,-.02,.26);q('sph',0xf0ecff,.14,.14,.12,-.14,.18,.24);for(let i=0;i<3;i++)q('sph',0x3c2468,.2-.04*i,.2-.04*i,.2-.04*i,(i-1)*.12,.4+i*.14,0);return['f',5]},
 /* Medusa fantasma: una piccola medusa di luce */lamento(q){q('sph',0xd8c4f8,.56,.44,.5,0,.1,.04);q('cone',0xff7ae0,.44,.3,.4,0,.02,.04);for(let i=0;i<4;i++)q('box',0xa488e6,.06,.06,.6,(i-1.5)*.13,-.04-(i&1)*.08,-.32);q('ico',0xb8f060,.18,.18,.18,0,.02,.22);return['g',4]}
};
const ESV=new THREE.Vector3(),ESW=new THREE.Vector3();
function esThing(k){const g=new THREE.Group(),a=new THREE.Group();g.add(a);const[,,,w,len]=ESART[k],q=(geo,c,sx,sy,sz,x,y,z,rx,ry)=>{const m=P(geo,GLE(c),sx,sy,sz,x,y,z,a);if(rx||ry)m.rotation.set(rx||0,ry||0,0);return m},[md,sp]=ESB[k](q);g.userData.a=a;g.userData.md=md;g.userData.sp=sp;
 if(k==='aurora'){for(let i=0;i<5;i++)esHalo(g,0xff2a2a,.3,.42,.6,.42,(i-2)*.58,0,0,.3);g.userData.h=new THREE.Object3D();g.add(g.userData.h)}else{const s=Math.max(w,.34);g.userData.h=esHalo(g,0xff2020,s>.85?.26:.6,s*1.15,s*1.15,Math.max(len*.8,s),0,0,0,k==='tracciante'||k==='aculeo'||k==='zanna'?1.3:.8)}return g}
function rdMk(k,def){const st=!!ESB[k],g=st?esThing(k):def.mk();return rdHull(g,0xff2a2a,st?k==='meteora'?.14:.21:.12)}
/* ---- stati sul rover ---- */
function rdRover(dt){let st=null,jm=null;for(const k in ST){const f=STX[k],x=R.x;
  if(f.m==='steer')st=f;else if(f.m==='jam')jm=f;
  else if(f.m==='dot'){/* brucia: fiamme piene che scappano dietro, fumo scuro */RD.pt-=dt;if(RD.pt<=0){RD.pt=SV.fx?.035:.07;const h=Math.random();FXS.add({x:x+rnd(-.42,.42),y:rnd(.5,1.15),z:rnd(-.2,.6),vx:rnd(-.4,.4),vy:rnd(1.2,2.4),vz:rnd(2,4.5),drag:1.2,life:rnd(.25,.42),s0:.08,s1:rnd(.3,.55),ease:E.bell,vr:rnd(-6,6),c:k==='fuoco'?FLC[h<.4?1:h<.8?2:3]:CC(h<.7?f.c:0xffffff),scroll:0});
    if(h<.14)FXS.add({x:x+rnd(-.3,.3),y:1,z:1,vx:0,vy:1.6,vz:4,drag:1,life:.5,s0:.06,s1:.34,ease:E.bell,vr:2,c:CC(0x2a2628),scroll:0})}}
  else if(f.m==='eye'){RD.zt-=dt;if(RD.zt<=0){RD.zt=.07;const a=T*5;FXS.add({x:x+Math.cos(a)*.55,y:rnd(1,1.4),z:Math.sin(a)*.5-.1,vx:0,vy:.2,vz:.4,drag:1,life:.45,s0:.1,s1:.4,ease:E.bell,vr:2,c:CC(f.ov==='glare'?0xf2f6ff:f.ov==='ash'?0x5a4c44:0x1c1030),scroll:0})}}}
 if(jm&&jm.fx==='zap'){RD.jt=(RD.jt||0)-dt;if(RD.jt<=0){RD.jt=.07;FLP.set(0,.1,-.2).applyMatrix4(R.gun.matrixWorld);ZAP.bolt(FLP.x-rnd(.2,.5),FLP.y+rnd(-.1,.3),FLP.z+rnd(-.2,.5),FLP.x+rnd(.2,.5),FLP.y+rnd(-.1,.4),FLP.z-rnd(.2,.8),0xffe23a,{w:.09,life:.14,jag:.6,n:7,sc:0})}}
 /* lento: blocchi (ghiaccio, torpore, linfa) incollati ai cingoli, girano con loro; arma congelata: stessi blocchi sulla canna */
 const key=(st?st.c:0)+'|'+(jm&&jm.fx==='frostgun'?1:0);if(!st&&!(jm&&jm.fx==='frostgun')){if(RD.ch&&RD.ch.visible)RD.ch.visible=false;RD.ck='';return}
 if(!RD.ch){RD.ch=new THREE.InstancedMesh(GEO.dode,new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x222222,roughness:.4,metalness:0,flatShading:true}),24);RD.ch.frustumCulled=false;scene.add(RD.ch)}
 if(RD.ck!==key){RD.ck=key;const c=st?(st.fx==='frost'?0x5cb4ea:st.fx==='wisp'?0x8a5cff:0x9ccc2a):0x5cb4ea;RD.ch.material.color.setHex(c);RD.ch.material.emissive.setHex(c).multiplyScalar(.35);RD.gt=0}
 RD.gt=Math.min(1,RD.gt+dt*6);RD.rl+=Math.max(S,2)*dt*1.6;let i=0;
 if(st)for(const sd of[-1,1])for(let k=0;k<8;k++){const a=k*.785+RD.rl,s=(.2+.1*((k*37)%10)/10)*RD.gt;RDO.position.set(R.x+sd*(.47+.05*(k%2)),.3+Math.sin(a)*.27,Math.cos(a)*.62);RDO.rotation.set(a,k,0);RDO.scale.set(s*1.5,s*1.2,s*1.3);RDO.updateMatrix();RD.ch.setMatrixAt(i++,RDO.matrix)}
 if(jm&&jm.fx==='frostgun')for(let k=0;k<6;k++){FLP.set((k%2?-1:1)*.16,.12+.05*(k%3),-.15-k*.16).applyMatrix4(R.gun.matrixWorld);const s=(.2+.04*(k%3))*RD.gt;RDO.position.copy(FLP);RDO.rotation.set(k,k*2,0);RDO.scale.set(s,s*1.5,s);RDO.updateMatrix();RD.ch.setMatrixAt(i++,RDO.matrix)}
 RD.ch.count=i;RD.ch.visible=true;RD.ch.instanceMatrix.needsUpdate=true}
/* ---- messaggi: uno alla volta. Precedenza: pericolo, avviso, buona notizia, il resto; chi aspetta piu' di 5 s si butta ---- */
const RDP={bad:3,warn:2,good:1};
function rdPush(t,type){const pr=RDP[type]||0;if(toastEl&&toastEl.isConnected&&toastEl.textContent===t||RD.q.some(q=>q.t===t))return;RD.q.push({t,type,pr,e:T+(pr>2?8:5)});if(RD.q.length>4){let m=0;for(let i=1;i<RD.q.length;i++)if(RD.q[i].pr<RD.q[m].pr)m=i;RD.q.splice(m,1)}}
function rdMsg(dt){if(RD.mt>0)RD.mt-=dt;if(!RD.q.length)return;for(let i=RD.q.length-1;i>=0;i--)if(RD.q[i].e<T)RD.q.splice(i,1);if(!RD.q.length||T<RD.bn||!ui('stCard').hidden||AR.cin)return;
 let m=0;for(let i=1;i<RD.q.length;i++)if(RD.q[i].pr>RD.q[m].pr)m=i;const q=RD.q[m];if(RD.mt>0&&!(q.pr>2&&RD.mp<3&&RD.mt<1.2))return;RD.q.splice(m,1);RD.now=1;toast(q.t,q.type);RD.now=0;RD.mt=rdDur(q.t)/1000+.25;RD.mp=q.pr}
const rdDur=t=>Math.min(3400,1300+t.length*30);
function rdTick(dt){if(RD.ht>0)RD.ht-=dt;if(RD.db>0)RD.db-=dt;for(const e of enemies)if(e.hm>0)e.hm-=dt;rdRover(dt);rdMsg(dt)}
function rdClear(){RD.ht=RD.db=RD.mt=0;RD.src=RD.he=null;RD.q.length=0;if(RD.ch)RD.ch.visible=false;RD.ck='';if(RD.im)RD.im.visible=false}
