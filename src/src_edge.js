//@@DATA
/* LUOGHI AI BORDI (6.3.0, richiesta utente: meno ripetizioni, piu' chiari, coerenti con la storia). Ogni zona e' UN posto preciso con oggetti suoi.
   EDZ[pianeta][zona]: r = cio' che resta sull'anello di 170 m (terreno e orizzonte) col numero totale; f = riempitivo nei vuoti (pf passo in metri);
   s = scene: "lunghezza modello>distanza modello<distanza": > lato principale, < l'altro lato (i lati si scambiano a caso, tranne con lk). Una scena senza modelli e' un respiro. */
const EDZ=[
[/* ROBIGO, estraeva. Le macchine girano ancora per nessuno */
 {r:'edge30 dune12 sea8',f:'tire scrap',pf:30,s:['40 r_pipe>9 r_pipe>27 r_pump<20','46 r_pump>8 r_pump>22 r_pump>36','30 r_wheel>14','40 r_pipe<9 r_pipe<27 r_wheel>22','24 r_pump<12 drums>14']},
 {r:'edge30',f:'scrap',pf:60,s:['34 r_cliff>8.5 r_cliffb>25.5 r_cliffc<8.5 r_cliffb<25.5','51 r_cliffb>8.5 r_cliffc>25.5 r_cliff>42.5 r_rope<12 r_rope<36 r_cart<24','34 r_cliffc>8.5 r_cliffb>25.5 tower<16','51 r_cliffb>8.5 r_cliff>25.5 r_cliffb>42.5 r_rope<12 r_rope<36 r_pump<25','34 r_cliffb>8.5 r_cliffc>25.5 r_cliffb<8.5 r_cliff<25.5']},
 {r:'edge30 dune5 sea4',f:'scrap tire scrap',pf:13,s:['28 r_grave>9 r_grave<18','32 r_nest>14 wreck<18','36 wreck>6 wreck>17 wreck>28 r_nest<18','32 r_bagger>15 tire<9','30 r_wheel>14 r_grave<11']},
 {r:'edge30 dune16 sea5',f:'drums',pf:28,s:['34 r_homes>9 r_homes>24 r_homes<16','30 r_tram>14','36 tower>16 r_homes<20','28 r_homes<12 r_cart>14','30 r_tram<14 r_pump>16']},
 {r:'edge18',f:'drums scrap',pf:22,s:['30 r_ladle>13 r_still<15','34 stacks>16 r_ladle<13','34 factory>16 r_ladle<20','32 r_pipe<14 r_still>13']},
 {r:'edge30 dune5 sea4',f:'scrap tire',pf:18,s:['36 r_train>18','36 wreck<9 wreck<23 r_bagger>16','34 r_nest<15 r_train>18','30 r_cart>9 r_cart>21 wreck<15']}],
[/* MANES, conservava. Tutto e' fermo a meta' gesto */
 {r:'edge30 drift12 range8',f:'shards',pf:26,s:['36 m_queue>8 m_queue>24 head<18','32 m_bell>14 stele<18','32 colossus>16 m_queue<15','28 arch>12 m_folk<13','22 stele>10']},
 {r:'edge32 drift20 range6',f:'stele',pf:30,s:['32 m_beacon>14 m_folk<16','30 m_tower<13 head>16','26 temple>13','30 m_beacon<14 m_tower>16','22 stele<8 stele>14']},
 {r:'edge28 drift4 range8',f:'seracs shards',pf:15,s:['34 m_city>15 glacier<14','30 m_dinner>13 seracs<15','32 glacier>14 m_dinner<16','28 m_city<13 seracs>10']},
 {r:'edge28 drift4 range7',f:'shards',pf:8,s:['28 m_shelf>12 m_shelf<15','30 m_vault>14','30 temple<14 m_shelf>13','26 m_shelf<12 m_vault>14','20']},
 {r:'edge20 range8',f:'shards',pf:40,s:['28 m_boat>9 m_boat<19','30 m_boat<10 m_folk>18','32 m_beacon>14 m_boat<10 m_boat<23','26 head>12 m_boat<14']},
 {r:'edge28',f:'shards seracs',pf:12,s:['30 m_niche>13 m_niche<16','30 runewall>11 runewall<19','30 m_vault<13 m_niche>16','28 m_bell<14 runewall>14']}],
[/* PERSONA, faceva crescere. Non si e' piu' fermata */
 {r:'edge30 fern12 canopy8',f:'tree wall palm roots',pf:10,s:['32 p_totem>9 p_totem<9 hokora>23','30 p_drum>13','32 p_masks<13 p_house>18','30 hokora<10 p_drum>17','20']},
 {r:'edge30 fern12 canopy10',f:'tree wall wall',pf:10,s:['36 p_bridge>17','36 p_bridge<17 p_house>18','30 p_house>13 p_house<17','22']},
 {r:'edge28 fern12 canopy8',f:'palm pond wall',pf:9,s:['34 p_terrace>15 p_gourd<10','34 p_terrace<15 p_totem>20','28 p_gourd>9 p_glass<15','20 p_gourd<10']},
 {r:'edge30 fern12 canopy10',f:'bamboo bamboo wall',pf:9,s:['38 sanct>17','38 pagoda<17','32 hokora>8 hokora>19 hokora<14','20']},
 {r:'edge30 fern12 canopy8',f:'roots wall tree',pf:11,s:['32 p_bloom>14','32 p_facetree<14','34 p_bloom<13 p_facetree>20','24 p_masks>12']},
 {r:'edge28 fern14 canopy8',f:'palm pond pond',pf:10,s:['32 p_lotus>12 p_lotus<20','32 p_glass>14 p_lotus<16','28 p_drum<13 p_lotus>15','20']}],
[/* FAVILLA, bruciava. Il fumo ha spento il sole */
 {r:'edge30 ridge6 range6',f:'rocks',pf:20,s:['38 f_lamps>10 f_lamps>27.6 f_ash<18','30 f_swing>14 f_ash<16','32 f_ash>14 f_lamps<16','26 f_swing<13 f_lamps>13']},
 {r:'edge30 ridge5 range6',f:'rocks stream',pf:17,s:['34 f_canal>9 f_canal>25','36 falls>16 f_canal<9 f_canal<25','30 f_turbine>14 stream<13','34 f_canal>9 f_canal>25 falls<18']},
 {r:'edge30 ridge6 range6',f:'vents rocks vents',pf:14,s:['32 f_stack>15','32 f_cooler<15','34 f_stack<15 f_cooler>18','22']},
 {r:'edge30 ridge6 range6',f:'columns',pf:12,s:['50 f_line>12 f_line>36 f_core<24','34 f_core>16','50 f_line<12 f_line<36 f_turbine>25','22']},
 {lk:1,r:'edge12 range4',f:'',pf:50,s:['34 f_mirror>12','36 f_suntower>14 f_mirror>28','34 f_core>15','30 f_suntower>14','32 f_stack>15']},
 {r:'edge30 ridge5 range6',f:'rocks',pf:28,s:['32 f_ash>13 f_swing<16','28 f_lamps<13','32 f_ash<11 f_ash>22','30 f_line>12 f_lamps<18']}],
[/* AUGURA: nessuna civilta', solo cio' che torna */
 {r:'edge30 rocks10 spire4 star18 starF18',s:['36 a_whale>19 a_shell<16','28 a_coral>8 a_coral<18','30 a_shell>12 arch<15','34 a_whale<19 a_coral>16']},
 {r:'edge30 rocks6 spire3 star46 starF42',s:['30 a_basin>13','30 a_basin<9 a_basin>21','24 a_coral<12','22']},
 {r:'edge30 rocks8 spire4 star14 starF16',s:['30 a_mirror>12','30 a_mirror<10 a_mirror>21','30 a_ribs>13 a_mirror<15','26 arch<12 a_mirror>14']},
 {r:'edge30 rocks10 spire4 float14 star14 starF14',s:['28 a_islr>8 a_islm<17','28 a_islp>8 a_islf<18','28 a_islm>8 a_islr<18','28 a_islf>8 a_islp<17']},
 {r:'edge30 rocks10 star10 starF10',s:['30 a_coral>8 a_ribs<17','30 a_lid>14','30 a_basin<13 a_shell>17','28 a_coral<9 a_lid>17']},
 {r:'edge30 rocks10 spire3 star16 starF16',s:['32 a_lid>13 a_coral<20','30 a_relics>13','36 a_whale<19 a_lid>17','26 a_relics<12']}]];
