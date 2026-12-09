/* ================= MERCANTE ================= */
/* Tutto il chiosco usa materiali propri (ZM) e la tavolozza calda fissa SHOPPAL: stessi colori su ogni pianeta.
 Le luci della scena diventano calde quando la camera e' sul chiosco (shopPalTick). */
const ZMC={};
function ZM(c,r,m){const k=c+'|'+r+'|'+m;return ZMC[k]||(ZMC[k]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:r==null?.7:r,metalness:m==null?0:m}))}
const ZGC={};const ZG=c=>ZGC[c]||(ZGC[c]=new THREE.MeshBasicMaterial({color:c}));/* superfici che emettono luce propria (pannelli retroilluminati) */
const ZAC={};const ZA=c=>ZAC[c]||(ZAC[c]=new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));/* vetro: additivo tenue */
/* generatore deterministico: il chiosco e' sempre identico */
function zRnd(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}

/* Zarko: geco spaziale, oste e mercante. Camicia hawaiana corallo a ibischi, occhialoni da pilota alzati sulla fronte
 (e' lui che guida la navicella), dente d'oro, catena con la moneta portafortuna, strofinaccio in spalla, dita a ventosa.
 r.arms/fore/hands = spalla/gomito/mano; r.frills = creste laterali; r.gog = occhialoni; r.eyes/pup/lids = occhi. */
