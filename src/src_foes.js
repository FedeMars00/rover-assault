//@@DATA
/* creature degli inseguimenti (caccia0..4), guardiani sulla strada (mini0..4), luci della zona segreta: d.fo = gestite qui; mid = "boss" solo per gli oggetti */
{const F=[[0x7a3416,0xff6a00],[0x6fa8e0,0x9ff3ff],[0x3c9a2a,0xd8ff3c],[0x2a1a17,0xff6a00],[0x7a3ac8,0xd8fff0]];
F.forEach(([c,a],i)=>{if(i===1)c=0x7a5cff;if(i===2)c=0xff3cac;ENEMY['caccia'+i]={hp:430,spd:0,r:2.4,y:0,xp:10,coin:[9,13],dmg:16,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a};
 if(i===1)c=0x6fa8e0;if(i===2)c=0x3c9a2a;ENEMY['mini'+i]={hp:560,spd:0,r:1.45,y:0,xp:12,coin:[10,14],dmg:18,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a,my:2}});
ENEMY.mini2b={hp:170,spd:0,r:1,y:0,xp:4,coin:[2,4],dmg:14,col:0x3c9a2a,acc:0xff3cac,cus:1,boss:1,mid:1,fo:1,boom:0xff3cac,my:1.4};
ENEMY.mini4b={hp:46,spd:0,r:1.2,y:0,xp:1,coin:[1,2],dmg:14,col:0x7a3ac8,acc:0xff7ae0,cus:1,fo:1,boom:0xff7ae0,my:2};
ENEMY.lume={hp:12,spd:2.4,r:.5,y:1.2,xp:1,coin:[5,8],dmg:0,col:0xffffff,acc:0x00e5ff,cus:1,fo:1,boom:0x00e5ff}}
const FON={caccia:[['Falciatrice','Harvester','Rotola lungo la tua corsia, falcia mezza strada o lancia lame: colpisce solo dove è rosso.','It rolls down your lane, cuts half the road or throws blades: it only hits where it’s red.'],
 ['Cervo di Vetro','Glass Stag','Carica in diagonale, fa piovere schegge su di te e spacca le corsie a turno: non fermarti mai.','It charges diagonally, rains shards on you and cracks lanes in turn: never stand still.'],
 ['Scolopendra Madre','Mother Centipede','Quando si stende sulla strada passa sotto l’arco del corpo. Le uova si rompono a colpi.','When it stretches across the road, go under the arch of its body. Shoot the eggs to break them.'],
 ['Salamandra di Magma','Magma Salamander','La fiammata ti segue: spostati sempre dallo stesso lato. Evita le lingue di lava.','Its flame follows you: keep moving the same way. Avoid the tongues of lava.'],
 ['Manta delle Maree','Tide Manta','Se sparisce sotto la strada, l’ombra rossa ti segue: scappa quando si ferma.','If it dives under the road, the red shadow follows you: run when it stops.']],
mini:[['Magnete','The Magnet','Ti tira verso la corsia rossa e ci lascia cadere un blocco: sterza dalla parte opposta.','It pulls you toward the red lane and drops a block there: steer the other way.'],
 ['Il Vetraio','The Glassmaker','Le lastre fermano i tuoi colpi: rompile o passa dal varco.','The slabs block your shots: break them or take the gap.'],
 ['Rovo Matrigno','Stepmother Bramble','A metà vita si divide in due: finisci prima quello che ha meno vita.','At half health it splits in two: finish off the weaker half first.'],
 ['Il Fucinatore','The Smith','Martella le corsie una dopo l’altra: una resta sempre libera.','It hammers the lanes one after another: one always stays clear.'],
 ['Trino','Trine','Solo uno dei tre è vero: ha il cuore bianco che pulsa.','Only one of the three is real: its white heart pulses.']]};
//@@CODE
/* ================= INSEGUIMENTI E GUARDIANI =================
 Tutti costruiti da foBuild (dentro buildEnemy, parti animate in r), mossi da foBeh, disegnati da foAnim. Corsie rosse = arWarn (come i boss). */
