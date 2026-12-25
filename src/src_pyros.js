//@@DATA
//@@CODE
/* ---------- FAVILLA: demoni di cenere (3.10.0, richiesta utente: diavoli e maschere di brace con corna e catene) ----------
 Corpi di cenere CHIARA (la strada e' quasi nera: i toni scuri sparirebbero) con carbone, ferro e corna d'osso; dentro sono ancora accesi:
 crepe, bocche e occhi luminosi. Comprende le creature speciali (SPB): magmite, golem, fenice. */
const PYC={as:0x9a8c86,al:0xc8bcb4,ad:0x6a5c58,ck:0x2c1e1e,br:0x8a3014,bo:0xf6ead2,ir:0x57494a,hot:0xff6a00,am:0xffb000,ye:0xfff07a,wh:0xffffff,bk:0x120808,pk:0xff3c8a};
/* corno curvo: punti dalla base alla punta, spessore che cala, punta rovente se gl */
function pyHorn(a,P,t0,c,gl){const {S}=fhTools(3),n=P.length-1;for(let i=0;i<n;i++)S(a,i%2?(c||PYC.bo):(c===PYC.ck?PYC.ir:PYC.al),P[i],P[i+1],t0*(1-i/n*.75),'tb5');if(gl){a.G=1;a('oct',PYC.hot,P[n][0],P[n][1],P[n][2],t0*.5,t0*.9,t0*.5);a.G=0}}
/* catena ferma tra due punti */
function pyChain(a,A,B,n,sag,k){const {B:X}=fhTools(3);for(let i=0;i<n;i++){const u=(i+.5)/n,x=A[0]+(B[0]-A[0])*u,y=A[1]+(B[1]-A[1])*u-Math.sin(u*Math.PI)*(sag||0),z=A[2]+(B[2]-A[2])*u,q=k||.1;X(a,i%2?PYC.ir:PYC.ad,x,y,z,q,q*1.5,q*.45,0,i%2?1.57:0,(B[0]-A[0])>0?.5:-.5)}}
/* occhio inclinato: incavo nero e brace dentro */
function pyEye(a,s,x,y,z,w,h,t,c){const {B}=fhTools(3);B(a,PYC.bk,s*x,y,z,w*1.45,h*1.7,w*.4,0,0,s*t);a.G=1;B(a,c||PYC.am,s*x,y,z+w*.14,w,h,w*.25,0,0,s*t);a.G=0}

spDef(3,'scarabeo','tizzone','Ghignetto',{col:0x9a8c86,acc:0xff6a00,boom:0xff6a00,ek:'el'},
 (g,r)=>{const b=feMat(g),C=PYC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  /* tutto testa: due corna, orecchie a punta e un ghigno pieno di brace */
  r.head=fePart(r,'p1_hd',r.body,b,a=>{a('sp6',C.as,0,.08,-.04,.74,.6,.62);a('sp6',C.al,0,.17,.06,.6,.36,.5);B(a,C.ck,0,.05,.2,.56,.12,.2);for(const s of[-1,1]){pyHorn(a,[[s*.2,.3,.02],[s*.32,.5,-.02],[s*.3,.7,.08]],.17,C.bo);a('cn4',C.as,s*.46,.14,-.08,.18,.42,.07,0,0,-s*1.35);a('cn4',C.pk,s*.45,.14,-.05,.1,.3,.05,0,0,-s*1.35);B(a,C.ck,s*.16,.24,.25,.26,.07,.1,.1,0,s*.5);pyEye(a,s,.16,.15,.27,.15,.09,.35,C.ye)}a('cn4',C.ad,0,.08,.33,.1,.14,.1,-.4);for(let i=0;i<7;i++)a('cn4',C.wh,-.21+i*.07,-.03,.27-Math.abs(i-3)*.025,.075,.13,.06,Math.PI);a.G=1;B(a,C.hot,0,-.06,.12,.44,.12,.2);S(a,C.hot,[-.1,.34,.18],[.02,.25,.25],.025);a.G=0});
  r.jaw=fePart(r,'p1_jw',r.body,b,a=>{a('sp6',C.as,0,-.07,.12,.56,.26,.44);B(a,C.ck,0,.02,.13,.46,.05,.36);for(let i=0;i<6;i++)a('cn4',C.wh,-.18+i*.072,.07,.3-Math.abs(i-2.5)*.03,.07,.12,.06)},0,-.12,-.02);
  r.wings=[-1,1].map(s=>fePart(r,'p1_w'+s,r.body,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,.08],[.42,.26],[.92,.14],[.86,-.14],[.68,-.08],[.6,-.36],[.42,-.18],[.28,-.42],[.14,-.2],[0,-.16]]),.025),C.br,0,0,0,1,1,1);for(const q of[[.92,.14],[.6,-.36],[.28,-.42]])S(a,C.ck,[s*.4,.012,.24],[s*q[0],.012,q[1]],.035);S(a,C.ck,[0,.012,.06],[s*.42,.012,.26],.06);a('cn4',C.bo,s*.43,.03,.34,.07,.18,.07,H)},s*.3,.08,-.16));
  r.tl=fePart(r,'p1_tl',r.body,b,a=>{S(a,C.as,[0,0,0],[0,-.16,-.22],.09,'tb5');S(a,C.as,[0,-.16,-.22],[0,-.12,-.46],.07,'tb5');S(a,C.ad,[0,-.12,-.46],[0,.1,-.56],.05,'tb5');a('cn4',C.hot,0,.2,-.58,.17,.24,.07)},0,-.1,-.26);
  r.ft=fePart(r,'p1_ft',r.body,b,a=>{for(const s of[-1,1]){S(a,C.as,[s*.13,0,0],[s*.15,-.16,.04],.07,'tb5');for(let i=-1;i<2;i++)a('cn4',C.ck,s*.15+i*.045,-.2,.09,.045,.14,.045,H+.5)}},0,-.3,-.02)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0,f=Math.sin(t*21);r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(f*.7*(1-q*.6)+.2+q*.5);w.rotation.y=s*q*.7});
  /* ride a singhiozzo; prima di caricare trattiene il fiato, poi spalanca la bocca */
  const l=Math.max(0,Math.sin(t*2.1)),lg=l*Math.abs(Math.sin(t*15));r.jaw.position.y=-.12-lg*.07-q*.17;r.jaw.rotation.x=lg*.3+q*.65;r.head.rotation.x=-lg*.12-q*.3+h*.4;r.body.rotation.z=Math.sin(t*3.1)*.12;r.body.rotation.x=damp(r.body.rotation.x,.05+q*.28,10,dt);r.body.position.y=lg*.05;
  r.tl.rotation.y=Math.sin(t*4.4)*.6;r.tl.rotation.x=Math.sin(t*3.3)*.2+q*.5;r.ft.rotation.x=.3+Math.sin(t*5)*.25-q*.9;sBank(e,dt,.13);sFx(e,dt,9+14*q,{vy:.8,s0:.07,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:1});return yy+f*-.035+Math.sin(t*3)*.07},
 {role:'Volatore',k:20,short:'Diavoletto tutto testa e denti che ride da solo.',lore:'Nasce quando la cenere si posa su una brutta idea. Ride di continuo perché ha capito la battuta. Nessuno gli ha mai chiesto quale, e lui ci tiene a spiegarla da vicino.',tip:'Quando smette di ridere e spalanca la bocca sta per lanciarsi: cambia corsia.'});
