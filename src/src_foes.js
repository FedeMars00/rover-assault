//@@DATA
/* creature degli inseguimenti (caccia0..4), guardiani sulla strada (mini0..4), luci della zona segreta: d.fo = gestite qui; mid = "boss" solo per gli oggetti */
{const F=[[0x7a3416,0xff6a00],[0x6fa8e0,0x9ff3ff],[0x3c9a2a,0xd8ff3c],[0x2a1a17,0xff6a00],[0x7a3ac8,0xd8fff0]];
F.forEach(([c,a],i)=>{if(i===1)c=0x7a5cff;if(i===2)c=0xff3cac;ENEMY['caccia'+i]={hp:430,spd:0,r:2.4,y:0,xp:10,coin:[9,13],dmg:20,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a};
 if(i===1)c=0x6fa8e0;if(i===2)c=0x3c9a2a;ENEMY['mini'+i]={hp:560,spd:0,r:1.45,y:0,xp:12,coin:[10,14],dmg:18,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a,my:2}});
ENEMY.mini2b={hp:170,spd:0,r:1,y:0,xp:4,coin:[2,4],dmg:14,col:0x3c9a2a,acc:0xff3cac,cus:1,boss:1,mid:1,fo:1,boom:0xff3cac,my:1.4};
ENEMY.mini4b={hp:46,spd:0,r:1.2,y:0,xp:1,coin:[1,2],dmg:14,col:0x7a3ac8,acc:0xff7ae0,cus:1,fo:1,boom:0xff7ae0,my:2};
ENEMY.lume={hp:12,spd:2.4,r:.5,y:1.2,xp:1,coin:[5,8],dmg:0,col:0xffffff,acc:0x00e5ff,cus:1,fo:1,boom:0x00e5ff}}
const FON={caccia:[['Falciatrice','Harvester','Affianca e taglia mezza strada: guarda le corsie rosse e passa dall’altra parte.','It pulls alongside and cuts half the road: watch the red lanes and move across.'],
 ['Cervo di Vetro','Glass Stag','Carica di lato con le corna: lascia le corsie rosse prima dell’urto.','It charges sideways with its antlers: leave the red lanes before impact.'],
 ['Scolopendra Madre','Mother Centipede','Si butta sulla strada con tutto il corpo: spostati sul lato opposto.','It throws its whole body across the road: move to the far side.'],
 ['Salamandra di Magma','Magma Salamander','Salta da un lato all’altro: le corsie rosse dicono dove atterra.','It leaps from side to side: the red lanes show where it lands.'],
 ['Manta delle Maree','Tide Manta','Taglia la strada in volo radente: resta fuori dalle corsie rosse.','It sweeps low across the road: stay out of the red lanes.']],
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
function foFlee(){for(const e of enemies)if(!e.dead&&e.d.mid&&e.fs!=='out'){e.fs='out';e.ft=0;arWarnHide();foHud(null);PT.lanes=[];toast($t(`${foName(e).n}: seminata!`,`${foName(e).n}: you lost it!`),'good');foPrize(e,0)}}
function foPrize(e,won){const m=maxHP(),k=Math.min(m-hp,m*(won?.12:.06));if(k>0){hp+=k;dmgNum(R.x,1.6,0,'+'+Math.round(k)+' '+$t('PV','HP'),0x7dffb0,'st')}}
function foMiniOn(){const pl=SV.planet,e=spawnE('mini'+pl,0,-62,{});e.Tn=16;e.fs='in';e.ft=0;e.cd=1.4;PT.foe=1;const n=foName(e);banner(n.n,$t('Guardiano della strada','Guardian of the road'),1);SND.ar('bossRise',0);if(pl===4)foCopies(e);bxSeenFo(e)}
function bxSeenFo(e){SV.fos=SV.fos||{};if(!SV.fos[e.type]){SV.fos[e.type]=1;const n=foName(e);setTimeout(()=>{if(state==='play')toast(n.tip,'warn')},1600)}}
function foCopies(e){const L=[-2.6,0,2.6].sort(()=>Math.random()-.5);e.bx=L[0];for(let k=1;k<3;k++){const c=spawnE('mini4b',L[k],e.z,{});c.fs='copy';c.own=e;c.bx=L[k]}}
function foBeh(e,dt){const d=e.d,t=e.type;if(d.mid)sgCapTick(e,dt);
 if(t==='lume'){e.x=clamp(e.bx+Math.sin(e.t*2.2)*1.3,-XMAX,XMAX);return d.spd*.6}
 if(t.startsWith('caccia'))return foChase(e,dt);
 if(t==='mini4b'){const o=e.own;if(!o||o.dead){killE(e,null);return 0}e.z=o.z;e.x=damp(e.x,e.bx,5,dt);return 0}
 return foMini(e,dt)}
/* ---------- inseguimento ---------- */
function foChase(e,dt){e.ft+=dt;foHud(e);const X=4.4,pl=+e.type.slice(6);
 if(e.z<-6&&SV.fx&&Math.random()<dt*10)fx.smoke(e.x+rnd(-.8,.8),.1,e.z+rnd(0,1.5),pl===4?0x8a1420:PL.dust,1,.45);
 if(e.fs==='in'){const u=sat(e.ft/1.5);e.x=e.bx=lerp(e.sd*7,e.sd*X,E.ioC(u));e.z=lerp(7.6,-13,E.outC(u));if(u>=1){e.fs='run';e.ft=0;e.cd=.9}return 0}
 if(e.fs==='run'){e.x=e.bx=damp(e.x,e.sd*(X+Math.sin(e.t*1.3)*.4),3,dt);e.z=damp(e.z,-13+Math.sin(e.t*.8)*1.5,2,dt);e.cd-=dt;if(e.cd<=0&&!dying){const near=foNear();e.n=(e.n||0)+1;
   if(e.n%4===3){for(let k=0;k<5;k++){const a=Math.atan2(R.x-e.x,-e.z)+(k-2)*.16;eShot(e.x-e.sd*1.2,1.6,e.z,Math.sin(a)*10,Math.cos(a)*10,d_(e)*.5,0,BOSS[pl]&&ENEMY['boss'+pl].ek)}eFlash(e.x-e.sd,1.6,e.z,e.d.acc,2.4,.2);SND.ar('bossShot',e.x);e.pu=1;e.cd=rnd(.9,1.3);return 0}
   const jump=pl===3||pl===4?Math.random()<.6:Math.random()<.3;e.jump=jump;let ids;if(jump){const c=clamp(near+rint(-1,1),1,3);ids=[c-1,c,c+1];if(cycle<2)ids=ids.filter(i=>i!==(e.sd<0?ids[0]:ids[2])||i===near)}else ids=e.sd<0?[0,1,2]:[4,3,2];if(!jump&&cycle>=2&&Math.random()<.35)ids.push(e.sd<0?3:1);e.ids=ids;PT.lanes=ids.map(i=>LANES[i]);e.fs='tele';e.ft=0;e.T=(cycle<1?1.15:.98-.04*cycle);SND.ar('bossCharge',e.x,e.T)}return 0}
 if(e.fs==='tele'){const u=sat(e.ft/e.T);e.tchg=u;e.ids.forEach((i,k)=>foWarn(k,LANES[i],-10,2,u));e.x=e.bx=damp(e.x,e.sd*(X+.9*u),4,dt);e.z=damp(e.z,-10.5,3,dt);if(u>=1){e.fs='hit';e.ft=0;e.x0=e.x;e.z0=e.z;e.hd=0;const m=e.ids.map(i=>LANES[i]);e.tx=(Math.min(...m)+Math.max(...m))/2;SND.whoosh(e.x,'corazzato')}return 0}
 if(e.fs==='hit'){const T1=e.jump?.42:.26,u=sat(e.ft/T1);e.x=e.bx=lerp(e.x0,e.tx,E.inC(u));e.z=lerp(e.z0,-1.6,u);e.jy=e.jump?Math.sin(u*Math.PI)*4.4:0;
   if(u>=1&&!e.hd){e.hd=1;arWarnHide();PT.lanes=[];e.jy=0;shake(.4);fovKick=2.5;HAPT.play([40,20,20]);SND.ar('bossSlam'+pl,e.x);fx.ring(e.tx,.06,-1,e.d.acc,4,.4);for(const i of e.ids){fx.debris(LANES[i],.3,-1.4,BOSS[pl].deb,3,4,.13);fx.smoke(LANES[i],.1,-1.5,PL.dust,1,.5)}
    if(!dying&&e.ids.some(i=>Math.abs(R.x-LANES[i])<.82))hurt(d_(e),true)}
   if(e.ft>T1+.16){e.fs='back';e.ft=0;if(e.jump||Math.random()<.3)e.sd*=-1;e.x0=e.x;e.z0=e.z}return 0}
 if(e.fs==='back'){const u=sat(e.ft/.75);e.x=e.bx=lerp(e.x0,e.sd*X,E.ioC(u));e.z=lerp(e.z0,-13,E.ioC(u));e.tchg=0;if(u>=1){e.fs='run';e.cd=rnd(.55,1.05)-.05*cycle}return 0}
 if(e.fs==='out'){e.tchg=0;e.x=e.bx+=e.sd*5*dt;e.z+=(5+e.ft*16)*dt;if(e.ft>1.7){e.dead=true;foHud(null)}return 0}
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
 if(t.startsWith('caccia')){const pl=+t.slice(6),w=e.t*(e.fs==='tele'?7:12);yy+=(pl===4?1.3:.4)+(e.jy||0);/* corre in avanti (-z) di fianco alla strada, con la testa verso il rover; quando attacca si gira */
  const want=e.fs==='hit'?-e.sd*Math.PI/2:e.fs==='tele'?Math.PI+e.sd*(.5+.6*c):Math.PI+e.sd*.3;let df=want-m.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));m.rotation.y+=df*Math.min(1,dt*10);if(!e.ry0){e.ry0=1;m.rotation.y=Math.PI}
  r.legs.forEach((l,k)=>{const a=Math.sin(w+[0,3.1,3.4,.4][k%4]);l.rotation.x=a*.7;if(l.userData.q)l.userData.q.rotation.x=Math.max(0,-a)*.9});
  if(pl===0){r.wh.rotation.x-=dt*(9+8*c);yy+=Math.abs(Math.sin(e.t*9))*.12;r.head.rotation.x=Math.sin(e.t*6)*.06-c*.3;r.fl.scale.y=.9+Math.random()*.5}
  else if(pl===1){yy+=Math.abs(Math.sin(w*.5))*.4;B.rotation.x=Math.sin(w)*.06+c*.12;r.head.rotation.x=c*.6+Math.sin(w)*.1}
  else if(pl===2){r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*7-k*.6)*.45;q.position.y=1.1+Math.sin(e.t*9-k*.8)*.16+(k<4?c*1.2*(4-k)*.3:0);q.rotation.y=Math.cos(e.t*7-k*.6)*.3;for(const l of q.children)if(l.userData.s)l.rotation.z=-l.userData.s*(.5+.35*Math.sin(e.t*22+k))});r.head.position.y=1.25+c*1.5;r.head.position.x=Math.sin(e.t*7+.6)*.4}
  else if(pl===3){r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*8-k*.7)*.12*k});r.jaw.rotation.x=.15+c*.6+.1*Math.sin(e.t*8);r.head.rotation.y=Math.sin(e.t*4)*.15}
  else{const f=Math.sin(e.t*5);r.wings.forEach(q=>{q.rotation.z=q.userData.s*(f*.35+c*.5);q.userData.v.rotation.z=q.userData.s*Math.sin(e.t*5-.8)*.5});r.seg.forEach((q,k)=>{q.position.x=Math.sin(e.t*4-k*.6)*.12*k;q.position.y=Math.sin(e.t*5-k*.5)*.06*k});yy+=f*.25;if(SV.fx&&Math.random()<dt*20)SG.add({x:e.x+rnd(-2,2),y:yy+2,z:e.z+rnd(-1,1),vx:0,vy:.6,vz:0,life:.8,s0:.1,s1:0,c:CC(0xd8fff0),k:.8,scroll:1})}
  return yy}
 r.legs.forEach((l,k)=>l.rotation.x=Math.sin(e.t*6+k*2.1)*.3);
 if(t==='mini0'){const p=e.pull>0?1:0;r.mag.rotation.z=Math.sin(e.t*2)*.16;r.mag.position.y=4.6-.5*p;r.mag.scale.setScalar(1+.14*p*Math.sin(e.t*30));B.rotation.z=Math.sin(e.t*3)*.04}
 else if(t==='mini1'){const k=1+.18*Math.sin(e.t*3)+.4*(e.pu>0?.5:0);r.bub.scale.setScalar(k);r.arms.forEach((a,j)=>a.rotation.x=Math.sin(e.t*2+j)*.2);yy+=Math.sin(e.t*1.7)*.15;B.rotation.y=Math.sin(e.t*.8)*.2}
 else if(t==='mini2'||t==='mini2b'){r.pet.forEach((q,j)=>q.rotation.x=.5+.35*Math.sin(e.t*3+j*.4));B.rotation.y=Math.sin(e.t)*.25;yy+=Math.abs(Math.sin(e.t*5))*.12}
 else if(t==='mini3'){if(e.ham>0)e.ham-=dt;const h=e.ham>0?Math.abs(Math.sin(e.ham*9)):.15;r.arm.rotation.x=-h*2.1;B.rotation.x=h*.1;yy+=Math.abs(Math.sin(e.t*4))*.08}
 else{r.ringO.rotation.y+=dt*1.6;yy+=.5+Math.sin(e.t*1.8+(e.bx||0))*.2;if(t==='mini4')r.hrt.scale.set(.6+.25*Math.abs(Math.sin(e.t*5)),.9+.35*Math.abs(Math.sin(e.t*5)),.4)}
 return yy}
