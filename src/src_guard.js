//@@DATA
/* GUARDIANI DELLA STRADA (3.7.0, richiesta utente: 3 mosse uniche a testa, disegno rifatto, animazioni dedicate, un po' piu' di vita). mini2b = figlie del Rovo, mini4b = copie di Trino */
{const F=[[0x7a3416,0xffb000],[0x3f7ae0,0xff6ec7],[0x3c9a2a,0xff3cac],[0x3a2e30,0xff6a00],[0x7a3ac8,0xd8fff0]];
F.forEach(([c,a],i)=>{ENEMY['mini'+i]={hp:700,spd:0,r:i===3?1.8:i===2?1.6:1.45,y:0,xp:12,coin:[10,14],dmg:16,col:c,acc:a,cus:1,boss:1,mid:1,fo:1,boom:a,my:2.4}});
ENEMY.mini2b={hp:200,spd:0,r:1.05,y:0,xp:4,coin:[2,4],dmg:14,col:0x3c9a2a,acc:0xff3cac,cus:1,boss:1,mid:1,fo:1,boom:0xff3cac,my:1.7};
ENEMY.mini4b={hp:56,spd:0,r:1.2,y:0,xp:1,coin:[1,2],dmg:14,col:0x7a3ac8,acc:0xff7ae0,cus:1,fo:1,boom:0xff7ae0,my:2.4}}
FON.mini=[['Magnete','The Magnet','Ti tira verso il cerchio rosso, chiude i rottami ai lati e ti calpesta: il posto libero è sempre fuori dal rosso.','It pulls you toward the red circle, slams scrap from both sides and stomps: the safe spot is always outside the red.'],
 ['Il Vetraio','The Glassmaker','Le bolle cadono nel cerchio, la vetrata ha una lastra mancante, i due raggi lasciano un varco: seguilo.','Bubbles land in the circle, the stained glass is missing one pane, the two beams leave a gap: follow it.'],
 ['Rovo Matrigno','Stepmother Bramble','Le radici ti cercano sottoterra: spostati all’ultimo. A metà vita si divide in due.','Its roots hunt you underground: move at the last moment. At half health it splits in two.'],
 ['Il Fucinatore','The Smith','Martella una corsia dopo l’altra, trascina l’incudine e soffia fuoco: prima al centro, poi ai lati, o viceversa.','It hammers lane after lane, drags its anvil and breathes fire: first the middle, then the sides, or the other way round.'],
 ['Trino','Trine','Solo uno dei tre è vero: ha il cuore bianco che pulsa. Rompi le copie e avrà meno sguardi.','Only one of the three is real: its white heart pulses. Break the copies and it has fewer eyes on you.']];
//@@CODE
/* ================= GUARDIANI DELLA STRADA =================
 Ogni parte mobile e' una geometria a colori per vertice (fePart, come gli insetti di Robigo): pochi disegni anche con tre Trini in scena.
 GUB[pl] = costruzione, GUM[pl] = le tre mosse (stesso schema di FOM: e.mp fase, e.mt tempo, ritorna vero alla fine), GUA[pl] = animazione.
 Collisione esatta: solo cio' che fz* disegna in rosso colpisce. Arti a due ossa con guLeg, tentacoli e collo con guRope. */
const GU={th:[],cr:null},guU=new THREE.Vector3(0,1,0),guD=new THREE.Vector3(),HPI=Math.PI/2;
/* parte lunga L costruita lungo +y: la stende da A a B */
function guSeg(m,ax,ay,az,bx,by,bz,L){guD.set(bx-ax,by-ay,bz-az);const l=guD.length()||1e-4;m.position.set(ax,ay,az);guD.multiplyScalar(1/l);m.quaternion.setFromUnitVectors(guU,guD);m.scale.y=l/L}
/* due ossa a,b dal punto h al punto f, ginocchio verso p */
function guLeg(a,b,hx,hy,hz,fx,fy,fz,l1,l2,px,py,pz){const dx=fx-hx,dy=fy-hy,dz=fz-hz,d=Math.hypot(dx,dy,dz)||1e-4,m=Math.min(d,(l1+l2)*.995),c=(l1*l1-l2*l2+m*m)/(2*m),h=Math.sqrt(Math.max(0,l1*l1-c*c)),ux=dx/d,uy=dy/d,uz=dz/d,k=px*ux+py*uy+pz*uz,qx=px-k*ux,qy=py-k*uy,qz=pz-k*uz,q=Math.hypot(qx,qy,qz)||1,kx=hx+ux*c+qx/q*h,ky=hy+uy*c+qy/q*h,kz=hz+uz*c+qz/q*h;guSeg(a,hx,hy,hz,kx,ky,kz,l1);guSeg(b,kx,ky,kz,fx,fy,fz,l2)}
/* catena di pezzi lungo una curva A -> C -> B, con un'onda wv */
function guRope(Q,ax,ay,az,cx,cy,cz,bx,by,bz,L,wv,t){let x=ax,y=ay,z=az;const n=Q.length;for(let i=0;i<n;i++){const u=(i+1)/n,v=1-u,s=wv?Math.sin(t*4-i*.9)*wv*Math.sin(u*Math.PI):0,X=v*v*ax+2*v*u*cx+u*u*bx+s,Y=v*v*ay+2*v*u*cy+u*u*by+s*.6,Z=v*v*az+2*v*u*cz+u*u*bz;guSeg(Q[i],x,y,z,X,Y,Z,L);x=X;y=Y;z=Z}}
const gd=(e,k,v,l,dt)=>e[k]=damp(e[k]||0,v,l,dt);
const guG=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
/* oggetti lanciati o che escono dal suolo: geometria unica, presi dal pool */
const GUO={};function guObj(k){return get('gu_'+k,()=>{const g=new THREE.Group(),r={};if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});feGeo();const geo=fhGeometry('gu_'+k,GUO[k]),m=new THREE.Mesh(geo,FHB.mat);m.castShadow=true;g.add(m);if(geo.userData.glow)g.add(new THREE.Mesh(geo.userData.glow,FE.gm));return g})}
const guPut=(k,m)=>{m.scale.setScalar(1);m.rotation.set(0,0,0);put('gu_'+k,m)};
/* pezzi propri del guardiano (pareti, vetrate, incudine): e.ob, liberati a fine mossa o alla morte */
const guOwn=(e,k)=>{const m=guObj(k);(e.ob||(e.ob=[])).push({k,m});return m};
function guFree(e){if(e.ob)for(const o of e.ob)guPut(o.k,o.m);e.ob=null;e.jw=e.pn=e.av=e.lk=null}
const guT=e=>foTT()*(e.rage?.9:1);

/* ---------- costruzioni ---------- */
const GUC={ic:0xdff6ff,cy:0x9ff3ff,bl:0x3f7ae0,dp:0x1f3f7a,ir:0x232c44,pk:0xff6ec7,lv:0x7a5cff,ht:0xffa03a,gr:0x3c9a2a,dg:0x24401c,wd:0x4a3020,mg:0xff3cac,lp:0xffb0e0,ye:0xd8ff3c,wh:0xf4f0ea,ba:0x5e4a4c,bk:0x1c1416,st:0x7a7270,lt:0x6a3a1a,hot:0xff6a00,am:0xffb000,su:0xfff07a,vi:0x3a1a6a,pu:0x7a3ac8,cr:0x8a1420,bn:0xf4ece4,mi:0xd8fff0,pi:0xff7ae0,nk:0x0a060e};
function guGeo(){feGeo();if(GEO.htor)return;for(const k of['0jaw','0orb','0cab','0ll','1brd','1al','1pip','2pi','2ar','2bl','2ll','2nk','3dr-1','3dr1','3ll','4f0','4f1','4f2','4h0','4h1','4hn-1','4hn1'])FENS[k]=1;/* pezzi piccoli senza ombra propria */GEO.htor=new THREE.TorusGeometry(.5,.17,6,10,Math.PI);GEO.ic1=new THREE.IcosahedronGeometry(.5,1)}
/* rottame pressato: il blocco che il Magnete lancia */
GUO.wreck=a=>{const {B,CY}=fhTools(5),C=FEC;B(a,0x4f6f78,0,0,0,1.5,.95,1.25);B(a,C.ru,.1,.42,.05,1.3,.3,1.05,.08,.2,.05);B(a,C.am,-.45,-.1,.3,.7,.6,.8,.2,.1,.3);B(a,C.ox,.5,-.25,-.2,.75,.55,.95,0,.3,-.2);for(const [x,y,z,r] of[[-.6,.3,.5,.4],[.62,-.1,.5,1.1]])CY(a,C.bk,x,y,z,.55,.22,HPI,r,0);B(a,C.wh,.2,.1,.64,.5,.2,.04);B(a,C.bk,-.1,.5,.4,.8,.18,.3,.3,.3,0)};
/* parete di rottami che si chiude di lato (faccia verso +x) */
GUO.jaw=a=>{const {B,CY,rr}=fhTools(21),C=FEC,K=[C.ox,0x34464c,C.dk,C.ox,C.gy,C.dk];for(let i=0;i<12;i++){const x=-.45-Math.floor(i/2)*1.05,y=.33+(i%2)*.6;B(a,K[(i*5)%6],x+rr()*.2,y,(rr()-.5)*.3,1.15,.68,1.5+rr()*.3,rr()*.16-.08,rr()*.3-.15,rr()*.2-.1)}for(let i=0;i<5;i++)CY(a,C.bk,-.1-i*.9,.36+(i%2)*.5,.85,.62,.24,HPI,rr(),0);for(let i=0;i<5;i++)B(a,C.am,.12,.2+i*.22,(i%2-.5)*.7,.3,.1,.2,0,rr(),.2)};
/* bolla di vetro incandescente */
GUO.bub=a=>{a.G=1;a('ic1',GUC.pk,0,0,0,1.5,1.5,1.5);a('sp6',GUC.ht,0,-.16,0,1.44,1.3,1.44);a('sp6',GUC.wh,.34,.38,.42,.34,.42,.2,0,0,.6);a('sp6',GUC.wh,-.3,-.3,.6,.16,.16,.1);a.G=0;a('cyl6',GUC.ir,0,.82,0,.3,.2,.3)};
/* lastra della vetrata: alta 6, larga quanto una corsia, piombo e vetri colorati */
GUO.pane=a=>{const {B,rr}=fhTools(33),K=[GUC.bl,GUC.ic,GUC.pk,GUC.lv,GUC.cy,GUC.dp];for(let j=0;j<8;j++)for(let i=0;i<2;i++)B(a,K[(j*3+i*2+(j>>1))%6],-.36+i*.72,.45+j*.7,0,.66,.62,.1,0,0,(rr()-.5)*.12);for(let j=0;j<9;j++)B(a,GUC.ir,0,.1+j*.7,0,1.54,.09,.18);for(const s of[-1,0,1])B(a,GUC.ir,s*.74,2.9,0,.09,5.7,.18);a('oct',GUC.ic,0,6.05,0,.9,1.1,.3);for(const s of[-1,1])a('oct',GUC.cy,s*.5,5.85,0,.4,.8,.24)};
/* spina di radice */
GUO.spk=a=>{a('cn4',GUC.wd,0,.8,0,.62,2,.62);a('cn4',GUC.dg,.3,.45,.1,.4,1.3,.4,.2,0,-.35);a('cn4',GUC.dg,-.3,.4,-.1,.4,1.2,.4,-.2,0,.4);a('cn4',GUC.mg,0,1.6,0,.24,.6,.24)};
/* incudine e maglia della catena */
GUO.anvil=a=>{const {B}=fhTools(3),C=GUC;B(a,C.st,0,.98,0,1.7,.42,.9);a('cone',C.st,1.15,1,0,.5,.9,.5,0,0,-HPI);B(a,C.bk,0,.6,0,.8,.5,.6);B(a,C.ba,0,.2,0,1.35,.4,1);B(a,C.st,-.95,1.05,0,.35,.26,.7);a.G=1;B(a,C.hot,0,1.2,0,1.3,.05,.5);B(a,C.am,0,.42,.51,1,.07,.03);a.G=0};
GUO.link=a=>{const {B}=fhTools(3);for(const s of[-1,1])B(a,GUC.st,s*.11,0,0,.09,.09,.5);for(const s of[-1,1])B(a,GUC.st,0,0,s*.24,.3,.09,.09)};