SPEC.tizzone.mv=(e,dt,vz)=>{if(e.dsT==null){if(e.z<-15.5||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.36&&u<.95?1:0,13,dt);return vz*(u<.42?.35:u<.84?1.65:1)};

spDef(3,'sciame','faville','Teschietto ardente',{col:0xc8bcb4,acc:0xffb000,boom:0xffb000,ek:'el'},
 (g,r)=>{const b=feMat(g),C=PYC,{B,CY,S}=fhTools(3);r.body=guG(g);
  fePart(r,'p2_sk',r.body,b,a=>{a('sp6',C.bo,0,.05,-.02,.46,.42,.46);B(a,C.al,0,-.09,.12,.28,.14,.2);for(const s of[-1,1]){B(a,C.al,s*.15,-.05,.12,.12,.1,.18);a('sp6',C.bk,s*.095,.04,.19,.15,.15,.09);pyHorn(a,[[s*.15,.2,.02],[s*.26,.32,.02],[s*.24,.44,.08]],.1,C.ck);a.G=1;a('oct',C.am,s*.095,.04,.225,.075,.085,.04);a.G=0}a('cn4',C.bk,0,-.05,.215,.05,.08,.04);for(let i=0;i<5;i++)B(a,C.wh,-.1+i*.05,-.17,.2-Math.abs(i-2)*.012,.038,.06,.04)});
  r.jaw=fePart(r,'p2_jw',r.body,b,a=>{B(a,C.al,0,-.04,.1,.24,.07,.22);for(let i=0;i<4;i++)B(a,C.wh,-.075+i*.05,.01,.2,.036,.05,.035)},0,-.2,0);
  /* criniera di fuoco: due strati che guizzano */
  r.fl=[0,1].map(k=>fePart(r,'p2_f'+k,r.body,b,a=>{a.G=1;const n=k?5:7,c=k?C.am:C.hot;for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*2;a('cn4',c,u*.2,.12+(1-u*u)*.13,-.22-(1-Math.abs(u))*.1,.2-k*.05,(k?.38:.58)*(1-Math.abs(u)*.35),.16,-1.05,0,-u*.5)}a.G=0},0,0,-.02))},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt);r.fl.forEach((f,i)=>{const q=.85+.25*Math.sin(t*23+i*2)+.12*Math.sin(t*37);f.scale.set(1,.9+q*.15,q);f.rotation.z=Math.sin(t*9+i)*.14});
  const c=Math.sin(t*3.1)>.1?Math.abs(Math.sin(t*19)):0;r.jaw.rotation.x=c*.55;r.jaw.position.y=-.2-c*.03;r.body.rotation.z=Math.sin(t*4.7)*.3;r.body.rotation.y=Math.sin(t*3.7)*.4;r.body.rotation.x=.1-c*.2-h*.7;sBank(e,dt,.14);sFx(e,dt,13,{vy:.7,s0:.07,c:CC(Math.random()<.6?0xffb000:0xff6a00)});return yy+Math.sin(t*6)*.08},
 {role:'Sciame',k:25,short:'Piccolo teschio cornuto con una criniera di fuoco.',lore:'I demoni perdono la testa facilmente, e la testa non se ne accorge. Continua a volare, a battere i denti e a dare ordini a un corpo che non c’è più.',tip:'Volano in gruppo a zig-zag: meglio le armi a raffica o ad area.'});
SPEC.faville.mv=(e,dt,vz)=>vz*(1+.38*Math.sin(e.t*9));