/* posa di ogni modello: x min, x max, scala min, scala max, quanto si gira verso chi arriva, rotazione casuale, meta' lunghezza, quota, ondeggio, larghezza (se c'e', a destra si gira di mezzo giro per mostrare il muso a chi arriva) */
const EDM={r_pipe:[5.9,5.9,1,1,0,0,9],r_wheel:[6,7.6,.9,1.1,.75,.2,6],r_cliff:[6.1,6.1,1,1,0,0,8.6],r_cliffb:[6.1,6.1,1,1,0,0,8.6],r_cliffc:[6.1,6.1,1,1,0,0,8.6],r_rope:[6.2,6.2,1,1,0,0,2],r_grave:[5.7,6.4,1,1.12,.25,.12,5],r_tram:[6,6.6,.95,1.05,.3,.08,7],r_ladle:[6.2,7,.95,1.1,.5,.12,5],r_train:[5.8,6.4,1,1.1,.1,.06,9],r_nest:[6.4,7.6,.9,1.15,.55,.15,6],
 r_bagger:[8.6,10,.95,1.05,.35,.12,8],r_pump:[6.4,7.6,1,1.15,.6,.15,5],r_still:[7.4,9,.95,1.1,.3,.12,6],r_homes:[6.6,7.8,.95,1.08,.35,.12,6],r_cart:[5.6,6.2,.95,1.05,.15,.1,5],
 drums:[5.6,6.8,.9,1.2,0,3,2],scrap:[5.8,8.4,.9,1.25,0,3,3],tire:[6.4,8.5,.75,.95,.6,.5,2],wreck:[7,8.4,.95,1.1,.5,.3,4],factory:[9,11,.95,1.1,.35,.1,8],stacks:[10,12.5,1,1.15,.3,.15,6],tower:[8.5,10.5,1,1.1,.4,.15,5],
 m_queue:[5.6,6,1.05,1.15,.06,.04,7.5],m_beacon:[6.4,8,.95,1.1,.35,.15,4],m_dinner:[6.8,7.6,1,1.1,1,.1,5.5],m_bell:[6,7.2,1,1.12,.3,.15,4.5],m_shelf:[6,6.8,1,1.08,.42,.08,7],m_boat:[6,7.6,1.1,1.25,.35,.25,4.5],m_tower:[6.6,8,.95,1.1,.45,.12,4],
 m_folk:[5.5,6.2,1.2,1.35,.35,.15,4],m_niche:[7,8,.95,1.05,.38,.06,6],m_city:[8.6,10,1,1.15,.35,.15,7],m_vault:[7.2,8.6,1,1.1,.3,.2,4],
 shards:[5.6,9,.8,1.35,0,3,2],stele:[5.8,7.4,1,1.25,.5,.25,3],head:[7,8.4,1,1.15,.65,.15,4],runewall:[6.8,8,.95,1.1,.35,.08,6],arch:[8,10,1,1.1,.4,.12,6],glacier:[9.5,12,.95,1.15,.2,.12,8],seracs:[7.6,10.5,.9,1.15,.2,.5,4],temple:[10,12,1,1.1,.35,.1,8],colossus:[10,12.5,1,1.12,.6,.1,5],
 p_totem:[5.9,6.8,.95,1.1,.7,.1,3.5],p_facetree:[6.2,7.2,1,1.1,.4,.15,6],p_bridge:[6.2,7,1,1.05,.05,.04,11],p_terrace:[5.8,6.4,1,1.08,.2,.06,7.5],p_bloom:[6.2,7.2,1.15,1.35,.5,.2,5.5],p_lotus:[5.8,6.6,1,1.12,.35,.15,6],p_drum:[6,6.8,1,1.1,.6,.1,6],
 p_house:[7.4,8.8,.95,1.12,.45,.2,5],p_glass:[7,8.4,.95,1.08,.4,.3,6],p_masks:[6,7,.95,1.1,.6,.12,4],p_gourd:[6,7,.95,1.08,.35,.15,5.5],
 roots:[6.4,8.5,.85,1.1,0,.5,4],tree:[8.2,11,.9,1.25,0,3,3],palm:[6,8.4,.85,1.15,0,.4,2],bamboo:[7,10,.9,1.15,0,3,3],wall:[10.4,13.5,.95,1.25,0,.4,4],pond:[5.6,7.4,.9,1.2,0,.4,3],hokora:[5.8,6.8,1.05,1.2,.5,.1,3.5],sanct:[4.85,4.85,1,1,0,.04,10],pagoda:[4.85,4.85,1,1,0,.04,10],
 f_lamps:[5.4,5.4,1,1,0,0,8.8],f_canal:[6.3,6.3,1,1,0,0,8],f_core:[6.6,7.6,1,1.1,.25,.2,6],f_mirror:[6,6.8,1,1.08,.1,.05,8],f_suntower:[6.6,8,1,1.1,.3,.2,5],f_swing:[5.8,6.6,1.05,1.15,.45,.1,6.5],f_stack:[7,8.4,1,1.1,.25,.12,6.5],f_line:[6.4,6.4,1,1,0,0,3],
 f_cooler:[9.5,11.5,1,1.12,.3,.15,7],f_turbine:[6.6,7.8,1,1.1,.45,.12,5],f_ash:[6.4,7.6,1,1.1,.35,.12,6],
 rocks:[5.6,8.4,.8,1.25,0,3,2],stream:[5.8,7.6,.9,1.1,.2,.2,5],falls:[7.4,9.5,1,1.15,.4,.15,6],columns:[6.4,9.5,.95,1.25,0,3,3],vents:[6,8.6,.9,1.25,0,3,3],
 a_basin:[7.4,9.4,1,1.2,.3,.4,4.5],a_mirror:[7,8.6,1,1.15,1.0,.15,6,.4,.3],a_islr:[8.4,10.4,1,1.2,.5,.25,3.5,4.2,.35],a_islm:[8,10,1,1.2,.4,.25,3.5,4.2,.35],a_islp:[8,10,1.05,1.25,.75,.15,3.5,4.2,.35],a_islf:[8,10,1.05,1.25,.4,.25,3.5,4.2,.35],a_whale:[6.6,7.6,1,1.12,.12,.08,13,0,0,7.2],a_lid:[7,8.6,1,1.15,1.0,.12,5.5],a_coral:[7,9.4,.95,1.15,.2,.4,4],
 a_shell:[8,10,1,1.2,.35,.25,4,-.1],a_relics:[8,10,.95,1.1,.3,.25,5,0,.12],a_ribs:[9.4,11,.95,1.1,.2,.15,6,-.1]};