const GUB=[
(g,r,b)=>{/* MAGNETE: granchio-gru di miniera, cabina a teschio e braccio col magnete */const C=FEC,{B,CY,S}=fhTools(11),RD=0xc42818;const B0=r.body=guG(g);r.tr=guG(B0,0,1.95,0);
 fePart(r,'0hull',r.tr,b,a=>{B(a,C.dk,0,0,0,2.4,.5,1.8);a('cyl6',C.ru,0,.12,0,3,.42,2.2,0,HPI/3,0);B(a,C.ox,0,.36,-.3,2.2,.34,1.4);B(a,C.ru,0,.66,-.85,1.6,.75,.75);for(let i=0;i<5;i++)B(a,C.bk,-.56+i*.28,.7,-1.25,.14,.52,.08);for(const s of[-1,1]){S(a,C.gy,[s*.5,.9,-.95],[s*.72,1.75,-1.3],.2,'tb5');S(a,C.bk,[s*.71,1.68,-1.27],[s*.74,1.98,-1.36],.28,'tb5');for(const z of[.75,-.75])CY(a,C.gy,s*1.3,.02,z,.62,.42,0,0,HPI,'cyl6')}
  for(let i=0;i<7;i++)B(a,i%2?C.bk:C.am,-1.02+i*.34,-.08,.98,.34,.36,.14);B(a,C.gy,0,-.34,.6,1.6,.16,.7);a.G=1;for(let i=0;i<3;i++)B(a,C.hot,0,.5+i*.17,-1.27,.9,.05,.05);a.G=0});
 r.head=fePart(r,'0head',r.tr,b,a=>{a('cyl6',C.am,0,.45,0,1.45,.95,1.25,0,HPI/3,0);B(a,C.dk,0,.98,-.08,1.25,.16,1.1);B(a,C.ru,0,.88,.36,1.45,.18,.6,.3);for(const s of[-1,1]){B(a,C.bk,s*.33,.48,.55,.48,.44,.14,0,s*.22);S(a,C.gy,[s*.6,.95,-.1],[s*.95,1.5,-.3],.06);B(a,C.rl,s*.72,.4,.1,.12,.5,.6)}B(a,C.bk,0,.18,.64,.16,.2,.08);B(a,C.dk,0,.02,.5,1,.14,.5);a.G=1;for(const s of[-1,1]){a('sp6',C.red,s*.33,.46,.63,.25,.2,.1);a('sp6',C.am,s*.96,1.53,-.3,.16,.16,.16)}a.G=0},0,.42,.72);
 r.jaw=fePart(r,'0jaw',r.head,b,a=>{B(a,C.dk,0,-.12,.3,1,.2,.62);for(let i=0;i<5;i++)a('cn4',C.wh,-.36+i*.18,.06,.56,.15,.28,.12);for(const s of[-1,1])S(a,C.gy,[s*.5,-.05,0],[s*.5,-.12,.5],.09)},0,0,.12);
 r.boom=fePart(r,'0boom',r.tr,b,a=>{for(const s of[-1,1])S(a,C.am,[s*.34,0,0],[s*.13,3.1,0],.14);S(a,C.am,[0,0,-.36],[0,3.1,-.1],.12);for(let i=0;i<5;i++){const y=.3+i*.6,w=.32-i*.045;S(a,C.dk,[-w,y,0],[w,y+.4,0],.08);S(a,C.dk,[w,y,0],[0,y+.4,-.28+i*.04],.07)}B(a,C.ru,0,.1,-.1,.95,.4,.6);CY(a,C.gy,0,3.1,0,.46,.26,0,0,HPI,'cyl6')},0,.7,-.45);
 r.cab=fePart(r,'0cab',B0,b,a=>{CY(a,C.bk,0,.5,0,.09,1,0,0,0,'tb5')});
 r.mag=guG(B0);fePart(r,'0mag',r.mag,b,a=>{a('htor',RD,0,0,0,1.55,1.5,1.7);CY(a,C.gy,0,.78,0,.5,.3,0,0,0,'cyl6');for(const s of[-1,1]){B(a,RD,s*.775,-.22,0,.5,.5,.52);B(a,C.wh,s*.775,-.62,0,.54,.36,.56)}B(a,C.am,0,.52,.24,.4,.14,.1)});
 r.orb=fePart(r,'0orb',r.mag,b,a=>{const K=[C.gy,0x4f6f78,C.am,C.ru,C.wh,C.gy,C.rl];for(let i=0;i<7;i++){const n=i*.9;(i%3?B(a,K[i],Math.cos(n)*1.5,Math.sin(n*2)*.35,Math.sin(n)*1.5,.3,.16,.24,n,n,0):CY(a,K[i],Math.cos(n)*1.5,Math.sin(n*2)*.35,Math.sin(n)*1.5,.34,.12,n,0,n,'cyl6'))}},0,-.3,0);
 r.load=new THREE.Mesh(fhGeometry('gu_wreck',GUO.wreck),b);r.load.position.y=-1.3;r.mag.add(r.load);r.pt.push(r.load);
 r.lu=[];r.ll=[];r.ft=[];for(let i=0;i<4;i++){r.lu.push(fePart(r,'0lu',B0,b,a=>{B(a,C.ru,0,.75,0,.44,1.35,.4);B(a,C.am,0,.75,.21,.24,.9,.04);S(a,C.gy,[.3,.1,0],[.24,1.3,0],.1,'tb5');CY(a,C.dk,0,1.5,0,.5,.5,HPI,0,0,'cyl6')}));r.ll.push(fePart(r,'0ll',B0,b,a=>{B(a,C.dk,0,.85,0,.34,1.6,.3);B(a,C.rl,0,.5,.14,.42,.7,.12);B(a,C.gy,0,1.5,0,.26,.5,.24)}));r.ft.push(fePart(r,'0ft',B0,b,a=>{a('cyl6',C.gy,0,.14,0,1,.26,1);a('cyl6',C.dk,0,.34,0,.6,.24,.6);for(let k=0;k<4;k++){const n=k*HPI+.78;a('cn4',C.wh,Math.sin(n)*.56,.1,Math.cos(n)*.56,.22,.42,.2,HPI,-n*0,0)}}))}},
(g,r,b)=>{/* VETRAIO: maestro altissimo vestito di vetrate, barba di ghiaccioli, canna da soffio con la bolla incandescente */const C=GUC,{B,CY,S,G}=fhTools(17),B0=r.body=guG(g);r.tr=guG(B0,0,.2,0);r.rb=[];
 const pn=(w,h)=>fePlate([[-w*.3,0],[-w*.5,h*.45],[-w*.42,h*.8],[0,h],[w*.42,h*.8],[w*.5,h*.45],[w*.3,0]],.07);
 const tier=(k,R,h,y,n,tl)=>{const q=fePart(r,'1rb'+k,r.tr,b,a=>{const K=[[C.dp,C.bl,C.dp,C.lv],[C.bl,C.cy,C.bl,C.pk],[C.ic,C.pk,C.ic,C.cy]][k],w=7.4*R/n;for(let i=0;i<n;i++){const an=(i+(k%2)*.5)/n*6.283;G(a,Math.sin(an)*R*.72,0,Math.cos(an)*R*.72,-tl-(i%2)*.06,an,0,()=>{a(pn(w*1.12,h*1.06),C.ir,0,0,-.04,1,1,1,HPI);a(pn(w*.92,h),K[i%4],0,-.04,.05,1,1,1,HPI);B(a,C.ir,0,-h*.45,.07,w*.96,.05,.05);B(a,C.ir,0,-h*.45,.07,.05,h*.8,.05)})}a('cyl6',C.ir,0,0,0,R*1.5,.18,R*1.5)},0,y,0);r.rb.push(q)};
 tier(0,1.05,1.55,1.55,8,.2);tier(1,.85,1.2,2.1,7,.34);tier(2,.62,.8,2.55,7,.5);
 r.to=guG(r.tr,0,2.5,0);fePart(r,'1tor',r.to,b,a=>{a('tp6',C.dp,0,.42,0,1.35,1.05,1,Math.PI);B(a,C.ir,0,.25,.42,.7,.9,.1);B(a,C.cy,0,.62,.48,.5,.08,.06);for(let i=0;i<9;i++){const n=(i-4)*.42;a('cn4',i%2?C.ic:C.cy,Math.sin(n)*.85,1.02+Math.cos(n)*.1,-.15+Math.cos(n)*.12,.26,.9-Math.abs(i-4)*.06,.2,-.3,0,-n*.75)}a('cyl6',C.ir,0,.45,-.65,.8,1,.55);a.G=1;for(let i=0;i<3;i++)B(a,C.ht,0,.2+i*.24,-.94,.5,.1,.06);a.G=0;for(const s of[-1,1])a('dode',C.bl,s*.72,.86,0,.62,.5,.6)});
 r.head=fePart(r,'1hed',r.to,b,a=>{a('tp6',C.ic,0,.1,0,.8,1,.72,Math.PI);B(a,C.ir,0,.3,.24,.86,.16,.4);for(const s of[-1,1])CY(a,C.ir,s*.21,.3,.42,.36,.18,HPI,0,0,'cyl6');a('cn4',C.cy,0,.06,.48,.2,.44,.22,.3);B(a,C.dp,0,.62,0,.9,.2,.82);for(let i=0;i<5;i++){const n=(i-2)*.36;a('oct',[C.lv,C.bl,C.ic,C.bl,C.lv][i],Math.sin(n)*.5,1.08-Math.abs(i-2)*.13,-.02,.3,1.25-Math.abs(i-2)*.28,.26,0,0,-n*.8)}a.G=1;for(const s of[-1,1])CY(a,C.ht,s*.21,.3,.52,.25,.04,HPI,0,0,'cyl6');a.G=0},0,1.3,.2);
 r.brd=fePart(r,'1brd',r.head,b,a=>{for(let i=0;i<7;i++){const n=(i-3)*.12;a('cn4',i%2?C.cy:C.ic,n,-.42+Math.abs(i-3)*.09,.1-Math.abs(i-3)*.03,.17,1-Math.abs(i-3)*.16,.15,Math.PI)}},0,-.16,.24);
 r.au=[];r.al=[];for(let i=0;i<2;i++){r.au.push(fePart(r,'1au',r.to,b,a=>{a('tp6',C.dp,0,.42,0,.5,.95,.46);B(a,C.pk,0,.75,0,.46,.1,.46);B(a,C.ic,0,.2,.2,.3,.4,.08)}));r.al.push(fePart(r,'1al',r.to,b,a=>{a('tp6',C.bl,0,.38,0,.36,.8,.34);B(a,C.ir,0,.86,0,.4,.36,.4);B(a,C.ir,.2,.86,.1,.14,.24,.16)}))}
 r.pip=guG(r.to,0,1.2,.6);fePart(r,'1pip',r.pip,b,a=>{CY(a,C.ir,0,1.15,0,.15,2.3,0,0,0,'cyl6');CY(a,C.st,0,.1,0,.24,.24,0,0,0,'cyl6');CY(a,C.lt,0,.7,0,.22,.5,0,0,0,'cyl6');CY(a,C.lt,0,1.5,0,.2,.3,0,0,0,'cyl6');a.G=1;CY(a,C.ht,0,2.24,0,.24,.2,0,0,0,'cyl6');a.G=0});
 r.bub=fePart(r,'1bub',r.pip,b,a=>GUO.bub(a),0,2.9,0)},
(g,r,b)=>{/* ROVO MATRIGNO: bulbo di radici che cammina, collo di liane, fiore carnivoro a due corone di petali, due fruste */const C=GUC,{B,CY,S}=fhTools(27),B0=r.body=guG(g);r.tr=guG(B0,0,1.2,-.2);
 fePart(r,'2bul',r.tr,b,a=>{a('dode',C.dg,0,.1,0,2,1.6,1.8);a('dode',C.wd,0,-.35,.1,1.5,.9,1.4);for(let k=0;k<4;k++){let p=null;for(let i=0;i<=8;i++){const n=i*.5+k*1.6,q=[Math.cos(n)*1.05,-.5+i*.17+Math.sin(k+i)*.1,Math.sin(n)*.98];if(p)S(a,k%2?C.gr:C.wd,p,q,.2-.01*i,'tb5');if(i%2)a('cn4',C.wh,q[0]*1.14,q[1]+.05,q[2]*1.14,.13,.4,.13,Math.sin(n)*1.2,0,-Math.cos(n)*1.2);p=q}}for(const [x,y,z,s] of[[-.75,.75,-.5,.6],[.7,.85,-.45,.7],[0,1,-.85,.55]]){a('oct',C.mg,x,y,z,s,s*1.2,s);a('cn4',C.gr,x,y-.25,z,s*1.1,s*.7,s*1.1)}a.G=1;for(const [x,y,z] of[[-.75,1.15,-.5],[.7,1.32,-.45],[0,1.36,-.85]])a('oct',C.ye,x,y,z,.18,.26,.18);a.G=0});
 r.lu=[];r.ll=[];for(let i=0;i<6;i++){r.lu.push(fePart(r,'2lu',B0,b,a=>{S(a,C.wd,[0,0,0],[0,1,0],.32,'tb5');S(a,C.gr,[.12,.05,.08],[-.1,1,.1],.14,'tb5');a('cn4',C.wh,.2,.55,0,.12,.36,.12,0,0,-1.1)}));r.ll.push(fePart(r,'2ll',B0,b,a=>{a('cn4',C.wd,0,.62,0,.34,1.3,.34,Math.PI);a('cn4',C.dg,.12,.35,0,.14,.4,.14,0,0,-1);a('cn4',C.dg,-.12,.6,0,.13,.36,.13,0,0,1)}))}
 r.nk=[];for(let i=0;i<5;i++)r.nk.push(fePart(r,'2nk',B0,b,a=>{CY(a,C.gr,0,.25,0,.44,.56,0,0,0,'cyl6');CY(a,C.dg,0,.02,0,.54,.14,0,0,0,'cyl6');for(const s of[-1,1])a('cn4',C.wh,s*.28,.25,-.05,.12,.36,.12,0,0,-s*1.2)}));
 r.head=guG(B0);fePart(r,'2hed',r.head,b,a=>{a('sp6',C.dg,0,0,-.12,1.25,1.25,.9);for(let i=0;i<6;i++){const n=i*1.047;a('cn4',C.gr,Math.cos(n)*.5,Math.sin(n)*.5,-.34,.3,.9,.12,0,0,n+HPI)}CY(a,0x4a0a30,0,0,.26,1.05,.16,HPI,0,0,'cyl6');for(let i=0;i<10;i++){const n=i*.628;a('cn4',C.wh,Math.cos(n)*.4,Math.sin(n)*.4,.42,.13,.36,.13,HPI-.35*Math.sin(n),0,.35*Math.cos(n))}a.G=1;a('sp6',C.ye,0,0,.34,.42,.42,.26);a('sp6',C.su,0,0,.44,.18,.18,.14);a.G=0});
 r.pet=[];for(let i=0;i<13;i++){const o=i<7,n=o?i/7*6.283:(i-7)/6*6.283+.5,q=guG(r.head),h=guG(q,0,o?.52:.44,o?-.02:.12);q.rotation.z=n;fePart(r,o?'2po':'2pi',h,b,a=>{const w=o?1:.72,L=o?1.5:1;a(fePlate([[-.18*w,0],[-.42*w,L*.38],[-.34*w,L*.72],[0,L],[.34*w,L*.72],[.42*w,L*.38],[.18*w,0]],.09),o?C.mg:C.lp,0,0,0,1,1,1);a.G=1;a(fePlate([[-.07*w,.05],[-.12*w,L*.5],[0,L*.8],[.12*w,L*.5],[.07*w,.05]],.05),o?0xc87aa8:0xa82878,0,-.105,0,1,1,1);if(o)a(fePlate([[-.12,.1],[-.36,.57],[-.28,1.05],[0,1.4],[.28,1.05],[.36,.57],[.12,.1]],.01),0xa82878,0,-.095,0,1,1,1);a.G=0;if(o){a('cn4',C.wh,0,-.03,L*.96,.14,.3,.1,HPI);for(const s of[-1,1])a('cn4',C.dg,s*.36*w,-.02,L*.55,.1,.26,.08,HPI,0,s*.6)}});h.userData.o=o?1:0;r.pet.push(h)}
 r.arm=[0,1].map(()=>{const L=[];for(let i=0;i<7;i++)L.push(fePart(r,'2ar',B0,b,a=>{CY(a,C.gr,0,.25,0,.3,.56,0,0,0,'cyl6');CY(a,C.dg,0,.02,0,.36,.1,0,0,0,'cyl6');a('cn4',C.wh,0,.28,.2,.1,.32,.1,1.1);a('cn4',C.mg,.18,.3,0,.09,.26,.09,0,0,-1.1)}));return L});
 r.bld=[0,1].map(()=>fePart(r,'2bl',B0,b,a=>{a('cn4',C.gr,0,.45,0,.5,1.2,.16);a('cn4',C.mg,0,.62,0,.28,1.1,.2);for(const s of[-1,1])a('cn4',C.wh,s*.26,.2,0,.12,.4,.12,0,0,-s*1)}))},
(g,r,b)=>{/* FUCINATORE: gigante di basalto curvo, fornace nel petto con gli sportelli, un occhio solo, martello e incudine incatenata */const C=GUC,{B,CY,S,G}=fhTools(37),B0=r.body=guG(g);r.tr=guG(B0,0,1.55,0);
 fePart(r,'3pel',r.tr,b,a=>{B(a,C.ba,0,-.1,0,1.5,.6,1.05);B(a,C.lt,0,-.35,.5,1,.9,.12);for(let i=0;i<7;i++)B(a,C.st,-.72+i*.24,.12,.56,.17,.22,.1,0,0,i%2?.5:-.5);a.G=1;B(a,C.am,0,.12,.62,.3,.26,.06);a.G=0});
 r.to=guG(r.tr,0,.15,0);fePart(r,'3tor',r.to,b,a=>{a('dode',C.ba,0,1,-.15,2.9,2,1.8);a('dode',C.bk,0,1.55,-.55,2.3,1.3,1.4);for(const s of[-1,1]){a('dode',C.ba,s*1.35,1.5,-.05,1.25,1.1,1.2);a('cn4',C.st,s*1.5,2.1,-.1,.4,.7,.4,0,0,-s*.4);B(a,C.bk,s*.78,.95,.62,.2,1.2,.3);S(a,C.bk,[s*.5,1.8,-.8],[s*.7,2.75,-1.05],.34,'tb5');S(a,C.st,[s*.69,2.6,-1],[s*.72,2.9,-1.08],.44,'tb5')}B(a,C.bk,0,1.55,.66,1.7,.2,.3);B(a,C.bk,0,.38,.66,1.6,.2,.3);B(a,C.bk,0,.95,.56,1.4,1.1,.1);
  a.G=1;B(a,C.hot,0,.95,.62,1.32,.95,.06);for(let i=0;i<4;i++)a('cn4',i%2?C.su:C.am,-.45+i*.3,.82+(i%2)*.1,.68,.32,.7+(i%2)*.25,.12);for(const s of[-1,1]){S(a,C.hot,[s*.95,1.95,.45],[s*1.25,1.2,.62],.07);S(a,C.am,[s*1.25,1.2,.62],[s*1.1,.75,.68],.06);S(a,C.hot,[s*.3,2.1,.42],[s*.75,1.85,.62],.06);a('tb5',C.hot,s*.72,2.93,-1.08,.3,.06,.3)}a.G=0});
 r.dr=[-1,1].map(s=>fePart(r,'3dr'+s,r.to,b,a=>{B(a,C.st,-s*.34,0,0,.66,.98,.1);for(let i=0;i<3;i++)B(a,C.bk,-s*.34,-.28+i*.28,.05,.5,.1,.06);CY(a,C.bk,-s*.56,0,.08,.12,.2,HPI,0,0,'tb5');a.G=1;for(let i=0;i<2;i++)B(a,C.hot,-s*.34,-.14+i*.28,.055,.5,.09,.05);a.G=0},s*.68,.95,.76));
 r.fl=[-1,1].map(s=>flame(r.to,s*.72,2.95,-1.08,.34,.9,0xff6a00));for(const f of r.fl)f.rotation.x=Math.PI;
 r.head=fePart(r,'3hed',r.to,b,a=>{a('dode',C.ba,0,.1,0,1.05,.95,.95);B(a,C.bk,0,.32,.3,.95,.24,.5,.15);B(a,C.st,0,-.16,.42,.7,.34,.24);for(let i=0;i<4;i++)B(a,C.bk,-.22+i*.15,-.16,.55,.06,.26,.04);for(const s of[-1,1]){S(a,C.st,[s*.4,.35,0],[s*.85,.6,.05],.26,'tb5');a('cn4',C.wh,s*.98,.92,.1,.24,.75,.24,.1,0,-s*.15);for(let k=0;k<3;k++)S(a,k%2?C.bk:C.st,[s*(.12+k*.12),-.3,.45],[s*(.14+k*.13),-.95+k*.16,.42],.09)}B(a,C.st,0,-.3,.5,.14,.7,.1);a.G=1;a('sp6',C.am,0,.12,.44,.72,.5,.26);a('sp6',C.wh,0,.12,.56,.26,.34,.12);a.G=0},0,1.95,.72);
 r.lu=[];r.ll=[];r.ft=[];for(let i=0;i<2;i++){r.lu.push(fePart(r,'3lu',B0,b,a=>{a('tp6',C.ba,0,.4,0,.8,.95,.78,Math.PI);B(a,C.lt,0,.3,.3,.5,.4,.1)}));r.ll.push(fePart(r,'3ll',B0,b,a=>{a('tp6',C.bk,0,.42,0,.62,.9,.62,Math.PI);B(a,C.st,0,.1,.26,.5,.36,.16);a.G=1;B(a,C.hot,0,.52,.3,.34,.06,.05);a.G=0}));r.ft.push(fePart(r,'3ft',B0,b,a=>{B(a,C.ba,0,.18,.16,.85,.36,1.15);for(let k=0;k<3;k++)B(a,C.st,-.27+k*.27,.12,.75,.22,.24,.22)}))}
 r.au=[];r.al=[];for(let i=0;i<2;i++){r.au.push(fePart(r,'3au',B0,b,a=>{a('tp6',C.ba,0,.5,0,.85,1.15,.82);a.G=1;S(a,C.hot,[.2,.3,.36],[-.1,.9,.28],.06);a.G=0}));r.al.push(fePart(r,'3al',B0,b,a=>{a('tp6',C.ba,0,.5,0,1,1.15,.95,Math.PI);B(a,C.bk,0,.3,0,.85,.3,.85);a('dode',C.bk,0,1.12,0,.75,.65,.75);a.G=1;B(a,C.am,0,.52,0,.92,.08,.92);a.G=0}))}
 r.ham=fePart(r,'3ham',B0,b,a=>{CY(a,C.lt,0,.85,0,.22,2.6,0,0,0,'cyl6');CY(a,C.st,0,-.42,0,.34,.16,0,0,0,'cyl6');B(a,C.bk,0,2.15,0,1.1,.95,1.2);for(const s of[-1,1]){B(a,C.st,s*.75,2.15,0,.5,1.12,1.35);a('cn4',C.st,0,2.15,s*.75,.5,.4,.5,s*HPI)}a.G=1;for(const s of[-1,1]){B(a,C.hot,s*.47,2.15,0,.08,.99,1.24);B(a,C.am,0,2.15+s*.3,0,1.12,.08,1.22)}a.G=0});
 r.anv=new THREE.Mesh(fhGeometry('gu_anvil',GUO.anvil),b);B0.add(r.anv);r.pt.push(r.anv);r.ang=new THREE.Mesh(r.anv.geometry.userData.glow,FE.gm);r.anv.add(r.ang);r.pt.push(r.ang)},
(g,r,b,t)=>{/* TRINO: tre sacerdoti senza gambe, maschera di porcellana, mezzaluna dietro la testa, mani staccate, cuore nella gabbia di costole */const C=GUC,{B,CY,S,G}=fhTools(47),B0=r.body=guG(g);r.tr=guG(B0,0,.55,0);r.rb=[];
 const tier=(k,R,h,y,n,K)=>r.rb.push(fePart(r,'4rb'+k,r.tr,b,a=>{for(let i=0;i<n;i++){const an=i/n*6.283;G(a,Math.sin(an)*R,0,Math.cos(an)*R*.8,.2,an,0,()=>{a('oct',K[i%K.length],0,-h*.42,0,R*3.4/n+.16,h*(1+(i%2)*.22),.2);a('oct',C.mi,0,-h*.1,.09,.1,.2,.06)})}},0,y,0));
 tier(0,.36,1.5,1.05,6,[C.cr,C.nk]);tier(1,.6,1.35,1.55,8,[C.vi,C.pu]);tier(2,.78,.95,2,9,[C.cr,C.pu,C.vi]);
 r.to=guG(r.tr,0,2,0);fePart(r,'4tor',r.to,b,a=>{a('tp6',C.nk,0,.25,-.2,.8,1,.4,Math.PI);S(a,C.bn,[0,-.2,-.2],[0,.95,-.12],.12);for(let k=0;k<3;k++)for(const s of[-1,1]){const y=.62-k*.26,w=.46-k*.05;S(a,C.bn,[0,y+.1,-.15],[s*w,y+.04,.02],.09);S(a,C.bn,[s*w,y+.04,.02],[s*w*.62,y-.06,.34],.08)}for(const s of[-1,1]){a('oct',C.pu,s*.78,.78,-.05,.9,.42,.6,0,0,-s*.3);a('oct',C.mi,s*1.12,.8,-.02,.26,.34,.26);a('cn4',C.cr,s*.85,1.1,-.1,.26,.6,.26,0,0,-s*.6)}});
 r.hrt=fePart(r,t==='mini4'?'4h1':'4h0',r.to,b,a=>{if(t==='mini4'){a.G=1;a('oct',0xffffff,0,0,0,.46,.62,.4);a.G=0;a('oct',C.mi,0,-.02,-.05,.3,.5,.3)}else a('oct',C.nk,0,0,0,.42,.58,.36)},0,.4,.08);
 r.head=guG(r.to,0,1.62,.12);fePart(r,'4hed',r.head,b,a=>{a('sp6',C.vi,0,.08,-.2,1.4,1.75,.8);a('sp6',C.bn,0,0,.02,1.04,1.5,.62);a('cn4',C.bn,0,-.72,.06,.62,.5,.4,Math.PI);a('cn4',C.bn,0,-.05,.36,.16,.5,.16,.12);for(const s of[-1,1]){a('cn4',C.pu,s*.55,.72,-.2,.26,.8,.3,0,0,-s*.55);B(a,C.cr,s*.3,-.3,.27,.09,.3,.04,0,s*.5)}a('oct',C.mi,0,.55,.27,.16,.24,.08)});
 r.fc=[0,1,2].map(k=>fePart(r,'4f'+k,r.head,b,a=>{for(const s of[-1,1]){if(k===0){B(a,C.nk,s*.22,.16,.31,.2,.08,.06,0,s*.3,s*.5);B(a,C.nk,s*.36,.14,.26,.12,.08,.06,0,s*.5,-s*.6)}else if(k===1){B(a,C.nk,s*.28,.1,.29,.28,.1,.06,0,s*.35,-s*.35);B(a,C.mi,s*.32,-.16,.28,.07,.36,.04,0,s*.4)}else{B(a,C.nk,s*.27,.14,.3,.34,.13,.06,0,s*.35,s*.42);B(a,C.nk,s*.28,.3,.28,.3,.05,.06,0,s*.35,s*.42)}}
  if(k===0){B(a,C.nk,0,-.44,.33,.24,.07,.05);for(const s of[-1,1])B(a,C.nk,s*.17,-.4,.31,.16,.07,.05,0,s*.3,s*.6)}else if(k===1){B(a,C.nk,0,-.38,.33,.16,.07,.05);for(const s of[-1,1])B(a,C.nk,s*.12,-.42,.32,.14,.07,.05,0,s*.3,-s*.6)}else{B(a,C.nk,0,-.42,.31,.42,.2,.05);for(let i=0;i<4;i++)a('cn4',C.wh,-.15+i*.1,-.4,.35,.09,.14,.05,i%2?Math.PI:0)}}));
 r.hal=fePart(r,'4hal',r.head,b,a=>{const p=[];for(let i=0;i<=14;i++){const n=-.35+i/14*3.84;p.push([Math.cos(n)*1.15,Math.sin(n)*1.15])}for(let i=14;i>=0;i--){const n=-.05+i/14*3.24;p.push([Math.cos(n)*.95,.2+Math.sin(n)*.95])}const g=new THREE.ExtrudeGeometry(new THREE.Shape(p.map(q=>new THREE.Vector2(q[0],q[1]))),{depth:.1,bevelEnabled:false});a(g,C.mi,0,0,0,1,1,1);a.G=1;for(const n of[.1,.75,1.57,2.39,3.04])a('oct',C.mi,Math.cos(n)*1.32,Math.sin(n)*1.32,.05,.13,n===1.57?.42:.24,.1,0,0,n-HPI);a.G=0},0,.1,-.5);
 r.hnd=[-1,1].map(s=>fePart(r,'4hn'+s,B0,b,a=>{a('dode',C.bn,0,0,0,.44,.5,.26);a('cn4',C.cr,0,-.34,0,.44,.5,.34,0,0,0);for(let i=0;i<4;i++){const x=-.17+i*.115;S(a,C.bn,[x,.18,0],[x*1.5,.48-Math.abs(i-1.5)*.05,.06],.09);S(a,C.bn,[x*1.5,.48-Math.abs(i-1.5)*.05,.06],[x*1.7,.74-Math.abs(i-1.5)*.08,.2],.07)}S(a,C.bn,[s*-.18,0,.02],[s*-.44,.2,.1],.09)}))}];
