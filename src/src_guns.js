//@@DATA
/* ARMI RIFATTE (5.4.0 e 5.5.0, scelte a voce con l'utente: ogni arma ha un gesto suo). Colpi in GNF, bivi in WFK (src_feel.js), modelli da Blender, suoni in KR (audio.js).
   Gatling: si scalda restando nella stessa corsia. Perforante: ogni nemico in fila la rende piu' forte. Ventaglio: devastante da vicino. Aculei: restano piantati e contagiano.
   5.5.0: Ricerca: aggancia chi ti passa davanti. Lanciafiamme: il fuoco salta da un nemico all'altro. Onda sonica: cancella i colpi e se ne carica. GELO: puo' prendere il posto di una delle due schede (WGEL) */
Object.assign(WFK,{
 gatling:{5:[{n:['Canne roventi','Red-hot barrels'],d:['A pieno regime i colpi incendiano','At full speed your shots set enemies on fire'],ic:'M12 3c4 5 5 7 5 10a5 5 0 0 1-10 0c0-2 1-3 2-5 1 2 2 2 3-5z'},
             {n:['Volano','Flywheel'],d:['Cambiare corsia non la raffredda quasi più','Changing lane barely cools it down'],ic:'M12 4a8 8 0 1 0 8 8M20 4v5h-5'}],
          10:[{n:['Sfogo','Heat vent'],d:['Se ti sposti a pieno regime, il calore esplode davanti a te','Move at full speed and the heat blasts out in front of you'],ic:'M4 12h5M9 6l8 6-8 6M19 5v14'},
              {n:['Traccianti','Tracers'],d:['Un colpo su cinque trapassa tutta la fila','One shot in five pierces the whole line'],ic:'M3 12h18M7 8h3M13 8h3M7 16h3M13 16h3'}]},
 perforante:{5:[{n:['Ricarica lampo','Snap reload'],d:['Se trapassa tre nemici, è subito pronta','Pierce three enemies and it is ready again at once'],ic:'M13 2 6 13h5l-2 9 8-12h-5z'},
                {n:['Sponda','Rebound'],d:['In fondo alla strada rimbalza e torna indietro','At the end of the road it bounces and comes back'],ic:'M5 5h12a4 4 0 0 1 0 9H6M10 10l-4 4 4 4'}],
             10:[{n:['Prisma','Prism'],d:['Dal secondo nemico si apre in tre','From the second enemy it splits in three'],ic:'M12 21v-8M12 13 5 4M12 13l7-9M12 13V3'},
                 {n:['Colpo di grazia','Finisher'],d:['Chi resta con poca vita viene distrutto','Anyone left with little health is destroyed'],ic:'M5 5l14 14M19 5 5 19'}]},
 ventaglio:{5:[{n:['Contraccolpo','Kickback'],d:['Da vicino scaglia indietro i nemici','Up close it hurls enemies back'],ic:'M20 12H6M11 6l-6 6 6 6M21 5v14'},
               {n:['Strozzatura','Choke'],d:['Rosa stretta sulla tua corsia, arriva più lontano','A tight burst in your lane that reaches farther'],ic:'M9 21V9l3-6 3 6v12'}],
            10:[{n:['A bruciapelo','Point blank'],d:['Distruggi da vicino e sei subito pronto a sparare','Destroy up close and you can fire again at once'],ic:'M12 3v6M12 15v6M3 12h6M15 12h6'},
                {n:['Sterzata','Swerve shot'],d:['Ogni cambio di corsia spara una raffica in più','Every lane change fires an extra burst'],ic:'M5 20c0-8 14-6 14-15M14 6l5-2 2 5'}]},
 aculei:{5:[{n:['Veleno','Venom'],d:['Più aculei ha addosso, più il veleno fa male','The more spines stuck in, the worse the venom'],ic:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM12 12v5'},
            {n:['Richiamo','Recall'],d:['Cambia corsia: gli aculei tornano da te e strappano','Change lane: the spines tear free and fly back to you'],ic:'M19 5 9 15M9 8v7h7M5 20h6'}],
         10:[{n:['Istrice','Porcupine'],d:['Al decimo aculeo il nemico scoppia','At the tenth spine the enemy bursts'],ic:'M12 12V3M12 12l8-4M12 12l7 6M12 12l-7 6M12 12 4 8'},
             {n:['Schegge','Splinters'],d:['Ogni aculeo ferisce anche il nemico accanto','Every spine also wounds the enemy next to it'],ic:'M12 21 9 10l3-7 3 7zM5 8l3 4M19 8l-3 4'}]},
 ricerca:{5:[{n:['Doppio aggancio','Double lock'],d:['Resta davanti a un nemico: lo agganci fino a tre volte','Stay in front of an enemy: you lock it up to three times'],ic:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M9 9h6v6H9z'},
             {n:['Grappolo','Cluster'],d:['Ogni missile a segno ne libera due piccoli verso i vicini','Every hit releases two small missiles at the neighbours'],ic:'M12 3v7M12 10 6 17M12 10l6 7M6 21v-4M18 21v-4'}],
          10:[{n:['Salva','Salvo'],d:['Cambia corsia: parte subito una salva sugli agganciati','Change lane: a salvo leaves at once for every locked enemy'],ic:'M5 20V9l2-4 2 4v11M15 20V9l2-4 2 4v11'},
              {n:['Testata','Warhead'],d:['Col mirino pieno parte un razzo gigante che esplode','With every lock filled, a giant rocket flies out and explodes'],ic:'M9 21V9l3-6 3 6v12zM5 21l4-5M19 21l-4-5'}]},
 fiamma:{5:[{n:['Miccia','Fuse'],d:['Chi muore bruciando esplode e incendia i vicini','Enemies that burn to death explode and light up their neighbours'],ic:'M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM14 9l3-4M17 5l3-1M17 5l1 3'},
            {n:['Terra bruciata','Scorched earth'],d:['Il getto lascia fiamme sulla strada: chi ci passa prende fuoco','The jet leaves flames on the road: whoever crosses them burns'],ic:'M3 20h18M6 17c-2-3 1-4 1-7 2 2 3 4 1 7M15 17c-2-4 2-5 2-9 3 3 4 6 1 9'}],
         10:[{n:['Fiamma azzurra','Blue flame'],d:['Resta nella corsia: il getto diventa azzurro e arriva in fondo','Stay in your lane: the jet turns blue and reaches the far end'],ic:'M12 22V2M9 8l3-6 3 6M8 22l4-6 4 6'},
             {n:['Muro di fuoco','Wall of fire'],d:['Se ti sposti, nella corsia di prima avanza un muro di fuoco','Change lane and a wall of fire rolls down the one you left'],ic:'M3 20V10l3-4 3 4 3-6 3 6 3-4 3 4v10z'}]},
 sonico:{5:[{n:['Rimando','Return to sender'],d:['I colpi cancellati tornano addosso ai nemici','Cancelled shots fly back at the enemies'],ic:'M20 7H8a4 4 0 0 0 0 8h9M13 11l4 4-4 4'},
            {n:['Doppia cassa','Double drum'],d:['Appena cambi corsia l’onda parte doppia','Right after a lane change the wave goes out twice'],ic:'M5 6c4 3 4 9 0 12M11 6c4 3 4 9 0 12M17 6c4 3 4 9 0 12'}],
         10:[{n:['Risonanza','Resonance'],d:['Alla terza onda il nemico va in pezzi e ferisce i vicini','On the third wave the enemy shatters and wounds its neighbours'],ic:'M12 3l3 6 6 3-6 3-3 6-3-6-6-3 6-3z'},
             {n:['Muro del suono','Sound barrier'],d:['Cinque colpi cancellati: il boato svuota tutta la strada','Five cancelled shots: the boom sweeps the whole road'],ic:'M3 4v16M8 7v10M13 4v16M18 8v8'}]}});
/* GELO (5.5.0, scelta utente: il Criogeno non e' piu' un'arma ma un effetto che puo' capitare quando un'arma evolve). GCH = quanto freddo da' un colpo (1 = congelato) */
const WGEL={n:['Gelo','Frost'],d:['I colpi raffreddano. Chi si congela non spara più: urtalo e va in frantumi','Your shots chill. Frozen enemies stop shooting: ram them and they shatter'],ic:'M12 2v20M4 7l16 10M20 7 4 17M9 4l3 3 3-3M9 20l3-3 3 3'};
const GCH={blaster:.24,fulmine:.42,gatling:.11,perforante:.5,ventaglio:.13,aculei:.06,ricerca:.42,sonico:.55};/* il Lanciafiamme no: brucia */
Object.assign(WHT,{gatling:{k:.35,c:0},perforante:{k:3.2,c:2},ventaglio:{k:.8,c:0},aculei:{k:.15,c:0},ricerca:{k:1.4,c:1},fiamma:{k:0,c:0},sonico:{k:0,c:0}});
//@@CODE
const GN={lt:0,t:0,gn:0,vt:0,im:null,n:0,c0:new THREE.Color(0xfff2d0),rc:0};
const gnHot=()=>SV.sel==='gatling'?AX.spin:0;
const GNF={
 fulmine(o){flFulmine(o);return o.st.rate},
 /* 35 m; a freddo spara piano, dopo un secondo e mezzo nella stessa corsia e' una tempesta */
 gatling(o){const k=AX.spin,id=o.id,tr=wfk(id,10,1)&&++GN.gn%5===0,hot=k>.85;AX.spinT=.24;AX.alt=!AX.alt;const a=rnd(-.022,.022)*(1+k),x=o.x+(AX.alt?.1:-.1),d=o.st.dmg*o.cm*(.85+.75*k),c=tr?0x9ff3ff:hot?0xff8a2a:o.W.col;
  const s=tr?addShot('gt',c,x,o.y,o.z-.4,0,-52,d*2.2,id,{hit:new Set(),pierce:1,life:.7}):addShot('gt',c,x,o.y,o.z,Math.sin(a)*40,-Math.cos(a)*40,d,id,{life:.88,onHit:hot&&wfk(id,5,0)?gnBurn:null});if(tr)s.m.scale.set(1.8,1.8,1.6);else s.m.scale.set(1+.35*k,1+.35*k,1+.3*k);
  gnMuz(id,AX.alt?.08:-.08,c,.55+.5*k);if(hot){shake(.022);PP.ca=Math.max(PP.ca,.08)}SND.shot('gatling',x,o.L,k);return lerp(o.st.rate*1.35,o.st.rate*.38,k)},
 /* lancia: +50% a ogni nemico attraversato, e si vede crescere */
 perforante(o){const id=o.id;gnLance(o.x,o.y,o.z-.6,0,-58,o.st.dmg*o.cm,.62);gnMuz(id,0,o.W.col,1);gnRay(o.x,o.W.col);R.rc.v+=5;shake(.07);fovKick=2.2;PP.ca=Math.max(PP.ca,.22);SND.shot('perforante',o.x,o.L);
  if(wfk(id,5,1)){const x=o.x,y=o.y,d=o.st.dmg*o.cm*.75;flAt(.6,()=>{SG.flash(x,y,-34,o.W.col,2,.2);SG.beam(x,y,-34,x,y,0,0xffffff,.05,.12,1);SG.beam(x,y,-34,x,y,0,o.W.col,.15,.2,.7);SND.shot('perfR',x,1);gnLance(x,y,-34,0,52,d,.63)})}return o.st.rate},
 ventaglio(o){gnBlast(o,1);return o.st.rate},
 aculei(o){AX.alt=!AX.alt;const two=o.L>=5,xs=two?[-.13,.13]:[AX.alt?.07:-.07];for(const q of xs){const a=rnd(-.03,.03);addShot('qn',0xfff2d0,o.x+q,o.y,o.z,Math.sin(a)*42,-Math.cos(a)*42,o.st.dmg*o.cm*(two?.62:1),o.id,{life:.84,onHit:gnStick})}
  gnMuz(o.id,0,o.W.col,.5);SND.shot('aculei',o.x,o.L);return o.st.rate},
 /* un missile per ogni aggancio; se non c'e' nessuno in mira ne parte uno solo verso il piu' vicino */
 ricerca(o){gnVolley(o.x,o.st.dmg*o.cm,o.L,0);return o.st.rate},
 /* getto che prende tutto quello che ha davanti: niente proiettili, un cono */
 fiamma(o){gnJet(o);return o.st.rate},
 /* onda: ogni colpo nemico cancellato la rende piu' larga e piu' forte (fino a sei) */
 sonico(o){const id=o.id,big=SO.c>=5&&wfk(id,10,1),c=SO.c,d=o.st.dmg*o.cm*(1+.4*c)*(big?1.6:1),w=big?9.4:(o.L>=10?6:o.L>=5?4.8:3.6)+c*.4;SO.c=0;gnWave(big?0:o.x,o.y,d,w,c,big);
  if(SO.ca>0&&wfk(id,5,1)){SO.ca=0;const x=o.x,y=o.y;flAt(.15,()=>gnWave(x,y,d*.9,w,c,0))}return o.st.rate}};
/* ================= UN EFFETTO PER ARMA (5.5.0, richiesta utente): forma del colpo (AXB), vampa alla bocca (gnMuz), segno sul bersaglio (GIM) ================= */
Object.assign(AXB,{
 /* 7.1.0 (richiesta utente): niente pallottole ne' pallettoni, tutto sembra energia. */
 gt(g,col){/* ago di plasma */P('oct',SOL(col),.15,.15,1.9,0,0,.1,g);P('oct',SHOT.hot(col),.085,.085,1.2,0,0,-.3,g);P('oct',HALO(col),.3,.3,2.3,0,0,.1,g);SHOT.tail(g,col,.15,1.8,.6,.45)},
 
 vp(g,col){/* scheggia di cristallo acceso che gira su se stessa */const o=new THREE.Group();g.add(o);P('oct',SOL(col),.24,.13,.74,0,0,0,o);P('oct',SHOT.hot(col),.12,.08,.46,0,0,-.12,o);P('oct',HALO(0xff8a2a),.42,.3,1,0,0,0,o);g.userData.rz=o;g.userData.rzs=16;SHOT.tail(g,0xff8a2a,.2,1,.2,.5)},
 /* perforante: dardo di luce, sottile e affusolato alle due estremita'; la coda (bm) si allunga mentre vola (gnTick) */
 ln(g,col){const c=(m,w,l,z)=>{const t=P('cone',m,w,l,w,0,0,z-l/2,g);t.rotation.x=-Math.PI/2;return t};c(SOL(0xffffff),.1,1.7,-.6);c(SOL(col),.2,1.35,-.55);P('oct',HALO(col),.3,.3,3.2,0,0,-.9,g);const b=new THREE.Group();b.position.z=-.55;g.add(b);const t1=P('cone',SOL(0xffffff),.1,1,.1,0,0,.5,b);t1.rotation.x=Math.PI/2;const t2=P('cone',SOL(col),.2,.8,.2,0,0,.4,b);t2.rotation.x=Math.PI/2;const t3=P('cone',ADDM(col),.46,1,.46,0,0,.5,b);t3.rotation.x=Math.PI/2;g.userData.bm=b},
 /* aculei */
 qn(g){/* spina di luce: punta chiara, radice accesa */const t=P('cone',SOL(0xfff2d0),.14,1.15,.14,0,0,-.2,g);t.rotation.x=-Math.PI/2;P('oct',SOL(0xc8f04a),.17,.17,.62,0,0,.4,g);P('oct',HALO(0xc8f04a),.32,.32,1.5,0,0,.1,g);SHOT.tail(g,0xc8f04a,.12,.9,.6,.5)},
 /* ricerca: seme di energia con tre schegge che gli girano attorno */
 ms(g,col){P('oct',SOL(col),.3,.3,.62,0,0,0,g);P('oct',SHOT.hot(col),.17,.17,.4,0,0,-.1,g);P('oct',HALO(col),.56,.56,.95,0,0,0,g);const o=new THREE.Group();g.add(o);for(let i=0;i<3;i++){const a=i*2.094,q=P('oct',SOL(0xeef1f5),.08,.08,.34,Math.cos(a)*.27,Math.sin(a)*.27,.08,o);q.rotation.x=.2}g.userData.rz=o;g.userData.rzs=9;g.userData.fl=SHOT.tail(g,col,.26,1.3,.25,1.1);g.userData.fl0=1},
 /* onda: tre archi verticali in fila, pieni (si leggono anche sulla neve) */
 so(g,col){if(!GEO.arcV){GEO.arcV=new THREE.TorusGeometry(1,.05,4,30,Math.PI*.66);GEO.arcV.rotateZ(Math.PI/2-Math.PI*.33);GEO.arcV.rotateX(-Math.PI/2);GEO.arcV.translate(0,0,1);GEO.arcV.scale(1,5,1)}
  const d=new THREE.Color(col);[[1,1,1],[.86,.5,.7],[.7,.95,.45]].forEach(([k,z,f],i)=>{const a=new THREE.Mesh(GEO.arcV,SOL(d.clone().multiplyScalar(f).getHex()));a.scale.set(k,k*k,k);a.position.z=i*.42;g.add(a)});const h=new THREE.Mesh(GEO.arcV,ADDM(col));h.scale.set(1.03,1.7,1.03);h.position.z=-.05;g.add(h);const w=new THREE.Mesh(GEO.arcV,SOL(0xeafff9));w.scale.set(.985,.35,.985);w.position.z=-.03;g.add(w)},
 /* muro di fuoco: lingue di fuoco affiancate */
 fw(g){const o=new THREE.Group();g.add(o);[[0,1.5,0],[-.42,1.15,.1],[.42,1.2,.12],[-.75,.8,.2],[.75,.75,.2]].forEach(([x,h,z],i)=>{P('cone',SOL(i%2?0xff4a10:0xff6a10),.62,h,.4,x,h*.42,z,o);P('cone',SOL(0xffc040),.34,h*.62,.24,x,h*.26,z-.12,o)});g.userData.fw=o}});
/* anello in piedi che si allarga verso chi guarda */
function gnVr(x,y,z,col,r,life){const m=efxNew('vring',col);m.position.set(x,y,z);efxAdd(m,life,(m,u)=>{m.scale.setScalar(.1+r*E.outC(u));m.material.opacity=Math.pow(1-u,1.3)},true)}
function gnMuz(id,x,col,k){if(R.tw)x+=SHO.t*R.tw;FLP.set(x,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);const X=FLP.x,Y=FLP.y,Z=FLP.z;R.rc.v+=3.5*k;fovKick=Math.max(fovKick,.35*k);
 if(id==='gatling'){/* tre petali che girano con le canne */AX.mz=(AX.mz||0)+1.05;for(let i=0;i<3;i++){const a=AX.mz+i*2.094;SG.beam(X,Y,Z,X+Math.cos(a)*.42*k,Y+Math.sin(a)*.42*k,Z-.75*k,i?col:0xfff2d0,.11*k,.05,1)}SG.flash(X,Y,Z-.1,0xffe9b0,.34*k,.04)}
 else if(id==='perforante'){/* lampo secco e sottile: una croce stretta, niente anelli da missile */SG.cross(X,Y,Z-.1,0xffffff,.75,.05,.1,1);SG.cross(X,Y,Z-.1,col,1.15,.1,.14,1);SG.flash(X,Y,Z-.2,col,.8,.1)}
 else if(id==='ventaglio'){/* cinque lingue di luce */for(let i=-2;i<=2;i++){const a=i*.34,l=rnd(1.1,1.7);SG.beam(X+i*.09,Y,Z,X+Math.sin(a)*l,Y+rnd(-.05,.15),Z-Math.cos(a)*l,i%2?0xff7a1e:0xffc040,.24,.09,1)}SG.flash(X,Y,Z-.3,0xffd890,1.1,.08);
  for(let i=0;i<9;i++){const a=rnd(-.6,.6),v=rnd(14,28);FXG.add({x:X,y:Y,z:Z-.2,vx:Math.sin(a)*v,vy:rnd(-.5,2),vz:-Math.cos(a)*v,drag:4,g:6,life:rnd(.14,.3),s0:.08,s1:0,str:3,c:CC(i%3?0xffa030:0xfff0c0),scroll:0})}}
 else if(id==='aculei'){/* molla: nessun lampo, solo schegge d'osso e uno sbuffo */if(Math.random()<.5)FXD.add({x:X,y:Y,z:Z,vx:rnd(-3,3),vy:rnd(1.5,3.5),vz:rnd(-1,2),g:14,life:.35,s0:.045,s1:0,ease:E.late,vr:rnd(-20,20),c:CC(0xf6ead0),scroll:0,sq:[.5,.5,2]});if(Math.random()<.35)FXS.add({x:X,y:Y,z:Z-.2,vx:rnd(-.6,.6),vy:.4,vz:-3,drag:5,life:.22,s0:.05,s1:.16,ease:E.bell,vr:2,c:CC(0xd8cbb0),scroll:0})}
 if(wfkG(id)&&Math.random()<k)FXG.add({x:X+rnd(-.1,.1),y:Y,z:Z-.2,vx:rnd(-1.5,1.5),vy:rnd(-.2,.8),vz:-rnd(3,8),drag:4,life:.3,s0:.09,s1:0,c:CC(0xbfeaff),scroll:0});
 if(wfkR(id)&&Math.random()<k)FXG.add({x:X+rnd(-.1,.1),y:Y,z:Z-.2,vx:rnd(-1.5,1.5),vy:rnd(-.2,1),vz:-rnd(3,8),g:5,drag:4,life:.34,s0:.09,s1:0,c:CC(Math.random()<.5?0xc8642a:0xffa030),scroll:0})}
/* segno sul bersaglio (da flHit, col tetto di 7 per fotogramma): x,y,z = punto colpito */
const GIM={
 gatling(e,x,y,z){/* scintille di rimbalzo che schizzano verso di te */for(let i=0;i<2;i++)FXG.add({x,y,z,vx:rnd(-6,6),vy:rnd(1.5,6),vz:rnd(2,8),g:18,life:rnd(.14,.26),s0:.055,s1:0,str:4.5,c:CC(i?0xffa030:0xfff0c0),scroll:1})},
 perforante(e,x,y,z){/* esce dall'altra parte */const b=e.z-(e.d.r||.5);for(let i=0;i<5;i++)FXG.add({x:x+rnd(-.1,.1),y,z:b,vx:rnd(-2.5,2.5),vy:rnd(-.5,3),vz:-rnd(12,26),drag:2,life:rnd(.16,.3),s0:.08,s1:0,str:4,c:CC(i%2?0xffffff:WEAPONS.perforante.col),scroll:1})},
 ventaglio(e,x,y,z){const nr=e.z>-8;if(nr)SG.flash(x,y,z,0xff8a2a,.8,.1);for(let i=0;i<(nr?3:1);i++)FXG.add({x,y,z,vx:rnd(-4,4),vy:rnd(1,5),vz:rnd(1,5),g:12,life:rnd(.2,.45),s0:.07,s1:0,c:CC(i%2?0xff7a1e:0xffc040),scroll:1})},
 aculei(e,x,y,z){FXD.add({x,y,z,vx:rnd(-3,3),vy:rnd(2,4),vz:rnd(1,4),g:15,life:.4,s0:.05,s1:0,ease:E.late,vr:rnd(-20,20),c:CC(0xf6ead0),scroll:1,sq:[.5,.5,2.4]})},
 ricerca(){},
 fiamma(e,x,y,z){if(Math.random()<.3)gnPuff(x+rnd(-.3,.3),y,z,rnd(-.5,.5),rnd(1.5,3),0,.32,rnd(.3,.5),1)},
 sonico(e,x,y,z){gnVr(x,y,z,0xbffff0,.8,.18);for(let i=0;i<3;i++)FXS.add({x:x+rnd(-.4,.4),y:.15,z:e.z,vx:rnd(-2,2),vy:rnd(1,2.5),vz:-rnd(2,5),drag:3,life:rnd(.3,.5),s0:.05,s1:.35,ease:E.bell,vr:3,c:CC(PL.dust),scroll:1})}};
/* fiamma piena, a facce (si vede su ogni suolo): q 0 giallo chiaro .. 3 rosso scuro, 4-6 azzurra */
const FLC=[0xfff0a0,0xffb52a,0xff6a10,0xd8300a,0xeaf8ff,0x5ab4ff,0x2a62ff].map((c,i)=>new THREE.Color(c).multiplyScalar(i===1?1.25:1.6));
function gnPuff(x,y,z,vx,vy,vz,life,s,q){FXS.add({x,y,z,vx,vy,vz,drag:vz<-5?2.2:1,life,s0:.06,s1:s,ease:E.bell,vr:rnd(-6,6),c:FLC[q],scroll:1})}
/* ---- gatling ---- */
function gnBurn(s,e){if(!e.d.crate)axDot(e,s.dmg*1.5,1.6,0xff6a00,s.wid)}
function gnVent(x0){const st=wst('gatling'),d=st.dmg*16;SND.shot('gatV',x0,1);shake(.22);fovKick=3;hitstop=Math.max(hitstop,.03);HAPT.play([24],2);flashScreen('#ff8a2a',.16,.2);fx.ring(x0,.06,-2,0xff8a2a,4.5,.4);
 for(let i=0;i<34;i++){const u=Math.random(),a=rnd(-.3,.3),v=rnd(16,34);FXG.add({x:x0+rnd(-.4,.4),y:rnd(.3,1.1),z:-1,vx:Math.sin(a)*v,vy:rnd(0,3),vz:-Math.cos(a)*v,drag:2.2,life:rnd(.3,.6),s0:rnd(.2,.45),s1:0,c:CC(u<.3?0xfff0c0:u<.7?0xff8a2a:0xff4a10),scroll:1})}
 for(const e of enemies){if(!axOk(e)||e.inv||e.z>0||e.z<-17)continue;if(Math.abs(e.x-x0)<1.1+(-e.z)*.12){e.kb=Math.max(e.kb||0,flRm(e)?0:7);if(!e.d.crate)axDot(e,st.dmg*4,2,0xff6a00,'gatling');hitE(e,d,'gatling')}}}
/* ---- perforante ---- */
function gnLance(x,y,z,vx,vz,d,life,nosp){const s=addShot('ln',WEAPONS.perforante.col,x,y,z,vx,vz,d,'perforante',{hit:new Set(),pierce:1,life,onHit:gnPierce,n:0,d0:d,ns:nosp});s.z0=z;s.m.visible=false;ndNew(s,!!s.ox||!!s.oy||z>-3);return s}
/* 7.2.1, richiesta utente (niente missili: un raggio che perfora). Il colpo non e' piu' un oggetto: e' un ago di luce che parte dalla bocca, con la punta affusolata dove sta il danno. Passa SOPRA i nemici (depthTest spento),
   cosi' si vede che li attraversa; a ogni nemico forato si allarga un poco. Una mesh e una draw call per tutti gli aghi, buffer riusati */
const NDN=14,NDS=4,NDL=[],ND={m:null,f:0,c:new THREE.Color()};
function ndInit(){const nq=NDMX*2*(NDS-1),I=[];for(let k=0;k<nq;k++){const a=k*4;I.push(a,a+1,a+2,a,a+2,a+3)}const g=new THREE.BufferGeometry();ND.p=new Float32Array(nq*12);ND.k=new Float32Array(nq*16);
 g.setAttribute('position',new THREE.BufferAttribute(ND.p,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(ND.k,4).setUsage(THREE.DynamicDrawUsage));g.setIndex(I);
 ND.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthTest:false,depthWrite:false,fog:false,side:THREE.DoubleSide}));/* fusione normale: additivo spariva sulla neve di Manes */ND.m.frustumCulled=false;ND.m.renderOrder=6;ND.m.visible=false;scene.add(ND.m);
 for(let i=0;i<NDN;i++)NDL.push({on:0,s:null,f:0,t:0,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,w:1,c:0})}