//@@CODE
/* ================= REGISTA DEI BORDI =================
 Le scene passano una volta: ED.z e' la quota z gia' riempita, che scorre col mondo; quando si avvicina si pesca la scena dopo da un mazzo mescolato (mai la stessa due volte di fila).
 Ogni pezzo di modello e' un livello di BD con L.st=1 (InstancedMesh con posti liberi): dietro la camera l'oggetto si butta, non torna in fondo. */
const ED={P:null,L:new Map(),z:0,z0:14,dk:[],la:-1,fl:1,zi:0,pl:0},EDFAR=-152;
const edZone=pl=>{const s=WV.src;return Math.max(0,s?WVAR[pl].indexOf(s):0)};
const edRing=pl=>{const o={};for(const q of EDZ[pl][edZone(pl)].r.split(' ')){const m=/^(\D+)(\d+)$/.exec(q);o[m[1]]=+m[2]}return o};
/* scena letta una volta sola: {n lunghezza, it:[[modello, lato, distanza]]} */
const edRead=z=>z.S||(z.S=z.s.map(q=>{const a=q.split(' ');return{n:+a[0],it:a.slice(1).map(w=>{const m=/^(\w+)([<>])([\d.]+)$/.exec(w);return[m[1],m[2]==='>'?1:-1,+m[3]]})}}),z.F=z.f?z.f.split(' '):[],z.S);
/* da chiamare in fondo al bordo di ogni pianeta: P = {pre, models, mat, gm, om} */
function edSet(pl,P){ED.P=P;ED.pl=pl;ED.zi=edZone(pl);ED.L.clear();ED.dk.length=0;ED.la=-1;ED.z=ED.z0;edFill()}
/* parti di un modello: [geometria, materiale, moto] */
function edParts(n){const P=ED.P;if(WMD[n]){const g=wmGeo(n),m=g.userData.mov,mt=P.wm||P.mat;return[[g,mt],[g.userData.glow,P.gm],m&&[m,mt,g.userData.mv],m&&[m.userData.glow,P.gm,g.userData.mv]].filter(q=>q&&q[0])}
 const g=fhGeometry(P.pre+n,P.models[n]);return[[g,P.mat],[g.userData.alt,P.om],[g.userData.glow,P.gm]].filter(q=>q[0]&&q[1])}