function guBuild(t,g,r){guGeo();const b=feMat(g);GUB[+t.charAt(4)](g,r,b,t);if(t==='mini2b')r.body.scale.setScalar(.66)}

/* ---------- oggetti lanciati ---------- */
/* k modello, da (x0,y0,z0) a (x1,0,z1) in T secondi, arco h, raggio r; n = rimbalzi (bolla); fin = effetto all'arrivo */
function guThrow(e,k,x0,y0,z0,x1,z1,T,h,r,dm,o){const m=guObj(k);m.position.set(x0,y0,z0);GU.th.push(Object.assign({e,k,m,x0,y0,z0,x1,z1,T,h,r,dm,t:0,hop:0},o||{}))}
function guThTick(dt){const L=GU.th;for(let i=L.length-1;i>=0;i--){const o=L[i];o.t+=dt;const u=sat(o.t/o.T);let x,y,z;
  if(o.n){/* rimbalza n volte prima di arrivare */const q=u*o.n,j=Math.min(o.n-1,Math.floor(q)),v=q-j;x=lerp(o.x0,o.x1,E.outC(Math.min(1,u*1.15)));z=lerp(o.z0,o.z1,u);y=(j===0?lerp(o.y0-.7,0,v*v)+Math.sin(v*Math.PI)*o.h*.3:Math.sin(v*Math.PI)*o.h)+.7;const sq=1-.28*Math.exp(-Math.min(v,1-v)*22);o.m.scale.set(2-sq,sq,2-sq);if(j>o.hop){o.hop=j;fx.ring(x,.06,z,0xff6ec7,1.1,.25);fx.spark(x,.2,z,0xffa03a,4,4);SND.es('bounce',x,z)}}
  else{x=lerp(o.x0,o.x1,u);z=lerp(o.z0,o.z1,u);y=lerp(o.y0,.5,u)+Math.sin(u*Math.PI)*o.h;o.m.rotation.x+=dt*7;o.m.rotation.z+=dt*4}
  o.m.position.set(x,y,z);if(!o.q)fzDisc(o.x1,o.z1,o.r,.3+.7*u);
  if(u>=1){o.e.hd=0;foDisc(o.e,o.x1,o.z1,o.r,o.dm);if(o.fin)o.fin(o);guPut(o.k,o.m);L.splice(i,1)}}}