function ndNew(s,mz){if(!ND.m)ndInit();let n=NDL[0];for(const q of NDL){if(!q.on){n=q;break}if(q.t>n.t)n=q}n.on=1;n.s=s;n.f=0;n.t=0;n.w=1;n.c=s.col;if(mz){FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);n.x0=FLP.x;n.y0=FLP.y;n.z0=FLP.z}else{n.x0=s.x;n.y0=s.y;n.z0=s.z}n.x1=s.x;n.y1=s.y;n.z1=s.z}
const NDU=[0,.06,.8,1],NDW=[.25,1,.8,0];/* lungo l'ago: coda sottile, corpo, spalla, punta */
/* gli altri colpi del rover (7.2.1, "piu' effetto laser, arma aliena"): lampi di luce, non piu' rombi col bordo nero. Per tipo: lunghezza, larghezza, punta (quota della lunghezza), anima; colore vuoto = quello del colpo */
const NDK={b:[2.7,.2,.3,.085,0],gt:[3.2,.095,.5,.045,0],vp:[1.15,.17,.55,.07,0xff8a2a],qn:[1.7,.12,.75,.055,0xa8f03a],ms:[2.1,.26,.6,.11,0]},NDMX=NDN+90;
function ndStrip(x0,y0,z0,x1,y1,z1,w,wc,tp,col,al){if(ND.q>=NDMX*6-6)return;const dx=x1-x0,dy=y1-y0,dz=z1-z0,L=Math.hypot(dx,dz)||.01,nx=-dz/L,nz=dx/L;
 for(let h=0;h<2;h++){const W=h?wc:w,b=h?1.6:1.15,a=(h?1:.72)*al;if(h)ND.c.setRGB(1,1,1);else ND.c.setHex(col);
  for(let j=0;j<NDS-1;j++){const o=ND.q++;for(let v=0;v<4;v++){const e=v===1||v===2?j+1:j,sd=v<2?-1:1,u=e===2?tp:NDU[e],W2=W*NDW[e]*sd,c=o*12+v*3,g=o*16+v*4;ND.p[c]=x0+dx*u+nx*W2;ND.p[c+1]=y0+dy*u;ND.p[c+2]=z0+dz*u+nz*W2;ND.k[g]=ND.c.r*b;ND.k[g+1]=ND.c.g*b;ND.k[g+2]=ND.c.b*b;ND.k[g+3]=e===0?a*.12:a}}}}