spDef(3,'corazzato','basaltoide','Carceriere',{sk:'masso',col:0x9a8c86,acc:0xff6a00,boom:0xff6a00,ek:'el',my:.6,wy:2.6},
 (g,r)=>{const b=feMat(g),C=PYC,{B,CY,S}=fhTools(7),H=Math.PI/2;r.body=guG(g);
  /* busto a gabbia: sbarre di ferro con un'anima che brucia dentro */
  r.tor=fePart(r,'p3_tr',r.body,b,a=>{a('dode',C.as,0,1.12,-.24,1.5,1,.86);a('dode',C.ad,0,.72,-.12,1.02,.62,.72);for(const s of[-1,1]){a('dode',C.al,s*.64,1.34,-.12,.56,.5,.56);a('cn4',C.ir,s*.78,1.66,-.16,.18,.4,.18,0,0,-s*.5);a('cn4',C.ir,s*.6,1.7,-.2,.14,.3,.14)}B(a,C.bk,0,.95,.14,.72,.62,.14);for(let i=0;i<5;i++)CY(a,C.ir,-.3+i*.15,.95,.27,.065,.72,0,0,0,'tb5');B(a,C.ir,0,1.3,.24,.86,.1,.16);B(a,C.ir,0,.6,.24,.8,.1,.16);pyChain(a,[-.62,1.2,.2],[.5,.52,.3],8,.05,.11);a.G=1;a('oct',C.hot,0,.93,.2,.46,.6,.12);a('oct',C.ye,0,.88,.24,.22,.34,.1);S(a,C.hot,[-.5,1.5,.12],[-.3,1.36,.22],.045);S(a,C.hot,[.62,1.1,.16],[.42,1.26,.2],.045);a.G=0});
  r.tur=guG(r.body,0,1.52,.24);r.head=fePart(r,'p3_hd',r.tur,b,a=>{a('dode',C.as,0,.04,.02,.6,.54,.54);B(a,C.al,0,-.08,.3,.34,.28,.34);B(a,C.ck,0,-.03,.48,.24,.1,.05);a(new THREE.TorusGeometry(.085,.022,4,8),C.am,0,-.17,.5,1,1,1);B(a,C.ck,0,.19,.2,.52,.1,.2,.2);for(const s of[-1,1]){pyHorn(a,[[s*.24,.16,0],[s*.56,.24,.02],[s*.78,.42,.08],[s*.8,.68,.16]],.24,C.bo,1);a('cn4',C.ad,s*.36,.0,-.04,.14,.3,.07,0,0,-s*1.9);pyEye(a,s,.16,.08,.29,.13,.07,.35)}});
  r.jaw=fePart(r,'p3_jw',r.tur,b,a=>{B(a,C.ad,0,-.05,.2,.3,.12,.36);for(const s of[-1,1])a('cn4',C.wh,s*.12,.07,.34,.08,.2,.07)},0,-.2,.08);
  r.lu=[];r.ll=[];for(let i=0;i<2;i++){r.lu.push(fePart(r,'p3_au',r.body,b,a=>{a('tp6',C.as,0,.24,0,.32,.52,.32,Math.PI);CY(a,C.ir,0,.4,0,.34,.08,0,0,0,'cyl6')}));r.ll.push(fePart(r,'p3_al',r.body,b,a=>{a('tp6',C.al,0,.22,0,.34,.48,.32);CY(a,C.ir,0,.32,0,.38,.16,0,0,0,'cyl6');a('dode',C.ad,0,.56,0,.32,.3,.32)}))}
  /* palla incatenata: il masso che fa rotolare */
  r.ball=fePart(r,'p3_ba',r.body,b,a=>{a('dode',C.ir,0,0,0,.66,.66,.66);for(let i=0;i<8;i++){const n=i*.785,y=i%2?.18:-.16;a('cn4',C.ad,Math.sin(n)*.33,y,Math.cos(n)*.33,.13,.2,.13,Math.cos(n)*1.4,0,-Math.sin(n)*1.4)}for(let i=0;i<4;i++){const n=i*1.571+.3;B(a,C.hot,Math.sin(n)*.29,0,Math.cos(n)*.29,.05,.36,.05,0,n,.5)}});
  r.chn=fePart(r,'p3_ch',r.body,b,a=>{for(let i=0;i<5;i++)B(a,i%2?C.ir:C.ad,0,.1+i*.2,0,.1,.17,.045,0,i%2?H:0,0)});
  r.legs=[0,1].map(()=>fePart(r,'p3_lg',g,b,a=>{a('tp6',C.as,0,.42,0,.42,.5,.44,Math.PI);CY(a,C.ir,0,.22,0,.34,.1,0,0,0,'cyl6');a('tp6',C.ck,0,.09,.04,.44,.2,.5)}));
  r.bar=guG(r.body,0,.6,.5);r.ch=charge(r.bar,.05);r.mz=1.15},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/2),ph=t*5.2,kick=Math.max(0,e.rc.x);sAim(e,dt,r.tur);r.tur.rotation.y*=.6;
  r.legs.forEach((l,i)=>{const p=ph+i*Math.PI,u=Math.max(0,Math.sin(p));l.position.set((i?1:-1)*.34,u*.18*k,-.05-Math.cos(p)*.2*k);l.rotation.x=-u*.35*k});
  const by=Math.abs(Math.sin(ph))*.05*k-c*.05;r.body.position.y=by;r.body.rotation.z=Math.sin(ph)*.06*k;r.body.rotation.x=.06-c*.14+Math.min(.3,kick*.3);r.head.rotation.x=.06-c*.25+kick*.2+h*.15;r.jaw.rotation.x=.08+c*.4+Math.max(0,Math.sin(t*1.4))*.08;
  /* braccio destro: fa girare la palla sopra la testa, poi la scaglia a terra */
  const hx=lerp(1.05,.62,c),hy=lerp(.62,1.95,c)-kick*1.1,hz=lerp(.34,.1,c)+kick*.7;guLeg(r.lu[1],r.ll[1],.7,1.3,-.08,hx,hy,hz,.5,.6,1,-.2,-.5);guLeg(r.lu[0],r.ll[0],-.7,1.3,-.08,-1,.66+Math.sin(ph)*.06,.36,.5,.6,-1,-.2,-.5);
  const a=t*(3+9*c),R2=.5*c,bx=hx+Math.cos(a)*R2+(1-c)*.12,byy=lerp(.33-by,hy+.62,c)-Math.min(1.6,kick*1.7),bz=hz+Math.sin(a)*R2+(1-c)*(.12+Math.sin(ph)*.08)+kick*.6;r.ball.position.set(bx,Math.max(.33-by,byy),bz);r.ball.rotation.x=t*(2*k+5*c);guSeg(r.chn,hx,hy,hz,bx,Math.max(.33-by,byy)+.1,bz,1);
  sSmoke(e,dt,3+8*c,rnd(-.4,.4),1.9,-.3,0x6a5c58);if(c>.2)sFx(e,dt,18*c,{x:e.x+bx,y:byy,z:e.z+bz,vy:1,vz:0,s0:.1,c:CC(0xff6a00)});return yy},
 {role:'Corazzato',k:10,short:'Demone dalle corna di toro con una gabbia nel petto.',lore:'Custodisce le luci che non vuole nessuno, compresa la propria: è quella che brucia dietro le sbarre. Accanto ce n’è una ciano, piccola. Ha perso la chiave secoli fa e da allora sospetta di chiunque passi.',tip:'Quando fa girare la palla sopra la testa sta per lanciarla: rotola dritta nella tua corsia.'});
SPEC.basaltoide.mv=(e,dt,vz)=>vz*(1+.3*Math.sin(e.t*10.4));

