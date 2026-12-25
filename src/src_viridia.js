//@@DATA
//@@CODE
/* ---------- PERSONA: la tribu' delle maschere di legno (3.9.0, richiesta utente: spiriti della foresta, minacciosi e buffi) ----------
 Tutti portano una maschera intagliata e dipinta (vrMask): e' il loro volto e il loro carattere. Il corpo sotto e' scuro e magrissimo.
 Legno e colori forti (bianco, magenta, arancio, lime) staccano dalla strada verde; occhi gialli in buchi neri.
 Comprende anche le creature speciali (SPB): mantide, sporangio, sporina, carnivora; il loro comportamento resta in src_bestiary.js. */
const VRC={wd:0x7a4a1a,wl:0xa8662a,wk:0x4a2c10,nk:0x16240f,dg:0x24401c,gr:0x3c9a2a,lg:0x7ac42a,li:0xd8ff3c,mg:0xff3cac,or:0xff8800,wh:0xffffff,bn:0xe8dcc0,ye:0xffe23a};
const vrFace=(p,th,w,h)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(p.map(q=>new THREE.Vector2(q[0]*w,q[1]*h))),{depth:th,bevelEnabled:false});g.translate(0,0,-th/2);return g};
const VRSH={long:[[-.3,.5],[.3,.5],[.5,.24],[.47,-.1],[.27,-.42],[0,-.54],[-.27,-.42],[-.47,-.1],[-.5,.24]],round:[[-.2,.5],[.2,.5],[.45,.3],[.53,0],[.42,-.33],[.18,-.5],[-.18,-.5],[-.42,-.33],[-.53,0],[-.45,.3]],box:[[-.44,.48],[.44,.48],[.53,.2],[.47,-.2],[.4,-.5],[-.4,-.5],[-.47,-.2],[-.53,.2]],tri:[[-.5,.46],[-.18,.52],[.18,.52],[.5,.46],[.4,0],[.12,-.52],[-.12,-.52],[-.4,0]],up:[[-.2,.52],[.2,.52],[.4,.1],[.52,-.3],[.36,-.5],[-.36,-.5],[-.52,-.3],[-.4,.1]]};
/* maschera rivolta a +z, centro nell'origine. o: k sagoma, w,h, c fondo, c2 e c3 disegni, br inclinazione sopracciglia, e misura occhi, m bocca ('grin','o','zig','tongue' o niente), cr foglie in testa, cc loro colori, 3 = terzo occhio */
function vrMask(a,o){const {B,CY,S}=fhTools(3),C=VRC,w=o.w,h=o.h,c=o.c||C.wl,c2=o.c2||C.wh,c3=o.c3||C.mg,H=Math.PI/2,P=VRSH[o.k||'long'],t=Math.min(w,h),eq=o.e||.2,ey=o.ey==null?.1:o.ey;
 a(vrFace(P,t*.16,w*1.1,h*1.08),C.wk,0,0,-t*.07,1,1,1);a(vrFace(P,t*.16,w,h),c,0,0,0,1,1,1);
 const z=t*.08;for(const s of[-1,1]){B(a,c2,s*w*.23,h*(ey+.17),z+t*.05,w*.38,h*.075,t*.13,0,0,s*(o.br==null?.32:o.br));CY(a,c2,s*w*.23,h*ey,z,t*eq*1.75,t*.05,H,0,0,'cyl6');CY(a,C.nk,s*w*.23,h*ey,z+t*.015,t*eq*1.35,t*.06,H,0,0,'cyl6');for(let i=0;i<3;i++)B(a,i%2?c2:c3,s*w*(.36-i*.045),h*(-.1-i*.085),z+t*.01,w*.15,h*.045,t*.04,0,0,s*.35)}
 a('cn4',c3,0,h*(ey-.09),z+t*.05,w*.15,h*.34,t*.24);B(a,c3,0,h*.36,z+t*.01,w*.1,h*.17,t*.05,0,0,H/2);
 if(o.m==='grin'){B(a,C.nk,0,-h*.28,z,w*.5,h*.14,t*.06);for(let i=0;i<6;i++)a('cn4',C.wh,w*(-.2+i*.08),-h*(.25+(i%2)*.055),z+t*.045,w*.075,h*.1,t*.05,i%2?0:Math.PI)}
 else if(o.m==='o'){CY(a,c2,0,-h*.29,z,t*.36,t*.09,H,0,0,'cyl6');CY(a,C.nk,0,-h*.29,z+t*.02,t*.25,t*.1,H,0,0,'cyl6')}
 else if(o.m==='zig'){B(a,C.nk,0,-h*.28,z,w*.46,h*.11,t*.05);for(let i=0;i<4;i++)B(a,C.wh,w*(-.15+i*.1),-h*.28,z+t*.03,w*.07,h*.075,t*.05)}
 else if(o.m==='tongue'){B(a,C.nk,0,-h*.26,z,w*.42,h*.12,t*.06);B(a,c3,w*.04,-h*.39,z+t*.08,w*.17,h*.27,t*.05,-.3)}
 const n=o.cr||0,K=o.cc||[C.mg,C.or,C.li];for(let i=0;i<n;i++){const u=n>1?i/(n-1)-.5:0,L=h*(o.cl||.55)*(1-Math.abs(u)*.55);a(vrFace([[-.5,0],[-.62,.4],[0,1],[.62,.4],[.5,0]],t*.05,w*.13,L),K[i%K.length],u*w*.85,h*(.44-Math.abs(u)*.16),-t*.09,1,1,1,0,0,-u*1.5)}
 a.G=1;for(const s of[-1,1])a('oct',o.g||C.ye,s*w*.23,h*ey,z+t*.05,t*eq*.72,t*eq*.72,t*.05);if(o.e3)a('oct',C.li,0,h*.36,z+t*.06,t*eq*.8,t*eq*1.1,t*.06);a.G=0}
/* foglia appesa o gonnellino: n foglie in cerchio */
function vrSkirt(a,R,L,n,K,y,tl){const {G}=fhTools(3);for(let i=0;i<n;i++){const q=i/n*6.283;G(a,Math.sin(q)*R,y,Math.cos(q)*R,-(tl||.35),q,0,()=>a(vrFace([[-.4,0],[-.55,-.45],[0,-1],[.55,-.45],[.4,0]],.03,R*4.6/n,L*(1-(i%2)*.18)),K[i%K.length],0,0,0,1,1,1))}}