function ndOff(){if(!ND.m)return;ND.m.visible=false;for(const n of NDL){n.on=0;n.s=null}}
function ndTick(dt){if(!ND.m){if(!shots.length)return;ndInit()}ND.f++;ND.q=0;for(let i=0;i<shots.length;i++){const s=shots[i],K=NDK[s.kk];
  if(K){const p=s.m.position,v=Math.hypot(s.vx,s.vz)||1,ux=s.vx/v,uz=s.vz/v,sc=s.m.scale.x;s.bl=Math.min(K[0]*(.6+.4*sc),(s.bl||.35)+v*dt);if(s.m.visible)s.m.visible=false;ndStrip(p.x-ux*(s.bl-.45),p.y-(s.vy||0)/v*(s.bl-.45),p.z-uz*(s.bl-.45),p.x+ux*.45,p.y,p.z+uz*.45,K[1]*sc,K[3]*sc,1-K[2],K[4]||s.col,1);continue}
  if(s.kk!=='ln')continue;for(const n of NDL)if(n.on&&n.s===s){n.f=ND.f;n.x1=s.m.position.x;n.y1=s.m.position.y;n.z1=s.m.position.z;n.w=damp(n.w,1+.16*Math.min(6,s.n||0),18,dt);break}}
 for(const n of NDL){if(!n.on)continue;n.t+=dt;let al=1;if(n.f!==ND.f){if(n.s){n.s=null;n.t=0}al=1-n.t/.13;if(al<=0){n.on=0;continue}}
  const dx=n.x1-n.x0,dy=n.y1-n.y0,dz=n.z1-n.z0,L=Math.hypot(dx,dz)||.01,k=L>17?1-17/L:0,l=Math.min(L,17),w=n.w*(.55+.45*al);/* lungo al massimo 17 m: poi la coda insegue la punta */
  ndStrip(n.x0+dx*k,n.y0+dy*k,n.z0+dz*k,n.x1,n.y1,n.z1,.13*w,.034*w,Math.max(.35,1-3.4/Math.max(l,3.5)),n.c,al)}
 const any=ND.q>0;ND.m.visible=any;if(any){const g=ND.m.geometry,P=g.attributes.position,C=g.attributes.color;g.setDrawRange(0,ND.q*6);P.clearUpdateRanges();P.addUpdateRange(0,ND.q*12);C.clearUpdateRanges();C.addUpdateRange(0,ND.q*16);P.needsUpdate=true;C.needsUpdate=true}}
