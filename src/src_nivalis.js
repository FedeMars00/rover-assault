//@@DATA
//@@CODE
/* ---------- NIVALIS: statue risvegliate (3.8.0, richiesta utente: guardiani di pietra della civilta' sepolta, maestosi e inquietanti) ----------
 Stessa tecnica degli insetti di Ferrox (fePart). Regola del disegno: statue ROTTE. I pezzi non si toccano, li tiene insieme una luce viola
 che si vede nelle fessure; neve sulle parti alte, ghiaccio dove mancano pezzi. Pietra scura per staccare dalla strada chiara. Occhi rosa. */
const NVC={dk:0x2e3850,st:0x435070,sl:0x5a6e96,lt:0x7a90b8,sn:0xffffff,ic:0xc4efff,bl:0x3f7ae0,dp:0x1f3a78,vi:0x7a5cff,pk:0xff6ec7,bk:0x141a2c};
/* penna o scheggia piatta: parte da (x,y,z) verso l'angolo an (0 = in fuori, PI/2 = indietro), lunga L, larga w */
function nvFea(a,c,s,x,y,z,an,L,w,th,rz){a(fePlate([[-w*.42,0],[-w*.5,L*.7],[-w*.1,L],[w*.42,L*.82],[w*.45,0]],th||.05),c,x,y,z,1,1,1,0,Math.atan2(s*Math.cos(an),-Math.sin(an)),rz||0)}