spDef(3,'torretta','fumarola','Il Sepolto',{sk:'lapillo',col:0x9a8c86,acc:0xff6a00,boom:0xff6a00,ek:'el',my:1.35,wy:2.75},
 (g,r)=>{const b=feMat(g),C=PYC,{B,CY,S,rr}=fhTools(17),H=Math.PI/2;
  fePart(r,'p4_gr',g,b,a=>{for(let i=0;i<9;i++){const n=i*.698,q=.72+rr()*.12;a('dode',i%2?C.ck:C.ir,Math.sin(n)*q,.05,Math.cos(n)*q*.9,.42,.3,.36,rr(),n,rr()*.5)}a.G=1;for(let i=0;i<6;i++){const n=i*1.047+.4;S(a,C.hot,[Math.sin(n)*.45,.05,Math.cos(n)*.42],[Math.sin(n+.15)*.98,.03,Math.cos(n+.15)*.9],.06)}CY(a,C.hot,0,.04,0,1.1,.04,0,0,0,'cyl6');a.G=0});
  /* testa enorme che sporge dal suolo, bocca verso il cielo */
  r.nk=guG(g,0,.42,-.08);r.head=fePart(r,'p4_hd',r.nk,b,a=>{a('dode',C.as,0,.42,-.08,1.12,.98,.94);a('dode',C.al,0,.66,-.02,.92,.6,.8);a('dode',C.ad,0,.02,-.12,.86,.6,.74);B(a,C.ck,0,.64,.34,.86,.15,.24,.25);B(a,C.al,0,.42,.44,.16,.34,.18,-.25);for(const s of[-1,1]){pyHorn(a,[[s*.38,.78,-.1],[s*.68,1,-.16],[s*.76,1.32,-.04],[s*.6,1.58,.14]],.28,C.bo,1);pyHorn(a,[[s*.2,.92,.06],[s*.28,1.14,.08],[s*.24,1.3,.18]],.14,C.ck);B(a,C.ad,s*.36,.34,.34,.26,.2,.22,0,s*.4);pyEye(a,s,.25,.5,.42,.2,.11,.32,C.ye)}for(let i=0;i<7;i++)a('cn4',C.wh,-.27+i*.09,.2,.4-Math.abs(i-3)*.025,.1,.18,.09,Math.PI);a.G=1;B(a,C.hot,0,.12,.18,.56,.16,.36);S(a,C.hot,[-.3,.94,.28],[-.1,.74,.42],.04);S(a,C.hot,[.44,.72,.26],[.36,.5,.4],.035);a.G=0});
  r.jaw=fePart(r,'p4_jw',r.nk,b,a=>{a('dode',C.as,0,-.1,.18,.78,.38,.62);B(a,C.ad,0,-.16,.42,.34,.24,.2);for(let i=0;i<6;i++)a('cn4',C.wh,-.24+i*.096,.1,.4-Math.abs(i-2.5)*.03,.1,.2,.09);for(const s of[-1,1])pyChain(a,[s*.36,-.05,.36],[s*.12,-.22,.56],4,.04,.09)},0,.04,.06);
  /* due mani artigliate piantate davanti */
  r.hn=[-1,1].map(s=>fePart(r,'p4_h'+s,g,b,a=>{a('dode',C.as,0,.2,-.06,.4,.3,.4);CY(a,C.ir,0,.14,-.24,.38,.14,H-.4,0,0,'cyl6');for(let i=0;i<4;i++){const x=-.17+i*.113;S(a,C.al,[x,.26,.08],[x*1.25,.3,.28],.1);S(a,C.as,[x*1.25,.3,.28],[x*1.35,.1,.42],.085);a('cn4',C.ck,x*1.35,.02,.47,.08,.2,.08,Math.PI-.5)}S(a,C.al,[-s*.2,.2,0],[-s*.36,.14,.16],.1)},s*.92,0,.34));
  r.bar=guG(r.nk,0,.3,.2);r.ch=charge(r.bar,.05);r.mz=.45},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,9),k=Math.max(0,e.rc.x);sAim(e,dt,null);
  /* cerca di uscire: si solleva, non ci riesce; per sputare rovescia la testa all'indietro */
  const st=Math.max(0,Math.sin(t*1.15)),sh=st*Math.sin(t*31)*.02;r.nk.position.set(sh,.36+st*.1+c*.1-k*.14,-.08);r.nk.rotation.set(-.06-c*.62+k*.45-h*.12,e.yaw*.7*(1-c*.5),Math.sin(t*.9)*.06+sh*2);
  r.jaw.rotation.x=.06+st*.1+c*.62+(c>.4?Math.sin(t*34)*.05:0)-Math.min(.2,k*.3);r.jaw.position.y=.04-c*.05;
  r.hn.forEach((m,i)=>{const s=i?1:-1,u=st+c*.8;m.rotation.x=-.05-u*.16+Math.max(0,Math.sin(t*6+i*2))*.1*(1-u);m.rotation.y=s*(-.12+.12*Math.sin(t*1.3+i));m.position.z=.34-u*.08;m.position.y=-u*.03});
  sSmoke(e,dt,4+c*12,rnd(-.3,.3),1.7,.1,0x6a5c58);if(c>.2)sFx(e,dt,22*c,{x:e.x+rnd(-.2,.2),y:1.2,z:e.z+.2,vy:2.4,vz:0,g:3,s0:.1,c:CC(0xffb000)});return yy},
 {role:'Sentinella',k:12,short:'Demone sepolto fino al collo, con le mani che grattano la strada.',lore:'L’hanno sepolto vivo perché parlava troppo. Ha continuato. Il terreno intorno si è spaccato per la vergogna, e adesso lui sputa brace a chiunque non si fermi ad ascoltare.',tip:'Rovescia la testa prima di sputare: guarda dove cade il cerchio rosso e spostati.'});