const foName=e=>{const k=e.type.startsWith('caccia')?'caccia':'mini',i=+e.type.replace(/\D+/,'').charAt(0)||0,f=FON[k][i];return f?{n:$t(f[0],f[1]),tip:$t(f[2],f[3])}:null};
const foAlive=()=>enemies.some(e=>!e.dead&&e.d.mid);
function foBuild(t,g,b,dk,r,d){const acc=GL(d.acc),i=+(t.replace(/\D+/,'').charAt(0)||0);
 if(t==='lume'){r.core=P('oct',GL(PT_RK[SV.planet][2]),.5,.8,.5,0,0,0,g);r.ring=P('tor',ADDM(0xffffff),1,1,1,0,0,0,g);r.ring.rotation.x=1.2;return}
 const B=new THREE.Group();g.add(B);r.body=B;r.legs=[];r.seg=[];
 const bx=(m,sx,sy,sz,x,y,z,p,rx,ry,rz)=>{const o=P('box',m,sx,sy,sz,x,y,z,p||B);o.rotation.set(rx||0,ry||0,rz||0);return o},gp=(x,y,z,p)=>{const q=new THREE.Group();q.position.set(x,y,z);(p||B).add(q);return q};
 if(t==='caccia0'){/* Falciatrice: una ruota dentata alta quanto una casa con una cabina-teschio appesa al mozzo */const st=MS(0x3a1a10),lt=MS(0x8a8a8a);
  r.wh=gp(0,2.5,-.2);const w=P('cyl',b,4.4,.7,4.4,0,0,0,r.wh);w.rotation.z=Math.PI/2;P('cyl',st,3,.9,3,0,0,0,r.wh).rotation.z=Math.PI/2;P('cyl',acc,1,1.05,1,0,0,0,r.wh).rotation.z=Math.PI/2;for(let k=0;k<12;k++){const a=k*.5236,o=P('cone',lt,.8,1.15,.34,0,Math.cos(a)*2.55,Math.sin(a)*2.55,r.wh);o.rotation.x=a}for(let k=0;k<4;k++)bx(st,.96,.4,3.4,0,0,0,r.wh,k*.785);
  r.head=gp(0,2.3,2.3);bx(b,1.7,1.3,1.5,0,0,0,r.head);bx(st,1.9,.35,1.6,0,.75,-.1,r.head);for(const s of[-1,1]){bx(acc,.42,.3,.1,s*.42,.12,.78,r.head);bx(st,.3,.4,3.4,s*1.05,.1,-1.6,r.head)}for(let k=0;k<5;k++)P('cone',lt,.26,.6,.26,-.6+k*.3,-.82,.6,r.head).rotation.x=Math.PI;r.fl=flame(r.head,0,1.2,-1,.5,1.3,0xff6a00);r.fl.rotation.x=Math.PI}
 else if(t==='caccia1'){/* Cervo di Vetro: corpo di prismi, palco di cristalli */const ic=M(0xdff6ff),dp=MS(0xff6ec7);B.position.y=0;const bd=P('cyl6',b,1.5,3.1,1.4,0,3,-.2,B);bd.rotation.x=Math.PI/2;P('dode',dp,1.7,1.6,1.4,0,3.15,1.1,B);P('dode',dp,1.4,1.3,1.2,0,3,-1.5,B);
  r.head=gp(0,3.9,1.7);const nk=P('cyl6',b,.8,2,.8,0,.5,0,r.head);nk.rotation.x=.5;P('oct',ic,.8,.8,1.5,0,1.6,1,r.head);for(const s of[-1,1]){bx(acc,.1,.14,.2,s*.3,1.72,1.2,r.head);const q=gp(s*.25,2,.7,r.head);for(let k=0;k<5;k++){const c=P('oct',k%2?ic:acc,.24,1.5-.12*k,.24,s*(.3+k*.42),.5+k*.42,-.1*k,q);c.rotation.z=-s*(.9-.2*k)}}
  for(const s of[-1,1])for(const z of[1.1,-1.4]){const l=gp(s*.5,2.6,z);P('cyl6',dp,.42,1.5,.42,0,-.7,0,l);const q=gp(0,-1.4,0,l);P('cyl6',ic,.26,1.3,.26,0,-.55,0,q);P('box',acc,.34,.16,.42,0,-1.18,.05,q);r.legs.push(l);l.userData.q=q}}
 else if(t==='caccia2'){/* Scolopendra Madre: undici segmenti che ondeggiano, fiori sul dorso */const pk=GL(0xd8ff3c),dg=MS(0x5a1040);for(let k=0;k<11;k++){const q=gp(0,1.1,1.4-k*1.05),w=1.5-Math.abs(k-4)*.08;P('sph',k%2?b:dg,w,1.05,1.3,0,0,0,q);P('oct',k%3?dg:pk,.4,.7,.4,0,.62,0,q);for(const s of[-1,1]){const l=bx(MS(0xffffff),1.5,.12,.14,s*1.1,-.2,0,q,0,0,-s*.5);l.userData.s=s}r.seg.push(q)}
  r.head=gp(0,1.25,2.5);P('dode',b,1.8,1.3,1.6,0,0,0,r.head);for(const s of[-1,1]){P('cone',MS(0xffffff),.3,1.2,.3,s*.5,-.3,1.1,r.head).rotation.x=1.9;P('sph',acc,.4,.4,.4,s*.55,.42,.45,r.head);bx(dg,.07,.07,2,s*.4,.8,.9,r.head,-.6,s*.3)}}
 else if(t==='caccia3'){/* Salamandra di Magma */const ro=MS(0x4a3a3a),lv=GL(0xffb000);for(let k=0;k<8;k++){const q=gp(0,.95-k*.05,1-k*.95),w=k<3?1.8-.1*k:Math.max(.35,1.6-(k-2)*.24);P('dode',k%2?b:ro,w,w*.62,1.35,0,0,0,q);if(k<6)P('cone',acc,.34,1-.08*k,.5,0,w*.5,0,q);P('box',lv,w*.5,.06,.12,0,w*.3,.3,q);r.seg.push(q)}
  r.head=gp(0,1.1,2.2);P('dode',b,1.7,.9,1.8,0,0,0,r.head);r.jaw=gp(0,-.2,0,r.head);bx(ro,1.2,.24,1.5,0,-.12,.3,r.jaw);bx(lv,.9,.1,1.2,0,.04,.3,r.jaw);for(const s of[-1,1])P('sph',GL(0xfff07a),.34,.34,.34,s*.55,.4,.5,r.head);for(const s of[-1,1])for(const z of[.8,-1.9]){const l=gp(s*.8,.9,z);bx(ro,1.2,.34,.4,s*.5,-.2,0,l,0,0,-s*.5);bx(acc,.5,.12,.6,s*1,-.72,.1,l);r.legs.push(l)}}
 else if(t==='caccia4'){/* Manta delle Maree: ali larghissime, stelle sul dorso, coda lunga */const pl=MS(0xb07ae0),st=GL(0xd8fff0);B.position.y=2;P('oct',b,2.2,.8,3.6,0,0,0,B);P('oct',pl,1.4,.5,2.6,0,.25,0,B);r.wings=[-1,1].map(s=>{const w=gp(s*.6,0,.2);const a=P('oct',b,3,.3,2.4,s*1.3,0,0,w);a.rotation.y=s*.3;const v=gp(s*2.4,0,-.2,w);const c=P('oct',pl,2.4,.18,1.5,s*.8,0,-.3,v);c.rotation.y=s*.5;for(let k=0;k<4;k++)P('oct',k%2?acc:st,.2,.12,.2,s*(.4+k*.55),.2,-.5+(k%3)*.5,w);w.userData.v=v;w.userData.s=s;return w});for(let k=0;k<7;k++){const q=gp(0,0,-1.8-k*.7);P('oct',k%2?pl:b,.4-.04*k,.3-.03*k,1,0,0,0,q);r.seg.push(q)}r.head=gp(0,.1,1.7);for(const s of[-1,1]){P('sph',st,.26,.26,.26,s*.6,.1,0,r.head);P('cone',pl,.3,1,.3,s*.4,0,.5,r.head).rotation.x=Math.PI/2}}
 else if(t==='mini0'){/* Magnete: gru a quattro zampe con un magnete a ferro di cavallo che pende */const st=MS(0x3a1a10),lt=MS(0x8a8a8a);bx(b,2.6,1.1,1.8,0,2.6,-.4);bx(st,2,.5,1.4,0,3.3,-.5);bx(acc,1.4,.3,.1,0,2.75,.52);for(const s of[-1,1])for(const z of[-1.1,.4]){const l=gp(s*1.2,2.3,z);bx(st,.36,1.6,.36,s*.45,-.6,0,l,0,0,s*.5);bx(lt,.3,1.5,.3,s*.85,-1.7,0,l,0,0,-s*.12);bx(st,.7,.2,.8,s*.8,-2.3,.1,l);r.legs.push(l)}bx(b,.4,3.4,.4,0,4.6,-.4,B,.35);r.mag=gp(0,4.6,1.2);bx(st,.1,1.2,.1,0,.8,0,r.mag);const T=P('tor',GL(0xff2a2a),1.8,1.8,3.4,0,-.4,0,r.mag);for(const s of[-1,1])bx(lt,.44,.9,.5,s*.86,-1,0,r.mag)}
 else if(t==='mini1'){/* Vetraio: tunica di lastre, soffietto in bocca, bolla incandescente */const ic=M(0xdff6ff),dp=MS(0x1f4a8a);P('cone',dp,2.6,3,2.2,0,1.5,0,B);for(let k=0;k<8;k++){const a=k*.785,c=P('oct',k%2?ic:b,.6,1.7,.24,Math.cos(a)*1.05,1.1,Math.sin(a)*.95,B);c.rotation.y=-a+Math.PI/2}P('dode',b,1.2,1.2,1.1,0,3.3,0,B);P('cone',ic,1.3,1.2,1.3,0,4.2,0,B);for(const s of[-1,1])bx(acc,.24,.12,.1,s*.26,3.4,.56);r.arms=[-1,1].map(s=>{const a=gp(s*.9,2.7,.2);bx(dp,.3,.3,1.6,0,0,.7,a);return a});bx(MS(0x3a4a6a),.16,.16,2.4,0,2.9,1.6);r.bub=P('sph',M(0xff6ec7,{emissive:0x5a1040}),1,1,1,0,2.9,3,B)}
 else if(t==='mini2'||t==='mini2b'){/* Rovo Matrigno: groviglio con una bocca di petali */const k=t==='mini2'?1:.66,pk=M(0xff3cac),dg=MS(0x2a3a20);B.scale.setScalar(k);for(let i2=0;i2<7;i2++){const a=i2*.9,o=P('tor',i2%2?dg:b,2.4,2.4,5,0,1.6,0,B);o.rotation.set(a,a*1.7,0)}P('dode',dg,1.8,1.9,1.8,0,1.6,0,B);r.pet=[];for(let i2=0;i2<8;i2++){const a=i2*.785,q=gp(0,1.9,.9);q.rotation.z=a;P('oct',pk,.6,1.5,.2,0,.8,0,q);r.pet.push(q)}P('sph',acc,.9,.9,.7,0,1.9,1,B);for(let i2=0;i2<10;i2++){const a=i2*2.4;P('cone',MS(0x7a4a1a),.2,.8,.2,Math.cos(a)*1.4,1.6+Math.sin(a*1.3)*1.1,Math.sin(a)*1.1,B).rotation.set(a,0,a)}for(const s of[-1,1])for(const z of[-.6,.6]){const l=gp(s*.8,.9,z);bx(b,1.6,.22,.22,s*.7,-.3,0,l,0,0,-s*.7);r.legs.push(l)}}
 else if(t==='mini3'){/* Fucinatore: ciclope di basalto con una fornace nel petto e un martello enorme */const ro=MS(0x4a3a3a),lv=GL(0xffb000);for(const s of[-1,1]){const l=gp(s*.6,1.4,0);bx(ro,.7,1.4,.8,0,-.7,0,l);r.legs.push(l)}bx(b,2.6,1.9,1.5,0,2.4,0);bx(lv,1.2,.9,.1,0,2.4,.78);for(let k=0;k<3;k++)bx(ro,1.3,.12,.16,0,2.1+k*.3,.84);P('dode',ro,1.1,1,1,0,3.8,.1,B);P('sph',GL(0xfff07a),.42,.42,.3,0,3.85,.6,B);for(const s of[-1,1])P('cone',b,.4,1.1,.4,s*.6,4.4,0,B).rotation.z=-s*.5;r.arm=gp(1.6,3,0);bx(ro,.6,1.8,.6,0,-.8,0,r.arm);bx(MS(0x7a4a1a),.24,3.2,.24,0,-1.5,.9,r.arm,Math.PI/2);bx(MS(0x7a7a7a),1.5,1.2,1.2,0,-1.5,2.6,r.arm);bx(acc,1.56,.2,1.26,0,-1.5,2.6,r.arm);const a2=gp(-1.6,3,0);bx(ro,.6,1.7,.6,0,-.8,.1,a2);P('dode',ro,.8,.8,.8,0,-1.8,.2,a2)}
 else{/* Trino: maschera di pietra lunare con un cuore: bianco che pulsa nel vero, spento nelle copie */const pl=MS(0x8a1420),bn=M(0xf0e8e0);P('oct',b,1.5,3.6,1,0,2.4,0,B);P('oct',pl,2.4,1,1,0,3.1,-.1,B);P('sph',bn,1.1,1.5,.6,0,3.9,.3,B);for(const s of[-1,1])bx(MS(0x07040a),.26,.4,.1,s*.24,4,.6);r.hrt=P('oct',t==='mini4'?GL(0xffffff):MS(0x2a1a3a),.6,.9,.4,0,2.5,.6,B);r.ringO=new THREE.Group();r.ringO.position.set(0,1.5,0);B.add(r.ringO);for(let k=0;k<6;k++)P('oct',GL(0xff7ae0),.18,.42,.18,Math.cos(k*1.047)*1.35,0,Math.sin(k*1.047)*1.35,r.ringO);for(let k=0;k<5;k++){const q=gp(-.8+k*.4,1.1,0);P('oct',pl,.3,1.5,.2,0,-.4,0,q);r.legs.push(q)}}}
