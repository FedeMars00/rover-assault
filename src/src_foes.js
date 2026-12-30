//@@DATA
/* creature degli inseguimenti (caccia0..4), guardiani sulla strada (mini0..4), luci della zona segreta: d.fo = gestite qui; mid = "boss" solo per gli oggetti */
{const F=[[0x7a3416,0xff6a00],[0x6fa8e0,0x9ff3ff],[0x3c9a2a,0xd8ff3c],[0x2a1a17,0xff6a00],[0x7a3ac8,0xd8fff0]];
F.forEach(([c,a],i)=>{if(i===1)c=0x7a5cff;if(i===2)c=0xff3cac;ENEMY['caccia'+i]={hp:430,spd:0,r:2.4,y:0,xp:10,coin:[9,13],dmg:16,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a}});
ENEMY.lume={hp:12,spd:2.4,r:.5,y:1.2,xp:1,coin:[5,8],dmg:0,col:0xffffff,acc:0x00e5ff,cus:1,fo:1,boom:0x00e5ff}}
const FON={caccia:[['Armadillo','Armadillo','Rimbalza da un bordo all’altro, spacca le corsie una dopo l’altra o lancia spine a ventaglio: colpisce solo dove è rosso.','It bounces from edge to edge, cracks the lanes one by one or fires a fan of spines: it only hits where it’s red.'],
 ['Rosone','Rosette','Rotola in diagonale. Quando si apre a fiore lancia schegge su di te o sulle corsie: non fermarti mai.','It rolls diagonally. When it opens like a flower it fires shards at you or the lanes: never stand still.'],
 ['Scolopendra Madre','Mother Centipede','Quando si stende sulla strada passa sotto l’arco del corpo. Le uova si rompono a colpi.','When it stretches across the road, go under the arch of its body. Shoot the eggs to break them.'],
 ['Salamandra di Magma','Magma Salamander','La fiammata ti segue: spostati sempre dallo stesso lato. Evita le lingue di lava.','Its flame follows you: keep moving the same way. Avoid the tongues of lava.'],
 ['Manta delle Maree','Tide Manta','Se sparisce sotto la strada, l’ombra rossa ti segue: scappa quando si ferma.','If it dives under the road, the red shadow follows you: run when it stops.']]};/* i nomi dei guardiani (FON.mini) stanno in src_guard.js */
//@@CODE
/* ================= INSEGUIMENTI E GUARDIANI =================
 Tutti costruiti da foBuild (dentro buildEnemy, parti animate in r), mossi da foBeh, disegnati da foAnim. Corsie rosse = arWarn (come i boss). */