spDef(2,'scarabeo','smeraldina','Samaro',{col:0x3c9a2a,acc:0xd8ff3c,boom:0xff8800,ek:'ea'},
 (g,r)=>{const b=feMat(g),C=VRC,{B,CY,S}=fhTools(3);r.body=guG(g);
  /* rotore: seme alato a due pale */
  r.rot=fePart(r,'v1_rot',r.body,b,a=>{a('dode',C.wd,0,0,0,.24,.2,.24);a('cn4',C.or,0,.16,0,.13,.18,.13);for(const s of[-1,1]){a(fePlate([[-.06,.05],[-.14,.35],[-.22,.85],[-.08,1.06],[.1,.98],[.12,.5],[.06,.05]].map(p=>[p[0]*s,p[1]*s]),.03),C.lg,0,.02,0,1,1,1,s*.02,0,0);a(fePlate([[.02,.1],[.06,.98],[.1,.98],[.12,.5],[.06,.1]].map(p=>[p[0]*s,p[1]*s]),.045),C.wd,0,.03,0,1,1,1);a(fePlate([[-.12,.5],[-.2,.8],[-.02,.84],[.02,.5]].map(p=>[p[0]*s,p[1]*s]),.04),C.li,0,.025,0,1,1,1)}},0,.8,0);
  r.sw=guG(r.body,0,.5,0);fePart(r,'v1_bod',r.sw,b,a=>{a('sp6',C.nk,0,-.5,-.02,.3,.42,.26);S(a,C.nk,[-.1,-.34,0],[-.03,.28,0],.07,'tb5');S(a,C.nk,[.12,-.36,0],[.3,-.42,.16],.07,'tb5');S(a,C.nk,[.3,-.42,.16],[.26,-.5,.36],.06,'tb5');a('dode',C.or,-.03,.24,0,.13,.13,.13);vrSkirt(a,.13,.24,7,[C.gr,C.li,C.mg],-.62,.3);CY(a,C.bn,0,-.33,.02,.26,.06,0,0,0,'cyl6')});
  r.head=fePart(r,'v1_msk',r.sw,b,a=>vrMask(a,{k:'long',w:.46,h:.62,c:C.wl,c2:C.wh,c3:C.mg,m:'grin',cr:5,cc:[C.or,C.mg,C.or]}),0,-.24,.2);
  r.legs=[-1,1].map(s=>fePart(r,'v1_leg',r.sw,b,a=>{S(a,C.nk,[0,0,0],[0,-.16,.1],.07,'tb5');S(a,C.nk,[0,-.16,.1],[0,-.32,-.02],.06,'tb5');B(a,C.or,0,-.24,.04,.09,.04,.08);a('dode',C.nk,0,-.34,.05,.12,.08,.22)},s*.08,-.68,0));
  r.spr=fePart(r,'v1_spr',r.sw,b,a=>{S(a,C.wd,[0,0,-.55],[0,0,.55],.045,'tb5');a('cn4',C.bn,0,0,.72,.13,.36,.06,Math.PI/2);for(const s of[-1,1])a('cn4',C.mg,s*.06,-.02,.5,.06,.22,.03,-1.9,0,s*.4);CY(a,C.or,0,0,.52,.08,.1,Math.PI/2,0,0,'tb5')},.27,-.49,.36)},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),q=e.dv0||0;r.rot.rotation.y+=dt*(19+16*q);r.rot.rotation.x=Math.sin(t*3)*.08;
  r.body.rotation.x=damp(r.body.rotation.x,.1+q*.42,10,dt)-h*.15;sBank(e,dt,.12);const p=Math.sin(t*4.2);r.sw.rotation.x=p*.12-q*.5+h*.4;r.sw.rotation.z=Math.sin(t*2.9)*.16;
  r.legs.forEach((l,i)=>{l.rotation.x=(i?1:-1)*Math.sin(t*(9+8*q))*.7-.1-q*.5});r.head.rotation.z=Math.sin(t*5.3)*.12;r.head.rotation.y=Math.sin(t*2.1)*.25*(1-q);
  r.spr.rotation.x=-.45+Math.sin(t*4.2+1)*.12+q*.62;r.spr.position.z=.36+(q>.5?Math.max(0,Math.sin(t*22))*.16:0);sFx(e,dt,4,{vy:-.5,life:.5,s0:.06,c:CC(0x8ad62a),scroll:1});return yy+p*.07},
 {role:'Volatore',k:20,short:'Spirito con la lancia, appeso a un seme che gira.',lore:'I più giovani della tribù imparano a volare così: si sceglie un seme alato, ci si aggrappa e si smette di pensare. Atterrare è la lezione dopo. Nessuno è mai arrivato alla lezione dopo.',tip:'Quando abbassa la lancia e il rotore accelera sta per caricare: lascia libera la corsia.'});
SPEC.smeraldina.mv=(e,dt,vz)=>{if(e.dsT==null){if(e.z<-15.5||e.z>-9)return vz;e.dsT=0}e.dsT+=dt;const u=e.dsT;e.dv0=damp(e.dv0||0,u>.12&&u<.9?1:0,11,dt);return vz*(u<.42?.35:u<.84?1.65:1)};

