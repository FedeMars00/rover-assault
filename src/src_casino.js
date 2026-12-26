//@@DATA
/* CASINO' DI ZARKO (6.0.0, richiesta utente): ogni tanto al posto del negozio arriva lui vestito da croupier. Si gioca in POLVERE DI STELLE (SV.ds), che non si perde mai,
   come i nuclei: vi si cambiano le essenze (al massimo un quarto per visita), non torna mai indietro e si spende solo al banco dei premi.
   Il vecchio Dado a sette facce, che girava da solo, e' stato tolto dagli oggetti comuni: ora e' questo (richiesta utente: "si puo' ottenere solo qui").
   CZP = i cinque oggetti che si vincono solo qui (richiesta utente; critico ogni tot colpi e dado a sette facce sono idee sue; asso, ruota e doppio di Claude, approvate; gettone verde e rosso suo). pz = prezzo in polvere. */
const CZP={
 settimo:{g:'macchine',f:'r',cz:1,pz:250,col:0xffc83d,w:0,p:0,n:['Settimo colpo','Seventh Shot'],d:['Ogni sette colpi a segno tenti la fortuna: metà delle volte esce un critico enorme.','Every seventh hit you try your luck: half the time it’s a huge critical.'],q:['Sei sono di prova.','The first six are practice.'],
  ic:'<path d="M7 5h10l-6 14"/><path d="M3 9l2 1M3 15l2-1M21 9l-2 1M21 15l-2-1"/>'},
 ruota:{g:'tempesta',f:'r',cz:1,pz:300,col:0xff6a3d,w:0,p:0,n:['Ruota dei colpi','Wheel of Shots'],d:['Ogni volta che cambi corsia la ruota gira: il colpo dopo porta fuoco, gelo, ruggine o fulmine, a caso.','Every time you change lanes the wheel spins: your next hit carries fire, frost, rust or lightning, at random.'],q:['Gira. Poi gira la testa.','It spins. Then so does your head.'],h:['cambia corsia per caricare un effetto a caso','change lanes to load a random effect'],
  ic:'<circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.500 7.500l11 11M17.500 7.500l-11 11"/><path d="M10 1h4l-2 4z"/>'},
 dado:{a:18,g:'giochi',f:'r',cz:1,pz:350,col:0xfff6e6,w:0,p:0,n:['Dado a sette facce','Seven-sided Die'],d:['Lo lanci tu. Più alto è il numero, più grosso è l’effetto. Con uno non succede niente. Con sette succede tutto.','You roll it. The higher the number, the bigger the effect. On a one nothing happens. On a seven everything does.'],q:['La settima faccia si vede solo quando vuole lei.','The seventh side shows only when it feels like it.'],
  ic:'<path d="M12 2l8 4 2 8-6 7H8l-6-7 2-8z"/><path d="M9 9h6l-3 7"/>'},
 doppio:{g:'giochi',f:'r',cz:1,pz:400,col:0x9ad86a,w:0,p:0,n:['Doppio o niente','Double or Nothing'],d:['Quando prendi un oggetto puoi lanciare il gettone di Zarko. Pollice in su: ne ricevi anche un altro. Braccia a X: perdi quello che avevi scelto.','When you take an item you can flip Zarko’s token. Thumbs up: you get another one too. Crossed arms: you lose the one you picked.'],q:['Da una parte ride. Dall’altra pure.','One side is laughing. So is the other.'],
  ic:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M5.500 12l2 2 3-4M14.500 10l4 4M18.500 10l-4 4"/>'},
 asso:{g:'ombra',f:'r',cz:1,pz:500,col:0xff7ac0,w:0,p:0,n:['Asso nella manica','Ace Up the Sleeve'],d:['Una volta per corsa, quando stai per morire, Zarko compare e ti propone una mano di Ventuno. Se vinci riparti con metà vita. Se perdi è finita.','Once per run, when you’re about to die, Zarko shows up and offers a hand of Twenty-One. Win and you’re back with half your health. Lose and it’s over.'],q:['Zarko giura di non averlo mai visto.','Zarko swears he’s never seen it.'],
  ic:'<rect x="6" y="3" width="12" height="18" rx="1.500"/><path d="M12 7l1 3 3 .2-2.300 2 .8 3-2.500-1.700L9.500 15.200l.8-3-2.300-2 3-.2z"/>'},
};
Object.assign(RGI,CZP);for(const k in CZP)RGF[CZP[k].g].L.push(k);
/* usa e getta per la corsa in corso (richiesta utente: la polvere serve anche quando i cinque premi sono presi). Cari, e uno solo per visita */
const CZU=[['heal',60],['over',45],['scudo',40]];
const CZR={ess:3,cap:.25,gift:20,hands:8,bets:[5,10,20],lk:.01,ch:.18,hp:.08};/* essenze per un granello, quota massima, regalo della prima volta, mani per visita, puntate, mano fortunata, quante vincite prova a rubare, quante perdite regala */
const CZT={/* battute: [it, en, es] */
 hi:[['Oggi il bancone riposa. Si gioca.','The counter’s resting today. We play.','Hoy el mostrador descansa. Se juega.'],['Benvenuto al Casinò di Zarko. Legale in quasi tre sistemi.','Welcome to Zarko’s Casino. Legal in almost three systems.','Bienvenido al Casino de Zarko. Legal en casi tres sistemas.'],['Niente merce, oggi. Solo il destino, che mescolo io.','No goods today. Just fate, and I do the shuffling.','Hoy no hay mercancía. Solo el destino, y barajo yo.'],['Siediti. Il tavolo morde meno di me.','Have a seat. The table bites less than I do.','Siéntate. La mesa muerde menos que yo.']],
 first:[['Sorpresa! Qui le essenze diventano polvere di stelle. E la polvere non si perde mai, nemmeno se esplodi. Te ne regalo un pizzico.','Surprise! Here essence becomes stardust. And stardust is never lost, not even if you blow up. Have a pinch on me.','¡Sorpresa! Aquí la esencia se convierte en polvo de estrellas. Y el polvo nunca se pierde, ni aunque explotes. Te regalo una pizca.']],
 bet:[['Quanto ti senti coraggioso?','How brave are you feeling?','¿Cuánto valor tienes hoy?'],['Punta. La fortuna odia aspettare.','Place your bet. Luck hates waiting.','Apuesta. La suerte odia esperar.'],['Io sono neutrale. Il tavolo un po’ meno.','I’m neutral. The table, a bit less.','Yo soy neutral. La mesa, algo menos.'],['Le mani sono vuote. Guarda. Tutte e due.','My hands are empty. Look. Both of them.','Las manos están vacías. Mira. Las dos.']],
 win:[['Bravo. Non farci l’abitudine.','Well done. Don’t get used to it.','Bravo. No te acostumbres.'],['Hai vinto? Controllo le regole.','You won? Let me check the rules.','¿Has ganado? Voy a mirar las reglas.'],['Polvere tua. Sigh.','Your dust. Sigh.','Polvo tuyo. Ay.']],
 lose:[['Il banco ringrazia.','The house thanks you.','La banca te lo agradece.'],['Quasi. Quasi è la mia parola preferita.','Almost. Almost is my favorite word.','Casi. Casi es mi palabra favorita.'],['Non è sfortuna. È abbonamento.','That’s not bad luck. That’s a subscription.','No es mala suerte. Es una suscripción.'],['La prossima è quella buona. Lo dico sempre.','The next one’s the one. I always say that.','La próxima es la buena. Siempre lo digo.']],
 push:[['Pari. Che noia. Riprendi la tua polvere.','A tie. How dull. Take your dust back.','Empate. Qué aburrido. Recupera tu polvo.']],
 sly:[['Ehi, guarda! Una cometa!','Hey, look! A comet!','¡Eh, mira! ¡Un cometa!'],['Che bel soffitto, vero?','Lovely ceiling, isn’t it?','Bonito techo, ¿verdad?'],['Fiuuu, fiu, fiu…','Fweee, fwee, fwee…','Fiuuu, fiu, fiu…']],
 gotYou:[['Va bene, va bene! Mi hai visto. Pago doppio, ma abbassa la voce.','Fine, fine! You saw me. I’ll pay double, just keep it down.','¡Vale, vale! Me has visto. Pago doble, pero baja la voz.'],['Era un riflesso! …D’accordo. Doppio.','It was a reflex! …All right. Double.','¡Ha sido un reflejo! …De acuerdo. Doble.']],
 noCheat:[['Io? Barare? Adesso? No, adesso no.','Me? Cheat? Now? No, not now.','¿Yo? ¿Trampas? ¿Ahora? No, ahora no.'],['Mani pulite. Per una volta sono offeso davvero.','Clean hands. For once I’m genuinely offended.','Manos limpias. Por una vez me ofendo de verdad.']],
 stole:[['Ops. Il banco vince.','Oops. The house wins.','Ups. Gana la banca.'],['Che sfortuna. Capita sempre a me di vincere.','Bad luck. I just keep winning.','Qué mala suerte. Siempre me toca ganar a mí.']],
 help:[['Ehi. Nessuno ha visto nulla. Tieni.','Hey. Nobody saw a thing. Here.','Eh. Nadie ha visto nada. Toma.'],['Mi è scivolata una mano. In tuo favore. Non dirlo in giro.','My hand slipped. In your favor. Don’t spread it around.','Se me ha escapado la mano. A tu favor. No lo cuentes.']],
 lucky:[['Mano fortunata! Se vinci pago cinque volte. Me ne pento già.','Lucky hand! If you win I pay five times. I regret it already.','¡Mano con suerte! Si ganas pago cinco veces. Ya me arrepiento.']],
 jack:[['NO. No no no. …Complimenti.','NO. No no no. …Congratulations.','NO. No no no. …Enhorabuena.'],['Colpo grosso! La mia povera cresta!','Jackpot! My poor crest!','¡Premio gordo! ¡Mi pobre cresta!']],
 ace:[['Fermo lì. Prima di andartene… una mano. Se vinci, torni indietro.','Hold it. Before you go… one hand. Win and you go back.','Quieto ahí. Antes de irte… una mano. Si ganas, vuelves.']],
 aceW:[['Vai. E non dire a nessuno che sono buono.','Go. And don’t tell anyone I’m nice.','Vete. Y no le digas a nadie que soy bueno.']],
 aceL:[['Mi dispiace. Davvero. Un po’.','I’m sorry. Really. A little.','Lo siento. De verdad. Un poco.']],
 end:[['Per oggi il tavolo chiude. Anche la fortuna dorme.','The table’s closed for today. Even luck needs sleep.','Por hoy la mesa cierra. La suerte también duerme.']],
 buy:[['Questo non l’ha mai avuto nessun altro. Credo.','Nobody else has ever owned this. I think.','Esto no lo ha tenido nadie más. Creo.'],['Pagato in polvere di stelle. Che classe.','Paid in stardust. Classy.','Pagado con polvo de estrellas. Qué clase.']],
 fix:[['Come nuovo. Quasi meglio di nuovo.','Good as new. Almost better than new.','Como nuevo. Casi mejor que nuevo.']],
 poor:[['Ti manca polvere. Cambia qualche essenza o vinci di più.','You’re short on dust. Trade some essence or win more.','Te falta polvo. Cambia esencia o gana más.']],
};
/* ruota da 19: corallo e nero alternati, zero verde */
const CZW=[0,1,2,4,3,6,5,7,8,9,10,12,11,14,13,15,16,17,18],CZC=new Set([1,4,6,7,9,12,14,15,17]);
/* rulli: 0 paperella, 1 ombrellino, 2 cactus, 3 cocktail, 4 rover, 5 Zarko. CZL = quanto paga il tris */
const CZS=[[0,1,2,0,3,1,4,0,2,1,3,5],[1,0,3,2,0,1,5,3,0,2,1,4],[0,2,1,3,0,4,1,2,0,3,1,5]],CZL=[4,5,12,14,40,100];
//@@CODE
Object.assign(ZBD,{over:{name:'Overclock',desc:'La tua arma spara il 30% più in fretta fino alla prossima sosta',price:0,col:0xff9a2a}});
Object.assign(ICON,{over:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 9-12h-6z"/></svg>'});
/* ================= CASINO' =================
 CZ.v: 'hall' (Zarko dietro al tavolo: cambio, premi, siediti), 'bet' (puntata), 'play' (mano in corso), 'end' (esito). La mano e' un generatore: `yield n` aspetta n secondi, `yield f` aspetta che f() sia vera;
 lo stesso codice gira senza attese in czSim (probabilita' misurate: tools/rev/casino_sim.py). Moltiplicatori LORDI: 1 = riprendi la puntata. */
const CZ={on:0,v:'',gm:'bj',gen:null,w:0,wf:null,inp:null,ask:null,n:0,ex:0,bet:1,sel:null,m:0,win:0,lk:1,plan:'',ch:0,got:0,acc:0,sim:0,z:0,jk:0,hw:0,tk:null,lean:0,look:0,tag:[],res:'',si:-1,b:null,lb:'',shp:0};
SV.ds=SV.ds||0;SV.cp=SV.cp||{};SV.cz=SV.cz||{n:0,h:0,w:0,j:0,g:0};
const czP=a=>{const q=pick(a);return $t(q[0],q[1],q[2])};
const czNm=()=>({bj:['Ventuno','Twenty-One','Veintiuno'],ru:['Roulette','Roulette','Ruleta'],da:['Dadi','Dice','Dados'],bi:['Tre bicchieri','Three Cups','Tres vasos'],sl:['Rulli','Reels','Rodillos']})[CZ.gm];
const czHow=()=>({bj:$t('Avvicinati a 21 senza superarlo e batti Zarko.','Get close to 21 without going over and beat Zarko.','Acércate a 21 sin pasarte y gana a Zarko.'),
 ru:$t('Scegli dove cade la pallina.','Pick where the ball lands.','Elige dónde cae la bola.'),
 da:$t('Fai più di Zarko. Lui tira tre dadi e tiene i due migliori. Tu puoi ritirarne uno.','Roll higher than Zarko. He rolls three dice and keeps the best two. You can reroll one.','Saca más que Zarko. Él lanza tres dados y se queda los dos mejores. Tú puedes repetir uno.'),
 bi:$t('Segui il bicchiere con la stella.','Keep your eye on the cup with the star.','Sigue el vaso con la estrella.'),
 sl:$t('Tre uguali pagano. Due uguali ti ridanno la puntata.','Three of a kind pays. Two of a kind returns your bet.','Tres iguales pagan. Dos iguales devuelven la apuesta.')})[CZ.gm];
/* ---------- quando arriva: in media un Zarko su cinque (richiesta utente): SV.czA cresce di .2 a ogni sosta e scala di 1 quando esce, cosi' la media e' esatta anche se mai al primo Zarko della corsa, mai a chi e' messo male o ha solo il blaster, mai due nella stessa corsa ---------- */
function czDecide(){if(!run)return;const z=run.zs||(run.zs=[]);if(!z.includes(run.si)){z.push(run.si);SV.czA=Math.min(1.4,(SV.czA==null?.5:SV.czA)+.2)}
 if(run.cz==null||run.cz.si!==run.si){const f=window.__cz,ok=z.length>1&&rgWeapon()&&hp>=maxHP()*.45&&!(run.cz&&run.cz.on),on=f!=null?!!f:ok&&Math.random()<SV.czA;let g=pick(Object.keys(CZG).filter(k=>k!==SV.czL));if(typeof f==='string')g=f;
  if(on)SV.czA-=1;run.cz={si:run.si,on:on?1:run.cz&&run.cz.on?2:0,here:on?1:0,g,n:CZR.hands,ex:0}}
 czDress(!!run.cz.here)}
/* ---------- arredo: tavolo sul bancone e divisa, costruiti la prima volta ---------- */
const czGeo=(k,gl)=>wmPart('z_casino',k+(gl?'_g':''),gl),CZGM={};
function czMesh(k,par,x,y,z){const G=CZGM[k]||(CZGM[k]=[czGeo(k),czGeo(k,1)]),g=new THREE.Group();g.position.set(x||0,y||0,z||0);if(G[0]){const m=new THREE.Mesh(G[0],ZKMAT());m.castShadow=true;m.receiveShadow=k==='table';g.add(m)}if(G[1])g.add(new THREE.Mesh(G[1],ZKEM()));par.add(g);return g}
function czBuild(){if(CZ.b)return CZ.b;const r=shopM.userData.r,lr=r.lz.userData.r,b=CZ.b={};
 const g=b.g=new THREE.Group();g.position.set(0,1.765,1.3);r.body.add(g);czMesh('table',g);
 b.vis=czMesh('visor',lr.head,0,.45,.03);b.vis.rotation.x=-.16;b.vest=czMesh('vest',lr.torso,0,0,0);b.bow=czMesh('bow',lr.torso,0,.83,.225);b.bow.rotation.x=-.25;
 b.feltC=document.createElement('canvas');b.feltC.width=512;b.feltC.height=192;b.feltT=new THREE.CanvasTexture(b.feltC);const fm=new THREE.MeshBasicMaterial({map:b.feltT,transparent:true,blending:THREE.NormalBlending,depthWrite:false,opacity:1});b.felt=new THREE.Mesh(new THREE.PlaneGeometry(2.9,1.0875).rotateX(-Math.PI/2),fm);b.felt.position.set(0,.017,.06);b.felt.renderOrder=1;g.add(b.felt);
 b.chips=[];for(let i=0;i<14;i++){const c=czMesh('chip',g);c.visible=false;b.chips.push(c)}
 return b}
function czDress(on){if(!on&&!CZ.b)return;const b=czBuild(),lr=shopM.userData.r.lz.userData.r;b.g.visible=b.vis.visible=b.vest.visible=b.bow.visible=on;lr.gog.visible=!on;CZ.dr=on;if(on){czGame(run.cz.g);czProps(CZ.gm)}}
function czFelt(){const b=CZ.b,x=b.feltC.getContext('2d'),W=512,H=192;x.clearRect(0,0,W,H);x.strokeStyle='#e0f0a8';x.fillStyle='#e0f0a8';x.lineWidth=4;x.textAlign='center';x.textBaseline='middle';const f=s=>x.font='700 '+s+'px "Chakra Petch",sans-serif';
 if(CZ.gm==='bj'){f(17);x.save();x.translate(W/2,-250);for(const [t,R] of[[$t('IL BANCO STA A 17 · QUASI SEMPRE','DEALER STANDS ON 17 · MOSTLY','LA BANCA SE PLANTA EN 17 · CASI SIEMPRE'),352]]){const n=t.length,sp=.0315;for(let i=0;i<n;i++){x.save();x.rotate(-(i-(n-1)/2)*sp);x.fillText(t[i],0,R);x.restore()}}x.restore();for(let i=0;i<2;i++)x.strokeRect(196+i*62,118,58,70)}
 else if(CZ.gm==='da'){f(22);x.fillText('ZARKO',86,56);x.fillText($t('TU','YOU','TÚ'),86,146);x.setLineDash([10,8]);x.beginPath();x.moveTo(24,100);x.lineTo(W-24,100);x.stroke();x.setLineDash([])}
 else if(CZ.gm==='bi'){for(const u of[-1,0,1]){x.beginPath();x.ellipse(W/2+u*.72*176.5,96,38,34,0,0,7);x.stroke()}f(16);x.fillText($t('OCCHIO ALLE MANI','WATCH THE HANDS','OJO A LAS MANOS'),W/2,172)}
 else{x.beginPath();x.ellipse(W/2,96,150,84,0,0,7);x.stroke()}
 /* posto della puntata: stella */const cx=52,cy=CZ.gm==='bj'?150:CZ.gm==='da'?0:160;if(cy){x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,R=i%2?13:27;x.lineTo(cx+Math.sin(a)*R,cy-Math.cos(a)*R)}x.closePath();x.stroke()}
 b.feltT.needsUpdate=true}
/* ---------- movimento: spostamenti con durata, mani che arrivano dove serve ---------- */
const CZM=[],CZV=new THREE.Vector3(),CZV2=new THREE.Vector3(),CZV3=new THREE.Vector3(),CZQ=new THREE.Quaternion(),CZQ2=new THREE.Quaternion(),CZDN=new THREE.Vector3(0,-1,0),CZX=new THREE.Vector3(1,0,0);
function czMove(o,x,y,z,d,op){op=op||{};for(let i=CZM.length-1;i>=0;i--)if(CZM[i].o===o)CZM.splice(i,1);if(CZ.sim||!(d>0)){o.position.set(x,y,z);if(op.q)o.quaternion.copy(op.q);if(op.rz!=null)o.rotation.z=op.rz;if(op.ry!=null)o.rotation.y=op.ry;if(op.end)op.end();return}
 CZM.push({o,t:-(op.dl||0),d,x0:0,y0:0,z0:0,x,y,z,arc:op.arc||0,rz:op.rz,ry:op.ry,rz0:0,ry0:0,q:op.q||null,q0:op.q?new THREE.Quaternion():null,sp:op.sp||0,ez:op.ez||E.ioC,end:op.end,go:0})}
function czTw(dt){for(let i=CZM.length-1;i>=0;i--){const m=CZM[i],o=m.o;m.t+=dt;if(m.t<0)continue;if(!m.go){m.go=1;m.x0=o.position.x;m.y0=o.position.y;m.z0=o.position.z;m.rz0=o.rotation.z;m.ry0=o.rotation.y;if(m.q)m.q0.copy(o.quaternion);o.visible=true}
  const u=Math.min(1,m.t/m.d),k=m.ez(u);o.position.set(lerp(m.x0,m.x,k),lerp(m.y0,m.y,k)+m.arc*4*u*(1-u),lerp(m.z0,m.z,k));if(m.rz!=null)o.rotation.z=lerp(m.rz0,m.rz,k);if(m.ry!=null)o.rotation.y=lerp(m.ry0,m.ry,k);
  if(m.q){o.quaternion.copy(m.q0).slerp(m.q,k);if(m.sp){CZQ.setFromAxisAngle(CZX,(1-k)*m.sp);o.quaternion.premultiply(CZQ)}}
  if(u>=1){const f=m.end;CZM.splice(CZM.indexOf(m),1);if(f)f()}}}
/* mani: meta in coordinate del tavolo; k = quanto la posa segue il tavolo invece dell'animazione normale */
const CZH=[-1,1].map(sd=>({sd,x:sd*.7,y:.1,z:-.5,X:sd*.7,Y:.1,Z:-.5,v:9,k:0,K:0,hold:null,hx:0,hy:0,hz:0,wv:0}));
function czHand(i,x,y,z,v){const h=CZH[i];h.X=x;h.Y=y;h.Z=z;h.v=v||11;h.K=1}
const czRest=v=>{for(const h of CZH){h.X=CZ.gm==='sl'?(h.sd<0?.5:1.25):h.sd*.72;h.Y=.09;h.Z=-.47;h.v=v||7;h.K=CZ.v==='hall'?0:1;h.hold=null}};
const czAt=i=>{const h=CZH[i];return Math.abs(h.x-h.X)+Math.abs(h.y-h.Y)+Math.abs(h.z-h.Z)<.07};
function czIK(dt,r){const b=CZ.b;for(let i=0;i<2;i++){const h=CZH[i],A=r.arms[i],F=r.fore[i],H=r.hands[i],am=A.children[0],fm=F.children[0];h.k=damp(h.k,h.K,6,dt);h.x=damp(h.x,h.X,h.v,dt);h.y=damp(h.y,h.Y,h.v,dt);h.z=damp(h.z,h.Z,h.v,dt);
  if(h.hold){h.hold.position.set(h.x+h.hx,h.y+h.hy,h.z+h.hz)}
  if(h.k<.01){if(am.scale.y!==1){am.scale.y=fm.scale.y=1;F.position.y=-.36;H.position.y=-.27;H.rotation.set(0,0,0)}continue}
  CZV.set(h.x,h.y+.1+(h.wv?Math.sin(T*22)*.02*h.wv:0),h.z-.06);b.g.localToWorld(CZV);r.torso.worldToLocal(CZV);CZV.sub(A.position);const L0=CZV.length(),s=Math.max(1,Math.min(1.9,L0/.72)),l1=.36*s,l2=.4*s,L=Math.min(L0,(l1+l2)*.999);CZV.normalize();
  CZV2.set(h.sd*.9,.35,-.25);CZV2.addScaledVector(CZV,-CZV2.dot(CZV)).normalize();const ca=clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),sa=Math.sqrt(1-ca*ca);CZV3.copy(CZV).multiplyScalar(ca).addScaledVector(CZV2,sa);/* braccio */
  CZQ.setFromUnitVectors(CZDN,CZV3);CZV.multiplyScalar(L).addScaledVector(CZV3,-l1).normalize();CZV2.copy(CZV);CZV2.applyQuaternion(CZQ2.copy(CZQ).invert());A.quaternion.slerp(CZQ,h.k);CZQ2.setFromUnitVectors(CZDN,CZV2);F.quaternion.slerp(CZQ2,h.k);
  const q=lerp(1,s,h.k);am.scale.y=fm.scale.y=q;F.position.y=-.36*q;H.position.y=-.27*q;H.rotation.y=Math.PI*h.k;H.rotation.x=-.55*h.k}}
/* ---------- carte: un solo foglio disegnato una volta, 52 facce piu' il dorso. Semi del gioco: ingranaggio, maschera, fiamma, stella ---------- */
const CZK={t:null,p:[]},CZN=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function czSuit(x,s,cx,cy,r){x.beginPath();if(s===0){for(let i=0;i<16;i++){const a=i*Math.PI/8,R=i%4<2?r:r*.72;x.lineTo(cx+Math.sin(a)*R,cy-Math.cos(a)*R)}x.closePath();x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(cx,cy,r*.32,0,7);x.fill();x.globalCompositeOperation='destination-over';x.fillStyle='#fff6e6';x.beginPath();x.arc(cx,cy,r*.4,0,7);x.fill();x.globalCompositeOperation='source-over'}
 else if(s===1){x.moveTo(cx-r*.8,cy-r*.8);x.lineTo(cx+r*.8,cy-r*.8);x.lineTo(cx+r*.7,cy+r*.2);x.lineTo(cx,cy+r);x.lineTo(cx-r*.7,cy+r*.2);x.closePath();x.fill();x.fillStyle='#fff6e6';x.fillRect(cx-r*.5,cy-r*.35,r*.35,r*.25);x.fillRect(cx+r*.15,cy-r*.35,r*.35,r*.25)}
 else if(s===2){x.moveTo(cx,cy-r);x.quadraticCurveTo(cx+r,cy,cx+r*.7,cy+r*.5);x.quadraticCurveTo(cx+r*.4,cy+r,cx,cy+r);x.quadraticCurveTo(cx-r*.5,cy+r,cx-r*.7,cy+r*.45);x.quadraticCurveTo(cx-r*.8,cy,cx-r*.25,cy-r*.2);x.closePath();x.fill()}
 else{for(let i=0;i<8;i++){const a=i*Math.PI/4,R=i%2?r*.36:r*1.05;x.lineTo(cx+Math.sin(a)*R,cy-Math.cos(a)*R)}x.closePath();x.fill()}}
function czAtlas(){if(CZK.t)return CZK.t;const c=document.createElement('canvas'),w=74,h=106;c.width=w*14;c.height=h*4;const x=c.getContext('2d'),C=['#140a07','#c0401a','#c0401a','#140a07'];
 for(let s=0;s<4;s++)for(let n=0;n<14;n++){const X=n*w,Y=s*h;if(n===13){x.fillStyle='#8a2e5a';x.fillRect(X,Y,w,h);x.fillStyle='#fff6e6';x.fillRect(X+5,Y+5,w-10,h-10);x.fillStyle='#8a2e5a';x.fillRect(X+8,Y+8,w-16,h-16);x.fillStyle='#ffc83d';czSuit(x,3,X+w/2,Y+h/2,24);x.fillStyle='#ff7ac0';for(const [a,b] of[[18,20],[w-18,20],[18,h-20],[w-18,h-20]])czSuit(x,3,X+a,Y+b,8);continue}
  const o=document.createElement('canvas');o.width=w;o.height=h;const y=o.getContext('2d');y.fillStyle=C[s];y.font=`800 ${n===9?38:44}px "Chakra Petch",sans-serif`;y.textBaseline='top';y.textAlign='left';y.fillText(CZN[n],n===9?3:7,6);
  y.fillStyle=C[s];if(n<10)czSuit(y,s,w-27,h-31,20);else{/* figure: paperella, cocktail, Zarko */czSuit(y,s,18,62,11);czFig(y,n===10?0:n===11?3:5,w-28,h-31,22)}
  y.globalCompositeOperation='destination-over';y.fillStyle='#fff6e6';y.fillRect(0,0,w,h);x.drawImage(o,X,Y);x.strokeStyle='#8a4f28';x.lineWidth=3;x.strokeRect(X+1.5,Y+1.5,w-3,h-3)}
 const t=CZK.t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
/* figure dei rulli e delle carte, disegnate in un cerchio di raggio r */
function czFig(x,k,cx,cy,r){const S=(c,f)=>{x.fillStyle=c;x.beginPath();f();x.fill()},A=(a,b,R)=>x.arc(cx+a*r,cy+b*r,R*r,0,7),P=(...q)=>{q.forEach(([a,b],i)=>i?x.lineTo(cx+a*r,cy+b*r):x.moveTo(cx+a*r,cy+b*r));x.closePath()};
 if(k===0){S('#ffc83d',()=>x.ellipse(cx,cy+.35*r,.85*r,.52*r,0,0,7));S('#ffc83d',()=>P([-.8,.2],[-1.05,-.2],[-.4,.1]));S('#ffc83d',()=>A(.3,-.32,.46));S('#ff6a3d',()=>P([.65,-.4],[1.1,-.2],[.68,-.08]));S('#140a07',()=>A(.42,-.42,.1));S('#ff9a2a',()=>x.ellipse(cx-.15*r,cy+.38*r,.4*r,.22*r,0,0,7))}
 else if(k===1){S('#8a4f28',()=>P([-.05,-.9],[.05,-.9],[.05,.95],[-.05,.95]));for(let i=0;i<4;i++)S(i%2?'#fff6e6':'#ff7ac0',()=>{x.moveTo(cx,cy-.8*r);x.lineTo(cx+(-1+i*.5)*r,cy+.15*r);x.lineTo(cx+(-.5+i*.5)*r,cy+.15*r);x.closePath()})}
 else if(k===2){S('#3aa05c',()=>{x.ellipse(cx,cy-.15*r,.34*r,.75*r,0,0,7)});S('#3aa05c',()=>P([-.85,-.35],[-.6,-.35],[-.6,0],[0,0],[0,.22],[-.85,.22]));S('#3aa05c',()=>P([.85,-.55],[.6,-.55],[.6,-.2],[0,-.2],[0,.02],[.85,.02]));S('#c0602a',()=>P([-.5,.5],[.5,.5],[.38,1],[-.38,1]));S('#ff7ac0',()=>A(0,-.9,.17));for(const [a,b] of[[-.1,-.4],[.1,-.1],[-.1,.2]])S('#e0f0a8',()=>P([a-.05,b],[a+.05,b],[a+.05,b+.15],[a-.05,b+.15]))}
 else if(k===3){S('#2a8a9a',()=>P([-.85,-.55],[.85,-.55],[.06,.4],[-.06,.4]));S('#ff9a2a',()=>P([-.62,-.32],[.62,-.32],[.06,.36],[-.06,.36]));S('#8a4f28',()=>P([-.05,.35],[.05,.35],[.05,.85],[-.05,.85]));S('#8a4f28',()=>x.ellipse(cx,cy+.9*r,.45*r,.12*r,0,0,7));S('#ff6a3d',()=>A(.5,-.7,.2))}
 else if(k===4){S('#2a8a9a',()=>P([-.7,-.1],[-.45,-.55],[.45,-.55],[.7,-.1],[.8,.35],[-.8,.35]));S('#2e1810',()=>P([-1,.2],[1,.2],[.85,.8],[-.85,.8]));for(let i=0;i<3;i++)S('#c07a3c',()=>A(-.55+i*.55,.5,.19));S('#ffc83d',()=>P([-.3,-.4],[.3,-.4],[.42,-.12],[-.42,-.12]));S('#2e1810',()=>P([-.09,-.98],[.09,-.98],[.09,-.5],[-.09,-.5]))}
 else{S('#ff9a2a',()=>P([-.55,.1],[-1.1,-.25],[-1,.55],[-.5,.55]));S('#ff9a2a',()=>P([.55,.1],[1.1,-.25],[1,.55],[.5,.55]));S('#3aa05c',()=>x.ellipse(cx,cy+.3*r,.82*r,.56*r,0,0,7));for(const s of[-1,1]){S('#3aa05c',()=>A(s*.45,-.3,.38));S('#ffc83d',()=>A(s*.45,-.32,.28));S('#140a07',()=>P([s*.45-.06,-.55],[s*.45+.06,-.55],[s*.45+.06,-.1],[s*.45-.06,-.1]))}x.strokeStyle='#140a07';x.lineWidth=Math.max(1.5,r*.09);x.beginPath();x.moveTo(cx-.6*r,cy+.38*r);x.quadraticCurveTo(cx,cy+.72*r,cx+.6*r,cy+.38*r);x.stroke()}}
function czCards(){const b=CZ.b;if(!CZK.p.length){const m=new THREE.MeshBasicMaterial({map:czAtlas(),opacity:ZMK});for(let i=0;i<14;i++){const g=new THREE.BufferGeometry(),w=.19,h=.272,t=.004;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-w,t,-h, w,t,-h, w,t,h, -w,t,h, -w,-t,-h, w,-t,-h, w,-t,h, -w,-t,h]),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(16),2));g.setIndex([0,3,2,0,2,1,4,5,6,4,6,7]);const o=new THREE.Mesh(g,m);o.castShadow=false;o.visible=false;o.frustumCulled=false;b.g.add(o);czBack(o);CZK.p.push(o)}}for(const o of CZK.p){o.visible=false;o.userData.u=0}}
const czUV=(o,k,col,row)=>{const a=o.geometry.attributes.uv,x0=col/14+.001,x1=(col+1)/14-.001,y1=1-row/4-.002,y0=1-(row+1)/4+.002;if(!k){a.setXY(0,x0,y1);a.setXY(1,x1,y1);a.setXY(2,x1,y0);a.setXY(3,x0,y0)}else{a.setXY(4,x1,y1);a.setXY(5,x0,y1);a.setXY(6,x0,y0);a.setXY(7,x1,y0)}a.needsUpdate=true};
const czBack=o=>czUV(o,1,13,0),czFace=(o,c)=>czUV(o,0,c%13,c/13|0);
/* ---------- domande al giocatore ---------- */
function*czAsk(opts,sim){if(CZ.sim)return sim();CZ.ask=opts;CZ.inp=null;czDraw();yield()=>CZ.inp!=null;const v=CZ.inp;CZ.inp=null;CZ.ask=null;czDraw();return v}
const czTag=(i,t,x,y,z,c)=>{if(CZ.sim)return;const e=CZ.tag[i]||(CZ.tag[i]={x:0,y:0,z:0,px:-1,py:-1,t:'',c:''});e.x=x;e.y=y;e.z=z;const el=ui('czG').children[i];if(e.t!==t){e.t=t;el.textContent=t;el.hidden=t==='';if(t!=='')retrig(el,'pop')}if(e.c!==(c||'')){el.className=(c||'')+' pop';e.c=c||''}};
const czTags0=()=>{for(let i=0;i<3;i++)czTag(i,'',0,0,0)};
const czS=n=>{if(!CZ.sim)SND.mk(n)};
/* IMBROGLIO: finestra in cui si puo' coglierlo sul fatto (tasto TI HO VISTO). act = cosa fa di nascosto. Torna vero se e' stato visto */
function*czSly(i,x,y,z,act){if(CZ.sim){act();return false}CZ.ch=1;CZ.got=0;CZ.look=i?-1:1;czSayT(CZT.sly,'');czS('whis');yield .25;czHand(i,x,y,z,6);yield .45;czGlint(x,y+.12,z);yield .35;if(!CZ.got){act();czS('card')}yield .4;CZ.ch=0;CZ.look=0;czRest();return !!CZ.got}
function czGlint(x,y,z){CZV.set(x,y,z);CZ.b.g.localToWorld(CZV);for(let k=0;k<4;k++)FXG.add({x:CZV.x+rnd(-.05,.05),y:CZV.y,z:CZV.z,vx:rnd(-.3,.3),vy:rnd(.2,.7),vz:0,life:.4,s0:.06,s1:0,c:CC(0xffe0a0),scroll:0})}
/* AIUTO: strizza l'occhio e sistema le cose a tuo favore */
function*czHelp(i,x,y,z,act){if(CZ.sim){act();return}yield .5;czSayT(CZT.help,'happy');CZ.look=i?1:-1;czHand(i,x,y,z,8);yield .7;act();czS('card');czGlint(x,y+.1,z);yield .7;CZ.look=0;czRest();yield .4}
const czSayT=(a,m)=>{if(!CZ.sim)zSay(czP(a),m)};
/* ================= I CINQUE GIOCHI ================= */
const CZG={
/* ---------- VENTUNO ---------- */
bj:{view:{w:2.75,py:4.1,pz:3.3,ly:1.38,lz:1.3},
*run(){const D=[];for(let i=0;i<52;i++)D.push(i);for(let i=51;i>0;i--){const j=Math.random()*(i+1)|0,t=D[i];D[i]=D[j];D[j]=t}czCards();const me=[],he=[],mo=[],ho=[],V=c=>Math.min(10,c%13+1),tot=a=>{let s=0,n=0;for(const c of a){s+=V(c);if(c%13===0)n++}return n&&s+10<=21?s+10:s};
 const px=(i,n)=>(i-(n-1)/2)*(n>4?.3:.41),row=(L,z,d,n)=>L.forEach((o,i)=>{if(!CZ.sim)czMove(o,px(i,n||L.length),.02+i*.009,z,d||.25)});
 function*give(who,L,O,up){const c=D.pop(),o=CZK.p.find(q=>!q.userData.u);L.push(c);if(!o)return;o.userData.u=1;O.push(o);if(CZ.sim)return;czFace(o,c);const z=who?.4:-.17;o.visible=true;o.position.set(1.16,.17,-.2);o.rotation.set(0,0,Math.PI);czHand(1,1.12,.2,-.2,16);yield .16;czS('card');row(O.slice(0,-1),z,.25,O.length);const x=px(O.length-1,O.length);czHand(1,lerp(1.1,x,.7),.16,z*.6-.06,13);czMove(o,x,.02+O.length*.009,z,.34,{arc:.12,rz:up?0:Math.PI});yield .3}
 const flip=(o,up)=>{if(!CZ.sim){czS('card');czMove(o,o.position.x,o.position.y,o.position.z,.3,{arc:.14,rz:up?0:Math.PI})}},tg=h=>{czTag(0,String(tot(me)),-.95,.02,.4,tot(me)>21?'bad':tot(me)===21?'top':'');czTag(1,h?(he[0]%13===0?'A':V(he[0]))+' + ?':String(tot(he)),-.95,.02,-.17,!h&&tot(he)>21?'bad':'')};
 const swap=(L,O,c)=>{const o=O[O.length-1];L[L.length-1]=c;if(!CZ.sim)czFace(o,c)},find=(L,ok)=>{const q=L.slice(0,-1),a=[];for(let v=0;v<13;v++){const t=tot([...q,v]);if(ok(t))a.push(v)}return a.length?pick(a)+13*(Math.random()*4|0):-1};
 yield*give(1,me,mo,1);yield*give(0,he,ho,1);yield*give(1,me,mo,1);yield*give(0,he,ho,0);czRest();tg(1);yield .3;
 const nat=tot(me)===21,hn=tot(he)===21;if(nat){flip(ho[1],1);yield .5;tg(0);yield .5;return hn?1:2.5}
 let mult=1,dbl=0;while(tot(me)<21&&me.length<5){const o=[['stand',$t('STO','STAND','ME PLANTO'),'go'],['hit',$t('CARTA','HIT','CARTA'),'alt']];if(me.length===2&&CZ.bv&&SV.ds>=CZ.bv)o.push(['dbl',$t('RADDOPPIO','DOUBLE','DOBLO'),'alt']);
  const a=yield*czAsk(o,()=>{const t=tot(me),u=V(he[0]);if(me.length===2&&(t===11||t===10)&&u<10&&u>1)return'dbl';return t<=11||t<17&&(u>=7||u===1)||t===12&&u<4?'hit':'stand'});
  if(a==='stand')break;if(a==='dbl'){dbl=1;czPay(-CZ.bv);CZ.xb=CZ.bv;if(!CZ.sim)czStack(CZ.bv*2)}yield*give(1,me,mo,1);czRest();tg(1);yield .25;if(dbl)break}
 let m=tot(me);
 if(m>21){if(CZ.plan==='a'){const c=find(me,t=>t<=21&&t>=19);if(c>=0){yield*czHelp(1,mo[mo.length-1].position.x,.1,.3,()=>swap(me,mo,c));m=tot(me);tg(1)}}if(m>21){yield .5;return 0}}
 flip(ho[1],1);yield .45;tg(0);while(tot(he)<17){yield .35;yield*give(0,he,ho,1);tg(0)}czRest();yield .45;
 let h=tot(he);const five=me.length>=5;
 if(CZ.plan==='b'&&(h>21||m>h)&&m<21&&!five){const c=find(he,t=>t<=21&&t>m);if(c>=0){const o=ho[ho.length-1];if(yield*czSly(1,CZ.sim?0:o.position.x,.08,-.24,()=>swap(he,ho,c)))return-(dbl?2:2);h=tot(he);tg(0);yield .5}}
 if(CZ.plan==='a'&&h<=21&&m<=h){const c=find(me,t=>t<=21&&t>h);if(c>=0){yield*czHelp(1,CZ.sim?0:mo[mo.length-1].position.x,.1,.3,()=>swap(me,mo,c));m=tot(me);tg(0)}}
 return five?2.5:h>21||m>h?2:m===h?1:0}},
/* ---------- ROULETTE ---------- */
ru:{view:{w:2.7,py:4.7,pz:3.1,ly:1.45,lz:1.4},
 ok:()=>CZ.sel!=null,pay:s=>s==='c'||s==='n'||s==='p'||s==='d'?2:s[0]==='s'?3:18,
 hit:(s,n)=>s==='c'?CZC.has(n):s==='n'?n>0&&!CZC.has(n):s==='p'?n>0&&n%2===0:s==='d'?n%2===1:s[0]==='s'?n>0&&Math.floor((n-1)/6)===+s[1]:n===+s,
*run(){const s=CZ.sel,G=CZG.ru,pay=G.pay(s);let i=Math.random()*19|0;const w=CZ.b.ru,out=CZ.R={i,j:i,h:0};
 if(!CZ.sim){czHand(1,.6,.42,-.1,12);yield .35;czHand(1,.1,.5,-.4,14);czS('spin');const r0=w.rot.rotation.y,T0=5.4;let lp=-1;w.ball.visible=true;
  /* pallina: gira al contrario, perde quota, salta fra due caselle e si ferma in quella estratta */
  CZ.tk=dt=>{out.t=(out.t||0)+dt;const u=Math.min(1,out.t/T0),e=1-(1-u)*(1-u);w.rot.rotation.y=r0+e*9;const pa=out.j*2*Math.PI/19,k=u<.82?Math.pow(1-u/.82,1.7):0,hop=u>.66&&u<.9?Math.sin((u-.66)/.24*Math.PI*3)*.33*(1-(u-.66)/.24):0,a=w.rot.rotation.y+pa-k*30-.33*0+hop*.9;const dn=sat((u-.55)/.27),R1=lerp(.7,.4,E.ioC(dn)),y=lerp(.125,.095,dn)+(u>.62&&u<.92?Math.abs(Math.sin(u*46))*.1*(1-(u-.62)/.3):0);out.a=a;if(!out.h)w.ball.position.set(Math.sin(a)*R1,y,Math.cos(a)*R1);
   const q=Math.floor((a-w.rot.rotation.y)/(2*Math.PI/19));if(q!==lp){lp=q;if(u<.95)SND.mk(u>.6?'hop':'tik')}CZ.zm=sat((u-.45)/.4)};
  czRest(5);yield()=>out.t>=T0;yield .3}
 let n=CZW[i];const nb=()=>[1,-1,2,-2].map(d=>(i+d+19)%19),jump=j=>{i=j;n=CZW[j];out.j=j;if(!CZ.sim){out.h=1;const a=w.rot.rotation.y+j*2*Math.PI/19;czS('hop');czMove(w.ball,Math.sin(a)*.4,.095,Math.cos(a)*.4,.4,{arc:.12,end:()=>{czS('hop')}})}};
 const show=()=>czTag(0,String(n),-.95,.05,.3,n===0?'ok':CZC.has(n)?'bad':'blk');
 if(G.hit(s,n)&&CZ.plan==='b'){const j=nb().find(q=>!G.hit(s,CZW[q]));if(j!=null){if(yield*czSly(1,CZ.sim?0:w.ball.position.x+.14,.3,CZ.sim?0:w.ball.position.z-.05,()=>jump(j)))return-pay;yield .6}}
 else if(!G.hit(s,n)&&CZ.plan==='a'&&pay<18){const j=nb().find(q=>G.hit(s,CZW[q]));if(j!=null){yield*czHelp(0,CZ.sim?0:w.ball.position.x-.14,.3,CZ.sim?0:w.ball.position.z-.05,()=>jump(j));yield .3}}
 show();yield .7;return G.hit(s,n)?pay:0}},
/* ---------- DADI: tu contro Zarko ---------- */
da:{view:{w:2.6,py:3.9,pz:3.3,ly:1.75,lz:1.2},
*run(){const b=CZ.b,R6=()=>1+(Math.random()*6|0),z=[R6(),R6()],me=[R6(),R6()],d=b.da;
 const thr=function*(i,n,mine,k){const o=d[i];if(CZ.sim)return;const x=(k===2?.5:mine?(k?.26:-.22):(k?.12:-.3))+rnd(-.05,.05),zz=(mine?.36:-.2)+rnd(-.05,.05);o.visible=true;if(mine)o.position.set(rnd(-.4,.4),.75,1.25);else o.position.set(CZH[1].x,.24,CZH[1].z);czMove(o,x,.118,zz,.62,{arc:.42,q:czDie(n),sp:11+rnd(0,6),ez:t=>1-Math.pow(1-t,1.7),end:()=>{czS('dice')}})};
 for(const o of d)o.visible=false;if(!CZ.sim){czHand(1,.6,.3,-.3,12);CZH[1].wv=3;czS('rat');yield .8;CZH[1].wv=0;czHand(1,.25,.2,-.1,18)}
 const z3=[z[0],z[1],R6()],lo=z3.indexOf(Math.min(...z3));if(!CZ.sim){d.zi=[0,1,4].filter((_,i)=>i!==lo)}else d.zi=[0,1];z[0]=z3[lo===0?1:0];z[1]=z3[lo===2?1:2];
  yield*thr(0,z3[0],0,0);yield*thr(1,z3[1],0,1);yield*thr(4,z3[2],0,2);yield .8;if(!CZ.sim){const L=[0,1,4],o=d[L[lo]];czHand(1,o.position.x,.14,-.26,12);yield .3;czMove(o,-1.15,.118,-.42,.35);czHand(1,-1.1,.14,-.42,8);czS('dice');yield .35;d.zi.forEach((q,i)=>czMove(d[q],.02+(i?.2:-.2),.118,-.2,.2));}czRest();let zs=z[0]+z[1];czTag(1,String(zs),-.72,.02,-.2);
 yield*czAsk([['roll',$t('LANCIA','ROLL','LANZA'),'go']],()=>1);czS('rat');yield .25;yield*thr(2,me[0],1,0);yield*thr(3,me[1],1,1);yield .8;let s=me[0]+me[1];czTag(0,String(s),.72,.02,.36,s>zs?'top':'');
 const keep=[0,0];CZ.dk=keep;const a=yield*czAsk([['keep',$t('MI FERMO','I’LL STAND','ME QUEDO'),'go'],['r0',$t('RITIRO IL PRIMO','REROLL FIRST','REPITO EL PRIMERO'),'alt'],['r1',$t('RITIRO IL SECONDO','REROLL SECOND','REPITO EL SEGUNDO'),'alt']],()=>{if(s>zs)return'keep';let bp=0,ba='keep';const pr=o=>{let c=0;for(let q=1;q<7;q++)if(o+q>zs)c+=6;else if(o+q===zs)c+=3;return c/36};if(pr(me[1])>bp){bp=pr(me[1]);ba='r0'}if(pr(me[0])>bp){bp=pr(me[0]);ba='r1'}return ba});
 if(a!=='keep'){czS('rat');for(const i of[0,1])if(a==='r2'||a==='r'+i){me[i]=R6();if(!CZ.sim)d[2+i].visible=false;yield*thr(2+i,me[i],1,i)}yield .8;s=me[0]+me[1];czTag(0,String(s),.72,.02,.36,s>zs?'top':'')}
 yield .35;const turn=(i,n)=>{if(!CZ.sim){const o=d[i<2?d.zi[i]:i];czS('dice');czMove(o,o.position.x,.118,o.position.z,.28,{arc:.1,q:czDie(n)})}};const pair=me[0]===me[1]&&me[0]===6;
 if(s>zs&&CZ.plan==='b'){const i=z[0]<=z[1]?0:1,nd=s-z[1-i]+(s<12?1:0);if(nd>=1&&nd<=6){if(yield*czSly(1,CZ.sim?0:d[d.zi[i]].position.x+.1,.14,-.28,()=>{z[i]=nd;turn(i,nd)}))return pair?-3:-2;zs=z[0]+z[1];czTag(1,String(zs),-.72,.02,-.2);yield .4}}
 else if(s<=zs&&CZ.plan==='a'){const i=me[0]<=me[1]?0:1,nd=zs+1-me[1-i];if(nd>=1&&nd<=6){yield*czHelp(0,CZ.sim?0:d[2+i].position.x-.1,.14,.26,()=>{me[i]=nd;turn(2+i,nd)});s=me[0]+me[1];czTag(0,String(s),.72,.02,.36,'top')}}
 yield .3;return s>zs?(me[0]===me[1]&&me[0]===6?3:2):s===zs?1:0}},
/* ---------- TRE BICCHIERI ---------- */
bi:{view:{w:2.5,py:3.7,pz:3.5,ly:1.75,lz:1.2},
*run(){const b=CZ.b,c=b.bi,X=[-.72,0,.72],Z=.05,st=b.star;let at=[0,1,2],p=Math.random()*3|0;/* at[posto] = bicchiere; p = bicchiere con la stella */const lv=CZR.hands-CZ.n,sp=Math.max(.2,.4-lv*.028),N=6+Math.min(5,lv);
 const pos=i=>at.indexOf(i);if(!CZ.sim){c.forEach((o,i)=>{czMove(o,X[i],.018,Z,.3)});yield .35;st.visible=true;st.position.set(X[p],.03,Z+.02);czHand(1,X[p]+.02,.4,Z-.1,12);yield .3;c[p].rotation.z=0;czMove(c[p],X[p],.42,Z-.06,.3);czHand(1,X[p]+.02,.74,Z-.14,12);yield .75;czMove(c[p],X[p],.018,Z,.25);czHand(1,X[p]+.02,.36,Z-.1,14);yield .3;czS('cup');st.visible=false;yield .25}
 let gone=0;const mid=2+(Math.random()*3|0);for(let k=0;k<N;k++){let i=Math.random()*3|0,j=(i+1+(Math.random()*2|0))%3;const a=at[i],q=at[j];at[i]=q;at[j]=a;if(!CZ.sim){czS('cup');const d=sp,dz=i<j?.24:-.24;czArc(c[a],X[i],X[j],Z,dz,d);czArc(c[q],X[j],X[i],Z,-dz,d);CZ.fo=[c[a],c[q]];yield d+.04;CZ.fo=null}
  if(CZ.plan==='b'&&k===mid){/* la stella sparisce nella manica */if(CZ.sim)gone=1;else{const o=c[p],i2=o.position.x>0?1:0;CZ.ch=1;CZ.got=0;CZ.look=i2?-1:1;czSayT(CZT.sly,'');czS('whis');czHand(i2,o.position.x,.36,Z-.08,16);yield .3;czMove(o,o.position.x,.1,Z,.12);yield .14;st.visible=true;st.position.set(o.position.x,.05,Z);CZH[i2].hold=st;CZH[i2].hx=CZH[i2].hz=0;CZH[i2].hy=-.03;CZH[i2].y=.08;czGlint(o.position.x,.1,Z+.1);czHand(i2,i2?1.25:-1.25,.12,-.45,8);czMove(o,o.position.x,.018,Z,.16);yield .5;st.visible=false;CZH[i2].hold=null;CZ.ch=0;CZ.look=0;gone=1;if(CZ.got)return-1.5}}}
 czRest();const a=+(yield*czAsk([['0','1','cup'],['1','2','cup'],['2','3','cup']],()=>Math.random()<.62?pos(p):Math.random()*3|0));let hit=!gone&&at[a]===p;const o=c[at[a]];
 if(!hit&&!gone&&CZ.plan==='a'&&!CZ.sim)yield*czHelp(1,X[a]+.1,.3,Z-.1,()=>{p=at[a]});if(!hit&&!gone&&CZ.plan==='a')p=at[a],hit=true;
 if(!CZ.sim){czHand(1,X[a]+.02,.36,Z-.1,14);yield .3;if(hit){st.visible=true;st.position.set(X[a],.03,Z+.02)}czMove(o,X[a],.45,Z-.08,.32);czHand(1,X[a]+.02,.76,Z-.16,12);czS(hit?'show':'cup');yield .7;if(!hit){if(!gone){const w=c[p],wx=X[pos(p)];st.visible=true;st.position.set(wx,.03,Z+.02);czMove(w,wx,.4,Z-.08,.3);yield .6}else{for(const q of c)if(q!==o)czMove(q,q.position.x,.4,Z-.08,.3);yield .7}}czRest()}
 return hit?1.5:0}},
/* ---------- RULLI ---------- */
sl:{view:{w:2.6,py:3.75,pz:3.8,ly:1.95,lz:1.1},
*run(){const b=CZ.b,s=b.sl,k=[0,0,0].map(()=>Math.random()*12|0),v=i=>CZS[i][k[i]],eval3=()=>{const a=v(0),q=v(1),c=v(2);return a===q&&q===c?CZL[a]:a===q||q===c||a===c?1:0};
 if(!CZ.sim){czHand(0,.36,.78,.06,12);yield .35;czHand(0,.4,.42,.42,11);s.lv=1;czS('lever');yield .3;czRest();for(let i=0;i<3;i++){s.sp[i]=1;s.v[i]=16+i*2}}
 for(let i=0;i<3;i++){if(!CZ.sim){yield i===2&&v(0)===v(1)?1.5:i?.55:.9;s.sp[i]=2;s.to[i]=k[i];czS('stop');yield .22}}
 yield .25;let m=eval3();const nud=(i,d)=>{k[i]=(k[i]+d+12)%12;if(!CZ.sim){s.sp[i]=2;s.to[i]=k[i];czS('stop');shake(.1);s.kick=.25}};
 if(m>1&&m<40&&CZ.plan==='b'){const o=k[2];k[2]=(o+1)%12;const w=eval3();k[2]=o;if(w<=1){if(yield*czSly(0,.24,.3,.1,()=>nud(2,1)))return-m;m=eval3();yield .4}}
 else if(m<=1&&CZ.plan==='a'){let i=-1,d=0;for(let q=0;q<3&&i<0;q++)for(const e of[1,-1]){const o=k[q];k[q]=(o+e+12)%12;const w=eval3();k[q]=o;if(w>1&&w<40){i=q;d=e;break}}if(i>=0){yield*czHelp(0,.2,.45,.05,()=>nud(i,d));m=eval3();yield .3}}
 if(!CZ.sim&&m>1)s.hl=1.6;return m}}};
