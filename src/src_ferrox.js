//@@DATA
//@@CODE
/* ---------- FERROX: insetti di rottami (3.2.0, richiesta utente: meta' animali e meta' macchine, minacciosi) ----------
 Ogni parte mobile e' UNA geometria a colori per vertice (fhGeometry), uguale per tutti i nemici della stessa specie: il batcher le disegna
 in poche chiamate anche con lo sciame pieno. fePart(id, padre, materiale del nemico, costruzione, x, y, z); le parti add.G=1 sono luminose.
 Gli id delle specie restano quelli vecchi (bestiario). mv(e,dt,vz) = piccoli tocchi alla velocita', media invariata. */
const FEC={dk:0x2a2522,bk:0x17100e,ru:0x5a3420,rl:0x8a5230,am:0xffb000,ye:0xffe23a,wh:0xf4f0ea,gy:0x524c48,ox:0x3a1a10,red:0xff2a2a,hot:0xff6a00};
const FE={gm:null,g:0};
/* creature speciali rifatte: tipo -> {build(g,r), an(e,dt,yy,vz), spawn(e)}; il comportamento resta in src_bestiary.js */
const SPB={};
function feGeo(){if(FE.g)return;FE.g=1;GEO.sp6=new THREE.SphereGeometry(.5,7,5);GEO.cn4=new THREE.ConeGeometry(.5,1,4);GEO.tb5=new THREE.CylinderGeometry(.5,.5,1,5);GEO.tp6=new THREE.CylinderGeometry(.36,.5,1,6);
 FE.gm=new THREE.MeshBasicMaterial({vertexColors:true});FE.gm.color.setScalar(1.25);FE.gm.userData.vcb=1}
/* lamiera piatta ritagliata: punti [x, z], spessore verso il basso */
function fePlate(pts,th){const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1]))),{depth:th,bevelEnabled:false});g.rotateX(Math.PI/2);return g}
/* pezzi piccoli: la loro ombra non si distingue da quella del corpo, quindi non la proiettano (un disegno in meno per specie) */
const FENS={w_jaw:1,w_leg:1,w_ab2:1,b_rol:1,m_bar:1,'m_a-1':1,m_a1:1,h_pod:1,h_head:1,w_head:1};
function fePart(r,id,par,b,build,x,y,z){let geo=fhGeometry('fe_'+id,build);const sg=!geo.attributes.position.count&&geo.userData.glow;/* solo luce: un disegno, non due */const m=new THREE.Mesh(sg||geo,sg?FE.gm:b);if(sg)geo=sg;m.position.set(x||0,y||0,z||0);m.userData.ns=FENS[id];par.add(m);(r.pt||(r.pt=[])).push(m);if(geo.userData.glow){const l=new THREE.Mesh(geo.userData.glow,FE.gm);m.add(l);r.pt.push(l)}return m}
/* materiale unico del nemico: colpito, lampeggia tutto il corpo */
function feMat(g){feGeo();const b=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});b.userData.vcb=1;g.userData.b=b;return b}
/* sussulto quando viene colpito: 0..1 smorzato */
const feHit=(e,dt)=>e.hk=damp(e.hk||0,e.fl>0?1:0,16,dt);
const feChg=(e,dt,k)=>e.ck=damp(e.ck||0,e.chg||0,k||12,dt);