function guThClear(){for(const o of GU.th)guPut(o.k,o.m);GU.th.length=0}
/* linea rossa e colpo lungo una retta */
const guHitB=(e,ax,az,bx,bz,hw,k)=>foRect(e,(ax+bx)/2,(az+bz)/2,hw,Math.hypot(bx-ax,bz-az)/2,Math.atan2(bx-ax,bz-az),k);
/* raggio lungo quanto la strada: SG.beam e' piatto verso la camera, quindi uno solo si accorcia; quattro tratti sovrapposti seguono la prospettiva */
function guRay(ax,ay,az,bx,by,bz,c,w,life,k){for(let i=0;i<4;i++){const u=[0,.36,.62,.82][i],v=[.42,.68,.88,1][i];SG.beam(lerp(ax,bx,u),lerp(ay,by,u),lerp(az,bz,u),lerp(ax,bx,v),lerp(ay,by,v),lerp(az,bz,v),c,w,life,k)}}
/* contatto continuo (raggi): danno ogni mezzo secondo */
function guBurn(e,ax,az,bx,bz,hw,dt,k){e.tk=(e.tk||0)-dt*(k===2?0:1);if(e.tk>0||dying)return;if(fzOver(R.x,(ax+bx)/2,(az+bz)/2,hw,Math.hypot(bx-ax,bz-az)/2,Math.atan2(bx-ax,bz-az))){e.tk=.55;hurt(e.d.dmg*.32,true)}}