/* due bicchieri che si scambiano posto girandosi attorno, con le mani sopra */
function czArc(o,x0,x1,z,dz,d){let t=0;const f={o,step(dt){t+=dt;const u=Math.min(1,t/d),k=E.ioC(u);o.position.set(lerp(x0,x1,k),.018,z+Math.sin(k*Math.PI)*dz);return u>=1}};CZ.arc=CZ.arc||[];CZ.arc.push(f)}
/* faccia n verso l'alto, con un giro a caso sull'asse verticale */
function czDie(n){const q=new THREE.Quaternion(),e=new THREE.Euler();if(n===2)e.set(-Math.PI/2,0,0);else if(n===5)e.set(Math.PI/2,0,0);else if(n===3)e.set(0,0,Math.PI/2);else if(n===4)e.set(0,0,-Math.PI/2);else if(n===6)e.set(Math.PI,0,0);q.setFromEuler(e);return q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),rnd(-.6,.6)))}
/* ---------- attrezzi del gioco in tavola ---------- */
function czGame(g){CZ.gm=g;CZ.sel=null;if(CZ.b)czFelt()}
function czProps(g){const b=czBuild(),mk=(k,f)=>{if(!b[k]&&g===k)f();const o=b[k+'G'];if(o)o.visible=g===k};
 mk('bj',()=>{b.bj=1;b.bjG=new THREE.Group();b.g.add(b.bjG);const s=czMesh('shoe',b.bjG,1.2,.014,-.3);s.rotation.y=.25;s.scale.setScalar(.85)});
 mk('da',()=>{b.daG=new THREE.Group();b.g.add(b.daG);b.da=[0,1,2,3,4].map(()=>{const o=czMesh('die',b.daG);o.visible=false;return o})});
 mk('bi',()=>{b.biG=new THREE.Group();b.g.add(b.biG);b.bi=[0,1,2].map(i=>czMesh('cup',b.biG,(i-1)*.72,.018,.05));b.star=czMesh('chip',b.biG);b.star.visible=false;b.star.scale.setScalar(1.25)});
 mk('ru',()=>{b.ruG=new THREE.Group();b.g.add(b.ruG);b.ruG.position.set(0,.2,.12);b.ruG.rotation.x=.34;b.ruG.scale.setScalar(.92);const pd=P('cyl',ZM(0x55301c,.8),1.1,.2,1.1,0,-.1,0,b.ruG);pd.castShadow=false;czMesh('bowl',b.ruG);const rot=czMesh('rotor',b.ruG),c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),n=19;x.translate(256,256);for(let i=0;i<n;i++){const a=i*2*Math.PI/n,h=Math.PI/n,v=CZW[i];/* la casella i sta all'angolo a, misurato da +z verso +x */x.save();x.rotate(-a);x.fillStyle=v===0?'#3aa05c':CZC.has(v)?'#ff6a3d':'#2e1810';x.beginPath();x.moveTo(0,0);x.arc(0,0,254,Math.PI/2-h,Math.PI/2+h);x.closePath();x.fill();x.fillStyle='#fff6e6';x.font='800 52px "Chakra Petch",sans-serif';x.textAlign='center';x.textBaseline='middle';x.translate(0,224);x.rotate(Math.PI);x.fillText(v,0,2);x.restore()}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;const m=new THREE.Mesh(new THREE.CircleGeometry(.6,38).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,opacity:ZMK}));m.position.y=.052;rot.add(m);const ball=czMesh('ball',b.ruG);ball.scale.setScalar(1.35);ball.visible=false;b.ru={rot,ball}});
 mk('sl',()=>{b.slG=new THREE.Group();b.g.add(b.slG);b.slG.position.set(-.42,.02,.1);b.slG.rotation.set(-.24,.12,0);b.slG.scale.setScalar(.82);czMesh('slot',b.slG);const lv=czMesh('lever',b.slG,.86,.42,0),c=document.createElement('canvas');c.width=192;c.height=1152;const s=b.sl={lv:0,lever:lv,sp:[0,0,0],v:[0,0,0],to:[0,0,0],a:[0,0,0],r:[],kick:0,hl:0};
  for(let i=0;i<3;i++){const c=document.createElement('canvas');c.width=96;c.height=1152;const x=c.getContext('2d');for(let q=0;q<12;q++){x.fillStyle=q%2?'#fff6e6':'#ffe0a0';x.fillRect(0,q*96,96,96);czFig(x,CZS[i][q],48,q*96+48,38)}const t=new THREE.CanvasTexture(c);t.anisotropy=4;
   /* rullo: 12 facce, la figura q e' davanti quando l'angolo vale q*30 gradi */const P=[],U=[],I=[],W=.176,Rr=.37;for(let q=0;q<12;q++)for(const e of[-1,1]){const a=(q+e*.5)*Math.PI/6,o=P.length/3;P.push(-W,-Math.sin(a)*Rr,Math.cos(a)*Rr,W,-Math.sin(a)*Rr,Math.cos(a)*Rr);const v=1-(q+(e+1)/2)/12;U.push(0,v,1,v);if(e>0)I.push(o-2,o,o+1,o-2,o+1,o-1)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,opacity:ZMK}));m.position.set((i-1)*.38,.52,-.075);b.slG.add(m);s.r.push(m)}});
 if(b.ru)b.ru.ball.visible=false}