const foName=e=>{const k=e.type.startsWith('caccia')?'caccia':'mini',i=+e.type.replace(/\D+/,'').charAt(0)||0,f=FON[k][i];return f?{n:$t(f[0],f[1]),tip:$t(f[2],f[3])}:null};
const foAlive=()=>enemies.some(e=>!e.dead&&e.d.mid);
function foBuild(t,g,b,dk,r,d){const acc=GL(d.acc),i=+(t.replace(/\D+/,'').charAt(0)||0);
 if(t==='lume'){r.core=P('oct',GL(PT_RK[SV.planet][2]),.5,.8,.5,0,0,0,g);r.ring=P('tor',ADDM(0xffffff),1,1,1,0,0,0,g);r.ring.rotation.x=1.2;return}
 if(t.startsWith('mini'))return guBuild(t,g,r);const B=new THREE.Group();g.add(B);r.body=B;r.legs=[];r.seg=[];
 const bx=(m,sx,sy,sz,x,y,z,p,rx,ry,rz)=>{const o=P('box',m,sx,sy,sz,x,y,z,p||B);o.rotation.set(rx||0,ry||0,rz||0);return o},gp=(x,y,z,p)=>{const q=new THREE.Group();q.position.set(x,y,z);(p||B).add(q);return q};
 if(t==='caccia0'){/* Armadillo (8.13.0, scelta utente: corazza scura, spine chiare, testa a cuneo). Due scudi (r.fs spalle, r.rs groppa) e quattro fasce mobili in mezzo (r.bn); le file di spine (r.sk) si alzano, partono e ricrescono.
   Appallottolato, il corpo lascia il posto alla palla vera r.bl (foArma): r.cu 0 cammina, 1 e' una palla */
  feGeo();const fb=feMat(g),C=FED,{S}=fhTools(3),c=0xc99560,l=C.bn,d=0x3a2a20;r.bd=gp(0,0,-1.3);r.bn=[];r.sk=[];const top=gp(0,1.95,1.3,r.bd);
  const spk=(id,par,n,rx,ry,z)=>{const q=gp(0,0,z,par);fePart(r,id,q,fb,a=>{for(let k=-n;k<=n;k++){const w=k*(n>2?.42:.5);a('cn4',k&1?l:0xe0c89a,Math.sin(w)*rx,Math.cos(w)*ry,0,.36,.74,.3,-.5,0,-w)}});r.sk.push(q);q.userData.o=r.sk.length};
  r.fs=gp(0,0,.35,top);fePart(r,'c0_fs',r.fs,fb,a=>{a('ico',d,0,-.05,.8,2.7,2.3,1.9);a('ico',C.st,0,.12,.55,2.3,2.1,1.3)});spk('c0_k0',r.fs,3,1.08,.94,1.3);spk('c0_k1',r.fs,3,1.3,1.13,.28);
  for(let k=0;k<4;k++){const q=gp(0,.06,.5-.38*k,top);fePart(r,'c0_b'+k,q,fb,a=>{a('ico',k%2?d:C.st,0,0,0,2.78,2.45,.68);a('ico',C.sl,0,.05,-.02,2.6,2.42,.2)});r.bn.push(q)}
  r.rs=gp(0,0,-.65,top);fePart(r,'c0_rs',r.rs,fb,a=>{a('ico',d,0,0,-.7,2.9,2.5,2.3);a('ico',C.st,0,.1,-.5,2.5,2.3,1.6)});spk('c0_k2',r.rs,3,1.36,1.2,-.1);spk('c0_k3',r.rs,3,1.22,1.08,-.85);spk('c0_k4',r.rs,2,.85,.86,-1.5);
  /* testa a cuneo, orecchie, scudo sulla fronte, occhi rossi */
  r.head=gp(0,-.45,1.75,r.fs);fePart(r,'c0_hd',r.head,fb,a=>{a('dode',c,0,0,.15,.95,.85,1);a('tb5',c,0,-.12,.75,.62,.7,.5,HPI+.12);a('cn4',c,0,-.22,1.3,.56,.9,.44,HPI+.16);a('sp6',d,0,-.32,1.72,.28,.25,.24);a('dode',d,0,.32,.25,.88,.42,1,.3);a('dode',l,0,.42,.52,.42,.2,.5,.3);
   for(const q of[-1,1])a('dode',d,q*.42,.06,.55,.26,.24,.28);a.G=1;for(const q of[-1,1])a('sp6',C.red,q*.45,.08,.64,.2,.18,.17);a.G=0});
  r.ears=[-1,1].map(q=>{const e=gp(q*.42,.45,-.05,r.head);fePart(r,'c0_er',e,fb,a=>{a('cn4',c,0,.42,0,.46,1.05,.26,-.25);a('cn4',d,0,.36,.08,.26,.74,.2,-.25)});e.rotation.z=-q*.35;return e});
  r.ts=[];let p=gp(0,-.45,-1.75,r.rs);for(let k=0;k<5;k++){const z=.82-.13*k;fePart(r,'c0_t'+k,p,fb,a=>{a('dode',k%2?d:c,0,0,-.2,z,z*.9,.66);if(k%2)a('cn4',l,0,z*.5,-.2,.18,.36,.18,-.4)});r.ts.push(p);if(k<4)p=gp(0,-.1,-.46,p)}
  for(const[q,z]of[[1,1.25],[-1,1.2],[1,-1.35],[-1,-1.4]]){const h=gp(q*.92,1.35,z+1.3,r.bd);fePart(r,'c0_l1',h,fb,a=>{a('ico',c,0,-.02,0,.8,.95,.9);S(a,c,[0,0,0],[0,-.62,.16],.56,'tb5')});const w=gp(0,-.6,.15,h);fePart(r,'c0_l2',w,fb,a=>{S(a,c,[0,.05,0],[0,-.52,.02],.46,'tb5');a('dode',c,0,-.6,.12,.62,.36,.72);for(const x of[-.2,0,.2])a('cn4',l,x,-.68,.62,.18,.58,.18,HPI)});r.legs.push(h);h.userData.q=w}
  /* palla: dieci spicchi di corazza e tre giri di spine */
  r.bl=gp(0,1.9,0);const bq=r.br=gp(0,0,0,r.bl);fePart(r,'c0_bl',bq,fb,a=>{a('ico',d,0,0,0,1.9,3.5,3.5);for(const q of[-1,1]){a('ico',c,q*.82,0,0,.5,1.9,1.9);a('ico',C.st,q*1,0,0,.4,1.1,1.1)}
   for(let k=0;k<10;k++){const w=k*.6283,y=Math.cos(w),z=Math.sin(w);a('dode',k%2?d:C.st,0,y*1.32,z*1.32,2,1.05,1.12,w);a('box',C.sl,0,Math.cos(w+.31)*1.74,Math.sin(w+.31)*1.74,1.7,.16,.12,w+.31);for(const x of k%2?[-.62,0,.62]:[-.34,.34])a('cn4',l,x,y*2,z*2,.34,.66,.34,w)}});r.bl.visible=false}
 else if(t==='caccia1'){/* Rosone (7.8.0, richiesta utente: solo geometria): ruota di schegge attorno a un nucleo acceso. Rotola in corsa; per attaccare si gira verso il rover e si apre come un fiore */
  crGeo();const fb=feMat(g),C=CRC,{S}=fhTools(3);r.fc=gp(0,2,0);r.wh=gp(0,0,0,r.fc);r.sh=[];
  r.co=fePart(r,'c1_co',r.fc,fb,a=>{a.G=1;a('ico',C.pk,0,0,0,1.15,1.15,1.15);a('ico',0xffffff,0,0,0,.8,1.2,.8);a.G=0});
  /* anello che regge le schegge: dodici blocchetti di ghiaccio scuro */
  fePart(r,'c1_an',r.wh,fb,a=>{for(let k=0;k<12;k++){const q=(k+.5)*.5236;a('dode',k%2?C.dp:C.md,0,Math.cos(q)*.86,Math.sin(q)*.86,.62,.42,.5,q)}});
  for(let k=0;k<12;k++){const q=gp(0,0,0,r.wh);q.rotation.x=k*.5236;const h=gp(0,.84,0,q),o=k%3===0;fePart(r,o?'c1_sg':'c1_sp',h,fb,a=>{const L=o?1.62:1.3,w=o?.8:.64;a('tp6',C.md,0,.12,0,w*.8,.34,w*.9);crP(a,C.lt,C.sn,0,.1,0,w,L,0,0);crP(a,C.sn,C.sn,.12,.12,.1,w*.4,L*.72,0,-.12);a.G=1;S(a,C.pk,[-w*.42,.25,.1],[-w*.3,L*.62,.06],.07);a.G=0});r.sh.push(h)}}
 else if(t==='caccia2'){/* Scolopendra Madre: undici segmenti che ondeggiano, fiori sul dorso */const pk=GL(0xd8ff3c),dg=MS(0x5a1040);for(let k=0;k<11;k++){const q=gp(0,1.1,1.4-k*1.05),w=1.5-Math.abs(k-4)*.08;P('sph',k%2?b:dg,w,1.05,1.3,0,0,0,q);P('oct',k%3?dg:pk,.4,.7,.4,0,.62,0,q);for(const s of[-1,1]){const l=bx(MS(0xffffff),1.5,.12,.14,s*1.1,-.2,0,q,0,0,-s*.5);l.userData.s=s}r.seg.push(q)}
  r.head=gp(0,1.25,2.5);P('dode',b,1.8,1.3,1.6,0,0,0,r.head);for(const s of[-1,1]){P('cone',MS(0xffffff),.3,1.2,.3,s*.5,-.3,1.1,r.head).rotation.x=1.9;P('sph',acc,.4,.4,.4,s*.55,.42,.45,r.head);bx(dg,.07,.07,2,s*.4,.8,.9,r.head,-.6,s*.3)}}
 else if(t==='caccia3'){/* Salamandra di Magma */const ro=MS(0x4a3a3a),lv=GL(0xffb000);for(let k=0;k<8;k++){const q=gp(0,.95-k*.05,1-k*.95),w=k<3?1.8-.1*k:Math.max(.35,1.6-(k-2)*.24);P('dode',k%2?b:ro,w,w*.62,1.35,0,0,0,q);if(k<6)P('cone',acc,.34,1-.08*k,.5,0,w*.5,0,q);P('box',lv,w*.5,.06,.12,0,w*.3,.3,q);r.seg.push(q)}
  r.head=gp(0,1.1,2.2);P('dode',b,1.7,.9,1.8,0,0,0,r.head);r.jaw=gp(0,-.2,0,r.head);bx(ro,1.2,.24,1.5,0,-.12,.3,r.jaw);bx(lv,.9,.1,1.2,0,.04,.3,r.jaw);for(const s of[-1,1])P('sph',GL(0xfff07a),.34,.34,.34,s*.55,.4,.5,r.head);for(const s of[-1,1])for(const z of[.8,-1.9]){const l=gp(s*.8,.9,z);bx(ro,1.2,.34,.4,s*.5,-.2,0,l,0,0,-s*.5);bx(acc,.5,.12,.6,s*1,-.72,.1,l);r.legs.push(l)}}
 else if(t==='caccia4'){/* Manta delle Maree: ali larghissime, stelle sul dorso, coda lunga */const pl=MS(0xb07ae0),st=GL(0xd8fff0);B.position.y=2;P('oct',b,2.2,.8,3.6,0,0,0,B);P('oct',pl,1.4,.5,2.6,0,.25,0,B);r.wings=[-1,1].map(s=>{const w=gp(s*.6,0,.2);const a=P('oct',b,3,.3,2.4,s*1.3,0,0,w);a.rotation.y=s*.3;const v=gp(s*2.4,0,-.2,w);const c=P('oct',pl,2.4,.18,1.5,s*.8,0,-.3,v);c.rotation.y=s*.5;for(let k=0;k<4;k++)P('oct',k%2?acc:st,.2,.12,.2,s*(.4+k*.55),.2,-.5+(k%3)*.5,w);w.userData.v=v;w.userData.s=s;return w});for(let k=0;k<7;k++){const q=gp(0,0,-1.8-k*.7);P('oct',k%2?pl:b,.4-.04*k,.3-.03*k,1,0,0,0,q);r.seg.push(q)}r.head=gp(0,.1,1.7);for(const s of[-1,1]){P('sph',st,.26,.26,.26,s*.6,.1,0,r.head);P('cone',pl,.3,1,.3,s*.4,0,.5,r.head).rotation.x=Math.PI/2}}
}
/* cartello rosso su una corsia da z0 a z1 */
function foWarn(i,x,z0,z1,u,wd){const w=arWarn(i);w.visible=true;w.position.set(x,.05,(z0+z1)/2);w.scale.set(wd||1.3,.02,Math.abs(z1-z0));w.userData.mat.opacity=(.2+.42*Math.abs(Math.sin(u*u*Math.PI*6)))*(.55+.45*u)}
const foNear=()=>LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0);
/* 5.0.0: guardiano e inseguimento usano la barra dei boss (bossH, bhArm); AR.mid = vita 0..1 da mostrare, null = nessuno */
function foHud(e){if(!e){if(AR.mid!=null){AR.mid=null;BH.on=0;ui('bossH').hidden=true}return}if(AR.mid!=null)AR.mid=clamp(e.hpS!=null?e.hpS:e.hp/e.hp0,0,1)}
function foBar(e){const n=foName(e),h=ui('bossH');AR.mid=1;AR.btr=1;ui('bossN').textContent=n.n;ui('bossS').textContent=run.asc?$t('Asceso','Ascended'):e.type.startsWith('caccia')?$t('Abbattilo per passare','Take it down to pass'):$t('Guardiano della strada','Guardian of the road');h.classList.toggle('var',!!run.asc);h.classList.toggle('imp',!!run.asc);h.classList.remove('p2');baHUD(null);bhArm(.05);e.shd=bhDur(run.asc)-.35}
/* vita e forza degli scontri: k durata, ascesi piu' resistenti e piu' veloci */
function foBoost(e,k){k*=run.asc?1.4:1;e.hp*=k;e.hp0=e.hp;RX.bh=0}
/* entrata: camera bassa con le bande nere, poi la barra. I primi 45 s la preda e' fresca, poi si stanca */
const FOT=2.7,foCinOn=()=>AR.fc>0;
function foCin(e,dt){if(e.fc==null){e.fc=0;AR.fc=1;e.inv=true;cinOn(true);esClear();R.inv=Math.max(R.inv||0,FOT+.4);for(const o of enemies)if(o!==e&&!o.dead&&!o.d.mid)o.d.crate?0:killE(o,null)}
 const t=e.fc+=dt,ss=x=>{x=sat(x);return x*x*(3-2*x)},ch=e.type.startsWith('caccia'),k=ss(t/.3)*(1-ss((t-FOT+.75)/.7));CIN.k=k;CIN.lk=k*.9;
 if(ch){const u=ss(t/1.5),v=ss((t-1.25)/.9);CIN.p.set(lerp(-e.sd*1.6,-e.sd*2.6,v),lerp(1.15,2.7,v),lerp(-7.5,6.4,v));CIN.l.set(lerp(e.sd*2.4,e.x*.6,v),lerp(1.9,2.2,v),lerp(4,-8,v));CIN.f=lerp(54,58,u)}
 else{const u=ss(t/2);CIN.p.set(lerp(3.1,1.4,u),lerp(.9,2.3,u),lerp(-4.2,-5.6,u));CIN.l.set(e.x*.6,lerp(3.2,2.5,u)+Math.max(0,(e.jy||0)*.35),Math.max(-34,e.z));CIN.f=lerp(50,44,u)}
 if(t>=FOT&&AR.fc){AR.fc=0;CIN.k=CIN.lk=0;cinOn(false);foBar(e)}}