spDef(1,'scarabeo','brinalide','Strige di pietra',{col:0x4a5674,acc:0xff6ec7,boom:0x7a5cff,ek:'ei'},
 (g,r)=>{const b=feMat(g),C=NVC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  fePart(r,'n1_body',r.body,b,a=>{a('dode',C.st,0,-.02,-.12,.56,.6,.8);a('tp6',C.sl,0,-.04,.16,.5,.42,.4,H);for(let k=0;k<3;k++)for(let i=0;i<4-k%2;i++){const x=(i-(3-k%2)/2)*.13;B(a,(i+k)%2?C.lt:C.sl,x,.1-k*.13,.34-k*.05-Math.abs(x)*.3,.12,.13,.05,.35+k*.12,0,0)}B(a,C.sn,0,.25,-.16,.4,.08,.55,.06,0,0);B(a,C.sn,.05,.29,-.2,.24,.06,.34);a.G=1;S(a,C.vi,[-.2,.17,.2],[.06,-.08,.38],.035);S(a,C.vi,[.06,-.08,.38],[.2,-.2,.26],.03);a.G=0});
  /* testa: due dischi scolpiti attorno agli occhi, ciglia a cresta, becco; gira da sola */
  r.head=fePart(r,'n1_head',r.body,b,a=>{a('dode',C.st,0,.03,0,.56,.5,.46);for(const s of[-1,1]){CY(a,C.lt,s*.135,.05,.2,.29,.07,H,s*.22,0,'cyl6');CY(a,C.dk,s*.14,.05,.235,.21,.05,H,s*.22,0,'cyl6');B(a,C.sn,s*.15,.22,.2,.28,.07,.16,.25,0,s*.42);a('oct',C.ic,s*.25,.36,.02,.13,.36,.13,-.25,0,-s*.45)}a('cn4',C.bk,0,-.05,.3,.11,.24,.13,Math.PI-.35);B(a,C.sl,0,.2,.2,.07,.2,.1,-.2);a.G=1;for(const s of[-1,1])CY(a,C.pk,s*.143,.05,.262,.13,.03,H,s*.22,0,'cyl6');S(a,C.vi,[-.2,-.16,.02],[.2,-.16,.02],.05);a.G=0},0,.26,.32);
  r.wings=[-1,1].map(s=>fePart(r,'n1_w'+s,r.body,b,a=>{B(a,C.st,s*.24,0,.04,.46,.12,.24,0,s*.12,0);B(a,C.sn,s*.26,.075,.06,.38,.05,.18,0,s*.12,0);for(let i=0;i<3;i++)nvFea(a,i%2?C.lt:C.sl,s,s*(.12+i*.13),.0,-.02,1.25-i*.14,.46-i*.02,.17,.05);B(a,C.vi,s*.5,0,.03,.08,.06,.16)},s*.22,.12,-.04));
  r.w2=[-1,1].map((s,i)=>fePart(r,'n1_v'+s,r.wings[i],b,a=>{B(a,C.st,s*.17,0,.02,.32,.11,.2,0,s*.1,0);B(a,C.sn,s*.16,.07,.03,.26,.04,.14,0,s*.1,0);for(let k=0;k<5;k++)nvFea(a,[C.lt,C.sl,C.lt,C.sl,C.ic][k],s,s*(.06+k*.075),0,0,1.05-k*.22,.52+k*.05,.15,.045)},s*.54,0,.02));
  r.tail=fePart(r,'n1_tail',r.body,b,a=>{for(let i=-1;i<2;i++)nvFea(a,i?C.sl:C.lt,1,i*.1,i?0:.02,0,H-i*.28,.44,.18,.05);B(a,C.vi,0,0,.02,.2,.05,.06)},0,.02,-.56);
  r.legs=fePart(r,'n1_leg',r.body,b,a=>{for(const s of[-1,1]){B(a,C.dk,s*.14,-.08,0,.13,.2,.14);for(let i=-1;i<2;i++)a('cn4',C.ic,s*.14+i*.06,-.22,.08,.06,.22,.07,Math.PI-.5,0,0)}},0,-.26,.06)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0;
  /* battito lento con una lunga planata; in picchiata chiude le ali e apre gli artigli */
  const p=t*6.4,w=Math.sin(p)*.5*(1-q)+.12,v=Math.sin(p-.9)*.45*(1-q);r.wings.forEach((m,i)=>{const s=i?1:-1;m.rotation.z=s*(w+q*.55);m.rotation.y=s*q*.75;r.w2[i].rotation.z=s*(v-q*.35);r.w2[i].rotation.y=s*q*.7});
  r.body.rotation.x=damp(r.body.rotation.x,.08+q*.42,10,dt)-h*.12;sBank(e,dt,.14);
  /* la testa resta fissa sul rover, poi fa un giro completo */
  const n=t*.42,f=n-Math.floor(n),u=E.ioC(sat((f-.72)/.28));r.head.rotation.y=u*6.283;r.head.rotation.x=-r.body.rotation.x*.8;r.head.rotation.z=Math.sin(t*1.9)*.12;
  r.head.position.y=.27+Math.sin(t*3)*.02;r.legs.rotation.x=-.5+q*1.3+Math.sin(p)*.1;r.tail.rotation.x=.1+Math.sin(p-1.4)*.14-q*.3;
  sFx(e,dt,6,{vy:-.4,life:.5,s0:.05,c:CC(0xffffff),scroll:1});return yy+Math.sin(p+.6)*.09-q*.12},
 {role:'Volatore',k:20,short:'Civetta di pietra spezzata, tenuta insieme da una luce viola.',lore:'Vegliava dal cornicione di un tempio che il ghiaccio ha inghiottito. Il calore del rover ha svegliato la luce nelle crepe, e la luce si è ricordata di volare. La testa fa ancora la ronda, un giro alla volta.',tip:'Quando chiude le ali scende in picchiata lungo la corsia: spostati in quel momento.'});