function buildLizard(){
 const lz=new THREE.Group(),r={};lz.userData.r=r;
 const skin=ZM(0x3aa05c,.55),skinD=ZM(0x1c4a32,.6),skinL=ZM(0x9ad86a,.6),belly=ZM(0xe0f0a8,.65),bellyD=ZM(0xb8d070,.7),
  shirt=ZM(0xff6a3d,.75),shirtD=ZM(0xc8502c,.75),cream=ZM(0xfff6e6,.75),pink=ZM(0xff7ac0,.7),leaf=ZM(0x9ad86a,.7),leafD=ZM(0x3aa05c,.7),
  gold=ZM(0xffc83d,.32,.35),goldD=ZM(0xc07a3c,.4,.3),strap=ZM(0x55301c,.8),eyeM=ZM(0xffc83d,.22),eyeR=ZM(0xff9a2a,.4),pupM=ZM(0x140a07,.3),wht=ZM(0xfff6e6,.2),
  amb=ZM(0xff9a2a,.55),ambD=ZM(0xc0602a,.6),lens=ZM(0xff9a2a,.12,.25),tg=ZM(0xff7ac0,.5),towel=ZM(0xfff6e6,.85),stripe=ZM(0xff6a3d,.85);
 r.torso=new THREE.Group();lz.add(r.torso);const TO=r.torso;
 /* corpo a pera, ventre a placche */
 P('sph',skin,.68,1.0,.58,0,.45,0,TO);P('sph',belly,.42,.72,.17,0,.4,.22,TO);
 for(let k=0;k<5;k++)P('box',bellyD,.3-Math.abs(k-2)*.03,.018,.02,0,.13+k*.12,.305,TO);
 for(const [x,y,z,s] of[[-.2,.78,-.2,.1],[.16,.66,-.25,.08],[-.05,.9,-.22,.07],[.24,.86,-.12,.06]])P('sph',skinD,s,s*.6,s,x,y,z,TO);
 /* camicia hawaiana aperta: due pannelli, schiena, colletto */
 for(const sd of[-1,1]){P('box',shirt,.25,.52,.55,sd*.215,.6,-.015,TO);
  const lp=P('box',shirt,.15,.2,.05,sd*.12,.84,.255,TO);lp.rotation.z=sd*.55;P('box',shirtD,.15,.03,.052,sd*.12,.75,.256,TO).rotation.z=sd*.55;
  for(let k=0;k<3;k++){const y=.43+k*.14,x=sd*(.19+.045*(k%2));P('sph',cream,.085,.085,.024,x,y,.282,TO);P('sph',pink,.03,.03,.02,x,y,.295,TO);P('box',leaf,.07,.02,.02,x+sd*.055,y-.04,.284,TO).rotation.z=sd*.6}
  P('box',cream,.02,.02,.02,sd*.115,.55,.28,TO)}
 P('box',shirt,.6,.52,.12,0,.6,-.215,TO);P('box',shirt,.52,.07,.5,0,.875,-.02,TO);
 for(let k=0;k<5;k++){const x=-.22+k*.11,y=.44+(k%2)*.2;P('sph',cream,.09,.09,.024,x,y,-.282,TO);P('sph',pink,.032,.032,.02,x,y,-.295,TO);P('box',leafD,.08,.022,.02,x+.06,y+.05,-.284,TO).rotation.z=.5}
 /* catena e moneta portafortuna */
 for(let k=0;k<9;k++){const a=-1.15+k*.29;P('sph',gold,.035,.035,.035,Math.sin(a)*.17,.86-Math.cos(a)*.13+.12,.12+Math.cos(a)*.13,TO)}
 const md=P('cyl',gold,.14,.025,.14,0,.69,.3,TO);md.rotation.x=Math.PI/2-.12;P('cyl',ZM(0xff9a2a,.35,.3),.09,.03,.09,0,.69,.305,TO).rotation.x=Math.PI/2-.12;
 /* strofinaccio sulla spalla sinistra */
 P('box',towel,.18,.035,.6,.31,.93,0,TO);P('box',towel,.18,.32,.035,.31,.78,.29,TO);for(const y of[.7,.76])P('box',stripe,.185,.025,.038,.31,y,.29,TO);P('box',towel,.18,.24,.035,.31,.82,-.3,TO);
 /* testa: cranio largo, muso, mascella mobile */
 r.head=new THREE.Group();r.head.position.set(0,.9,0);TO.add(r.head);const H=r.head;
 P('sph',skin,.62,.44,.56,0,.2,-.02,H);P('sph',skin,.46,.27,.56,0,.12,.27,H);P('sph',skinL,.3,.08,.3,0,.27,.33,H);
 r.jaw=P('sph',belly,.39,.13,.48,0,.02,.29,H);
 for(const sd of[-1,1]){P('sph',skinD,.045,.03,.04,sd*.07,.2,.55,H);const ml=P('box',skinD,.17,.016,.016,sd*.13,.08,.44,H);ml.rotation.y=sd*.55;ml.rotation.z=-sd*.18;
  for(const [x,y,z,s] of[[.17,.22,.38,.04],[.24,.28,.2,.05],[.27,.14,.12,.035]])P('sph',skinD,s,s*.5,s,sd*x,y,z,H)}
 P('box',gold,.04,.05,.03,.09,.055,.52,H);/* dente d'oro */
 /* occhi da geco: globo ambra, pupilla a fessura, palpebra superiore */
 r.pup=[];r.lids=[];r.eyes=[-1,1].map(sd=>{const e=new THREE.Group();e.position.set(sd*.215,.31,.11);H.add(e);
  P('sph',eyeR,.23,.23,.23,0,0,0,e);P('sph',eyeM,.2,.2,.1,0,0,.075,e);
  const pu=P('box',pupM,.038,.13,.04,0,0,.115,e);r.pup.push(pu);P('sph',wht,.045,.045,.02,-sd*.035,.045,.125,e);
  const ld=P('sph',skin,.25,.13,.25,0,.075,-.005,e);r.lids.push(ld);return e});
 r.brows=[-1,1].map(sd=>{const b=P('box',skinD,.2,.045,.09,sd*.215,.445,.14,H);b.rotation.z=-sd*.15;return b});
 /* creste laterali a ventaglio */
 r.frills=[-1,1].map(sd=>{const f=new THREE.Group();f.position.set(sd*.27,.14,-.08);H.add(f);
  [[0,.36,.25,0],[1.15,.24,.19,.12],[1.95,.22,.17,-.12]].forEach(([a,h,w,y],i)=>{const c=P('cone',i?amb:ambD,w,h,.06,sd*h*.35,y,-.02*i,f);c.rotation.z=-sd*(Math.PI/2-(i===1?.45:i===2?-.42:0));P('sph',ambD,.05,.05,.05,sd*h*.72,y*1.6,-.02*i,f)});
  if(sd>0){P('sph',gold,.05,.05,.05,.08,-.12,.02,f);P('sph',gold,.07,.07,.07,.08,-.2,.02,f)}return f});
 r.crest=[];for(let k=0;k<5;k++){const c=P('cone',amb,.075,.16-.022*k,.075,0,.41-.055*k,-.08-.1*k,H);c.rotation.x=-.55;r.crest.push(c)}
 /* occhialoni da pilota alzati sulla fronte */
 r.gog=new THREE.Group();r.gog.position.set(0,.38,.05);r.gog.rotation.x=-.42;H.add(r.gog);
 const st=P('tor',strap,.64,.64,.64,0,0,-.04,r.gog);st.rotation.x=Math.PI/2;st.scale.set(.64,.58,1.6);
 for(const sd of[-1,1]){const rm=P('cyl',gold,.21,.08,.21,sd*.125,.02,.25,r.gog);rm.rotation.x=Math.PI/2;const ln=P('cyl',lens,.16,.085,.16,sd*.125,.02,.262,r.gog);ln.rotation.x=Math.PI/2;
  P('box',ZM(0xfff6e6,.1),.04,.04,.02,sd*.125-.035,.055,.31,r.gog)}
 P('box',goldD,.07,.04,.05,0,.03,.26,r.gog);
 r.tongue=new THREE.Group();r.tongue.position.set(0,.06,.48);H.add(r.tongue);P('box',tg,.06,.025,.3,0,0,.15,r.tongue);for(const sd of[-1,1])P('box',tg,.025,.02,.09,sd*.025,0,.33,r.tongue).rotation.y=sd*.35;r.tongue.scale.z=.001;
 /* braccia: manica, gomito, polso con bracciale, mano con dita a ventosa */
 r.arms=[];r.fore=[];r.hands=[];
 for(const sd of[-1,1]){const a=new THREE.Group();a.position.set(sd*.38,.79,0);TO.add(a);
  P('box',shirt,.23,.24,.23,0,-.06,0,a);P('box',shirtD,.24,.04,.24,0,-.17,0,a);P('box',skin,.12,.24,.12,0,-.26,0,a);
  const f=new THREE.Group();f.position.y=-.36;a.add(f);P('sph',skin,.14,.14,.14,0,0,0,f);P('box',skin,.115,.25,.115,0,-.13,0,f);P('cyl',gold,.15,.045,.15,0,-.2,0,f);
  const h=new THREE.Group();h.position.y=-.27;f.add(h);P('sph',skin,.16,.12,.16,0,0,0,h);
  for(let k=0;k<3;k++){const x=(k-1)*.05;const fg=P('box',skin,.035,.1,.035,x,-.08,.035,h);fg.rotation.x=.35;P('sph',skinL,.055,.04,.055,x,-.13,.055,h)}
  P('box',skin,.035,.08,.035,sd*.08,-.03,.04,h).rotation.z=sd*.7;
  r.arms.push(a);r.fore.push(f);r.hands.push(h)}
 r.glass=new THREE.Group();r.glass.position.set(0,-.12,.07);r.hands[0].add(r.glass);P('cyl',ZA(0x3a3328),.14,.18,.14,0,0,0,r.glass);P('cyl',ZA(0x5a4a30),.15,.012,.15,0,.09,0,r.glass);P('cyl',ZM(0xfff6e6,.2),.12,.015,.12,0,-.09,0,r.glass);r.glass.visible=false;
 r.rag=P('box',towel,.16,.03,.18,0,-.1,.06,r.hands[1]);r.rag.visible=false;
 r.tail=[];let par=TO;for(let i=0;i<4;i++){const sg=new THREE.Group();sg.position.set(0,i?0:.16,i?-.22:-.2);P('box',skin,.17-.032*i,.14-.024*i,.24,0,0,-.11,sg);P('box',skinD,.175-.032*i,.03,.07,0,.035-.004*i,-.16,sg);P('cone',amb,.045,.09,.045,0,.08-.012*i,-.08,sg);par.add(sg);r.tail.push(sg);par=sg}
 r.st={blink:2,bt:0,tg:4,tt:0,wave:0,happy:0,act:'idle',at:2,ap:0,poke:0};
 return lz;
}
/* Il chiosco: piattino volante in smalto crema con bordi di rame, luci da luna park, gondole motore in ottone,
 ponte in teak, bancone di bambu' con piano di noce e corrimano d'ottone, retrobottega con bottiglie retroilluminate,
 registratore di cassa d'epoca (cassetto, manovella e bandierina scattano a ogni vendita), bicchieri appesi,
 torce tiki, lucine a goccia, tetto di paglia a falde, insegna al neon, palma in vaso di terracotta. */