function foDie(e){const t=e.type,x=e.x,z=e.z;arWarnHide();PT.lanes=[];
 if(t==='lume'){SG.flash(x,1.2,z,PT_RK[SV.planet][2],2.4,.25);return}
 if(t==='mini4b'){fx.portal(x,2.4,z,0xff7ae0,.5);if(e.own&&!e.own.dead&&phase==='run')for(let k=0;k<4;k++){const a=(k-1.5)*.35+Math.atan2(R.x-x,-z);eShot(x,2,z+1,Math.sin(a)*8,Math.cos(a)*8,e.d.dmg*.45,0,'ev')}return}
 if(!foAlive()){foHud(null);timeScale=.4;AR.slowT=performance.now()+500;SND.ar('bossDie',x);flashScreen('#ffffff',.6,.5)}
 shake(.45);for(let k=0;k<6;k++)setTimeout(()=>{if(state==='play'||state==='pick'){explode(x+rnd(-1.5,1.5),rnd(.6,3.4),z+rnd(-1,1),e.d.acc,rnd(.7,1.2),{debris:BOSS[SV.planet].deb})}},k*90);
 if(t.startsWith('caccia')){toast($t(`${foName(e).n}: abbattuta!`,`${foName(e).n}: taken down!`),'good');foPrize(e,1)}}
function foClear(){arWarnHide();foHud(null);PT.lanes.length=0;for(const e of enemies){if(e.tl)e.tl.length=0;if(e.q)e.q.length=0}}