SPEC.brinalide.mv=(e,dt,vz)=>{/* plana, poi a 15 metri chiude le ali e si butta: stessa media */
 if(e.dsT==null){if(e.z<-16||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.3&&u<.85?1:0,u<.6?9:6,dt);return vz*(u<.38?.5:u<.8?1.45:1)};

spDef(1,'sciame','nevischio','Sole spento',{col:0x4a5674,acc:0xff6ec7,boom:0x7a5cff,ek:'ei'},
 (g,r)=>{const b=feMat(g),C=NVC,{B,CY,S}=fhTools(5),H=Math.PI/2;r.body=guG(g);
  /* disco solare scolpito: faccia che dorme, palpebre a parte */
  fePart(r,'n2_disc',r.body,b,a=>{CY(a,C.st,0,0,-.02,.56,.13,H,0,0,'cyl');CY(a,C.lt,0,0,.04,.46,.06,H,0,0,'cyl');for(const s of[-1,1]){B(a,C.dk,s*.1,.045,.07,.15,.08,.03,0,0,s*.12);B(a,C.sl,s*.1,.12,.085,.17,.05,.06,0,0,s*.3);B(a,C.sl,s*.13,-.06,.075,.08,.06,.04)}B(a,C.sl,0,0,.1,.055,.18,.08);B(a,C.bk,0,-.12,.075,.16,.05,.03);for(let i=0;i<4;i++)a('cn4',C.ic,-.054+i*.036,-.112,.095,.035,.06,.03,Math.PI);a.G=1;for(const s of[-1,1])B(a,C.pk,s*.1,.045,.085,.1,.045,.02,0,0,s*.12);S(a,C.vi,[.06,.22,.05],[.2,-.02,.06],.025);a.G=0});
  r.lid=fePart(r,'n2_lid',r.body,b,a=>{for(const s of[-1,1]){B(a,C.lt,s*.1,.048,.095,.15,.085,.035,0,0,s*.12);B(a,C.dk,s*.1,.015,.108,.14,.018,.02,0,0,s*.12)}});
  r.ray=fePart(r,'n2_ray',r.body,b,a=>{for(let i=0;i<12;i++){const n=i*.5236,q=i%2;a('cn4',q?C.bl:C.ic,Math.sin(n)*(q?.37:.41),Math.cos(n)*(q?.37:.41),-.02,q?.1:.13,q?.17:.27,.08,0,0,-n)}a.G=1;a(new THREE.TorusGeometry(.305,.018,4,18),C.vi,0,0,-.02,1,1,1);a.G=0})},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt);r.ray.rotation.z-=dt*(3.4+2*Math.sin(t*5));const o=e.z>-15?1:0;e.lo=damp(e.lo||0,o,10,dt);r.lid.position.y=e.lo*.085;r.lid.scale.y=Math.max(.05,1-e.lo*.95);r.lid.position.z=-e.lo*.03;
  r.body.rotation.y=Math.sin(t*2.6)*.32;r.body.rotation.x=.12+Math.sin(t*3.1)*.1-h*.6;const k=1+h*.15;r.body.scale.setScalar(k);sBank(e,dt,.2);sFx(e,dt,7,{vy:-.4,s0:.05,c:CC(0xffffff)});return yy+Math.sin(t*5)*.09},
 {role:'Sciame',k:25,short:'Piccolo sole di pietra che dorme mentre rotola nell’aria.',lore:'Li appendevano alle porte perché il sole tornasse. Non è tornato. I dischi sono rimasti lì ad aspettare per millenni, e adesso aprono gli occhi davanti alla prima cosa calda che passa.',tip:'Aprono gli occhi quando sono vicini: le armi ad area li fermano prima che arrivino in gruppo.'});
SPEC.nevischio.mv=(e,dt,vz)=>vz*(1+.35*Math.sin(e.t*5));