spDef(3,'bombarda','cenerario','Sacrestano di cenere',{sk:'cenere',col:0x9a8c86,acc:0xffb000,boom:0xff6a00,ek:'el',my:-.35,wy:2.15},
 (g,r)=>{const b=feMat(g),C=PYC,{B,CY,S,G}=fhTools(19),H=Math.PI/2;r.hull=guG(g);
  const rob=(id,par,R,L,n,y,K)=>fePart(r,id,par,b,a=>{for(let i=0;i<n;i++){const q=i/n*6.283;G(a,Math.sin(q)*R,0,Math.cos(q)*R*.8,-.16-(i%2)*.06,q,0,()=>{a(vrFace([[-.4,0],[-.52,-.6],[-.2,-.8],[-.05,-1.05],[.18,-.78],[.5,-.66],[.4,0]],.04,R*6/n,L*(1-(i%3)*.12)),K[i%K.length],0,0,0,1,1,1)})}a('cyl6',C.ck,0,0,0,R*2,.14,R*1.7)},0,y,0);
  r.tor=fePart(r,'p5_tr',r.hull,b,a=>{a('tp6',C.as,0,.12,-.02,.66,.56,.5,Math.PI);a('dode',C.ck,0,.36,-.06,.84,.42,.56);for(const s of[-1,1]){a('dode',C.al,s*.36,.34,-.02,.32,.28,.34);S(a,C.bo,[s*.1,.24,.24],[s*.16,-.1,.27],.05)}B(a,C.ck,0,.06,.26,.2,.44,.05);pyChain(a,[-.32,.34,.2],[.32,.34,.2],7,.26,.08);a('oct',C.hot,0,.08,.3,.1,.22,.04)});
  r.sk1=rob('p5_s1',r.hull,.32,.62,8,-.06,[C.as,C.ck,C.ad]);r.sk2=rob('p5_s2',r.sk1,.3,.58,7,-.38,[C.ck,C.ad,C.br]);
  /* teschio di capra sotto il cappuccio */
  r.head=fePart(r,'p5_hd',r.hull,b,a=>{a('dode',C.ck,0,.1,-.12,.64,.66,.6);a('cn4',C.ck,0,.44,-.24,.34,.44,.34,-.5);B(a,C.bo,0,.08,.12,.34,.3,.28);B(a,C.bo,0,-.12,.26,.22,.34,.2,-.35);B(a,C.bk,0,-.24,.36,.12,.05,.05);for(let i=0;i<4;i++)B(a,C.wh,-.06+i*.04,-.31,.33,.03,.06,.05);for(const s of[-1,1]){pyHorn(a,[[s*.16,.24,.04],[s*.34,.46,-.02],[s*.52,.5,-.2],[s*.58,.34,-.34]],.18,C.ck,1);pyEye(a,s,.105,.1,.26,.1,.09,.2,C.am)}a('cn4',C.ad,0,-.42,.28,.12,.26,.09,Math.PI)},0,.72,.08);
  r.wings=[-1,1].map(s=>fePart(r,'p5_w'+s,r.hull,b,a=>{const m=L=>L.map(p=>[p[0]*s,p[1]]);a(fePlate(m([[0,.1],[.5,.3],[1.06,.2],[1.2,-.1],[.98,-.02],[.94,-.4],[.7,-.16],[.56,-.56],[.38,-.24],[.2,-.5],[0,-.22]]),.03),C.br,0,0,0,1,1,1);for(const q of[[1.2,-.1],[.94,-.4],[.56,-.56]])S(a,C.ck,[s*.5,.015,.28],[s*q[0],.015,q[1]],.04);S(a,C.ir,[0,.015,.06],[s*.5,.015,.3],.075);a('cn4',C.bo,s*.52,.03,.4,.08,.2,.08,H)},s*.3,.36,-.2));
  r.arm=fePart(r,'p5_ar',r.hull,b,a=>{S(a,C.as,[.38,.3,0],[.42,.1,.3],.13);S(a,C.al,[.42,.1,.3],[.12,.02,.56],.11);a('dode',C.ck,.08,.02,.6,.16,.14,.16);S(a,C.as,[-.38,.3,0],[-.44,.08,.24],.13);S(a,C.al,[-.44,.08,.24],[-.3,-.16,.4],.11)});
  /* turibolo: dondola appeso alla catena, dentro c'e' la nube */
  r.cen=guG(r.hull,.08,-.02,.62);fePart(r,'p5_cn',r.cen,b,a=>{for(let i=0;i<5;i++)B(a,i%2?C.ir:C.ad,0,-.08-i*.12,0,.075,.12,.035,0,i%2?H:0,0);a('tp6',C.am,0,-.7,0,.3,.14,.3);a('dode',C.br,0,-.86,0,.44,.32,.44);CY(a,C.am,0,-.82,0,.47,.06,0,0,0,'cyl6');a('cn4',C.am,0,-1.05,0,.18,.18,.18,Math.PI);a.G=1;for(let i=0;i<6;i++){const n=i*1.047;B(a,C.hot,Math.sin(n)*.2,-.9,Math.cos(n)*.2,.07,.1,.05,0,n,0)}CY(a,C.am,0,-.62,0,.1,.03,0,0,0,'cyl6');a.G=0});
  r.bar=guG(r.hull,.05,-.6,.5);r.ch=charge(r.bar,0);r.mz=.35},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),w=Math.sin(t*4.4);
  r.wings.forEach((m,i)=>{const s=i?1:-1;m.rotation.z=s*(.22+w*.42+c*.35-k*.5);m.rotation.y=-s*.15});r.hull.rotation.x=.08-c*.12+k*.25;r.hull.rotation.z=Math.sin(t*1.2)*.05;
  /* il turibolo dondola come un pendolo, sempre piu' largo; al lancio scatta in avanti */
  const sw=Math.sin(t*(2.6+2.6*c));r.cen.rotation.x=sw*(.35+.55*c)-k*1.1;r.cen.rotation.z=Math.cos(t*2.1)*.16;r.arm.rotation.x=-c*.3+sw*.08-k*.3;
  r.head.rotation.x=.1+Math.sin(t*1.7)*.06-c*.2-h*.3;r.head.rotation.z=Math.sin(t*1.1)*.12;r.head.rotation.y=clamp((R.x-e.x)*.08,-.35,.35);r.sk1.rotation.x=.12+Math.sin(t*2.6-1)*.08;r.sk2.rotation.x=.16+Math.sin(t*2.6-1.9)*.14;r.sk1.rotation.z=Math.sin(t*2)*.05;r.sk2.rotation.z=Math.sin(t*2-.9)*.09;
  sSmoke(e,dt,7+c*12,.1,yy-.9+sw*.1,.6+sw*-.4,0x8a7c76);return yy-w*.06+c*.08},
 {role:'Bombardiere',k:12,short:'Demone incappucciato che fa dondolare un turibolo.',lore:'Benedice le strade al contrario. L’incenso è fatto con quello che resta di chi non si è spostato, perciò le funzioni sono sempre molto partecipate.',tip:'Più il turibolo dondola largo, più il lancio è vicino: la nube acceca, resta fuori dal cerchio.'});