/* cartello rosso su una corsia da z0 a z1 */
function foWarn(i,x,z0,z1,u){const w=arWarn(i);w.visible=true;w.position.set(x,.05,(z0+z1)/2);w.scale.set(1.3,.02,Math.abs(z1-z0));w.userData.mat.opacity=(.2+.42*Math.abs(Math.sin(u*u*Math.PI*6)))*(.55+.45*u)}
const foNear=()=>LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0);
function foHud(e){const h=ui('midH');if(!e){if(!h.hidden)h.hidden=true;return}if(h.hidden){h.hidden=false;ui('midN').textContent=e.fnm||foName(e).n}hs(ui('midI'),'transform',`scaleX(${clamp((e.hpS!=null?e.hpS:e.hp/e.hp0),0,1).toFixed(3)})`)}
function foChaseOn(){const pl=SV.planet,sd=Math.random()<.5?-1:1,e=spawnE('caccia'+pl,sd*8.5,7.6,{});e.Tn=17;e.sd=sd;e.fs='in';e.ft=0;e.x=e.bx=sd*8.5;PT.foe=1;const n=foName(e);banner(n.n,$t('Ti sta addosso: resisti','It’s right on you: hold on'),1);SND.ar('bossRoar',sd*4);shake(.4);fovKick=3;bxSeenFo(e);HAPT.play([40,40,60],1)}
function foFlee(){for(const e of enemies)if(!e.dead&&e.d.mid&&e.fs!=='out'){e.fs='out';e.ft=0;arWarnHide();fzHide();foHud(null);PT.lanes=[];toast($t(`${foName(e).n}: seminata!`,`${foName(e).n}: you lost it!`),'good');foPrize(e,0)}}
function foPrize(e,won){const m=maxHP(),k=Math.min(m-hp,m*(won?.12:.06));if(k>0){hp+=k;dmgNum(R.x,1.6,0,'+'+Math.round(k)+' '+$t('PV','HP'),0x7dffb0,'st')}}
function foMiniOn(){const pl=SV.planet,e=spawnE('mini'+pl,0,-62,{});e.Tn=16;e.fs='in';e.ft=0;e.cd=1.4;PT.foe=1;const n=foName(e);banner(n.n,$t('Guardiano della strada','Guardian of the road'),1);SND.ar('bossRise',0);if(pl===4)foCopies(e);bxSeenFo(e)}
function bxSeenFo(e){SV.fos=SV.fos||{};if(!SV.fos[e.type]){SV.fos[e.type]=1;const n=foName(e);setTimeout(()=>{if(state==='play')toast(n.tip,'warn')},1600)}}
function foCopies(e){const L=[-2.6,0,2.6].sort(()=>Math.random()-.5);e.bx=L[0];for(let k=1;k<3;k++){const c=spawnE('mini4b',L[k],e.z,{});c.fs='copy';c.own=e;c.bx=L[k]}}
function foBeh(e,dt){const d=e.d,t=e.type;if(d.mid)sgCapTick(e,dt);
 if(t==='lume'){e.x=clamp(e.bx+Math.sin(e.t*2.2)*1.3,-XMAX,XMAX);return d.spd*.6}
 if(t.startsWith('caccia'))return foChase(e,dt);
 if(t==='mini4b'){const o=e.own;if(!o||o.dead){killE(e,null);return 0}e.z=o.z;e.x=damp(e.x,e.bx,5,dt);return 0}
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
 FZ.fm.opacity=.5+.12*u+.26*Math.abs(Math.sin(u*u*Math.PI*6));/* piu' coprente degli altri avvisi: su Nivalis e Viridia un rosso tenue diventava rosa o marrone */PT.lanes.length=0;for(let i=0;i<5;i++)if(FZ.ln&(1<<i))PT.lanes.push(LANES[i])}