/* ---------- le tre mosse di ognuno ---------- */
const GUM=[
[/* MAGNETE */
 /* attrazione: il magnete ti trascina verso il cerchio, poi ci scaglia dentro un rottame */
 (e,dt)=>{const T=1.4;if(e.mp===0){if(e.mt<=dt){e.tx=LANES[clamp(foNear()+pick([-1,0,1]),0,4)];SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);e.tchg=u;e.ld=e.sk1?0:Math.min(1,e.mt*3);foAt(e,clamp(e.tx*.4,-1.4,1.4),-14.5,3,dt);fzDisc(e.tx,0,1.1,u);
   if(!dying){const dx=e.tx-R.x;if(Math.abs(dx)>.1)ptHold(clamp(R.tx+Math.sign(dx)*(1.5+.2*cycle)*dt,-XMAX,XMAX))}if(SV.fx&&Math.random()<dt*24)SG.add({x:R.x+rnd(-.6,.6),y:.8,z:-.6,vx:(e.x-R.x)*.7,vy:3.4,vz:-13,life:.75,s0:.13,s1:.05,c:CC(0xff2a2a),k:.7,scroll:0});
   if(!e.sk1&&e.mt>T-.5){e.sk1=1;e.fling=1;guThrow(e,'wreck',e.x,4,e.z+2.6,e.tx,0,.5,2.4,1.1,1.1,{q:1,fin:o=>{foSlam(e,o.x1,o.z1,.42);fx.decal(o.x1,-.2,1.3,4);fx.ring(o.x1,.06,0,0xffb000,2,.35);fx.debris(o.x1,.6,0,BOSS[0].deb,14,7,.24)}})}
   if(u>=1){e.tchg=0;foPh(e,1)}}else{e.fling=0;if(e.mt>.5)return 1}},
 /* morsa: due pareti di rottami si chiudono dai bordi, resta un varco */
 (e,dt)=>{const T=guT(e)*.95,N=cycle<2?2:3,W=1.18,rc=u=>{const a=e.gx-W,c=e.gx+W;if(a>-4.1)fzRect((a-4.2)/2,-.2,(a+4.2)/2,.95,u);if(c<4.1)fzRect((c+4.2)/2,-.2,(4.2-c)/2,.95,u)};foAt(e,0,-15,3,dt);
  if(e.mp===0){if(e.mt<=dt){const n=foNear();let g,k=0;do g=rint(0,4);while(k++<30&&(g===n||Math.abs(g-n)>2));e.gx=LANES[g];e.q0=e.q0||0;if(!e.jw)e.jw=[guOwn(e,'jaw'),guOwn(e,'jaw')];e.jw[1].rotation.y=Math.PI;SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);e.tchg=u;e.clap=-u;rc(u);const s=Math.sin(e.mt*40)*.05*u;e.jw[0].position.set(e.gx-W-5.2+s,0,-.2);e.jw[1].position.set(e.gx+W+5.2-s,0,-.2);if(u>=1){e.hd=0;e.sk1=0;foPh(e,1)}}
  else{const u=sat(e.mt/.17),o=e.mt<.42?(1-E.inC(u))*5.2:E.ioC(sat((e.mt-.42)/.3))*5.2;e.clap=e.mt<.42?1:0;e.jw[0].position.x=e.gx-W-o-.1;e.jw[1].position.x=e.gx+W+o+.1;if(e.mt<.25)rc(1);if(u>=1&&!e.sk1){e.sk1=1;foRect(e,(e.gx-W-4.2)/2,-.2,Math.max(0,(e.gx-W+4.2)/2),.95);foRect(e,(e.gx+W+4.2)/2,-.2,Math.max(0,(4.2-e.gx-W)/2),.95);foSlam(e,e.gx-W,-.2,.4);fx.spark(e.gx-W,.8,-.2,0xffb000,8,7);fx.spark(e.gx+W,.8,-.2,0xffb000,8,7)}if(e.mt>.74){if(++e.q0<N)foPh(e,0);else{guFree(e);e.q0=0;e.clap=0;e.tchg=0;return 1}}}},
 /* calpestio: viene avanti a grandi passi e ti pesta con le zampe davanti */
 (e,dt)=>{const N=cycle<2?3:4,T=guT(e)*.82;if(e.mp===0){foAt(e,clamp(R.x*.4,-1,1),-5.2,2.6,dt);e.wk=1;e.tchg=.2;if(e.mt>1.15){e.q0=0;e.sd=R.x>0?1:-1;e.wk=0;foPh(e,1)}}
  else if(e.mp===1){const u=sat(e.mt/T);foAim(e,u,dt,3.3);foAt(e,clamp(e.tx-e.sd*1.5,-1.8,1.8),-5.2,5,dt);e.tchg=u;e.sf=u;fzDisc(e.tx,-.2,1.15,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T*.8);if(u>=1){e.hd=0;foDisc(e,e.tx,-.2,1.15);foSlam(e,e.tx,-.2,.5);fx.ring(e.tx,.06,-.2,0xffb000,2.3,.4);e.sf=0;e.stp=.22;foPh(e,2)}}
  else if(e.mp===2){if(e.mt>.24){e.sd*=-1;if(++e.q0>=N)foPh(e,3);else foPh(e,1)}}
  else{foAt(e,0,-15,2.4,dt);e.wk=1;e.tchg=0;if(e.mt>1){e.wk=0;return 1}}}],
[/* VETRAIO */
 /* soffio: bolle incandescenti che rimbalzano fino a te */
 (e,dt)=>{const N=3+(cycle>=2?1:0)+(e.rage?1:0);foAt(e,0,-15,3,dt);if(e.mp===0){e.blow=sat(e.mt/.8);e.tchg=e.blow;if(e.mt<=dt)SND.ar('bossCharge',e.x,.8);if(e.mt>.8){e.q0=0;e.q1=0;foPh(e,1)}}
  else{e.q1-=dt;if(e.q0<N&&e.q1<=0){e.q1=.66;const k=e.q0++,x=clamp(R.x+(k%2?clamp(R.vx*.25,-1.7,1.7):0),-3.3,3.3);e.blow=0;SND.ar('bossShot',e.x);guThrow(e,'bub',e.x+.1,2.6,e.z+3.4,x,0,1.5,2.7,1.08,.9,{n:3,fin:o=>{fx.debris(o.x1,.6,0,BOSS[1].deb,12,7,.18);fx.ring(o.x1,.06,0,0xff6ec7,2,.35);SG.flash(o.x1,.6,0,0xffa03a,3,.25);SND.bx('crystalBreak',o.x1,0);shake(.22)}})}e.blow=Math.min(1,(e.blow||0)+dt/.62);e.tchg=e.q0<N?.6:0;if(e.q0>=N){e.blow=0;if(!GU.th.length&&e.mt>.4)return 1}}},
 /* vetrata: le lastre si alzano davanti a te e cadono in avanti, una manca */
 (e,dt)=>{const T=guT(e)*1.12,N=cycle<2?2:3,Z=-5.4;foAt(e,0,-15,3,dt);const rc=u=>{for(let i=0;i<5;i++)if(i!==e.gl)fzRect(LANES[i],(Z+.9)/2,.76,(.9-Z)/2,u)};
  if(e.mp===0){if(e.mt<=dt){const n=foNear();let g,k=0;do g=rint(0,4);while(k++<30&&(g===n||Math.abs(g-n)>2));e.gl=g;e.q0=e.q0||0;e.pn=[0,1,2,3,4].map(i=>i===g?null:guOwn(e,'pane'));SND.bx('crystalBreak',e.x,e.z);SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);e.tchg=u;e.lift=Math.min(1,u*2.4);rc(u);e.pn.forEach((m,i)=>{if(!m)return;const v=sat((e.mt-.05*i)/.34);m.position.set(LANES[i],lerp(-6.4,0,E.outB(v)),Z);m.rotation.set(-.12*sat(u*1.4-.4)+Math.sin(e.mt*30+i)*.012*u,0,0)});if(u>=1){e.hd=0;e.sk1=0;foPh(e,1)}}
  else{const u=sat(e.mt/.2);e.lift=0;if(e.mt<.24)rc(1);if(!e.sk1){e.pn.forEach(m=>{if(m)m.rotation.x=lerp(-.12,HPI,E.inC(u))});if(u>=1){e.sk1=1;for(let i=0;i<5;i++)if(i!==e.gl){foRect(e,LANES[i],(Z+.9)/2,.76,(.9-Z)/2,0,.95);for(let k=0;k<3;k++){fx.debris(LANES[i]+rnd(-.5,.5),.3,Z+1+k*2.4,[0x3f7ae0,0xdff6ff,0xff6ec7,0x7a5cff],4,6,.2);fx.flash(LANES[i],.4,Z+1+k*2.4,0xdff6ff,1.4,.18)}}guFree(e);foSlam(e,R.x,-2,.45);SND.bx('crystalBreak',R.x,0)}}if(e.mt>.7){if(++e.q0<N)foPh(e,0);else{e.q0=0;e.tchg=0;return 1}}}},
 /* prisma: due raggi si chiudono a forbice e lasciano un varco che si sposta */
 (e,dt)=>{foAt(e,0,-14.5,4,dt);const zz=e.z+1.4,hw=.34,bm=h=>{for(const s of[-1,1]){const x0=e.x+s*.5,x=e.cx+s*h,k=(3-zz)/-zz,bx=x0+(x-x0)*k;e.bmx[s>0?1:0]=bx}},rc=(u,op)=>{for(const s of[0,1])fzBand(e.x+(s?.5:-.5),zz,e.bmx[s],3,hw,u,op)};if(!e.bmx)e.bmx=[0,0];
  if(e.mp===0){if(e.mt<=dt){e.cx=clamp(R.x,-1.6,1.6);e.cv=pick([-1,1]);SND.ar('bossCharge',e.x,1)}const u=sat(e.mt/1);e.tchg=u;e.lift=u;bm(3.1);rc(u);if(u>=1){e.tk=0;SND.ar('bossShot',e.x);foPh(e,1)}}
  else{const T=3+.2*cycle,u=e.mt/T,h=lerp(3.1,1.5-.05*cycle,E.ioC(sat(u*3))),v=(.95+.18*cycle)*sat(u*3);e.cx+=e.cv*v*dt;if(Math.abs(e.cx)>1.9){e.cx=clamp(e.cx,-1.9,1.9);e.cv*=-1}bm(h);rc(1);e.tchg=1;e.lift=1;
   for(const s of[0,1])guBurn(e,e.x+(s?.5:-.5),zz,e.bmx[s],3,hw,dt,s?2:1);e.q1=(e.q1||0)-dt;if(e.q1<=0){e.q1=.045;for(const s of[0,1]){const x0=e.x+(s?.5:-.5);guRay(x0,3.2,zz-.6,e.bmx[s],.3,3,s?0xff6ec7:0x4fb8ff,.45,.11,.6);if(SV.fx){const k=(0-zz)/(3-zz);fx.spark(lerp(x0,e.bmx[s],k)+rnd(-.2,.2),.1,rnd(-3,1),s?0xff6ec7:0xdff6ff,1,4)}}}
   if(u>=1){e.lift=0;e.tchg=0;return 1}}}],
[/* ROVO MATRIGNO (e le figlie) */
 /* croce di spine: le due fruste cadono incrociate sulla strada */
 (e,dt)=>{const T=guT(e),N=(cycle<1?2:3)-(e.type==='mini2b'?1:0);foAt(e,e.bx0||0,-14,3,dt);const ln=(s,u)=>{const x=e.wx[s];fzBand(x-(s?1:-1)*3.1,-8.5,x+(s?1:-1)*1.4,3.6,.62,u)};
  if(e.mp===0){if(e.mt<=dt){const a=clamp(R.x,-3,3),o=a>.4?-1:a<-.4?1:pick([-1,1]);e.wx=o>0?[a+3,a]:[a,a-3];if(Math.random()<.5)e.wx.reverse();e.q0=e.q0||0;SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);e.tchg=u;e.whp=-u;ln(0,u);ln(1,u);if(u>=1){e.hd=0;e.sk1=0;foPh(e,1)}}
  else{const u=sat(e.mt/.13);e.whp=e.mt<.4?u:1-sat((e.mt-.4)/.3);if(e.mt<.25){ln(0,1);ln(1,1)}if(u>=1&&!e.sk1){e.sk1=1;for(const s of[0,1]){const x=e.wx[s],g=s?1:-1;guHitB(e,x-g*3.1,-8.5,x+g*1.4,3.6,.62,.95);for(let k=0;k<5;k++){const q=k/4;fx.debris(lerp(x-g*3.1,x+g*1.4,q),.2,lerp(-8.5,2,q),BOSS[2].deb,3,5,.16)}}foSlam(e,clamp(e.wx[0],-3,3),-.5,.4)}if(e.mt>.72){e.whp=0;if(++e.q0<N)foPh(e,0);else{e.q0=0;e.tchg=0;return 1}}}},
 /* radici cercatrici: corrono sottoterra verso di te e le spine escono dietro di loro */
 (e,dt)=>{const N=(cycle<2?2:3)+(e.rage?1:0);foAt(e,e.bx0||0,-14.5,3,dt);if(e.mp===0){e.tchg=sat(e.mt/.6);e.dig=1;if(e.mt<=dt){e.nd=[];e.hs=[];e.q0=0;e.q1=0;SND.ar('bossCharge',e.x,.8)}if(e.mt>.6)foPh(e,1)}
  else{e.q1-=dt;if(e.q0<N&&e.q1<=0){e.q1=1.15-.08*cycle;e.hs.push({x:e.x+(e.q0%2?1.6:-1.6),z:-12,a:0,px:0,pz:-12.8});e.hs[e.hs.length-1].px=e.hs[e.hs.length-1].x;e.q0++}
   const D=.5,v=7.4+.4*cycle;for(let i=e.hs.length-1;i>=0;i--){const h=e.hs[i];h.z+=v*dt;if(h.z<-1.4)h.x+=clamp(R.x-h.x,-1,1)*Math.min(1,dt*(3.4+.4*cycle));if(SV.fx&&Math.random()<dt*40)fx.smoke(h.x,.1,h.z,PL.dust,1,.5);h.a+=v*dt;if(h.a>.95||h.z>1.3){h.a=0;e.nd.push({x:h.x,z:h.z,px:h.px,pz:h.pz,t:0,m:null,hit:0});h.px=h.x;h.pz=h.z}if(h.z>1.3)e.hs.splice(i,1)}
   let up=0;for(let i=e.nd.length-1;i>=0;i--){const n=e.nd[i];n.t+=dt;if(n.t<D)fzBand(n.px,n.pz,n.x,n.z,.6,sat(n.t/D),1);else{up=1;if(!n.m){n.m=guObj('spk');n.m.rotation.y=n.x*9;(e.sp2||(e.sp2=[])).push(n.m);fx.debris(n.x,.2,n.z,BOSS[2].deb,3,4,.13);if(Math.abs(n.z)<1.6)shake(.14);SND.ar('bossSlam2',n.x);e.hd=e.rh>0?1:0;const k=e.hd;guHitB(e,n.px,n.pz,n.x,n.z,.6,.8);if(!k&&e.hd)e.rh=.8}const w=n.t-D,y=w<.12?lerp(-2.2,0,E.outC(w/.12)):w<.5?0:lerp(0,-2.4,sat((w-.5)/.25));n.z+=S*dt*0;n.m.position.set((n.x+n.px)/2,y,(n.z+n.pz)/2);if(w>.75){const j=e.sp2.indexOf(n.m);if(j>=0)e.sp2.splice(j,1);guPut('spk',n.m);e.nd.splice(i,1)}}}
   if(e.rh>0)e.rh-=dt;e.tchg=.4;if(e.q0>=N&&!e.hs.length&&!e.nd.length){e.dig=0;e.tchg=0;return 1}}},
 /* morso: il fiore si chiude, prende la mira e scatta sul collo, tre volte */
 (e,dt)=>{const N=(e.type==='mini2b'?2:3)+(cycle>=3?1:0),T=guT(e)*[1,.72,.62,.6][Math.min(3,e.q0||0)];foAt(e,clamp((e.bx0||0)+e.tx*.25,-2.4,2.4),-13,3,dt);if(e.mp===0){if(e.mt<=dt)e.q0=e.q0||0;const u=sat(e.mt/T);foAim(e,u,dt,3.3);e.tchg=u;e.bite=-u;fzBand(e.x+(e.tx-e.x)*.22,-10,e.tx,1.15,.78,u);if(e.mt<=dt)SND.ar('bossCharge',e.x,T*.8);if(u>=1){e.hd=0;e.sk1=0;SND.whoosh(e.x,'corazzato');foPh(e,1)}}
  else{const u=sat(e.mt/.15);e.bite=e.mt<.34?u:1-E.ioC(sat((e.mt-.34)/.34));if(e.mt<.22)fzBand(e.x+(e.tx-e.x)*.22,-10,e.tx,1.15,.78,1);if(u>=1&&!e.sk1){e.sk1=1;guHitB(e,e.x+(e.tx-e.x)*.22,-10,e.tx,1.15,.78,1);foSlam(e,e.tx,-.2,.38);fx.debris(e.tx,.7,-.2,[0xff3cac,0xffb0e0,0x3c9a2a],8,6,.2)}if(e.mt>.7){e.bite=0;if(++e.q0<N)foPh(e,0);else{e.q0=0;e.tchg=0;return 1}}}}],
[/* FUCINATORE */
 /* martellate: una corsia dopo l'altra, una resta libera */
 (e,dt)=>{const T=guT(e)*1.02,D=.37-.02*cycle;foAt(e,0,-13.5,4,dt);if(e.mp===0){if(e.mt<=dt){const n=foNear();let s=rint(0,4);if(s===n)s=(s+rint(1,4))%5;e.ls=[0,1,2,3,4].filter(i=>i!==s);if(Math.random()<.5)e.ls.reverse();e.q0=0;SND.ar('bossCharge',e.x,T)}
   for(let k=e.q0;k<4;k++){const t=e.mt-k*D,x=LANES[e.ls[k]];if(t>-.55*D*k)fzRect(x,-4.6,.72,6,sat((e.mt+.001)/(T+k*D)))}
   const k=e.q0,at=T+k*D;e.hx=LANES[e.ls[Math.min(3,k)]];const w=k===0?T:D;e.hmr=1-sat((at-e.mt)/w);e.tchg=sat(e.mt/T);
   if(e.mt>=at){const x=e.hx;e.hd=0;foRect(e,x,-4.6,.72,6,0,.9);foSlam(e,x,-9,.26);for(let j=0;j<5;j++){const z=lerp(-9.5,.8,j/4);SG.beam(x,0,z,x+rnd(-.2,.2),2.8,z,0xff6a00,.8,.35,1);SG.flash(x,.3,z,0xffb000,2.2,.25);fx.debris(x,.2,z,BOSS[3].deb,2,4,.13)}e.stk=.12;if(++e.q0>=4){foPh(e,1)}}}
  else{e.hmr=0;e.tchg=0;if(e.mt>.6)return 1}},
 /* incudine alla catena: scende in una corsia, la trascina di traverso e la richiama da un'altra */
 (e,dt)=>{const T=guT(e)*1.15,xa=e.xa,xb=e.xb,rc=u=>{fzRect(xa,-5.6,.8,4.6,u);fzRect((xa+xb)/2,-.05,Math.abs(xb-xa)/2+.8,.95,u);fzRect(xb,-5.6,.8,4.6,u)};foAt(e,0,-14.5,4,dt);
  if(e.mp===0){if(e.mt<=dt){const n=foNear(),d=n<2?1:n>2?-1:pick([-1,1]),w=cycle<1?2:pick([2,2,3]);const a=clamp(n-(Math.random()<.4?d:0),0,4),b2=clamp(a+d*w,0,4);if(Math.random()<.5){e.xa=LANES[a];e.xb=LANES[b2]}else{e.xa=LANES[b2];e.xb=LANES[a]}if(!e.av){e.av=guOwn(e,'anvil');e.lk=[];for(let i=0;i<12;i++)e.lk.push(guOwn(e,'link'));for(const q of e.ob)q.m.position.y=-60}SND.ar('bossCharge',e.x,T);return}
   const u=sat(e.mt/T);rc(u);e.tchg=u;e.spin=u;const a=e.mt*(5+7*u);e.ax=e.x-1.6+Math.sin(a)*2.1*u;e.az=e.z+.4+Math.cos(a)*1.6*u;e.ay=1+2.6*u;if(u>=1){e.hd=0;SND.whoosh(e.x,'corazzato');e.x0=e.ax;e.y0=e.ay;e.z0=e.az;foPh(e,1)}}
  else{const t=e.mt;e.spin=.35;if(t<.72)rc(1);if(t<.26){const u=t/.26;e.ax=lerp(e.x0,xa,Math.min(1,u*1.6));e.ay=lerp(e.y0,0,E.inC(u));e.az=lerp(e.z0,0,u)}else{if(!e.sk1){e.sk1=1;foSlam(e,xa,-.1,.4)}if(t<.62){const u=E.ioC((t-.26)/.36);e.ax=lerp(xa,xb,u);e.ay=0;e.az=0;if(SV.fx)fx.spark(e.ax,.1,.2,0xffb000,2,6)}else{const u=sat((t-.62)/.4);e.ax=lerp(xb,e.x-1.6,u*u);e.ay=lerp(0,1,u)+Math.sin(u*Math.PI)*.5;e.az=lerp(0,e.z+.4,u)}}
   if(e.az>-4)foRect(e,e.ax,e.az,.85,.75);else if(t<.26)foRect(e,xa,e.az,.8,.75);if(t>1.1){guFree(e);e.sk1=0;e.spin=0;e.tchg=0;return 1}}
  if(e.av){const hx=e.x-1.7,hy=2.2,hz=e.z+.7;e.av.position.set(e.ax,e.ay,e.az);e.av.rotation.y=e.mt*3*(e.mp?0:1);const n=e.lk.length;for(let i=0;i<n;i++){const u=(i+.5)/n,m=e.lk[i];m.position.set(lerp(hx,e.ax,u),lerp(hy,e.ay+1.1,u)-Math.sin(u*Math.PI)*(e.mp?.9:.3),lerp(hz,e.az,u));m.rotation.set(Math.atan2(hy-e.ay-1.1,Math.hypot(e.ax-hx,e.az-hz)||.1),Math.atan2(e.ax-hx,e.az-hz),i%2*HPI,'YXZ');m.scale.z=Math.max(1,Math.hypot(e.ax-hx,e.az-hz)/n*2)}}},
 /* fiato di fornace: gli sportelli si aprono e il fuoco investe prima il centro e poi i lati, o viceversa */
 (e,dt)=>{const T=guT(e)*[1.05,.85,.8,.8][Math.min(3,e.q0||0)],N=cycle<1?2:3;foAt(e,0,-14,4,dt);const zz=e.z+1.6,L=e.sid?[-3.1,3.1]:[-1.05,0,1.05],hw=e.sid?1.25:.72,rc=u=>{for(const x of L)fzBand(e.x+x*.12,zz,x*1.12,1.7,hw,u,1)};
  if(e.mp===0){if(e.mt<=dt){e.q0=e.q0||0;if(!e.q0)e.sid=Math.abs(R.x)>1.7?1:0;SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);e.tchg=u;e.dor=u;rc(u);if(u>=1){e.hd=0;SND.ar('wfErupt',0);shake(.3);foPh(e,1)}}
  else{e.dor=1;if(e.mt<.5){rc(1);for(const x of L)guHitB(e,e.x+x*.12,zz,x*1.12,1.7,hw,.95);e.q1=(e.q1||0)-dt;if(e.q1<=0){e.q1=.04;for(const x of L){guRay(e.x+x*.12,2.4,zz-.6,x*1.12+rnd(-.3,.3),.5,2.4,Math.random()<.5?0xff6a00:0xffb000,e.sid?1.5:1.1,.15,.75);const k=Math.random();SG.add({x:lerp(e.x,x*1.12,k)+rnd(-.5,.5),y:.5,z:lerp(zz,1.7,k),vx:rnd(-.6,.6),vy:rnd(1,3),vz:5,life:.4,s0:.4,s1:.05,c:CC(Math.random()<.4?0xfff07a:0xff6a00),k:.9,scroll:0})}}}
   if(e.mt>.68){e.sid^=1;if(++e.q0<N)foPh(e,0);else{e.q0=0;e.dor=0;e.tchg=0;return 1}}}}],
[/* TRINO */
 /* trittico: uno dopo l'altro si tuffano lungo la strada e tornano dall'alto */
 (e,dt)=>{const T=guT(e),D=.58-.03*cycle;if(e.mt<=dt&&e.mp===0){const M=guTri(e),n=foNear(),L=[0,1,2,3,4].filter(i=>i!==n).sort(()=>Math.random()-.5);e.od=M.slice().sort(()=>Math.random()-.5);e.od.forEach((o,k)=>{o.dl=LANES[k===0?n:L[k]];o.dn=0;o.hd=0});SND.ar('bossCharge',e.x,T);foPh(e,1);return}
  let end=1;e.od.forEach((o,k)=>{if(o.dead)return;const t=e.mt-k*D;if(t<T+.95)end=0;if(t<0)return;if(t<T){const u=t/T;o.bx=o.dl;o.x=damp(o.x,o.dl,7,dt);o.z=damp(o.z,-17,4,dt);o.tchg=u;o.dvp=u*.4;fzBand(o.dl,-15,o.dl,3.6,.82,u)}
   else{const u=sat((t-T)/.52);if(!o.dn){o.dn=1;SND.whoosh(o.x,'corazzato')}if(o.dn===1){fzBand(o.dl,-15,o.dl,3.6,.82,1);o.x=o.dl;o.z=lerp(-17,7,u);o.dvp=1;foRect(o,o.x,o.z,.82,1.2);if(SV.fx&&Math.random()<dt*50)SG.add({x:o.x+rnd(-.5,.5),y:rnd(.4,2.4),z:o.z-1,vx:0,vy:.4,vz:0,life:.5,s0:.18,s1:0,c:CC(0xff7ae0),k:.8,scroll:0});if(u>=1){o.dn=2;o.z=-15;o.jy=5;o.dvp=0;o.tchg=0;fx.portal(o.x,4.2,-15,0xff7ae0,.45)}}else o.jy=damp(o.jy||0,0,4,dt)}});if(end){for(const o of e.od){o.jy=0;o.dvp=0;o.tchg=0}return 1}},
 /* pendolo: gli occhi accendono raggi paralleli che oscillano insieme: resta nel varco */
 (e,dt)=>{const M=guTri(e),hw=.36,T0=1.05,D=3.4,w=1.2+.08*cycle;if(e.mp===0){if(e.mt<=dt){const L=[-3.2,0,3.2].sort(()=>Math.random()-.5);M.forEach((o,k)=>{o.bx=L[k]*.85;o.px=L[k]});e.sg=pick([-1,1]);SND.ar('bossCharge',e.x,T0)}}const T=e.mp?e.mt:0,off=1.6*Math.sin(T*w)*e.sg,u=e.mp?1:sat(e.mt/T0);
  if(e.mp===0&&u>=1){foPh(e,1);e.tk=0;SND.ar('bossShot',e.x)}e.q1=(e.q1||0)-dt;const fire=e.mp&&e.q1<=0;if(fire)e.q1=.05;
  M.forEach((o,k)=>{o.tchg=u;o.gz=off;const zz=o.z+.8,q=(3-zz)/-zz,bx=o.x+(o.px+off-o.x)*q;fzBand(o.x,zz,bx,3,hw,u);if(e.mp){guBurn(e,o.x,zz,bx,3,hw,dt,k?2:1);if(fire){guRay(o.x,4,zz-.6,bx,.2,3,0xff7ae0,.5,.13,.7)}}});
  if(e.mp&&e.mt>D){for(const o of M){o.tchg=0;o.gz=0}return 1}},
 /* costellazione: linee tra le stelle attraversano la strada e si accendono */
 (e,dt)=>{const M=guTri(e),T=guT(e)*.98,N=cycle<2?2:3;if(e.mp===0){if(e.mt<=dt){e.q0=e.q0||0;const n=foNear(),S0=[n];while(S0.length<3){const i=rint(0,4);if(!S0.includes(i))S0.push(i)}e.cl=S0.map(i=>{const m=rnd(.08,.3)*pick([-1,1]);return[LANES[i]-m*13,-13,LANES[i]+m*3.2,3.2]});SND.ar('bossCharge',e.x,T)}const u=sat(e.mt/T);for(const o of M){o.tchg=u;o.cst=u}for(const c of e.cl){fzBand(c[0],c[1],c[2],c[3],.46,u);if(SV.fx&&Math.random()<dt*14){const k=Math.random();SG.flash(lerp(c[0],c[2],k),.2,lerp(c[1],c[3],k),0xd8fff0,.9,.3)}}if(u>=1){e.hd=0;foPh(e,1);for(const c of e.cl){guHitB(e,c[0],c[1],c[2],c[3],.46,.9);guRay(c[0],.3,c[1],c[2],.3,c[3],0xd8fff0,.6,.42,.8);for(let k=0;k<4;k++){const q=k/3,x=lerp(c[0],c[2],q),z=lerp(c[1],c[3],q);SG.flash(x,.4,z,0xff7ae0,1.1,.3);fx.spark(x,.3,z,0xd8fff0,4,6)}}foSlam(e,R.x,-2,.35)}}
  else{for(const o of M){o.cst=0;o.tchg=0}if(e.mt>.5){if(++e.q0<N)foPh(e,0);else{e.q0=0;return 1}}}}]];