/* scia di luce a terra e scintille lungo il raggio (l'ago lo disegna ndTick) */
function gnRay(x,col){SG.beam(x,.05,-2,x,.05,-30,col,.42,.26,.4);for(let i=0;i<5;i++)SG.add({x:x+rnd(-.1,.1),y:.72+rnd(-.1,.1),z:-3-i*5-rnd(0,3),vx:rnd(-.5,.5),vy:rnd(-.3,.8),vz:0,life:rnd(.2,.4),s0:.07,s1:0,c:CC(i%2?col:0xffffff),k:1,scroll:1})}
function gnPierce(s,e){if(e.d.crate)return;SG.flash(e.x,s.y,e.z-(e.d.r||.5)-.3,s.col,.6,.12);const n=++s.n;s.dmg=s.d0*(1+.5*Math.min(n,6));/* foro: la luce entra stretta e spruzza dall'altra parte */const b=(e.d.r||.5);SG.beam(e.x,s.y,e.z+b+.5,e.x,s.y,e.z-b-1.6,0xffffff,.07+n*.012,.14,1);SG.cross(e.x,s.y,e.z+b,n>1?0xffffff:s.col,.5+n*.14,.06,.1,1);SND.shot('perfH',e.x,n);
 if(n>=2){shake(.05+n*.02);hitstop=Math.max(hitstop,.014)}
 if(n===3&&s.vz<0&&wfk('perforante',5,0)){fireT=Math.min(fireT,.04);FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);fx.ring(R.x,.06,0,0xffffff,2,.25);SG.flash(FLP.x,FLP.y,FLP.z,0xffffff,1,.14);HAPT.play([8],1)}
 if(n===2&&!s.ns&&wfk('perforante',10,0))for(const q of[-1,1])gnLance(e.x,s.y,e.z,q*17,s.vz*.94,s.d0*.8,.5,1).hit.add(e);
 if(!e.dead&&!e.d.boss&&!e.d.mid&&wfk('perforante',10,1)&&e.hp<(e.hp0||e.d.hp*D.hp)*.35){SG.flash(e.x,e.y+.5,e.z,0xffffff,1.8,.14);hitE(e,e.hp+1,'perforante')}}
/* ---- ventaglio: danno per distanza (vicino x2,4, oltre i 15 m meno di meta'); contro i boss il minimo e' piu' alto ---- */
const gnFall=(d,ch)=>{const lo=AR.boss&&!AR.boss.dead?.95:ch?.8:.42,n=ch?10:6;return d<n?2.4:Math.max(lo,lerp(2.4,lo,Math.min(1,(d-n)/7)))};
function gnBlast(o,main){const id='ventaglio',ch=wfk(id,5,1),n=o.L>=5?9:7,sp=ch?.1:.44,x=o.x;for(let i=0;i<n;i++){const a=-sp+2*sp*i/(n-1)+rnd(-.03,.03),v=rnd(33,38);const s=addShot('vp',o.W.col,x+a*.5,o.y+rnd(-.08,.08),o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg*o.cm,id,{life:ch?.92:.62,fo:ch?2:1,d0:o.st.dmg*o.cm,onHit:gnNear});s.m.scale.setScalar(rnd(.8,1.25))}
 gnMuz(id,0,o.W.col,1.6);R.rc.v+=9;shake(.12);fovKick=2.2;PP.ca=Math.max(PP.ca,.18);SND.shot('ventaglio',x,o.L);HAPT.play([10],1)}