function foChaseOn(){const pl=SV.planet,sd=Math.random()<.5?-1:1,e=spawnE('caccia'+pl,sd*6,17,{});e.Tn=26;foBoost(e,1.55);e.sd=sd;e.fs='in';e.ft=0;e.x=e.bx=sd*6;PT.foe=1;SND.ar('bossRoar',sd*4);shake(.4);bxSeenFo(e);HAPT.play([40,40,60],1);foCin(e,0)}
function foPrize(e,won){const m=maxHP(),k=Math.min(m-hp,m*(won?.12:.06));if(k>0){hp+=k;dmgNum(R.x,1.6,0,'+'+Math.round(k)+' '+$t('PV','HP'),0x7dffb0,'st')}}
function foMiniOn(){const pl=SV.planet,e=spawnE('mini'+pl,0,-62,{});e.Tn=24;foBoost(e,[1.6,1.3,1.15,1.6,1.6][pl]);/* Persona si divide in due (vita vera di piu'), Manes era un muro */e.fs='in';e.ft=0;e.cd=1.4;if(pl===1||pl===2||pl===4)e.gro=0;if(pl)e.z=-15;if(pl===3)e.jy=22;PT.foe=1;SND.ar('bossRise',0);bxSeenFo(e);foCin(e,0)}
function bxSeenFo(e){SV.fos=SV.fos||{};const k=e.type+(e.type.startsWith('mini')?'n':'');if(!SV.fos[k]){SV.fos[k]=1;const n=foName(e);setTimeout(()=>{if(state==='play')toast(n.tip,'warn')},1600)}}
function foCopies(e){const L=[-2.9,2.9];for(let k=0;k<2;k++){const c=spawnE('mini4b',e.x,e.z,{});c.fs='copy';c.own=e;c.bx=L[k];c.fi=k+1;fx.portal(L[k],2.8,e.z,0xff7ae0,.5)}e.fi=0;SND.warp(e.x,e.z)}
function foBeh(e,dt){const d=e.d,t=e.type;if(d.mid)sgCapTick(e,dt);if(e.fc!=null){if(e.fc<FOT)foCin(e,dt);else if(e.shd>0){e.shd-=dt;e.inv=e.shd>0;if(e.cd<.4)e.cd=.4}e.age=(e.age||0)+dt;if(run.asc){if(e.cd>.4&&!(e.shd>0))e.cd-=dt*.35;if(SV.fx&&Math.random()<dt*16)SG.add({x:e.x+rnd(-1.6,1.6),y:rnd(.3,3.4),z:e.z+rnd(-1,1),vx:0,vy:rnd(1,2.4),vz:0,life:.8,s0:.2,s1:.02,c:CC(0xd0102a),k:.9,scroll:0})}}
 if(t==='lume'){e.x=clamp(e.bx+Math.sin(e.t*2.2)*1.3,-XMAX,XMAX);return d.spd*.6}
 if(t.startsWith('caccia'))return foChase(e,dt);
 if(t==='mini4b'){const o=e.own;if(!o||o.dead){killE(e,null);return 0}e.x=damp(e.x,e.bx,5,dt);if(o.fs!=='mv'){e.z=damp(e.z,-15,3,dt);e.jy=damp(e.jy||0,0,4,dt);e.dvp=e.gz=e.cst=0;e.tchg=0}return 0}
 return foMini(e,dt)}
/* ---------- zona di pericolo esatta (3.4.0) ----------
 Tutto ciò che si vede rosso a terra è ciò che colpisce: stessa forma per disegno (fzRect/fzBand/fzDisc) e per collisione (fzHit*).
 Il rover conta come il solo scafo (RVX x RVZ, misurato sul modello): cingoli, armi laterali e antenne sporgono senza essere colpiti. */
const RVX=.42,RVZ=.46;
const FZ={m:null,nf:0,ne:0,nd:0,u:0,ln:0,vis:0};
function fzInit(){if(FZ.m)return;const red=o=>new THREE.MeshBasicMaterial(Object.assign({color:0xff2a2a,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3},o)),mk=(g,m,n)=>{const q=new THREE.InstancedMesh(g,m,n);q.frustumCulled=false;q.count=0;q.visible=false;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(q);return q};
 const fill=red({transparent:true,opacity:.4}),edge=red({});FZ.fm=fill;FZ.m=[mk(GEO.box,fill,28),mk(GEO.box,edge,112),mk(new THREE.CircleGeometry(1,24).rotateX(-Math.PI/2),fill,8),mk(new THREE.RingGeometry(.93,1,28).rotateX(-Math.PI/2),edge,8)]}
function fzBegin(){fzInit();FZ.nf=FZ.ne=FZ.nd=FZ.u=FZ.ln=0}
function fzBox(q,n,x,z,sx,sz,ry,y){dummy.position.set(x,y,z);dummy.rotation.set(0,ry,0);dummy.scale.set(sx,.02,sz);dummy.updateMatrix();q.setMatrixAt(n,dummy.matrix)}
function fzRect(x,z,hw,hz,u,ry,op){ry=ry||0;if(FZ.nf>=28)return;fzBox(FZ.m[0],FZ.nf++,x,z,hw*2,hz*2,ry,.05);const c=Math.cos(ry),s=Math.sin(ry);for(const q of[-1,1]){fzBox(FZ.m[1],FZ.ne++,x+q*hw*c,z-q*hw*s,.07,hz*2,ry,.06);if(!op)fzBox(FZ.m[1],FZ.ne++,x+q*hz*s,z+q*hz*c,hw*2,.07,ry,.06)}
 FZ.u=Math.max(FZ.u,u);for(let i=0;i<5;i++)if(fzOver(LANES[i],x,z,hw,hz,ry))FZ.ln|=1<<i}
function fzBand(ax,az,bx,bz,hw,u,op){const dx=bx-ax,dz=bz-az;fzRect((ax+bx)/2,(az+bz)/2,hw,Math.hypot(dx,dz)/2,u,Math.atan2(dx,dz),op)}
function fzDisc(x,z,r,u){if(FZ.nd>=8)return;const n=FZ.nd++;dummy.rotation.set(0,0,0);dummy.position.set(x,.055,z);dummy.scale.set(r,1,r);dummy.updateMatrix();FZ.m[2].setMatrixAt(n,dummy.matrix);FZ.m[3].setMatrixAt(n,dummy.matrix);FZ.u=Math.max(FZ.u,u);for(let i=0;i<5;i++)if(fzOverD(LANES[i],x,z,r))FZ.ln|=1<<i}
function fzEnd(){const m=FZ.m,u=FZ.u;m[0].count=FZ.nf;m[1].count=FZ.ne;m[2].count=m[3].count=FZ.nd;FZ.vis=0;for(const q of m){const v=q.count>0;q.visible=v;if(v){FZ.vis=1;q.instanceMatrix.needsUpdate=true}}
 FZ.fm.opacity=.5+.12*u+.26*Math.abs(Math.sin(u*u*Math.PI*6));/* piu' coprente degli altri avvisi: su Manes e Persona un rosso tenue diventava rosa o marrone */PT.lanes.length=0;for(let i=0;i<5;i++)if(FZ.ln&(1<<i))PT.lanes.push(LANES[i])}