/* ---------- polvere ---------- */
function czPay(n){SV.ds=Math.max(0,SV.ds+n)}
function czStack(n){const b=CZ.b,k=Math.min(b.chips.length,Math.ceil(n/5));b.chips.forEach((c,i)=>{const on=i<k;if(on&&!c.visible){c.visible=true;c.position.set(-.6,.5,1.3);czMove(c,CZ.gm==='bj'?-1.02:-1.03,.018+i*.043,CZ.gm==='bj'?.3:.35,.3,{arc:.25,dl:i*.05,ry:rnd(-.6,.6),end:()=>czS('chip')})}else if(!on)c.visible=false})}
function czStackOut(win){const b=CZ.b;b.chips.forEach((c,i)=>{if(!c.visible)return;czMove(c,win?-.2:0,win?.8:.1,win?1.5:-.7,.4,{dl:i*.035,arc:.2,end:()=>{c.visible=false}})})}
/* stelle che volano al contatore in alto a destra */
function czShower(n){const c=ui('sDw');retrig(c,'pop');for(let k=0;k<Math.min(SV.fx?60:24,6+n);k++){CZV.set(rnd(-.7,.7),rnd(.1,.4),rnd(-.1,.5));CZ.b.g.localToWorld(CZV);FXG.add({x:CZV.x,y:CZV.y,z:CZV.z,vx:rnd(.2,2),vy:rnd(1.5,4),vz:rnd(-.6,.8),g:2,life:rnd(.6,1.2),s0:rnd(.025,.055),s1:.01,c:CC(k%3?0xc87a1a:0xe8b060),scroll:0})}}
/* ---------- la mano, dall'inizio alla fine ---------- */
function*czRound(){const b=CZR.bets[CZ.bet];CZ.bv=b;CZ.xb=0;CZ.got=CZ.acc=CZ.ch=0;CZ.lk=Math.random()<CZR.lk?5:1;const q=Math.random();CZ.plan=q<CZR.ch?'b':q<CZR.ch+CZR.hp?'a':'';czPay(-b);CZ.n--;
 if(!CZ.sim){CZ.v='play';run.cz.n=CZ.n;SV.cz.h++;czTags0();save();czDraw();czStack(b);czS('chip');yield .45;if(CZ.lk>1){CZ.jk=1.4;czS('roll');czSayT(CZT.lucky,'laugh');yield 1.6}}
 let m=yield*CZG[CZ.gm].run();const seen=m<0;if(seen)m=-m*2;const w=Math.round((b+CZ.xb)*m*CZ.lk);CZ.m=m*CZ.lk;CZ.win=w;czPay(w);if(CZ.sim)return;
 if(seen){SV.cz.g++;zRageGo();czSayT(CZT.gotYou);yield 1.2}
 CZ.stole=CZ.plan==='b'&&m===0;czStackOut(m>=1);const big=CZ.m>=5;
 if(m>1){SV.cz.w++;czShower(w);czS(big?'jack':'win')}else czS(m===1?'chip':'lost');
 if(big){SV.cz.j++;CZ.jk=3.2;czSayT(CZT.jack,'laugh');shopM.userData.r.lz.userData.r.st.happy=0;HAPT.play&&HAPT.play([20,40,20,40,60],2);shake(.2);for(let i=0;i<5;i++)setTimeout(()=>{if(CZ.on)czShower(40)},260+i*380)}
 else if(!seen)czSayT(m>1?CZT.win:m===1?CZT.push:CZ.stole?CZT.stole:CZT.lose,m>1?(Math.random()<.5?'sad':'happy'):m===1?'think':'laugh');
 CZ.v='end';czRest();save();czDraw();if(big)czRoll(w);if(!CZ.n){yield 1.8;czSayT(CZT.end,'wave')}}