function gnNear(s,e){const d=-e.z;if(d<8&&!flRm(e)){const st=wfk('ventaglio',5,0);e.kb=Math.min(st?15:8,Math.max(e.kb||0,st?12:5));if(st)e.stn=Math.max(e.stn||0,.12)}}
/* ---- aculei: fino a dieci per nemico, disegnati in un'unica InstancedMesh ---- */
function gnStick(s,e){if(e.d.crate||e.dead)return;gnAdd(e,1);const id='aculei',st=wst(id);if(wfk(id,5,0))axDot(e,st.dmg*.42*e.sps,1.4,0xff7ae0,id);
 if(wfk(id,10,1)&&!s.sg&&Math.random()<.6){let b=null,bd=3.4;for(const q of enemies){if(q===e||!axOk(q)||q.inv||q.d.crate)continue;const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<bd){bd=d;b=q}}if(b){SG.beam(e.x,e.y+.5,e.z,b.x,b.y+.5,b.z,0xfff2d0,.05,.12,.9);gnAdd(b,1);hitE(b,s.dmg*.55,id)}}
 if(e.sps>=10&&wfk(id,10,0)&&!e.dead){const n=e.sps;e.sps=0;SG.flash(e.x,e.y+.5,e.z,0xfff2d0,2.2,.18);fx.ring(e.x,.06,e.z,0xfff2d0,2.6,.3);shake(.08);hitE(e,st.dmg*(e.d.boss?9:16),id);if(!e.dead)gnBurst(e,n)}}
function gnAdd(e,n){if(!e.spa)e.spa=new Float32Array(40);const i=(e.spi=(e.spi||0)+1)%10,o=i*4,r=e.d.r||.5;e.spa[o]=rnd(-r,r)*.95;e.spa[o+1]=rnd(.35,Math.max(.8,r*2.3));e.spa[o+2]=r*rnd(1.05,1.35);e.spa[o+3]=rnd(-.5,.5);e.sps=Math.min(10,(e.sps||0)+n)}
/* chi muore scaglia i suoi aculei sui vicini, che se li ritrovano piantati: la catena si allarga */
function gnBurst(e,n){const st=wst('aculei'),near=[];for(const q of enemies)if(q!==e&&axOk(q)&&!q.inv&&!q.d.crate&&Math.hypot(q.x-e.x,q.z-e.z)<9)near.push(q);SND.shot('acuB',e.x,n);
 const m=Math.min(8,n,Math.max(0,110-shots.length));for(let i=0;i<m;i++){const a=i/m*6.283+rnd(-.2,.2),tg=near.length?near[i%near.length]:null;const s=addShot('qn',0xfff2d0,e.x,e.y+.5,e.z,Math.sin(a)*13,-Math.cos(a)*13,st.dmg*1.7,'aculei',{life:tg?.75:.3,hom:tg?1:0,tg,skip:e,onHit:gnStick,sg:1})}
 for(let i=0;i<8;i++)FXD.add({x:e.x,y:e.y+.5,z:e.z,vx:rnd(-6,6),vy:rnd(2,6),vz:rnd(-5,5),g:14,life:.5,s0:.07,s1:0,ease:E.late,vr:rnd(-16,16),c:GN.c0,scroll:1,sq:[.4,.4,3]})}
function gnRecall(){const st=wst('aculei');let n=0;for(const e of enemies){if(!e.sps||e.dead||e.inv||e.z<-36)continue;const k=e.sps;e.sps=0;for(let i=0;i<Math.min(4,k);i++){const t=rnd(.18,.3);FXG.add({x:e.x+rnd(-.3,.3),y:e.y+.5,z:e.z,vx:(R.x-e.x)/t,vy:.4,vz:-e.z/t,life:t,s0:.06,s1:.05,str:5,c:CC(0xfff2d0),scroll:0})}e.kb=0;if(!flRm(e))e.z+=.5;SG.cross(e.x,e.y+.5,e.z+.3,0xfff2d0,.5+k*.08,.1,.1,1);hitE(e,st.dmg*1.5*k,'aculei');n+=k}if(n){GN.rc=.35;SND.shot('acuR',R.x,n);shake(Math.min(.14,.04+n*.006));HAPT.play([10],1)}}
/* ---- cambio di corsia (da flTick): parte del gesto di tre armi su quattro ---- */
function gnLane(x0){const id=SV.sel;GN.lt=0;SO.ca=1.2;if(state!=='play'||AR.cin||dying)return;
 if(id==='gatling'){if(AX.spin>.88&&wfk(id,10,0)&&T-GN.vt>1){GN.vt=T;gnVent(x0)}AX.spin*=wfk(id,5,1)?.9:.35}
 else if(id==='ventaglio'){if(wfk(id,10,1)&&(touching||keys[' '])&&phase!=='exit'&&T-GN.vt>.22){GN.vt=T;const st=wst(id);gnBlast({W:WEAPONS[id],st,x:R.x,y:.72,z:-1.05,cm:condMul(SV.weapons[id].cond),L:st.L})}}
 else if(id==='aculei'&&wfk(id,5,1)&&GN.rc<=0)gnRecall();
 else if(id==='ricerca'){if(wfk(id,10,0)&&gnLkN()>1&&T-GN.vt>.7){GN.vt=T;const st=wst(id);gnVolley(R.x,st.dmg*condMul(SV.weapons[id].cond)*.75,st.L,1)}}
 else if(id==='fiamma'&&wfk(id,10,1)&&FI.on>0&&T-GN.vt>.55){GN.vt=T;const st=wst(id);addShot('fw',0xff6a10,clamp(x0,-XMAX,XMAX),0,-2,0,-15,st.dmg*13,id,{fn:gnWall,hit:new Set(),life:2.1,kt:0});SND.shot('fiaW',x0,1);HAPT.play([12],1)}}
function gnKill(e,wid){if(e.sps&&!e.d.crate){const n=e.sps;e.sps=0;gnBurst(e,n)}if(wid==='ventaglio'&&e.z>-8.5&&!e.d.crate&&wfk('ventaglio',10,0)){fireT=0;fx.ring(R.x,.06,0,0xffc23d,1.8,.2)}
 if(e.bu>0&&!e.d.crate)gnFuse(e)}
const GNO=new THREE.Object3D();
function gnTick(dt){ndTick(dt);if(GN.rc>0)GN.rc-=dt;GN.lt+=dt;if(SO.ca>0)SO.ca-=dt;gnLock(dt);gnFlame(dt);gnSo(dt);gnIce(dt);if(SV.sel==='gatling'){if(AX.spinT>0)AX.spin=Math.min(1,AX.spin+dt/1.5);const k=AX.spin;SND.spin(k);
  if(k>.6&&Math.random()<dt*26*k){FLP.set(rnd(-.12,.12),rnd(-.1,.14),R.muzZ+rnd(0,.5)).applyMatrix4(R.bar.matrixWorld);SG.add({x:FLP.x,y:FLP.y,z:FLP.z,vx:rnd(-.2,.2),vy:rnd(.4,1.2),vz:rnd(.5,1.5),life:rnd(.15,.3),s0:.1*k,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb347),k:.7,scroll:0})}}else SND.spin(0);
 for(const s of shots)if(s.fo)s.dmg=s.d0*gnFall(-s.z,s.fo===2);
 let n=0;for(const e of enemies)if(e.sps&&!e.dead&&e.m.visible&&e.z<4){n+=e.sps;if(n>150)break}if(!n){if(GN.im)GN.im.visible=false;return}
 if(!GN.im){const g=new THREE.ConeGeometry(.07,.95,5);g.rotateX(Math.PI/2);g.translate(0,0,.34);GN.im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:0xffe9b8}),160);GN.im.frustumCulled=false;scene.add(GN.im)}
 let i=0;for(const e of enemies){if(!e.sps||e.dead||!e.m.visible||e.z>=4)continue;for(let q=0;q<e.sps&&i<160;q++){const o=((e.spi-q+10)%10)*4,a=e.spa;GNO.position.set(e.x+(e.zx||0)+a[o],e.m.position.y+a[o+1]-.1,e.z+a[o+2]);GNO.rotation.set(-.35+a[o+3]*.5,a[o+3],0);GNO.updateMatrix();GN.im.setMatrixAt(i++,GNO.matrix)}}
 GN.im.count=i;GN.im.visible=i>0;GN.im.instanceMatrix.needsUpdate=true}
function gnClear(){GN.rc=0;GN.gn=0;RC.n=0;SO.c=0;FI.on=0;FI.bl=0;SND.flame(0);if(RC.im)RC.im.visible=false;if(GI.im)GI.im.visible=false;if(FI.m)FI.m.visible=false;if(GN.im)GN.im.visible=false}