function fzHide(){if(!FZ.m)return;for(const q of FZ.m){q.count=0;q.visible=false}FZ.vis=0;for(const h of FSH){h.m.visible=false;AR.objPool[1].push(h.m)}FSH.length=0;while(FSP.length)foSpEnd(FSP.length-1);for(const h of FSL)put('fslb',h.m);FSL.length=0}
/* rettangolo ruotato contro lo scafo con centro in px (assi separatori) */
function fzOver(px,x,z,hw,hz,ry){const c=Math.cos(ry),s=Math.sin(ry),C=Math.abs(c),Q=Math.abs(s),dx=x-px;return Math.abs(dx)<=RVX+hw*C+hz*Q&&Math.abs(z)<=RVZ+hw*Q+hz*C&&Math.abs(dx*c-z*s)<=hw+RVX*C+RVZ*Q&&Math.abs(dx*s+z*c)<=hz+RVX*Q+RVZ*C}
function fzOverD(px,x,z,r){const a=Math.max(0,Math.abs(x-px)-RVX),b=Math.max(0,Math.abs(z)-RVZ);return a*a+b*b<=r*r}
/* colpo: una sola volta per attacco (e.hd si azzera a ogni nuovo passaggio) */
function foHurt(e,k){if(e.hd||dying)return;e.hd=1;hurt(e.d.dmg*k,true)}
const foRect=(e,x,z,hw,hz,ry,k)=>{if(!e.hd&&fzOver(R.x,x,z,hw,hz,ry||0))foHurt(e,k||1)},foDisc=(e,x,z,r,k)=>{if(!e.hd&&fzOverD(R.x,x,z,r))foHurt(e,k||1)};
/* ---------- inseguimento ----------
 Stati: in, run (corre di fianco), mv (una delle sue tre mosse), back (torna al suo posto), out. Le mosse escono da un sacchetto mescolato:
 si vedono tutte e tre prima di ripeterne una. e.mp = fase della mossa, e.mt = tempo nella fase, e.fv = verso in cui guarda, e.jy = quota. */