/* contatore che sale sul colpo grosso */
function czRoll(w){const el=ui('czS').querySelector('.czw b');if(!el)return;let t0=performance.now();const f=()=>{const u=Math.min(1,(performance.now()-t0)/1800);el.textContent='+'+NF(w*E.outC(u));if(u<1&&el.isConnected)requestAnimationFrame(f)};f()}
/* avanti veloce senza attese ne' scena: ritorno medio e quante mani vinte */
function czSim(g,n,bet){const o=[CZ.gm,SV.ds,CZ.n,CZ.sel,CZ.bet];czBuild();CZ.gm=g;czProps(g);CZ.sim=1;CZ.bet=0;let out=0,inn=0,win=0,big=0,push=0;for(let i=0;i<n;i++){SV.ds=1e6;CZ.n=CZR.hands-(i%CZR.hands);CZ.sel=bet||'c';const it=czRound();let r;while(!(r=it.next()).done);inn+=CZ.bv+CZ.xb;out+=CZ.win;if(CZ.win>CZ.bv+CZ.xb)win++;else if(CZ.win>0)push++;if(CZ.m>=5)big++}CZ.sim=0;[CZ.gm,SV.ds,CZ.n,CZ.sel,CZ.bet]=o;return{g,rit:+(out/inn).toFixed(3),vinte:+(win/n).toFixed(3),pari:+(push/n).toFixed(3),grosse:+(big/n).toFixed(4)}}
/* ---------- ogni fotogramma, dopo l'animazione normale di Zarko (zkRig) ---------- */
function czTick(dt,lz,r){if(!CZ.on||!CZ.b)return;const b=CZ.b,tb=CZ.v!=='hall';CZ.z=damp(CZ.z,tb?1:0,3.2,dt);ZS.idle=tb?0:ZS.idle;
 if(CZ.gen){if(CZ.wf){if(CZ.wf())CZ.wf=null}else if(CZ.w>0)CZ.w-=dt;let g=0;while(CZ.gen&&!CZ.wf&&CZ.w<=0&&g++<20){const s=CZ.gen.next();if(s.done){CZ.gen=null;break}if(typeof s.value==='function')CZ.wf=s.value;else CZ.w+=s.value||0}if(!CZ.gen)CZ.w=0}
 czTw(dt);if(CZ.arc)for(let i=CZ.arc.length-1;i>=0;i--)if(CZ.arc[i].step(dt))CZ.arc.splice(i,1);if(CZ.tk&&CZ.gm==='ru')CZ.tk(dt);if(CZ.v!=='play')CZ.zm=damp(CZ.zm||0,0,3,dt);
 if(CZ.fo)for(let i=0;i<2;i++){const L=CZ.fo[0].position.x<CZ.fo[1].position.x?0:1,o=CZ.fo[i?1-L:L];czHand(i,o.position.x,.34,o.position.z-.09,26)}
 const s=b.sl;if(s&&CZ.gm==='sl'){if(s.lv>0)s.lv=Math.max(0,s.lv-dt*1.6);s.lever.rotation.x=Math.sin(Math.min(1,s.lv)*Math.PI)*1.15;for(let i=0;i<3;i++){const st=Math.PI/6;if(s.sp[i]===1)s.a[i]+=s.v[i]*dt;else if(s.sp[i]===2){/* si ferma con un piccolo rimbalzo */const g=s.to[i]*st;let d=(s.a[i]-g)%(2*Math.PI);if(d>0)d-=2*Math.PI;if(d<-Math.PI*1.99)d=0;s.a[i]=g+d;s.sp[i]=3;s.q=s.q||[];s.q[i]={x:d>-.9?d:-.9,v:9};s.a[i]=g+s.q[i].x}else if(s.sp[i]===3){const q=s.q[i];q.v+=(-420*q.x-26*q.v)*dt;q.x+=q.v*dt;s.a[i]=s.to[i]*st+q.x;if(Math.abs(q.x)<.002&&Math.abs(q.v)<.02){s.a[i]=s.to[i]*st;s.sp[i]=0}}s.r[i].rotation.x=-s.a[i];const h=s.hl>0?1+.25*Math.sin(T*22):1;s.r[i].material.color.setScalar(h)}if(s.hl>0)s.hl-=dt;s.kick=Math.max(0,s.kick-dt);b.slG.rotation.z=Math.sin(s.kick*50)*s.kick*.18}
 /* corpo: al tavolo si piega in avanti e segue le mani; quando imbroglia guarda altrove */
 const D=(o,k,v,sp)=>o[k]=damp(o[k],v,sp||6,dt);D(lz.position,'x',CZ.gm==='sl'?.66:0,5);if(CZ.z>.02&&!(ZS.rg>0)){D(r.torso.rotation,'x',.2*CZ.z,5);const hx=(CZH[0].k*CZH[0].x+CZH[1].k*CZH[1].x)*.4;if(CZ.look){r.head.rotation.y=damp(r.head.rotation.y,CZ.look*.95,9,dt);r.head.rotation.x=damp(r.head.rotation.x,-.25,9,dt);r.pup.forEach(p=>p.position.x=damp(p.position.x,CZ.look*.05,9,dt))}else if(ZS.mt<=0){D(r.head.rotation,'y',hx*.5,7);D(r.head.rotation,'x',.3*CZ.z,7)}}
 if(!(ZS.rg>0)&&ZS.sulk<=0)czIK(dt,r);
 if(tb){/* al tavolo il fumetto sparisce quando ha finito di parlare: si vede la faccia */CZ.mu=ZS.talk>0?0:(CZ.mu||0)+dt;const q=CZ.mu>1.5;if(q!==CZ.mq){CZ.mq=q;ui('shop').classList.toggle('mute',q)}}else if(CZ.mq){CZ.mq=false;ui('shop').classList.remove('mute')}
 if(CZ.jk>0){CZ.jk-=dt;const g=shopM.userData.r;g.bulbs.forEach((q,i)=>q.visible=(i+(T*16|0))%2===0);g.strl.forEach((q,i)=>q.scale.setScalar(.09*(1+.7*Math.abs(Math.sin(T*14+i*.8)))));if(SV.fx&&Math.random()<dt*26)czGlint(rnd(-1,1),rnd(.2,1.1),rnd(-.3,.4))}
 for(let i=0;i<3;i++){const e=CZ.tag[i];if(!e||e.t==='')continue;CZV.set(e.x,e.y,e.z);b.g.localToWorld(CZV).project(camera);const x=Math.round((CZV.x+1)/2*APP.w),y=Math.round((1-CZV.y)/2*APP.h);if(x!==e.px||y!==e.py){e.px=x;e.py=y;ui('czG').children[i].style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}
 if(CZ.gm==='bi'&&CZ.ask){const L=ui('czG').querySelectorAll('.czc');for(let i=0;i<L.length;i++){CZV.set((i-1)*.72,.17,.05);b.g.localToWorld(CZV).project(camera);const x=Math.round((CZV.x+1)/2*APP.w),y=Math.round((1-CZV.y)/2*APP.h),k=x+','+y;if(L[i].k!==k){L[i].k=k;L[i].style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}}}
/* camera: in sala come al negozio, al tavolo scende e guarda il panno dall'alto; il pannello copre la parte bassa, percio' mira sotto al tavolo */
function czCam(){const sx=shopM.position.x,sz=shopM.position.z,a=APP.w/APP.h,v=CZG[CZ.gm].view,k=E.ioC(sat(CZ.z)),zm=CZ.gm==='ru'?(CZ.zm||0):0;const py=v.py+zm*.1,pz=v.pz-zm*.35;gP.set(sx,lerp(4.5,py,k),sz+lerp(7.7,pz+1.3,k));gL.set(sx,lerp(1.42,v.ly,k),sz+lerp(.6,v.lz,k));
 const f0=a<.8?clamp(2*Math.atan(.262/a)*57.3*.98,40,60):40,d=Math.hypot(py-1.8,pz),f1=clamp(2*Math.atan(v.w*(1-.1*zm)/2/(d*Math.min(a,.75)))*57.3,30,78);return lerp(f0,f1,k)}
/* ---------- schermata ---------- */
const czD=n=>`<i class="sd"></i>${NF(n)}`;
function czBar(){ui('sD').textContent=NF(SV.ds);ui('sC').textContent=NF(SV.coins);shownCoins=SV.coins}
function czRate(){return Math.max(1,Math.round(CZR.ess*PL.coin*(1+.35*cycle)))}
/* cambio: quanto resta da cambiare in questa visita (un quarto delle essenze che avevi arrivando) */
const czCapL=()=>Math.max(0,Math.floor((run.cz.e0*CZR.cap-run.cz.ex)/czRate()));
function czDraw(){if(CZ.sim)return;czBar();const el=ui('czS'),B=[],F=[];let T1=$t(...czNm()).toUpperCase();const btn=(a,t,c,x)=>`<button type="button" class="btn ${c||''}" data-a="${a}" ${x||''}>${t}</button>`;
 if(CZ.shp){T1=$t('BANCO DEI PREMI','PRIZE COUNTER','MOSTRADOR DE PREMIOS');B.push(`<div class="czl"><p class="czh">${$t('PER QUESTA CORSA · UNO PER VISITA','FOR THIS RUN · ONE PER VISIT','PARA ESTA PARTIDA · UNO POR VISITA')}</p>`+CZU.map(([k,p])=>{const no=k==='heal'?hp>=maxHP():!!ZB.pend[k],lk=!no&&run.cz.u,n=k==='heal'?$t('Riparazione completa','Full repair','Reparación completa'):ZBD[k].name,d=k==='heal'?$t('Tutta la vita, subito','All your health, right now','Toda la vida, ahora mismo'):ZBD[k].desc;return czRow(k,k==='heal'?ICON.heal||ICON.scudo:ICON[k],k==='heal'?'#7dffb0':hex(ZBD[k].col),n,d,p,no||lk,lk?$t('DOMANI','NEXT TIME','OTRO DÍA'):no?(k==='heal'?$t('PIENA','FULL','LLENA'):$t('PRESO','TAKEN','HECHO')):'')}).join('')+
   `<p class="czh">${$t('SOLO QUI','ONLY HERE','SOLO AQUÍ')}</p>`+Object.keys(CZP).map(k=>{const I=CZP[k],ow=SV.cp[k];return czRow(k,rgIcon(I.ic),rgHex(I.col),rgT(I.n),rgT(I.d),I.pz,ow,ow?$t('TUO','YOURS','TUYO'):'')}).join('')+'</div>');F.push(btn('back',$t('INDIETRO','BACK','ATRÁS'),'go'))}
 else if(CZ.v==='hall'){const c=czCapL(),r=czRate(),q=Math.min(c,Math.floor(SV.coins/r)),h=Math.ceil(q/2);
  B.push(`<div class="czo"><b>${$t(...czNm())}</b><p>${czHow()}</p></div><div class="czx"><span>${$t('CAMBIA ESSENZE','TRADE ESSENCE','CAMBIA ESENCIA')}</span>${q>0?(h<q?btn('x'+h,`<i class="cn"></i>${NF(h*r)} ▸ ${czD(h)}`,'alt'):'')+btn('x'+q,`<i class="cn"></i>${NF(q*r)} ▸ ${czD(q)}`,'alt'):`<em>${$t('Per oggi basta cambi','No more trades today','Por hoy no hay más cambios')}</em>`}</div>`);
  F.push(btn('leave',$t('RIPARTI','LEAVE','SALIR'),'sm'),btn('shop',$t('PREMI','PRIZES','PREMIOS'),'sm'),CZ.n>0?btn('sit',$t('SIEDITI','SIT DOWN','SIÉNTATE'),'gold czg'):btn('leave',$t('RIPARTI ▶','HIT THE ROAD ▶','EN MARCHA ▶'),'go'))}
 else if(CZ.v==='bet'){if(CZ.gm==='ru'){let g='';for(let y=0;y<3;y++){for(let i=1;i<7;i++){const n=y*6+i;g+=czCell(n,n,CZC.has(n)?'c':'k')}g+=czCell('s'+y,'×3','w')}g+=czCell(0,'0','z')+czCell('c',$t('CORALLO','CORAL','CORAL'),'c l')+czCell('n',$t('NERO','BLACK','NEGRO'),'k l')+czCell('p',$t('PARI','EVEN','PAR'),'w l')+czCell('d',$t('DISPARI','ODD','IMPAR'),'w l');B.push(`<div class="czr">${g}</div>`)}
  else if(CZ.gm==='sl')B.push(`<div class="czp">${CZL.map((m,i)=>`<span>${czImg(i)}×${m}</span>`).join('')}</div><p class="czi">${czHow()}</p>`);
  else B.push(`<div class="czo"><p>${czHow()}</p><p class="czm">${CZ.gm==='bj'?$t('Vinci ×2 · 21 subito o cinque carte ×2,5','Win ×2 · instant 21 or five cards ×2.5','Ganas ×2 · 21 directo o cinco cartas ×2,5'):CZ.gm==='da'?$t('Vinci ×2 · con doppio 6 ×3 · pari: riprendi','Win ×2 · with double 6 ×3 · tie: bet back','Ganas ×2 · con doble 6 ×3 · empate: recuperas'):$t('Vinci ×1,5 · ogni mano va più veloce','Win ×1.5 · every hand gets faster','Ganas ×1,5 · cada mano va más rápido')}</p></div>`);
  B.push(`<div class="czb">${CZR.bets.map((b,i)=>`<button type="button" class="czq${CZ.bet===i?' on':''}" data-a="b${i}" ${SV.ds<b?'disabled':''} aria-pressed="${CZ.bet===i}">${czD(b)}</button>`).join('')}</div>`);
  const ok=SV.ds>=CZR.bets[CZ.bet]&&(!CZG[CZ.gm].ok||CZG[CZ.gm].ok());F.push(btn('up',$t('ALZATI','GET UP','LEVÁNTATE'),'sm'),btn('go',CZ.gm==='ru'&&CZ.sel==null?$t('SCEGLI UN POSTO','PICK A SPOT','ELIGE CASILLA'):SV.ds<CZR.bets[CZ.bet]?$t('MANCA POLVERE','NOT ENOUGH DUST','FALTA POLVO'):$t('PUNTA','BET','APUESTA')+` ×${CZ.gm==='ru'?CZG.ru.pay(String(CZ.sel)):2}`.replace(/ ×2$/,CZ.gm==='ru'?' ×2':''),'gold czg',ok?'':'disabled'))}
 else if(CZ.v==='play'){const A=CZ.ask;B.push(A&&CZ.gm!=='bi'?`<div class="cza n${A.length}">${A.map(q=>btn('i'+q[0],q[1],q[2])).join('')}</div>`:`<p class="czi">${A?$t('Dov’è la stella? Tocca il bicchiere.','Where’s the star? Tap the cup.','¿Dónde está la estrella? Toca el vaso.'):CZ.gm==='bi'?$t('Segui le mani…','Follow the hands…','Sigue las manos…'):$t('Si gioca…','Here we go…','Se juega…')}</p>`);
  F.push(btn('saw',$t('BARI! TI HO VISTO','CHEATER! I SAW THAT','¡TRAMPA! TE HE VISTO'),'czz',CZ.acc?'disabled':''))}
 else{const g=CZ.win-CZ.bv-CZ.xb,m=CZ.m;B.push(`<div class="czw ${m>=5?'jk':g>0?'ok':m>0?'eq':'no'}"><span>${CZ.got?$t('BECCATO: PAGA DOPPIO','CAUGHT: PAYS DOUBLE','PILLADO: PAGA DOBLE'):m>=5?$t('COLPO GROSSO','JACKPOT','PREMIO GORDO'):g>0?$t('HAI VINTO','YOU WIN','HAS GANADO'):m>0?$t('PARI','TIE','EMPATE'):CZ.stole?$t('IL BANCO VINCE. STRANO.','HOUSE WINS. ODD.','GANA LA BANCA. RARO.'):$t('IL BANCO VINCE','HOUSE WINS','GANA LA BANCA')}</span><b>${g>0?'+'+NF(CZ.win):g===0?'±0':'−'+NF(CZ.bv+CZ.xb)}</b><i class="sd"></i></div><p class="czi">${CZ.n>0?$t(`Ancora ${CZ.n} ${CZ.n===1?'mano':'mani'} per oggi`,`${CZ.n} hand${CZ.n===1?'':'s'} left today`,`Quedan ${CZ.n} mano${CZ.n===1?'':'s'} por hoy`):$t('Il tavolo chiude','The table is closing','La mesa cierra')}</p>`);
  F.push(btn('up',$t('ALZATI','GET UP','LEVÁNTATE'),CZ.n>0?'sm':'go'));if(CZ.n>0)F.push(btn('again',$t('ANCORA ▶','AGAIN ▶','OTRA ▶'),'gold czg'))}
 el.innerHTML=`<div class="czt"><b>${T1}</b>${CZ.v==='hall'||CZ.shp||CZ.ace?'':`<span>${$t('MANI','HANDS','MANOS')} ${CZ.n}</span>`}</div><div class="czy">${B.join('')}</div><div class="zgo">${F.join('')}</div>`;
 ui('shop').classList.toggle('czin',CZ.v!=='hall'&&!CZ.shp);{const g=ui('czG');for(const c of[...g.querySelectorAll('.czc')])c.remove();if(CZ.v==='play'&&CZ.ask&&CZ.gm==='bi')for(let i=0;i<3;i++){const c=document.createElement('button');c.type='button';c.className='czc';c.dataset.a='i'+i;c.setAttribute('aria-label',$t('Bicchiere','Cup','Vaso')+' '+(i+1));g.appendChild(c)}}}
const czCell=(v,t,c)=>`<button type="button" class="${c}${String(CZ.sel)===String(v)?' on':''}" data-a="r${v}">${t}</button>`;
const czRow=(k,ic,c,n,d,p,no,lb)=>`<div class="czk${no?' got':''}" style="--ic:${c}"><span class="ic">${ic}</span><div><b>${n}</b><p>${d}</p></div><button type="button" class="btn" data-a="$${k}" ${no?'disabled':''}>${no?lb:czD(p)}</button></div>`;
const CZI={};const czImg=i=>{if(!CZI[i]){const c=document.createElement('canvas');c.width=c.height=44;czFig(c.getContext('2d'),i,22,22,18);CZI[i]=c.toDataURL()}return `<img src="${CZI[i]}" alt="">`};
function czAct(a){if(state!=='shop'||!CZ.on||ZS.rg>0&&a!=='leave')return;audio();zAct();
 if(a==='leave'){if(CZ.v!=='hall')return;czClose();zLeave();SND.shipLift();rgNext();return}
 if(a==='shop'){CZ.shp=1;SND.tab();czDraw();return}if(a==='back'){CZ.shp=0;SND.tab();czDraw();return}
 if(a[0]==='$'){czBuy(a.slice(1));return}
 if(a[0]==='x'){const n=+a.slice(1),c=n*czRate();if(CZ.v!=='hall'||!(n>0)||n>czCapL()||SV.coins<c)return;spendC(c);run.cz.ex+=c;czPay(n);SND.buy();SND.mk('sold');shopM.userData.r.regT=1.1;retrig(ui('sDw'),'pop');runCk(cycle,1);czDraw();return}
 if(a==='sit'||a==='again'){if(CZ.n<=0||CZ.gen)return;CZ.v='bet';ZS.sulk=0;while(CZ.bet>0&&SV.ds<CZR.bets[CZ.bet])CZ.bet--;SND.tab();czTags0();czClear();czRest();if(a==='sit')czSayT(CZT.bet,'show');czDraw();return}
 if(a==='up'){if(CZ.gen&&CZ.v==='play')return;CZ.gen=null;CZ.wf=null;CZ.w=0;CZ.v='hall';czTags0();czClear();czRest();SND.tab();czDraw();return}
 if(CZ.v==='bet'){if(a[0]==='b'){CZ.bet=+a[1];SND.mk('chip');czDraw();return}if(a[0]==='r'){CZ.sel=a.slice(1);SND.mk('chip');czDraw();return}
  if(a==='go'){if(CZ.gen||SV.ds<CZR.bets[CZ.bet]||CZG[CZ.gm].ok&&!CZG[CZ.gm].ok())return;CZ.gen=czRound();CZ.w=0;CZ.wf=null}return}
 if(CZ.v==='play'){if(a==='saw'){if(CZ.acc)return;CZ.acc=1;if(CZ.ch){CZ.got=1;czS('slam');shake(.12)}else{czSayT(CZT.noCheat,'sad');SND.mk('huff')}const b=ui('czS').querySelector('.czz');if(b)b.disabled=true;return}
  if(a[0]==='i'&&CZ.ask&&CZ.inp==null){CZ.inp=a.slice(1);SND.tab()}}}
function czClear(){CZM.length=0;if(CZ.arc)CZ.arc.length=0;CZ.fo=CZ.tk=null;CZ.ch=CZ.look=0;const b=CZ.b;for(const c of b.chips)c.visible=false;for(const o of CZK.p)o.visible=false;if(b.da)for(const o of b.da)o.visible=false;if(b.bi){b.star.visible=false;b.bi.forEach((c,i)=>c.position.set((i-1)*.72,.018,.05))}if(b.ru)b.ru.ball.visible=false;for(const h of CZH){h.hold=null;h.wv=0}}
function czBuy(k){const u=CZU.find(q=>q[0]===k),I=CZP[k],p=u?u[1]:I?I.pz:0;if(!p||u&&run.cz.u||u&&(k==='heal'?hp>=maxHP():ZB.pend[k])||I&&SV.cp[k])return;if(SV.ds<p){SND.deny();czSayT(CZT.poor,'sad');const b=ui('czS').querySelector(`[data-a="$${k}"]`);if(b)retrig(b,'no');return}
 czPay(-p);if(u)run.cz.u=1;SND.buy();SND.mercHappy();if(k==='heal'){hp=maxHP();czSayT(CZT.fix,'happy')}else if(u){ZB.pend[k]=1;czSayT(CZT.fix,'happy')}else{SV.cp[k]=1;if(!SV.pf)SV.pf=k;rgGive(k);czSayT(CZT.buy,'happy');CZ.jk=1.5;SND.unlock()}
 save();runCk(cycle,1);barDirty=true;const t=ui('czS').querySelector('.czl').scrollTop;czDraw();ui('czS').querySelector('.czl').scrollTop=t}
function czOpen(){const c=run.cz;CZ.on=1;CZ.v='hall';CZ.z=0;CZ.zm=0;CZ.n=c.n;CZ.shp=0;CZ.gen=null;CZ.wf=null;CZ.w=0;CZ.bet=1;CZ.jk=0;SV.czL=c.g;if(c.e0==null)c.e0=SV.coins;const first=!SV.cz.n;SV.cz.n++;if(first){czPay(CZR.gift)}else if(SV.ds<CZR.bets[0])czPay(CZR.bets[0]*2);czDress(true);czClear();for(const h of CZH){h.k=0}czRest();shopM.userData.r.sgn.visible=false;
 ZB.active={};zBst();Object.assign(ZS,{fk:0,px:0,sel:-1,rr:0,idle:0,nIdle:0,poke:0,rg:0,sulk:0,crook:0,hg:0,off:0,nv:0,heal:0,tg:0,q:[]});zInit();shopItems=[];zFill(0);ui('items').innerHTML='';ui('shop').classList.add('cz');save();runCk(cycle,1);czDraw();setTimeout(()=>{if(state==='shop'&&CZ.on)czSayT(first?CZT.first:CZT.hi,'wave')},350)}
function czClose(){CZ.on=0;CZ.v='';CZ.gen=null;CZ.wf=null;czTags0();if(CZ.b)czClear();ui('shop').classList.remove('cz','czin','mute');CZ.mq=false;shopM.userData.r.lz.position.x=0;const r=shopM.userData.r.lz.userData.r;r.arms.forEach((A,i)=>{A.children[0].scale.y=1;const F=r.fore[i],H=r.hands[i];F.children[0].scale.y=1;F.position.y=-.36;H.position.y=-.27;H.rotation.set(0,0,0);CZH[i].k=CZH[i].K=0})}
ui('shop').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&CZ.on&&!b.disabled){e.stopPropagation();czAct(b.dataset.a)}});
/* ================= I CINQUE PREMI IN CORSA ================= */
const CX={h:0,cd:0,w:-1,wc:0,flip:null};
function cxReset(){CX.h=CX.cd=CX.wc=0;CX.w=-1}
const CXW=[[0xff6a00,'FUOCO','FIRE','FUEGO'],[0x9fd8ff,'GELO','FROST','HIELO'],[0xd98a30,'RUGGINE','RUST','ÓXIDO'],[0xfff07a,'FULMINE','LIGHTNING','RAYO']];
/* arma a segno (da rxHit) */
function cxHit(e){if(e.dead)return;const u=rgU();
 if(CX.w>=0&&rgHas('ruota')){const w=CX.w;CX.w=-1;const c=CXW[w][0];fx.ring(e.x,.06,e.z,c,2.2,.3);fx.spark(e.x,e.y+.5,e.z,c,10,7);if(w===0){axDot(e,26*u,3,0xff6a00,'@fuoco');fx.fire(e.x,e.y+.3,e.z,1)}else if(w===1){e.slow=Math.max(e.slow||0,3);hitE(e,16*u,'@ruota')}else if(w===2)ruStrip(e,true);else rgZap(e);if(e.dead)return}
 if(rgHas('settimo')&&!(CX.cd>0)&&++CX.h>=7){CX.h=0;CX.cd=.45;if(Math.random()<.5){fx.flash(e.x,e.y+.5,e.z,0xffc83d,3,.2);fx.ring(e.x,.06,e.z,0xffc83d,2.6,.35);fx.spark(e.x,e.y+.5,e.z,0xffe0a0,12,9);dmgNum(e.x,e.y+1.6,e.z,$t('CRITICO','CRITICAL','CRÍTICO'),0xffc83d,'st');shake(.12);SND.rg('blast');hitE(e,60*u,'@settimo')}}}