function edPut(n,side,z){const m=EDM[n];let L=ED.L.get(n);if(!L){const cap=m[4]===0&&m[5]>.3?56:22;L=edParts(n).map(([g,mt,mv])=>{const q=new THREE.InstancedMesh(g,mt,cap);q.count=0;q.frustumCulled=false;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.userData.fh=1;scene.add(q);const l={m:q,it:[],st:1,cap,mv};BD.push(l);return l});ED.L.set(n,L)}
 if(L[0].it.length>=L[0].cap)return;const s=rnd(m[2],m[3]),x=rnd(m[0],m[1]),f=m[4]+rnd(-m[5],m[5]),y=m[7]||0,hid=ptHid(z)?1:0;
 const tw=m[9]&&side>0;for(const l of L){l.it.push({side,x:tw?x+m[9]*s:x,z,y,sx:s,sy:s,sz:s,ry:tw?Math.PI+f:side<0?Math.PI-f:f,bob:m[8]||0,hw:m[6],hid});const k=l.it.length;/* 7.2.3: il posto nuovo parte a scala zero: prima teneva la matrice vuota (o quella di un oggetto passato) e per un fotogramma il modello appariva sulla strada */l.m.instanceMatrix.array.fill(0,k*16-16,k*16);l.m.instanceMatrix.needsUpdate=true;l.m.count=k}}