const FSH=[];
function foPh(e,p){e.mp=p;e.mt=0}
const foAt=(e,x,z,k,dt)=>{e.x=e.bx=damp(e.x,x,k,dt);e.z=damp(e.z,z,k,dt)};
const foTT=()=>cycle<1?1.15:.98-.04*cycle;/* durata degli avvisi */
/* mira che segue il rover solo nella prima parte dell'avviso: poi il segno rosso resta fermo */
const foAim=(e,u,dt,lim)=>{if(e.mt<=dt+1e-6)e.tx=clamp(R.x,-lim,lim);else if(u<.42)e.tx=damp(e.tx,clamp(R.x,-lim,lim),9,dt)};
const foSlam=(e,x,z,s)=>{const pl=SV.planet;shake(s||.35);fovKick=2.2;HAPT.play([40,20,20]);SND.ar('bossSlam'+pl,x);fx.debris(x,.3,z,BOSS[pl].deb,8,5,.16);fx.smoke(x,.1,z,PL.dust,4,.7)};
/* attraversa la strada dal fondo verso la camera lungo una retta; ritorna true quando e' passata */
const foRun=(e,ax,az,bx,bz,T)=>{const u=sat(e.mt/T);e.x=e.bx=lerp(ax,bx,u);e.z=lerp(az,bz,u);return u>=1};
const FOM=[
[/* ARMADILLO (8.13.0): tre mosse nuove, danno medio come prima */
 /* rimbalzo: si appallottola e scende sulla strada a zigzag, da un bordo all'altro. Attraversa la riga del rover dove punta il rosso (e.tx) */
 (e,dt)=>{const T=foTT()*(cycle<1?.95:.78);if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3);e.fv=Math.atan2(-e.sd,1.28);e.tchg=u;foAt(e,foZig(e,-17),-17,7,dt);foZigZ(e,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;e.q1=null;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else if(e.mp===1){foZigZ(e,1);const u=sat(e.mt/.92);e.z=lerp(-17,9,u);const x=foZig(e,e.z),v=Math.sign(foZig(e,e.z+.1)-x)||1;e.x=e.bx=x;e.fv=Math.atan2(v,1.28);foRect(e,x,e.z,.85,.8,e.fv,1);
   if(e.q1!=null&&v!==e.q1){e.bq=1;shake(.2);HAPT.play([16]);SND.ar('bossSlam0',x/4);fx.debris(x-v*.6,.8,e.z,BOSS[0].deb,8,6,.16);vxBurst('sabbia',x-v*.9,.6,e.z,.8)}e.q1=v;
   if(SV.fx&&Math.random()<dt*50)fx.smoke(x,.15,e.z-1.2,PL.dust,1,.5);if(u>=1){e.sd=v;if(e.rep-->0)foPh(e,2);else return 1}}
  else{const u=sat(e.mt/.7);e.x=e.bx=e.sd*lerp(6.6,6.2,u);e.z=lerp(9,-17,E.ioC(u));e.fv=Math.PI;if(u>=1)foPh(e,0)}},
 /* scossa: si impenna e pesta; le corsie si spaccano una dopo l'altra, tranne quella che resta senza rosso */
 (e,dt)=>{e.fv=0;foAt(e,0,-14.5,6,dt);const T=foTT()*(cycle<1?.9:.72),N=cycle<1?2:3,gap=cycle<1?.26:.22;if(e.mp===0){if(e.mt<=dt){e.q0=0;e.st1={l:foNear()};SND.ar('bossCharge',e.x,.6)}if(e.mt>.35)foPh(e,1)}
  else{if(e.mt<=dt){e.hd=0;e.q1=0;const g=ptSafe(e.st1,1,0,4)[0];e.ls=[0,1,2,3,4].filter(i=>i!==g);if(Math.random()<.5)e.ls.reverse();e.sm9=0}
   const u=sat(e.mt/T);e.tchg=e.sm9?0:u;if(u>=1&&!e.sm9){e.sm9=1;foSlam(e,0,e.z+1.6,.4);vxBurst('sabbia',0,.3,e.z+2,1.3)}
   e.ls.forEach((i,k)=>{const t=T+k*gap,x=LANES[i];if(e.mt<t)fzRect(x,-5,.6,7.5,sat(e.mt/t));else if(e.q1===k){e.q1++;foRect(e,x,-5,.6,7.5,0,1);foCrack(x)}});
   if(e.q1>=e.ls.length&&e.mt>T+3*gap+.12){if(++e.q0>=N){e.tchg=0;return 1}e.mt=0}}},
 /* ventaglio: si china, drizza le spine e le lancia a raggiera sulle corsie pari, poi sulle dispari, e cosi' via: a ogni lancio basta spostarsi di una corsia */
 (e,dt)=>{e.fv=0;foAt(e,0,-15,5,dt);const T=foTT()*(cycle<1?.68:.5),N=cycle<1?3:5;if(e.mp===0){e.tchg=.5*sat(e.mt/.4);if(e.mt<=dt){e.q0=0;e.par=foNear()%2;SND.ar('bossCharge',e.x,.6)}if(e.mt>.4)foPh(e,1)}
  else{const fly=e.mp===2,u=fly?1:sat(e.mt/T),lin=()=>{for(let k=e.par;k<5;k+=2){const x=LANES[k],m=(x-e.x)/-e.z;fzBand(e.x+m*2.2,e.z+2.2,x+m*2.6,2.6,.27,u)}};
   if(fly){/* il rosso resta fermo finche' le spine non sono passate: il segno successivo non invita a finirci dentro */lin();e.tchg=0;if(e.mt>.44){e.par^=1;foPh(e,1);if(e.q0>=N)return 1}}
   else{e.tchg=.5+.5*u;lin();if(u>=1){e.lk=1;e.pu=1;for(let k=e.par;k<5;k+=2)foSpine(e,LANES[k]);SND.whoosh(e.x,'corazzato');shake(.14);vxBurst('sabbia',e.x,1.6,e.z+1,.9,{ring:false});e.q0++;foPh(e,2)}}}}],
[/* ROSONE (fino alla 7.7.1 era il Cervo di Vetro: mosse, tempi e danni sono gli stessi) */
 /* carica in diagonale da un bordo all'altro */
 (e,dt)=>{const T=foTT(),ax=e.sd*5.6,az=-18;if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3);foAt(e,ax,az,6,dt);e.tchg=u;const m=(e.tx-ax)/-az;e.ex=ax+m*27;e.fv=Math.atan2(e.ex-ax,27);fzBand(ax+m*2,az+2,e.tx+m*5,5,.8,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;e.x0=e.x;e.z0=e.z;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else{const m=(e.tx-ax)/-az;fzBand(ax+m*2,az+2,e.tx+m*5,5,.8,1);const d=foRun(e,ax,az,e.ex,9,.66);foRect(e,e.x,e.z,.8,1.5,e.fv);if(SV.fx&&Math.random()<dt*50)fx.spark(e.x,.1,e.z,0xdff6ff,2,5);if(d){foSlam(e,clamp(e.x,-4,4),2,.2);e.sd*=-1;if(cycle>=2&&e.rep-->0)foPh(e,2);else return 1}}
  if(e.mp===2){const u=sat(e.mt/.75);e.x=e.bx=e.sd*lerp(7,5.6,u);e.z=lerp(9,-18,E.ioC(u));e.fv=Math.PI;if(u>=1)foPh(e,0)}},
 /* pioggia di petali: si apre e le schegge cadono dove ti trovi, una dopo l'altra */
 (e,dt)=>{foAt(e,e.sd*4.6,-13,3,dt);e.fv=null;const n=5+Math.min(3,cycle);if(e.mt<=dt&&e.mp===0){e.q0=0;SND.ar('bossCharge',e.x,.8)}e.tchg=e.q0<n?.9:0;
  if(e.mp===0){if(e.mt>.45){e.q1=0;foPh(e,1)}}else{e.q1-=dt;if(e.q0<n&&e.q1<=0){e.q1=.36;e.q0++;foShard(clamp(R.x+(cycle>1&&e.q0%2===0?clamp(R.vx*.14,-1.6,1.6):0),-3.4,3.4),.82);e.pu=.6;SG.flash(e.x,5,e.z+1,0xdff6ff,2,.2)}if(e.q0>=n&&!FSH.length)return 1}},
 /* fioritura: si apre, salta e spacca le corsie pari, poi le dispari */
 (e,dt)=>{e.fv=0;foAt(e,0,-14.5,5,dt);const T=foTT()*.88,N=cycle<2?2:3;if(e.mp===0){if(e.mt<=dt)e.par=(foNear()+1)%2;if(e.mt>.45){e.q0=0;e.par^=1;foPh(e,1)}}
  else{const u=sat(e.mt/T);e.tchg=u;e.jy=u>.7?Math.sin((u-.7)/.3*Math.PI)*1.6:0;for(let i=e.par;i<5;i+=2)fzRect(LANES[i],-5,.6,7.5,u);if(u>=1){e.jy=0;e.hd=0;for(let i=e.par;i<5;i+=2){const x=LANES[i];foRect(e,x,-5,.6,7.5,0,.9);for(let j=0;j<5;j++){const z=lerp(-11.5,1.4,j/4);SG.beam(x,0,z,x+rnd(-.3,.3),2.4,z,0x9ff3ff,.7,.35,1);fx.debris(x,.2,z,BOSS[1].deb,2,4,.15)}}foSlam(e,0,e.z,.35);e.mt=0;e.par^=1;if(++e.q0>=N){e.tchg=0;return 1}}}}],
[/* SCOLOPENDRA MADRE */
 /* trenata: scende sulla strada a serpentina con tutto il corpo */
 (e,dt)=>{const T=foTT();e.wv=1;e.fv=0;if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3);e.tchg=u;foAt(e,foWave(e,-21),-21,6,dt);foTrail(e,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else{foTrail(e,1);e.tchg=.3;const u=sat(e.mt/1.35);e.z=lerp(-21,15,u);e.x=e.bx=foWave(e,e.z);for(let k=-1;k<11;k++){const z=e.z+(k<0?2.5:1.4-k*1.05);if(z<2&&z>-2)foRect(e,foWave(e,z),z,.68,.5)}if(SV.fx&&Math.random()<dt*30)fx.smoke(e.x,.1,Math.min(0,e.z),PL.dust,1,.5);if(u>=1){e.wv=0;return 1}}},
 /* arco: si stende di traverso su tutta la strada e lascia un solo passaggio, sotto la pancia */
 (e,dt)=>{if(e.mp===0){if(e.mt<=dt){const n=foNear();let g;do g=rint(0,4);while(g===n||Math.abs(g-n)>3);e.gx=LANES[g];SND.ar('bossCharge',e.x,.8)}foAt(e,e.sd*13,-30,5,dt);e.fv=e.sd*Math.PI/2;e.tchg=.4;if(e.mt>.6){e.arc=1;e.hd=0;foPh(e,1)}}
  else{const c=e.sd*3.85;e.x=e.bx=e.mt<.55?lerp(e.sd*13,c,E.outC(e.mt/.55)):c;e.z+=Math.max(S,8)*dt;e.fv=e.sd*Math.PI/2;e.tchg=0;const a=e.gx-1.12,b=e.gx+1.12,u=sat(1+e.z/30),z0=Math.min(e.z,0),L=[[-4.2,a],[b,4.2]];
   if(e.z<1.2)for(const [p,q] of L)if(q-p>.2)fzRect((p+q)/2,(z0+1.4)/2,(q-p)/2,Math.max(.7,(1.4-z0)/2),.35+.6*u);
   if(e.z>-1.6&&e.z<1.6)for(const [p,q] of L)if(q-p>.2)foRect(e,(p+q)/2,e.z,(q-p)/2,.6);if(e.z>8){e.arc=0;return 1}}},
 /* uova: attraversa davanti e depone file di uova; si possono rompere a colpi */
 (e,dt)=>{e.fv=-e.sd*Math.PI/2;if(e.mp===0){foAt(e,e.sd*5,-23,6,dt);e.tchg=sat(e.mt/.5);if(e.mt>.5){e.q0=0;foPh(e,1)}}
  else{const N=cycle<2?3:4,T=.62*N,u=sat(e.mt/T);e.x=e.bx=lerp(e.sd*5,-e.sd*5,u);e.z=damp(e.z,-23,4,dt);if(e.q0<N&&e.mt>e.q0*.62+.2){e.q0++;ptRow('uovo',-21,ptSafe(e.st1||(e.st1={l:foNear()}),cycle<1?3:2,0,4),{v:0,d:e.d.dmg*.7,hp:6*D.hp,px:1,w:.5,hz:.5,bob:null});SND.bx('spit',e.x,e.z)}if(u>=1){e.tchg=0;e.sd*=-1;return 1}}}],
[/* SALAMANDRA DI MAGMA */
 /* balzo: ti salta addosso, poi rimbalza dall'altra parte */
 (e,dt)=>{const T=foTT();if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3.2);foAt(e,e.sd*4.2,-10.5,5,dt);e.fv=Math.atan2(e.tx-e.x,-e.z);e.tchg=u;fzDisc(e.tx,-.3,1.5,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;e.x0=e.x;e.z0=e.z;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else if(e.mp===1){fzDisc(e.tx,-.3,1.5,1);const u=sat(e.mt/.5);e.x=e.bx=lerp(e.x0,e.tx,u);e.z=lerp(e.z0,-.8,u);e.jy=Math.sin(u*Math.PI)*4.6;if(u>=1){e.jy=0;foDisc(e,e.tx,-.3,1.5);foSlam(e,e.tx,-.3,.45);fx.ring(e.tx,.06,-.3,0xff6a00,2.2,.4);for(let k=0;k<8;k++)SG.beam(e.tx,.2,-.3,e.tx+Math.cos(k*.785)*2,1.2,-.3+Math.sin(k*.785)*2,0xffb000,.4,.3,1);e.sd*=-1;e.x0=e.x;e.z0=e.z;foPh(e,2)}}
  else{const u=sat((e.mt-.14)/.5);e.x=e.bx=lerp(e.x0,e.sd*4.2,u);e.z=lerp(e.z0,-10.5,u);e.jy=Math.sin(u*Math.PI)*3;e.fv=Math.PI;if(u>=1){e.jy=0;if(e.rep-->0)foPh(e,0);else return 1}}},
 /* fiammata: un getto di fuoco che ti insegue finche' non finisce */
 (e,dt)=>{e.fv=Math.atan2((e.tx||0)-e.x,-e.z);foAt(e,0,-13.5,5,dt);const zz=e.z+2.6,hit=()=>{const k=(3-zz)/-zz;return e.x+(e.tx-e.x)*k};if(e.mp===0){const u=sat(e.mt/.95);if(e.mt<=dt){e.tx=R.x;SND.ar('bossCharge',e.x,.95)}e.tx=damp(e.tx,R.x,3,dt);e.tchg=u;fzBand(e.x,zz,hit(),3,.16+.32*u,u);if(u>=1){e.tk=0;SND.ar('wfErupt',0);foPh(e,1)}}
  else{const T=1.7+.1*cycle,v=1.9+.2*cycle;e.tx+=clamp(R.x-e.tx,-v*dt,v*dt);e.tchg=1;const bx=hit(),dx=bx-e.x,L=Math.hypot(dx,3-zz),ry=Math.atan2(dx,3-zz);fzBand(e.x,zz,bx,3,.48,1);e.tk-=dt;if(e.tk<=0&&!dying&&fzOver(R.x,(e.x+bx)/2,(zz+3)/2,.48,L/2,ry)){e.tk=.5;hurt(e.d.dmg*.34,true)}
   e.q1=(e.q1||0)-dt;if(e.q1<=0){e.q1=.045;SG.beam(e.x,1.4,zz,bx,.5,3,Math.random()<.5?0xff6a00:0xffb000,.95,.14,1);const k=Math.random();SG.add({x:lerp(e.x,bx,k)+rnd(-.3,.3),y:.5,z:lerp(zz,3,k),vx:rnd(-.6,.6),vy:rnd(1,3),vz:4,life:.4,s0:.34,s1:.05,c:CC(Math.random()<.4?0xfff07a:0xff6a00),k:.9,scroll:0})}if(e.mt>T){e.tchg=0;return 1}}},
 /* colata: lascia lunghe lingue di lava su due o tre corsie */
 (e,dt)=>{if(e.mp===0){if(e.mt<=dt){const n=foNear(),N=cycle<2?2:3,s=[n];while(s.length<N){const k=rint(0,4);if(!s.includes(k))s.push(k)}e.ls=s;e.q0=0;SND.ar('bossCharge',e.x,.7)}foAt(e,LANES[e.ls[0]],-24,6,dt);e.fv=Math.PI;e.tchg=sat(e.mt/.7);if(e.mt>.7)foPh(e,1)}
  else{const x=LANES[e.ls[Math.min(e.q0,e.ls.length-1)]];foAt(e,x,-24,9,dt);e.fv=Math.PI;if(e.q0<e.ls.length&&e.mt>.34){e.mt=0;for(let k=0;k<4;k++)ptOb('lava',LANES[e.ls[e.q0]],-24-k*4,{d:e.d.dmg*.4,px:1,w:.6,hz:2,tick:.5});fx.debris(e.x,.3,e.z,BOSS[3].deb,6,4,.15);SND.ar('bossSlam3',e.x);e.q0++}if(e.q0>=e.ls.length&&e.mt>.8){e.tchg=0;return 1}}}],
[/* MANTA DELLE MAREE */
 /* volo radente: passa bassa e inclinata, larga piu' di due corsie */
 (e,dt)=>{const T=foTT();if(e.mp===0){const u=sat(e.mt/T);if(e.mt<=dt){const n=foNear();e.tx=LANES[clamp(n+pick([-1,0,0,1]),1,3)];SND.ar('bossCharge',e.x,T)}foAt(e,e.tx,-18,5,dt);e.fv=0;e.jy=1.5*u;e.bk=u;e.tchg=u*.5;fzBand(e.tx,-14,e.tx,4,1.7,u);if(u>=1){e.hd=0;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else{fzBand(e.tx,-14,e.tx,4,1.7,1);const d=foRun(e,e.tx,-18,e.tx,10,.68);e.jy=lerp(1.5,-.5,sat(e.mt/.3));e.bk=1;foRect(e,e.x,e.z,1.7,1.3);if(!e.sk1&&e.z>-1){e.sk1=1;shake(.25);HAPT.play([30,20]);for(let k=0;k<6;k++)fx.spark(e.x+rnd(-1.6,1.6),.1,0,0x6ae0c0,3,6)}if(d){e.sk1=0;e.bk=0;e.jy=0;e.sd*=-1;return 1}}},
 /* marea: onde larghe quanto la strada, con un varco che cambia posto */
 (e,dt)=>{e.fv=0;foAt(e,0,-19,5,dt);e.jy=Math.sin(e.mt*7)*.5+.8;if(e.mp===0){e.tchg=sat(e.mt/.6);if(e.mt>.6){e.q0=0;e.mt=1;e.mp=1}}
  else{const N=cycle<2?2:3;if(e.q0<N&&e.mt>1.05){e.mt=0;e.q0++;const st=e.st1||(e.st1={l:foNear()});ptRow('marea',e.z+2,ptSafe(st,cycle<2?2:1,0,4),{v:1.5,d:e.d.dmg*.8,px:1,w:.7,hz:.45});e.pu=1;SND.ar('bossSlam4',0);shake(.15)}if(e.q0>=N&&e.mt>.7){e.jy=0;e.tchg=0;return 1}}},
 /* ombra: si immerge sotto la strada, ti segue e sbuca dal basso */
 (e,dt)=>{if(e.mp===0){const u=sat(e.mt/.6);foAt(e,e.sd*2.4,-7,4,dt);e.fv=0;e.jy=Math.sin(u*2.2)*2.2-u*u*9;e.tchg=.3;if(u>=1){fx.ring(e.x,.06,e.z,0x6ae0c0,2.4,.5);SND.warp&&SND.warp(e.x,e.z);e.tx=e.x;e.tz=e.z;foPh(e,1)}}
  else if(e.mp===1){const T=1.5+.12*cycle,v=4.4+.35*cycle;e.jy=-8;e.inv=true;/* sott'acqua non si colpisce */e.tx+=clamp(R.x-e.tx,-v*dt,v*dt);e.tz=damp(e.tz,0,3.2,dt);e.x=e.bx=e.tx;e.z=e.tz-.5;fzDisc(e.tx,e.tz,1.15,.35*sat(e.mt/T));if(SV.fx&&Math.random()<dt*26)SG.add({x:e.tx+rnd(-1,1),y:.1,z:e.tz+rnd(-1,1),vx:0,vy:rnd(1,2.4),vz:0,life:.5,s0:.12,s1:0,c:CC(0x6ae0c0),k:.9,scroll:1});if(e.mt>T){SND.ar('bossCharge',e.tx,.6);foPh(e,2)}}
  else if(e.mp===2){const T=foTT()*.6,u=sat(e.mt/T);e.jy=-8;fzDisc(e.tx,0,1.15,.4+.6*u);if(u>=1){e.hd=0;foDisc(e,e.tx,0,1.15,1.1);foSlam(e,e.tx,0,.45);for(let k=0;k<9;k++)SG.beam(e.tx+Math.cos(k*.7)*.8,0,Math.sin(k*.7)*.8,e.tx+Math.cos(k*.7)*1.7,3.4,Math.sin(k*.7)*1.7,0x6ae0c0,.5,.4,1);foPh(e,3)}}
  else{const u=sat(e.mt/.7);e.inv=false;e.jy=lerp(-7,7,E.outC(u));e.x=e.bx=e.tx;e.z=lerp(-.5,-5,u);e.fv=0;if(u>=1){if(cycle>=1&&e.rep-->0)foPh(e,0);else return 1}}}]];
/* zigzag dell'armadillo: bordi a FOX, un bordo ogni FOH metri, passa per e.tx a z 0 andando verso -e.sd. foZigZ lo segna in rosso */
const FOX=3.75,FOH=9.6;
function foZig(e,z){const v=-e.sd,p=((e.tx*v+FOX)/(2*FOX)+z/FOH)%2,q=p<0?p+2:p;return v*(q<1?-FOX+2*FOX*q:FOX-2*FOX*(q-1))}
function foZigZ(e,u){const o=((e.tx*-e.sd+FOX)/(2*FOX))*FOH,L=[-15];for(let k=-3;k<3;k++){const z=k*FOH-o;if(z>-15&&z<5)L.push(z)}L.push(5);for(let i=0;i<L.length-1;i++)if(L[i+1]-L[i]>.05)fzBand(foZig(e,L[i]),L[i],foZig(e,L[i+1]),L[i+1],.85,u)}
/* corsia che si spacca: lastre che saltano su una dopo l'altra */
function foCrack(x){shake(.16);SND.ar('bossSlam0',x/4);for(let j=0;j<4;j++){const z=1.2-j*4;fx.debris(x,.2,z,BOSS[0].deb,5,5,.17);if(j%2)vxBurst('sabbia',x,.35,z,.75,{ring:false})}
 for(let j=0;j<5;j++){const m=get('fslb',foSlMk);m.position.set(x+rnd(-.12,.12),-2,1.3-j*3.1);m.rotation.set(rnd(-.25,.25),rnd(0,6),rnd(-.2,.2));FSL.push({m,t:-j*.035})}}
const FSL=[];/* lastre: salgono, restano un attimo, ricadono */
function foSlMk(){feGeo();const g=new THREE.Group(),b=feMat(g),C=FED;fePart({},'c0_sl',g,b,a=>{a('cn4',C.sl,0,.1,0,.95,1.9,.7,.12,.4,.1);a('cn4',C.st,.34,-.1,.2,.7,1.3,.6,.2,0,-.4);a('cn4',C.sd,-.36,-.15,-.1,.65,1.2,.55,-.1,0,.42)});return g}
/* spine e lastre pronte prima della corsa: nessuno scatto al primo colpo */
function foWarm(){for(const[k,f,n]of[['spna',foSpMk,3],['fslb',foSlMk,10]]){if(pools[k]&&pools[k].length)continue;const L=[];for(let i=0;i<n;i++)L.push(get(k,f));for(const m of L)put(k,m)}}
function foSlTick(dt){for(let i=FSL.length-1;i>=0;i--){const h=FSL[i];h.t+=dt;h.m.position.z+=S*dt;const u=h.t/.62;h.m.position.y=u<0?-2:lerp(-1.3,.55,u<.2?E.outC(u/.2):1-E.inC((u-.2)/.8));if(u>=1){put('fslb',h.m);FSL.splice(i,1)}}}
/* spine lanciate: volano dritte lungo la riga rossa. Colpiscono una volta per ventaglio */
const FSP=[];
function foSpMk(){const g=new THREE.Group(),a=new THREE.Group();g.add(a);const m=P('cone',GLE(0xf2e4c8),.34,1.7,.34,0,0,0,a);m.rotation.x=HPI;const b=P('cone',GLE(0xb0763e),.4,.5,.4,0,0,-.7,a);b.rotation.x=HPI;rdHull(a,0xff2a2a,.14);return g}
function foSpine(e,x){const m=get('spna',foSpMk),z=e.z+2,dx=x-e.x,L=Math.hypot(dx,e.z);m.visible=true;m.position.set(e.x+dx/L*2,1,z);m.rotation.set(0,Math.atan2(dx,-e.z),0);scene.add(m);FSP.push({m,vx:dx/L*34,vz:-e.z/L*34,n:e.q0,x0:e.x,z0:e.z})}
function foSpEnd(i){const h=FSP[i];put('spna',h.m);FSP.splice(i,1)}
function foSpTick(e,dt){for(let i=FSP.length-1;i>=0;i--){const h=FSP[i],p=h.m.position,z=p.z;p.x+=h.vx*dt;p.z+=h.vz*dt;p.y=lerp(1,.62,sat((p.z+15)/14));h.m.rotation.z+=dt*14;if(e&&p.z<3&&h.n!==h.hit){if(e.hn!==h.n){const hd=e.hd;e.hd=0;foRect(e,p.x,(z+p.z)/2,.27,.45+(p.z-z)/2,h.m.rotation.y,.75);if(e.hd)e.hn=h.n;e.hd=hd}}
  if(p.z>3.4){vxPix(8,p.x,.3,p.z,4,4);foSpEnd(i)}}}
/* serpentina: x del corpo alla distanza z (a z 0 passa sulla mira) */
const foWave=(e,z)=>e.tx+1.25*Math.sin(z*.34)*sat(1.2-Math.abs(z)/60);
function foTrail(e,u){for(let k=0;k<9;k++){const a=-15+k*2.1,b=a+2.1;fzBand(foWave(e,a),a,foWave(e,b),b,.68,u,1)}}
/* scheggia che cade sul punto segnato */
function foShard(x,T){const m=arObj(1);m.position.set(x,40,0);FSH.push({m,x,T,t:0,sd:Math.random()<.5?-1:1})}
function foShardTick(e,dt){for(let i=FSH.length-1;i>=0;i--){const h=FSH[i];h.t+=dt;const u=sat(h.t/h.T);fzDisc(h.x,0,1,u);/* piu' largo del rover, altrimenti il segno resta nascosto sotto */arFall(h.m,h.x,0,sat((u-.3)/.7),h.sd,dt,1);if(u>=1){e.hd=0;foDisc(e,h.x,0,1,.6);arLand(1,h.x,0);arStick(h.m,1,h.x,0);FSH.splice(i,1)}}}
function foBag(e){if(!e.bag||!e.bag.length){e.bag=[0,1,2].sort(()=>Math.random()-.5);if(e.bag[2]===e.mvn)e.bag.reverse()}return window.__fom!=null?window.__fom:e.bag.pop()}
function foChase(e,dt){e.ft+=dt;foHud(e);const X=4.4,pl=+e.type.slice(6);fzBegin();const r=foChase1(e,dt,X,pl);foShardTick(e,dt);foSpTick(e,dt);foSlTick(dt);fzEnd();return r}
function foChase1(e,dt,X,pl){
 if(e.z<-6&&!(e.jy<-1)&&SV.fx&&Math.random()<dt*10)fx.smoke(e.x+rnd(-.8,.8),.1,e.z+rnd(0,1.5),pl===4?0x4a3a80:PL.dust,1,.45);
 if(e.fs==='in'){const u=sat(e.ft/FOT),v=sat((u-.4)/.55);e.x=e.bx=lerp(e.sd*6.2,e.sd*X,E.ioC(v));e.z=u<.4?lerp(17,6.5,E.outQ(u/.4)):lerp(6.5,-13,E.ioC(v));if(u>=1){e.fs='run';e.ft=0;e.cd=.7}return 0}
 if(e.fs==='run'){e.fv=null;e.x=e.bx=damp(e.x,e.sd*(X+Math.sin(e.t*1.3)*.4),3,dt);e.z=damp(e.z,-13+Math.sin(e.t*.8)*1.5,2,dt);e.cd-=dt;if(e.cd<=0&&!dying){e.mvn=foBag(e);e.fs='mv';e.ft=0;e.mt=0;e.mp=0;e.hd=0;e.hn=-1;e.sk1=0;e.st1=null;e.tx=R.x;e.rep=(cycle<1?0:cycle<3?1:2)+(run.asc?1:0)}return 0}
 if(e.fs==='mv'){e.mt+=dt;if(FOM[pl][e.mvn](e,dt)){e.fs='back';e.ft=0;e.x0=e.x;e.z0=e.z;e.jy0=e.jy||0;e.tchg=0;e.bk=0;e.wv=0;e.arc=0}return 0}
 if(e.fs==='back'){const u=sat(e.ft/.85),b=e.z0>2;e.fv=Math.PI;e.x=e.bx=b?(u<.3?lerp(e.x0,e.sd*6.6,u/.3):lerp(e.sd*6.6,e.sd*X,(u-.3)/.7)):lerp(e.x0,e.sd*X,E.ioC(u));e.z=lerp(e.z0,-13,E.ioC(u));e.jy=lerp(e.jy0,0,E.ioC(u));if(u>=1){e.fs='run';e.cd=rnd(.35,.75)-.05*cycle}return 0}
 return 0}
/* ---------- guardiani ---------- */
function foVolley(e,n,sp){const base=Math.atan2(R.x-e.x,-e.z);for(let k=0;k<n;k++){const a=base+(k-(n-1)/2)*sp;eShot(e.x+Math.sin(a),e.d.my||2,e.z+1.4,Math.sin(a)*9.5,Math.cos(a)*9.5,e.d.dmg*.5,0,ENEMY['boss'+SV.planet].ek)}eFlash(e.x,e.d.my||2,e.z+1.4,e.d.acc,2,.18);SND.ar('bossShot',e.x);e.pu=1}
/* armadillo: cammina, si impenna e pesta (scossa), si china e lancia le spine (ventaglio), si chiude: i due scudi si piegano uno verso l'altro e a meta' strada subentra la palla */
function foArma(e,dt,yy,c){const r=e.r,mv=e.fs==='mv',M=mv?e.mvn:-1,ball=M===0&&(e.mp>0||e.tchg>.1)||e.fs==='back'&&e.z0>2&&e.ft<.7||e.fs==='in'&&e.ft<FOT*.45?1:0,q=r.cu=damp(r.cu==null?ball:r.cu,ball,ball?14:9,dt),w=e.t*12,go=M===1||M===2?0:1;
 r.go=damp(r.go==null?1:r.go,go,8,dt);r.re=damp(r.re||0,M===1?c:0,M===1&&c>.02?9:22,dt);r.bw=damp(r.bw||0,M===2?.35+.65*c:0,8,dt);e.lk=damp(e.lk||0,0,2.2,dt);e.bq=damp(e.bq||0,0,9,dt);const h=e.fl>0?1:0;r.hh=damp(r.hh||0,h,h?30:8,dt);
 /* palla */
 const bv=q>.55;r.bl.visible=bv;r.bd.visible=!bv;r.sp=(r.sp||0)+dt*(M===0&&e.mp===0?7+13*c:M===0?16:11)*sat(q*1.4);r.br.rotation.x=r.sp;const bs=.86+.14*sat((q-.55)/.35);r.bl.scale.set(bs*(1-.28*e.bq),bs*(1+.12*e.bq),bs*(1+.12*e.bq));r.bl.position.y=1.72+(M===0&&e.mp===0?Math.abs(Math.sin(e.t*17))*.14*c:0)+e.bq*.35;
 /* corpo */
 const st=Math.abs(Math.sin(w))*.13*r.go,B=r.bd;B.position.y=st-.12*r.bw;B.scale.setScalar(1.12-.3*q);B.rotation.x=-r.re*.62+r.bw*.16+q*.25;B.rotation.z=Math.sin(w)*.045*r.go;
 r.fs.rotation.x=q*1.15+r.bw*.42+Math.sin(w)*.03*r.go-r.hh*.12;r.rs.rotation.x=-q*1.15+r.bw*.1-Math.sin(w+.8)*.03*r.go;
 r.bn.forEach((b,i)=>{const s=1+.035*Math.sin(w-i*1.1)*r.go+.05*r.hh+.05*r.bw*Math.sin(e.t*30+i);b.scale.set(s,s,1);b.position.y=.06+q*.12});
 r.sk.forEach((k,i)=>{const s=Math.max(.02,(.82+.1*Math.sin(w-i)*r.go+.32*(r.bw+r.re)+.25*r.hh)*(1-sat(e.lk*1.25)));k.scale.set(1+(s-1)*.22,1+(s-1)*.22,Math.min(1,s));if(s<.05)k.scale.setScalar(.5)});
 r.head.rotation.set(-.05+Math.sin(w*.5)*.06+q*1.2-r.re*.25+r.bw*.55,go?Math.sin(e.t*3)*.16:Math.sin(e.t*2)*.05,0);r.ears.forEach((k,i)=>{k.rotation.x=-.1-.5*c-.25*r.hh+Math.sin(e.t*9+i*2)*.08});
 r.ts.forEach((k,i)=>{k.rotation.y=Math.sin(e.t*5-i*.7)*.2;k.rotation.x=(i?.05:.12)+r.re*.12-q*.5});
 r.legs.forEach((l,i)=>{const f=i<2;l.rotation.x=l.rotation.x*r.go+(f?-r.re*1.15:r.re*.62)+q*(f?1:-1);l.rotation.z=(1-r.go)*(i%2?-1:1)*.22;const k=l.userData.q;k.rotation.x=k.rotation.x*r.go+(f?r.re*.7:-.1*r.re)-q*.8});
 return yy-.4}
function foAnim(e,dt,yy){const r=e.r,t=e.type,m=e.m,B=r.body,c=e.tchg||0;
 if(t==='lume'){r.core.rotation.y+=dt*4;r.ring.rotation.z+=dt*3;return yy+Math.sin(e.t*3)*.25}
 if(t.startsWith('caccia')){const pl=+t.slice(6),w=e.t*(c>.05?8:12);yy+=(pl===4?1.3:.4)+(e.jy||0);/* corre in avanti (-z) di fianco alla strada, con la testa verso il rover; quando attacca si gira */
  const want=e.fv!=null?e.fv:Math.PI+e.sd*(.3+.7*c);let df=want-m.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));m.rotation.y+=df*Math.min(1,dt*10);if(!e.ry0){e.ry0=1;m.rotation.y=Math.PI}
  r.legs.forEach((l,k)=>{const a=Math.sin(w+[0,3.1,3.4,.4][k%4]);l.rotation.x=a*.7;if(l.userData.q)l.userData.q.rotation.x=Math.max(0,-a)*.9});
  if(pl===0)yy=foArma(e,dt,yy,c);
  else if(pl===1){/* op = quanto e' aperto il fiore; le schegge lanciate mancano finche' non ricrescono */const mv=e.fs==='mv',fl=mv&&e.mvn>0,op=e.op=damp(e.op||0,fl?1:0,fl?7:5,dt),q0=e.q0||0;
   if(e.q9!==q0){if(fl&&q0>(e.q9||0)){e.lk=1}e.q9=q0}e.lk=damp(e.lk||0,0,3.2,dt);
   r.fc.rotation.y=op*HPI;r.fc.position.y=2+op*.75;r.wh.rotation.x+=dt*lerp(mv&&e.mvn===0&&e.mp===1?17:9+7*c,1.1,op);B.rotation.z=(1-op)*Math.sin(e.t*2.3)*.1;yy+=(1-op)*Math.abs(Math.sin(e.t*9))*.08;
   r.sh.forEach((h,k)=>{const out=fl&&(e.mvn===1?e.mp===1&&k<q0*1.5:e.lk>.55);h.sc=damp(h.sc==null?1:h.sc,out?0:1,out?22:4,dt);h.rotation.z=(k%2?.17:-.17)*(1-op)-op*(.62+.16*Math.sin(e.t*3+k)-c*.3)-e.lk*.3;h.position.y=.84+op*.12+c*.1;h.scale.setScalar(Math.max(.01,h.sc))});
   const p=1+.08*Math.sin(e.t*7)+op*.35+c*.25+e.lk*.3;r.co.scale.setScalar(p);r.co.rotation.x=e.t*1.3;r.co.rotation.z=e.t*.9}
  else if(pl===2){r.seg.forEach((q,k)=>{const z=1.4-k*1.05;if(e.wv){q.position.x=foWave(e,e.z+z)-e.x;q.rotation.y=1.25*.34*Math.cos((e.z+z)*.34);q.position.y=1.1+Math.sin(e.t*12-k)*.08}else if(e.arc){const d=(e.x+z*Math.sin(m.rotation.y)-e.gx)/1.35;q.position.x=0;q.rotation.y=0;q.position.y=1.05+2.9*Math.exp(-d*d*d*d)+Math.sin(e.t*8-k)*.06}else{q.position.x=Math.sin(e.t*7-k*.6)*.45;q.position.y=1.1+Math.sin(e.t*9-k*.8)*.16+(k<4?c*1.2*(4-k)*.3:0);q.rotation.y=Math.cos(e.t*7-k*.6)*.3}for(const l of q.children)if(l.userData.s)l.rotation.z=-l.userData.s*(.5+.35*Math.sin(e.t*22+k))});r.head.position.y=1.25+c*1.5;r.head.position.x=e.wv?foWave(e,e.z+2.5)-e.x:e.arc?0:Math.sin(e.t*7+.6)*.4}
  else if(pl===3){r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*8-k*.7)*.12*k});r.jaw.rotation.x=.15+c*.6+.1*Math.sin(e.t*8);r.head.rotation.y=Math.sin(e.t*4)*.15}
  else{const f=Math.sin(e.t*5);B.rotation.z=damp(B.rotation.z,(e.bk||0)*1.12*(e.sd<0?-1:1),9,dt);r.wings.forEach(q=>{q.rotation.z=q.userData.s*(f*(e.bk?.08:.35)+c*.5);q.userData.v.rotation.z=q.userData.s*Math.sin(e.t*5-.8)*.5});r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*4-k*.6)*.12*k;q.position.y=Math.sin(e.t*5-k*.5)*.06*k});yy+=f*.25;if(SV.fx&&Math.random()<dt*20)SG.add({x:e.x+rnd(-2,2),y:yy+2,z:e.z+rnd(-1,1),vx:0,vy:.6,vz:0,life:.8,s0:.1,s1:0,c:CC(0xd8fff0),k:.8,scroll:1})}
  return yy}
 return GUA[+t.charAt(4)](e,dt,yy+(t.startsWith('mini4')?0:e.jy||0))}