/* Trino e le copie vive */
const GUTR=[];/* riusato: niente allocazioni per fotogramma */
function guTri(e){GUTR.length=0;GUTR.push(e);for(const o of enemies)if(!o.dead&&o.type==='mini4b'&&o.own===e)GUTR.push(o);return GUTR}
function guShuffle(e){const L=[-2.9,0,2.9].sort(()=>Math.random()-.5),M=guTri(e);while(M.length<3&&!(e.rage&&M.length>1)){const c=spawnE('mini4b',0,e.z,{});c.fs='copy';c.own=e;M.push(c)}M.forEach((o,k)=>{o.bx=L[k];o.fi=k});for(const x of L)fx.portal(x,2.6,e.z,0xff7ae0,.4);SND.warp(e.x,e.z)}

/* ---------- regia ---------- */
function guTick(e,dt){const pl=+e.type.charAt(4);e.ft+=dt;
 if(e.fs==='in')return guIntro(e,dt,pl);
 if(e.fs==='rage'){foAt(e,e.bx0||0,-15,2,dt);if(e.ft>1.15){e.fs='idle';e.cd=.35}return 0}
 if(!e.rage&&e.type!=='mini2b'&&e.hp<e.hp0*.5&&(e.fs==='idle'||e.type==='mini2')){if(e.type==='mini2')return guSplit(e);e.rage=1;e.fs='rage';e.ft=0;SND.ar('bossPhase',e.x);SND.ar('bossRoar',e.x);shake(.35);fx.ring(e.x,.06,e.z,e.d.acc,5,.5);fx.debris(e.x,2,e.z,BOSS[SV.planet].deb,14,6,.2)}
 if(e.fs==='idle'){const w=pl===4?0:e.type==='mini2b'?.5:1.7;if(pl!==4)e.x=e.bx=damp(e.x,(e.bx0||0)+Math.sin(e.t*.8+(e.ph||0))*w,1.8,dt);else e.x=damp(e.x,e.bx,5,dt);e.z=damp(e.z,-15,2,dt);if(e.dly)return 0;e.cd-=dt;
  if(e.cd<.75&&!e.vl&&!dying&&e.n%2){e.vl=1;if(pl===4)for(const o of guTri(e))foVolley(o,2,.26);else foVolley(e,e.type==='mini2b'?2:3+(cycle>1?1:0),.22);e.vf=1}
  if(e.cd<=0&&!dying){e.n=(e.n||0)+1;e.vl=0;e.mvn=foBag(e);e.fs='mv';e.ft=0;e.mt=0;e.mp=0;e.hd=0;e.sk1=0;e.q0=0;e.q1=0;e.tx=R.x}return 0}
 if(e.fs==='mv'){e.mt+=dt;if(GUM[pl][e.mvn](e,dt)){guFree(e);e.fs='idle';e.ft=0;e.tchg=0;e.cd=(rnd(.75,1.15)-.06*cycle)*(e.rage?.75:1);if(pl===4&&e.n%2===0)guShuffle(e);return 2}}return 0}
/* entrate: ognuno arriva a modo suo, in 2,6 secondi */
function guIntro(e,dt,pl){const u=sat(e.ft/2.6);if(pl===0){e.z=lerp(-60,-15,E.outQ(u));e.wk=1;if(Math.floor(e.ft/.38)!==Math.floor((e.ft-dt)/.38)){shake(.12+.12*u);fx.smoke(e.x+rnd(-2,2),.1,e.z,PL.dust,3,.8);SND.ar('bossSlam0',e.x)}}
 else if(pl===1){e.z=lerp(-58,-15,E.outC(u));e.jy=3.2*(1-u)}
 else if(pl===2){e.z=-15;e.gro=E.outB(sat((e.ft-.9)/1.3));if(e.ft<1.1&&Math.random()<dt*30){fx.debris(rnd(-1.4,1.4),.2,-15+rnd(-1,1),BOSS[2].deb,2,5,.16);shake(.08)}if(e.ft-dt<=.9&&e.ft>.9){SND.ar('bossSlam2',0);shake(.4);fx.smoke(0,.2,-15,PL.dust,14,1.4)}}
 else if(pl===3){const v=sat(e.ft/1.35);e.z=-15;e.jy=22*(1-v*v);if(e.ft-dt<1.35&&e.ft>=1.35){e.jy=0;e.lnd=1;SND.ar('bossSlam3',0);shake(.7);HAPT.play([60,30,60],1);fx.ring(0,.06,-15,0xff6a00,6,.6);fx.smoke(0,.2,-15,PL.dust,16,1.6);fx.debris(0,.4,-15,BOSS[3].deb,20,9,.26)}}
 else{e.z=-15;e.x=e.bx=0;e.gro=E.outB(sat((e.ft-.3)/.8));if(e.ft-dt<.3&&e.ft>=.3)fx.portal(0,2.8,-15,0xff7ae0,.8);if(e.ft-dt<1.7&&e.ft>=1.7)foCopies(e)}
 if(u>=1){e.fs='idle';e.cd=.5;e.n=0;e.wk=0;e.jy=0;e.lnd=0;e.gro=1;if(pl===4&&guTri(e).length<3)foCopies(e);SND.ar('bossRoar',e.x);shake(.25);fx.ring(e.x,.06,e.z,e.d.acc,5,.5)}return 0}