spDef(1,'corazzato','zannagelo','Leone della soglia',{sk:'zanna',col:0x4a5674,acc:0xff6ec7,boom:0x7a5cff,ek:'ei',my:.98,wy:2.35},
 (g,r)=>{const b=feMat(g),C=NVC,{B,CY,S}=fhTools(7),H=Math.PI/2;r.body=guG(g);
  /* tronco in tre blocchi separati: spalle, torace, groppa */
  r.hull=fePart(r,'n3_body',r.body,b,a=>{a('dode',C.st,0,.86,.22,1.12,.98,.86);a('dode',C.sl,0,.8,-.72,1,.86,.8);B(a,C.dk,0,.82,-.26,.66,.56,.5);for(const s of[-1,1]){a('dode',C.sl,s*.42,.8,.3,.5,.72,.56);a('dode',C.st,s*.4,.72,-.7,.46,.68,.6);for(let i=0;i<3;i++)B(a,C.lt,s*.45,.98-i*.17,-.26+i*.02,.06,.1,.32,0,0,s*.15)}B(a,C.sn,0,1.34,.14,.72,.1,.6,.08,.1,0);B(a,C.sn,-.05,1.22,-.7,.64,.1,.58,-.08,-.12,0);a('oct',C.ic,.36,1.25,-.62,.26,.46,.24,0,.3,-.35);a('oct',C.ic,.22,1.32,-.86,.2,.36,.2,.3,0,-.1);
   a.G=1;for(const s of[-1,1]){B(a,C.vi,s*.2,.95,-.21,.05,.5,.1);S(a,C.vi,[s*.38,1.14,.5],[s*.56,.86,.44],.04);S(a,C.vi,[s*.56,.86,.44],[s*.48,.6,.52],.035)}B(a,C.vi,0,1.12,-.24,.5,.06,.1);B(a,C.vi,0,.98,-.24,.62,.05,.08);a.G=0});
  r.tur=guG(g,0,1.12,.62);r.head=fePart(r,'n3_head',r.tur,b,a=>{a('dode',C.sl,0,.06,.06,.7,.66,.62);B(a,C.lt,0,-.02,.4,.4,.24,.34);B(a,C.bk,0,.07,.59,.16,.09,.05);B(a,C.lt,0,.2,.33,.12,.22,.26,-.3);for(const s of[-1,1]){B(a,C.sn,s*.17,.27,.3,.3,.09,.2,.3,0,s*.34);B(a,C.lt,s*.13,-.08,.54,.16,.16,.1);a('dode',C.st,s*.3,.38,-.02,.22,.24,.14);a('cn4',C.ic,s*.12,-.24,.52,.09,.26,.09,Math.PI);a('dode',C.lt,s*.3,-.04,.2,.24,.3,.3);for(let k=0;k<2;k++)B(a,C.dk,s*(.1+k*.06),-.03+k*.03,.6,.03,.03,.03)}a.G=1;for(const s of[-1,1])B(a,C.pk,s*.17,.17,.38,.15,.08,.06,0,0,s*.25);a('oct',C.vi,0,.4,.28,.12,.16,.08);a.G=0});
  r.jaw=fePart(r,'n3_jaw',r.tur,b,a=>{B(a,C.st,0,-.04,.2,.36,.13,.44);for(const s of[-1,1])a('cn4',C.ic,s*.13,.08,.37,.07,.18,.07);for(let i=0;i<3;i++)a('cn4',C.ic,-.05+i*.05,.05,.41,.045,.1,.05);for(let i=0;i<5;i++)B(a,i%2?C.sl:C.lt,-.14+i*.07,-.17+Math.abs(i-2)*.03,.3,.06,.2,.1,.2)},0,-.2,.14);
  /* criniera: riccioli di pietra e una corona di lame di ghiaccio che si apre quando ruggisce */
  r.man=fePart(r,'n3_man',r.tur,b,a=>{for(let i=0;i<14;i++){const n=(i/14)*6.283,q=i%2;if(Math.cos(n)<-.75)continue;a('oct',q?C.bl:C.ic,Math.sin(n)*(q?.5:.58),.06+Math.cos(n)*(q?.48:.56),-.06-q*.08,.2,q?.44:.62,.17,.35*Math.cos(n),-.35*Math.sin(n),-n)}for(let i=0;i<10;i++){const n=i*.6283;a('dode',i%2?C.st:C.dk,Math.sin(n)*.37,.05+Math.cos(n)*.37,.06,.24,.24,.24)}},0,.02,-.04);
  /* quattro zampe quadrate con riccioli, zoccolo di piedistallo rimasto attaccato a una */
  const leg=(id,f,s)=>fePart(r,id,g,b,a=>{B(a,C.st,0,-.2,0,.3,.5,.34);B(a,C.lt,s*.02,-.03,.02,.34,.1,.38);B(a,C.vi,0,-.47,0,.2,.05,.22);B(a,C.sl,0,-.58,.05,.34,.18,.44);for(let i=-1;i<2;i++)a('cn4',C.ic,i*.1,-.62,.3,.07,.14,.07,H);if(!f&&s>0)B(a,C.dk,0,-.68,.02,.62,.1,.66,0,.12,0)});
  r.legs=[leg('n3_lf',1,0),leg('n3_lf',1,0),leg('n3_lb',0,1),leg('n3_lf',1,0)];r.legs.forEach((l,i)=>l.position.set((i%2?-1:1)*.42,.72,i<2?.36:-.72));
  r.tail=fePart(r,'n3_tail',r.body,b,a=>{S(a,C.sl,[0,0,0],[0,.24,-.26],.13);S(a,C.sl,[0,.24,-.26],[0,.6,-.26],.12);a('oct',C.ic,0,.84,-.18,.26,.5,.26,.25);a('oct',C.bl,0,.76,-.3,.18,.36,.18,-.3)},0,.92,-1.02);
  r.bar=guG(r.tur,0,-.1,.4);r.ch=charge(r.bar,.05);r.mz=1.15},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/2),ph=t*5,kick=Math.max(0,e.rc.x);sAim(e,dt,r.tur);
  /* passo da statua: la zampa si alza, resta sospesa, poi cade di colpo */
  r.legs.forEach((l,i)=>{const p=ph+[0,Math.PI,Math.PI,0][i],u=Math.sin(p),up=u>0?Math.pow(u,.55):0;l.position.y=.72+up*.2*k;l.position.z=(i<2?.36:-.72)+Math.cos(p)*.17*k*-1;l.rotation.x=-up*.35*k});
  const st=Math.pow(Math.abs(Math.cos(ph)),6);r.body.position.y=-st*.05*k-c*.05;r.body.rotation.z=Math.sin(ph)*.035*k;r.body.rotation.x=-c*.07-kick*.08;
  r.tur.position.set(0,1.12+Math.sin(ph*2)*.03*k+c*.1,.62-kick*.22);r.tur.rotation.x=-c*.32+kick*.3-h*.15;r.jaw.rotation.x=.08+c*.75-Math.min(.1,kick*.2)+Math.max(0,Math.sin(t*1.3))*.05;
  const m=1+c*.28+Math.sin(t*2)*.02+kick*.12;r.man.scale.set(m,m,1);r.man.rotation.z=Math.sin(t*1.1)*.05+(c>.1?Math.sin(t*50)*.03*c:0);r.tail.rotation.z=Math.sin(t*2.1)*.35;r.tail.rotation.x=Math.sin(t*1.7)*.12-c*.3;
  if(c>.15)sSmoke(e,dt,20*c,0,1.05,1.1,0xdff6ff);return yy},
 {role:'Corazzato',k:10,short:'Leone di pietra con la criniera di ghiaccio, sceso dal suo piedistallo.',lore:'Ne mettevano due davanti a ogni porta: uno per chi entrava, uno per chi non doveva uscire. Le porte non ci sono più. Lui cammina ancora con un pezzo di piedistallo attaccato alla zampa.',tip:'Quando la criniera si apre a corona sta per ruggire la sua lancia: cambia corsia.'});