function buildShop(){
 const g=new THREE.Group(),r={};g.userData.r=r;const rd=zRnd(7);
 const enamel=ZM(0xf0d8a8,.45,.08),enamelD=ZM(0xc8a070,.5,.08),hullD=ZM(0x2e1810,.55,.25),copper=ZM(0xc07a3c,.35,.45),brass=ZM(0xffc83d,.32,.4),
  teak=ZM(0xc07a3c,.8),teakD=ZM(0x8a4f28,.85),walnut=ZM(0x55301c,.45,.05),walnutD=ZM(0x2e1810,.6),bam=ZM(0xe8b060,.7),bamD=ZM(0x8a4f28,.75),
  straw=ZM(0xe8b060,.95),straw2=ZM(0xc08a40,.95),straw3=ZM(0xffe0a0,.95),coral=ZM(0xff6a3d,.6),cream=ZM(0xfff6e6,.6),dark=ZM(0x2e1810,.6,.2),terra=ZM(0xc0602a,.85),leafA=ZM(0x3aa05c,.7),leafB=ZM(0x1c4a32,.7),leafC=ZM(0x9ad86a,.7);
 r.body=new THREE.Group();g.add(r.body);const B=r.body;
 /* scafo a disco */
 const lp=[[0,.12],[1.1,.14],[2.15,.42],[2.5,.72],[2.46,.95],[2.25,1.12],[0,1.12]].map(v=>new THREE.Vector2(v[0],v[1]));
 const hg=new THREE.LatheGeometry(lp,20);hg.scale(1,1,.76);B.add(new THREE.Mesh(hg,enamel));
 const rg=new THREE.TorusGeometry(2.5,.08,6,48);rg.rotateX(Math.PI/2);rg.scale(1,1,.76);const rm=new THREE.Mesh(rg,copper);rm.position.y=.74;B.add(rm);
 const sg=new THREE.TorusGeometry(2.22,.035,4,48);sg.rotateX(Math.PI/2);sg.scale(1,1,.76);const sm=new THREE.Mesh(sg,ZA(0xff9a2a));sm.position.y=.44;B.add(sm);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;P('sph',brass,.07,.07,.07,Math.sin(a)*2.33,.9,Math.cos(a)*2.33*.76,B)}
 r.bulbs=[];for(let i=0;i<28;i++){const a=i/28*Math.PI*2;r.bulbs.push(P('sph',ADDM(i%2?0xffc83d:0xffe0a0),.095,.095,.095,Math.sin(a)*2.58,.74,Math.cos(a)*2.58*.76,B))}
 /* ponte in teak */
 P('cyl',teak,4.4,.05,4.4*.76,0,1.14,0,B);for(let k=-3;k<=3;k++)P('box',teakD,3.9-Math.abs(k)*.3,.012,.025,0,1.17,k*.42,B);
 /* gondole motore in smalto e ottone */
 r.nf=[];r.nav=[];
 for(const sd of[-1,1]){const n=new THREE.Group();n.position.set(sd*2.55,.82,-.2);B.add(n);
  P('cyl',enamel,.56,2.5,.56,0,0,0,n).rotation.x=Math.PI/2;for(const z of[-.6,.4,.95])P('cyl',copper,.6,.09,.6,0,0,z,n).rotation.x=Math.PI/2;
  const ir=P('tor',ZA(0xff9a2a),.5,.5,.5,0,0,1.26,n);P('sph',hullD,.38,.38,.12,0,0,1.24,n);P('sph',brass,.1,.1,.1,0,0,1.3,n);
  P('cyl',hullD,.44,.2,.44,0,0,-1.3,n).rotation.x=Math.PI/2;const f=flame(n,0,0,-1.4,.3,.5,0xff9a2a);f.rotation.x=Math.PI/2;r.nf.push(f);
  P('box',enamelD,.05,.5,.55,0,.4,-.85,n);r.nav.push(P('sph',ADDM(sd<0?0xff9a2a:0xfff6e6),.12,.12,.12,0,.68,-1.05,n));
  P('box',hullD,.5,.1,.3,-sd*.3,0,0,n)}
 /* propulsori inferiori e zampe di atterraggio */
 r.fl=[];for(const xx of[-1.25,1.25])for(const zz of[-.75,.75]){P('cyl',hullD,.46,.3,.46,xx,.08,zz,B);P('cyl',ADDM(0xff9a2a),.34,.04,.34,xx,-.08,zz,B);r.fl.push(flame(B,xx,-.1,zz,.34,.3,0xff9a2a))}
 r.legs=[];for(const xx of[-1,1])for(const zz of[-1,1]){const l=new THREE.Group();l.position.set(xx*1.7,.42,zz*1.05);const st=P('box',hullD,.11,.6,.11,0,-.24,0,l);st.rotation.z=-xx*.35;P('cyl',brass,.14,.3,.14,xx*.06,-.1,0,l);P('cyl',copper,.42,.06,.42,xx*.1,-.54,0,l);g.add(l);r.legs.push(l)}
 /* retrobottega: cabina in smalto con oblo' caldi */
 P('box',enamel,3.6,1.5,.9,0,1.9,-1.3,B);const cr=P('cyl',enamel,.9,3.6,.9,0,2.65,-1.3,B);cr.rotation.z=Math.PI/2;P('box',copper,3.62,.06,.92,0,2.66,-1.3,B);
 for(const sd of[-1,1]){const po=P('cyl',copper,.5,.06,.5,sd*1.82,2.05,-1.3,B);po.rotation.z=Math.PI/2;P('cyl',ZG(0xffc070),.36,.07,.36,sd*1.83,2.05,-1.3,B).rotation.z=Math.PI/2}
 /* parete delle bottiglie: legno, pannelli retroilluminati, mensole di noce con staffe d'ottone */
 P('box',walnutD,3.5,1.45,.04,0,1.9,-.84,B);
 for(const y of[1.62,2.14]){P('box',ZG(0x8a4a1e),3.3,.42,.02,0,y+.22,-.815,B);P('box',ZG(0xd07a30),3.3,.05,.02,0,y+.05,-.81,B);
  P('box',walnut,3.36,.05,.26,0,y,-.72,B);P('box',brass,3.36,.018,.02,0,y+.02,-.585,B);for(const x of[-1.55,0,1.55])P('box',brass,.04,.1,.2,x,y-.06,-.74,B)}
 r.jars=[];
 const glassC=[0xc07a3c,0x1c4a32,0x8a2e5a,0x2a8a9a,0xff9a2a,0x55301c,0xe8b060],lab=[cream,ZM(0xffe0a0,.7),ZM(0xff6a3d,.7)],cork=ZM(0xc08a40,.9);
 for(const y of[1.62,2.14])for(let k=0;k<11;k++){const x=-1.52+k*.305+(rd()-.5)*.06,t=Math.floor(rd()*6),c=glassC[Math.floor(rd()*glassC.length)],gm=ZM(c,.18,.15),z=-.72+(rd()-.5)*.05,y0=y+.025;
  if(t===0){/* bottiglia da vino */P('cyl',gm,.12,.24,.12,x,y0+.12,z,B);P('cone',gm,.12,.07,.12,x,y0+.275,z,B);P('cyl',gm,.045,.12,.045,x,y0+.36,z,B);P('cyl',cork,.05,.03,.05,x,y0+.43,z,B);P('cyl',lab[k%3],.125,.08,.125,x,y0+.11,z,B)}
  else if(t===1){/* liquore quadrato */P('box',gm,.15,.22,.1,x,y0+.11,z,B);P('cyl',gm,.05,.09,.05,x,y0+.26,z,B);P('cyl',brass,.06,.04,.06,x,y0+.32,z,B);P('box',lab[(k+1)%3],.12,.08,.105,x,y0+.12,z,B)}
  else if(t===2){/* barattolo di lucciole spaziali */const gc=[0xffc83d,0xff9a2a,0xffe0a0,0xff7ac0][k%4];r.jars.push(P('cyl',ADDM(gc),.15,.18,.15,x,y0+.1,z,B));P('cyl',copper,.17,.035,.17,x,y0+.21,z,B)}
  else if(t===3){/* fiaschetta tonda */P('sph',gm,.17,.17,.12,x,y0+.09,z,B);P('cyl',gm,.04,.1,.04,x,y0+.21,z,B);P('cyl',cork,.045,.03,.045,x,y0+.27,z,B)}
  else if(t===4){/* liquore alto e sottile */P('cyl',gm,.08,.34,.08,x,y0+.17,z,B);P('cyl',gm,.035,.08,.035,x,y0+.38,z,B);P('sph',brass,.045,.045,.045,x,y0+.43,z,B)}
  else{/* anfora con tappo d'ottone */P('sph',gm,.15,.2,.15,x,y0+.1,z,B);P('cyl',gm,.06,.06,.06,x,y0+.22,z,B);P('cone',brass,.08,.06,.08,x,y0+.27,z,B)}}
 /* insegne al neon sulla parete: bicchiere da cocktail e pianeta con anello */
 const nn=(x,y,w,h,a,c)=>{const o=P('box',ADDM(c),w,h,.02,x,y,-.8,B);o.rotation.z=a;return o};
 {const x0=-1.15,y0=2.84,c=0xff7ac0;nn(x0-.1,y0+.06,.03,.26,.62,c);nn(x0+.1,y0+.06,.03,.26,-.62,c);nn(x0,y0+.17,.36,.03,0,c);nn(x0,y0-.12,.03,.18,0,c);nn(x0,y0-.21,.16,.03,0,c);P('sph',ADDM(0x9ad86a),.06,.06,.02,x0+.07,y0+.16,-.8,B)}
 {const x0=1.15,y0=2.84,c=0xffc83d;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;nn(x0+Math.cos(a)*.13,y0+Math.sin(a)*.13,.07,.025,a+Math.PI/2,c)}nn(x0,y0,.5,.03,.3,0xff9a2a)}
 /* bancone: fronte di bambu', piano di noce, profilo d'ottone, corrimano per i piedi, neon caldo sotto il bordo */
 P('box',walnutD,3.5,.5,.46,0,1.4,1.05,B);for(let k=0;k<13;k++){const x=-1.62+k*.27;P('cyl',bam,.13,.52,.13,x,1.41,1.3,B);for(const y of[1.24,1.55])P('cyl',bamD,.14,.025,.14,x,y+(k%2)*.04,1.3,B)}
 P('box',walnut,3.72,.08,.7,0,1.69,1.05,B);P('box',brass,3.74,.025,.03,0,1.72,1.41,B);P('box',ADDM(0xff9a2a),3.6,.022,.022,0,1.64,1.42,B);
 P('cyl',brass,.05,3.4,.05,0,1.24,1.5,B).rotation.z=Math.PI/2;for(const x of[-1.5,0,1.5])P('box',brass,.04,.1,.2,x,1.24,1.42,B);
 /* registratore di cassa d'epoca */
 const reg=r.reg=new THREE.Group();reg.position.set(-1.22,1.73,.98);reg.rotation.y=.18;B.add(reg);
 P('box',copper,.5,.17,.38,0,.085,0,reg);P('box',brass,.52,.02,.4,0,.17,0,reg);
 r.drawer=new THREE.Group();r.drawer.position.set(0,.07,.12);reg.add(r.drawer);P('box',walnut,.44,.1,.2,0,0,0,r.drawer);P('box',brass,.12,.025,.02,0,0,.105,r.drawer);
 const kb=new THREE.Group();kb.position.set(0,.25,.06);kb.rotation.x=-.5;reg.add(kb);P('box',brass,.46,.15,.2,0,0,0,kb);
 for(let i=0;i<12;i++)P('cyl',i===11?coral:cream,.045,.03,.045,-.15+(i%4)*.1,.085,-.06+Math.floor(i/4)*.06,kb);
 P('box',brass,.36,.16,.14,0,.36,-.09,reg);P('box',ZG(0xffc070),.26,.07,.02,0,.38,-.015,reg);for(const sd of[-1,1])P('sph',brass,.05,.05,.05,sd*.18,.45,-.09,reg);
 r.regFlag=new THREE.Group();r.regFlag.position.set(0,.44,-.1);reg.add(r.regFlag);P('box',ZM(0xffc83d,.4),.2,.1,.02,0,.06,0,r.regFlag);P('box',coral,.16,.02,.022,0,.06,0,r.regFlag);r.regFlag.scale.y=.01;
 r.crank=new THREE.Group();r.crank.position.set(.27,.12,0);reg.add(r.crank);P('box',brass,.03,.03,.22,.015,0,.08,r.crank);P('sph',coral,.06,.06,.06,.03,0,.19,r.crank);
 r.regT=0;
 /* cocktail con ombrellino, noce di cocco con cannuccia, barattolo delle mance */
 const ck=new THREE.Group();ck.position.set(-.7,1.73,1.2);B.add(ck);
 P('cone',ZA(0x4a3a28),.2,.16,.2,0,.2,0,ck).rotation.x=Math.PI;P('cone',ZA(0x8a3a5a),.16,.1,.16,0,.22,0,ck).rotation.x=Math.PI;P('cyl',ZA(0x3a3328),.025,.13,.025,0,.06,0,ck);P('cyl',ZM(0xfff6e6,.2),.13,.015,.13,0,.005,0,ck);
 const um=P('cone',ZM(0xff7ac0,.7),.24,.07,.24,-.05,.4,.02,ck);um.rotation.z=.4;P('box',ZM(0xc08a40,.8),.012,.2,.012,-.02,.32,.02,ck).rotation.z=.4;P('sph',ZM(0xffc83d,.5),.05,.05,.05,.08,.29,.04,ck);
 const cc=new THREE.Group();cc.position.set(.42,1.73,1.24);B.add(cc);P('sph',ZM(0x8a4f28,.9),.22,.18,.22,0,.09,0,cc);P('cyl',cream,.16,.02,.16,0,.17,0,cc);P('box',coral,.018,.22,.018,.04,.26,0,cc).rotation.z=-.3;P('cone',ZM(0x9ad86a,.7),.12,.05,.12,-.05,.19,.05,cc).rotation.z=.3;
 const tj=new THREE.Group();tj.position.set(-1.6,1.73,1.24);B.add(tj);P('cyl',ZA(0x3a3328),.18,.22,.18,0,.11,0,tj);for(let i=0;i<5;i++)P('cyl',ZM(0xffc83d,.35,.4),.09,.02,.09,(i%2-.5)*.05,.03+i*.035,(i%3-1)*.03,tj).rotation.x=i*.4;
 /* sgabelli */
 for(const x of[-1.4,1.4]){P('cyl',brass,.06,.42,.06,x,1.35,1.72,B);P('cyl',dark,.26,.03,.26,x,1.16,1.72,B);P('cyl',coral,.38,.09,.38,x,1.58,1.72,B);P('cyl',ZM(0xc8502c,.7),.39,.025,.39,x,1.535,1.72,B);P('tor',brass,.24,.24,.6,x,1.4,1.72,B).rotation.x=Math.PI/2}
 /* casse di frutta e merce */
 for(const sd of[-1,1]){P('box',teakD,.5,.42,.42,sd*1.45,1.36,.1,B);P('box',brass,.52,.04,.44,sd*1.45,1.4,.1,B);for(let k=0;k<3;k++)P('sph',ZM([0xff9a2a,0x9ad86a,0xff7ac0][k],.6),.13,.13,.13,sd*1.45+(k-1)*.13,1.62,.1+(k%2)*.06,B)}
 /* palma aliena in vaso di terracotta */
 r.palm=new THREE.Group();r.palm.position.set(-2.02,1.14,.5);B.add(r.palm);P('cyl',terra,.44,.36,.44,0,.18,0,r.palm);P('cyl',ZM(0xc07a3c,.8),.48,.05,.48,0,.36,0,r.palm);P('cyl',walnutD,.4,.02,.4,0,.37,0,r.palm);
 let tp2=r.palm;for(let k=0;k<4;k++){const t=new THREE.Group();t.position.y=k?.36:.32;t.rotation.z=k?.07:.05;tp2.add(t);P('cyl6',ZM(0x8a4f28,.9),.13-.015*k,.38,.13-.015*k,0,.19,0,t);P('cyl6',ZM(0x55301c,.9),.145-.015*k,.04,.145-.015*k,0,.02,0,t);tp2=t}
 r.leaves=[];for(let k=0;k<7;k++){const l=new THREE.Group();l.rotation.y=k/7*Math.PI*2;tp2.add(l);l.position.y=.38;const lf=new THREE.Group();lf.rotation.x=l.userData.r0=.9;l.add(lf);lf.userData.r0=.9;
  P('box',k%2?leafA:leafB,.17,.025,.78,0,0,.39,lf);P('box',leafC,.03,.03,.72,0,.01,.37,lf);r.leaves.push(lf)}
 for(let k=0;k<3;k++)P('sph',ADDM(0xffc83d),.09,.09,.09,Math.cos(k*2.1)*.1,.3,Math.sin(k*2.1)*.1,tp2);
 /* pali di bambu', trave frontale, torce tiki */
 for(const x of[-1.75,1.75]){P('cyl',bam,.14,2.6,.14,x,3.0,1.3,B);for(const y of[2.1,2.9,3.6])P('cyl',bamD,.16,.04,.16,x,y,1.3,B);P('cyl',bam,.13,1.15,.13,x,3.65,-1.3,B);for(const z of[1.3,-1.3])P('cyl',bamD,.17,.05,.17,x,3.9,z,B)}
 P('cyl',bam,.12,3.7,.12,0,3.86,1.3,B).rotation.z=Math.PI/2;
 r.tor=[];for(const sd of[-1,1]){const x=sd*1.75,t=new THREE.Group();t.position.set(x+sd*.02,3.12,1.47);B.add(t);
  P('box',brass,.04,.04,.2,0,-.12,-.08,t);P('cyl',bamD,.08,.5,.08,0,-.1,0,t);P('cone',ZM(0x55301c,.9),.2,.2,.2,0,.2,0,t).rotation.x=Math.PI;P('cyl',brass,.2,.03,.2,0,.27,0,t);
  const f=flame(t,0,.28,0,.17,.42,0xff9a2a);f.rotation.x=Math.PI;f.position.y=.28;r.tor.push(f)}
 /* bicchieri appesi a testa in giu' sotto il tetto */
 for(const sd of[-1,1]){P('box',walnut,.9,.04,.06,sd*1.15,3.62,.95,B);for(let k=0;k<4;k++){const x=sd*1.15+(k-1.5)*.2,gm=ZA(0x3a3328);P('cyl',gm,.012,.1,.012,x,3.55,.95,B);P('cone',gm,.13,.12,.13,x,3.45,.95,B);P('cyl',ZA(0x2a2418),.1,.008,.1,x,3.605,.95,B)}}
 /* tetto di paglia a falde, frange e lucine a goccia */
 const roof=new THREE.Group();roof.position.set(0,4.22,0);B.add(roof);
 const rc=P('cone',straw,5.1,.95,3.9,0,.45,0,roof);rc.rotation.y=Math.PI/8;const rc2=P('cone',straw2,5.35,.28,4.12,0,.06,0,roof);rc2.rotation.y=Math.PI/8;
 for(let k=0;k<3;k++){const b=P('cone',k%2?straw3:straw2,4.3-k*1.2,.05,3.3-k*.9,0,.32+k*.22,0,roof);b.rotation.y=Math.PI/8}
 P('cone',straw2,.5,.4,.5,0,1.05,0,roof);P('cyl',bamD,.12,.12,.12,0,.9,0,roof);
 r.awn=[];for(let i=0;i<34;i++){const a=i/34*Math.PI*2,c=Math.cos(a),sn=Math.sin(a);
  const fg=new THREE.Group();fg.position.set(sn*2.6*.98,-.06,c*2.0*.98);roof.add(fg);P('cone',i%3===0?straw3:i%3===1?straw2:straw,.17,.38+(i%2)*.06,.08,0,-.18,0,fg).rotation.x=Math.PI;fg.rotation.y=a;r.awn.push(fg)}
 r.strl=[];const wireM=ZM(0x2e1810,.7);let px=-1.65,py=3.78;
 for(let i=0;i<11;i++){const u=i/10,x=-1.65+u*3.3,y=3.78-Math.sin(u*Math.PI)*.2;
  if(i){const dx=x-px,dy=y-py,w=P('box',wireM,Math.hypot(dx,dy),.012,.012,(x+px)/2,(y+py)/2,1.36,B);w.rotation.z=Math.atan2(dy,dx)}px=x;py=y;
  P('cyl',brass,.05,.05,.05,x,y-.03,1.36,B);r.strl.push(P('sph',ADDM(i%3===1?0xff9a2a:0xffe0a0),.085,.11,.085,x,y-.1,1.36,B))}
 /* insegna al neon sul bancone */
 const sc=document.createElement('canvas');sc.width=256;sc.height=64;const x=sc.getContext('2d');const tx=new THREE.CanvasTexture(sc);
 const draw=()=>{const gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#3a1c10');gr.addColorStop(1,'#1e0e08');x.fillStyle=gr;x.fillRect(0,0,256,64);
  x.font='700 36px "Chakra Petch","M PLUS Rounded 1c",sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.shadowColor='#ff6a3d';x.shadowBlur=14;x.fillStyle='#ff9a2a';x.fillText('DA ZARKO',128,34);x.shadowBlur=4;x.shadowColor='#ffc83d';x.fillStyle='#fff0c8';x.fillText('DA ZARKO',128,34);
  x.shadowBlur=0;x.fillStyle='#ffc83d';for(const sx of[14,242])x.fillRect(sx-3,29,6,6);tx.needsUpdate=true};
 draw();try{document.fonts.load('700 36px "Chakra Petch"').then(draw,()=>{})}catch(e){}
 const sgn=new THREE.Group();sgn.position.set(0,1.42,1.45);B.add(sgn);
 r.signMat=new THREE.MeshBasicMaterial({map:tx});const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.42),r.signMat);sign.position.z=.03;sgn.add(sign);P('box',walnutD,1.86,.54,.05,0,0,0,sgn);
 for(const sy of[-1,1])P('box',brass,1.86,.03,.03,0,sy*.27,.035,sgn);for(const sxx of[-1,1])P('box',brass,.03,.54,.03,sxx*.93,0,.035,sgn);
 r.sb=[];for(let i=0;i<10;i++){const u=i/9;r.sb.push(P('sph',ADDM(0xffe0a0),.05,.05,.05,-.84+u*1.68,.3,.05,sgn))}
 /* antenna con faro e parabola */
 P('cyl',hullD,.06,.7,.06,0,5.35,0,B);P('cyl',brass,.22,.08,.22,0,5.05,0,B);r.beacon=P('sph',ADDM(0xff9a2a),.2,.2,.2,0,5.75,0,B);
 r.dish=new THREE.Group();r.dish.position.set(-1.4,4.55,-.95);B.add(r.dish);P('cyl',hullD,.06,.5,.06,0,.25,0,r.dish);const ds=P('cone',enamel,.6,.2,.6,0,.55,0,r.dish);ds.rotation.x=Math.PI*.75;P('sph',ADDM(0xffc83d),.06,.06,.06,0,.62,.12,r.dish);
 r.lz=buildLizard();r.lz.position.set(0,1.75,.45);B.add(r.lz);
 return g;
}