/* ================= RICERCA: mirino, salva, missili ================= */
const RC={n:0,e:[],k:[],t:[],h:[],im:null,sd:1};
const gnLkM=L=>L>=10?6:L>=5?4:3;
function gnLkN(){let n=0;for(let i=0;i<RC.n;i++)n+=RC.k[i];return n}
function gnLock(dt){const on=SV.sel==='ricerca'&&!dying&&!AR.cin&&state==='play';let m=0;
 for(let i=0;i<RC.n;i++){const e=RC.e[i];if(!on||e.dead||e.inv||e.z>-.9||e.z<-36)continue;RC.e[m]=e;RC.k[m]=RC.k[i];RC.t[m]=RC.t[i]+dt;RC.h[m]=RC.h[i];m++}RC.n=m;
 if(on){const mx=gnLkM(axLvl('ricerca')),mu=wfk('ricerca',5,0);let n=gnLkN();
  for(const e of enemies){if(n>=mx)break;if(!axOk(e)||e.inv||e.d.crate||e.z>-1.6||e.z<-32||Math.abs(e.x-R.x)>(e.d.r||.5)+.5)continue;let q=-1;for(let i=0;i<RC.n;i++)if(RC.e[i]===e){q=i;break}
   if(q<0){q=RC.n++;RC.e[q]=e;RC.k[q]=1;RC.t[q]=0;RC.h[q]=0}else if(RC.k[q]<(mu?3:flRm(e)?2:1)&&(RC.h[q]+=dt)>.24){RC.h[q]=0;RC.k[q]++;RC.t[q]=0}else continue;
   n++;SND.shot('ricL',e.x,n);if(n===mx){SND.shot('ricF',R.x,1);HAPT.play([8],1)}}}
 if(!RC.n){if(RC.im)RC.im.visible=false;return}
 if(!RC.im){/* mirino: quattro angoli, un contorno scuro sotto (si legge su ogni suolo) */const p=[],c=[],bx=(x0,y0,x1,y1,z,k)=>{p.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y0,z,x1,y1,z,x0,y1,z);for(let i=0;i<6;i++)c.push(k[0],k[1],k[2])};
  for(const[o,z,k]of[[.045,0,[.02,.05,.08]],[0,.01,[.22,.88,1]]])for(const sx of[-1,1])for(const sy of[-1,1]){const a=(x,y)=>x*sx,X0=Math.min(a(.5),a(.4)),X1=Math.max(a(.5),a(.4)),Y0=Math.min(.5*sy,.18*sy),Y1=Math.max(.5*sy,.18*sy);bx(X0-o,Y0-o,X1+o,Y1+o,z,k);const x0=Math.min(a(.5),a(.18)),x1=Math.max(a(.5),a(.18)),y0=Math.min(.5*sy,.4*sy),y1=Math.max(.5*sy,.4*sy);bx(x0-o,y0-o,x1+o,y1+o,z,k)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));RC.im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({vertexColors:true,depthTest:false,transparent:true,side:THREE.DoubleSide,fog:false}),20);RC.im.frustumCulled=false;RC.im.renderOrder=6;scene.add(RC.im)}
 let i=0;for(let q=0;q<RC.n;q++){const e=RC.e[q],u=Math.min(1,RC.t[q]*7),r=(e.d.r||.5);for(let k=0;k<RC.k[q]&&i<20;k++){const s=(r*1.9+.45+k*.34)*(1+(k===RC.k[q]-1?.75*(1-u)*(1-u):0));GNO.position.set(e.x,e.m.position.y+Math.min(.9,r*.8),e.z+r);GNO.quaternion.copy(camera.quaternion);GNO.rotateZ(k*.785+(1-u)*.9);GNO.scale.set(s,s,1);GNO.updateMatrix();RC.im.setMatrixAt(i++,GNO.matrix)}}GNO.scale.setScalar(1);
 RC.im.count=i;RC.im.visible=i>0;RC.im.instanceMatrix.needsUpdate=true}
const axLvl=id=>(SV.weapons[id]||{lvl:1}).lvl;
/* q=1: salva del cambio di corsia (Salva) */
function gnVolley(x,d,L,q){const n=gnLkN(),full=n>=gnLkM(L)&&wfk('ricerca',10,1);let i=0;R.rc.v+=6;
 if(!n){const t=nearest(x,-1,-3);gnLaunch(x,d*.8,t,0,0);SND.shot('ricerca',x,1)}
 else for(let a=0;a<RC.n;a++)for(let k=0;k<RC.k[a];k++,i++){const e=RC.e[a],j=i,big=full&&i===n-1;flAt(i*.06,()=>{gnLaunch(R.x,big?d*3:d,e,j,big);SND.shot(big?'ricB':'ricerca',R.x,1)})}
 RC.n=0;shake(q?.08:.05);if(n>2)HAPT.play([8,30,8],1)}
function gnLaunch(x,d,tg,i,big){const sd=RC.sd=-RC.sd,X=x+sd*(big?0:.6),Y=1.05,Z=-.6;const s=addShot('ms',WEAPONS.ricerca.col,X,Y,Z,sd*(big?0:rnd(3,6)),-5,d,'ricerca',{fn:gnMis,tg,life:2.4,u:0,vy:big?6.5:rnd(4,6.5),bg:big,sm:0,rt:0});s.m.scale.setScalar(big?2.1:1.15);
 SG.flash(X,Y,Z-.3,0xffc070,big?1.3:.7,.08);for(let k=0;k<(big?7:3);k++)SG.add({x:X+rnd(-.1,.1),y:Y,z:Z+.3,vx:rnd(-2,2)+sd,vy:rnd(-.2,1.4),vz:rnd(1,4),life:rnd(.2,.35),s0:.1,s1:0,c:CC(k%2?0xffffff:WEAPONS.ricerca.col),k:1,scroll:0});R.rc.v+=big?8:3;fovKick=Math.max(fovKick,big?2:.6)}
/* esce in alto di lato, poi accelera e curva sul bersaglio */
function gnMis(s,dt){s.u+=dt;if(!s.tg||s.tg.dead||s.tg.inv){s.rt-=dt;if(s.rt<=0){s.rt=.12;s.tg=nearest(s.x,s.z,s.z-1)}}
 const t=s.tg&&!s.tg.dead?s.tg:null,k=clamp((s.u-(s.sm?.05:.14))/.32,0,1),sp=lerp(9,s.sm?30:42,k),tx=t?t.x:s.x,ty=t?t.y+.4:.7,tz=t?t.z:s.z-20,dx=tx-s.x,dy=ty-s.y,dz=tz-s.z,l=Math.hypot(dx,dy,dz)||1,a=2+20*k;
 s.vx=damp(s.vx,dx/l*sp,a,dt);s.vy=damp(s.vy,dy/l*sp,a,dt);s.vz=damp(s.vz,dz/l*sp,a,dt);s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.m.position.set(s.x,s.y,s.z);s.m.lookAt(s.x-s.vx,s.y-s.vy,s.z-s.vz);
 s.tr-=dt;if(s.tr<=0){s.tr=s.bg?.018:.03;SG.add({x:s.x-s.vx*.03,y:s.y,z:s.z-s.vz*.03,vx:rnd(-.3,.3),vy:rnd(-.2,.3),vz:0,life:s.sm?.18:.3,s0:s.bg?.34:s.sm?.1:.18,s1:0,c:CC(s.col),k:.8,scroll:1})/* 7.2.1: scia di luce, niente fumo */}
 for(const e of enemies){if(e.dead||e.w<.5||e.inv||s.skip===e&&s.u<.2)continue;const r=(e.d.r||.5)+.3;if(Math.abs(e.x-s.x)<r&&Math.abs(e.z-s.z)<r+.15&&s.y<e.y+2.2){gnMisH(s,e);return true}}
 if(s.y<.08){gnMisH(s,null);return true}return s.z<-52}
function gnMisH(s,e){const x=s.x,y=Math.max(.3,s.y),z=s.z,c=WEAPONS.ricerca.col;
 if(s.bg){explode(x,y,z,0xff9a3d,1.5,{debris:[PL.ground,PL.edge,0x3d3f46]});gnVr(x,y,z,0xffffff,2.6,.3);fx.ring(x,.06,z,0xffffff,3.8,.4);fx.decal(x,z,2,4);shake(.24);hitstop=Math.max(hitstop,.04);fovKick=2;SND.shot('ricX',x,1);for(const q of enemies)if(axOk(q)&&Math.hypot(q.x-x,q.z-z)<3.4+(q.d.r||.5))hitE(q,q===e?s.dmg:s.dmg*.6,'ricerca');return}
 const k=s.sm?.55:1;SG.flash(x,y,z,0xffe0a0,1.5*k,.12);gnPuff(x,y,z,0,1,0,.26,.95*k,1);for(let i=0;i<(s.sm?2:4);i++)gnPuff(x+rnd(-.2,.2),y,z,rnd(-2.5,2.5),rnd(1,3.5),rnd(-2,2),rnd(.24,.4),rnd(.35,.6)*k,2+(i&1));gnVr(x,y,z,c,1.1*k,.2);
 if(e)hitE(e,s.dmg,'ricerca');if(!s.sm){for(const q of enemies)if(q!==e&&axOk(q)&&Math.hypot(q.x-x,q.z-z)<1.5+(q.d.r||.5)*.5)hitE(q,s.dmg*.3,'ricerca');fx.decal(x,z,.7,2.5);shake(.035);SND.shot('ricH',x,1);
  if(wfk('ricerca',5,1)&&shots.length<110){let n=0;for(const q of enemies){if(n>1)break;if(q===e||!axOk(q)||q.inv||q.d.crate||q.z>-1.5||Math.hypot(q.x-x,q.z-z)>8)continue;gnSmall(x,y,z,s.dmg*.45,q,n++?1:-1,e)}if(!n&&e&&!e.dead)for(const q of[-1,1])gnSmall(x,y,z,s.dmg*.3,e,q,e)}}else SND.shot('ricH',x,0)}