spDef(2,'sciame','moscerini','Mascherina urlante',{col:0x7a4a1a,acc:0xd8ff3c,boom:0xff3cac,ek:'ea'},
 (g,r)=>{const b=feMat(g),C=VRC,{B,CY,S}=fhTools(3);r.body=guG(g);
  fePart(r,'v2_fac',r.body,b,a=>{vrMask(a,{k:'tri',w:.5,h:.5,c:C.wh,c2:C.mg,c3:C.or,e:.24,br:-.25,cr:3,cl:.7,cc:[C.li,C.mg,C.li]});B(a,C.nk,0,-.21,.05,.22,.1,.05);for(let i=0;i<3;i++)a('cn4',C.wh,-.06+i*.06,-.18,.075,.05,.07,.04,Math.PI);a('dode',C.nk,0,0,-.12,.3,.34,.2)});
  r.jaw=fePart(r,'v2_jaw',r.body,b,a=>{B(a,C.wl,0,-.06,.03,.26,.12,.12);B(a,C.mg,0,-.09,.095,.16,.04,.02);for(let i=0;i<4;i++)a('cn4',C.wh,-.075+i*.05,.02,.07,.045,.07,.04)},0,-.27,0);
  r.ears=[-1,1].map(s=>fePart(r,'v2_e'+s,r.body,b,a=>{a(fePlate([[0,-.05],[.16,-.13],[.42,-.08],[.52,.06],[.3,.12],[0,.06]].map(p=>[p[0]*s,p[1]]),.025),C.lg,0,0,0,1,1,1);a(fePlate([[.04,-.02],[.3,-.04],[.44,.04],[.3,.05],[.04,.03]].map(p=>[p[0]*s,p[1]]),.035),C.li,0,.006,0,1,1,1)},s*.22,.08,-.06))},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),f=Math.sin(t*34)*.75+.15;r.ears[1].rotation.z=f;r.ears[0].rotation.z=-f;
  /* chiacchiera a raffiche e scuote la testa */
  const y=Math.sin(t*2.3)>-.2?Math.abs(Math.sin(t*17)):.1;r.jaw.position.y=-.26-y*.1;r.jaw.rotation.x=y*.35;r.body.rotation.z=Math.sin(t*6.1)*.25;r.body.rotation.y=Math.sin(t*4.3)*.35;r.body.rotation.x=-y*.18-h*.6;sBank(e,dt,.12);
  sFx(e,dt,5,{vy:-.4,s0:.05,c:CC(0xd8ff3c)});return yy+Math.sin(t*6)*.08},
 {role:'Sciame',k:25,short:'Maschera senza corpo che vola sbattendo le orecchie e urla.',lore:'Le maschere rotte non si buttano: si lasciano nella foresta perché si calmino. Non si calmano. Volano in gruppo raccontandosi pettegolezzi, e tu sei il pettegolezzo di oggi.',tip:'Parlano tutte insieme e volano tutte insieme: un colpo largo basta per il gruppo.'});
SPEC.moscerini.mv=(e,dt,vz)=>vz*(1+.36*Math.sin(e.t*8));

spDef(2,'corazzato','testuggine','Mascherone',{sk:'seme',col:0x7a4a1a,acc:0xff3cac,boom:0xff8800,ek:'ea',my:.62,wy:2.35},
 (g,r)=>{const b=feMat(g),C=VRC,{B,CY,S}=fhTools(9),H=Math.PI/2;r.body=guG(g);r.tur=guG(r.body,0,1.02,.34);
  /* maschera larga come una corsia; la mascella e' un pezzo a parte */
  r.msk=fePart(r,'v3_msk',r.tur,b,a=>{vrMask(a,{k:'box',w:1.6,h:1.25,c:C.wl,c2:C.wh,c3:C.mg,e:.21,ey:.12,br:.4,cr:7,cl:.42,cc:[C.or,C.li,C.mg]});for(const s of[-1,1]){a('cone',C.bn,s*.78,-.12,.16,.2,.62,.2,.9,0,-s*.25);CY(a,C.or,s*.88,.18,-.02,.28,.12,0,0,H,'cyl6');CY(a,C.nk,s*.9,.18,-.02,.16,.13,0,0,H,'cyl6');for(let i=0;i<4;i++)CY(a,i%2?C.wh:C.mg,s*(.3+i*.12),.5-i*.035,.17,.09,.05,H,0,0,'cyl6')}B(a,C.nk,0,-.5,.02,1.05,.3,.2);for(let i=0;i<7;i++)a('cn4',C.wh,-.42+i*.14,-.42,.15,.13,.2,.1,Math.PI);a.G=1;a('sp6',C.lg,0,-.5,.08,.62,.18,.12);a.G=0},0,.02,.18);
  r.jaw=fePart(r,'v3_jaw',r.tur,b,a=>{a(vrFace([[-.5,.5],[.5,.5],[.4,-.35],[.2,-.5],[-.2,-.5],[-.4,-.35]],.2,1.22,.42),C.wd,0,-.14,.04,1,1,1);a(vrFace([[-.5,.5],[.5,.5],[.38,-.3],[-.38,-.3]],.08,.9,.3),C.or,0,-.13,.14,1,1,1);for(let i=0;i<6;i++)a('cn4',C.wh,-.38+i*.152,.1,.12,.13,.2,.1);for(let i=0;i<3;i++)B(a,i%2?C.wh:C.mg,-.2+i*.2,-.18,.2,.1,.1,.03,0,0,H/2)},0,-.5,.16);
  /* dietro: schiena di foglie, tamburo e spiritello che la porta */
  r.back=fePart(r,'v3_bak',r.body,b,a=>{a('sp6',C.nk,0,.8,-.1,.95,1,.85);vrSkirt(a,.46,.62,11,[C.dg,C.gr,C.lg],1.22,.75);vrSkirt(a,.52,.55,11,[C.gr,C.dg,C.li],.82,.6);CY(a,C.wd,0,.95,-.72,.62,.42,H,0,0,'cyl6');CY(a,C.bn,0,.95,-.95,.56,.06,H,0,0,'cyl6');for(let i=0;i<6;i++){const n=i*1.047;S(a,C.mg,[Math.sin(n)*.31,.95+Math.cos(n)*.31,-.92],[Math.sin(n+.5)*.31,.95+Math.cos(n+.5)*.31,-.52],.035)}},0,0,-.34);
  r.legs=[-1,1].map(s=>fePart(r,'v3_leg',g,b,a=>{CY(a,C.nk,0,.3,0,.3,.6,0,0,0,'cyl6');CY(a,C.or,0,.2,0,.36,.07,0,0,0,'cyl6');CY(a,C.li,0,.3,0,.35,.06,0,0,0,'cyl6');a('dode',C.nk,0,.08,.12,.42,.2,.58);for(let i=-1;i<2;i++)a('cn4',C.bn,i*.11,.06,.42,.09,.16,.08,H)},s*.34,0,0));
  r.arms=[-1,1].map(s=>fePart(r,'v3_arm',r.body,b,a=>{S(a,C.nk,[0,0,0],[0,-.2,.3],.13,'tb5');CY(a,C.or,0,-.2,.3,.18,.08,.6,0,0,'cyl6');S(a,C.nk,[0,-.2,.3],[0,.02,.5],.12,'tb5');S(a,C.wd,[0,-.1,.5],[0,.46,.5],.07,'tb5');a('dode',C.mg,0,.6,.5,.36,.42,.36);CY(a,C.wh,0,.6,.5,.37,.07,0,0,0,'cyl6');for(let i=0;i<5;i++)a('cn4',C.lg,Math.sin(i*1.257)*.1,.34,.5+Math.cos(i*1.257)*.1,.09,.2,.05,Math.PI)},s*.88,.98,.02));
  r.bar=guG(r.tur,0,-.42,.42);r.ch=charge(r.bar,.05);r.mz=.95},
 (e,dt,yy,vz)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt),k=Math.min(1,Math.abs(vz||0)/2),ph=t*6.2,kick=Math.max(0,e.rc.x);sAim(e,dt,r.tur);r.tur.rotation.y*=.7;
  /* passo di danza: saltella da un piede all'altro e agita le maracas a tempo */
  r.legs.forEach((l,i)=>{const p=ph+i*Math.PI,u=Math.max(0,Math.sin(p));l.position.y=u*.2*k;l.position.z=-Math.cos(p)*.18*k;l.rotation.x=-u*.4*k});
  const bo=Math.abs(Math.sin(ph))*.09*k;r.body.position.y=bo-c*.12;r.body.rotation.z=Math.sin(ph)*.1*k;r.body.rotation.x=-c*.1-kick*.1;
  r.arms.forEach((m,i)=>{const s=i?1:-1;m.rotation.x=-.35-Math.sin(ph*2+i*Math.PI)*.35*(1-c)-c*1.1+kick*.9;m.rotation.z=s*(-.15-c*.45)+Math.sin(ph*2)*.1});
  r.jaw.rotation.x=.06+Math.max(0,Math.sin(t*6.2))*.1+c*.55+(c>.3?Math.sin(t*40)*.05:0)-Math.min(.2,kick*.25);r.jaw.position.y=-.5-c*.12;r.msk.rotation.x=-h*.16-c*.12+kick*.2;r.back.rotation.x=Math.sin(ph*2)*.03;
  if(c>.2)sFx(e,dt,18*c,{y:.7,z:e.z+1,vy:.6,vz:1,s0:.09,c:CC(0x8ad62a)});return yy},
 {role:'Corazzato',k:10,short:'Una maschera enorme con due piedi sotto e un tamburo dietro.',lore:'È la maschera delle feste: serviva in tre per portarla, poi uno ha capito che da solo faceva più paura. Avanza ballando. Il tempo lo tiene il tamburo, la mira la bocca.',tip:'Balla piano e incassa molto: quando alza le maracas e spalanca la bocca, cambia corsia.'});