/* Rovo: a meta' vita si apre in due figlie che attaccano a turno */
function guSplit(e){fx.flash(e.x,1.6,e.z,0xff3cac,5,.3);fx.debris(e.x,1.6,e.z,BOSS[2].deb,24,7,.24);shake(.35);SND.ar('bossPhase',e.x);for(const s of[-1,1]){const c=spawnE('mini2b',e.x+s*.8,e.z,{});c.hp=c.hp0=Math.max(1,e.hp*.62);c.Tn=8;c.fs='idle';c.cd=.7+(s>0?1.2:0);c.ph=s*1.6;c.bx0=s*2.2;c.ft=0;c.n=0;c.gro=1;c.rage=0}guEnd(e);e.dead=true;return 0}
/* tutto cio' che una mossa lascia in giro */
function guEnd(e){guFree(e);if(e.fs==='mv'){e.fs='idle';e.cd=.6;e.mt=e.mp=e.q0=0;e.tchg=0}/* pezzi tolti a meta' mossa (pulizia della pista): la mossa si interrompe */if(e.sp2){for(const m of e.sp2)guPut('spk',m);e.sp2=null}e.nd=e.hs=null;for(let i=GU.th.length-1;i>=0;i--)if(GU.th[i].e===e){guPut(GU.th[i].k,GU.th[i].m);GU.th.splice(i,1)}}
const GUH={hpS:0,fnm:''};
function foMini(e,dt){if(e.type==='mini2b'){const L=GUTR;L.length=0;for(const o of enemies)if(!o.dead&&o.type==='mini2b')L.push(o);if(L[0]!==e)return 0;let q=0;for(const o of L)q+=o.hp;GUH.hpS=q/(e.hp0*2);GUH.fnm=foName(e).n;foHud(GUH);fzBegin();const act=L.find(o=>o.fs==='mv');for(const o of L){o.dly=act&&act!==o?1:0;if(guTick(o,dt)===2)for(const q of L)if(q!==o)q.cd=Math.min(q.cd,.45)}}
 else{foHud(e);fzBegin();guTick(e,dt)}
 guThTick(dt);fzEnd();return 0}

/* ---------- animazioni: e.tchg carica 0..1, piu' i segni propri delle mosse; e.dth 0..1 = crollo ---------- */
const GUA=[
(e,dt,yy)=>{const r=e.r,t=e.t,d=e.dth||0,c=gd(e,'ck',e.tchg||0,12,dt),h=gd(e,'hk',e.fl>0?1:0,16,dt),rg=e.fs==='rage'?1:0,cl=gd(e,'clp',e.clap||0,e.clap>0?26:8,dt),mv=e.mvn,go=e.fs==='mv';
 const wk=e.wk?1:0,sf=e.sf||0,st=go&&mv===2&&e.mp>0&&e.mp<3;if(e.stp>0)e.stp-=dt;
 const by=1.95+Math.sin(t*1.7)*.06+wk*Math.abs(Math.sin(t*8.3))*.14-h*.08-d*1.35-(e.stp>0?.35:0)+rg*Math.sin(e.ft*40)*.05;
 r.tr.position.set(0,by,0);r.tr.rotation.set(-.04-c*.05+d*.25+(st?.08:0),gd(e,'yw',st?-e.sd*.12:Math.sin(t*.9)*.1,5,dt),gd(e,'rl',(st?e.sd*.12*sf:0)+wk*Math.sin(t*8.3)*.05+d*.22,8,dt));
 r.head.rotation.set(-.05+c*.22+rg*Math.sin(e.ft*28)*.12+d*.5,clamp((R.x-e.x)*.09,-.35,.35)*(1-d),Math.sin(t*2.3)*.03);r.jaw.rotation.x=.08+Math.max(0,Math.sin(t*3))*.08+c*.35+rg*.6+d*.6;
 /* braccio e magnete appeso: inerzia, lancio, battito a chiusura */
 const fl=gd(e,'flg',e.fling?1:0,e.fling?18:5,dt),lx=.62-c*.25*(go&&mv===0?1:0)+fl*.75-cl*.12+d*.9,ly=Math.sin(t*.7)*.18*(1-c);r.boom.rotation.set(lx,ly,0,'YXZ');
 const L=3.1,tx=Math.sin(ly)*Math.sin(lx)*L,ty=by+.7+Math.cos(lx)*L,tz=-.45+Math.cos(ly)*Math.sin(lx)*L,cb=lerp(1.15,.75,c)+fl*.5+Math.max(0,cl)*.3;
 e.sx=e.sx||0;e.sv=(e.sv||0)+((-e.sx*16-(e.vx||0)*.5)-(e.sv||0)*1.8)*Math.min(.04,dt);e.sx+=e.sv*Math.min(.04,dt)*3;const sw=clamp(e.sx+Math.sin(t*1.9)*.12,-.7,.7),my=Math.max(.9,ty-cb);
 r.mag.position.set(tx+sw*.8,my,tz+fl*1.2);r.mag.rotation.set(fl*-.9,t*.0+Math.sin(t*.8)*.3+c*t*.0,sw*.5+(c>.3?Math.sin(t*46)*.05*c:0));guSeg(r.cab,tx,ty,tz,r.mag.position.x,my+.85,r.mag.position.z,1);
 r.orb.rotation.y+=dt*(1.5+9*c);const os=(.9-.35*c)*(1-d);r.orb.scale.set(os,os,os);const ld=gd(e,'lds',e.ld&&!e.fling?1:0,e.fling?60:14,dt)*(go&&mv===0?1:0);r.load.visible=ld>.03;if(r.load.visible){r.load.scale.setScalar(ld);r.load.rotation.y=t}
 /* quattro zampe: passi alternati, oppure la zampa che pesta */
 for(let i=0;i<4;i++){const s=i%2?1:-1,f=i<2,ph=t*8.3+(i===0||i===3?0:Math.PI),up=wk*Math.max(0,Math.sin(ph))*.7;let fx_=s*(2.05+d*.7),fy=up,fz=(f?1.3:-1.25)+wk*Math.cos(ph)*.45;if(st&&f&&s===e.sd){const u=e.mp===1?sf:1,k=u<.86?E.outC(sat(u/.6)):1-E.inC((u-.86)/.14);fx_=lerp(s*2.05,e.tx-e.x,u<.5?u*2:1);fy=k*3.1;fz=lerp(1.3,-.2-e.z,Math.min(1,u*1.6))}
  guLeg(r.lu[i],r.ll[i],s*1.3,by,f?.75:-.75,fx_,fy+.2,fz,1.5,1.75,s*1,1.3,f?.4:-.4);r.ft[i].position.set(fx_,fy,fz);r.ft[i].rotation.x=wk*Math.sin(ph)*.3+(fy>.8?.5:0)}
 if(SV.fx&&Math.random()<dt*(6+20*rg+10*c))fx.smoke(e.x+(Math.random()<.5?-.75:.75),yy+by+2,e.z-1.3,0x2a2522,1,.45,{vy:1.6});return yy},
(e,dt,yy)=>{const r=e.r,t=e.t,d=e.dth||0,c=gd(e,'ck',e.tchg||0,12,dt),h=gd(e,'hk',e.fl>0?1:0,16,dt),rg=e.fs==='rage'?1:0,bl=e.blow||0,lf=gd(e,'lfs',e.lift||0,9,dt),go=e.fs==='mv',v2=go&&e.mvn===2;
 r.tr.position.y=.2+Math.sin(t*1.6)*.12-d*.5;r.tr.rotation.set(0,Math.sin(t*.7)*.12,clamp(-(e.vx||0)*.05,-.2,.2)+d*.2);
 r.rb.forEach((q,k)=>{q.rotation.y=Math.sin(t*(.9+k*.2)+k)*.22+(k%2?-1:1)*rg*e.ft*2+c*(k%2?-.3:.3);q.rotation.x=Math.sin(t*1.3-k)*.05+d*(.3+k*.2);q.position.y=[1.55,2.1,2.55][k]*(1-d*.62)+Math.sin(t*1.6-k*.7)*.04;const s=1+.1*lf+.06*Math.sin(t*1.6-k)-d*.12;q.scale.set(s,1-d*.4,s)});
 /* si piega indietro per soffiare e scatta in avanti quando la bolla parte */
 const pf=gd(e,'pfs',go&&e.mvn===0?bl:0,10,dt),snap=go&&e.mvn===0&&bl<.2&&e.mp?1:0,sn=gd(e,'snp',snap,14,dt);
 r.to.position.y=2.5*(1-d*.55)+Math.sin(t*1.6-1)*.05;r.to.rotation.set(-.22*pf+.35*sn-.2*lf+d*.7+h*.06+rg*Math.sin(e.ft*30)*.05,clamp((R.x-e.x)*.05,-.2,.2)+(v2?Math.sin(t*2)*.1:0),Math.sin(t*1.1)*.04);
 r.head.rotation.set(-.1-.15*lf+.25*pf-.2*sn+d*.6,Math.sin(t*.9)*.12*(1-c),Math.sin(t*1.3)*.05);const ps=1+pf*.12;r.head.scale.set(ps,1,ps);r.brd.rotation.x=Math.sin(t*2.2)*.1-.3*sn+.1;r.brd.rotation.z=Math.sin(t*1.7)*.08;
 /* canna: bassa in avanti quando soffia, alzata come una bacchetta per vetrata e prisma */
 const px=lerp(1.75,.25,lf)+pf*-.25+sn*.1+d*.9,pz=lerp(0,Math.sin(t*3)*.12,lf);r.pip.position.set(.05,lerp(1.18,1.05,lf),lerp(.62,.85,lf));r.pip.rotation.set(px,0,pz);
 const bs=(go&&e.mvn===0?(e.mp===0?.35+.75*bl:.2+.9*bl):.42+.05*Math.sin(t*3)+.25*lf*(1+.2*Math.sin(t*20)))*(1-d);r.bub.scale.setScalar(Math.max(.01,bs));r.bub.position.y=2.35+.72*bs;r.bub.rotation.y=t*1.4;
 for(let i=0;i<2;i++){const s=i?1:-1,q=i?.55:1.25,hx=.05-Math.sin(pz)*q,hy=r.pip.position.y+Math.cos(px)*q,hz=r.pip.position.z+Math.sin(px)*q;guLeg(r.au[i],r.al[i],s*.72,.85,.05,hx+s*.12,hy,hz,.9,.9,s*1,-.7,-.2)}
 if(SV.fx&&Math.random()<dt*(5+14*c))SG.add({x:e.x+rnd(-1.2,1.2),y:yy+rnd(.4,4),z:e.z+rnd(0,1),vx:0,vy:-.5,vz:0,life:.9,s0:.09,s1:0,c:CC(0xdff6ff),k:.8,scroll:1});return yy},
(e,dt,yy)=>{const r=e.r,t=e.t+(e.ph||0),d=e.dth||0,c=gd(e,'ck',e.tchg||0,12,dt),h=gd(e,'hk',e.fl>0?1:0,16,dt),k=e.type==='mini2b'?.66:1,g=e.gro==null?1:e.gro,go=e.fs==='mv',mv=e.mvn;r.body.scale.setScalar(Math.max(.02,k*g));
 const dg=gd(e,'dgs',e.dig?1:0,6,dt),by=1.2+Math.sin(t*2)*.07-dg*.42-d*.75-h*.06;r.tr.position.set(0,by,-.2);r.tr.rotation.set(Math.sin(t*1.4)*.05+dg*.2+d*.2,Math.sin(t*.8)*.16,Math.sin(t*1.9)*.05);const sq=1+.04*Math.sin(t*3)+c*.05;r.tr.scale.set(sq,2-sq,sq);
 const vw=Math.abs(e.vx||0)>.25?1:.35;for(let i=0;i<6;i++){const s=i%2?1:-1,j=i>>1,ph=t*7+i*2.1,a=(j-1)*.95,X=s*(1.55+(j===1?.35:0)+d*.5),Z=Math.sin(a)*1.7,up=Math.max(0,Math.sin(ph))*.42*vw*(1-dg)*(1-d);guLeg(r.lu[i],r.ll[i],s*.7,by-.15,Z*.45-.2,X+Math.cos(ph)*.16*vw,up-dg*.35,Z,1,1.25,s*.7,1.5,(j-1)*.4)}
 /* testa: a riposo dondola in alto, per mordere si raccoglie e poi arriva fino al rover */
 const bt=e.bite||0,cf=Math.max(0,-bt),bz=Math.max(0,bt),K=1/(k*g||1),hx=lerp(Math.sin(t*1.1)*.35+clamp((R.x-e.x)*.08,-.3,.3),((e.tx||0)-e.x)*K,bz),hy=lerp(3.1+Math.sin(t*1.7)*.12+cf*.35-dg*.7-d*2.2,.85*K,bz),hz=lerp(.75-cf*1.3+dg*.5+d*.9,(-.55-e.z)*K,bz);
 r.head.position.set(hx,hy,hz);r.head.rotation.set(lerp(.12+cf*.2+dg*.7+d*1.1,.25,bz)+h*.15,clamp((R.x-e.x-hx)*.12,-.5,.5)*(1-bz),Math.sin(t*1.3)*.1+bz*(e.mt||0)*3);guRope(r.nk,0,by+.55,.15,lerp(0,hx*.4,bz),lerp(by+2.1,by+1.7,bz),lerp(-.55-cf*.4,hz*.45,bz),hx,hy,hz-.4,.5,.1*(1-bz),t);
 /* petali: respirano, si chiudono prima del morso e si spalancano nello scatto */
 const op=gd(e,'pop',cf>.05?.12:bz>.3?1.15:dg?.45:.72+.12*Math.sin(t*2.4)+(e.fs==='rage'?.3:0)-d*.5,bz>.3?30:9,dt);r.pet.forEach((q,i)=>{const o=q.userData.o;q.rotation.x=-(o?op*1.15:op*.8)-.05*Math.sin(t*5+i)-(o?0:.06)});
 /* fruste */
 const wh=go&&mv===0?e.whp||0:0,wu=Math.max(0,-wh),wd=Math.max(0,wh);for(const s of[0,1]){const q=s?1:-1,ax=q*.7,ay=by+.5,x=e.wx?e.wx[s]:0,g2=s?1:-1;let bx=q*(1.9+.3*Math.sin(t*1.3+s)),by2=1.7+.5*Math.sin(t*1.9+s*2)+wu*2.6-d*1.4,bzz=.9+.4*Math.cos(t*1.5+s)-wu*.9,cx=q*1.9,cy=by+2+wu*1.4,cz=.2-wu*.9;
  if(wd>0){const tx=(x+g2*.6-e.x)*K,tz=(1.4-e.z)*K,mx=(x-g2*3.1-e.x)*K,mz=(-8.5-e.z)*K;bx=lerp(bx,tx,wd);by2=lerp(by2,.18,wd);bzz=lerp(bzz,tz,wd);cx=lerp(cx,mx,wd);cy=lerp(cy,1.4,wd);cz=lerp(cz,mz*1.05,wd)}
  if(dg>.05){bx=lerp(bx,q*2.1,dg);by2=lerp(by2,-.1,dg);bzz=lerp(bzz,1.7,dg)}
  guRope(r.arm[s],ax,ay,.1,cx,cy,cz,bx,by2,bzz,.5,.16*(1-wd)*(1-dg),t+s*2);const l=r.arm[s][6];r.bld[s].position.set(bx,by2,bzz);r.bld[s].quaternion.copy(l.quaternion)}
 return yy},
(e,dt,yy)=>{const r=e.r,t=e.t,d=e.dth||0,c=gd(e,'ck',e.tchg||0,12,dt),h=gd(e,'hk',e.fl>0?1:0,16,dt),rg=e.fs==='rage'?1:0,go=e.fs==='mv',mv=e.mvn,air=e.fs==='in'&&!e.lnd?1:0,ld=gd(e,'lnk',e.lnd&&e.ft<1.75?1:0,e.lnd&&e.ft<1.75?30:5,dt);
 const hm=go&&mv===0?e.hmr||0:0;if(e.stk>0)e.stk-=dt;const up=hm>0&&!(e.stk>0)?(hm<.72?E.outC(hm/.72):1-E.inC((hm-.72)/.28)):0,u=gd(e,'hup',go&&mv===0&&e.mp===0?up:0,e.stk>0?60:26,dt),fire=go&&mv===2;
 const by=1.55+Math.sin(t*1.5)*.05-ld*.7-d*.7-h*.05+(go&&mv===0?-(1-u)*.22:0);r.tr.position.set(0,by,0);
 const lean=.12+ld*.5+d*.75+(go&&mv===0?lerp(.55,-.18,u):0)+(fire?-.22*c+(e.mp===1?.35:0):0)+(go&&mv===1?-.1:0)+h*.05,tw=go&&mv===0?gd(e,'htw',clamp((e.hx-e.x)*.13,-.55,.55),12,dt):gd(e,'htw',go&&mv===1&&e.mp===0?Math.sin(e.mt*(5+7*c))*.35*c:Math.sin(t*.8)*.08,8,dt);
 r.to.rotation.set(lean,tw,Math.sin(t*1.5)*.03+rg*Math.sin(e.ft*34)*.05);r.head.rotation.set(-lean*.7+(fire?-.3*c:0)+rg*-.5*Math.sin(sat(e.ft)*Math.PI)+d*.4,clamp((R.x-e.x)*.07,-.35,.35)-tw*.6,Math.sin(t*1.1)*.04);
 const dor=gd(e,'drs',Math.max(e.dor||0,rg*.6,.06+.05*Math.sin(t*4)),fire&&e.mp===1?30:7,dt);r.dr[0].rotation.y=-dor*2.1;r.dr[1].rotation.y=dor*2.1;for(const f of r.fl){const q=(.8+Math.random()*.5)*(1+1.3*c+rg)*(1-d);f.scale.set(1+c*.5,Math.max(.01,q),1+c*.5)}
 for(let i=0;i<2;i++){const s=i?1:-1,st=Math.abs(e.vx||0)>.4?Math.max(0,Math.sin(t*7+i*Math.PI))*.35:0,X=s*(.85+d*.15),Z=.1+(air?-.3:0)-d*.5*(i?1:0),Y=st+(air?.5*i:0);guLeg(r.lu[i],r.ll[i],s*.5,by-.2,0,X,Y+.3,Z,.85,.85,s*.35,.1,1);r.ft[i].position.set(X,Y,Z);r.ft[i].rotation.set(air?.5:0,s*.15,0)}
 /* spalle nel mondo del busto (rotazione semplice) */
 const cy=Math.cos(lean),sy=Math.sin(lean),ct=Math.cos(tw),sn=Math.sin(tw),SX=(x,y,z)=>x*ct+(z*cy+y*sy)*0+z*sn,sh=(s)=>{const x=s*1.42,y=1.45,z=0,y1=y*cy-z*sy,z1=y*sy+z*cy;return[x*ct+z1*sn*0+0,by+.15+y1,z1-x*sn*0-s*1.42*sn]};
 {/* destra: martello */const a=sh(1),lx=go&&mv===0?clamp(e.hx-e.x,-3.4,3.4):0;let X,Y,Z,hx2,hy2,hz2;if(go&&mv===0&&e.mp===0){X=lerp(lx*.55+.5,1.2+lx*.15,u);Y=lerp(1.15,4,u);Z=lerp(1.9,-.2,u);hx2=lerp(lx,1+lx*.25,u);hy2=lerp(.55,5.4,u);hz2=lerp(4.2,-1.7,u)}else{const k=Math.sin(t*1.5)*.06;X=2.05;Y=1.45+k+(rg?1.6:0)-d*.9;Z=.95;hx2=2.25+(rg?.2:0);hy2=(rg?4.3:.62)-d*.2;hz2=rg?.4:2.3}
  if(air){X=1.9;Y=4;Z=.2;hx2=1.4;hy2=5.6;hz2=-.9}else if(ld>.1&&!go){X=lerp(X,1.2,ld);Y=lerp(Y,1,ld);Z=lerp(Z,1.6,ld);hx2=lerp(hx2,.6,ld);hy2=lerp(hy2,.5,ld);hz2=lerp(hz2,3.6,ld)}
  guLeg(r.au[1],r.al[1],a[0],a[1],a[2],X,Y,Z,1.1,1.15,1,-.3,-.9);const dx=hx2-X,dy=hy2-Y,dz=hz2-Z,l=Math.hypot(dx,dy,dz)||1;guSeg(r.ham,X,Y,Z,X+dx/l*2,Y+dy/l*2,Z+dz/l*2,2);r.ham.scale.y=1}
 {/* sinistra: tiene l'incudine appesa, oppure la fa girare con la catena (l'oggetto e' e.av) */const a=sh(-1),sp=go&&mv===1&&e.av,X=sp?-1.7:-2.05,Y=sp?2.2+(e.mp===0?.5*c:0):1.6+Math.sin(t*1.5+1)*.06-d,Z=sp?.7:.7;guLeg(r.au[0],r.al[0],a[0],a[1],a[2],X,Y,Z,1.1,1.15,-1,-.3,-.9);r.anv.visible=!sp;r.anv.position.set(X-.05,Math.max(0,Y-1.75),Z+.35);r.anv.rotation.set(d*.4,.5+Math.sin(t*1.2)*.1,Math.sin(t*1.5)*.06)}
 if(SV.fx&&Math.random()<dt*(8+20*c+20*rg))SG.add({x:e.x+rnd(-.8,.8),y:yy+by+rnd(.6,1.6),z:e.z+1,vx:rnd(-.6,.6),vy:rnd(1,2.6),vz:.6,life:.7,s0:.13,s1:0,c:CC(Math.random()<.5?0xffb000:0xff6a00),k:.9,scroll:0});return yy},
(e,dt,yy)=>{const o=e.own&&!e.own.dead?e.own:e,r=e.r,fi=e.fi||0,t=e.t+fi*1.7,d=e.dth||0,c=gd(e,'ck',e.tchg||0,12,dt),h=gd(e,'hk',e.fl>0?1:0,16,dt),dv=gd(e,'dvs',e.dvp||0,14,dt),cs=gd(e,'css',e.cst||0,8,dt),g=(e.gro==null?1:e.gro)*(1-d*.9),rg=o.fs==='rage'?1:0;r.body.scale.set(Math.max(.02,g),Math.max(.02,g*(1+d*.8)),Math.max(.02,g));
 yy+=(e.jy||0);r.tr.position.y=.55+Math.sin(t*1.8)*.16+cs*.35;r.tr.rotation.set(dv*1.15-c*.08*(1-dv)+h*.08,d*9+rg*Math.sin((o.ft||0)*3)*.5,clamp(-(e.vx||0)*.04,-.35,.35));
 r.rb.forEach((q,k)=>{q.rotation.y=(k%2?-1:1)*t*(.35+k*.12)*(1+rg*3);q.rotation.x=Math.sin(t*1.4-k*.6)*.07;const s=1+.08*Math.sin(t*1.8-k)+cs*.18+dv*-.15;q.scale.set(s,1+dv*.35,s)});
 const be=t==='mini4'?0:0,p=Math.abs(Math.sin(e.t*4.2)),hs=e.type==='mini4'?.95+.5*p+rg*.4:.85;r.hrt.scale.setScalar(hs);r.hrt.rotation.y=t*1.5;
 r.head.rotation.set(-.05+c*.12-dv*.9,clamp((R.x-e.x)*.06+(e.gz||0)*.12,-.4,.4),[.12,-.14,0][fi]+Math.sin(t*1.2)*.06);r.hal.rotation.z=Math.sin(t*.6)*.25+cs*t*.0+c*.4*Math.sin(t*3);for(let k=0;k<3;k++)r.fc[k].visible=k===fi;
 /* mani: a riposo raccolte, alte per dirigere le stelle, avanti quando si tuffa */
 for(const s of[0,1]){const q=s?1:-1,a=t*1.5+s*2.1,m=r.hnd[s];m.position.set(q*(1.35+.12*Math.sin(a)+cs*.45-dv*.55-d*.6),r.tr.position.y+2.1+.18*Math.cos(a*1.1)+cs*(1.2+.25*Math.sin(t*9+s))+c*.2-dv*.9,.45+.1*Math.sin(a)+dv*2.3);m.rotation.set(-.35-dv*1.4+cs*-.3,q*-.35,q*(-.25-cs*.5)+Math.sin(a)*.12)}
 if(SV.fx&&Math.random()<dt*7)SG.add({x:e.x+rnd(-1,1),y:yy+rnd(.4,4),z:e.z+rnd(-.4,.6),vx:0,vy:.5,vz:0,life:.9,s0:.1,s1:0,c:CC(fi===1?0xd8fff0:0xff7ae0),k:.8,scroll:1});return yy}];