function cxPlay(dt,live){if(CX.cd>0)CX.cd-=dt;if(CX.wc>0)CX.wc-=dt;if(!rgHas('ruota'))return;if(live&&GS.tn&&!(CX.wc>0)){CX.wc=.7;CX.w=Math.random()*4|0;const c=CXW[CX.w];dmgNum(R.x,2,0,$t(c[1],c[2],c[3]),c[0],'st');fx.spark(R.x,1,-.8,c[0],8,5);SND.rg('sel')}
 if(CX.w>=0&&SV.fx&&Math.random()<dt*24)SG.add({x:R.x+rnd(-.2,.2),y:.8,z:-1.1,vx:0,vy:rnd(.2,.8),vz:-1,life:.3,s0:.16,s1:.02,c:CC(CXW[CX.w][0]),k:1,scroll:0})}
/* ---- asso nella manica: a un passo dalla morte il gioco si ferma e si gioca una mano di Ventuno. Vero = la morte aspetta ---- */
function cxAce(){if(!run||run.aceU||!rgHas('asso')||state!=='play'||CZ.on)return false;run.aceU=1;hp=1;CZ.ace={cm:camMode,vis:shopM.visible,p:shopM.position.clone(),r:shopM.rotation.clone(),st:ship.st,t:ship.t,cz:run.cz};R.inv=3;touching=false;dragId=null;RG.clr=Math.max(RG.clr,60);
 CZ.ace.go=1;return true}