SPEC.testuggine.mv=(e,dt,vz)=>vz*(1+.35*Math.sin(e.t*12.4));

spDef(2,'torretta','spinarola','Totem litigioso',{sk:'aculeo',col:0x7a4a1a,acc:0xff3cac,boom:0xff3cac,ek:'ea',my:1.95,wy:3.3},
 (g,r)=>{const b=feMat(g),C=VRC,{B,CY,S}=fhTools(5),H=Math.PI/2;
  fePart(r,'v4_bas',g,b,a=>{CY(a,C.wk,0,.14,0,1,.28,0,0,0,'cyl6');for(let i=0;i<6;i++){const n=i*1.047+.3;S(a,C.wd,[Math.sin(n)*.35,.25,Math.cos(n)*.35],[Math.sin(n)*.72,.02,Math.cos(n)*.72],.16,'tb5');a('cn4',i%2?C.gr:C.lg,Math.sin(n+.5)*.52,.16,Math.cos(n+.5)*.52,.22,.4,.08,Math.cos(n)*.7,n+.5,0)}});
  /* tre teste: il tronco di ognuna gira per conto suo */
  const hd=(id,y,o,ex)=>fePart(r,id,g,b,a=>{const R=o.R;CY(a,o.t,0,.33,-.02,R*1.75,.62,0,0,0,'cyl6');CY(a,C.wk,0,.02,-.02,R*1.86,.06,0,0,0,'cyl6');for(let i=0;i<3;i++)B(a,i%2?C.wh:o.c3,0,.15+i*.18,-R*.86,R*.9,.06,.05);fhTools(3).G(a,0,.33,R*.78,0,0,0,()=>vrMask(a,o));ex&&ex(a)},0,y,0);
  r.h=[hd('v4_h0',.26,{R:.46,t:C.wd,k:'box',w:.92,h:.64,c:C.wl,c2:C.li,c3:C.or,m:'zig',br:.45},a=>{for(const s of[-1,1])a('dode',C.li,s*.5,.36,-.02,.2,.26,.2)}),hd('v4_h1',.92,{R:.42,t:C.wk,k:'round',w:.82,h:.64,c:C.mg,c2:C.wh,c3:C.li,m:'tongue',br:-.35,e:.23}),hd('v4_h2',1.58,{R:.4,t:C.wd,k:'tri',w:.84,h:.66,c:C.bn,c2:C.or,c3:C.mg,br:.5,cr:7,cl:.95,cc:[C.or,C.mg,C.li]},a=>{for(const s of[-1,1])for(let i=0;i<3;i++)a(vrFace([[0,-.5],[1,-.2],[1.1,.3],[0,.5]],.04,s*(.5-i*.1),.2),[C.or,C.wh,C.mg][i],s*.36,.46-i*.16,-.06,1,1,1,0,s*.35,s*(.35-i*.3))})];
  r.wings=null;r.tur=r.h[2];r.pip=fePart(r,'v4_pip',r.tur,b,a=>{CY(a,C.wd,0,0,.16,.17,.42,H,0,0,'cyl6');CY(a,C.or,0,0,.34,.22,.08,H,0,0,'cyl6');CY(a,C.nk,0,0,.385,.13,.02,H,0,0,'cyl6');CY(a,C.li,0,0,.1,.2,.05,H,0,0,'cyl6')},0,.14,.38);
  r.bar=guG(r.tur,0,.14,.7);r.ch=charge(r.bar,.05);r.mz=.85},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,9),k=Math.max(0,e.rc.x);sAim(e,dt,null);
  /* litigano: si girano a turno verso l'altro; per sparare si allineano di scatto */
  const n=Math.floor(t*.9),j=(q)=>Math.sin((n+q*3.7)*12.9898)*1.25;r.h.forEach((m,i)=>{const tg=lerp(j(i),e.yaw*(.4+i*.3),Math.min(1,c*2.5+k*2));m.rotation.y=damp(m.rotation.y,tg,c>.1?16:7,dt);
   const hop=Math.max(0,Math.sin(t*7+i*2.1))*(1-c);m.position.y=[.26,.92,1.58][i]+hop*.035*(i+1)+c*.05*(i+1)*Math.abs(Math.sin(t*30));m.rotation.z=Math.sin(t*5+i*2.4)*.05*(1-c)+h*.06*(i%2?1:-1)});
  r.pip.position.z=.38+c*.16-k*.3;r.pip.scale.setScalar(1+c*.15);r.h[2].rotation.x=-c*.1+k*.15;return yy},
 {role:'Sentinella',k:12,short:'Tre teste di legno impilate che non vanno d’accordo.',lore:'Quella in basso regge tutto e lo ripete spesso. Quella in mezzo fa le linguacce. Quella in cima ha la cerbottana, quindi ha ragione lei. Smettono di litigare solo quando vedono qualcuno da odiare insieme.',tip:'Se le tre teste si girano tutte verso di te, la cerbottana sta per soffiare un ventaglio di aculei.'});