/* crollo: il corpo resta in scena mentre il premio si prepara, poi torna nel pool */
function guCorpse(e){guCorpseEnd();GU.cr={e,t:0,m:e.m,pk:e.pk,T:1.25,bm:0}}
function guCorpseTick(dt){const c=GU.cr;if(!c)return;const e=c.e,m=c.m;if(!c.on){if(m.visible&&m.parent)return;/* il ciclo dei nemici non l'ha ancora riposto */c.on=1;const a=pools[c.pk],i=a?a.indexOf(m):-1;if(i>=0)a.splice(i,1);m.visible=true;if(!m.parent)scene.add(m)}c.t+=dt;e.t+=dt;e.fl=0;m.userData.b.emissive.setHex(0);e.tchg=0;e.vx=0;e.fs='x';e.jy=damp(e.jy||0,0,8,dt);e.dth=E.ioC(sat(c.t/c.T));const pl=+e.type.charAt(4);m.position.set(e.x,GUA[pl](e,dt,0),e.z+=S*dt*.35);
 if(c.t>c.bm*.2&&c.t<c.T){c.bm++;fx.debris(e.x+rnd(-1.3,1.3),rnd(.6,3.4),e.z+rnd(-.4,1),BOSS[pl].deb,5,5,.18);fx.flash(e.x+rnd(-1.2,1.2),rnd(.8,3.4),e.z+1,e.d.acc,1.6,.2)}
 if(c.t>=c.T){explode(e.x,1.4,e.z,e.d.acc,1.8,{debris:BOSS[pl].deb});fx.ring(e.x,.06,e.z,e.d.acc,4,.5);SND.boom(e.x,e.z,1.2);shake(.3);guCorpseEnd()}}
function guCorpseEnd(){const c=GU.cr;if(!c)return;GU.cr=null;if(c.on){c.e.dth=0;put(c.pk,c.m)}}
/* le geometrie si creano una volta sola, prima della tappa: nessuno scatto all'entrata */
function guWarm(pl){const t=['mini'+pl];if(pl===2)t.push('mini2b');if(pl===4)t.push('mini4b');for(const k of t)if(!(pools['e'+k]&&pools['e'+k].length)&&!enemies.some(e=>e.type===k)){const n=k==='mini2b'||k==='mini4b'?2:1,L=[];for(let i=0;i<n;i++)L.push(get('e'+k,()=>buildEnemy(k)));for(const m of L)put('e'+k,m)}}