spDef(0,'scarabeo','ferrocola','Ronzone',{col:0x3b302b,acc:0xffb000,boom:0xff6a00},
 (g,r)=>{const b=feMat(g),C=FEC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=new THREE.Group();g.add(r.body);
  /* torace: blocco motore */
  fePart(r,'w_tho',r.body,b,a=>{CY(a,C.ru,0,0,0,.5,.54,H,0,0,'cyl6');CY(a,C.dk,0,0,.06,.55,.12,H,0,0,'cyl6');CY(a,C.dk,0,0,-.17,.54,.08,H,0,0,'cyl6');B(a,C.am,0,.25,-.03,.24,.06,.44);B(a,C.bk,0,.255,-.03,.07,.065,.45);for(const s of[-1,1]){for(let i=0;i<3;i++)B(a,C.dk,s*.25,-.02,-.14+i*.12,.1,.2,.04);CY(a,C.gy,s*.2,.2,.03,.13,.1,0,0,s*.5,'cyl6')}S(a,C.dk,[.12,.16,-.2],[.2,.38,-.36],.08,'tb5');S(a,C.gy,[.2,.36,-.35],[.21,.44,-.41],.11,'tb5');CY(a,C.dk,0,.02,.32,.2,.14,H,0,0,'tb5')});
  r.head=fePart(r,'w_head',r.body,b,a=>{a('sp6',C.dk,0,0,.12,.42,.36,.36);for(const s of[-1,1]){B(a,C.am,s*.11,.15,.24,.24,.06,.12,.25,0,s*.5);S(a,C.dk,[s*.06,.16,.18],[s*.17,.4,.26],.035);S(a,C.dk,[s*.17,.4,.26],[s*.2,.4,.52],.03);B(a,C.am,s*.2,.4,.54,.06,.06,.07)}B(a,C.ru,0,-.1,.27,.18,.12,.1);a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.16,.03,.2,.17,.23,.17);a.G=0},0,.03,.4);
  r.jaw=fePart(r,'w_jaw',r.head,b,a=>{for(const s of[-1,1]){S(a,C.gy,[s*.08,-.08,.24],[s*.16,-.16,.42],.07);a('cn4',C.wh,s*.1,-.18,.54,.08,.24,.08,H+.1,0,s*.35)}});
  r.ab1=fePart(r,'w_ab1',r.body,b,a=>{CY(a,C.dk,0,0,-.03,.2,.1,H,0,0,'tb5');CY(a,C.am,0,0,-.17,.45,.18,H,0,0,'cyl6');CY(a,C.bk,0,0,-.3,.41,.1,H,0,0,'cyl6')},0,-.01,-.28);
  r.ab2=fePart(r,'w_ab2',r.ab1,b,a=>{CY(a,C.am,0,0,-.08,.37,.14,H,0,0,'cyl6');CY(a,C.bk,0,0,-.19,.31,.1,H,0,0,'cyl6');CY(a,C.am,0,0,-.29,.25,.1,H,0,0,'cyl6');CY(a,C.gy,0,0,-.37,.15,.08,H,0,0,'tb5');a('cn4',C.wh,0,0,-.6,.1,.42,.1,-H)},0,0,-.32);
  r.wings=[-1,1].map(s=>fePart(r,'w_w'+s,r.body,b,a=>{a(fePlate([[0,-.07],[0,.1],[.5,.27],[.9,.2],[1,.05],[.72,-.07],[.3,-.1]].map(p=>[p[0]*s,p[1]]),.025),C.wh,0,0,0,1,1,1);a(fePlate([[.03,-.1],[.12,-.2],[.5,-.42],[.68,-.3],[.45,-.1]].map(p=>[p[0]*s,p[1]]),.02),C.wh,0,-.02,0,1,1,1);a(fePlate([[.5,.05],[.55,.24],[.82,.18],[.8,-.01]].map(p=>[p[0]*s,p[1]]),.03),C.ru,0,.012,0,1,1,1);S(a,C.dk,[0,.02,.05],[s*.95,.02,.12],.035);S(a,C.dk,[s*.05,.01,-.1],[s*.55,.01,-.3],.03)},s*.2,.23,.03));
  r.legs=fePart(r,'w_leg',r.body,b,a=>{for(const s of[-1,1])for(let i=0;i<3;i++){const z=.16-i*.16;S(a,C.dk,[s*.12,0,z],[s*.33,-.1,z+.03],.055);S(a,C.gy,[s*.33,-.1,z+.03],[s*.27,-.38,z-.12],.04)}},0,-.17,.02)},
 (e,dt,yy)=>{const r=e.r,t=e.t,q=e.dv0||0,h=feHit(e,dt),f=Math.sin(t*46)*(.62-.2*q)+.2+.25*q;r.wings[1].rotation.z=f;r.wings[0].rotation.z=-f;
  /* q: 0 volo, 1 impennata col pungiglione in avanti (mv) */
  r.body.rotation.x=damp(r.body.rotation.x,.16-q*.75+(e.dsh?.3:0),14,dt)+h*.1;sBank(e,dt,.14);r.head.rotation.x=q*.55+Math.sin(t*3)*.06-h*.4;r.head.rotation.y=Math.sin(t*1.7)*.12;r.jaw.scale.x=1+.35*Math.max(0,Math.sin(t*9))+q*.5;
  const c=-.12+Math.sin(t*5)*.08-q*1.05;r.ab1.rotation.x=c;r.ab2.rotation.x=c*1.1+Math.sin(t*5-.8)*.08;r.legs.rotation.x=.25+Math.sin(t*4)*.1-q*.5;return yy+Math.sin(t*4)*.07+q*.18},
 {role:'Volatore',k:20,short:'Vespa di lamiera con un trapano al posto del pungiglione.',lore:'Un motorino di pompa, due lattine e un trapano: i batteri mangia-ferro li hanno cuciti insieme e il branco ha fatto il resto. Difende il nido, e il nido è tutta la miniera.',tip:'Quando si impenna e mostra il pungiglione sta per scattare: cambia corsia in quel momento.'});