SPEC.zannagelo.mv=(e,dt,vz)=>vz*(1+.3*Math.sin(e.t*10));

spDef(1,'torretta','guglia','Regina assisa',{sk:'fiocco',col:0x4a5674,acc:0xff6ec7,boom:0x7a5cff,ek:'ei',my:1.65,wy:3.35},
 (g,r)=>{const b=feMat(g),C=NVC,{B,CY,S}=fhTools(11),H=Math.PI/2;
  /* trono: due gradini, schienale con il sole inciso, guglie di ghiaccio */
  fePart(r,'n4_thr',g,b,a=>{B(a,C.dk,0,.09,0,1.3,.18,1.25);B(a,C.st,0,.24,-.1,1.08,.14,.98);B(a,C.sn,-.42,.2,.42,.34,.06,.3,0,.3,0);B(a,C.st,0,.5,-.28,.88,.42,.56);B(a,C.st,0,1.35,-.5,.86,1.5,.18);B(a,C.sl,0,1.35,-.4,.66,1.3,.06);for(const s of[-1,1]){B(a,C.sl,s*.46,.72,-.12,.16,.5,.8);a('dode',C.lt,s*.46,.98,.26,.22,.2,.22);B(a,C.st,s*.42,2.1,-.5,.16,.34,.22);a('cn4',C.ic,s*.42,2.5,-.5,.18,.56,.18);a('oct',C.bl,s*.6,.42,-.5,.26,.7,.26,0,0,-s*.25)}a('cn4',C.ic,0,2.62,-.5,.22,.8,.2);B(a,C.sn,0,2.13,-.5,.8,.09,.24);a.G=1;a(new THREE.TorusGeometry(.2,.022,4,16),C.vi,0,1.78,-.36,1,1,1);for(let i=0;i<8;i++){const n=i*.785;S(a,C.vi,[Math.sin(n)*.24,1.78+Math.cos(n)*.24,-.36],[Math.sin(n)*.33,1.78+Math.cos(n)*.33,-.36],.025)}a.G=0});
  /* gambe e veste, ferme sul trono */
  fePart(r,'n4_leg',g,b,a=>{for(const s of[-1,1]){B(a,C.lt,s*.17,.78,.1,.27,.2,.62);B(a,C.sl,s*.17,.5,.4,.25,.56,.2,.06);B(a,C.lt,s*.17,.24,.5,.22,.12,.3)}for(let i=0;i<5;i++)B(a,i%2?C.sl:C.lt,-.2+i*.1,.48,.5-Math.abs(i-2)*.02,.06,.5,.07,.05);B(a,C.sn,.1,.89,.2,.36,.05,.3,0,.2,0)});
  r.tur=fePart(r,'n4_tor',g,b,a=>{a('tp6',C.lt,0,.02,0,.56,.36,.38,Math.PI);a('tp6',C.sl,0,.34,-.01,.76,.4,.42,Math.PI);B(a,C.sn,0,.55,-.04,.7,.07,.34);for(const s of[-1,1])a('dode',C.lt,s*.36,.44,0,.26,.26,.28);for(let i=0;i<5;i++){const n=(i-2)*.38;B(a,i%2?C.bl:C.dp,Math.sin(n)*.24,.38-Math.cos(n)*.1,.19,.09,.18,.05,-.1,0,n*.8)}a.G=1;S(a,C.vi,[-.26,.42,.2],[-.06,.16,.2],.03);S(a,C.vi,[-.06,.16,.2],[-.1,-.08,.18],.025);B(a,C.vi,0,.6,0,.16,.05,.16);a.G=0},0,.98,-.1);r.tur.scale.setScalar(1.2);
  /* testa: volto sereno, meta' di ghiaccio dove la pietra e' caduta, corona alta */
  r.head=fePart(r,'n4_head',r.tur,b,a=>{a('dode',C.lt,0,.06,0,.42,.52,.42);B(a,C.lt,0,.06,.17,.1,.24,.1);a('oct',C.ic,.15,-.02,.12,.26,.42,.26,0,0,.2);B(a,C.sl,0,-.1,.2,.14,.03,.05);for(const s of[-1,1]){B(a,C.dk,s*.1,.09,.185,.13,.06,.04);B(a,C.sl,s*.22,-.05,-.04,.12,.52,.26,0,0,s*.1)}CY(a,C.st,0,.32,-.01,.5,.14,0,0,0,'cyl6');for(let i=0;i<7;i++){const n=(i-3)*.42;a('cn4',i%2?C.bl:C.ic,Math.sin(n)*.21,.58-Math.abs(i-3)*.05,Math.cos(n)*.16-.05,.12,.5-Math.abs(i-3)*.07,.1,0,0,-Math.sin(n)*.35)}a.G=1;for(const s of[-1,1])B(a,C.pk,s*.1,.088,.205,.1,.035,.03);a('oct',C.vi,0,.34,.23,.12,.16,.06);a.G=0},0,.82,.02);
  /* braccio destro: sale con il palmo in avanti; il sigillo gira davanti alla mano */
  r.arm=fePart(r,'n4_arm',r.tur,b,a=>{B(a,C.lt,0,-.17,0,.17,.36,.19);B(a,C.vi,0,-.37,0,.1,.05,.1)},.42,.42,.02);
  r.fore=fePart(r,'n4_for',r.arm,b,a=>{B(a,C.sl,0,-.16,0,.15,.32,.16);B(a,C.bl,0,-.3,0,.19,.06,.2);B(a,C.lt,0,-.42,.02,.17,.16,.08);for(let i=0;i<4;i++)B(a,C.lt,-.065+i*.043,-.55,.02,.035,.13,.05)},0,-.4,0);
  r.sig=guG(r.tur,.42,.72,.72);fePart(r,'n4_sig',r.sig,b,a=>{a.G=1;a(new THREE.TorusGeometry(.3,.022,4,6),C.vi,0,0,0,1,1,1);for(let i=0;i<6;i++){const n=i*1.047;S(a,C.ic,[0,0,0],[Math.sin(n)*.26,Math.cos(n)*.26,0],.022);for(const s of[-1,1])S(a,C.pk,[Math.sin(n)*.16,Math.cos(n)*.16,0],[Math.sin(n+s*.42)*.24,Math.cos(n+s*.42)*.24,0],.018)}a.G=0});
  r.arL=fePart(r,'n4_arl',r.tur,b,a=>{B(a,C.lt,-.03,-.16,.02,.17,.36,.19,-.2);B(a,C.sl,-.02,-.36,.2,.15,.14,.42);B(a,C.lt,-.02,-.36,.44,.17,.09,.18)},-.42,.42,.02);
  r.bar=guG(r.tur,.3,.6,.6);r.ch=charge(r.bar,.1);r.mz=.75},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,9),k=Math.max(0,e.rc.x);sAim(e,dt,r.tur);r.tur.rotation.y*=.75;r.head.rotation.y=e.yaw*.35;
  /* respiro quasi fermo; scatti minuscoli, come pietra che si assesta */
  const j=Math.floor(t*1.1)*7.3;r.head.rotation.z=damp(r.head.rotation.z,Math.sin(j)*.1*(1-c),16,dt);r.head.rotation.x=.06-c*.14+h*.12;r.head.position.y=.83+Math.sin(t*1.6)*.014;
  const u=E.outC(Math.min(1,c*1.35));r.arm.rotation.x=-.35-u*1.15-k*.25;r.arm.rotation.z=.1+u*.1;r.fore.rotation.x=-.9-u*.15+k*.5;
  const q=u*(1+.12*Math.sin(t*20)*c)+k*1.1;r.sig.scale.setScalar(Math.max(.001,q));r.sig.visible=q>.03;r.sig.rotation.z=t*(1.5+6*c);r.sig.position.z=.72+k*.4;r.arL.rotation.x=Math.sin(t*1.6)*.02-k*.1;
  if(c>.1)sFx(e,dt,22*c,{x:e.x+rnd(-.7,.7),y:rnd(1.2,2.2),z:e.z+.9,vy:.6,vz:0,life:.4,s0:.07,c:CC(Math.random()<.5?0x7a5cff:0xdff6ff)});return yy},
 {role:'Sentinella',k:12,short:'Regina di pietra seduta sul trono, con mezzo volto rifatto dal ghiaccio.',lore:'Nessuno ricorda il suo nome, nemmeno lei. Il ghiaccio le ha ricostruito la parte di viso che mancava, con più gentilezza dello scultore. Alza ancora la mano per dare udienza: è il gesto che uccide.',tip:'La mano si alza e il sigillo gira: il colpo si divide in tre, non restare al centro.'});