spDef(2,'bombarda','vescicola','Mongolfiera di zucca',{sk:'bolla',col:0xff8800,acc:0xff3cac,boom:0xff8800,ek:'ea',my:-.2,wy:2.2},
 (g,r)=>{const b=feMat(g),C=VRC,{B,CY,S,G}=fhTools(7),H=Math.PI/2;r.hull=guG(g);
  /* zucca gonfia a spicchi, con la faccia dipinta */
  r.bal=fePart(r,'v5_bal',r.hull,b,a=>{for(let i=0;i<8;i++){const n=i*.785;a('sp6',i%2?C.or:C.wl,Math.sin(n)*.32,0,Math.cos(n)*.32,.82,1.12,.82,0,n,0)}CY(a,C.wk,0,.6,0,.2,.22,0,0,.2,'cyl6');for(let i=0;i<4;i++){const n=i*1.571+.4;a('cn4',C.gr,Math.sin(n)*.25,.58,Math.cos(n)*.25,.3,.42,.07,Math.cos(n)*1.2,n,0)}for(const s of[-1,1]){a('cn4',C.nk,s*.24,.16,.68,.28,.24,.1,.1,s*.35,s*.25);B(a,C.wh,s*.26,.34,.66,.3,.07,.08,-.2,s*.35,s*.4)}a('cn4',C.mg,0,.04,.76,.14,.2,.12);B(a,C.nk,0,-.2,.68,.56,.17,.1,.25);for(let i=0;i<6;i++)a('cn4',C.wh,-.22+i*.088,-.15-(i%2)*.09,.74,.09,.12,.05,i%2?.25:Math.PI+.25);a.G=1;for(const s of[-1,1])a('oct',C.ye,s*.24,.13,.73,.13,.11,.06);a.G=0},0,.78,0);
  r.bsk=guG(r.hull,0,.2,0);fePart(r,'v5_bsk',r.bsk,b,a=>{for(const s of[-1,1])for(const z of[-1,1])S(a,C.bn,[s*.3,.12,z*.3],[s*.2,-.4,z*.2],.035);CY(a,C.wd,0,-.56,0,.62,.34,0,0,0,'cyl6');CY(a,C.wl,0,-.42,0,.7,.08,0,0,0,'cyl6');CY(a,C.mg,0,-.58,0,.65,.07,0,0,0,'cyl6');for(let i=0;i<6;i++){const n=i*1.047;a('cn4',i%2?C.li:C.wh,Math.sin(n)*.31,-.78,Math.cos(n)*.31,.12,.2,.05,Math.PI,n,0)}});
  r.spi=fePart(r,'v5_spi',r.bsk,b,a=>{a('sp6',C.nk,0,0,0,.28,.36,.24);G(a,0,.18,.14,-.1,0,0,()=>vrMask(a,{k:'round',w:.42,h:.4,c:C.wh,c2:C.or,c3:C.mg,m:'grin',cr:3,cl:.8,cc:[C.li,C.mg,C.li]}))},0,-.26,.06);
  r.arm=fePart(r,'v5_arm',r.bsk,b,a=>{for(const s of[-1,1]){S(a,C.nk,[s*.14,0,0],[s*.26,.14,.14],.06,'tb5');S(a,C.nk,[s*.26,.14,.14],[s*.1,.3,.24],.055,'tb5')}},0,-.28,.06);
  r.bom=fePart(r,'v5_bom',r.arm,b,a=>{a('dode',C.lg,0,0,0,.34,.34,.34);CY(a,C.wk,0,.18,0,.09,.12,0,0,0,'tb5');a.G=1;for(const s of[-1,1])a('oct',C.li,s*.07,.03,.15,.07,.08,.05);B(a,C.li,0,-.07,.15,.13,.03,.04);a.G=0},0,.42,.26);
  r.fin=[-1,1].map(s=>fePart(r,'v5_f'+s,r.hull,b,a=>{a(fePlate([[0,-.08],[.3,-.24],[.62,-.12],[.72,.04],[.4,.14],[0,.08]].map(p=>[p[0]*s,p[1]]),.03),C.lg,0,0,0,1,1,1);a(fePlate([[.05,-.03],[.4,-.08],[.6,0],[.4,.05],[.05,.03]].map(p=>[p[0]*s,p[1]]),.045),C.li,0,.008,0,1,1,1)},s*.66,.7,-.1));
  r.bar=guG(r.hull,0,-.4,.2);r.ch=charge(r.bar,0);r.mz=.3},
 (e,dt,yy)=>{const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt);spr(e.rc,0,200,12,dt);const k=Math.max(0,e.rc.x),p=Math.sin(t*2.4);
  const q=1+.035*p+h*.06;r.bal.scale.set(q+c*.07,2-q-c*.03,q+c*.07);r.bal.rotation.z=Math.sin(t*1.3)*.07;r.bal.rotation.y=Math.sin(t*.8)*.22*(1-c);r.fin.forEach((f,i)=>f.rotation.z=(i?1:-1)*(Math.sin(t*8.5)*.5+.1));
  /* il cesto dondola in ritardo; lo spirito alza la bomba sopra la testa e poi la tira giu' */
  r.bsk.rotation.x=Math.sin(t*2.4-1)*.12-k*.35;r.bsk.rotation.z=Math.sin(t*1.9)*.14-clamp((e.vx||0)*.08,-.3,.3);r.spi.position.y=-.26+Math.abs(Math.sin(t*5))*.05+c*.1-k*.12;r.spi.rotation.y=Math.sin(t*2.2)*.3*(1-c);
  r.arm.rotation.x=.55-c*1.05+k*1.3;r.arm.position.y=r.spi.position.y-.02;r.bom.visible=k<.25;r.bom.scale.setScalar(.75+c*.55);r.bom.rotation.y=t*2;return yy+p*.12+c*.06},
 {role:'Bombardiere',k:12,short:'Zucca gonfia di gas con un cesto sotto e un lanciatore entusiasta.',lore:'La zucca si gonfia da sola con i gas della palude. Il lanciatore invece si gonfia d’orgoglio: è l’unico della tribù con un mezzo di trasporto. Non sa come si scende, ma da lassù la mira è ottima.',tip:'Quando alza la zucchetta sopra la testa sta per tirarla: esci dal cerchio, la pozza corrode.'});