/* parte fuori dal ciclo dei colpi (cxTick nel fotogramma dopo) */
function cxAceGo(){const a=CZ.ace;a.go=0;a.on=1;state='shop';shopM.visible=true;shopM.position.set(0,120,-20);shopM.rotation.set(0,0,0);ship.st='idle';ship.t=9;camMode='shop';camK=40;PP.fade=1;run.cz={si:-1,g:'bj',n:1,ex:0,here:1,ace:1};CZ.on=1;CZ.v='play';CZ.z=1;CZ.zm=0;CZ.n=1;CZ.shp=0;CZ.gen=null;CZ.wf=null;CZ.w=0;CZ.win=0;czDress(true);czClear();czRest();shopM.userData.r.sgn.visible=false;Object.assign(ZS,{fk:0,px:0,sel:-1,idle:0,nIdle:0,rg:0,sulk:0,crook:0,off:0,nv:0,tg:0,q:[]});zInit();shopItems=[];zFill(0);ui('items').innerHTML='';ui('shop').classList.add('cz','czin','ace');ui('sCyc').textContent=ptPct(run)+'%';show('shop');ui('hud').hidden=true;SND.shopBell();timeScale=1;hitstop=0;
 CZ.gen=(function*(){CZ.bv=0;CZ.xb=0;CZ.acc=1;CZ.plan=Math.random()<.12?'a':'';czDraw();czSayT(CZT.ace,'think');yield 2.6;let m;do{czClear();m=yield*CZG.bj.run();if(m===1){czSayT(CZT.push,'think');yield 1.2}}while(m===1);const ok=m>1;CZ.m=m;czSayT(ok?CZT.aceW:CZT.aceL,ok?'happy':'sad');czS(ok?'win':'lost');if(ok)czShower(20);yield 1.9;cxAceEnd(ok)})()}