function fzHide(){if(!FZ.m)return;for(const q of FZ.m){q.count=0;q.visible=false}FZ.vis=0;for(const h of FSH)put(h.k,h.m);FSH.length=0}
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
[/* FALCIATRICE */
 /* rullata: si mette davanti sulla tua corsia e ci rotola sopra */
 (e,dt)=>{const T=foTT();if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3.2);foAt(e,e.tx,-16,7,dt);e.fv=0;e.tchg=u;fzBand(e.tx,-14,e.tx,4,.85,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else if(e.mp===1){fzBand(e.tx,-14,e.tx,4,.85,1);const d=foRun(e,e.tx,-16,e.tx,9,.62);foRect(e,e.x,e.z,.85,1.6);if(SV.fx&&Math.random()<dt*60)fx.spark(e.x,.1,e.z-1.5,0xffb000,2,6);if(!e.sk1&&e.z>-1){e.sk1=1;foSlam(e,e.x,-.5,.25)}if(d){e.sk1=0;if(e.rep-->0)foPh(e,2);else return 1}}
  else{const u=sat(e.mt/.7);e.x=e.bx=lerp(e.tx,e.sd*6.4,Math.min(1,u*3));e.z=lerp(9,-16,E.ioC(u));e.fv=Math.PI;if(u>=1)foPh(e,0)}},
 /* taglio: entra di lato e falcia meta' strada, lama in avanti */
 (e,dt)=>{const T=foTT()*1.05,s=e.sd,n=cycle>=3&&e.wide?4:3,xi=s*(4.4-1.6*n),x0=s*4.5;if(e.mt<=dt&&e.mp===0){e.wide=Math.random()<.4;SND.ar('bossCharge',e.x,T)}
  if(e.mp===0){const u=sat(e.mt/T);foAt(e,s*6.6,-1.4,4,dt);e.fv=-s*Math.PI/2;e.tchg=u;fzRect((x0+xi)/2,-.4,Math.abs(x0-xi)/2,1.1,u);if(u>=1){e.hd=0;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else if(e.mp===1){fzRect((x0+xi)/2,-.4,Math.abs(x0-xi)/2,1.1,1);const u=sat(e.mt/.3);e.x=e.bx=lerp(s*6.6,xi+s*2.45,E.inC(u));e.z=-.4;foRect(e,e.x,-.4,2.45,1.1);if(u>=1){if(!e.sk1){e.sk1=1;foSlam(e,xi+s,-.4,.4)}if(e.mt>.48){e.sk1=0;return 1}}}},
 /* denti: file di lame che rotolano verso di te, con un varco che si sposta */
 (e,dt)=>{e.fv=0;foAt(e,0,-17,5,dt);if(e.mp===0){e.tchg=sat(e.mt/.7);if(e.mt>.7){e.q0=0;e.q1=cycle<1?3:4;foPh(e,1)}}
  else if(e.q0<e.q1){e.tchg=.6;if(e.mt>.62){e.mt=0;e.q0++;ptRow('sega',e.z+1.5,ptSafe(e.st1||(e.st1={l:foNear()}),cycle<2?3:2,0,4),{v:4,d:e.d.dmg*.75,px:1,w:.14,hz:.85});e.pu=1;SND.whoosh(e.x,'corazzato');for(let k=0;k<5;k++)eFlash(LANES[k],.6,e.z+1.5,0xffb000,1.2,.15)}}
  else{e.tchg=0;if(e.mt>.5)return 1}}],
[/* CERVO DI VETRO */
 /* carica in diagonale da un bordo all'altro */
 (e,dt)=>{const T=foTT(),ax=e.sd*5.6,az=-18;if(e.mp===0){const u=sat(e.mt/T);foAim(e,u,dt,3);foAt(e,ax,az,6,dt);e.tchg=u;const m=(e.tx-ax)/-az;e.ex=ax+m*27;e.fv=Math.atan2(e.ex-ax,27);fzBand(ax+m*2,az+2,e.tx+m*5,5,.8,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T);if(u>=1){e.hd=0;e.x0=e.x;e.z0=e.z;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else{const m=(e.tx-ax)/-az;fzBand(ax+m*2,az+2,e.tx+m*5,5,.8,1);const d=foRun(e,ax,az,e.ex,9,.66);foRect(e,e.x,e.z,.8,1.5,e.fv);if(SV.fx&&Math.random()<dt*50)fx.spark(e.x,.1,e.z,0xdff6ff,2,5);if(d){foSlam(e,clamp(e.x,-4,4),2,.2);e.sd*=-1;if(cycle>=2&&e.rep-->0)foPh(e,2);else return 1}}
  if(e.mp===2){const u=sat(e.mt/.75);e.x=e.bx=e.sd*lerp(7,5.6,u);e.z=lerp(9,-18,E.ioC(u));e.fv=Math.PI;if(u>=1)foPh(e,0)}},
 /* pioggia di corna: le schegge cadono dove ti trovi, una dopo l'altra */
 (e,dt)=>{foAt(e,e.sd*4.6,-13,3,dt);e.fv=null;const n=5+Math.min(3,cycle);if(e.mt<=dt&&e.mp===0){e.q0=0;SND.ar('bossCharge',e.x,.8)}e.tchg=e.q0<n?.9:0;
  if(e.mp===0){if(e.mt>.45){e.q1=0;foPh(e,1)}}else{e.q1-=dt;if(e.q0<n&&e.q1<=0){e.q1=.36;e.q0++;foShard(clamp(R.x+(cycle>1&&e.q0%2===0?clamp(R.vx*.14,-1.6,1.6):0),-3.4,3.4),.82);e.pu=.6;SG.flash(e.x,5,e.z+1,0xdff6ff,2,.2)}if(e.q0>=n&&!FSH.length)return 1}},
 /* galoppo di ghiaccio: spacca le corsie pari, poi le dispari */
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
/* serpentina: x del corpo alla distanza z (a z 0 passa sulla mira) */
const foWave=(e,z)=>e.tx+1.25*Math.sin(z*.34)*sat(1.2-Math.abs(z)/60);
function foTrail(e,u){for(let k=0;k<9;k++){const a=-15+k*2.1,b=a+2.1;fzBand(foWave(e,a),a,foWave(e,b),b,.68,u,1)}}
/* scheggia che cade sul punto segnato */
function foShard(x,T){const k='foSh',m=get(k,()=>{const g=new THREE.Group();P('oct',GL(0x9ff3ff),.8,2.8,.8,0,1.3,0,g);P('oct',M(0x7a5cff),.5,1.7,.5,.42,.8,.2,g);P('oct',M(0xdff6ff),.45,1.4,.45,-.4,.7,-.15,g);return g});m.position.set(x,16,0);FSH.push({k,m,x,T,t:0})}
function foShardTick(e,dt){for(let i=FSH.length-1;i>=0;i--){const h=FSH[i];h.t+=dt;const u=sat(h.t/h.T);fzDisc(h.x,0,1,u);/* piu' largo del rover, altrimenti il segno resta nascosto sotto */h.m.position.y=15*(1-E.inC(sat((u-.35)/.65)));h.m.rotation.y+=dt*6;if(u>=1){e.hd=0;foDisc(e,h.x,0,1,.6);fx.debris(h.x,.4,0,BOSS[1].deb,8,5,.15);fx.ring(h.x,.06,0,0xdff6ff,1.2,.25);SND.bx('crystalBreak',h.x,0);shake(.12);put(h.k,h.m);FSH.splice(i,1)}}}
function foBag(e){if(!e.bag||!e.bag.length){e.bag=[0,1,2].sort(()=>Math.random()-.5);if(e.bag[2]===e.mvn)e.bag.reverse()}return window.__fom!=null?window.__fom:e.bag.pop()}
function foChase(e,dt){e.ft+=dt;foHud(e);const X=4.4,pl=+e.type.slice(6);fzBegin();const r=foChase1(e,dt,X,pl);foShardTick(e,dt);fzEnd();return r}
function foChase1(e,dt,X,pl){
 if(e.z<-6&&!(e.jy<-1)&&SV.fx&&Math.random()<dt*10)fx.smoke(e.x+rnd(-.8,.8),.1,e.z+rnd(0,1.5),pl===4?0x8a1420:PL.dust,1,.45);
 if(e.fs==='in'){const u=sat(e.ft/1.5);e.x=e.bx=lerp(e.sd*7,e.sd*X,E.ioC(u));e.z=lerp(7.6,-13,E.outC(u));if(u>=1){e.fs='run';e.ft=0;e.cd=.7}return 0}
 if(e.fs==='run'){e.fv=null;e.x=e.bx=damp(e.x,e.sd*(X+Math.sin(e.t*1.3)*.4),3,dt);e.z=damp(e.z,-13+Math.sin(e.t*.8)*1.5,2,dt);e.cd-=dt;if(e.cd<=0&&!dying){e.mvn=foBag(e);e.fs='mv';e.ft=0;e.mt=0;e.mp=0;e.hd=0;e.sk1=0;e.st1=null;e.tx=R.x;e.rep=cycle<1?0:cycle<3?1:2}return 0}
 if(e.fs==='mv'){e.mt+=dt;if(FOM[pl][e.mvn](e,dt)){e.fs='back';e.ft=0;e.x0=e.x;e.z0=e.z;e.jy0=e.jy||0;e.tchg=0;e.bk=0;e.wv=0;e.arc=0}return 0}
 if(e.fs==='back'){const u=sat(e.ft/.85),b=e.z0>2;e.fv=Math.PI;e.x=e.bx=b?(u<.3?lerp(e.x0,e.sd*6.6,u/.3):lerp(e.sd*6.6,e.sd*X,(u-.3)/.7)):lerp(e.x0,e.sd*X,E.ioC(u));e.z=lerp(e.z0,-13,E.ioC(u));e.jy=lerp(e.jy0,0,E.ioC(u));if(u>=1){e.fs='run';e.cd=rnd(.35,.75)-.05*cycle}return 0}
 if(e.fs==='out'){e.inv=false;e.tchg=0;e.jy=damp(e.jy||0,0,5,dt);e.fv=null;e.wv=e.arc=e.bk=0;e.x=e.bx+=e.sd*5*dt;e.z+=(5+e.ft*16)*dt;if(e.ft>1.7){e.dead=true;foHud(null)}return 0}
 return 0}
const d_=e=>e.d.dmg;
/* ---------- guardiani ---------- */
function foMini(e,dt){const pl=+e.type.charAt(4),t=e.type;e.ft+=dt;
 if(t==='mini2b'){const L=enemies.filter(o=>!o.dead&&o.type==='mini2b');if(L[0]===e)foHud({hpS:L.reduce((a,o)=>a+o.hp,0)/(e.hp0*2),fnm:foName(e).n})}else foHud(e);
 if(e.fs==='in'){const u=sat(e.ft/2.6);e.z=lerp(-62,-13.5,E.outC(u));if(u>=1){e.fs='idle';e.cd=.8;SND.ar('bossRoar',e.x);shake(.25);fx.ring(e.x,.06,e.z,e.d.acc,5,.5)}return 0}
 const amp=pl===4?0:t==='mini2b'?1:2;if(pl!==4)e.x=e.bx=damp(e.x,(e.bx0||0)+Math.sin(e.t*.7+(e.ph||0))*amp,1.6,dt);else e.x=damp(e.x,e.bx,5,dt);e.z=damp(e.z,-13.5+(t==='mini2b'?Math.sin(e.t*.6+(e.ph||0))*1.5:0),2,dt);
 if(e.q)for(let i=e.q.length-1;i>=0;i--)if((e.q[i].t-=dt)<=0){const f=e.q[i].f;e.q.splice(i,1);f()}
 if(t==='mini2'&&e.hp<e.hp0*.5&&!e.spl){e.spl=1;fx.flash(e.x,1.6,e.z,0xff3cac,5,.3);fx.debris(e.x,1.6,e.z,BOSS[2].deb,24,7,.24);shake(.35);SND.ar('bossPhase',e.x);for(const s of[-1,1]){const c=spawnE('mini2b',e.x+s*.6,e.z,{});c.hp=c.hp0=Math.max(1,e.hp*.62);c.Tn=7;c.fs='idle';c.cd=.8+s*.5;c.ph=s*1.6;c.bx0=s*2;c.ft=0}e.dead=true;arWarnHide();return 0}
 if(e.pull>0){e.pull-=dt;const u=1-e.pull/1.35;foWarn(0,e.tx,e.z+1.6,2,u);if(!dying){const dx=e.tx-R.x;if(Math.abs(dx)>.1)ptHold(clamp(R.tx+Math.sign(dx)*(1.7+.2*cycle)*dt,-XMAX,XMAX))}if(Math.random()<dt*22)SG.add({x:R.x+rnd(-.6,.6),y:.8,z:-.6,vx:(e.x-R.x)*.7,vy:2.4,vz:-13,life:.7,s0:.13,s1:.05,c:CC(0xff2a2a),k:.7,scroll:0});
  if(e.pull<=0){arWarnHide();PT.lanes=[];const x=e.tx;explode(x,.5,-.2,0xff6a00,1.3,{debris:BOSS[0].deb});fx.decal(x,-.2,1.3,4);shake(.4);SND.ar('bossSlam0',x);if(!dying&&Math.abs(R.x-x)<.85)hurt(e.d.dmg*1.1,true)}}
 e.cd-=dt;if(e.cd<=0&&!dying&&!(e.pull>0))foAct(e,pl);return 0}
function foQ(e,t,f){(e.q||(e.q=[])).push({t,f:()=>{if(!e.dead)f()}})}
function foVolley(e,n,sp){const base=Math.atan2(R.x-e.x,-e.z);for(let k=0;k<n;k++){const a=base+(k-(n-1)/2)*sp;eShot(e.x+Math.sin(a),e.d.my||2,e.z+1.4,Math.sin(a)*9.5,Math.cos(a)*9.5,e.d.dmg*.5,0,ENEMY['boss'+SV.planet].ek)}eFlash(e.x,e.d.my||2,e.z+1.4,e.d.acc,2,.18);SND.ar('bossShot',e.x);e.pu=1}
function foAct(e,pl){const n=e.n=(e.n||0)+1,near=foNear(),W=cycle<1?1:cycle<3?.88:.78;
 if(pl===0){if(n%2){e.tx=LANES[clamp(near+pick([-1,0,1]),0,4)];PT.lanes=[e.tx];e.pull=1.35;SND.ar('bossCharge',e.x,1.3);e.cd=.5}else{foVolley(e,5,.17);e.cd=1.1*W}}
 else if(pl===1){if(n%3===0){foVolley(e,5,.2);e.cd=1.2*W}else{const st=e.st1||(e.st1={l:2});for(let k=0;k<(cycle>1?2:1);k++)ptRow('lastra',e.z+2-k*7,ptSafe(st,cycle<1?2:1,0,4),{v:7.5-S,d:16,hp:5*D.hp*3.2,hop:0});for(let i=0;i<5;i++)fx.flash(LANES[i],1,e.z+2,0xdff6ff,1.6,.2);SND.bx('crystalBreak',e.x,e.z);e.pu=1;e.cd=2.5*W}}
 else if(pl===2){if(e.type==='mini2b'){foVolley(e,3,.22);e.cd=rnd(1.5,2.1)*W;return}if(n%2){const s=new Set([near]);while(s.size<(cycle<1?2:3))s.add(rint(0,4));[...s].forEach((i,k)=>{PT.lanes.push(LANES[i]);foTele(e,k,LANES[i],.95*W,()=>{vineLash(LANES[i],e,{dmg:e.d.dmg},0);PT.lanes=PT.lanes.filter(x=>x!==LANES[i])})});e.cd=2.1*W}else{foVolley(e,4,.2);e.cd=1.1*W}}
 else if(pl===3){if(n%3===0){foVolley(e,5,.18);e.cd=1.1*W}else{let safe=rint(0,4);if(safe===near)safe=(safe+rint(1,4))%5;const ids=[0,1,2,3,4].filter(i=>i!==safe);if(Math.random()<.5)ids.reverse();ids.forEach((i,k)=>{const x=LANES[i];PT.lanes.push(x);foTele(e,k,x,(.95+k*.17)*W,()=>{for(let j=0;j<5;j++){const z=lerp(e.z+2,1.4,j/4);SG.beam(x,0,z,x+rnd(-.2,.2),2.6,z,0xff6a00,.8,.35,1);SG.flash(x,.3,z,0xffb000,2.2,.25);fx.debris(x,.2,z,BOSS[3].deb,2,4,.13)}shake(.16);SND.ar('bossSlam3',x);PT.lanes=PT.lanes.filter(q=>q!==x);if(!dying&&Math.abs(R.x-x)<.8)hurt(e.d.dmg*.9,true)})});e.ham=1.7*W;e.cd=2.6*W}}
 else{if(n%4===0){const L=[-2.6,0,2.6].sort(()=>Math.random()-.5),C=enemies.filter(o=>!o.dead&&o.type==='mini4b');e.bx=L[0];while(C.length<2){const c=spawnE('mini4b',0,e.z,{});c.fs='copy';c.own=e;C.push(c)}C.forEach((c,k)=>c.bx=L[k+1]);for(const x of L)fx.portal(x,2.4,e.z,0xff7ae0,.4);SND.warp(e.x,e.z);e.cd=1*W}else{for(const o of[e,...enemies.filter(o=>!o.dead&&o.type==='mini4b')])foVolley(o,o===e?3:2,.24);e.cd=1.35*W}}}
function foTele(e,i,x,T,fn){const o={t:0};(e.tl||(e.tl=[])).push({i,x,T,t:0,fn})}
function foTeleTick(e,dt){const L=e.tl;if(!L)return;for(let k=L.length-1;k>=0;k--){const q=L[k];q.t+=dt;const u=sat(q.t/q.T);foWarn(q.i,q.x,e.z+1.8,2,u);if(u>=1){L.splice(k,1);const w=AR.warn[q.i];if(w)w.visible=false;q.fn()}}}
function foAnim(e,dt,yy){const r=e.r,t=e.type,m=e.m,B=r.body,c=e.tchg||0;
 if(t==='lume'){r.core.rotation.y+=dt*4;r.ring.rotation.z+=dt*3;return yy+Math.sin(e.t*3)*.25}
 if(e.tl&&!e.dead)foTeleTick(e,dt);
 if(t.startsWith('caccia')){const pl=+t.slice(6),w=e.t*(c>.05?8:12);yy+=(pl===4?1.3:.4)+(e.jy||0);/* corre in avanti (-z) di fianco alla strada, con la testa verso il rover; quando attacca si gira */
  const want=e.fv!=null?e.fv:Math.PI+e.sd*(.3+.7*c);let df=want-m.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));m.rotation.y+=df*Math.min(1,dt*10);if(!e.ry0){e.ry0=1;m.rotation.y=Math.PI}
  r.legs.forEach((l,k)=>{const a=Math.sin(w+[0,3.1,3.4,.4][k%4]);l.rotation.x=a*.7;if(l.userData.q)l.userData.q.rotation.x=Math.max(0,-a)*.9});
  if(pl===0){r.wh.rotation.x-=dt*(9+8*c);yy+=Math.abs(Math.sin(e.t*9))*.12;r.head.rotation.x=Math.sin(e.t*6)*.06-c*.3;r.fl.scale.y=.9+Math.random()*.5}
  else if(pl===1){yy+=Math.abs(Math.sin(w*.5))*.4;B.rotation.x=Math.sin(w)*.06+c*.12;r.head.rotation.x=c*.6+Math.sin(w)*.1}
  else if(pl===2){r.seg.forEach((q,k)=>{const z=1.4-k*1.05;if(e.wv){q.position.x=foWave(e,e.z+z)-e.x;q.rotation.y=1.25*.34*Math.cos((e.z+z)*.34);q.position.y=1.1+Math.sin(e.t*12-k)*.08}else if(e.arc){const d=(e.x+z*Math.sin(m.rotation.y)-e.gx)/1.35;q.position.x=0;q.rotation.y=0;q.position.y=1.05+2.9*Math.exp(-d*d*d*d)+Math.sin(e.t*8-k)*.06}else{q.position.x=Math.sin(e.t*7-k*.6)*.45;q.position.y=1.1+Math.sin(e.t*9-k*.8)*.16+(k<4?c*1.2*(4-k)*.3:0);q.rotation.y=Math.cos(e.t*7-k*.6)*.3}for(const l of q.children)if(l.userData.s)l.rotation.z=-l.userData.s*(.5+.35*Math.sin(e.t*22+k))});r.head.position.y=1.25+c*1.5;r.head.position.x=e.wv?foWave(e,e.z+2.5)-e.x:e.arc?0:Math.sin(e.t*7+.6)*.4}
  else if(pl===3){r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*8-k*.7)*.12*k});r.jaw.rotation.x=.15+c*.6+.1*Math.sin(e.t*8);r.head.rotation.y=Math.sin(e.t*4)*.15}
  else{const f=Math.sin(e.t*5);B.rotation.z=damp(B.rotation.z,(e.bk||0)*1.12*(e.sd<0?-1:1),9,dt);r.wings.forEach(q=>{q.rotation.z=q.userData.s*(f*(e.bk?.08:.35)+c*.5);q.userData.v.rotation.z=q.userData.s*Math.sin(e.t*5-.8)*.5});r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*4-k*.6)*.12*k;q.position.y=Math.sin(e.t*5-k*.5)*.06*k});yy+=f*.25;if(SV.fx&&Math.random()<dt*20)SG.add({x:e.x+rnd(-2,2),y:yy+2,z:e.z+rnd(-1,1),vx:0,vy:.6,vz:0,life:.8,s0:.1,s1:0,c:CC(0xd8fff0),k:.8,scroll:1})}
  return yy}
 r.legs.forEach((l,k)=>l.rotation.x=Math.sin(e.t*6+k*2.1)*.3);
 if(t==='mini0'){const p=e.pull>0?1:0;r.mag.rotation.z=Math.sin(e.t*2)*.16;r.mag.position.y=4.6-.5*p;r.mag.scale.setScalar(1+.14*p*Math.sin(e.t*30));B.rotation.z=Math.sin(e.t*3)*.04}
 else if(t==='mini1'){const k=1+.18*Math.sin(e.t*3)+.4*(e.pu>0?.5:0);r.bub.scale.setScalar(k);r.arms.forEach((a,j)=>a.rotation.x=Math.sin(e.t*2+j)*.2);yy+=Math.sin(e.t*1.7)*.15;B.rotation.y=Math.sin(e.t*.8)*.2}
 else if(t==='mini2'||t==='mini2b'){r.pet.forEach((q,j)=>q.rotation.x=.5+.35*Math.sin(e.t*3+j*.4));B.rotation.y=Math.sin(e.t)*.25;yy+=Math.abs(Math.sin(e.t*5))*.12}
 else if(t==='mini3'){if(e.ham>0)e.ham-=dt;const h=e.ham>0?Math.abs(Math.sin(e.ham*9)):.15;r.arm.rotation.x=-h*2.1;B.rotation.x=h*.1;yy+=Math.abs(Math.sin(e.t*4))*.08}
 else{r.ringO.rotation.y+=dt*1.6;yy+=.5+Math.sin(e.t*1.8+(e.bx||0))*.2;if(t==='mini4')r.hrt.scale.set(.6+.25*Math.abs(Math.sin(e.t*5)),.9+.35*Math.abs(Math.sin(e.t*5)),.4)}
 return yy}