SPEC.vescicola.mv=(e,dt,vz)=>vz*(1+.22*Math.sin(e.t*2.4));

/* ---- creature speciali di Persona ---- */
SPB.mantide={/* Danzalama: salta da una corsia all'altra con due machete */
 build(g,r){const b=feMat(g),C=VRC,{B,CY,S}=fhTools(3),H=Math.PI/2;r.body=guG(g);r.tr=guG(r.body,0,.62,0);
  fePart(r,'v6_bod',r.tr,b,a=>{a('sp6',C.nk,0,.16,-.04,.4,.62,.34);CY(a,C.bn,0,.36,0,.36,.06,0,0,0,'cyl6');CY(a,C.mg,0,.29,0,.38,.05,0,0,0,'cyl6');vrSkirt(a,.17,.36,8,[C.li,C.gr,C.mg],-.02,.45);for(const s of[-1,1])a('cn4',C.or,s*.22,.42,-.04,.16,.3,.1,0,0,-s*1.1)});
  r.head=fePart(r,'v6_msk',r.tr,b,a=>vrMask(a,{k:'tri',w:.62,h:.74,c:C.or,c2:C.wh,c3:C.mg,m:'zig',br:.55,cr:5,cl:1.05,cc:[C.mg,C.wh,C.mg]}),0,.62,.16);
  r.lu=[];r.ll=[];for(let i=0;i<2;i++){r.lu.push(fePart(r,'v6_lu',r.body,b,a=>{S(a,C.nk,[0,0,0],[0,.46,0],.13,'tb5');CY(a,C.or,0,.32,0,.17,.06,0,0,0,'cyl6')}));r.ll.push(fePart(r,'v6_ll',r.body,b,a=>{S(a,C.nk,[0,0,0],[0,.46,0],.1,'tb5');CY(a,C.li,0,.2,0,.14,.05,0,0,0,'cyl6');a('dode',C.nk,0,.46,.08,.16,.1,.32)}))}
  r.arms=[-1,1].map(s=>fePart(r,'v6_arm',r.tr,b,a=>{S(a,C.nk,[0,0,0],[s*0,-.12,.3],.09,'tb5');CY(a,C.li,0,-.12,.3,.14,.08,1,0,0,'cyl6')},s*.22,.34,.04));
  r.bl=[-1,1].map((s,i)=>fePart(r,'v6_bl',r.arms[i],b,a=>{S(a,C.wd,[0,-.12,0],[0,.14,0],.07,'tb5');a(vrFace([[-.35,0],[-.6,.55],[-.1,1],[.55,.75],[.4,0]],.035,.2,.82),C.bn,0,.12,0,1,1,1,0,H,0);a(vrFace([[.2,0],[.42,.72],[-.1,1],[.62,.76],[.45,0]],.045,.2,.82),C.mg,0,.12,0,1,1,1,0,H,0)},0,-.12,.32))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),air=e.hopU!=null?1:0,tl=gd(e,'tl0',e.tele?1:0,16,dt),av=gd(e,'av0',air,18,dt),m=e.m;yy+=e.jy||0;
  const p=t*9,by=.62-tl*.26+Math.abs(Math.sin(p))*.07*(1-av)-h*.06;r.tr.position.y=by;r.tr.rotation.x=.18+tl*.3-av*.2;r.tr.rotation.z=Math.sin(p)*.1*(1-av);r.tr.rotation.y=air?e.hopU*6.283*(e.hx1>e.hx0?-1:1):0;
  for(let i=0;i<2;i++){const s=i?1:-1,u=Math.sin(p+i*Math.PI),x=s*(.3+tl*.1),y=(air?.28:Math.max(0,u)*.22),z=air?-.25*s:-Math.cos(p+i*Math.PI)*.26*(1-tl)+.05;guLeg(r.lu[i],r.ll[i],s*.13,by-.02,0,x,y,z,.46,.46,s*.7,.1,1);r.ll[i].scale.y=Math.min(1.1,r.ll[i].scale.y)}
  r.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.set(-.2+Math.sin(p+i*Math.PI)*.35*(1-av)-tl*.9,s*(.45+av*1.05),0)});r.bl.forEach((q,i)=>q.rotation.x=.5+Math.sin(t*5+i*2)*.15+tl*-.5+av*.9);
  r.head.rotation.y=Math.sin(t*2.4)*.3*(1-tl);r.head.rotation.z=Math.sin(p*.5)*.12;r.head.rotation.x=-tl*.25;m.rotation.x=air?-.12:0;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.05,-.3,.3),8,dt);return yy}};
