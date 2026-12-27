//@@DATA
/* ROGUELITE: oggetti passivi. n = nome, d = cosa fa (breve, sempre visibile), q = frase, f = famiglia (r relitto, c celeste, b buffo),
   col = colore, w = peso di comparsa, p = prezzo di base da Zarko. Coppie [italiano, english]. */
const RGI={
 prisma:{f:'r',col:0x9ff3ff,w:1,p:170,n:['Prisma incrinato','Cracked Prism'],d:['Mentre spari partono due raggi laterali.','While you fire, two side beams split off.'],q:['È rotto. Per questo funziona.','It’s broken. That’s why it works.'],
  ic:'<path d="M12 4 21 19H3z"/><path d="M12 9v6M1 8l7 4M23 8l-7 4"/>'},
 palla:{f:'b',col:0xff6ec7,w:1,p:170,n:['Pallina cosmica','Cosmic Bouncy Ball'],d:['I colpi a segno fanno saltare una pallina da un nemico all’altro.','Your hits send a ball hopping from foe to foe.'],q:['Vietata in dodici sistemi solari.','Banned in twelve solar systems.'],
  ic:'<circle cx="8" cy="9" r="4.5"/><path d="M12.5 13c1.500 5 3 7 4 7s2-3 4-8"/><path d="M6 7l1.500 1.500"/>'},
 brace:{f:'r',col:0xff6a00,w:1,p:180,n:['Cuore di brace','Ember Heart'],d:['Ogni colpo a segno incendia il nemico.','Every hit sets the enemy on fire.'],q:['Tiepido al tatto. Per ora.','Warm to the touch. For now.'],
  ic:'<path d="M12 21C5 16 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 16 12 21z"/><path d="M12 17c-2-1.500-2-3 0-5 2 2 2 3.500 0 5z"/>'},
 tuono:{f:'c',col:0xfff07a,w:1,p:190,n:['Diapason del tuono','Thunder Fork'],d:['Ogni cambio di corsia carica un fulmine: al primo colpo a segno salta su 3 nemici.','Every lane change charges a bolt: your next hit makes it jump to 3 enemies.'],q:['Vibra in si bemolle.','It hums in B flat.'],
  ic:'<path d="M7 3v7a5 5 0 0 0 10 0V3M12 15v6"/><path d="m13 5-3 4h3l-2 3"/>'},
 nocciolo:{f:'r',col:0xff8a3d,w:1,p:190,n:['Nocciolo instabile','Unstable Core'],d:['I nemici distrutti esplodono e colpiscono quelli attorno.','Destroyed enemies explode and hit everyone around them.'],q:['Non agitare.','Do not shake.'],
  ic:'<circle cx="12" cy="12" r="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'},
 barattolo:{f:'b',col:0xcbb8ff,w:1,p:160,n:['Barattolo sputaschegge','Spitting Jar'],d:['Ogni nemico distrutto gli fa sputare schegge contro il più vicino.','Every destroyed enemy makes it spit shards at the nearest foe.'],q:['Maleducato, ma preciso.','Rude, but accurate.'],
  ic:'<path d="M7 7h10v2l1.500 2v9h-13v-9L7 9z"/><path d="M8 4h8v3H8zM6 14l2 2 2-2 2 2 2-2 2 2 2-2"/><path d="M9.500 11.500v.2M14.500 11.500v.2"/>'},
 custodi:{f:'c',col:0xdff6ff,w:.9,p:210,n:['Luci custodi','Guardian Lights'],d:['Due luci ti girano attorno: fermano i colpi e bruciano chi si avvicina.','Two lights orbit you: they stop shots and burn anyone close.'],q:['Non dormono mai.','They never sleep.'],
  ic:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5"/><circle cx="3" cy="10" r="1.800" fill="currentColor"/><circle cx="21" cy="14" r="1.800" fill="currentColor"/>'},
 cuore:{f:'c',col:0xff7ac0,w:.35,p:320,n:['Cuore di riserva','Spare Heart'],d:['Una volta sola: se vieni distrutto, torni con metà della vita.','Once only: if you are destroyed, you return with half your health.'],q:['Nella scatola c’è scritto: aprire dopo.','The box says: open later.'],
  ic:'<path d="M12 20C5 15.500 3.500 12 3.500 9A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20.500 9c0 3-1.500 6.500-8.500 11z"/><path d="M12 10v5M9.500 12.500h5"/>'},
 sterzata:{f:'r',col:0x00e5ff,w:1,p:170,n:['Sterzata siderale','Sidereal Swerve'],d:['Ogni cambio di corsia lancia in avanti un’onda tagliente.','Every lane change launches a cutting wave ahead.'],q:['Guidare male è diventato un’arte.','Bad driving is now an art form.'],
  ic:'<path d="M5 20c0-7 2-10 7-11M12 9l-3-3M12 9l-3 3"/><path d="M15 4c4 3 5 9 2 14M18 3c4.500 4 5.500 12 1.500 18"/>'},
 drone:{f:'r',col:0x7dffb0,w:1,p:200,n:['Drone orfano','Orphan Drone'],d:['Un drone ti segue e spara insieme a te.','A drone follows you and fires when you do.'],q:['Cercava un altro rover. Ha trovato te.','It was looking for another rover. It found you.'],
  ic:'<rect x="7" y="9" width="10" height="7" rx="3.500"/><path d="M3 6h6M15 6h6M6 6v3M18 6v3M10 12.500h4"/>'},
 lacrima:{f:'c',col:0x9ff3ff,w:1,p:170,n:['Lacrima di Manes','Tear of Manes'],d:['I colpi rallentano. I nemici rallentati, se distrutti, vanno in frantumi.','Hits slow foes. Slowed foes shatter when destroyed.'],q:['Il ghiaccio ricorda.','Ice remembers.'],
  ic:'<path d="M12 3c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z"/><path d="M12 11v7M9 13l6 3M15 13l-6 3"/>'},
 cartello:{f:'b',col:0xffb000,w:1,p:160,n:['Cartello «Non toccare»','“Do Not Touch” Sign'],d:['Quando ti colpiscono parte una raffica in ogni direzione.','When you get hit, a burst fires in every direction.'],q:['Nessuno legge mai i cartelli.','Nobody ever reads the signs.'],
  ic:'<path d="M12 3 20 11 12 19 4 11z"/><path d="M12 19v3M12 7.500v4M12 14v.3"/>'},
 silenzio:{f:'c',col:0xc6a8ff,w:.9,p:190,n:['Silenzio sacro','Sacred Silence'],d:['Alza il dito 2 secondi per caricare: il colpo dopo trapassa tutto.','Lift your finger for 2 seconds to charge: the next shot pierces everything.'],q:['Shhh.','Shhh.'],
  ic:'<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9.500 9.500v5M14.500 9.500v5"/>'},
 paperella:{f:'b',col:0xffffff,w:1,p:170,n:['Paperella quantica','Quantum Duck'],d:['Quando alzi il dito partono paperelle che travolgono tutti: più a lungo l’hai tenuto giù, più sono (fino a 3).','Lift your finger and ducks flatten everyone: the longer you held it down, the more you get (up to 3).'],q:['Non è di questa galassia. Nemmeno un po’.','Not from this galaxy. Not even slightly.'],
  ic:'<path d="M4 13c0 4 3 6 8 6s8-2.500 8-7h-5c1.500-1 2-2.300 2-3.500A4 4 0 0 0 9 8.500c0 1.500.5 2.500 1 3.500-2.500 0-4-.5-6 1z"/><path d="M17 8.500h4"/><circle cx="13" cy="8" r=".6"/>'},
 rugiada:{f:'c',col:0x7dffb0,w:.8,p:190,n:['Rugiada celeste','Heavenly Dew'],d:['Ogni 15 nemici distrutti recuperi il 4% della vita.','Every 15 enemies destroyed you recover 4% health.'],q:['Una goccia per ogni alba spenta.','One drop for every dawn that went dark.'],
  ic:'<path d="M4 20C4 11 10 5 20 4c0 10-6 16-16 16z"/><path d="M4 20 13 11"/><circle cx="18" cy="17" r="2"/>'},
};
/* combinazioni: due oggetti insieme danno un effetto in piu' (oltre a quelle che nascono da sole) */
const RGC=[
 {a:'brace',b:'nocciolo',n:['Reazione a catena','Chain Reaction'],d:['le esplosioni sono più larghe e incendiano','explosions are wider and set fires']},
 {a:'lacrima',b:'tuono',n:['Superconduttore','Superconductor'],d:['i fulmini fanno il doppio ai nemici rallentati e ne colpiscono 5','lightning deals double to slowed foes and hits 5']},
 {a:'barattolo',b:'paperella',n:['Stormo maleducato','Rude Flock'],d:['ogni 8 nemici distrutti parte una paperella','every 8 kills launch a duck']},
 {a:'palla',b:'prisma',n:['Sala degli specchi','Hall of Mirrors'],d:['al primo rimbalzo la pallina si sdoppia','the ball splits in two on its first bounce']},
 {a:'custodi',b:'silenzio',n:['Veglia','Vigil'],d:['mentre carichi le luci si allargano e raddoppiano il danno','while you charge, the lights spread and deal double']},
 {a:'sterzata',b:'cartello',n:['Testacoda','Spin-out'],d:['ogni sterzata lancia tre onde invece di una','every swerve launches three waves instead of one']},
 {a:'drone',b:'tuono',n:['Parafulmine volante','Flying Lightning Rod'],d:['i fulmini partono anche dal drone','lightning also strikes from the drone']},
 {a:'cuore',b:'rugiada',n:['Miracolo','Miracle'],d:['il cuore ti riporta in vita a piena salute','the heart brings you back at full health']},
];
/* luoghi tra un giro e l'altro */
const RGP={
 armeria:{col:0xffb000,n:['Armeria abbandonata','Abandoned Armory'],d:['Un’arma su due, in cambio di essenze.','One weapon out of two, for essence.'],
  ic:'<path d="M3 9h13l2-2h3v6h-8l-1 3H8l-1 4H3z"/><path d="M7 6h7"/>'},
 santuario:{col:0xffe0a0,n:['Santuario celeste','Celestial Shrine'],d:['Ripara il 40% e offre uno o due oggetti: ne prendi uno.','Heals 40% and offers one or two items: take one.'],
  ic:'<ellipse cx="12" cy="5" rx="6" ry="2.200"/><path d="M5 21V11M19 21V11M3 21h18M9 21v-6a3 3 0 0 1 6 0v6"/>'},
 mio:{col:0x00e5ff,n:['Rover caduto','Fallen Rover'],d:['Era una tua corsa. Ha ancora qualcosa per te.','It was one of your runs. It still has something for you.'],
  ic:'<path d="M3 17h18v3H3zM5 17l2-5h8l4 5"/><path d="M15 12l5-4M9 12V8"/><path d="M8 4l1 2M12 3v2"/>'},
 caduti:{col:0xcbb8ff,n:['Campo dei caduti','Field of the Fallen'],d:['I caduti si rialzano e valgono il triplo delle essenze.','The fallen rise, worth triple essence.'],
  ic:'<path d="M12 3c3 4 4.500 6.300 4.500 8.700a4.500 4.500 0 0 1-9 0C7.500 9.300 9 7 12 3z"/><path d="M4 21c.5-3 2-4.500 4-5M20 21c-.5-3-2-4.500-4-5M3 21h18"/>'},
};
const RGM={
 calmo:{hp:.85,dmg:.9,coin:.85,c:'ok',n:['TRATTO CALMO','CALM STRETCH'],d:['essenze −15%','essence −15%']},
 normale:{hp:1,dmg:1,coin:1,c:'',n:['TRATTO NORMALE','NORMAL STRETCH'],d:['','']},
 duro:{hp:1.18,dmg:1.18,coin:1.5,c:'bad',n:['TRATTO DURO','HARD STRETCH'],d:['essenze +50%','essence +50%']},
};
//@@CODE
/* ================= ROGUELITE =================
 Una corsa = 9-11 tappe estratte su un pianeta (src_path.js); il boss asceso la chiude con la vittoria. RGN = livelli di difficolta' (cycle 0..4). Armi, oggetti ed essenze vivono solo nella corsa
 (run.it = oggetti, run.pl = incontri del giro, run.md = tono del giro); restano i pianeti e il catalogo SV.fd.
 Il danno degli oggetti e' in unita' rgU() = vita dei nemici del giro: conta quanto l'arma con qualunque arma e a ogni giro, e parte a tempo
 (mai a ogni colpo), cosi' le armi a raffica non lo moltiplicano e il numero di proiettili resta limitato. */
const RGN=5,rgT=a=>EN?tr(a[1]):a[0],rgHex=c=>hex(c);
const RG={ei:0,arc:[],rn:0,has:Object.create(null),ac:null,cb:[],n:0,cd:Object.create(null),Q:[],qn:0,ch:0,lx:0,sw:0,kc:0,cc:0,orb:null,oa:0,clr:0,look:Object.create(null),st:null,list:null,sel:-1,kind:'',t:0,done:null,busy:0};
for(let i=0;i<40;i++)RG.Q.push({on:0,t:0,x:0,y:0,z:0,ice:0,ch:0});
const rgHas=id=>RG.has[id]===1,rgOwn=id=>RG.has[id]===1||RG.ac===id,rgCombo=(a,b)=>rgOwn(a)&&rgOwn(b),rgU=()=>D.u||D.hp;
const rgIcon=ic=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`;
/* effetti attivi, aspetto sul rover e combinazioni secondo gli oggetti della corsa */
function rgSync(){for(const k in RG.has)delete RG.has[k];const L=run&&run.it||[];for(const id of L)if(RGI[id])RG.has[id]=1;RG.n=L.length;RG.ac=run&&run.ac?run.ac.id:null;
 RG.pl=L.some(id=>RLI[id])?1:0;RG.st=L.some(id=>RSI[id])?1:0;RG.cz=L.some(id=>CZP[id])?1:0;RG.cb=RGC.filter(c=>rgCombo(c.a,c.b));rfSync();rgLook();if(!rgHas('drone')&&SV.weapons.drone){delete SV.weapons.drone;droneStop()}
 if(!rgHas('custodi')&&RG.orb)for(const o of RG.orb)o.m.visible=false;
 ui('app').classList.toggle('w1',RG.n===0&&WORDER.filter(k=>k!=='drone'&&SV.weapons[k]).length<2);barDirty=true}
function rgReset(){RG.ch=0;RG.sw=0;RG.lx=R.x;RG.kc=0;RG.cc=0;RG.oa=0;RG.clr=0;for(const k in RG.cd)RG.cd[k]=0;for(const q of RG.Q)q.on=0;RG.qn=0;if(RG.orb)for(const o of RG.orb){o.cd=0;o.m.visible=false}rxReset();gsReset();RX.kn=0}
/* combinazioni appena nate: finiscono nella Raccolta (SV.cbd, chiave 'a+b'); torna la prima, da annunciare */
function rgNewCb(old){let f=null;SV.cbd=SV.cbd||{};for(const c of RG.cb){SV.cbd[c.a+'+'+c.b]=1;if(!f&&!old.includes(c))f=c}return f}
const rgCbSay=c=>$t(`Combo ${rgT(c.n)}: ${rgT(c.d)}`,`${rgT(c.n)} combo: ${rgT(c.d)}`,`Combo ${rgT(c.n)}: ${rgT(c.d)}`);
/* combinazioni che nascerebbero prendendo questo oggetto (scheda di scelta e Zarko) */
const rgWith=id=>RGC.filter(c=>c.a===id&&rgOwn(c.b)||c.b===id&&rgOwn(c.a));
function rgGive(id,quiet){if(!run||!RGI[id])return;if(RGI[id].a){run.ac={id,c:RGI[id].a};SV.fd=SV.fd||{};SV.fd[id]=1;rxBtn();const old=RG.cb;rgSync();const nc=rgNewCb(old);if(quiet)return;const I=RGI[id];R.hop=1;fx.ring(R.x,.05,0,I.col,2.6,.5);toast(nc?rgCbSay(nc):(SV.acN||0)<3?`${rgT(I.n)}: ${$t('tocca il pulsante sotto le armi per usarlo','tap the button below your weapons to use it')}`:`${rgT(I.n)} · ${rgT(I.d)}`,'good');SV.acN=(SV.acN||0)+1;return}run.it=run.it||[];if(run.it.includes(id))return;run.it.push(id);SV.fd=SV.fd||{};SV.fd[id]=1;const old=RG.cb;rgSync();const nc=rgNewCb(old);
 if(quiet)return;const I=RGI[id];R.hop=1;fx.ring(R.x,.05,0,I.col,2.6,.5);fx.spark(R.x,1,0,I.col,14,5,{scroll:0});
 toast(nc&&!I.h?rgCbSay(nc):`${rgT(I.n)} · ${rgT(I.h||I.q)}`,'good');if(nc)SND.unlock()}

/* ---------- effetti in gioco ---------- */
function rgQueue(x,y,z,ice,ch){for(const q of RG.Q)if(!q.on){q.on=1;q.t=.09;q.ch=ch?1:0;q.x=x;q.y=y;q.z=z;q.ice=ice;RG.qn++;return}}
function rgNear(x,z,skip,r){let b=null,bd=r*r;for(const e of enemies){if(e===skip||e.dead||e.inv||e.w<.5||e.d.crate||e.z>1||e.z<-40)continue;const d=(e.x-x)**2+(e.z-z)**2;if(d<bd){bd=d;b=e}}return b}
function rgBall(e,n,dmg,split){const o=rgNear(e.x,e.z,e,13);if(!o)return;const dx=o.x-e.x,dz=o.z-e.z,l=Math.hypot(dx,dz)||1;
 addShot('rb',0xff6ec7,e.x,.8,e.z,dx/l*17,dz/l*17,dmg,'@palla',{hom:1,tg:o,skip:e,life:1.3,tr:9,onHit:(s,h)=>{if(n>0){rgBall(h,n-1,dmg*.85,0);if(split)rgBall(h,n-1,dmg*.85,0)}}})}
function rgWave(s,dt){s.z+=s.vz*dt;s.kt+=dt;const g=Math.min(1,s.kt*7);s.m.scale.set(s.w/1.7*g,.7,.9);
 for(const e of enemies){if(e.dead||e.inv||e.w<.5||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<s.w/2+e.d.r*.6&&Math.abs(e.z-s.z)<.7+e.d.r){s.hit.add(e);if(rgHas('bilancia')){e.slow=Math.max(e.slow||0,1.4);axDot(e,8*rgU(),1.6,0xff6a00,'@fuoco')}hitE(e,s.dmg,s.wid);fx.spark(e.x,e.y+.4,e.z,s.col,4,5)}}
 if(s.z<-34&&!s.bk&&rgHas('bussola')){s.bk=1;s.vz=-s.vz;s.hit.clear();s.life=2;s.m.rotation.y+=Math.PI}return s.z<-44||s.bk&&s.z>1}
function rgSwerve(){const n=rgHas('cartello')?3:1,u=rgU();for(let i=0;i<n;i++){const o=(i-(n-1)/2)*1.6,x=clamp(R.x+o,-3.6,3.6);if(i&&Math.abs(R.x+o)>4)continue;addShot('w',0x00e5ff,x,.7,-1,0,-26,15*u,'@onda',{fn:rgWave,hit:new Set(),w:1.7,kt:0,life:2})}if(RG.pl)plWave();SND.rg('wave')}
function rgDuckFn(s,dt){s.kt+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;if(s.x>3.7||s.x<-3.7){s.x=clamp(s.x,-3.7,3.7);s.vx*=-1;fx.spark(s.x,.7,s.z,0xffffff,4,4)}const B=s.big||1;s.y=(.55+Math.abs(Math.sin(s.kt*8/B))*.55)*B;s.m.rotation.y+=dt*7/B;s.m.scale.setScalar(B*Math.min(1.25,.3+s.kt*5));
 for(const e of enemies){if(e.dead||e.inv||e.w<.5||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<.55*B+e.d.r&&Math.abs(e.z-s.z)<.5*B+e.d.r){s.hit.add(e);hitE(e,s.dmg,s.wid);fx.ring(s.x,s.y,s.z,0xffffff,1.2*B,.2)}}return s.z<-42}
function rgDuck(){addShot('dk',0xffffff,R.x,.7,-1.1,(Math.random()<.5?-1:1)*rnd(6,8),-11,30*rgU(),'@papera',{fn:rgDuckFn,hit:new Set(),kt:0,life:5});SND.rg('quack')}
function rgZap(e){const hits=rgCombo('lacrima','tuono')?5:3,u=rgU();let c=e,px=e.x,pz=e.z,n=0;const sky=(o,x0,y0,z0)=>ZAP.bolt(x0,y0,z0,o.x,o.y+.4,o.z,0xfff07a,{w:.1,life:.24,jag:.22,n:12});
 const dr=rgCombo('drone','tuono')&&drones[0].mode==='on'?drones[0].m.position:null;RG.zs=RG.zs||[];RG.zs.length=0;
 while(c&&n<hits){RG.zs.push(c);if(n===0){sky(c,c.x+rnd(-1.5,1.5),7,c.z);if(dr)sky(c,dr.x,dr.y,dr.z)}else ZAP.bolt(px,.8,pz,c.x,c.y+.4,c.z,0xfff07a,{w:.07,life:.2,jag:.25,n:9});
  px=c.x;pz=c.z;fx.spark(c.x,c.y+.4,c.z,0xfff07a,5,5);n++;let b=null,bd=42;for(const o of enemies){if(o.dead||o.inv||o.w<.5||o.d.crate||o.z>1||o.z<-40||RG.zs.includes(o))continue;const d=(o.x-px)**2+(o.z-pz)**2;if(d<bd){bd=d;b=o}}c=b}
 for(const o of RG.zs)if(!o.dead)hitE(o,(dr?38:27)*u*(hits===5&&o.slow>0?2:1),'@tuono');if(RG.pl)plZap();SND.rg('zap',e.x,e.z)}
/* chiamata da hitE: wid = arma (effetti completi) oppure '@...' = effetto di un altro oggetto (solo fuoco e gelo: niente catene infinite) */
function rgHit(e,wid){if(!RG.n||e.d.crate)return;const wp=!!WEAPONS[wid];if(!wp&&(wid==='@fuoco'||wid==='@custodi'))return;
 if(rgHas('brace'))axDot(e,10*rgU(),2,0xff6a00,'@fuoco');
 if(rgHas('lacrima'))e.slow=Math.max(e.slow||0,1.1);
 rxHit(e,wp);if(RG.pl&&!e.dead)plHit(e,wp,wid);if(!wp)return;const cd=RG.cd;
 if(rgHas('palla')&&!(cd.palla>0)){cd.palla=.34;rgBall(e,2,9*rgU(),rgHas('prisma'))}
 if(rgHas('tuono')&&GS.bolt&&!e.dead){GS.bolt=0;rgZap(e)}}
function rgKill(e,wid){if(!RG.n)return;if(e.d.crate){if(wid)rxCrate(e);return}if(!wid||e.d.nuc)return;rxKill(e,wid);
 if(rgHas('nocciolo')||rgHas('lacrima')&&e.slow>0)rgQueue(e.x,e.y+.3,e.z,rgHas('nocciolo')?0:1,wid==='@scoppio');
 if(rgHas('rugiada')&&++RG.kc>=15){RG.kc=0;const m=maxHP(),g=Math.min(m-hp,m*.04);rxOver(m*.04-g);if(g>0){hp+=g;dmgNum(R.x,1.5,0,'+'+Math.round(g)+' '+$t('PV','HP'),0x7dffb0,'st');fx.ring(R.x,.05,0,0x7dffb0,1.8,.4);SND.feed()}}}
/* scoppio alla morte. Nocciolo: misurato che con raggio 2,1 il 70% degli scoppi non toccava nessuno (distanza media fra nemici 3,4): raggio 3,4 e,
   se il nemico l'ha ucciso il rover e intorno non c'e' nessuno, tre schegge roventi inseguono i piu' vicini. Gli scoppi a catena non lanciano schegge */
function rgBoom(q){const wide=rgCombo('brace','nocciolo'),r=q.ice?2.4:wide?4.2:3.4,u=rgU(),dm=(q.ice?11:q.ch?12:20)*u;let n=0;
 if(q.ice){fx.debris(q.x,q.y,q.z,[0xdff6ff,0x9ff3ff,0xffffff],SV.fx?9:4,5,.13);fx.ring(q.x,.06,q.z,0x9ff3ff,r,.3);SND.rg('ice',q.x,q.z)}
 else{fx.flash(q.x,q.y,q.z,0xffffff,r*.8,.1);fx.flash(q.x,q.y,q.z,0xff6a00,r*1.25,.28);fx.ring(q.x,.06,q.z,0xffb347,r,.32);fx.ring(q.x,.5,q.z,0xff6a00,r*.7,.24);fx.fire(q.x,q.y,q.z,r*.42);fx.spark(q.x,q.y,q.z,0xff8a3d,SV.fx?14:7,11);SND.boom(q.x,q.z,.7);if(q.z>-20)shake(.07)}
 if(!q.ice&&rgCombo('rampino','nocciolo')){fx.ring(q.x,.3,q.z,0xffb000,6,.3);for(const e of enemies)if(rxOk(e)&&!e.d.boss&&Math.hypot(e.x-q.x,e.z-q.z)<6.5)rxDrag(e,q.x,q.z,.55)}
 for(const e of enemies)if(!e.dead&&!e.inv&&e.w>=.5&&Math.hypot(e.x-q.x,e.z-q.z)<r+e.d.r){if(!e.d.crate)n++;if(wide&&!e.d.crate)axDot(e,9*u,2,0xff6a00,'@fuoco');hitE(e,dm,'@scoppio')}
 if(!q.ice&&!q.ch&&!n)for(let i=0;i<3;i++){const o=rgNear(q.x,q.z,null,13);if(!o)break;const a=(i-1)*.7,dx=o.x-q.x,dz=o.z-q.z,l=Math.hypot(dx,dz)||1,c=Math.cos(a),s=Math.sin(a);addShot('cs',0xff8a3d,q.x,.8,q.z,(dx*c-dz*s)/l*15,(dx*s+dz*c)/l*15,8*u,'@scoppio',{hom:1,tg:o,life:1.2,tr:9})}}
function rgCoin(n){if(!RG.n||!rgHas('barattolo'))return;/* n = schegge secondo la taglia del nemico */
 for(let i=0;i<n&&shots.length<120;i++){const e=rgNear(R.x,-2,null,34);if(!e)break;addShot('cs',0xcbb8ff,R.x+rnd(-.3,.3),1,-.4,rnd(-8,8),-8,11*rgU(),'@essenza',{hom:1,tg:e,life:2,tr:9})}
 if(rgHas('paperella')&&++RG.cc>=8){RG.cc=0;rgDuck()}}
function rgHurt(d){if(!RG.n||dying)return;rxHurt(d);if(rgHas('cartello'))rgSign()}
function rgSign(){if(!(RG.cd.cart>0)){RG.cd.cart=1.4;const u=rgU();if(rgCombo('pulsante','cartello'))rxFill(.5);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;addShot('b',0xffb000,R.x+Math.sin(a)*.6,.7,-Math.cos(a)*.6,Math.sin(a)*20,-Math.cos(a)*20,24*u,'@cartello')}
  RG.clr=Math.max(RG.clr,4);fx.ring(R.x,.06,0,0xffb000,4,.35);dmgNum(R.x,2,0,$t('NON TOCCARE','DO NOT TOUCH'),0xffb000,'st');SND.rg('sign')}}
/* cuore di riserva: vero = il colpo mortale e' stato annullato */
function rgLethal(){if(!rgHas('cuore'))return false;const full=rgHas('rugiada');run.it=run.it.filter(k=>k!=='cuore');run.usH=1;rgSync();hp=Math.max(1,Math.round(maxHP()*(full?1:.5)));R.inv=2.2;
 for(const e of enemies)if(!e.dead&&!e.d.boss&&!e.d.crate&&e.z>-9)hitE(e,e.hp0*.6,null);RG.clr=99;
 SG.cross(R.x,.9,0,0xff7ac0,6,.26,1,1.4);fx.ring(R.x,.06,0,0xff7ac0,5,.6);flashScreen('#ffb3d8',.5,.5);shake(.4);dmgNum(R.x,2.1,0,$t('CUORE DI RISERVA','SPARE HEART'),0xff7ac0,'st');SND.lastStand();HAPT.bossBlow();if(rgHas('fenice'))for(let i=0;i<3;i++)plPhoenix(i);return true}
function rgOrbs(dt){if(!RG.orb){RG.orb=[0,1,2,3].map(()=>{const m=new THREE.Group();P('oct',GL(0xdff6ff),.26,.34,.26,0,0,0,m);P('oct',ADDM(0x37e0ff),.5,.62,.5,0,0,0,m);scene.add(m);btReg(m);return{m,cd:0}})}
 const vg=rgCombo('custodi','silenzio')&&RG.ch>.1;RG.or=damp(RG.or||1.5,vg?2.4:1.5,6,dt);const N=rgHas('anello')?4:2;RG.oa+=dt*(vg?4.6:3.1);
 RG.orb.forEach((o,i)=>{if(i>=N){o.m.visible=false;return}const a=RG.oa+i*Math.PI*2/N,x=R.x+Math.cos(a)*RG.or,z=Math.sin(a)*RG.or*.9;o.cd=Math.max(0,o.cd-dt);o.m.visible=!dying;o.m.position.set(x,.75+Math.sin(a*2)*.12,z);o.m.rotation.y+=dt*4;o.m.scale.setScalar(o.cd>0?.45:1);
  if(o.cd<=0)for(let k=eshots.length-1;k>=0;k--){const q=eshots[k];if(Math.abs(q.x-x)<.8&&Math.abs(q.z-z)<.8&&q.y<2.4){o.cd=1.6;if(rgHas('specchio'))rxBack(q.x,q.z);fx.flash(q.x,q.y,q.z,0x37e0ff,1,.15);fx.spark(q.x,q.y,q.z,0xdff6ff,6,4);put(q.k,q.m);eshots.splice(k,1);SND.rg('ward',x,z);break}}
  o.tk=(o.tk||0)-dt;if(o.tk<=0){o.tk=.16;for(const e of enemies)if(!e.dead&&!e.inv&&!e.d.crate&&e.z>-4&&Math.hypot(e.x-x,e.z-z)<.85+e.d.r)hitE(e,(vg?34:17)*rgU(),'@custodi')}
  if(SV.fx&&Math.random()<dt*14)SG.add({x,y:.75,z,vx:0,vy:.2,vz:.6,life:.3,s0:.1,s1:0,c:CC(0x9ff3ff),k:.6,scroll:0})})}
/* ogni passo di gioco (da update) */
function rgPlay(dt,firing){
 /* colpi nemici da togliere: segnati da rgHurt/rgLethal e tolti qui, mai dentro il ciclo che li sta scorrendo */
 if(RG.clr>0){const c=RG.clr;RG.clr=0;for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(c>50||Math.hypot(q.x-R.x,q.z)<c){fx.spark(q.x,q.y,q.z,0xffffff,3,3);put(q.k,q.m);eshots.splice(i,1)}}}
 for(let i=0;i<RG.Q.length&&RG.qn>0;i++){const q=RG.Q[i];if(!q.on)continue;q.t-=dt;if(q.t<=0){q.on=0;RG.qn--;rgBoom(q)}}
 rxActTick(dt);if(!RG.n)return;const cd=RG.cd,x=R.x,u=rgU();for(const k in cd)if(cd[k]>0)cd[k]-=dt;
 const live=phase==='run'||phase==='toArena'||phase==='arena'&&!(arena&&arena.bd===2);
 if(rgHas('drone')&&live&&!dying&&(droneT<=0||!SV.weapons.drone)){SV.weapons.drone={lvl:Math.min(9,3+cycle),xp:0,cond:100};droneT=1e9;updateDrones()}
 gsTick(dt,live);if(rgHas('custodi'))rgOrbs(dt);
 if(GS.rel&&live&&rgHas('paperella'))for(let i=Math.min(3,GS.rel/1.6|0);i>0;i--)rgDuck();/* una ogni 1,6 s di dito tenuto giu': alzarlo di continuo non conviene */
 if(rgHas('silenzio')&&live&&!AR.cin){if(!firing){const o=RG.ch;RG.ch=Math.min(2,RG.ch+dt*(rgHas('corona')?2:1));if(Math.random()<dt*(8+RG.ch*12))SG.add({x:x+rnd(-.9,.9),y:rnd(.3,1.4),z:rnd(-1.4,.2),vx:0,vy:.5,vz:0,life:.35,s0:.05+RG.ch*.05,s1:0,c:CC(0xc6a8ff),k:.8,scroll:0});if(o<2&&RG.ch>=2){fx.ring(x,.8,-.6,0xc6a8ff,1.4,.3);SND.rg('ready')}}
  else if(RG.ch>=.45){const k=RG.ch/2;const s=addShot('p',0xc6a8ff,x,.75,-1.5,0,-44,85*u*k,'@silenzio',{hit:new Set(),pierce:1,life:1.3});s.m.scale.setScalar(1.2+k*1.6);s.wide=1;fx.beam(x,.75,-1,-50,0xc6a8ff,.4+k*.7,.3);fx.flash(x,.8,-1.2,0xffffff,1.6+k,.15);shake(.12+k*.14);fovKick=2+k*3;SND.rg('lance');RG.ch=0;for(const e of enemies)if(!e.dead&&!e.inv&&e.w>=.5&&Math.abs(e.x-x)<e.d.r+.35+k*.7&&e.z<0&&e.z>-44&&!s.hit.has(e)){s.hit.add(e);hitE(e,85*u*k,'@silenzio')}}else RG.ch=0}
 if(firing&&live){
  if(rgHas('prisma')&&!(cd.prisma>0)){cd.prisma=.3;for(const s of[-1,1])addShot('b',0x9ff3ff,x+s*.3,.72,-1,s*5.6,-26,8*u,'@prisma')}}
 if(rgHas('sterzata')&&live){RG.sw+=Math.abs(R.x-RG.lx);if(RG.sw>1.5&&!(cd.st>0)){RG.sw=0;cd.st=.38;rgSwerve()}}RG.lx=R.x;rxPlay(dt,firing,live,u)}

/* ---------- modelli: gli stessi pezzi sul rover e sul piedistallo (circa 1 unita') ---------- */
Object.assign(AXB,{
 rb(g,col){P('sph',GL(col),.34,.34,.34,0,0,0,g);P('tor',GL(0xffffff),.36,.36,.5,0,0,0,g);P('sph',ADDM(col),.6,.6,.6,0,0,0,g)},
 cs(g,col){P('oct',GL(col),.12,.12,.42,0,0,0,g);P('oct',ADDM(col),.26,.26,.66,0,0,0,g);SHOT.tail(g,col,.12,.6,.2)},
 dk(g){RGD.paperella(g,.8)}});
const RGD={
 prisma(g){const a=P('cone',GL(0xdff6ff),.7,.9,.7,0,0,0,g);a.rotation.y=.4;P('box',MS(0x2b2f36),.8,.1,.8,0,-.5,0,g);P('box',GL(0x37e0ff),.05,.6,.05,.16,0,.2,g).rotation.z=.4},
 palla(g){P('sph',M(0xff6ec7),.8,.8,.8,0,0,0,g);P('tor',GL(0xffffff),.84,.84,.7,0,0,0,g).rotation.x=1.2;P('sph',GL(0xffd0ea),.16,.16,.16,-.2,.26,.24,g)},
 brace(g){for(const s of[-1,1])P('sph',M(0x4a1a10),.5,.5,.42,s*.19,.14,0,g);P('box',M(0x4a1a10),.48,.48,.36,0,-.06,0,g).rotation.z=Math.PI/4;P('oct',GL(0xff6a00),.42,.56,.54,0,.02,0,g);P('box',GL(0xffb000),.06,.5,.5,.18,.05,0,g).rotation.z=.6},
 tuono(g){const m=MS(0xb8c0c8);P('cyl',m,.1,.5,.1,0,-.35,0,g);P('box',m,.56,.1,.1,0,-.1,0,g);for(const s of[-1,1])P('box',m,.1,.66,.1,s*.23,.24,0,g);P('oct',GL(0xfff07a),.2,.4,.2,0,.3,0,g)},
 nocciolo(g){P('ico',MS(0x2b2f36),.72,.72,.72,0,0,0,g);P('tor',GL(0xff6a00),.86,.86,1,0,0,0,g).rotation.x=Math.PI/2;P('tor',GL(0xffb000),.8,.8,.8,0,0,0,g).rotation.y=.8;for(const s of[-1,1])P('cyl',M(0xffb000),.24,.1,.24,0,s*.38,0,g)},
 barattolo(g){const v=M(0xbfd8ff),t=MS(0x2b2f36);P('cyl',v,.74,.62,.74,0,-.06,0,g);P('cyl',GL(0xa98cff),.5,.36,.77,0,-.14,.02,g);P('cyl',t,.8,.1,.8,0,-.4,0,g);P('cyl',v,.56,.14,.56,0,.3,0,g);const l=P('cyl',M(0x7a5cff),.72,.12,.72,0,.46,.1,g);l.rotation.x=.5;
  for(let i=0;i<7;i++){const a=(i-3)*.42;P('cone',GL(0xffffff),.11,.18,.11,Math.sin(a)*.3,.42,-Math.cos(a)*.3,g).rotation.x=i%2?Math.PI:0}for(const s of[-1,1]){P('sph',GL(0xffffff),.2,.2,.14,s*.17,.12,-.36,g);P('sph',MS(0x140808),.09,.09,.08,s*.17,.12,-.44,g)}P('oct',GL(0xffffff),.14,.24,.14,.1,-.16,-.3,g)},
 custodi(g){P('tor',MS(0xe8b060),.9,.9,.5,0,0,0,g).rotation.x=Math.PI/2.300;for(const s of[-1,1]){P('oct',GL(0xdff6ff),.28,.4,.28,s*.42,s*.1,0,g)}P('oct',GL(0x37e0ff),.22,.3,.22,0,0,0,g)},
 cuore(g){for(const s of[-1,1])P('sph',M(0xff5aa8),.5,.5,.4,s*.19,.14,0,g);P('box',M(0xff5aa8),.48,.48,.34,0,-.06,0,g).rotation.z=Math.PI/4;P('box',GL(0xffffff),.34,.1,.06,0,.08,.2,g);P('box',GL(0xffffff),.1,.34,.06,0,.08,.2,g);P('box',GL(0xffffff),.34,.1,.06,0,.08,-.2,g);P('box',GL(0xffffff),.1,.34,.06,0,.08,-.2,g)},
 sterzata(g){for(const s of[-1,1]){const f=P('box',MS(0x2b2f36),.08,.5,.9,s*.28,0,0,g);f.rotation.x=-.35;const c=P('box',GL(0x00e5ff),.05,.12,.92,s*.28,.28,.06,g);c.rotation.x=-.35}P('box',MS(0x8b93a1),.6,.08,.3,0,-.2,0,g)},
 drone(g){const d=buildDrone(1,3);d.scale.setScalar(1.15);g.add(d)},
 lacrima(g){P('cone',GL(0x9ff3ff),.5,.7,.5,0,.24,0,g);P('sph',GL(0x9ff3ff),.52,.52,.52,0,-.14,0,g);P('oct',GL(0xffffff),.2,.44,.2,-.08,-.06,.18,g);for(const s of[-1,1])P('cone',M(0xdff6ff),.12,.34,.12,s*.34,-.3,0,g).rotation.z=s*.5},
 cartello(g){P('cyl',MS(0x8b93a1),.07,.9,.07,0,-.2,0,g);const b=P('box',M(0xffb000),.6,.6,.06,0,.34,0,g);b.rotation.z=Math.PI/4;const k=P('box',MS(0x140808),.5,.5,.07,0,.34,0,g);k.rotation.z=Math.PI/4;const y=P('box',M(0xffb000),.42,.42,.08,0,.34,0,g);y.rotation.z=Math.PI/4;P('box',MS(0x140808),.08,.24,.1,0,.4,0,g);P('box',MS(0x140808),.08,.07,.1,0,.2,0,g)},
 silenzio(g){P('tor',MS(0xe8b060),.8,.8,.7,0,0,0,g);P('oct',GL(0xc6a8ff),.34,.62,.34,0,0,0,g);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;P('box',GL(0xc6a8ff),.05,.2,.05,Math.cos(a)*.42,Math.sin(a)*.42,0,g).rotation.z=a+Math.PI/2}},
 paperella(g,k){k=k||1;const w=M(0xffffff),o=M(0xff7a1a);P('sph',w,.8*k,.52*k,.92*k,0,-.12*k,.06*k,g);P('sph',w,.48*k,.48*k,.48*k,0,.28*k,-.22*k,g);P('cone',o,.2*k,.24*k,.2*k,0,.24*k,-.52*k,g).rotation.x=-Math.PI/2;for(const s of[-1,1]){P('sph',MS(0x140808),.08*k,.08*k,.08*k,s*.15*k,.36*k,-.4*k,g);P('sph',w,.16*k,.3*k,.5*k,s*.38*k,-.06*k,.12*k,g)}P('cone',w,.24*k,.3*k,.12*k,0,.06*k,.5*k,g).rotation.x=.7},
 rugiada(g){const l=M(0x3aa05c);for(const s of[-1,1]){const f=P('sph',l,.34,.07,.8,s*.18,-.1,0,g);f.rotation.set(.3,s*.5,s*.4)}P('cyl',l,.05,.5,.05,0,-.3,.1,g);P('sph',GL(0xbffff0),.34,.38,.34,0,.16,0,g);P('sph',GL(0xffffff),.1,.1,.1,-.08,.26,.12,g)},
};
/* posto di ogni oggetto sul rover: genitore, posizione, scala, giro */
const RGA={prisma:['head',.2,.53,0,.2,0],palla:['ch',0,1.02,.34,.2,0],brace:['ch',0,.74,.64,.24,0],tuono:['ch',.36,1.06,.3,.34,0],nocciolo:['ch',-.36,1,.3,.2,0],barattolo:['head',0,.56,.04,.28,0],
 custodi:['ch',.45,.72,.1,.24,Math.PI/2],cuore:['ch',-.45,.72,.1,.24,Math.PI/2],lacrima:['g',.78,.66,-.4,.24,0],cartello:['ch',.38,1.12,.05,.46,0],silenzio:['head',-.34,.36,.02,.26,Math.PI/2],paperella:['ch',-.3,1.02,-.2,.26,0],rugiada:['g',-.78,.66,-.4,.26,0]};
const RGV=7;
function rgLook(){const on=state!=='menu'&&state!=='warp';/* 7.0.0: nella corsa lunga si arriva a 35 oggetti: sul rover si vedono solo gli ultimi RGV, altrimenti non si legge piu' e i disegni raddoppiano */const L=(run&&run.it||[]).slice(-RGV);for(const id in RGD){let h=on&&L.includes(id)&&rgHas(id),A=RGA[id];let g=RG.look[id];if(!g&&!h)continue;if(!A&&h){let k=0;for(const q of L){if(q===id)break;if(!RGA[q])k++}A=RGSL[k];if(!A)h=false}if(!g){if(!h)continue;g=RG.look[id]=new THREE.Group();RGD[id](g);g.position.set(A[1],A[2],A[3]);g.scale.setScalar(A[4]);g.userData.bs=A[4];g.rotation.y=A[5];/* oggettini: niente ombra propria (7.0.0) */R[A[0]].add(g);btReg(g)}else if(h&&!RGA[id]){R[A[0]].add(g);g.position.set(A[1],A[2],A[3]);g.scale.setScalar(A[4]);g.userData.bs=A[4];g.rotation.y=A[5]}g.visible=h}
 rfLook();let f=RG.fin;const h=on&&rgHas('sterzata');if(h&&!f){f=RG.fin=new THREE.Group();for(const s of[-1,1]){P('box',MS(0x2b2f36),.05,.24,.5,s*.8,.68,.3,f).rotation.x=-.3;P('box',GL(0x00e5ff),.03,.05,.5,s*.8,.81,.34,f).rotation.x=-.3}R.g.add(f);btReg(f)}if(f)f.visible=h;R.pad.visible=false}

/* ---------- scene di scelta: premio del boss, bivio, armeria, santuario ----------
   Piedistalli 3D in alto, schede in basso; materiali ZM/ZG (tavolozza fissa del chiosco): stessi colori su ogni pianeta. */
const RGS={g:null,b:{},ped:[],t:0,kind:''};
function rgPed(x,z,kind,col){const g=new THREE.Group();g.position.set(x,0,z);const st=kind==='santuario',ar=kind==='armeria';
 if(kind==='bivio'){/* arco con insegna: una strada */const c=ZM(0x55301c,.8),c2=ZM(0x2e1810,.8);for(const s of[-1,1]){P('box',c2,.3,.24,.4,s*.92,.12,0,g);P('box',c,.18,2.5,.22,s*.92,1.3,0,g);P('box',ZG(col),.04,2,.05,s*.81,1.3,.12,g)}P('box',c,2.2,.22,.26,0,2.6,0,g);P('box',ZG(col),1.6,.05,.05,0,2.47,.13,g);P('box',c2,1.7,.05,2.4,0,.03,.3,g);for(let i=0;i<3;i++){for(const s of[-1,1]){const a=P('box',ZG(col),.42,.03,.12,s*.15,.07,1.1-i*.6,g);a.rotation.y=s*.75}}}
 else{const a=st?ZM(0xfff6e6,.8):ar?ZM(0x6a5a58,.4,.3):ZM(0x2e1810,.5),b=st?ZM(0xe8b060,.4,.4):ar?ZM(0x2e1810,.8):ZM(0x55301c,.5);
  P('cyl6',a,1.25,.16,1.25,0,.08,0,g);P('cyl6',b,1.05,.1,1.05,0,.2,0,g);P('cyl6',a,.74,.62,.74,0,.52,0,g);P('cyl6',b,1,.12,1,0,.88,0,g);if(ar)for(let i=0;i<4;i++){const k=i*Math.PI/2+.4;P('box',ZM(0xffc83d,.5),.16,.3,.05,Math.cos(k)*.36,.5,Math.sin(k)*.36,g).rotation.y=-k+Math.PI/2}}
 const rm=new THREE.MeshBasicMaterial({color:col,opacity:ZMK}),ring=P('tor',rm,kind==='bivio'?1.5:.92,kind==='bivio'?1.5:.92,.8,0,kind==='bivio'?.05:.96,0,g);ring.rotation.x=Math.PI/2;
 const lm=new THREE.MeshBasicMaterial({color:col,blending:THREE.AdditiveBlending,transparent:true,opacity:0,depthWrite:false,fog:false,side:THREE.DoubleSide}),li=new THREE.Mesh(RGS.cone||(RGS.cone=new THREE.CylinderGeometry(.5,.42,1.5,16,1,true)),lm);li.position.y=kind==='bivio'?.8:1.72;li.visible=false;g.add(li);
 const it=new THREE.Group();it.position.y=1.75;g.add(it);if(kind==='bivio')g.scale.setScalar(.84);return{g,ring,rm,li,it,col,u:0,hy:kind==='bivio'?1.35:1.72}}
function rgBase(kind){if(RGS.b[kind])return RGS.b[kind];const g=new THREE.Group();
 if(kind==='santuario'){const w=ZM(0xfff6e6,.8),w2=ZM(0xffe0a0,.8),br=ZM(0xe8b060,.4,.4);P('cyl',w2,13,.1,9,0,.04,-8,g);P('cyl',w,11.6,.1,7.8,0,.09,-8,g);
  for(let i=0;i<5;i++){for(const s of[-1,1]){const x=s*(2.6+i*.62),z=-12.6+i*1.5,h=[5.4,4.6,3.7,2.4,1.2][i];P('cyl',w2,.95,.24,.95,x,.2,z,g);P('cyl',w,.62,h,.62,x,h/2+.2,z,g);if(i<3){P('box',w2,.95,.2,.95,x,h+.3,z,g);P('box',br,.72,.1,.72,x,h+.12,z,g)}}}
  const hl=new THREE.Group();hl.position.set(0,3.5,-13);hl.scale.setScalar(.74);P('tor',ZG(0xffe0a0),4.4,4.4,1.5,0,0,0,hl);P('tor',br,3.7,3.7,1,0,0,0,hl);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const r=P('box',ZG(i%3?0xffe0a0:0xfff6e6),.09,i%3?.5:1,.09,Math.cos(a)*2.700,Math.sin(a)*2.700,0,hl);r.rotation.z=a+Math.PI/2}g.add(hl);g.userData.halo=hl;
  P('box',w,1.500,.12,2.4,0,.16,-3.6,g);for(const s of[-1,1]){P('box',ZG(0x7fd0c8),.05,.05,6,s*2.05,.16,-7,g)}}
 else if(kind==='armeria'){const a=ZM(0x55301c,.8),d=ZM(0x2e1810,.8),st=ZM(0x6a5a58,.4,.3),y=ZM(0xffc83d,.6);P('box',d,13,.08,9,0,.02,-8,g);
  for(let i=-2;i<=2;i++){P('box',i%2?a:d,2.5,5.2,.4,i*2.52,2.6,-12.6,g);P('box',st,.22,5.4,.6,i*2.52+1.26,2.7,-12.5,g)}P('box',st,13,.4,.8,0,5.3,-12.5,g);
  for(let i=0;i<22;i++)P('box',i%2?y:d,.6,.3,.1,-6.3+i*.6,4.75,-12.05,g).rotation.z=.5;
  for(const s of[-1,1]){for(let k=0;k<3;k++){P('box',st,2.3,.07,.12,s*3.300,1.3+k*1,-12.2,g);for(let j=0;j<3;j++){const x=s*3.300-.7+j*.7;P('box',d,.5,.16,.12,x,1.52+k,-12.1,g);P('box',st,.34,.07,.09,x+.36,1.56+k,-12.1,g);P('box',ZG([0xff9a2a,0x2a8a9a,0xffc83d][(j+k)%3]),.08,.05,.05,x-.1,1.56+k,-12,g)}}
   P('box',a,1.2,.9,1,s*4.2,.45,-9.4,g);P('box',y,1.24,.12,1.04,s*4.2,.6,-9.4,g);P('box',a,.9,.7,.8,s*4.4,.35,-7.9,g);P('box',ZG(0xffe0a0),1.5,.1,.3,s*1.700,5,-11.700,g)}}
 else if(kind==='patto'){const d=ZM(0x140a07,.9),e=ZM(0x2e1810,.8),v=ZG(0x6a7aff),w=ZG(0x8a2e5a);P('cyl6',d,13,.1,9.5,0,.04,-8,g);P('cyl6',e,9,.08,6.6,0,.12,-8,g);
  for(let i=0;i<7;i++){const a=(i-3)*.36,x=Math.sin(a)*7,z=-8-Math.cos(a)*5.4;P('cone',i%2?d:e,1.1,4.6-Math.abs(i-3)*.7,.9,x,2.2,z,g).rotation.z=-a*.35;if(i%2)P('box',w,.12,1.4,.08,x*.96,1.8,z+.5,g)}
  P('tor',v,3.4,3.4,1,0,3,-13,g);P('tor',w,2.700,2.700,.8,0,3,-13,g);P('oct',d,1.3,2.4,.6,0,3,-13,g);for(const s of[-1,1]){P('cyl6',e,.7,1.1,.7,s*3.300,.6,-7.400,g);P('oct',v,.4,.9,.4,s*3.300,1.6,-7.400,g)}}
 else{P('cyl',ZM(0x2e1810,.8),11,.05,5,0,.02,-7,g)}
 castAll(g,true);scene.add(g);btReg(g);g.visible=false;RGS.b[kind]=g;return g}
function rgRouteModel(k,g){if(k==='armeria'){const m=weaponModel('ventaglio',3),b=new THREE.Box3().setFromObject(m),s=b.getSize(new V3()),c=b.getCenter(new V3());m.position.sub(c);const w=new THREE.Group();w.add(m);w.scale.setScalar(1.05/Math.max(s.x,s.y,s.z));g.add(w)}
 else if(k==='mio'){/* il rover di una corsa persa: storto, spento, con una spia ciano */const a=ZM(0x6a5a58,.6,.2),b=ZM(0x2e1810,.8);P('box',b,1.1,.2,.5,0,-.42,.02,g).rotation.z=.12;P('box',a,.95,.26,.6,0,-.2,0,g).rotation.z=.12;P('box',a,.46,.2,.42,-.1,.04,0,g).rotation.z=-.1;P('box',b,.5,.08,.08,.34,.1,0,g).rotation.z=.5;P('box',b,.03,.5,.03,-.32,.3,0,g).rotation.z=-.35;P('box',ZG(0x00e5ff),.1,.1,.06,.36,-.14,.31,g)}
 else if(k==='santuario'){P('tor',ZG(0xffe0a0),1,1,1.4,0,0,0,g);P('oct',ZG(0xfff6e6),.3,.6,.3,0,0,0,g);for(const s of[-1,1])P('oct',ZG(0x7fd0c8),.12,.3,.12,s*.72,0,0,g)}
 else if(k==='sfida'){P('cyl',ZM(0xc07a3c,.4,.4),1,.2,1,0,0,0,g).rotation.x=Math.PI/2;P('cyl',ZG(0xfff6e6),.8,.22,.8,0,0,0,g).rotation.x=Math.PI/2;P('box',ZM(0x140a07,.8),.07,.36,.05,0,.14,.13,g);const h=P('box',ZG(0xff6a3d),.06,.28,.05,.1,-.04,.13,g);h.rotation.z=1.1;P('cyl',ZM(0xe8b060,.4,.4),.2,.16,.2,0,.58,0,g)}
 else if(k==='patto'){P('oct',ZM(0x140a07,.6),.8,1.1,.5,0,0,0,g);P('oct',ZG(0x6a7aff),.34,.6,.6,0,0,0,g);P('tor',ZG(0x8a2e5a),1.2,1.2,.8,0,0,0,g)}
 else{/* elmo spaccato di un caduto da cui salgono tre essenze */P('sph',ZM(0x6a5a58,.6,.2),.95,.62,.9,0,-.24,0,g);P('box',ZM(0x140a07,.8),.6,.12,.3,0,-.18,.34,g);P('cyl',ZM(0x2e1810,.8),1.2,.1,1.1,0,-.5,0,g);[[-.3,.2,.7],[.05,.42,1],[.34,.14,.6]].forEach(q=>{P('oct',ZG(0x6a7aff),.24*q[2],.5*q[2],.24*q[2],q[0],q[1],0,g);P('oct',ZG(0xfff6e6),.12*q[2],.26*q[2],.12*q[2],q[0],q[1]-.03,.09,g)})}}
function rgModel(o,g){if(o.k==='item'){const m=new THREE.Group();RGD[o.id](m);m.rotation.y=o.id==='paperella'||o.id==='barattolo'?Math.PI:0;g.add(m)}
 else if(o.k==='weapon'){const m=weaponModel(o.id,o.lvl),b=new THREE.Box3().setFromObject(m),s=b.getSize(new V3()),c=b.getCenter(new V3());m.position.sub(c);const w=new THREE.Group();w.add(m);w.scale.setScalar(1.12/Math.max(s.x,s.y,s.z));g.add(w)}
 else rgRouteModel(o.id,g);zMark(castAll(g))}
function rgStageOn(kind,list){rgStageOff();RGS.kind=kind;RGS.t=0;const b=rgBase(kind);b.visible=true;const n=list.length,dx=kind==='bivio'?(n>2?2.05:2.5):1.9;
 RGS.pools=RGS.pools||{};const pl=RGS.pools[kind]=RGS.pools[kind]||[];
 list.forEach((o,i)=>{const x=(i-(n-1)/2)*dx,z=kind==='bivio'?-8.200:-7.4+(n===3&&i===1?-.5:0);const key=kind==='bivio'?o.id:'';let p=pl.find(q=>!q.on&&q.key===key);if(!p){p=rgPed(x,z,kind,o.col);p.key=key;pl.push(p);scene.add(p.g);btReg(p.g)}
  p.on=1;p.g.visible=true;p.g.position.set(x,kind==='premio'?-2.2:0,z);p.col=o.col;p.rm.color.setHex(o.col);p.li.material.color.setHex(o.col).multiplyScalar(.5);p.u=0;p.gone=0;rgModel(o,p.it);RGS.ped.push(p)})}
function rgStageOff(){for(const k in RGS.b)RGS.b[k].visible=false;for(const p of RGS.ped){p.on=0;p.g.visible=false;p.li.visible=false;while(p.it.children.length)p.it.remove(p.it.children[0])}RGS.ped.length=0;RGS.kind=''}
function rgTick(dt){if(state!=='pick'||!RGS.ped.length)return;RGS.t+=dt;const t=RGS.t,b=RGS.b[RGS.kind];if(b&&b.userData.halo)b.userData.halo.rotation.z+=dt*.12;
 R.tx=0;R.x=damp(R.x,0,5,dt);
 RGS.ped.forEach((p,i)=>{const on=RG.sel===i;p.u=damp(p.u,on?1:0,9,dt);if(RGS.kind==='premio'){const k=E.outC(sat((t-.1-i*.12)/.5));p.g.position.y=-2.2*(1-k)}
  p.it.position.y=p.hy+Math.sin(t*1.8+i*1.3)*.07+p.u*.12;p.it.rotation.y+=dt*(.7+p.u*1.6);p.it.scale.setScalar(Math.max(.001,(RGS.kind==='bivio'?.95:.92)*(1+p.u*.28)*(p.gone?Math.max(.001,1-(p.gone+=dt*3)):1)));
  p.rm.color.setHex(p.col).multiplyScalar(on?1.25+.25*Math.sin(t*7):.6);const lo=p.u*.2;p.li.visible=lo>.01;p.li.material.opacity=lo;
  if(on&&SV.fx&&Math.random()<dt*16){const a=rnd(0,6.28);SG.add({x:p.g.position.x+Math.cos(a)*.6,y:rnd(.9,1.4),z:p.g.position.z+Math.sin(a)*.6,vx:0,vy:rnd(.7,1.4),vz:0,life:.7,s0:.07,s1:0,c:CC(p.col),k:.7,scroll:0})}});
 if(RGS.kind==='santuario'&&SV.fx&&Math.random()<dt*9)SG.add({x:rnd(-5,5),y:rnd(3,6),z:rnd(-12,-5),vx:rnd(-.2,.2),vy:-.5,vz:0,life:2.6,s0:.09,s1:.02,c:CC(Math.random()<.5?0xffe0a0:0xfff6e6),k:.7,scroll:0})}

/* o: {kind, k (riga piccola), t (titolo), list:[{k:'item'|'weapon'|'route',id,col,...}], ok(i), skip:{t,f}} */
function rgPick(o){if(run)run.ofr=1;RG.kind=o.kind;RG.list=o.list;RG.sel=o.one?0:-1;RG.ok=o.ok;RG.skip=o.skip||null;RG.busy=0;RG.o=o;state='pick';touching=false;dragId=null;clearTimeout(bannerTO);ui('banner').className='';
 rgStageOn(o.kind,o.list);R.g.visible=o.kind==='premio';camMode='pick';camK=o.kind==='premio'?4:30;show('pick');ui('hud').hidden=true;ui('pick').dataset.k=o.kind;rgPickDraw(true);SND.rg(o.kind==='santuario'?'bless':o.kind==='armeria'?'door':o.kind==='patto'?'pact':'show')}
/* oggetti gratuiti (7.0.0, richiesta utente, come in Isaac): sempre UNO solo, prendere o lasciare. La scelta fra due resta solo nel patto oscuro.
   Chi lo lascia lo smonta: qualche essenza (rgScrap) */
const rgScrap=()=>Math.max(5,Math.round(42*PL.coin*(1+.25*cycle)/5)*5);
function rgGift(o){o.ids=o.ids.slice(0,1);const one=true,sc=rgScrap(),f=x=>{if(x&&rgHas('doppio')&&x.id!=='doppio'){cxFlip(x.id,o.end);return}if(x)rgGive(x.id);o.end()};
 rgPick({kind:o.kind,k:o.k,t:o.t||$t('Prendi o lascia','Take it or leave it'),list:rgItems(o.ids),one,skip:{t:$t(`SMONTALO: +${sc} ESSENZE`,`SCRAP IT: +${sc} ESSENCE`,`DESMONTARLO: +${sc} DE ESENCIA`),f:()=>{SV.coins+=sc;SV.rc=(SV.rc||0)+sc;if(run)run.coins+=sc;f(null)}},ok:f})}
function rgCard(o,i){const on=RG.sel===i;let ic,nm,ds,ex='',rt='';
 if(o.k==='item'){const I=RGI[o.id];ic=I.ic;nm=rgT(I.n);ds=rgT(I.d);if(I.f==='c'||I.f==='p')ex+=`<em class="or ${I.f==='c'?'ce':'os'}">${I.f==='c'?$t('CELESTE','CELESTIAL'):$t('OSCURO','DARK')}</em>`;ex+=rfCard(o.id);for(const x of rgWith(o.id))ex+=`<em class="cmb">${$t('COMBO CON','COMBO WITH')} ${rgT(RGI[x.a===o.id?x.b:x.a].n).toUpperCase()}: ${rgT(x.d)}</em>`;if(I.a)ex+=`<em class="act">${$t('ATTIVO','ACTIVE')} · ${$t(`si ricarica con ${I.a} nemici`,`recharges with ${I.a} kills`,`se recarga con ${I.a} enemigos`)}</em>`+(run&&run.ac&&run.ac.id!==o.id?`<em class="rep">${$t('Sostituisce','Replaces')} ${rgT(RGI[run.ac.id].n)}</em>`:'');if(I.mh)ex+=`<em class="mh">${$t('PREZZO','PRICE')}: −${Math.round(I.mh*100)}% ${$t('vita massima','max health')}</em>`;if(on)ex+=`<i class="qt">${rgT(I.q)}</i>`}
 else if(o.k==='weapon'){const W=WEAPONS[o.id];nm=`${W.name}<u>Lv.${o.lvl}</u>`;ds=W.desc;const poor=SV.coins<o.pr;rt=`<span class="pr${poor?' no':''}"><i class="cn"></i>${NF(o.pr)}</span>`;const cw=wCur(),cl=(SV.weapons[cw]||{lvl:1}).lvl;if(on)ex=`<em class="rep">${$t(`${WEAPONS[cw].name} Lv.${cl} diventa ${W.name} Lv.${o.lvl}`,`${WEAPONS[cw].name} Lv.${cl} becomes ${W.name} Lv.${o.lvl}`,`${WEAPONS[cw].name} Lv.${cl} se convierte en ${W.name} Lv.${o.lvl}`)}</em>`}
 else{const Q=RGP[o.id];ic=Q.ic;nm=rgT(Q.n);ds=rgT(Q.d)}
 return `<button type="button" class="pkr${on?' on':''}${o.k==='item'&&RGI[o.id].f==='c'?' ce':o.k==='item'&&RGI[o.id].f==='p'?' os':''}" data-i="${i}" aria-pressed="${on}" style="--c:${rgHex(o.col)};--i:${i}"><span class="pic">${o.k==='weapon'?ICON[o.id]:rgIcon(ic)}</span><span class="ptx"><b>${nm}</b><span>${ds}</span>${ex}</span>${rt}</button>`}
function rgPickDraw(go){const o=RG.o,L=RG.list,s=RG.sel;ui('pkK').textContent=o.k;ui('pkT').textContent=o.t;ui('pkC').hidden=o.kind!=='armeria';ui('pkCn').textContent=NF(SV.coins);
 ui('pkL').innerHTML=L.map(rgCard).join('');ui('pkL').classList.toggle('go',!!go);const b=ui('pkB'),x=L[s];b.disabled=s<0;b.classList.toggle('off',s<0||x.k==='weapon'&&SV.coins<x.pr);
 b.innerHTML=s<0?$t('TOCCA PER SCEGLIERE','TAP TO CHOOSE'):x.k==='weapon'?(SV.coins<x.pr?$t(`MANCANO ${NF(x.pr-SV.coins)} ESSENZE`,`${NF(x.pr-SV.coins)} ESSENCE SHORT`,`FALTAN ${NF(x.pr-SV.coins)} DE ESENCIA`):$t('COMPRA','BUY')+' ▶'):x.k==='item'?(o.kind==='patto'?$t('FIRMA','SIGN'):$t('PRENDI','TAKE IT'))+' ▶':$t('VAI','GO')+' ▶';
 const k=ui('pkX');k.hidden=!RG.skip;if(RG.skip)k.textContent=RG.skip.t}
ui('pkL').addEventListener('click',e=>{const b=e.target.closest('.pkr');if(!b||state!=='pick'||RG.busy)return;audio();const i=+b.dataset.i;if(RG.sel===i){if(!RG.o.one)rgTake();return}RG.sel=i;SND.rg('sel');HAPT.play([6],1);const p=RGS.ped[i];if(p)fx.flash(p.g.position.x,1.8,p.g.position.z,p.col,1.4,.2);rgPickDraw()});
ui('pkB').addEventListener('click',()=>{audio();rgTake()});
ui('pkX').addEventListener('click',()=>{if(state!=='pick'||RG.busy||!RG.skip)return;audio();RG.busy=1;SND.tab();RG.skip.f()});
function rgTake(){if(state!=='pick'||RG.busy||RG.sel<0)return;const o=RG.list[RG.sel],p=RGS.ped[RG.sel];if(o.k==='weapon'&&SV.coins<o.pr){retrig(ui('pkB'),'no');SND.deny();return}
 RG.busy=1;if(p){p.gone=.01;const x=p.g.position.x,z=p.g.position.z;fx.spark(x,1.8,z,p.col,18,6,{scroll:0});fx.ring(x,1,z,p.col,1.6,.4);fx.flash(x,1.8,z,0xffffff,2,.2)}flashScreen(rgHex(o.col),.3,.35);SND.rg(o.k==='route'?'go':'take');HAPT.play([10,30,14],1);const f=RG.ok;setTimeout(()=>{if(state==='pick')f(o)},o.k==='route'?260:420)}

/* ---------- estrazioni ---------- */
const rgWeapon=()=>{const c=wCur();return c==='blaster'?null:c};
/* peso di chi completa una combinazione: con 1.35 la meta' delle corse non ne vedeva nessuna */
const RGCW=2.2,rgAff=(k,h)=>RGC.some(c=>c.a===k&&h.includes(c.b)||c.b===k&&h.includes(c.a))?RGCW:1;
/* bussola e lente servono solo con armi che sparano proiettili dritti: con le altre non si propongono */
const RGW={bussola:['ventaglio','aculei','gatling'],lente:['ventaglio','aculei','gatling']},rgFit=id=>!RGW[id]||!rgWeapon()||RGW[id].includes(rgWeapon());
/* ce = solo oggetti celestiali (santuario); se non bastano si completa con gli altri */
function rgDraw(n,not,ce){if(ce){const a=rgDrawF(n,not,'c');return a.length<n?a.concat(rgDrawF(n-a.length,(not||[]).concat(a))):a}return rgDrawF(n,not)}
function rgDrawF(n,not,ff){const have=(run.it||[]).concat(run.ac?run.ac.id:[]),pool=Object.keys(RGI).filter(id=>RGI[id].w>0&&(!ff||RGI[id].f===ff)&&plHere(id)&&rkOpen(id)&&rgFit(id)&&rsFit(id)&&!have.includes(id)&&!(not&&not.includes(id))&&!(id==='cuore'&&run.usH)),out=[];while(out.length<n&&pool.length){let s=0;for(const k of pool)s+=RGI[k].w*rgAff(k,have);let r=Math.random()*s,i=0;for(;i<pool.length-1;i++){const k=pool[i];r-=RGI[k].w*rgAff(k,have);if(r<0)break}out.push(pool.splice(i,1)[0])}return out}
const rgItems=ids=>ids.map(id=>({k:'item',id,col:RGI[id].col}));
/* prezzo di un'arma in armeria: cresce col valore dell'arma, col livello offerto e col giro */
function rgPrice(id,l){const W=WEAPONS[id],r=WORDER.filter(k=>k!=='blaster'&&rkOpen('w_'+k)).sort((a,b)=>WEAPONS[a].price-WEAPONS[b].price).indexOf(id);return Math.round((150+16*Math.max(0,r)+34*(l-1))*PL.coin*(1+.3*cycle)/5)*5}
function rgWeapons(ids){const cur=rgWeapon(),pool=(ids||[]).filter(k=>k!==cur&&WEAPONS[k]).slice(0,1);/* una sola arma: la compri o la lasci (7.0.0, richiesta utente) */
 const L=pool.map(id=>({k:'weapon',id,lvl:wLv(id),col:WEAPONS[id].col}));for(const o of L)o.pr=rgPrice(o.id,o.lvl);
 /* prima arma della corsa (3.12.1, richiesta utente: usciva quasi sempre il ventaglio, la meno cara): le armi proposte costano uguale e sono tutte alla portata,
    cosi' la scelta dipende solo dall'estrazione */
 if(!cur&&L.length){const m=Math.round(L.reduce((s,o)=>s+o.pr,0)/L.length/5)*5,p=Math.min(m,Math.max(10,Math.floor(SV.coins*.9/5)*5));for(const o of L)o.pr=p}return L}
/* mescolata uniforme (sort con Math.random favorisce chi sta gia' davanti) */
const rgMix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
/* armi che possono uscire: tutte quelle aperte (RKU w_* si sbloccano nella base), con la stessa probabilita' */
const rgArms=()=>rgMix(WORDER.filter(k=>k!=='blaster'&&rkOpen('w_'+k))).slice(0,4);

/* ---------- incontri lungo la strada (richiesta utente: nessuna scelta dopo Zarko, ma luoghi che capitano ogni tanto a meta' corsa) ----------
 rgPlan estrae a inizio giro quanti incontri ci sono (0-2), quando, se sono un arco solo o due affiancati, e cosa contengono: sta in run.pl, quindi
 chiudere e riaprire il gioco non cambia niente. I pesi guardano come stai messo (vita, arma, essenze, ultimo incontro). Per entrare si guida sotto
 l'arco, per ignorarlo si passa di fianco: le pause a meta' giro sono sempre una scelta del giocatore. */
function rgPlan(){if(!run)return;RG.ei=0;rgArcOff();if(run.pl&&run.pl.c===run.si)return;const kd=ptSt().k,rd=kd==='strada',fst=rd&&!run.st1,c=cycle,noW=!rgWeapon(),f=hp/maxHP(),last=run.lastEv||'';
 if(run.si%2===0)RX.feather=1;if(rd)run.st1=1;
 run.md=!(rd||kd==='agguato')||c===0||c>=RGN-1?'normale':Math.random()<.22?'calmo':Math.random()<.42?'duro':'normale';
 const w=id=>id==='mio'?0:(id===last?.35:1)*(id==='armeria'?(noW?3:.8+Math.min(.8,SV.coins/(900*PL.coin))):id==='santuario'?.8+1.4*rsLight():id==='patto'?(c===0||(run.mh||0)>=.5?0:.1+1.7*rsDark()):id==='sfida'?(c===0?.6:1):.6);
 let n=!rd?0:fst?1:Math.random()<.45?2:1;if(rd)RG.dry=n===0?1:0;const used=[],ev=[],sl=[.2,.46,.7].sort(()=>Math.random()-.5);
 const draw=()=>{const p=Object.keys(RGP).filter(k=>!used.includes(k));let s=0;for(const k of p)s+=w(k);let q=Math.random()*s;for(const k of p)if(w(k)>0&&(q-=w(k))<0){used.push(k);return k}const k=p[p.length-1];used.push(k);return k};
 const mk=id=>({id,v:id==='caduti'?Math.round(130*PL.coin*(1+.25*c)/5)*5:0,L:id==='armeria'?rgArms():id==='santuario'?rgDraw(5,null,1):id==='patto'?rxPactIds(2):id==='mio'?SV.cad.it.slice():null});
 for(let i=0;i<n;i++){const a=[];if(fst&&noW){used.push('armeria');a.push(mk('armeria'))}else a.push(mk(draw()));if(used.length<Object.keys(RGP).length&&Math.random()<(fst?.5:.4))a.push(mk(draw()));ev.push({t:sl[i]+rnd(-.03,.03),a:a.sort(()=>Math.random()-.5)})}
 /* rover caduto (4.1.0): la corsa persa su questo pianeta si ritrova alla prima strada della corsa dopo */if(rd&&!TUT.on&&SV.cad&&SV.cad.pl===SV.planet&&(!run.cd||run.cd===run.si+1)){run.cd=run.si+1;ev.push({t:.36,a:[mk('mio')]})}
 if(fst)ev[0].t=SV.planet===0?rnd(.38,.45):rnd(.6,.7);/* al primo giro servono le essenze per comprare. Pianeta 1: strada piu' lunga (fs) e arco prima, cosi' non cade negli ultimi 9 s, dove rgRoad lo salta */
 ev.sort((a,b)=>a.t-b.t);const g=fst?rnd(.2,.3):sl[2]+rnd(-.03,.03);run.pl={c:run.si,g,ev,fs:fst&&SV.planet===0?1:0};if(used.length)run.lastEv=used[used.length-1];run.pl.nu=Math.round(rint(13,17)*(run.asc?1.5:1))}
/* archi: gli stessi modelli di rgPed 'bivio', in pool per tipo di luogo */
const RGK=[];
function rgArcOff(){for(const a of RG.arc)rgArcFree(a);RG.arc.length=0}
function rgArcFree(a){a.p.on=0;a.p.g.visible=false}
function rgArc(d,x,wd){/* wd = arco monumentale largo quanto la strada (scala) */let p=RGK.find(q=>!q.on&&q.id===d.id);if(!p){p=rgPed(x,-62,'bivio',RGP[d.id].col);p.id=d.id;p.g.scale.setScalar(1);p.it.scale.setScalar(1.25);p.li.scale.set(1.5,1.7,1.5);p.li.position.y=1.3;p.li.material.color.setHex(RGP[d.id].col);p.li.material.opacity=.26;p.li.visible=true;rgModel({k:'route',id:d.id},p.it);RGK.push(p);scene.add(p.g);btReg(p.g)}
 p.on=1;p.g.visible=true;p.g.scale.setScalar(wd||1);p.g.position.set(x,0,-62);p.rm.color.setHex(RGP[d.id].col).multiplyScalar(1.1);RG.arc.push({p,x,z:-62,d,wd:wd||0})}
function rgRoad(dt){const P=run.pl;if(!P||TUT.on||PT.k!=='strada'&&!RG.arc.length||(PT.step>0||PT.sec&&PT.sec.on)&&!RG.arc.length)return;const e=P.ev[RG.ei];
 if(e&&!RG.arc.length&&phaseT>runLen*e.t){if(RX.sf||branchT>0||gate.visible&&gate.position.z<-20)e.t+=.02;else if(phaseT>runLen-9)RG.ei++;else{RG.ei++;const two=e.a.length>1,m=[-1.6,0,1.6][rint(0,2)];e.a.forEach((d,i)=>rgArc(d,two?(i?1.6:-1.6):m));RG.said=0;SND.rg('show')}}
 if(!RG.arc.length)return;let out=1;
 for(const a of RG.arc){const pz=a.z;a.z+=S*dt;a.p.g.position.z=a.z;const it=a.p.it;it.rotation.y+=dt*1.1;it.position.y=a.p.hy+Math.sin(T*2+a.x)*.08;
  for(const q of enemies)if(!q.dead&&!q.d.crate&&!q.d.boss&&!q.gnud&&q.z<-38&&q.z>a.z-1&&q.z<a.z+14&&Math.abs(q.x-a.x)<.8){q.gnud=1;q.x=q.bx=a.x+(a.x>0||a.x===0&&q.t%2<1?-1.6:1.6)}
  if(pz<0&&a.z>=0&&!dying&&(a.wd||Math.abs(R.x-a.x)<.82)){const d=a.d;rgArcOff();rgEnter(d);return}
  if(a.wd&&a.z>-13&&a.z<0&&Math.abs(R.tx)>1.7)ptHold(clamp(R.tx,-1.7,1.7));
  if(a.z<12)out=0}
 if(!RG.said&&RG.arc[0].z>-46){RG.said=1;const n=RG.arc.map(a=>rgT(RGP[a.d.id].n));toast(n.length>1?$t(`${n[0]} o ${n[1]}: scegli un arco`,`${n[0]} or ${n[1]}: pick an arch`,`${n[0]} o ${n[1]}: elige un arco`):$t(`${n[0]}: passa sotto l’arco per entrare`,`${n[0]}: drive under the arch to enter`,`${n[0]}: pasa bajo el arco para entrar`),'good')}
 if(out)rgArcOff()}
function rgEnter(d){const q=RGP[d.id];SND.rg('go');HAPT.play([10,30,14],1);flashScreen(rgHex(q.col),.35,.4);run.nEv=(run.nEv||0)+1;
 if(d.id==='caduti'){fx.ring(R.x,.06,0,q.col,3.4,.5);rkFallen();return}
 if(d.id==='mio'){rkMine(d);return}if(d.id==='sfida'){rxChallenge();return}if(d.id==='patto'){rxPact(d);return}rgPlace(d.id,d)}
/* ritorno sulla strada, nello stesso punto del giro */
function rgBack(){rgStageOff();R.g.visible=true;R.x=R.tx=0;S=0;spawnT=1;R.inv=Math.max(R.inv||0,1.2);PP.fade=1;camMode='game';camK=30;setTimeout(()=>{if(camMode==='game')camK=8},120);toWait('per ripartire','to restart');rgLook();barDirty=true}

/* voce di Zarko sulle combinazioni (rara): meglio una di cui hai gia' un pezzo */
function rgRumor(){const have=(run&&run.it||[]).concat(run&&run.ac?run.ac.id:[]),o=RGC.filter(c=>!rgCombo(c.a,c.b)&&plHere(c.a)&&plHere(c.b)),h=o.filter(c=>have.includes(c.a)||have.includes(c.b)),c=pick(h.length?h:o);if(!c)return '';const a=rgT(RGI[c.a].n),b=rgT(RGI[c.b].n);
 return pick([$t(`${a} e ${b} insieme... ho sentito dire che sono forti. Io non ho detto niente.`,`${a} and ${b} together... I’ve heard they’re strong. You didn’t hear it from me.`,`${a} y ${b} juntos... he oído que son buenísimos. Yo no he dicho nada.`),$t(`Un cliente aveva ${a} e ${b}. Non è più tornato a comprare: non gli serviva altro.`,`A customer had ${a} and ${b}. Never came back to shop: he needed nothing else.`,`Un cliente tenía ${a} y ${b}. No volvió a comprar: no le hacía falta nada más.`)])}
/* ---------- flusso ---------- */
/* dopo il boss (fase exit): 1 oggetto su 2 */
function rgReward(){RG.got=run.si;const ids=rgDraw(1);if(!ids.length)return;
 rgGift({kind:'premio',k:$t('BOTTINO DELL’ARENA','ARENA LOOT'),ids,end:()=>{rgStageOff();state='play';show(null);ui('hud').hidden=false;const z=ptNx()&&ptNx().k==='zarko';camMode=z?'shop':'game';camK=z?2.2:5;phaseT=Math.max(phaseT,1.2)}})}
/* luogo a meta' giro: d = incontro estratto da rgPlan (L = armi o oggetti gia' scelti) */
function rgPlace(id,d){clearWorld();PP.fade=1;const L0=d&&d.L;
 if(id==='armeria'){const L=rgWeapons(L0||rgArms());
  rgPick({kind:'armeria',k:$t('ARMERIA ABBANDONATA','ABANDONED ARMORY'),t:$t('Compra o lascia','Buy it or leave it'),list:L,one:1,skip:{t:$t('ESCI SENZA COMPRARE','LEAVE WITHOUT BUYING'),f:rgBack},ok:o=>{spendC(o.pr);shownCoins=SV.coins;SND.buy();rgStageOff();wTake(o.id,()=>{rgBack();beginCount()})}})}
 else{const m=maxHP(),g=Math.round(Math.min(m-hp,m*.4));hp=Math.min(m,hp+g);const N=1;let ids=(L0||rgDraw(N,null,1)).filter(k=>RGI[k]&&!rgHas(k)).slice(0,N);if(ids.length<N)ids=ids.concat(rgDraw(N-ids.length,ids,1));if(!ids.length){(d&&d.end||rgBack)();return}
  rgGift({kind:'santuario',k:g>0?$t(`SANTUARIO CELESTE · +${g} PV`,`CELESTIAL SHRINE · +${g} HP`,`SANTUARIO CELESTIAL · +${g} PV`):$t('SANTUARIO CELESTE · VITA PIENA','CELESTIAL SHRINE · FULL HEALTH'),t:d&&d.cl?$t('Nessuno ti è sfuggito: è tuo','No one got past you: it’s yours'):$t('Accetta una benedizione','Accept a blessing'),ids,end:d&&d.end||rgBack})}}
/* giro successivo */
function rgNext(){rgStageOff();clearWorld();R.g.visible=true;tS=0;ptEnter(run.si+1,'cut');S=0;PP.fade=1;camMode='game';camK=30;setTimeout(()=>{if(camMode==='game')camK=8},120);toWait('per ripartire','to restart');rgLook();barDirty=true}
/* fine: vittoria dopo il boss dell'Ascesa */
function rgWin(){cpWin();const nx=frNext();if(nx>=0){frGo(nx);return}/* si vola al pianeta dopo: la corsa continua */SV.wins=(SV.wins||0)+1;if(run.p0===0&&frLeg()===PLANETS.length-1)SV.rw[SV.worn]=1;/* corsa intera, da Robigo a Numen */
 gameOver('win');if(SV.planet===PLANETS.length-1)STO.fin=1}
/* catalogo della base: cio' che si puo' trovare in corsa (SV.fd = gia' trovati) */
function rgFound(w){const f=SV.fd||{};if(w>1)return Object.keys(RGI).filter(k=>!RGI[k].cz).length+(w===3?0:WORDER.length-1);let n=0;for(const k in f)if(w?k.startsWith('w_'):RGI[k]&&!RGI[k].cz)n++;return n}/* i premi del casino' hanno il loro conto a parte */
/* combinazioni scoperte; delle altre si vede il nome del pezzo gia' trovato, come indizio */
function rgCbCat(f){const d=SV.cbd||{},on=c=>d[c.a+'+'+c.b],nm=k=>f[k]?rgT(RGI[k].n):'???',L=RGC.slice().sort((a,b)=>(on(b)?1:0)-(on(a)?1:0));
 return `<p class="cth">${$t('COMBINAZIONI','COMBOS')} <em>${RGC.filter(on).length}/${RGC.length}</em></p><p class="mhint">${$t('Due oggetti giusti nella stessa corsa danno un effetto in più','The right two items in one run add an extra effect')}</p>`+
 L.map(c=>{const ok=on(c);return `<div class="wr px${ok?'':' lk'}" style="--ic:${rgHex(RGI[ok||f[c.a]||!f[c.b]?c.a:c.b].col)}"><span class="ic">${ok||f[c.a]?rgIcon(RGI[c.a].ic):f[c.b]?rgIcon(RGI[c.b].ic):ICON.star}</span><div><b>${ok?rgT(c.n):'???'}</b><small>${nm(c.a)} + ${nm(c.b)}${ok?': '+rgT(c.d):''}</small></div><span></span></div>`}).join('')}
function rgCatalog(){const f=SV.fd||{},row=(ic,c,n,d,ok,tg)=>`<div class="wr px${ok?'':' lk'}" style="--ic:${c}"><span class="ic">${ic}</span><div><b>${ok?n:'???'}</b><small>${ok?d:$t('Da trovare in corsa','To be found in a run')}</small></div><span class="ctg">${ok?tg:''}</span></div>`;
 return (SV.cz&&SV.cz.n?`<p class="mhint"><i class="sd"></i> ${$t(`Polvere di stelle: <b>${NF(SV.ds)}</b>. I premi del Casinò si portano in corsa uno alla volta.`,`Stardust: <b>${NF(SV.ds)}</b>. You can carry one Casino prize into each run.`,`Polvo de estrellas: <b>${NF(SV.ds)}</b>. Puedes llevar un premio del Casino en cada partida.`)}</p>`:'')+rfCatalog()+rgCbCat(f)+`<p class="cth">${$t('OGGETTI','ITEMS')} <em>${rgFound(0)}/${rgFound(3)}</em></p>`+Object.keys(RGI).map(k=>{const I=RGI[k];if(I.cz&&!SV.cp[k])return `<div class="wr px lk" style="--ic:${rgHex(I.col)}"><span class="ic">${rgIcon(I.ic)}</span><div><b>???</b><small>${$t('Si vince solo al Casinò di Zarko','Only won at Zarko’s Casino','Solo se gana en el Casino de Zarko')}</small></div><span class="ctg"></span></div>`;if(I.cz)return `<div class="wr px" style="--ic:${rgHex(I.col)}"><span class="ic">${rgIcon(I.ic)}</span><div><b>${rgT(I.n)}</b><small>${rgT(I.d)}</small></div><button type="button" class="ubt pfb${SV.pf===k?' on':''}" data-pf="${k}" aria-pressed="${SV.pf===k}">${SV.pf===k?$t('CON TE ✓','WITH YOU ✓','CONTIGO ✓'):$t('PORTA','CARRY','LLEVAR')}</button></div>`;return row(rgIcon(I.ic),rgHex(I.col),rgT(I.n),rgT(I.d),f[k],rfTag(k)+(I.pl==null?'':' · '+PLANETS[I.pl].name))}).join('')+
 `<p class="cth">${$t('ARMI','WEAPONS')} <em>${rgFound(1)}/${WORDER.length-1}</em></p>`+WORDER.filter(k=>k!=='blaster').map(k=>{const W=WEAPONS[k];return row(ICON[k],hex(W.col),W.name,W.desc,f['w_'+k],'')}).join('')}
/* elenco della corsa (fine partita, tendina) */
function rgBuild(cls){const L=(run&&run.it)||[],w=rgWeapon();const ac=rxAct();return ((run&&run.tf)||[]).map(f=>`<span class="bi tf" style="--c:${hex(RGF[f].c)}" title="${rgT(RGF[f].tn)}">${rgIcon(RGF[f].ic)}</span>`).concat(ac?[`<span class="bi" style="--c:${rgHex(RGI[ac.id].col)}" title="${rgT(RGI[ac.id].n)}">${rgIcon(RGI[ac.id].ic)}</span>`]:[]).concat(w?[`<span class="bi" style="--c:${rgHex(WEAPONS[w].col)}" title="${WEAPONS[w].name}">${ICON[w]}<small>Lv.${SV.weapons[w].lvl}</small></span>`]:[]).concat(L.map(id=>`<span class="bi" style="--c:${rgHex(RGI[id].col)}" title="${rgT(RGI[id].n)}">${rgIcon(RGI[id].ic)}</span>`)).join('')}