SPEC.cenerario.mv=(e,dt,vz)=>vz*(1+.25*Math.cos(e.t*4.4));

/* ---- creature speciali di Favilla ---- */
SPB.magmite={/* Scavafosse: nuota sotto la strada, si vede solo la lama sulla schiena */
 build(g,r){const b=feMat(g),C=PYC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  fePart(r,'p6_bd',r.body,b,a=>{a('dode',C.as,0,.42,-.18,.86,.66,1.05);a('dode',C.ad,0,.36,-.72,.56,.42,.6);for(let i=0;i<4;i++)B(a,C.al,0,.7-i*.07,-.2-i*.2,.5-i*.09,.1,.12,-.3);a(new THREE.ExtrudeGeometry(new THREE.Shape([[-.3,0],[.34,0],[.02,.4],[-.34,.86],[-.44,.4]].map(q=>new THREE.Vector2(q[0],q[1]))),{depth:.09,bevelEnabled:false}).rotateY(-H).translate(.045,0,0),C.ir,0,.62,-.2,1,1,1);a('cn4',C.al,0,1,-.3,.52,.95,.12,-.22);a('cn4',C.ir,0,.95,-.24,.3,.7,.12,-.22);a.G=1;S(a,C.hot,[-.36,.5,.1],[-.3,.36,-.36],.05);S(a,C.hot,[.36,.5,.1],[.3,.36,-.36],.05);S(a,C.hot,[0,.72,-.42],[0,.98,-.5],.115);a.G=0});
  r.head=fePart(r,'p6_hd',r.body,b,a=>{a('dode',C.as,0,.06,.06,.66,.5,.56);B(a,C.ck,0,.18,.22,.54,.1,.2,.25);for(const s of[-1,1]){pyHorn(a,[[s*.24,.16,.04],[s*.42,.26,.2],[s*.38,.34,.46]],.16,C.bo);pyEye(a,s,.16,.09,.31,.14,.08,.3,C.ye)}for(let i=0;i<6;i++)a('cn4',C.wh,-.19+i*.076,-.08,.31-Math.abs(i-2.5)*.02,.08,.15,.07,Math.PI);a.G=1;B(a,C.hot,0,-.12,.16,.4,.1,.26);a.G=0},0,.42,.36);
  r.jaw=fePart(r,'p6_jw',r.head,b,a=>{a('dode',C.ad,0,-.04,.14,.52,.2,.44);for(let i=0;i<5;i++)a('cn4',C.wh,-.16+i*.08,.08,.3-Math.abs(i-2)*.02,.075,.14,.07)},0,-.2,.02);
  /* mani a badile */
  r.hn=[-1,1].map(s=>fePart(r,'p6_h'+s,r.body,b,a=>{S(a,C.as,[0,0,0],[s*.3,-.04,.16],.2);CY(a,C.ir,s*.24,-.03,.13,.26,.1,H,s*.9,0,'cyl6');a('dode',C.al,s*.42,-.08,.26,.42,.2,.4);for(let i=0;i<4;i++)a('cn4',C.ck,s*.42+(i-1.5)*.11,-.12,.52,.1,.34,.08,H+.2)},s*.36,.36,.06))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),k=e.sink=damp(e.sink||0,e.bur?1:0,9,dt),p=t*(6+3*k);yy-=k*1.02;
  r.hn.forEach((m,i)=>{const s=i?1:-1,q=p+i*Math.PI;m.rotation.y=s*(-.35+Math.sin(q)*.75);m.rotation.x=Math.cos(q)*.4;m.rotation.z=s*Math.max(0,Math.cos(q))*.35});r.body.rotation.z=Math.sin(p)*.1;r.body.rotation.y=Math.sin(p-.6)*.16;r.body.rotation.x=-.06+k*.14-h*.12;r.body.position.y=Math.abs(Math.sin(p))*.06*(1-k);
  r.head.rotation.y=Math.sin(t*2.6)*.25;r.head.rotation.x=-.1+Math.sin(t*3)*.06;r.jaw.rotation.x=.12+Math.abs(Math.sin(t*7))*.35*(1-k);return yy}};