function foDie(e){const t=e.type,x=e.x,z=e.z;arWarnHide();if(t.startsWith('caccia')){fzHide();for(const o of PTO)if(o.px)o.z=99}else if(e.d.mid){fzHide();guEnd(e);guThClear();guCorpse(e)}PT.lanes=[];
 if(t==='lume'){SG.flash(x,1.2,z,PT_RK[SV.planet][2],2.4,.25);return}
 if(t==='mini4b'){fx.portal(x,2.4,z,0xff7ae0,.5);if(e.own&&!e.own.dead&&phase==='run')for(let k=0;k<4;k++){const a=(k-1.5)*.35+Math.atan2(R.x-x,-z);eShot(x,2,z+1,Math.sin(a)*8,Math.cos(a)*8,e.d.dmg*.45,0,'ev')}return}
 if(!foAlive()){foHud(null);timeScale=.4;AR.slowT=performance.now()+500;SND.ar('bossDie',x);flashScreen('#ffffff',.6,.5)}
 shake(.45);for(let k=0;k<6;k++)setTimeout(()=>{if(state==='play'||state==='pick'){const id=vxBigId(e);vxPop(x+rnd(-1.5,1.5),rnd(.6,3.4),z+rnd(-1,1),rnd(.6,1.1),GHR[id],id)}},k*90);
 if(t.startsWith('caccia')){toast($t(`${foName(e).n}: abbattuta!`,`${foName(e).n}: taken down!`,`${foName(e).n}: ¡abatido!`),'good');foPrize(e,1)}}
function foClear(){if(AR.fc){AR.fc=0;CIN.k=CIN.lk=0;cinOn(false)}arWarnHide();fzHide();guThClear();guCorpseEnd();for(const e of enemies)if(e.d.fo&&(e.ob||e.sp2))guEnd(e);foHud(null);PT.lanes.length=0;for(const e of enemies){if(e.q)e.q.length=0}}