function cxAceEnd(ok){const a=CZ.ace;CZ.ace=null;czClose();ui('shop').classList.remove('ace');run.cz=a.cz;shopM.visible=a.vis;shopM.position.copy(a.p);shopM.rotation.copy(a.r);ship.st=a.st;ship.t=a.t;shopM.userData.r.sgn.visible=true;czDress(false);camMode=a.cm;camK=40;setTimeout(()=>{if(camMode===a.cm)camK=8},150);PP.fade=1;state='play';show(null);ui('hud').hidden=false;
 if(ok){hp=Math.round(maxHP()*.5);R.inv=2.6;RG.clr=Math.max(RG.clr,60);const x=R.x;fx.ring(x,.06,0,0xff7ac0,6,.6);SG.cross(x,.9,0,0xff7ac0,6,.26,1,1.4);flashScreen('#ffb3d8',.4,.5);SND.lastStand();barDirty=true;save()}else{hp=0;die()}}
/* ---- doppio o niente: gettone tondo, verde con Zarko che fa pollice in su, rosso con le braccia a X (richiesta utente) ---- */
function cxFace(ok){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),C=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()},L=(w,s,...q)=>{x.strokeStyle=s;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
 C(48,48,48,ok?'#1c4a32':'#5a1410');C(48,48,43,ok?'#9ad86a':'#ff6a3d');C(48,48,39,ok?'#2f8a4a':'#b8321e');for(let i=0;i<12;i++){const a=i*Math.PI/6;C(48+Math.sin(a)*41,48-Math.cos(a)*41,1.8,'#fff6e6')}
 x.save();x.beginPath();x.arc(48,48,39,0,7);x.clip();/* busto */x.fillStyle='#ff7ac0';x.beginPath();x.ellipse(48,92,26,28,0,0,7);x.fill();x.fillStyle='#e0f0a8';x.beginPath();x.ellipse(48,92,10,28,0,0,7);x.fill();
 const f=ok?0:0;czFig(x,5,48,40+f,23);if(!ok){/* broncio e sopracciglia */x.fillStyle='#3aa05c';x.fillRect(34,46,28,12);L(3,'#140a07',[37,56],[48,50],[59,56]);L(4,'#1c4a32',[29,22],[43,28]);L(4,'#1c4a32',[67,22],[53,28])}else{L(3.500,'#1c4a32',[30,20],[43,19]);L(3.500,'#1c4a32',[66,20],[53,19])}
 if(ok){L(13,'#1c4a32',[66,84],[80,68]);L(10,'#3aa05c',[66,84],[80,68]);C(79,60,9.5,'#1c4a32');C(79,60,7.5,'#9ad86a');L(8,'#1c4a32',[76,55],[76,42]);L(5,'#9ad86a',[76,56],[76,43]);for(let i=0;i<3;i++)L(1.8,'#1c4a32',[80,56.5+i*3.6],[86,56.5+i*3.6])}
 else{for(const s of[-1,1]){L(14,'#1c4a32',[48-s*22,88],[48+s*18,60]);L(10,'#3aa05c',[48-s*22,88],[48+s*18,60]);C(48+s*19,59,7.5,'#1c4a32');C(48+s*19,59,5.5,'#9ad86a')}}
 x.restore();return c.toDataURL()}