SPEC.ferrocola.mv=(e,dt,vz)=>{/* a 15 metri si impenna un attimo e poi scatta: arriva quando sarebbe arrivata prima */
 if(e.dsT==null){if(e.z<-15.5||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dsh=u>=.42&&u<.84?1:0;e.dv0=damp(e.dv0||0,u<.4?1:0,u<.4?14:9,dt);return vz*(u<.42?.35:u<.84?1.65:1)};

spDef(0,'sciame','limaglia','Mosca Limaglia',{col:0x3b302b,acc:0xffb000,boom:0xffb000},
 (g,r)=>{const b=feMat(g),C=FEC,{B,CY,S}=fhTools(3),H=Math.PI/2;
  r.body=fePart(r,'f_body',g,b,a=>{CY(a,C.dk,0,0,0,.34,.26,H,0,0,'cyl6');CY(a,C.am,0,0,-.02,.36,.07,H,0,0,'cyl6');a('tp6',C.ru,0,-.02,-.26,.32,.3,.28,-H);CY(a,C.bk,0,-.02,-.22,.33,.06,H,0,0,'cyl6');a('cn4',C.gy,0,-.02,-.47,.16,.16,.16,-H);a('sp6',C.dk,0,0,.2,.22,.24,.18);S(a,C.gy,[0,-.06,.26],[0,-.2,.4],.04);for(const s of[-1,1]){B(a,C.am,s*.08,.13,.24,.16,.04,.08,.2,0,s*.55);for(const z of[.08,-.08])S(a,C.dk,[s*.12,-.12,z],[s*.2,-.3,z-.1],.035)}
   a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.13,.02,.23,.17,.2,.17);a.G=0});
  /* ali = mezze lame di sega */
  r.wings=[-1,1].map(s=>fePart(r,'f_w'+s,r.body,b,a=>{const p=[[0,-.05]];for(let i=0;i<=12;i++){const n=-1.25+i*.19,q=i%2?.6:.47;p.push([Math.cos(n)*q,Math.sin(n)*q*.8])}a(fePlate(p.map(v=>[v[0]*s,v[1]]),.022),C.wh,0,0,0,1,1,1);CY(a,C.gy,s*.2,.005,0,.2,.03,0,0,0,'cyl6');B(a,C.am,s*.2,.02,0,.16,.02,.05)},s*.09,.15,-.02))},
 (e,dt,yy)=>{const r=e.r,t=e.t,f=Math.sin(t*62)*.7+.25,h=feHit(e,dt);r.wings[1].rotation.z=f;r.wings[0].rotation.z=-f;/* a scatti, come una mosca */
  const k=Math.floor(t*7);r.body.rotation.y=damp(r.body.rotation.y,Math.sin(k*12.9)*.42,22,dt);r.body.rotation.x=damp(r.body.rotation.x,.1+Math.sin(k*7.7)*.2-h*.6,18,dt);sBank(e,dt,.15);
  sFx(e,dt,7,{vy:-.5,g:4,s0:.05,c:CC(0xffb000)});return yy+Math.sin(t*6)*.08+Math.sin(k*3.3)*.05},
 {role:'Sciame',k:25,short:'Mosca con mezze lame di sega al posto delle ali.',lore:'Nascono a decine dalla limatura che si ammucchia sotto le macchine. Da sole grattano, in sciame affettano una carrozzeria in un respiro.',tip:'Arrivano a zig-zag e in gruppo: le armi ad area le fermano tutte insieme.'});
SPEC.limaglia.mv=(e,dt,vz)=>vz*(1+.38*Math.sin(e.t*9));

spDef(0,'corazzato','trivellone','Scarabeo Frantoio',{sk:'bullone',col:0x3b302b,acc:0xffb000,boom:0xff6a00,my:1.02},
 (g,r)=>{const b=feMat(g),C=FEC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=new THREE.Group();g.add(r.body);
  r.hull=fePart(r,'b_body',r.body,b,a=>{a('sp6',C.dk,0,.58,-.2,1.12,.56,1.5);B(a,C.dk,0,.78,-.3,.7,.1,1.1);CY(a,C.gy,0,.62,-.92,.5,.16,H,0,0,'cyl6');for(const s of[-1,1]){S(a,C.gy,[s*.2,.7,-.85],[s*.28,1.02,-1.12],.12,'tb5');S(a,C.bk,[s*.28,1,-1.1],[s*.29,1.08,-1.18],.15,'tb5')}a.G=1;B(a,C.hot,0,.85,-.3,.52,.06,.95);for(let i=0;i<3;i++)B(a,C.am,0,.89,-.02-i*.28,.44,.04,.1);a.G=0});
  /* elitre: cofani bullonati, incernierati davanti */
  r.ely=[-1,1].map(s=>fePart(r,'b_e'+s,r.body,b,a=>{const L=[1.28,1.22,1.06,.8],K=[C.ru,C.dk,C.ru,C.dk];for(let k=0;k<4;k++){const f=.2+k*.4;B(a,K[k],s*Math.sin(f)*.62,-.56+Math.cos(f)*.6,-.62+k*.03,.29,.07,L[k],0,0,-s*f);B(a,k>1?C.dk:C.ru,s*Math.sin(f)*.54,-.56+Math.cos(f)*.5,-.62-L[k]/2+.03+k*.03,.24,.07,.2,.7,0,-s*f)}for(let i=0;i<4;i++)B(a,i%2?C.am:C.bk,s*.6,-.43,-.2-i*.17,.09,.12,.16,0,0,-s*1.2);for(const z of[-.2,-.95])CY(a,C.gy,s*.3,.01,z,.09,.05,0,0,-s*.5,'tb5');B(a,C.ox,s*.36,-.02,-.6,.2,.05,.26,0,.2,-s*.6)},s*.02,.98,.32));
  r.tur=fePart(r,'b_head',r.body,b,a=>{a('sp6',C.ru,0,.06,.02,1.06,.66,.62);a('sp6',C.dk,0,.02,-.06,1.1,.6,.5);for(let i=0;i<7;i++){const n=(i-3)*.36;B(a,i%2?C.bk:C.am,Math.sin(n)*.5,.1+Math.cos(n)*.17,.24-Math.abs(i-3)*.035,.19,.1,.09,-.2,0,-n*.8)}B(a,C.dk,0,-.1,.36,.5,.32,.4);for(const s of[-1,1]){B(a,C.am,s*.17,.07,.52,.24,.07,.12,.2,0,s*.42);S(a,C.gy,[s*.26,-.2,.4],[s*.42,-.24,.72],.13);S(a,C.wh,[s*.42,-.24,.72],[s*.2,-.25,1],.1);a('cn4',C.wh,s*.31,-.2,.78,.1,.16,.1,0,0,s*1.4)}a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.2,-.03,.54,.14,.13,.12);a.G=0},0,.74,.42);
  r.rol=fePart(r,'b_rol',r.tur,b,a=>{CY(a,C.gy,0,0,0,.2,.42,0,0,H,'cyl6');for(let i=0;i<6;i++){const n=i*1.047;B(a,C.wh,(i%3-1)*.13,Math.cos(n)*.12,Math.sin(n)*.12,.09,.07,.07,-n)}},0,-.25,.62);
  /* corno = cannone, con la forca da scarabeo rinoceronte */
  r.bar=fePart(r,'b_bar',r.tur,b,a=>{CY(a,C.dk,0,0,.34,.2,.86,H,0,0,'cyl6');CY(a,C.am,0,0,.2,.25,.08,H,0,0,'cyl6');CY(a,C.gy,0,0,.72,.28,.14,H,0,0,'cyl6');for(const s of[-1,1]){S(a,C.dk,[s*.08,.08,.5],[s*.2,.3,.72],.09);a('cn4',C.wh,s*.24,.43,.84,.11,.34,.11,.6,0,-s*.25)}},0,.28,.3);r.mz=1.3;
  /* sei zampe a pistone in due tripodi: uno poggia mentre l'altro avanza */
  r.legs=[0,1].map(k=>fePart(r,'b_l'+k,g,b,a=>{for(const s of[-1,1])for(let i=0;i<3;i++){if((i+(s>0?0:1))%2!==k)continue;const z=[.3,-.18,-.68][i],d=[.16,0,-.18][i],x=s*(i===1?.95:.88);S(a,C.dk,[s*.4,.56,z],[s*.8,.8,z+d],.15);S(a,C.gy,[s*.8,.8,z+d],[x,.12,z+d*1.7],.1);S(a,C.am,[s*.8,.78,z+d],[s*.85,.48,z+d*1.35],.15,'tb5');CY(a,C.bk,s*.8,.8,z+d,.19,.16,H,0,0,'cyl6');B(a,C.dk,x,.05,z+d*1.7+.04,.17,.1,.26)}}));
  r.ch=charge(r.bar,.9)},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/3),ph=t*7.5;sAim(e,dt,r.tur);
  r.legs.forEach((l,i)=>{const p=ph+i*Math.PI;l.position.z=-Math.sin(p)*.15*k;l.position.y=Math.max(0,Math.cos(p))*.13*k});
  const kick=Math.max(0,e.rc.x);r.body.position.y=Math.abs(Math.sin(ph))*.05*k-c*.07;r.body.rotation.x=-kick*.16+c*.05;r.body.rotation.z=Math.sin(ph)*.035*k;
  r.bar.position.z=.3-kick*.3;r.tur.rotation.x=c*.16-h*.12;r.rol.rotation.x+=dt*(7+16*c);
  const o=.03+c*.42+(c>.05?Math.sin(t*55)*.035*c:0);r.ely[1].rotation.z=o;r.ely[0].rotation.z=-o;r.ely[1].rotation.x=r.ely[0].rotation.x=o*.55;
  sSmoke(e,dt,5+c*12,(Math.random()<.5?-1:1)*.29,1.12,-1.18,0x3a3a3a);return yy},
 {role:'Corazzato',k:10,short:'Scarabeo rinoceronte grande come un’auto, con un cannone per corno.',lore:'Era il frantoio della cava. I batteri gli hanno dato sei zampe e la fame: mastica roccia, lamiere e chi gli taglia la strada. Sotto i cofani arde ancora la vecchia caldaia.',tip:'Lento ma robusto: quando solleva le elitre sta per sparare, cambia corsia.'});