SPB.sporangio={/* Balia delle spore: galleggia seduta, con i piccoli nella cesta */
 build(g,r){const b=feMat(g),C=VRC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;r.body=guG(g);
  r.bel=fePart(r,'v7_bel',r.body,b,a=>{a('sp6',C.nk,0,-.1,0,1.12,1.02,1);for(let i=0;i<14;i++){const n=i*.62,q=.04+i*.021;CY(a,i%2?C.mg:C.wh,Math.cos(n)*q,-.12+Math.sin(n)*q,.485-q*q*.9,.075,.05,H,0,0,'cyl6')}vrSkirt(a,.44,.4,11,[C.gr,C.li,C.mg],-.22,.5);for(const s of[-1,1]){S(a,C.nk,[s*.28,-.5,.2],[s*.52,-.56,.36],.17,'tb5');S(a,C.nk,[s*.52,-.56,.36],[-s*.1,-.62,.52],.14,'tb5');CY(a,C.or,s*.2,-.6,.46,.18,.07,0,0,H,'cyl6')}});
  r.head=fePart(r,'v7_msk',r.body,b,a=>vrMask(a,{k:'round',w:.92,h:.72,c:C.mg,c2:C.wh,c3:C.li,m:'zig',br:-.22,e:.2,e3:1}),0,.42,.36);
  r.bsk=fePart(r,'v7_bsk',r.body,b,a=>{CY(a,C.wd,0,0,0,.86,.26,0,0,0,'cyl6');CY(a,C.wl,0,.13,0,.96,.08,0,0,0,'cyl6');CY(a,C.or,0,-.02,0,.9,.06,0,0,0,'cyl6');for(const s of[-1,1]){S(a,C.nk,[s*.44,-.6,.02],[s*.62,-.3,.08],.11,'tb5');S(a,C.nk,[s*.62,-.3,.08],[s*.46,.02,.02],.1,'tb5')}},0,.86,0);
  /* tre piccoli che spuntano: gli stessi che scappano quando cade */
  r.kid=[0,1,2].map(i=>fePart(r,'v7_kid',r.bsk,b,a=>{a('sp6',C.lg,0,0,0,.34,.36,.32);G(a,0,.02,.13,0,0,0,()=>vrMask(a,{k:'round',w:.28,h:.27,c:C.wh,c2:C.or,c3:C.mg,e:.3}));a('cn4',C.li,0,.24,0,.1,.2,.05,0,0,.3)},Math.sin(i*2.094)*.22,.2,Math.cos(i*2.094)*.2))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),p=Math.sin(t*2);r.bel.scale.set(1+.03*p+h*.06,1-.03*p-h*.05,1+.03*p);r.body.rotation.z=Math.sin(t*1.3)*.1;r.body.rotation.x=Math.sin(t*1.1)*.06;r.body.rotation.y=Math.sin(t*.7)*.3;
  r.head.rotation.z=Math.sin(t*2.6)*.1;r.head.rotation.x=-h*.25+Math.sin(t*2)*.05;r.head.position.y=.42+Math.sin(t*2+1)*.02;r.bsk.rotation.z=Math.sin(t*1.3+1)*.09;r.bsk.position.y=.86+h*.08;
  r.kid.forEach((k,i)=>{const u=Math.max(0,Math.sin(t*4.4+i*2.1));k.position.y=.14+u*.16+h*.2;k.rotation.y=Math.sin(t*2+i*2)*.6;k.rotation.z=Math.sin(t*5+i)*.15});
  if(!e.pv&&Math.random()<dt*4)FXG.add({x:e.x+rnd(-.6,.6),y:yy-.3,z:e.z+rnd(-.5,.5),vx:rnd(-.3,.3),vy:rnd(-.6,-.2),vz:0,life:1,s0:.09,s1:0,c:CC(Math.random()<.5?0xff3cac:0xd8ff3c),scroll:0});if(e.z>-22&&e.z<-3&&Math.random()<dt*.5)SND.bx('sporePuff',e.x,e.z);return yy+p*.12}};
SPB.sporina={/* Piccino: seme con la mascherina, corre rimbalzando */
 build(g,r){const b=feMat(g),C=VRC,{B,CY,S,G}=fhTools(3);r.body=fePart(r,'v8_bod',g,b,a=>{a('sp6',C.lg,0,0,-.02,.52,.54,.48);a('sp6',C.gr,0,-.1,-.05,.54,.4,.5);G(a,0,.03,.2,0,0,0,()=>vrMask(a,{k:'round',w:.44,h:.42,c:C.wh,c2:C.mg,c3:C.or,m:'o',e:.27,br:-.3}));for(const s of[-1,1])a('cn4',C.li,s*.07,.36,-.03,.13,.3,.05,0,0,-s*.5);S(a,C.gr,[0,.2,-.02],[0,.32,-.02],.05,'tb5')});
  r.legs=[-1,1].map(s=>fePart(r,'v8_leg',g,b,a=>{S(a,C.nk,[0,0,0],[0,-.18,.02],.06,'tb5');a('dode',C.nk,0,-.2,.05,.1,.07,.18)},s*.12,-.2,0))},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),p=Math.sin(t*13);r.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*p*.95);r.body.rotation.z=p*.16;r.body.rotation.x=.12-h*.5;const q=1+.09*Math.sin(t*26);r.body.scale.set(2-q,q,2-q);e.m.rotation.z=damp(e.m.rotation.z,clamp(-e.vx*.08,-.4,.4),8,dt);return yy-.22+Math.abs(p)*.16}};