function cxFlip(id,end){const el=ui('cft'),I=RGI[id];if(!CX.fc)CX.fc=[cxFace(1),cxFace(0)];let busy=0;const out=()=>{el.hidden=true;el.onclick=null;end()};if(window.__cxf==='keep'){rgGive(id);end();return}
 el.innerHTML=`<div class="cfb"><small>${$t('DOPPIO O NIENTE','DOUBLE OR NOTHING','DOBLE O NADA')}</small><div class="cfs"><div class="cfc" id="cfC"><i class="a" style="background-image:url(${CX.fc[0]})"></i><i class="b" style="background-image:url(${CX.fc[1]})"></i></div></div><p id="cfP">${$t(`Rischi <b>${rgT(I.n)}</b>?`,`Risk <b>${rgT(I.n)}</b>?`,`¿Arriesgas <b>${rgT(I.n)}</b>?`)}</p><div class="zgo" id="cfB"><button type="button" class="btn" data-f="k">${$t('LO TENGO','KEEP IT','ME LO QUEDO')}</button><button type="button" class="btn go" data-f="f">${$t('LANCIA','FLIP','LANZA')}</button></div></div>`;el.hidden=false;
 el.onclick=e=>{const b=e.target.closest('[data-f]');if(!b||busy)return;busy=1;audio();if(b.dataset.f==='k'){rgGive(id);out();return}if(b.dataset.f==='o'){out();return}
  const ok=Math.random()<.5,c=ui('cfC'),P=ui('cfP');ui('cfB').style.visibility='hidden';SND.mk('toss');c.style.setProperty('--r',(ok?1800:1980)+'deg');c.classList.add('go');HAPT.play([8],1);
  setTimeout(()=>{SND.mk(ok?'win':'lost');HAPT.play(ok?[14,30,20]:[40],1);const nx=ok&&rgDraw(1,[id])[0];if(ok){rgGive(id,1);if(nx)rgGive(nx,1)}save();P.innerHTML=ok?(nx?$t(`<b>${rgT(I.n)}</b> e anche <b>${rgT(RGI[nx].n)}</b>!`,`<b>${rgT(I.n)}</b> and also <b>${rgT(RGI[nx].n)}</b>!`,`¡<b>${rgT(I.n)}</b> y también <b>${rgT(RGI[nx].n)}</b>!`):`<b>${rgT(I.n)}</b>`):$t(`Niente. <b>${rgT(I.n)}</b> resta a Zarko.`,`Nothing. Zarko keeps <b>${rgT(I.n)}</b>.`,`Nada. Zarko se queda con <b>${rgT(I.n)}</b>.`);ui('cfB').innerHTML=`<button type="button" class="btn go" data-f="o">${$t('AVANTI ▶','CONTINUE ▶','SEGUIR ▶')}</button>`;ui('cfB').style.visibility='';busy=0},1750)}}
/* dado a sette facce: 1 niente, poi effetti sempre piu' grossi, 7 tutto */
function cxDie(){const u=rgU(),x=R.x,n=1+(Math.random()*7|0),all=n===7,on=k=>all||n===k;SND.rg('roll');dmgNum(x,2.2,0,all?$t('SETTE!','SEVEN!','¡SIETE!'):String(n),all?0xffc83d:0xffffff,'st');fx.ring(x,.06,0,all?0xffc83d:0xfff6e6,2+n*.7,.45);
 if(n===1){SND.mk('huff');fx.smoke(x,1.2,0,0x8a7a70,1,.6,{vy:1.4});return}
 if(on(2))rgDuck();if(on(3)){shield=Math.max(shield,22);SND.shieldUp()}if(on(4))rxHeal(.12);if(on(5))rxStars(5);
 if(on(6)){for(const e of enemies.slice())if(rxOk(e)&&e.z>-40){fx.flash(e.x,e.y+.4,e.z,0xffc83d,2,.22);hitE(e,(e.d.boss?90:46)*u,'@dado')}RG.clr=Math.max(RG.clr,8);shake(.25)}
 if(all){flashScreen('#ffe0a0',.4,.5);SND.rg('blast');HAPT.play([20,30,20,30,40],2)}}
Object.assign(RGD,{
 settimo(g){const b=MS(0x8a4f28),c=GL(0xffc83d);P('cyl6',b,.3,.34,.3,0,0,0,g).rotation.x=Math.PI/2;for(let i=0;i<6;i++){const a=i*Math.PI/3;P('cyl',i?MS(0x2b2f36):c,.08,.36,.08,Math.cos(a)*.1,Math.sin(a)*.1,0,g).rotation.x=Math.PI/2}},
 ruota(g){const c=[0xff6a00,0x9fd8ff,0xd98a30,0xfff07a];P('cyl',MS(0x2b2f36),.5,.05,.5,0,0,.02,g).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*Math.PI/4;P('box',GL(c[i%4]),.14,.1,.05,Math.cos(a)*.16,Math.sin(a)*.16,-.02,g).rotation.z=a}P('cone',M(0xfff6e6),.09,.14,.09,0,.3,0,g).rotation.x=Math.PI},
 dado(g){const o=P('dode',M(0xfff6e6),.36,.36,.36,0,0,0,g);o.rotation.set(.4,.3,0);for(const [x,y,z] of[[0,0,.19],[.1,.1,.15],[-.1,-.1,.15],[.19,0,0],[-.19,0,0],[0,.19,0],[0,.12,-.14]])P('sph',GL(0xff6a3d),.05,.05,.05,x,y,z,g)},
 doppio(g){for(const s of[-1,1]){const o=P('cyl',M(s>0?0x9ad86a:0xff6a3d),.4,.03,.4,0,0,s*.018,g);o.rotation.x=Math.PI/2;P('cyl',M(s>0?0x2f8a4a:0xb8321e),.32,.012,.32,0,0,s*.036,g).rotation.x=Math.PI/2}for(const s of[-1,1])P('sph',GL(0xffc83d),.09,.09,.04,s*.07,.05,.045,g)},
 asso(g){const a=P('box',M(0xfff6e6),.26,.38,.03,0,0,0,g);a.rotation.z=-.2;P('oct',GL(0xff7ac0),.14,.18,.05,0,0,.02,g).rotation.z=-.2;const b=P('box',M(0x8a2e5a),.26,.38,.03,.1,0,-.05,g);b.rotation.z=-.45},
});
/* portafortuna: uno dei premi vinti, scelto nella Raccolta, si porta a ogni corsa (idea di Claude) */
function czPf(k){const el=ui('mArs'),s=el.scrollTop;SV.pf=SV.pf===k?'':k;save();SND.home('dossier');arRender();el.scrollTop=s}
ui('mArs').addEventListener('click',e=>{const b=e.target.closest('[data-pf]');if(b){audio();czPf(b.dataset.pf)}});