spDef(1,'bombarda','aurelia','Vittoria senza volto',{sk:'aurora',col:0x4a5674,acc:0xff6ec7,boom:0x7a5cff,ek:'ei',my:.6,wy:2.1},
 (g,r)=>{const b=feMat(g),C=NVC,{B,CY,S}=fhTools(13),H=Math.PI/2;r.hull=guG(g);
  r.tor=fePart(r,'n5_tor',r.hull,b,a=>{a('tp6',C.lt,0,.26,.02,.56,.52,.42,Math.PI-.12);a('tp6',C.sl,0,-.06,0,.42,.3,.34);for(let i=0;i<5;i++)S(a,i%2?C.sl:C.sn,[-.24+i*.05,.46-i*.02,.18],[.12-i*.02,.02-i*.03,.2],.05);B(a,C.st,0,.56,-.02,.2,.12,.2);for(const s of[-1,1]){a('dode',C.lt,s*.3,.42,0,.24,.26,.28);S(a,C.lt,[s*.32,.38,0],[s*.42,.16,.02],.15);a('oct',C.ic,s*.43,.08,.02,.15,.22,.15)}B(a,C.sn,-.12,.55,-.06,.3,.06,.24,0,0,.15);a.G=1;S(a,C.vi,[.2,.44,.22],[.05,.18,.24],.03);S(a,C.vi,[.05,.18,.24],[.14,-.04,.2],.025);CY(a,C.vi,0,.63,-.02,.15,.05,0,0,0,'cyl6');a.G=0});
  /* veste: pieghe di pietra spinte indietro dal vento, in due pezzi */
  const sk=(id,par,n,L,w0,y,z,K)=>fePart(r,id,par,b,a=>{for(let i=0;i<n;i++){const u=i/(n-1)-.5,q=i%2;a(fePlate([[-w0*.5,0],[-w0*.75,L*.7],[-w0*.2,L*(1+q*.12)],[w0*.7,L*.86],[w0*.5,0]],.06),K[i%K.length],u*w0*n*.82,q*.05,-Math.abs(u)*.12,1,1,1,H+.02,u*.7,0)}B(a,C.vi,0,.02,0,w0*n*.6,.05,.1)},0,y,z);
  r.sk1=sk('n5_s1',r.hull,5,.5,.15,-.2,.02,[C.lt,C.sl]);r.sk2=sk('n5_s2',r.sk1,6,.62,.17,-.5,-.06,[C.sl,C.st,C.lt]);
  /* due grandi ali aperte verso l'alto */
  r.wings=[-1,1].map(s=>fePart(r,'n5_w'+s,r.hull,b,a=>{B(a,C.st,s*.26,0,0,.52,.13,.24);B(a,C.sn,s*.28,.08,.01,.44,.05,.18);for(let i=0;i<4;i++)nvFea(a,i%2?C.lt:C.sl,s,s*(.1+i*.12),-.01*i,-.04,1.35-i*.1,.62-i*.02,.18,.05);B(a,C.vi,s*.55,0,-.01,.08,.06,.17)},s*.16,.4,-.16));
  r.w2=[-1,1].map((s,i)=>fePart(r,'n5_v'+s,r.wings[i],b,a=>{B(a,C.st,s*.24,0,.01,.46,.12,.2);B(a,C.sn,s*.24,.075,.02,.38,.04,.14);for(let k=0;k<6;k++)nvFea(a,[C.sl,C.lt,C.sl,C.lt,C.ic,C.bl][k],s,s*(.05+k*.085),-.006*k,0,1.2-k*.22,.66+k*.05,.17,.045)},s*.6,0,0));
  /* al posto della testa: fiamma d'aurora */
  r.aur=[0,1,2].map(k=>fePart(r,'n5_a'+k,r.hull,b,a=>{a.G=1;const c=[C.vi,C.pk,C.bl][k],w=[.2,.13,.07][k],L=[.75,.62,.5][k];for(let i=0;i<4;i++)a('oct',c,Math.sin(i*1.7+k)*.05,i*L*.24,-i*i*.02,w*(1.15-i*.24),L*.42,w*.7*(1.1-i*.22));a.G=0},0,.7,-.02));
  r.bar=guG(r.hull,0,.75,.1);r.ch=charge(r.bar,0);r.mz=.3},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),p=t*3.4,w=Math.sin(p+.3*Math.sin(p));
  /* battito solenne; per lanciare alza le ali fino a toccarsi, poi le spalanca */
  const f=.42+w*.34*(1-c)+c*.75-k*1.1,v=.18+Math.sin(p-.9)*.3*(1-c)+c*.25-k*.4;r.wings.forEach((m,i)=>{const s=i?1:-1;m.rotation.z=s*f;m.rotation.y=-s*.18*(1-c);r.w2[i].rotation.z=s*v});
  r.hull.rotation.x=damp(r.hull.rotation.x,.16-c*.28+k*.3,8,dt)-h*.1;r.hull.rotation.z=Math.sin(t*1.1)*.05;r.sk1.rotation.x=.3+Math.sin(p-1)*.1+c*.12;r.sk2.rotation.x=.28+Math.sin(p-1.9)*.17;r.sk1.rotation.z=Math.sin(t*1.9)*.05;r.sk2.rotation.z=Math.sin(t*1.9-.8)*.09;
  const q=1+c*.75+k*.4;r.aur.forEach((m,i)=>{m.scale.set(q*(1+.12*Math.sin(t*9+i*2)),q*(1+.16*Math.sin(t*7+i*1.7)),q);m.rotation.y=t*(1.2+i*.7);m.rotation.z=Math.sin(t*3.1+i)*.14;m.rotation.x=-.25});
  sFx(e,dt,6+20*c,{x:e.x+rnd(-.2,.2),y:yy+rnd(.8,1.5),vy:.8,vz:-.8,life:.6,s0:.09,c:CC(Math.random()<.5?0x7a5cff:0xff6ec7)});return yy-w*.09+c*.12},
 {role:'Bombardiere',k:12,short:'Statua alata senza testa: al suo posto arde un’aurora.',lore:'Celebrava una vittoria che nessuno sa più dire contro chi. La testa è rotolata via con la fine di quel popolo. L’aurora si è infilata nel collo spezzato e da allora vola, cercando un volto da mettersi.',tip:'Quando le ali si toccano in alto lascia cadere la cortina: copre due corsie, la terza è libera.'});
SPEC.aurelia.mv=(e,dt,vz)=>vz*(1+.25*Math.cos(e.t*3.4));
for(const k of['n1_leg','n1_tail','n1_v-1','n1_v1','n2_lid','n2_ray','n3_jaw','n3_tail','n3_lf','n3_lb','n4_for','n4_arl','n4_head','n5_s2','n1_head','n4_leg','n4_arm','n5_v1','n5_v-1'])FENS[k]=1;