function gnSmall(x,y,z,d,tg,sd,sk){addShot('ms',WEAPONS.ricerca.col,x,y+.2,z,sd*7,rnd(-3,3),d,'ricerca',{fn:gnMis,tg,life:1.2,u:0,vy:5,sm:1,rt:0,skip:sk}).m.scale.setScalar(.65)}
/* ================= LANCIAFIAMME: getto, contagio, muro ================= */
const FI={on:0,bl:0,ct:0,gt:0,n:0};
function gnFire(e,k){if(e.dead||e.d.crate)return;if(!(e.bu>0))e.bn=0;e.bu=2.6;axDot(e,wst('fiamma').dmg*3.4*k,2.6,0xff6a00,'fiamma')}
function gnJet(o){const id=o.id,bl=FI.bl>=1,bd=axBD(),rg=Math.max(bl?32:o.L>=10?15:o.L>=5?13.5:12,Math.min(33,bd+1.5)),z0=o.z-.3,x=o.x,d0=o.st.dmg*o.cm;FI.on=.16;FI.rg=rg;
 for(const e of enemies){if(!axOk(e)||e.inv)continue;const d=z0-e.z;if(d<-.6||d>rg+(e.d.r||.5))continue;if(Math.abs(e.x-x)>(bl?.5:.42+d*.07)+(e.d.r||.5)*.85)continue;hitE(e,d0*(bl?1.7:d<6?1.2:.9),id);if(!e.dead)gnFire(e,bl?1.5:1)}
 /* il getto: palle di fuoco piene che si allargano, chiare alla bocca e scure in fondo */
 FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);const X=FLP.x,Y=FLP.y,Z=FLP.z,n=SV.fx?8:5;if(bl){FI.x=X;FI.y=Y;FI.z=Z}
 if(bl)/* lancia azzurra: palle in fila gia' distese lungo la corsia, anima bianca dentro */for(let i=0;i<9;i++){const u=(i+Math.random())/9,z=lerp(Z,-rg,u*u*.6+u*.4);gnPuff(lerp(X,x,u)+rnd(-.08,.08),lerp(Y,.75,u)+rnd(-.08,.08),z,rnd(-.3,.3),rnd(0,.8),-14,rnd(.1,.17),(i%3?.8:.5)*(.75+u*.7),i%3===0?4:i%3===1?5:6)}
 else for(let i=0;i<n;i++){const u=(i+Math.random())/n,q=Math.min(3,u*3.6|0),lf=.22+u*.3,v=(rg/.42)*(.55+u*.55),a=rnd(-1,1)*(.07+.03*u);gnPuff(X+rnd(-.04,.04),Y+rnd(-.04,.04),Z,Math.sin(a)*v,rnd(-.6,.5)+u*.8,-Math.cos(a)*v,lf,.3+u*rnd(.8,1.35),q)}
 if(Math.random()<.35)FXS.add({x:x+rnd(-.5,.5),y:1,z:-rg*.7,vx:0,vy:rnd(1.5,2.6),vz:-3,drag:1,life:.7,s0:.05,s1:.5,ease:E.bell,vr:2,c:CC(0x2e2a2c),scroll:1});
 R.rc.v+=.8;LM.intensity=1.5;LM.color.setHex(bl?0x5ab4ff:0xff7a1e);if(bl)shake(.02);
 if(wfk(id,5,1)&&FI.gt<=0){FI.gt=.3;axZone('lava',x+rnd(-.15,.15),-rnd(5,Math.min(rg,15)),1,2.6,o.st.dmg*5,0xff5a10,id)}}
function gnFlame(dt){if(FI.gt>0)FI.gt-=dt;if(FI.on>0){FI.on-=dt;const b0=FI.bl;FI.bl=wfk('fiamma',10,0)&&GN.lt>1.1?Math.min(1,FI.bl+dt*4):0;if(b0<1&&FI.bl>=1){SND.shot('fiaB',R.x,1);gnVr(R.x,.8,-1.6,0x5ab4ff,1.4,.25);HAPT.play([12],1)}SND.flame(1,FI.bl);if(SV.sel!=='fiamma')FI.on=0}else if(SND.flame)SND.flame(0,0);
 /* fiamma azzurra: lancia piena (una mesh a tre gusci, dodici segmenti: segue la curva della strada) */const lz=FI.on>0&&FI.bl>=1;if(lz&&!FI.m){const g=new THREE.CylinderGeometry(1.5,.55,1,7,12,true);g.rotateX(-Math.PI/2);g.translate(0,0,-.5);FI.m=new THREE.Group();FI.m.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x2f86ff,side:THREE.BackSide})),new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xe6f6ff})),new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x8fd0ff,side:THREE.BackSide})));FI.m.traverse(o=>{o.frustumCulled=false});scene.add(FI.m)}
 if(FI.m){FI.m.visible=lz;if(lz){FI.m.position.set(lerp(FI.x,R.x,.5),.74,FI.z||-1.5);const L=FI.rg-1.4,c=FI.m.children;for(let i=0;i<3;i++){const w=[.27,.1,.185][i]*(1+.22*Math.sin(T*(47+i*13)+i))*(.9+Math.random()*.2);c[i].scale.set(w,w,L*(i===1?.86:i===2?.95:1));c[i].rotation.z=Math.random()*6}}}
 /* contagio: chi brucia da' fuoco a chi gli sta vicino */
 FI.ct-=dt;const go=FI.ct<=0;if(go)FI.ct=.16;FI.n=0;for(const e of enemies){if(!(e.bu>0)||e.dead)continue;e.bu-=dt;FI.n++;if(e.m.visible&&Math.random()<dt*9)gnPuff(e.x+rnd(-.3,.3),e.y+rnd(.2,.9),e.z+.2,rnd(-.4,.4),rnd(1.4,2.6),0,rnd(.25,.4),rnd(.25,.5),1+rint(0,2));
  if(!go||e.bn>2||e.z>-.5)continue;let b=null,bd=3.1;for(const q of enemies){if(q===e||q.bu>0||!axOk(q)||q.inv||q.d.crate)continue;const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<bd){bd=d;b=q}}if(b){e.bn++;gnLeap(e.x,e.y+.5,e.z,b);gnFire(b,.8)}}}
function gnLeap(x,y,z,b){const t=.2;for(let i=0;i<5;i++){const k=i/5;gnPuff(x+(b.x-x)*k*.3,y,z+(b.z-z)*k*.3,(b.x-x)/t*(.6+k*.5),2.6-k,(b.z-z)/t*(.6+k*.5),t+.08,.42-.05*i,1+(i&1))}SND.shot('fiaC',b.x,1)}
/* chi muore bruciando: le fiamme passano ai vicini; con Miccia esplode */
function gnFuse(e){e.bu=0;const bm=wfk('fiamma',5,0),x=e.x,z=e.z,R2=bm?3.8:2.8,d=wst('fiamma').dmg*16;if(bm){fx.fire(x,.6,z,1.7);for(let i=0;i<8;i++){const a=i*.785;gnPuff(x,.5,z,Math.cos(a)*7,rnd(1,3),Math.sin(a)*7,.36,.7,1+(i%3))}fx.ring(x,.06,z,0xff7a1e,R2,.3);shake(.08);SND.shot('fiaX',x,1)}
 let n=0;for(const q of enemies){if(q===e||!axOk(q)||q.inv||q.d.crate||Math.hypot(q.x-x,q.z-z)>R2)continue;if(n++>5)break;if(!(q.bu>0))gnLeap(x,.7,z,q);gnFire(q,1);if(bm){const k=q;flAt(.05*n,()=>{if(!k.dead)hitE(k,d,'fiamma')})}}}
function gnWall(s,dt){s.kt+=dt;s.z+=s.vz*dt;const o=s.m.userData.fw,g=Math.min(1,s.kt*6)*Math.min(1,s.life*3);if(o)for(let i=0;i<o.children.length;i++){const c=o.children[i];c.scale.y=(c.userData.h||(c.userData.h=c.scale.y))*g*(.8+.3*Math.sin(s.kt*21+i*1.7))}
 if(Math.random()<dt*40)gnPuff(s.x+rnd(-.8,.8),rnd(.3,1.2),s.z+.3,rnd(-.5,.5),rnd(2,4),4,.36,rnd(.35,.6),1+rint(0,2));
 for(const e of enemies){if(!axOk(e)||e.inv||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<.95+(e.d.r||.5)*.6&&Math.abs(e.z-s.z)<.6+(e.d.r||.5)){s.hit.add(e);hitE(e,s.dmg,'fiamma');gnFire(e,1.2);if(!flRm(e))e.kb=Math.max(e.kb||0,4)}}return s.z<-36}