SPB.golem={/* Colosso in catene: quattro piastre di ferro che saltano a meta' vita */
 build(g,r){const b=feMat(g),C=PYC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);r.tor=guG(r.body,0,1.42,0);
  fePart(r,'p7_tr',r.tor,b,a=>{a('dode',C.as,0,.18,-.1,1.7,1.2,1.05);a('dode',C.ad,0,-.42,0,1,.6,.76);for(const s of[-1,1]){a('dode',C.al,s*.78,.44,-.04,.66,.6,.66);for(let i=0;i<3;i++)a('cn4',C.ck,s*(.5+i*.2),.86-i*.06,-.3,.18,.44-i*.07,.18,-.35,0,-s*(.2+i*.25))}B(a,C.ir,0,-.62,0,1.02,.16,.8);a('cyl6',C.am,0,-.62,.42,.26,.08,.26,H);pyChain(a,[-.3,-.7,.38],[.3,-.7,.38],7,.22,.11);S(a,C.hot,[-.62,.02,.36],[-.4,-.24,.42],.05);S(a,C.hot,[.66,.1,.34],[.5,-.2,.4],.05)});
  r.head=fePart(r,'p7_hd',r.tor,b,a=>{a('dode',C.as,0,.06,0,.62,.6,.56);B(a,C.ad,0,-.16,.2,.4,.2,.26);for(let i=0;i<5;i++)a('cn4',C.wh,-.14+i*.07,-.12,.35,.08,.16,.07,i%2?0:Math.PI);for(const s of[-1,1]){pyHorn(a,[[s*.22,.24,0],[s*.46,.42,-.06],[s*.56,.72,.02],[s*.44,.98,.16]],.24,C.bo,1);pyEye(a,s,.14,.1,.28,.13,.09,.3,C.ye)}a.G=1;B(a,C.hot,0,-.13,.27,.3,.06,.06);a.G=0},0,.82,.2);
  /* piastre: maschera, petto, spalle */
  r.plates=[fePart(r,'p7_p0',r.head,b,a=>{a(vrFace([[-.42,.5],[.42,.5],[.5,.1],[.3,-.42],[0,-.56],[-.3,-.42],[-.5,.1]],.08,.62,.68),C.ir,0,.05,.3,1,1,1);for(const s of[-1,1]){B(a,C.bk,s*.14,.1,.35,.18,.07,.05,0,0,s*.25);for(let i=0;i<3;i++)CY(a,C.am,s*.24,.24-i*.18,.35,.05,.04,H,0,0,'tb5')}for(let i=0;i<4;i++)B(a,C.bk,-.12+i*.08,-.16,.35,.035,.16,.04);for(const s of[-1,1])B(a,C.am,s*.14,.1,.37,.12,.04,.04,0,0,s*.25)}),
   fePart(r,'p7_p1',r.tor,b,a=>{a(vrFace([[-.5,.46],[.5,.46],[.44,-.2],[.18,-.5],[-.18,-.5],[-.44,-.2]],.1,1.12,.86),C.ir,0,.16,.46,1,1,1);a(vrFace([[-.5,.5],[.5,.5],[0,-.5]],.1,.5,.42),C.ad,0,.2,.52,1,1,1);for(const s of[-1,1]){pyChain(a,[s*.5,.5,.5],[-s*.36,-.14,.52],8,0,.1);CY(a,C.am,s*.46,.44,.52,.12,.08,H,0,0,'cyl6')}}),
   ...[-1,1].map(s=>fePart(r,'p7_ps'+s,r.tor,b,a=>{a('dode',C.ir,s*.86,.54,-.02,.78,.56,.8);B(a,C.ad,s*.9,.3,0,.7,.1,.78);for(let i=0;i<3;i++)a('cn4',C.ad,s*.92,.84,-.26+i*.26,.15,.32,.15,0,0,-s*.3)}))];
  r.cracks=[fePart(r,'p7_ck',r.tor,b,a=>{a.G=1;a('oct',C.ye,0,.14,.46,.34,.5,.14);for(const [p,q] of[[[-.16,.24,.44],[-.56,.5,.32]],[[.16,.22,.44],[.6,.44,.32]],[[-.1,0,.46],[-.42,-.28,.42]],[[.1,0,.46],[.36,-.32,.42]],[[0,.36,.42],[.06,.66,.28]]])S(a,C.hot,p,q,.085);a.G=0})];r.cracks[0].visible=false;
  r.legs=[0,1].map(()=>fePart(r,'p7_lg',r.body,b,a=>{a('tp6',C.as,0,-.24,0,.5,.6,.5,Math.PI);CY(a,C.ir,0,-.5,0,.44,.14,0,0,0,'cyl6');a('tp6',C.ck,0,-.72,.06,.58,.32,.66)}));
  r.lu=[];r.ll=[];for(let i=0;i<2;i++){r.lu.push(fePart(r,'p7_au',r.tor,b,a=>{a('tp6',C.as,0,.28,0,.44,.62,.44,Math.PI)}));r.ll.push(fePart(r,'p7_al',r.tor,b,a=>{a('tp6',C.al,0,.24,0,.46,.56,.44);CY(a,C.ir,0,.3,0,.5,.2,0,0,0,'cyl6');for(let i=0;i<3;i++)B(a,i%2?C.ir:C.ad,.26,.22-i*.14,0,.1,.15,.05,0,i%2?H:0,0);a('dode',C.ad,0,.66,0,.46,.42,.46);for(let i=0;i<3;i++)a('cn4',C.ck,-.12+i*.12,.86,.1,.1,.22,.1)}))}
  /* meteora che cresce tra le mani */
  r.met=fePart(r,'p7_mt',r.tor,b,a=>{a('dode',C.ck,0,0,0,.8,.8,.8);a.G=1;a('ico',C.hot,0,0,0,.84,.84,.84);a('oct',C.ye,0,0,0,1,.34,.34);a('oct',C.ye,0,0,0,.34,1,.34);a.G=0});
  r.bar=guG(r.tor,0,.8,.2);r.ch=charge(r.bar,.3);r.mz=.3},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,8),w=t*5.2,mv=e.hold!=null&&e.z>=e.hold?.25:1;spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x);
  r.legs.forEach((l,i)=>{const p=w+i*Math.PI,u=Math.max(0,Math.sin(p));l.position.set((i?1:-1)*.36,.9+u*.2*mv,-Math.cos(p)*.24*mv);l.rotation.x=-u*.4*mv});
  r.tor.position.y=1.42+Math.abs(Math.cos(w))*.07*mv-c*.06;r.tor.rotation.set(.08-c*.2+k*.35+h*.04,Math.sin(w)*.1*mv,Math.sin(w)*.06*mv);r.head.rotation.set(-.05-c*.3+k*.2,clamp((R.x-e.x)*.08,-.35,.35),Math.sin(t*1.3)*.06);
  /* le braccia salgono insieme e reggono la meteora sopra la testa */
  for(let i=0;i<2;i++){const s=i?1:-1,q=w+i*Math.PI,X=lerp(s*1.12,s*.5,c),Y=lerp(-.52,1.52,c)-k*1.4,Z=lerp(.24-Math.sin(q)*.28*mv,.06,c)+k*.8;guLeg(r.lu[i],r.ll[i],s*.84,.36,-.02,X,Y,Z,.6,.72,s*1,-.1,-.4)}
  r.met.visible=c>.06;r.met.scale.setScalar(Math.max(.01,c*1.05+Math.sin(t*30)*.04*c));r.met.position.set(0,1.98,.04);r.met.rotation.set(t*2,t*1.4,0);if(!e.pv&&e.crk&&Math.random()<dt*20)FXG.add({x:e.x+rnd(-.5,.5),y:yy+rnd(1.2,2),z:e.z+.5,vx:0,vy:rnd(.6,1.6),vz:0,life:.4,s0:.12,s1:0,c:CC(0xff6a00),scroll:1});return yy}};