const EDT=[],EDV=8;/* metri liberi prima di un protagonista: da lontano si deve vedere intero */
/* scena ospite: solo tra quelle con le geometrie gia' fatte (nessuno scatto), senza pareti continue */
const edHas=n=>WMD[n]?WMB.has(n):FHB.geo.has(ED.P.pre+n);
function edGuest(){const A=[];EDZ[ED.pl].forEach((Z,i)=>{if(i===ED.zi||Z.lk)return;for(const q of edRead(Z))if(q.it.length&&q.it.every(w=>!/cliff|canal|lid|lamps|line/.test(w[0])&&edHas(w[0])))A.push(q)});return A.length?pick(A):null}
function edNext(){const Z=EDZ[ED.pl][ED.zi],S=edRead(Z);if(!ED.dk.length){for(let i=0;i<S.length;i++)ED.dk.push(i);for(let i=S.length-1;i>0;i--){const j=rint(0,i),t=ED.dk[i];ED.dk[i]=ED.dk[j];ED.dk[j]=t}if(S.length>1&&ED.dk[ED.dk.length-1]===ED.la)ED.dk.unshift(ED.dk.pop());ED.gu=ED.la<0?0:(ED.gn=(ED.gn||0)+1)%2}
 let q=null;if(ED.gu&&!Z.lk){ED.gu=0;q=edGuest()}if(!q)q=S[ED.la=ED.dk.pop()];const fl=Z.lk?1:ED.fl=Math.random()<.72?-ED.fl:ED.fl,z0=ED.z;EDT.length=0;
 for(const [n,sd,d] of q.it){edPut(n,sd*fl,z0-d);EDT.push(sd*fl,z0-d,EDM[n][6])}
 /* riempitivo solo dove non copre i protagonisti */
 if(Z.F.length)for(const sd of[-1,1])for(let d=rnd(.2,1)*Z.pf;d<q.n;d+=Z.pf*rnd(.75,1.25)){const z=z0-d,n=pick(Z.F);let ok=1;for(let i=0;i<EDT.length;i+=3){const q=z-EDT[i+1],h=EDT[i+2]+EDM[n][6]*.8;if(EDT[i]===sd&&q>-h&&q<h+EDV)ok=0}if(ok)edPut(n,sd,z)}
 ED.z-=q.n+rnd(1,5)*(q.it.some(w=>/cliff|canal|pipe|line|rope/.test(w[0]))?0:1)}
function edFill(){if(!ED.P)return;let g=0;while(ED.z>EDFAR&&g++<20)edNext()}
/* in bdUpd: butta cio' che e' passato, poi riempie in fondo */
function edDrop(L){for(let i=L.it.length-1;i>=0;i--)if(L.it[i].z>12+L.it[i].hw)ptDrop(L,i);L.m.visible=L.it.length>0}
/* geometrie delle zone di questa corsa, pronte prima di partire */
function edWarm(k){if(!ED.P||k==null||!EDZ[ED.pl][k])return;const Z=EDZ[ED.pl][k];for(const q of edRead(Z))for(const w of q.it)edParts(w[0]);for(const n of Z.F)edParts(n)}
