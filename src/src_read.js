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
function rdMk(k,def){const g=def.mk();return rdHull(g,ESART[k]?0x140808:0xff2a2a,ESART[k]?.13:.12)}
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