/* ================= ONDA SONICA ================= */
const SO={c:0,ca:0,t:0};
function gnWave(x,y,d,w,c,big){const id='sonico',col=WEAPONS[id].col;const s=addShot('so',col,x,y-.05,-1.3,0,-25,d,id,{fn:gnWaveF,life:big?1.7:1.4,hit:new Set(),w,kt:0,bg:big,cc:0});s.m.scale.setScalar(.3);
 FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);gnVr(FLP.x,FLP.y,FLP.z-.2,0xeafff9,.8+.1*c,.16);const X=FLP.x,Y=FLP.y,Z=FLP.z;flAt(.04,()=>gnVr(X,Y,Z-.9,col,1.3+.12*c,.2));
 /* l'aria sposta la polvere ai lati della strada */for(let i=0;i<8;i++){const q=i%2?1:-1;FXS.add({x:R.x+q*rnd(.5,1),y:.12,z:-1.2-rnd(0,1),vx:q*rnd(4,8),vy:rnd(.4,1.3),vz:-rnd(4,9),drag:4,life:rnd(.35,.6),s0:.06,s1:rnd(.3,.5),ease:E.bell,vr:3,c:CC(PL.dust),scroll:0})}
 R.rc.v+=7+c;shake(big?.3:.07+c*.015);fovKick=2+c*.3;PP.ca=Math.max(PP.ca,big?.7:.25);if(big){hitstop=Math.max(hitstop,.04);HAPT.play([30],2);fx.ring(0,.06,-2,0xeafff9,9,.5);SND.shot('sonB',x,1)}else SND.shot('sonico',x,c)}
function gnWaveF(s,dt){s.z+=s.vz*dt;s.kt+=dt;const g=Math.min(1,s.kt*5),sx=s.w/2*(.5+.5*E.outC(g));s.m.scale.set(sx,(s.bg?1.7:1)*(1+.12*Math.sin(s.kt*40)),s.bg?1.8:1.25);s.tr-=dt;
 if(s.tr<=0){s.tr=.03;for(const q of[-1,1])FXS.add({x:s.x+q*sx*rnd(.2,.95),y:.1,z:s.z+.8,vx:q*rnd(0,2),vy:rnd(.6,1.6),vz:-5,drag:3,life:.4,s0:.04,s1:.28,ease:E.bell,vr:2,c:CC(PL.dust),scroll:1})}
 for(const e of enemies){if(!axOk(e)||e.inv||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<s.w/2+(e.d.r||.5)*.5&&Math.abs(e.z-s.z)<.9+(e.d.r||.5)){s.hit.add(e);const dm=s.dmg*(s.bg?1:Math.max(.4,1-.14*(s.hn=(s.hn==null?-1:s.hn)+1)));/* perde forza a ogni nemico attraversato */if(!flRm(e)){e.kb=Math.max(e.kb||0,(s.bg?13:9)/(1+(e.d.r||.5)));e.stn=Math.max(e.stn||0,.1)}
   if(!e.d.crate&&wfk('sonico',10,0)&&(e.sn=(e.sn||0)+1)>=3){e.sn=0;gnReso(e,dm)}else hitE(e,dm,'sonico')}}
 for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(Math.abs(q.x-s.x)<s.w/2+.35&&Math.abs(q.z-s.z)<1.2){const x=q.x,y=q.y,z=q.z;gnVr(x,y,z,0xffffff,.7,.16);SG.flash(x,y,z,WEAPONS.sonico.col,.8,.12);put(q.k,q.m);eshots.splice(i,1);if(++s.cc<7){SO.c=Math.min(6,SO.c+1);SND.shot('sonC',x,SO.c)}
   if(wfk('sonico',5,0)){const t=nearest(x,z,z-.5);if(t){const dx=t.x-x,dz=t.z-z,l=Math.hypot(dx,dz)||1;addShot('b',0x00ffd0,x,y,z,dx/l*34,dz/l*34,wst('sonico').dmg*.55,'sonico',{life:1})}}}}
 return s.z<-46}
/* terza onda: vibra e va in pezzi */
function gnReso(e,d){const x=e.x,y=e.y+.5,z=e.z;gnVr(x,y,z,0xffffff,1.8,.22);SG.flash(x,y,z,WEAPONS.sonico.col,1.8,.15);fx.debris(x,y,z,[e.d.col,e.d.acc!=null?e.d.acc:0xffffff,0xbffff0],SV.fx?9:5,6,.13);shake(.09);SND.shot('sonR',x,1);hitE(e,d*2.2,'sonico');
 let n=0;for(const q of enemies)if(q!==e&&axOk(q)&&!q.inv&&!q.d.crate&&n<5&&Math.hypot(q.x-x,q.z-z)<3.4){n++;hitE(q,d*.7,'sonico')}}
/* carica visibile: anelli che battono sulla tromba, tanti piu' colpi hai mangiato */
function gnSo(dt){if(!SO.c||SV.sel!=='sonico')return;SO.t-=dt;if(SO.t<=0){SO.t=.34-.035*SO.c;FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);SG.flash(FLP.x,FLP.y,FLP.z-.1,0x00ffd0,.35+.12*SO.c,.2)}}
/* ================= GELO: effetto che puo' capitare quando un'arma evolve ================= */
const GI={im:null};
const wfkG=id=>{const b=(SV.weapons[id]||{}).b;return !!b&&(b[5]===2||b[10]===2)};
const wfkO=(id,l,i)=>i===2?WGEL:i===3?WRUS:WFK[id][l][i];
function gnChill(e,wid){if(e.dead||e.d.crate||e.frT>0||e.d.nuc)return;const m=Math.max(.6,(e.d.r||.5)*1.5);e.frz=(e.frz||0)+GCH[wid]/m*(flRm(e)?.35:1);e.frD=1;e.slow=Math.max(e.slow||0,.5);
 if(e.frz>=1){e.frz=0;if(flRm(e)){/* boss e creature grosse non si bloccano: lo strato di ghiaccio scoppia */SG.flash(e.x,e.y+.8,e.z,0xbfeaff,2.4,.2);fx.debris(e.x,e.y+1,e.z+.4,[0xdff6ff,0x9fdcff,0xffffff],SV.fx?12:6,6,.18);SND.shot('gelS',e.x,1);const st=wst(wid);hitE(e,st.dmg/Math.max(.2,st.rate)*1.3,'@gelo')}
  else{e.frT=2.4;e.kb=0;e.stn=0;gnVr(e.x,e.y+.5,e.z,0xdff6ff,1.2,.2);fx.smoke(e.x,.3,e.z,0xe8f6ff,3,.4);SND.shot('gelF',e.x,1)}}}
/* in frantumi: urtato dal rover (ram) o distrutto mentre e' congelato; le schegge raffreddano i vicini */
function gnShat(e,ram){e.frT=0;const x=e.x,y=e.y+.5,z=e.z,st=wst(SV.sel),d=st.dmg/Math.max(.2,st.rate)*.5;fx.debris(x,y,z,[0xdff6ff,0x9fdcff,0xffffff],SV.fx?14:7,ram?9:6,.2);SG.flash(x,y,z,0xbfeaff,2,.16);fx.ring(x,.06,z,0xbfeaff,2.8,.3);SND.shot('gelS',x,1);if(ram){shake(.12);hitstop=Math.max(hitstop,.03);HAPT.play([16],2);fovKick=1.5}
 let n=0;for(const q of enemies)if(q!==e&&axOk(q)&&!q.inv&&!q.d.crate&&n<6&&Math.hypot(q.x-x,q.z-z)<(ram?5:3.2)){n++;q.frz=(q.frz||0)+.4;q.slow=Math.max(q.slow||0,.8);const k=q;flAt(.04*n,()=>{if(!k.dead)hitE(k,d,'@gelo')})}}
function gnIce(dt){let n=0;for(const e of enemies){if(e.dead)continue;if(e.frD>0)e.frD-=dt;else if(e.frz>0)e.frz=Math.max(0,e.frz-dt*.5);if(e.frT>0){e.frT-=dt;n++;if(e.frT<=0){SND.shot('gelC',e.x,1);fx.debris(e.x,e.y+.4,e.z,[0xdff6ff,0x9fdcff],4,3,.1)}else if(e.frT<.5)e.zx=rnd(-.04,.04)}}
 if(!n){if(GI.im)GI.im.visible=false;return}
 if(!GI.im){const g=new THREE.ConeGeometry(.5,1,5);g.translate(0,.5,0);GI.im=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x4a9ad6,emissive:0x1668b0,emissiveIntensity:.6,roughness:.25,metalness:0,flatShading:true}),96);GI.im.frustumCulled=false;scene.add(GI.im)}
 let i=0;for(const e of enemies){if(e.dead||!(e.frT>0)||!e.m.visible)continue;const r=e.d.r||.5,g=Math.min(1,(2.4-e.frT)*9),h=Math.max(.7,r*1.9);for(let k=0;k<7&&i<96;k++){const a=k*.9+e.bx*3,q=k<5?1:.35;GNO.position.set(e.x+(e.zx||0)+Math.cos(a)*r*.85*q,k<5?0:e.m.position.y+r*.5,e.z+Math.sin(a)*r*.85*q);GNO.rotation.set(Math.sin(a)*.38,a,-Math.cos(a)*.38);const s=(.7+.5*((k*37%10)/10))*g;GNO.scale.set(r*.8*s,(k<5?h+e.m.position.y*.7:h*.6)*s,r*.8*s);GNO.updateMatrix();GI.im.setMatrixAt(i++,GNO.matrix)}}GNO.scale.setScalar(1);
 GI.im.count=i;GI.im.visible=i>0;GI.im.instanceMatrix.needsUpdate=true}