SPEC.trivellone.mv=(e,dt,vz)=>vz*(1+.22*Math.sin(e.t*15));

spDef(0,'torretta','sentinella','Mantide Vedetta',{sk:'tracciante',col:0x3b302b,acc:0xffb000,boom:0xffb000,my:1.06},
 (g,r)=>{const b=feMat(g),C=FEC,{B,CY,S}=fhTools(3),H=Math.PI/2;
  fePart(r,'m_leg',g,b,a=>{CY(a,C.dk,0,.56,-.05,.36,.3,H,0,0,'cyl6');for(const s of[-1,1])for(const [z,x,q] of[[.12,.6,.44],[-.2,.66,-.5]]){S(a,C.dk,[s*.12,.56,z],[s*.42,.86,z+q*.45],.09);S(a,C.gy,[s*.42,.86,z+q*.45],[s*x,.06,q],.065);CY(a,C.am,s*.42,.86,z+q*.45,.13,.12,H,0,0,'cyl6');CY(a,C.gy,s*x,.05,q,.24,.1,0,0,0,'cyl6')}});
  r.ab=fePart(r,'m_ab',g,b,a=>{const P0=[[0,0,-.1,.32],[0,.05,-.3,.4],[0,.13,-.49,.38],[0,.24,-.66,.3],[0,.37,-.8,.2]];P0.forEach((p,i)=>CY(a,i%2?C.ru:C.dk,p[0],p[1],p[2],p[3],.2,H-.12*i,0,0,'cyl6'));for(const i of[1,3])CY(a,C.am,0,P0[i][1],P0[i][2],P0[i][3]+.03,.05,H-.12*i,0,0,'cyl6');for(const s of[-1,1])S(a,C.gy,[s*.04,.42,-.86],[s*.12,.6,-1],.035)},0,.6,-.12);
  /* ali di lamiera con occhi dipinti: chiuse sull'addome, si spalancano prima di sparare */
  r.wings=[-1,1].map(s=>fePart(r,'m_w'+s,g,b,a=>{a(fePlate([[0,-.06],[0,.08],[.45,.24],[.88,.2],[1.02,-.02],[.8,-.26],[.35,-.26]].map(p=>[p[0]*s,p[1]]),.025),C.am,0,0,0,1,1,1);a(fePlate([[.78,.21],[.88,.2],[1.02,-.02],[.8,-.26],[.7,-.26],[.84,0]].map(p=>[p[0]*s,p[1]]),.032),C.ru,0,.006,0,1,1,1);for(const y of[.012,-.034]){CY(a,C.bk,s*.52,y,-.01,.3,.02,0,0,0,'cyl6');CY(a,C.wh,s*.52,y*1.5,-.01,.17,.024,0,0,0,'cyl6');CY(a,C.red,s*.52,y*2,-.01,.08,.028,0,0,0,'cyl6')}S(a,C.dk,[0,.01,.03],[s*.86,.01,.2],.04);S(a,C.dk,[0,.01,-.03],[s*.8,.01,-.24],.035)},s*.07,.88,-.16));
  r.tur=fePart(r,'m_tho',g,b,a=>{for(const s of[-1,1]){S(a,C.dk,[s*.1,0,-.04],[s*.06,.62,.16],.07);S(a,C.am,[s*.1,.12,0],[-s*.07,.34,.07],.035);S(a,C.am,[s*.08,.34,.07],[-s*.06,.56,.14],.035)}B(a,C.ru,0,.46,.12,.26,.24,.18,.3);B(a,C.bk,0,.47,.215,.18,.04,.03,.3);CY(a,C.gy,0,.02,0,.34,.1,0,0,0,'cyl6')},0,.62,.02);
  r.head=fePart(r,'m_head',r.tur,b,a=>{a('cn4',C.ru,0,-.02,.06,.5,.36,.3,Math.PI,H/2,0);B(a,C.dk,0,.13,.03,.4,.09,.2);B(a,C.am,0,.185,.05,.2,.03,.16);for(const s of[-1,1]){S(a,C.dk,[s*.06,.17,.06],[s*.22,.46,-.02],.03);S(a,C.dk,[s*.22,.46,-.02],[s*.34,.62,-.2],.025);a('cn4',C.wh,s*.05,-.2,.14,.05,.12,.05,Math.PI-.4,0,0)}a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.23,.1,.09,.2,.23,.2,0,0,-s*.4);a.G=0},0,.72,.2);
  r.bar=fePart(r,'m_bar',r.tur,b,a=>{for(const s of[-1,1]){CY(a,C.dk,s*.07,0,.2,.1,.5,H,0,0,'tb5');CY(a,C.gy,s*.07,0,.44,.13,.08,H,0,0,'tb5')}B(a,C.gy,0,0,.02,.24,.12,.14)},0,.44,.24);r.mz=.8;
  r.arms=[-1,1].map(s=>fePart(r,'m_a'+s,r.tur,b,a=>{S(a,C.ru,[0,0,0],[s*.16,-.16,.36],.11);CY(a,C.dk,0,0,0,.17,.14,0,0,H,'cyl6');CY(a,C.am,s*.16,-.16,.36,.15,.12,0,0,H,'cyl6')},s*.16,.42,.12));
  r.fore=[-1,1].map((s,i)=>fePart(r,'m_f'+s,r.arms[i],b,a=>{const p=[[.03,0],[.07,.62],[0,.8],[-.06,.6]];for(let k=0;k<5;k++)p.push([k%2?-.06:-.15,.52-k*.11]);p.push([-.05,0]);const q=fePlate(p,.05);q.rotateZ(Math.PI/2);a(q,C.wh,.025,0,0,1,1,1);B(a,C.dk,0,.02,.2,.08,.07,.46);B(a,C.am,0,.06,.12,.085,.03,.12)},s*.16,-.16,.36));
  r.ch=charge(r.bar,.6)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);
  /* dondolio da mantide in agguato; carica = ali spalancate e falci alzate; sparo = falciata */
  const sw=Math.sin(t*1.9)*(1-c);r.tur.rotation.z=sw*.13;r.tur.rotation.x=.06+sw*sw*.05-c*.2+k*.3;r.head.rotation.z=-sw*.2+Math.sin(Math.floor(t*1.3)*5.1)*.22*(1-c);r.head.rotation.x=c*.2-k*.25-h*.3;
  r.bar.position.z=.24-k*.2;r.ab.rotation.x=Math.sin(t*2.3)*.05+c*.3;
  const o=E.outC(Math.min(1,c*1.5));r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.y=s*(1.45-1.2*o);w.rotation.z=s*(.12+.75*o+(o>.1?Math.sin(t*48)*.05:0))});
  r.arms.forEach((m,i)=>{const s=i?1:-1;m.rotation.x=.1+Math.sin(t*2.4+i)*.07-c*.75+k*.9;m.rotation.y=s*(.1+c*.45)});r.fore.forEach((f,i)=>f.rotation.x=-2.45+Math.sin(t*2.4+i*2)*.09+c*.75+Math.min(1.9,k*3.6));return yy},
 {role:'Sentinella',k:12,short:'Mantide di tubi con falci seghettate e due canne sotto il muso.',lore:'Il traliccio di guardia dei depositi Halvar ha imparato a stare in agguato. Dondola come un rottame al vento, finché qualcosa di caldo passa davanti ai suoi fari.',tip:'Se spalanca le ali dagli occhi dipinti sta mirando: aspetta il colpo, poi passa nella sua corsia.'});