SPB.carnivora={/* Maschera carnivora: due meta' di volto che si aprono di lato su una bocca */
 build(g,r){const b=feMat(g),C=VRC,{B,CY,S,G}=fhTools(3),H=Math.PI/2;
  fePart(r,'v9_bas',g,b,a=>{for(let i=0;i<7;i++){const n=i*.898;G(a,Math.sin(n)*.2,.1,Math.cos(n)*.2,-.28,n,0,()=>{a(fePlate([[-.08,0],[-.24,.3],[-.14,.62],[0,.82],[.14,.62],[.24,.3],[.08,0]],.04),i%2?C.gr:C.dg,0,0,0,1,1,1);a(fePlate([[-.03,.05],[0,.72],[.03,.05]],.055),C.li,0,.008,0,1,1,1)})}CY(a,C.wk,0,.1,0,.5,.2,0,0,0,'cyl6')});
  r.stm=[];for(let i=0;i<4;i++)r.stm.push(fePart(r,'v9_stm',g,b,a=>{CY(a,C.gr,0,.17,0,.2,.38,0,0,0,'cyl6');CY(a,C.lg,0,.02,0,.25,.07,0,0,0,'cyl6');a('cn4',C.wh,.12,.2,0,.07,.2,.07,0,0,-1.1);a('cn4',C.wh,-.12,.28,0,.07,.2,.07,0,0,1.1)}));
  r.tur=guG(g);r.th=fePart(r,'v9_thr',r.tur,b,a=>{a('sp6',C.dg,0,0,-.18,.86,.92,.6);CY(a,0x5a0a30,0,0,.02,.72,.1,H,0,0,'cyl6');for(let i=0;i<10;i++){const n=i*.628;a('cn4',C.wh,Math.cos(n)*.3,Math.sin(n)*.32,.14,.1,.26,.1,H-.3*Math.sin(n),0,.3*Math.cos(n))}for(let i=0;i<7;i++){const n=i*.52-.0+.0;a('cn4',i%2?C.mg:C.or,Math.cos(n)*.42,Math.sin(n)*.42+.06,-.2,.24,.5,.06,0,0,n-H)}a.G=1;a('sp6',C.mg,0,-.02,.08,.34,.36,.2);a('sp6',C.ye,0,-.02,.17,.14,.16,.1);a.G=0});
  r.hf=[-1,1].map(s=>fePart(r,'v9_h'+s,r.tur,b,a=>{/* mezza maschera: cardine sul bordo esterno */const w=.46,h=1.02;const P=[[0,.52],[.5,.48],[1,.22],[.94,-.12],[.55,-.42],[0,-.54]].map(p=>[(p[0]-1)*s,p[1]]);a(vrFace(P,.1,w*1.05,h*1.05),C.wk,0,0,-.04,1,1,1);a(vrFace(P,.1,w,h),C.bn,0,0,.02,1,1,1);const x=q=>(q-1)*w*s;B(a,C.mg,x(.5),.3,.1,.34,.08,.07,0,0,s*.42);CY(a,C.or,x(.5),.12,.07,.27,.05,H,0,0,'cyl6');CY(a,C.nk,x(.5),.12,.085,.2,.05,H,0,0,'cyl6');for(let i=0;i<3;i++)B(a,i%2?C.or:C.mg,x(.72-i*.08),-.06-i*.09,.08,.13,.045,.03,0,0,s*.35);for(let i=0;i<4;i++)a('cn4',C.wh,x(.0)+s*.035,-.12-i*.1,.06,.09,.13,.06,0,0,s*H);B(a,C.li,x(.1),.4,.08,.07,.16,.03);a.G=1;a('oct',C.ye,x(.5),.12,.115,.12,.12,.05);a.G=0},s*.46,0,.12));
  r.bar=guG(r.tur,0,0,.4);r.ch=charge(r.bar,.05);r.mz=.45},
 an(e,dt,yy){const r=e.r,t=e.t,h=feHit(e,dt),c=feChg(e,dt,10);const tg=Math.atan2(R.x-e.x,-e.z);e.yaw=damp(e.yaw,clamp(tg,-.8,.8),5,dt);spr(e.rc,0,260,14,dt);const k=Math.max(0,e.rc.x);
  const hx=Math.sin(t*1.6)*.12,hy=1.28+Math.sin(t*2.1)*.05-c*.1,hz=.12+Math.sin(t*1.2)*.05-c*.32+k*.42;r.tur.position.set(hx,hy,hz);r.tur.rotation.set(-c*.22+k*.25-h*.2,e.yaw,Math.sin(t*1.6)*.1);guRope(r.stm,0,.12,0,-hx*1.5,.75,-.32,hx,hy-.05,hz-.3,.36,.05,t);
  /* a riposo le due meta' combaciano e sbirciano; per sputare si spalancano */
  const o=.05+Math.max(0,Math.sin(t*1.7))*.1+c*1.25+Math.min(1.5,k*1.9);r.hf[0].rotation.y=-Math.min(1.9,o);r.hf[1].rotation.y=Math.min(1.9,o);r.th.scale.setScalar(1+c*.12+Math.sin(t*22)*.03*c);return yy}};
Object.assign(BXI.mantide,{name:'Danzalama',short:'Spirito con due machete che balla da una corsia all’altra.',lore:'La sua danza ha solo due passi: uno verso di te e uno dove stavi per andare. La tribù la applaude da lontano, con prudenza.',tip:'Si accuccia prima di saltare: il cerchio a terra dice dove atterra.'});
Object.assign(BXI.sporangio,{name:'Balia delle spore',short:'Vecchia maschera a tre occhi che porta i piccoli in una cesta.',lore:'Con due occhi guarda la strada, con il terzo i bambini. Se cade, i piccoli scappano in tutte le direzioni: cioè verso di te.',tip:'Abbattila lontano: i tre piccoli che libera ti cercheranno.'});
Object.assign(BXI.sporina,{name:'Piccino',short:'Seme appena nato con una mascherina troppo grande.',lore:'Non ha ancora un nome né un motivo per odiarti. Corre verso la cosa più calda che trova, e la abbraccia. Fortissimo.',tip:'Bastano colpi rapidi e ravvicinati.'});
Object.assign(BXI.carnivora,{name:'Maschera carnivora',short:'Pianta che indossa un volto dipinto e lo apre a metà.',lore:'Ha capito che nessuno si avvicina a una pianta coi denti, ma tutti si avvicinano a una faccia. Cade dalle chiome, mette radici e aspetta sorridendo.',tip:'Quando il volto si spacca in due sputa tre getti: passa negli spazi.'});
for(const k of['v1_rot','v1_leg','v1_spr','v2_jaw','v3_leg','v4_pip','v5_arm','v5_bom','v5_spi','v6_lu','v6_ll','v6_arm','v7_kid','v8_leg','v9_stm'])FENS[k]=1;