function foDie(e){const t=e.type,x=e.x,z=e.z;arWarnHide();if(t.startsWith('caccia')){fzHide();for(const o of PTO)if(o.px)o.z=99}PT.lanes=[];
 if(t==='lume'){SG.flash(x,1.2,z,PT_RK[SV.planet][2],2.4,.25);return}
 if(t==='mini4b'){fx.portal(x,2.4,z,0xff7ae0,.5);if(e.own&&!e.own.dead&&phase==='run')for(let k=0;k<4;k++){const a=(k-1.5)*.35+Math.atan2(R.x-x,-z);eShot(x,2,z+1,Math.sin(a)*8,Math.cos(a)*8,e.d.dmg*.45,0,'ev')}return}
 if(!foAlive()){foHud(null);timeScale=.4;AR.slowT=performance.now()+500;SND.ar('bossDie',x);flashScreen('#ffffff',.6,.5)}
 shake(.45);for(let k=0;k<6;k++)setTimeout(()=>{if(state==='play'||state==='pick'){explode(x+rnd(-1.5,1.5),rnd(.6,3.4),z+rnd(-1,1),e.d.acc,rnd(.7,1.2),{debris:BOSS[SV.planet].deb})}},k*90);
 if(t.startsWith('caccia')){toast($t(`${foName(e).n}: abbattuta!`,`${foName(e).n}: taken down!`),'good');foPrize(e,1)}}
function foClear(){arWarnHide();fzHide();foHud(null);PT.lanes.length=0;for(const e of enemies){if(e.tl)e.tl.length=0;if(e.q)e.q.length=0}}