spDef(0,'bombarda','zavorra','Falena Fornace',{sk:'colata',col:0x3b302b,acc:0xff6a00,boom:0xff6a00,my:-.42},
 (g,r)=>{const b=feMat(g),C=FEC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.hull=new THREE.Group();g.add(r.hull);
  fePart(r,'h_body',r.hull,b,a=>{CY(a,C.ru,0,0,.02,.56,.6,H,0,0,'cyl6');CY(a,C.dk,0,0,-.14,.6,.08,H,0,0,'cyl6');CY(a,C.dk,0,0,.16,.6,.08,H,0,0,'cyl6');B(a,C.ox,.12,.25,0,.2,.06,.2,0,.2,-.2);for(let i=0;i<10;i++){const n=i*.628;a('cn4',i%2?C.wh:C.am,Math.cos(n)*.28,Math.sin(n)*.26,.36,.13,.34,.13,-.5*Math.sin(n)+.25,0,n-H)}S(a,C.dk,[-.12,.22,-.1],[-.2,.5,-.3],.12,'tb5');CY(a,C.gy,-.21,.52,-.32,.17,.07,.5,0,.3,'tb5');for(const s of[-1,1]){S(a,C.dk,[s*.24,-.16,.26],[s*.3,-.42,.22],.05);S(a,C.dk,[s*.24,-.16,-.18],[s*.3,-.42,-.16],.05);S(a,C.gy,[s*.3,-.42,.24],[s*.3,-.42,-.2],.05);S(a,C.gy,[s*.3,-.42,.22],[s*.1,-.62,.12],.045);S(a,C.gy,[s*.3,-.42,-.16],[s*.1,-.62,-.08],.045)}});
  r.head=fePart(r,'h_head',r.hull,b,a=>{a('sp6',C.dk,0,0,.08,.4,.36,.34);for(const s of[-1,1]){B(a,C.am,s*.1,.14,.2,.2,.05,.1,.3,0,s*.5);S(a,C.dk,[s*.08,.14,.12],[s*.36,.46,.32],.045);for(let i=0;i<5;i++){const u=.3+i*.16;B(a,C.am,s*(.08+.28*u),.14+.32*u,.12+.2*u,.03,.03,.3-i*.03,0,s*.4,s*.5)}a('cn4',C.wh,s*.07,-.16,.2,.06,.16,.06,Math.PI-.3)}a.G=1;for(const s of[-1,1])a('sp6',C.red,s*.15,.02,.17,.16,.18,.15);a.G=0},0,.05,.5);
  r.ab=fePart(r,'h_ab',r.hull,b,a=>{for(let i=0;i<4;i++)CY(a,i%2?C.ru:C.dk,0,-.02*i,-.1-i*.16,.5-i*.1,.15,H-.05*i,0,0,'cyl6');CY(a,C.am,0,-.03,-.34,.4,.05,H,0,0,'cyl6');a('cn4',C.gy,0,-.07,-.75,.14,.22,.14,-H)},0,0,-.26);
  /* sacca di brace sotto la pancia: gabbia di tondini, uova roventi che pulsano */
  r.pod=fePart(r,'h_pod',r.hull,b,a=>{B(a,C.bk,0,.1,0,.36,.06,.4);a.G=1;a('sp6',C.hot,0,-.04,.02,.4,.34,.42);a('sp6',C.ye,.06,-.1,.1,.2,.18,.2);a('sp6',C.am,-.1,-.08,-.08,.2,.18,.2);a.G=0},0,-.36,.02);
  r.wings=[-1,1].map(s=>fePart(r,'h_w'+s,r.hull,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,-.08],[0,.18],[.32,.52],[.88,.66],[1.14,.44],[1,.06],[.45,-.08]]),.03),C.rl,0,0,0,1,1,1);a(fePlate(m([[.02,-.06],[.45,-.08],[.86,-.18],[.92,-.46],[.62,-.72],[.42,-.55],[.26,-.6],[.1,-.34]]),.025),C.ru,0,-.02,0,1,1,1);
   a(fePlate(m([[.8,.64],[.88,.66],[1.14,.44],[1,.06],[.9,.05],[1.02,.4]]),.036),C.dk,0,.006,0,1,1,1);for(const y of[.014,-.044]){CY(a,C.bk,s*.62,y,.3,.42,.024,0,0,0,'cyl6');CY(a,C.ye,s*.62,y*1.5,.3,.3,.026,0,0,0,'cyl6');CY(a,C.bk,s*.62,y*2,.3,.15,.03,0,0,0,'cyl6')}CY(a,C.am,s*.52,0,-.38,.24,.02,0,0,0,'cyl6');CY(a,C.bk,s*.52,.008,-.38,.12,.02,0,0,0,'cyl6');for(const q of[[.9,.6],[1,.2],[.8,-.3]])S(a,C.dk,[0,.012,.02],[s*q[0],.012,q[1]],.04)},s*.22,.18,.04));
  r.bar=new THREE.Group();r.bar.position.set(0,-.4,.1);r.hull.add(r.bar);r.ch=charge(r.bar,0);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x);
  /* battito pesante: il corpo sale quando le ali scendono; prima di sganciare le alza e mostra la pancia */
  const p=t*5.6,w=Math.sin(p+.35*Math.sin(p)),f=w*.55*(1-c)+c*.95-k*1.3+.1;r.wings[1].rotation.z=f;r.wings[0].rotation.z=-f;r.wings[1].rotation.y=-c*.25;r.wings[0].rotation.y=c*.25;
  r.hull.rotation.z=Math.sin(t*1.3)*.07;r.hull.rotation.x=damp(r.hull.rotation.x,-c*.5+k*.3+.06,10,dt);r.head.rotation.x=c*.4-h*.35+Math.sin(t*2)*.06;r.ab.rotation.x=-.12+Math.cos(p)*.1-c*.35;
  r.pod.scale.setScalar(1+.08*Math.sin(t*6)+c*.4-Math.min(.5,k*.8));if(c>.2)sFx(e,dt,16*c,{y:yy-.5,vy:-1,g:3,s0:.08,c:CC(0xff6a00)});return yy-w*.1+c*.12},
 {role:'Bombardiere',k:12,short:'Falena di lamiera che cova brace nella pancia.',lore:'È attratta dalla luce della vecchia fornace: ci si posa, si riempie di minerale fuso e riparte. Le uova che lascia cadere non si schiudono, esplodono.',tip:'Quando alza le ali e mostra la pancia sta per sganciare: guarda l’ombra a terra e spostati.'});
SPEC.zavorra.mv=(e,dt,vz)=>vz*(1+.3*Math.cos(e.t*5.6));