SPB.fenice={/* Arpia di brace: si ferma, urla, chiude le ali e si tuffa */
 build(g,r){const b=feMat(g),C=PYC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  fePart(r,'p8_bd',r.body,b,a=>{a('tp6',C.as,0,.02,0,.42,.56,.36,Math.PI);a('dode',C.al,0,.2,.04,.44,.32,.38);for(let i=0;i<9;i++){const n=i*.698;a('cn4',i%2?C.br:C.hot,Math.sin(n)*.16,-.34,Math.cos(n)*.15,.17,.42,.06,Math.PI-Math.cos(n)*.35,0,Math.sin(n)*.35)}for(const s of[-1,1]){S(a,C.as,[s*.1,-.34,.02],[s*.13,-.62,.1],.08,'tb5');S(a,C.ad,[s*.13,-.62,.1],[s*.13,-.8,-.02],.06,'tb5')}S(a,C.hot,[-.12,.2,.2],[.04,.02,.2],.035)});
  r.tal=fePart(r,'p8_tl',r.body,b,a=>{for(const s of[-1,1])for(let i=-1;i<2;i++)a('cn4',C.ck,s*.13+i*.06,-.02,.1,.07,.28,.07,H+.4,0,0)},0,-.82,0);
  r.head=fePart(r,'p8_hd',r.body,b,a=>{a('dode',C.al,0,.04,0,.4,.42,.38);a('cn4',C.ck,0,-.02,.28,.15,.32,.15,H+.35);B(a,C.ck,0,.12,.15,.34,.07,.1,.2);for(const s of[-1,1]){pyHorn(a,[[s*.13,.18,-.02],[s*.28,.36,-.1],[s*.26,.56,-.24]],.13,C.bo);pyEye(a,s,.1,.05,.18,.1,.065,.35,C.ye)}a.G=1;for(let i=0;i<5;i++){const u=(i-2)*.09;a('cn4',i%2?C.am:C.hot,u,.2-Math.abs(u),-.24,.14,.5-Math.abs(u)*1.4,.1,-1.2,0,-u*2)}a.G=0},0,.5,.08);
  const fan=(id,par,s,n,L,a0,a1,x,y,z,K)=>fePart(r,id,par,b,a=>{S(a,C.as,[0,0,0],[s*.44,0,.05],.1);for(let i=0;i<n;i++){const u=i/(n-1),q=a0+(a1-a0)*u,x0=s*(.06+u*.38);nvFea(a,K[i%K.length],s,x0,-.012*i,.03,q,L*(1-(1-u)*.25),.16,.035);a.G=n>4?1:0;nvFea(a,C.am,s,x0+s*Math.cos(q)*L*.5,-.012*i+.012,.03-Math.sin(q)*L*.5,q,L*.42*(1-(1-u)*.25),.09,.03);a.G=0}},x,y,z);
  r.wings=[-1,1].map(s=>fan('p8_w'+s,r.body,s,4,.62,1.5,1.05,s*.2,.28,-.06,[C.br,C.hot]));r.w2=[-1,1].map((s,i)=>fan('p8_v'+s,r.wings[i],s,5,.74,1,.12,s*.46,0,.04,[C.hot,C.br]));
  r.tai=fePart(r,'p8_ta',r.body,b,a=>{a.G=1;for(let i=-1;i<2;i++)a('cn4',i?C.hot:C.am,i*.1,0,-.3,.16,.72-Math.abs(i)*.14,.06,-H,0,i*.25);a.G=0},0,-.2,-.14)},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),dv=gd(e,'dvv',e.fs==='dive'?1:0,14,dt),tl=gd(e,'tlv',Math.max(e.fs==='tele'?1:0,e.pv?e.chg:0),10,dt),p=t*(9+13*tl),f=Math.sin(p),v=Math.sin(p-.9),m=e.m;
  r.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*lerp(.12+f*.55+tl*.45,.55,dv);w.rotation.y=s*lerp(-tl*.2,.95,dv);r.w2[i].rotation.z=s*lerp(v*.45+tl*.2,-.4,dv);r.w2[i].rotation.y=s*lerp(0,.7,dv)});
  r.body.rotation.x=lerp(.12-tl*.4,1.05,dv)+h*.15;r.head.rotation.x=lerp(-.1+tl*.05,-.85,dv);r.head.rotation.z=tl*Math.sin(t*34)*.1;r.tal.rotation.x=lerp(.2+tl*.5,-1.1,dv);r.tai.rotation.x=lerp(.5+Math.sin(t*4)*.15,-.1,dv);r.tai.scale.z=1+.2*Math.sin(t*26)+dv*.7;
  yy+=e.fs==='dive'?0:-f*.07+Math.sin(t*3.2)*.1;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.12,-.7,.7),8,dt);if(!e.pv&&Math.random()<dt*(12+20*tl))FXG.add({x:e.x+rnd(-.7,.7),y:yy+rnd(-.2,.3),z:e.z-.3,vx:0,vy:rnd(.4,1.2),vz:-.5,life:.4,s0:.11,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:1});return yy}};
Object.assign(BXI.magmite,{name:'Scavafosse',short:'Demone che nuota sotto la strada: si vede solo la lama sulla schiena.',lore:'Scava fosse su misura prima ancora di conoscere il cliente. È un professionista: ti guarda passare, prende le misure e riaffiora dove finirai.',tip:'Finché è sotto non lo si può colpire: segui la lama e spara quando riemerge.'});
Object.assign(BXI.golem,{name:'Colosso in catene',short:'Demone gigantesco tenuto fermo da quattro piastre di ferro.',lore:'Le piastre non sono un’armatura: servivano a tenerlo buono. Ogni colpo che ne stacca una è un favore che gli fai, e lui ringrazia con entrambe le mani.',tip:'A metà vita le piastre saltano: da lì in poi i tuoi colpi fanno il doppio.'});
Object.assign(BXI.fenice,{name:'Arpia di brace',short:'Demone alato con le piume accese che si lancia in picchiata.',lore:'Un tempo cantava, dicono benissimo. Poi la gola ha preso fuoco e il repertorio si è ridotto a una nota sola, che finisce sempre contro qualcuno.',tip:'Quando si ferma e urla ha scelto la tua corsia: cambiala subito.'});
for(const k of['p1_jw','p1_tl','p1_ft','p2_jw','p3_jw','p3_au','p3_ch','p4_jw','p4_h-1','p4_h1','p5_ar','p5_s2','p6_jw','p7_au','p7_p0','p8_tl','p8_hd'])FENS[k]=1;
