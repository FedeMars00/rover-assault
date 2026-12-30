//@@DATA
/* percorso della corsa (3.0.0): tappe. ic = icona, h = indizio sul cartello del bivio */
const PTK={
 strada:{n:['Strada','Road'],h:['strada tranquilla','quiet road']},
 agguato:{n:['Imboscata','Ambush'],h:['troppo silenzio','too quiet']},
 passo:{n:['Passaggio','Passage'],h:['un passaggio stretto','a narrow passage']},
 caccia:{n:['Inseguimento','Chase'],h:['orme enormi','huge tracks']},
 mini:{n:['Guardiano','Guardian'],h:['fumo all’orizzonte','smoke on the horizon']},
 arena:{n:['Arena','Arena'],h:['mura in lontananza','walls in the distance']},
 boss:{n:['Boss','Boss'],h:['','']},zarko:{n:['Zarko','Zarko'],h:['','']},
 segreta:{n:['Zona segreta','Secret zone'],h:['','']},
 tempesta:{n:['Tempesta','Storm'],h:['il cielo si chiude','the sky closes in']}};
/* passaggi: due tipi adatti a ogni pianeta */
const PTPS={tunnel:['Galleria buia','Dark Tunnel'],ponte:['Ponte che crolla','Crumbling Bridge'],canyon:['Gola stretta','Narrow Gorge']};
//@@CODE
/* ================= PERCORSO: la corsa a tappe mescolate (3.0.0, richiesta utente) =================
 run.sg = tappe estratte a inizio corsa ({k tipo, z zona, n avanzamento 0..sN-1, alt = altra via del bivio, u = variante}), run.si = tappa attuale.
 `cycle` resta il livello di difficolta' 0..4, ricavato dall'avanzamento. Il mondo cambia zona MENTRE si guida (ptShift): i pezzi vecchi del bordo
 escono dietro la camera senza ripresentarsi, i nuovi entrano dalla nebbia. */
const PT={k:'strada',step:0,pre:0,lim:null,foe:0,fork:null,sec:null,amb:0,hB:.5,sB:1.4,dim:1,dimT:1,fN:0,fF:0,gx:null,obT:0,saved:0,lanes:[]};
const ptSt=()=>run&&run.sg?run.sg[run.si]:null,ptNx=()=>run&&run.sg?run.sg[run.si+1]:null,ptFinal=()=>!!(run&&run.sg&&run.si>=run.sg.length-1);
/* percentuale di strada fatta: 100 solo a corsa vinta */
function ptPct(r,win){if(!r||!r.sg)return 0;if(win)return 100;const s=r.sg[Math.min(r.si||0,r.sg.length-1)];let f=0;if(r===run&&s)f=phase==='run'?clamp(phaseT/Math.max(8,PT.k==='passo'?18:runLen),0,1):phase==='arena'?(arena&&arena.bd?.3+.7*(1-AR.bhp):.15):1;return Math.min(99,Math.round(100*(s.n+f*(s.k==='zarko'?0:1))/r.sN))}
const ptBest=i=>Math.max(SV.bp&&SV.bp[i]||0,SV.imp&&SV.imp[i]?100:Math.min(95,(SV.best[i]||0)*20));
/* 5.0.0 (richiesta utente): la corsa e' in TRE ATTI. Ogni atto = 2-3 tappe e uno scontro grosso: guardiano del pianeta (mini), inseguimento (caccia, va abbattuto per forza), boss del pianeta (una volta sola, chiude la corsa).
   Guardiano e inseguimento non escono piu' come tappe comuni ne' nei bivi. Su un pianeta gia' completato (SV.imp) la corsa e' ascesa (run.asc): tutti e tre gli scontri sono piu' forti. */
const ptBig=k=>k==='mini'||k==='caccia'||k==='boss';
function ptNew(){const pl=SV.planet,nov=!SV.tut||SV.tut<2&&!(SV.runs>2),q=nov?[2,2,2]:pick([[2,2,2],[3,2,2],[2,3,2],[2,2,3]]),L=[];['mini','caccia','boss'].forEach((b,j)=>{for(let i=0;i<q[j];i++)L.push(null);L.push(b)});const N=L.length,b1=q[0];run.asc=SV.imp&&SV.imp[pl]?1:0;
 const free=[];for(let i=0;i<N;i++)if(!L[i])free.push(i);const bag=['strada','strada','passo','tempesta','arena'],extra={strada:1.3,agguato:1.4,passo:.8,arena:.7,tempesta:.5};
 while(bag.length<free.length){const ks=Object.keys(extra);let s=0;const w=k=>extra[k]/(1+2*bag.filter(q=>q===k).length);for(const k of ks)s+=w(k);let r=Math.random()*s;for(const k of ks)if((r-=w(k))<0){bag.push(k);break}}
 /* la prima strada (con l'armeria) sempre prima del guardiano; mai due uguali di fila; la corsa non parte con un'arena o una tempesta */
 let best=null,bs=1e9;for(let t=0;t<80;t++){const b=bag.slice().sort(()=>Math.random()-.5),A=L.slice();free.forEach((i,j)=>A[i]=b[j]);let bad=0;for(let i=1;i<N;i++)if(A[i]===A[i-1])bad+=4;
  if(A.indexOf('strada')>b1)bad+=20;if(A[0]==='arena'||A[0]==='tempesta')bad+=6;if(nov&&A[0]!=='strada')bad+=30;if(A[N-2]==='arena')bad+=2;if(bad<bs){bs=bad;best=A;if(!bad)break}}
 const nz=WVAR[pl].length;let z=rint(0,nz-1),pz=null;const sg=best.map((k,n)=>{if(n>0&&!ptBig(k)&&Math.random()<.72||n===0){let q;do q=rint(0,nz-1);while(q===z&&n>0);z=q}const s={k,n,z};if(k==='passo'){const o=PTPL[pl].filter(q=>q!==pz);s.u=pick(o);pz=s.u}return s});
 if(!sg.some(s=>s.z>=4)){const s=pick(sg.slice(1));s.z=rint(4,nz-1)}
 /* bivi: 1-2, mai davanti a uno scontro grosso */
 const fk=[];for(let i=1;i<N;i++)if(!ptBig(sg[i].k)&&i>0&&(i>1||!nov))fk.push(i);fk.sort(()=>Math.random()-.5);for(const i of fk.slice(0,rint(1,2))){const s=sg[i],pr=sg[i-1].k,nx=(sg[i+1]||{}).k,o=['strada','tempesta','passo','arena','agguato'].filter(k=>k!==s.k&&k!==pr&&k!==nx);let q;do q=rint(0,nz-1);while(q===s.z);const k=pick(o);s.alt={k,z:q};if(k==='passo')s.alt.u=pick(PTPL[pl])}
 /* Zarko: 2-3 soste lontane tra loro, mai subito dopo la partenza ne' dopo il finale; la prima dopo che si e' raccolto qualcosa */
 const nZ=rint(2,3),at=[],can=[];for(let i=2;i<N;i++)can.push(i);can.sort(()=>Math.random()-.5);for(const i of can){if(at.length>=nZ)break;if(sg[i].alt||at.some(q=>Math.abs(q-i)<(nZ>2?2:3)))continue;at.push(i)}at.sort((a,b)=>b-a);for(const i of at)sg.splice(i,0,{k:'zarko',n:i,z:sg[i-1].z});
 run.sg=sg;run.sN=N;run.si=0;run.sx=Math.random()<.45?1:0;/* sx: in questa corsa c'e' un ingresso nascosto */
 if(run.sx){const st=[];sg.forEach((s,i)=>{if(s.k==='strada'&&i>0)st.push(s)});if(st.length)pick(st).sec=Math.random()<.5?-1:1}}
const PTPL=[['ponte','canyon'],['tunnel','ponte'],['tunnel','canyon'],['canyon','ponte'],['ponte','tunnel']];
/* ---------- entrata in una tappa ---------- */
function ptEnter(i,mode){const s=run.sg[i],first=mode==='first',pk=PT.k;if(first)RS.kl=RS.ps=0;else rsStage(pk);if(first){rgStageOff();ptWarm()}if(!first&&TUT.on){TUT.on=false;SV.tut=1;tutHint(-1)}dCyc=0;PT.om=null;PT.pz=0;PT.spT=.6;run.si=i;cycle=Math.min(4,Math.round(s.n/(run.sN-1)*4));PT.k=s.k;PT.step=0;PT.of=0;PT.t=0;PT.foe=0;PT.fork=null;PT.foeOut=0;PT.done=0;PT.lanes.length=0;
 if(i%2===0)R.nyet=1;if(first)RX.bh=0;/* ripresa: la tappa riparte da capo, il colpo preso prima non conta */else if(ptBig(pk)){run.clean=!RX.bh;RX.bh=0}if(SV.weapons.drone)SV.weapons.drone.lvl=Math.min(9,3+cycle);if(first||s.k!=='zarko')rgPlan();calcDiff();rgSync();
 phaseT=0;spawnT=first?.25:.8;earlyN=first?3:0;peakDone=true;gateDone=true;gateOn=false;gateWarn=false;branchT=0;arena=null;phase='run';groundTintGoal.setHex(0xffffff);if(first)walls.visible=false;
 const zn=WVAR[SV.planet][s.z];if(first||mode==='cut'){if(first||WV.src!==zn){ptWorld(s.z);worldApply(SV.planet);ptEnv(1)}}else if(WV.src!==zn)ptShift(s.z);
 if(s.k==='strada'){runLen=(run.pl.ev.length>1?28:23)+rnd(-2,2)+(run.pl.fs?5:0);gateDone=false;gateAt=run.pl.g;peakDone=Math.random()<.55;if(s.sec)PT.sec={t:rnd(.62,.76),sd:s.sec,on:0,z:0};else PT.sec=null}
 else if(s.k==='agguato'){runLen=15;spawnT=first?.2:.4;earlyN=5;SND.wave();ptSay($t('Imboscata','Ambush'),$t('Arrivano da ogni parte','They’re coming from everywhere'))}
 else if(s.k==='passo'){runLen=99;ptPassOn(s);ptSay(rgT(PTPS[s.u]),wvName())}
 else if(s.k==='caccia'||s.k==='mini'){runLen=99;PT.foeOut=1.1;PT.dimT=.72}
 else if(s.k==='tempesta')tmOn()
 else if(s.k==='segreta'){runLen=15;spawnT=.6;ptSay($t('Zona segreta','Secret zone'),$t('Raccogli le luci prima che scappino','Catch the lights before they flee'));SND.unlock()}
 else if(s.k==='arena'||s.k==='boss')phase='toArena';
 else if(s.k==='zarko'){runLen=0;phase='exit'}
 if(s.k==='strada'&&(first||mode==='cut'))ptSay(PL.name,wvName());
 if(run.md!=='normale'&&RGM[run.md]&&!TUT.on)setTimeout(()=>toast(run&&run.md==='duro'?$t('Tratto duro: nemici più forti, essenze +50%','Hard stretch: tougher enemies, essence +50%'):$t('Tratto calmo: nemici più deboli, essenze −15%','Calm stretch: weaker enemies, essence −15%'),run&&run.md==='duro'?'warn':'good'),1500);
 if(s.k==='boss'&&ptFinal()){const nx=frNext(),last=SV.planet===PLANETS.length-1,to=nx>=0?PLANETS[nx].name:PLANETS[SV.planet+1]&&PLANETS[SV.planet+1].name;setTimeout(()=>toast(last?$t('L’ultimo boss: battilo e la corsa è vinta','The last boss: beat it and the run is won','El último jefe: véncelo y ganas la partida'):$t(`Il boss del pianeta: battilo e si vola su ${to}`,`The planet boss: beat it and you fly to ${to}`,`El jefe del planeta: véncelo y volarás a ${to}`),'warn'),700)}
 if(first&&run.asc&&i===0)setTimeout(()=>toast($t('Corsa ascesa: i tre scontri sono più forti, e valgono di più','Ascended run: the three big fights are tougher, and worth more'),'warn'),2600);
 hud.sg=null;runCk()}
function ptSay(a,b){if(state==='play')banner(a,b,1);else run.bnT=[a,b]}
const ptGo=()=>ptEnter(run.si+1);
/* ---------- fine di una tappa di strada: bivio, segnali della prossima, cambio ---------- */
const ptBusy=()=>RX.sf||RG.arc.length||branchT>0||TUT.on||PT.sec&&PT.sec.on||!PT.done&&(PT.k==='caccia'||PT.k==='mini'||PT.k==='passo'||PT.k==='segreta'||PT.k==='tempesta')||PT.pz>0||evoQ.length>0;
/* tappe che mancano alla fine, Zarko escluso */
const ptLeft=()=>run&&run.sg?run.sg.slice(run.si+1).filter(s=>s.k!=='zarko').length:0;
function ptTick(dt){const s=ptSt(),nx=ptNx();if(!s)return;PT.t+=dt;
 ptObUpd(dt);if(PB.on&&PB.z>0&&phase==='run')tS=Math.max(tS,10+11*(1-pbSm(BNW1-34,BNW1-4,PB.z)));/* sul ramo si corre */if(PT.lim)ptHold(clamp(R.tx,PT.lim[0],PT.lim[1]))
 if(phase!=='run')return;
 if(s.k==='caccia'||s.k==='mini')ptFoeTick(dt,s);else if(s.k==='passo')ptPassTick(dt,s);else if(s.k==='segreta')ptSecTick(dt);else if(s.k==='tempesta')tmTick(dt);
 if(state!=='play'||phase!=='run'||run.sg[run.si]!==s)return;
 if(PT.sec&&!TUT.on)ptSecret(dt);
 if(state!=='play'||run.sg[run.si]!==s||!nx)return;
 if(PT.step===0&&!PT.of&&!ptBusy()&&runLen-phaseT<(nx.alt?10:7.5)&&ptNeed()){PT.of=1;runLen=phaseT+15;const arm=SV.coins>=10;rgArc({id:arm?'armeria':'santuario',v:0,L:arm?rgArms():null},0,2.5);RG.said=0;SND.rg('show')}
 if(PT.step===0&&!ptBusy()&&runLen-phaseT<(nx.alt?10:7.5)&&!(nx.alt&&gate.visible)){if(nx.alt){PT.step=1;ptForkOn(nx)}else{PT.step=2;runLen=Math.max(runLen,phaseT+7);ptPre(nx)}}
 if(PT.fork)ptForkTick(dt,nx);else if(PT.step===1){PT.step=2;runLen=phaseT+7;ptPre(nx)}
 if(PT.step===2&&phaseT>=runLen&&!ptBusy()){if(nx.k==='arena'||nx.k==='boss'){ptGo();return}
  if(nx.k==='zarko'){tS=5;if(!enemies.some(e=>!e.dead&&!e.d.crate&&e.z<3)&&!eshots.length){ptGo()}return}ptGo()}}
/* pianeta 1 (4.8.0, richiesta utente): al primo boss non si arriva mai col solo blaster senza aver avuto una scelta. Se non si e' vista nessuna schermata di scelta
   (run.ofr, da rgPick) e non si ha ne' un'arma ne' un oggetto, prima del boss un arco largo quanto la strada porta in armeria (santuario se mancano le essenze) */
const ptNeed=()=>SV.planet===0&&!run.ofr&&!rgWeapon()&&!(run.it||[]).length&&!run.sg.slice(0,run.si+1).some(s=>ptBig(s.k))&&(ptBig(run.sg[run.si+1].k)||run.sg[run.si+1].k==='zarko'&&ptBig((run.sg[run.si+2]||{}).k));
/* accompagna lo sterzo senza perdere il dito */
function ptHold(x){if(x===R.tx)return;if(dragId!=null)srx+=x-R.tx;R.tx=x}
/* spazio alla tappa dopo: niente nemici nuovi negli ultimi secondi */
const ptCalm=()=>RG.arc.length&&RG.arc[0].wd||PB.on&&PB.z<BNW1-24||PT.step===2&&runLen-phaseT<(ptNx()&&(ptNx().k==='zarko'||ptNx().k==='boss'||ptNx().k==='arena')?6:2.2)||PT.step===1;
/* la prossima tappa si annuncia: zona nuova che entra dalla nebbia, piu' un indizio */
function ptPre(nx){PT.om={k:nx.k,t:0,n:0};if(nx.k!=='zarko'&&WVAR[SV.planet][nx.z]!==WV.src)ptShift(nx.z);
 if(nx.k==='zarko')ptLamps(0xff7ac0);else if(nx.k==='arena'||nx.k==='boss')awOn(-76);
 if(ptBig(nx.k)){PT.dimT=.72;SND.ar('bossCall',0)}}
function ptOmen(dt){const o=PT.om;if(!o)return;o.t+=dt;if(o.t>7.5){PT.om=null;return}o.n-=dt;if(o.n>0)return;
 if(o.k==='caccia'){o.n=.34;o.sd=-(o.sd||1);const z=-34;for(const k of[0,1])fx.decal(o.sd*1.1+rnd(-.2,.2)+(k-.5)*.5,z-k*.5,.62,6);if(o.t>3){shake(.05);SND.bx('step',o.sd*3,-8)}fx.smoke(o.sd*7,.3,-14,PL.dust,1,.9)}
 else if(o.k==='mini'){o.n=.12;for(const sd of[-1,1])SG.add({x:sd*9+rnd(-.5,.5),y:rnd(0,1),z:-46,vx:rnd(-.3,.3),vy:rnd(5,8),vz:0,life:1.5,s0:.5,s1:1.6,c:CC(BOSS[SV.planet].lane[0]),k:.22,scroll:0})}
 else if(o.k==='boss'){o.n=.9;shake(.06);SND.ar('bossSlam0',0);for(let i=0;i<5;i++)fx.smoke(rnd(-4,4),.1,rnd(-20,-4),PL.dust,1,.6)}
 else if(o.k==='tempesta'){o.n=.05;const s=SV.planet%2?-1:1;SG.add({x:-s*rnd(6,12),y:rnd(.4,4),z:rnd(-34,-6),vx:s*rnd(12,20),vy:0,vz:4,life:.8,s0:.05,s1:.16,ease:E.bell,c:CC(TMP[SV.planet].c[0]),k:.6,scroll:0});if(Math.random()<.05)SND.whoosh(-s*4,'sciame')}
 else if(o.k==='agguato'){o.n=.5;SND.whoosh(rnd(-4,4),'sciame');FXG.add({x:rnd(-7,7),y:rnd(3,6),z:-30,vx:rnd(-9,9),vy:0,vz:12,life:.8,s0:.14,s1:.05,str:4,c:CC(0xff2a2a),scroll:0})}
 else o.n=.6}
/* ---------- mondo: cambio di zona senza stacchi ---------- */
function ptWorld(k){const i=SV.planet,v=WVAR[i][k];wvLast[i]=k;WV={...WV0,...v,g:{...WV0.g,...(v.g||{})},rnd:1,src:v}}
const BDO=[];/* bordi della zona precedente: non si ripetono piu', escono e si buttano */
/* una tela 256x256 come quella della strada, con la sua texture (stesso passo, stesso scorrimento: si legge con le coordinate di gtex) */
function zfCv(i){if(ZF.cv[i])return ZF.cv[i];const c=document.createElement('canvas');c.width=c.height=256;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return ZF.cv[i]={c,t,g:c.getContext('2d'),e:new THREE.Color()}}
const zfCopy=(q,src)=>{q.g.globalAlpha=1;q.g.drawImage(src,0,0);q.t.needsUpdate=true};
/* disegna il suolo della zona k su una tela a parte, senza toccare quello in uso */
function zfDraw(k,i){const q=zfCv(i),b=zfCv(3),W=WV,o=OPG.clone(),v=WVAR[SV.planet][k];b.g.drawImage(gc,0,0);WV={...WV0,...v,g:{...WV0.g,...(v.g||{})},rnd:1,src:v};drawGround();zfCopy(q,gc);q.e.copy(OPG);OPG.copy(o);WV=W;gc.getContext('2d').drawImage(b.c,0,0);gtex.needsUpdate=true;return q}
/* confine nuovo a quota z: da li' in poi il suolo della zona corrente (WV gia' cambiata), prima quello vecchio */
function ptGround(){if(ZF.fk){ZF.fk=0;return}/* arrivati da un bivio: il confine c'e' gia' */
 const q=zfCv(0),U=ZF.U;zfCopy(q,gc);U.uEn.value.copy(OPC);drawGround();U.uE1.value.copy(OPG);U.uE2.value.copy(OPG);OPC.copy(OPG);U.uZn.value=q.t;U.uZ1.value=U.uZ2.value=gtex;U.uZf.value.set(-100,0,0,1);ZF.on=1}
/* bivio: le due strade, da un po' dopo la punta, hanno gia' il suolo di dove portano */
function zfFork(op,z){const U=ZF.U;U.uZ1.value=zfCv(1).t;U.uZ2.value=zfCv(2).t;U.uE1.value.copy(zfCv(1).e);U.uE2.value.copy(zfCv(2).e);U.uZn.value=gtex;U.uEn.value.copy(OPC);U.uZf.value.set(z-15,0,0,1);ZF.on=1;ZF.fk=1}
/* preparazione del bivio, un pezzo per fotogramma mentre e' ancora nella nebbia: suolo di sinistra, suolo di destra, confine, luoghi agli imbocchi */
function pbJob(){const op=PT.fkop,j=PB.jb++;if(j<2)zfDraw(op[j].z,j+1);else if(j===2)zfFork(op,PB.z);else{pbMouth(op,PB.z);PB.jb=-1}}
/* scelta: la tela della strada diventa quella del ramo preso, la vecchia passa in zfCv(0) */
function zfPick(s){if(!ZF.fk)return;const q=zfCv(0),n=zfCv(s>0?2:1),U=ZF.U;zfCopy(q,gc);U.uZn.value=q.t;gc.getContext('2d').drawImage(n.c,0,0);gtex.needsUpdate=true;OPG.copy(n.e);OPC.copy(n.e);U.uZf.value.y=s}
function zfUpd(dz){if(!ZF.on)return;const v=ZF.U.uZf.value;v.x+=dz;if(v.x>18&&!PB.on)zfOff()}
function zfOff(){ZF.on=ZF.fk=0;ZF.U.uZf.value.set(0,0,0,0)}
function ptShift(k){for(const L of BD)BDO.push(L);BD.length=0;ptWorld(k);const zc=-100;buildBorder(PL);
 for(const L of BD)for(const o of L.it)if(o.z>zc)o.z-=170;
 for(const L of BDO)if(!L.old){L.old=1;for(let i=L.it.length-1;i>=0;i--)if(L.it[i].z<zc)ptDrop(L,i)}
 bdUpd(0);ptGround();ptEnv(0)}
function ptDrop(L,i){const n=L.it.length-1;L.it[i]=L.it[n];L.it.length=n;L.m.count=n}
function ptOldUpd(dz){for(let q=BDO.length-1;q>=0;q--){const L=BDO[q];for(let i=L.it.length-1;i>=0;i--)if((L.it[i].z+=dz)>18)ptDrop(L,i);
  if(!L.it.length){scene.remove(L.m);if(L.m.userData.fh&&L.m.dispose)L.m.dispose();BDO.splice(q,1);continue}bdMat(L)}}
function ptOldClear(){for(const L of BDO){scene.remove(L.m);if(L.m.userData.fh&&L.m.dispose)L.m.dispose()}BDO.length=0}
/* luci e nebbia: subito (now) o sfumando verso la zona nuova */
function ptWarm(){/* geometrie delle zone di questa corsa pronte prima di partire: nessuno scatto al cambio di zona */PT.dry=1;for(const s of run.sg)for(const z of[s.z,s.alt&&s.alt.z]){const v=z!=null&&WVAR[SV.planet][z];if(v&&v.ar)PTAR[v.ar]();if(v)edWarm(SV.planet,z)}PT.dry=0;awWarm(SV.planet);if(run.sg.some(s=>s.k==='mini'||s.alt&&s.alt.k==='mini'))guWarm(SV.planet);if(SV.planet===0)foWarm()}
function ptEnv(now){const dark=SV.planet>=3;PT.hB=(dark?.55:.62)*WV.hemi;PT.sB=(dark?1.4:1.6)*WV.sun;PT.fN=WV.fog[0];PT.fF=WV.fog[1];if(now){scene.fog.near=PT.fN;scene.fog.far=PT.fF;hemiBase=PT.hC=PT.hB;PT.sC=PT.sB;PT.dim=PT.dimT=1;ptOldClear();ptStripClear();zfOff()}}
function ptEnvTick(dt){if(PT.hC==null)return;PT.hC=damp(PT.hC,PT.hB,1.1,dt);PT.sC=damp(PT.sC,PT.sB,1.1,dt);PT.dim=damp(PT.dim,PT.dimT,2.2,dt);
 const F=scene.fog,dk=PT.dim<.6?.8:1;F.near=damp(F.near,PT.fN*dk,1.1,dt);F.far=damp(F.far,PT.fF*dk,1.1,dt);hemiBase=PT.hC*PT.dim;if(!SPK.k)sun.intensity=PT.sC*PT.dim;
 ptAmb(dt)}
/* particelle proprie delle aree nuove */
function ptAmb(dt){const a=WV.ar;if(!a||!SV.fx)return;PT.amb-=dt;if(PT.amb>0)return;
 if(a==='stelle'){PT.amb=rnd(.25,.7);const x=rnd(-26,26),z=rnd(-70,-30);SG.add({x,y:22,z,vx:-7,vy:-26,vz:0,life:.85,s0:.34,s1:.1,c:CC(0xf0e8ff),k:1.1,scroll:0});SG.add({x:x+.5,y:24,z,vx:-7,vy:-26,vz:0,life:.85,s0:.2,s1:.05,c:CC(0xb494ff),k:.8,scroll:0})}
 else if(a==='lumi'){PT.amb=.09;SG.add({x:rnd(-9,9),y:rnd(.3,2),z:rnd(-34,-2),vx:rnd(-.4,.4),vy:rnd(.2,.7),vz:0,life:1.8,s0:.02,s1:.13,ease:E.bell,c:CC(Math.random()<.6?0xd8ff3c:0x8ad62a),k:.8,scroll:1})}
 else if(a==='cenere'){PT.amb=.05;FXD.add({x:rnd(-9,9),y:rnd(4,8),z:rnd(-30,0),vx:rnd(-.6,.6),vy:rnd(-1.6,-.8),vz:0,life:2.6,s0:.06,s1:.0001,ease:E.late,vr:3,c:CC(Math.random()<.2?0xff6a00:0x7a7a7a),scroll:1})}
 else if(a==='aurora'){PT.amb=.4;const x=rnd(-8,8);SG.add({x,y:rnd(8,13),z:rnd(-50,-22),vx:rnd(-.6,.6),vy:0,vz:0,life:2.6,s0:.6,s1:3.2,ease:E.bell,c:CC(pick([0x9ff3ff,0x7a5cff,0xff6ec7])),k:.22,scroll:0})}
 else if(a==='fond'){/* polvere che scende dai ponti di roccia */PT.amb=.12;FXD.add({x:rnd(-6,6),y:rnd(8,11),z:rnd(-36,-3),vx:rnd(-.2,.2),vy:rnd(-3,-1.6),vz:0,life:2.2,s0:.09,s1:.0001,ease:E.late,vr:3,c:CC(0x9e6236),scroll:1})}
 else if(a==='orlo'){PT.amb=.16;SG.add({x:rnd(6,18),y:.3,z:rnd(-44,-6),vx:rnd(-.4,.4),vy:rnd(2,5),vz:0,g:3,life:1.1,s0:.16,s1:0,c:CC(0xff6a00),k:1,scroll:1})}
 else PT.amb=1}
/* ---------- strisce di scenografia: passano una volta e si spengono ---------- */
const PTSM=new Map(),ptGm=pl=>pl===1?NVB.gm:pl===2?VRB.gm:pl===3?PYB.gm:pl===4?UMB.gm:(PT.gm0||(PT.gm0=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true})));
function ptStrip(key,build,its,tag){const geo=fhGeometry('pt_'+key,build),need=its.length;let e=PTSM.get(key);
 if(!e||e.cap<need){if(e)for(const m of e.m){scene.remove(m);m.dispose()}const cap=Math.max(need,8);e={cap,m:[],on:0,it:[],tag:''};for(const [g,m] of[[geo,FHB.mat],[geo.userData.glow,ptGm(SV.planet)]]){if(!g)continue;const im=new THREE.InstancedMesh(g,m,cap);im.frustumCulled=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.visible=false;scene.add(im);e.m.push(im)}PTSM.set(key,e)}
 e.it=its;e.on=1;e.tag=tag||'';for(const m of e.m){m.visible=true;m.count=need}ptStripMat(e);return e}
function ptStripMat(e){const L=e.it;for(let i=0;i<L.length;i++){const o=L[i];dummy.position.set(o.x||0,o.y||0,o.z);dummy.rotation.set(o.rx||0,o.ry||0,o.rz||0);const s=o.s||1;dummy.scale.set(s*(o.sx||1),s*(o.sy||1),s);dummy.updateMatrix();for(const m of e.m)m.setMatrixAt(i,dummy.matrix)}for(const m of e.m)m.instanceMatrix.needsUpdate=true}
function ptStripUpd(dz){for(const e of PTSM.values()){if(!e.on)continue;const L=e.it;for(let i=L.length-1;i>=0;i--)if((L[i].z+=dz)>(L[i].end||20)){L[i]=L[L.length-1];L.length--}
  if(!L.length){e.on=0;for(const m of e.m)m.visible=false;continue}for(const m of e.m)m.count=L.length;if(dz||e.fresh)ptStripMat(e)}}
function ptStripClear(){for(const e of PTSM.values()){e.on=0;e.it.length=0;for(const m of e.m)m.visible=false}PT.gap=null;PT.lim=null;PT.fork=null;ptObClear()}
/* un modello di Blender (o una geometria propria su Augura) usato come striscia: passa una volta e si spegne */
function ptWm(key,n,its){const P=Array.isArray(n)?n:edParts(n).map(q=>[q[0],q[1]]);let e=PTSM.get(key);if(!e||e.cap<its.length){if(e)for(const m of e.m){scene.remove(m);m.dispose()}const cap=Math.max(its.length,2);e={cap,m:[],on:0,it:[],tag:''};for(const [g,mt] of P){const im=new THREE.InstancedMesh(g,mt,cap);im.frustumCulled=false;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.visible=false;scene.add(im);e.m.push(im);if(!Array.isArray(n)&&WMD[n]&&g===wmGeo(n).userData.mov)e.mv=im}PTSM.set(key,e)}
 e.it=its;e.on=1;if(e.mv)e.mv.position.y=0;for(const m of e.m){m.visible=true;m.count=its.length}ptStripMat(e);return e}
/* lampioni rosa di Zarko (8.16.0: i pali rossi prima delle arene non ci sono piu', al loro posto il bordo dell'arena comincia da lontano, vedi awOn) */
function ptLamps(col){const pl=SV.planet,L=[];for(let i=0;i<12;i++)L.push({x:(i%2?1:-1)*4.75,z:-72-(i>>1)*7,ry:i%2?Math.PI:0});
 ptStrip('lampz'+pl,a=>{const {CY,S}=fhTools(5);S(a,0x55301c,[0,0,0],[0,3,0],.16,'cyl6');S(a,0x55301c,[0,3,0],[1,3.3,0],.12,'cyl6');a.G=1;a('sph',PT_ZL[pl],1,2.85,0,.62,.74,.62);a.G=0;CY(a,0x2e1810,1,3.25,0,.5,.12);CY(a,0x2e1810,1,2.45,0,.4,.1)},L)}
const PT_ZL=[0xff6ec7,0xff6ec7,0xff3cac,0xff3c8a,0xff7ae0];
/* roccia chiara, scura, luce: colori presenti nella tavolozza del pianeta */
const PT_RK=[[0x8a3a1a,0x3a1a10,0xffb000],[0x6a8ab0,0x1f4a8a,0x9ff3ff],[0x4a6a30,0x2a3a20,0xd8ff3c],[0x4a3a3a,0x200606,0xff6a00],[0x4a35a0,0x140c30,0xb494ff]];
/* ---------- ostacoli in fila: buche, sbarre, massi, lame, lastre, rovi, stelle ---------- */
const PTO=[],PTOM={};
const PTOB={
 pit(a){const {B}=fhTools(3),k=0x000000;B(a,k,0,.03,0,1.5,.02,3.2);a.G=1;B(a,0xff2a2a,0,.05,1.62,1.6,.05,.1);B(a,0xff2a2a,0,.05,-1.62,1.6,.05,.1);for(const s of[-1,1])B(a,0xff2a2a,s*.78,.05,0,.08,.05,3.2);a.G=0;for(const [x,z,r] of[[-.6,1.4,.4],[.5,1.45,-.5],[-.5,-1.3,.7],[.62,-.2,.3]])B(a,0x3a1a10,x,.1,z,.5,.14,.34,.2,r,.3)},
 barr(a){/* 7.8.0: denti di roccia di traverso (prima era una sbarra di ferro): stessa larghezza e altezza */const {B}=fhTools(3);for(const [x,h,w,c] of[[-.6,1.2,.42,0x4a3a3a],[-.26,.85,.44,0x5e4a4c],[.08,1.3,.48,0x4a3a3a],[.42,.95,.42,0x5e4a4c],[.68,1.15,.36,0x4a3a3a]])a('cone',c,x,h/2,0,w,h,.42,0,x*9,x*.12);a('dode',0x2a1a17,0,.1,.05,1.6,.36,.6);a.G=1;B(a,0xff2a2a,0,.05,.34,1.5,.05,.1);B(a,0xff2a2a,0,.05,-.34,1.5,.05,.08);a.G=0},
 rock(a){a('dode',0x4a3a3a,0,.55,0,1.5,1.3,1.4,.4,.3,.2);a('dode',0x2a1a17,.45,.3,.4,.8,.7,.8,.2,1,0);a('dode',0x4a3a3a,-.5,.25,.35,.7,.6,.7);a.G=1;a('tor',0xff2a2a,0,.06,0,2,2,1.2,Math.PI/2);a.G=0},
 lastra(a){a('cyl6',0x3f7ae0,0,1.2,0,1.5,2.6,.5);a('cyl6',0xdff6ff,.1,1.5,.1,1.05,2.4,.42);a('cone',0x9ff3ff,-.4,2.7,0,.5,1.1,.4);a('cone',0xdff6ff,.3,2.9,0,.45,1.3,.35);a.G=1;a('box',0xff2a2a,0,.05,.4,1.5,.05,.1);a.G=0}};
/* ostacoli delle creature che inseguono (collisione esatta: px, w = mezza larghezza, hz = mezza lunghezza) */
PTOB.uovo=a=>{const {B}=fhTools(5);a('sph',0xff3cac,0,.62,0,1,1.24,1);a('sph',0x5a1040,0,.2,0,1.12,.5,1.12);for(let i=0;i<5;i++)a('oct',0x5a1040,Math.cos(i*1.26)*.44,.7+(i%2)*.24,Math.sin(i*1.26)*.44,.2,.26,.2);a.G=1;for(let i=0;i<4;i++)a('oct',0xd8ff3c,Math.cos(i*1.57+.6)*.42,.56+(i%2)*.4,Math.sin(i*1.57+.6)*.42,.17,.2,.17);for(const s of[-1,1]){B(a,0xff2a2a,s*.5,.05,0,.06,.04,1);B(a,0xff2a2a,0,.05,s*.5,1,.04,.06)}a.G=0};
PTOB.lava=a=>{const {B,rr}=fhTools(8);B(a,0x2a1a1a,0,.03,0,1.2,.04,4);a.G=1;B(a,0xff6a00,0,.055,0,.92,.04,4);for(let i=0;i<4;i++)B(a,i%2?0xffb000:0xfff07a,(rr()-.5)*.4,.08,-1.5+i*1,.26+rr()*.24,.03,.8,0,rr()-.5,0);for(const s of[-1,1])B(a,0xff2a2a,s*.6,.06,0,.07,.04,4);a.G=0;for(let i=0;i<5;i++)a('dode',i%2?0x2a1a1a:0x4a3a3a,(i%2?1:-1)*(.5+rr()*.08),.08,-1.7+i*.85,.3,.24,.4,rr(),rr()*3,0)};
PTOB.marea=a=>{const {B}=fhTools(8),pf=(P,w)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p=>new THREE.Vector2(p[0],p[1]))),{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);return g};/* profilo di onda che si arriccia verso il rover (z, y) */
 a(pf([[-.9,0],[-.62,.75],[-.3,1.35],[.12,1.72],[.5,1.66],[.62,1.36],[.4,1.44],[.16,1.24],[.1,.8],[.34,0]],1.6),0x7a3ac8,0,0,0,1,1,1);a(pf([[.1,.8],[.34,0],[.44,0],[.2,.82]],1.6),0x2a1a3a,0,0,0,1,1,1);
 a.G=1;a(pf([[-.1,1.55],[.12,1.74],[.52,1.68],[.66,1.32],[.68,1.56],[.46,1.8],[.05,1.8]],1.6),0xd8fff0,0,0,0,1,1,1);for(let i=0;i<7;i++){const x=-.68+i*.227,h=.3+(i*5%7)*.09;a('cone',i%3?0xd8fff0:0x6ae0c0,x,1.78+h*.3,.3,.3,h,.34,.5,0,(i%2-.5)*.4);a('cone',i%2?0x6ae0c0:0xd8fff0,x+.08,1.24-(i*3%5)*.05,.62,.16,.34,.14,Math.PI-.2,0,0)}for(let i=0;i<3;i++)B(a,0xb07ae0,-.5+i*.5,.62+(i%2)*.3,.24,.34,.05,.06,0,0,.2);B(a,0x6ae0c0,0,.1,.46,1.6,.16,.16);for(const s of[-1,1])B(a,0xff2a2a,0,.04,s*.45+.2,1.4,.04,.07);a.G=0};
/* 4.12.0, Deriva: pezzi delle sue velature che la corrente spinge avanti (prima erano massi con un cerchio rosso) */
PTOB.relitto=a=>{const {B,S,rr}=fhTools(23);for(const s of[-1,1]){S(a,0xcac4ee,[s*.74,.15,0],[s*.7,1.75,-.1],.09);S(a,0x7f78b4,[-.74,s>0?.2:1.72,0],[.74,s>0?.28:1.6,0],.08)}S(a,0x7f78b4,[0,.1,-.05],[.05,2.15,-.1],.1);S(a,0x7f78b4,[-.72,.98,0],[.72,.92,0],.06);
 a.G=1;for(let i=0;i<4;i++)for(let j=0;j<3;j++){if(i===3&&j===2||i===0&&j===0)continue;const l=(i*5+j*3)%7;B(a,l<1?0xe9e5ff:l<3?0x6a5fc0:0x37316e,-.54+i*.36,.45+j*.48,.02+rr()*.05,.31,.41,.05,rr()*.2-.1,rr()*.3-.15,rr()*.1-.05)}B(a,0x37316e,.86,1.9,.1,.34,.3,.05,.3,.4,.7);B(a,0xff2a2a,0,.05,.45,1.5,.05,.1);a.G=0;
 for(const [x,y,l,r] of[[-.62,1.9,.7,.5],[.5,1.95,.55,-.7],[.86,1.1,.5,1.2]])B(a,0x7f78b4,x,y,-.02,.05,l,.05,0,0,r);S(a,0x18152e,[-.6,.3,.05],[-.95,-.25,.25],.07);S(a,0x18152e,[.55,.2,.05],[.7,-.3,.3],.06)};
PTOB.rovo=a=>{/* 4.11.0: un'onda della carne di Dilago, con le bolle in cima (prima era una staccionata di rovi) */const I=GEO.dlI||(GEO.dlI=new THREE.IcosahedronGeometry(.5,1)),{rr}=fhTools(9);for(const [x,y,z,w,h,d,c] of[[0,.55,0,1.5,1.5,1.05,DLC.a],[-.48,.42,.2,.85,1.15,.85,DLC.b],[.46,.4,.16,.9,1.05,.85,DLC.c],[.08,.98,.14,.8,.85,.75,DLC.b],[-.1,.22,.42,1.45,.55,.8,DLC.c],[.3,1.2,.02,.45,.5,.42,DLC.a]])a(I,c,x,y,z,w,h,d,rr(),rr()*3,rr());
 a.G=1;for(const [x,y,z,s,c] of[[-.42,1.02,.32,.34,0xd8ff3c],[.02,1.42,.24,.42,0xd8ff3c],[.52,.94,.32,.3,0xff3cac],[-.12,.72,.62,.26,0xff3cac],[.34,.5,.68,.22,0x8ad62a],[-.56,.42,.6,.2,0x8ad62a]])a(I,c,x,y,z,s,s,s);a('box',0xff2a2a,0,.05,.78,1.5,.05,.1);a.G=0};
function ptObMesh(k){let e=PTOM[k];if(e)return e;if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);const geo=fhGeometry('po_'+k,PTOB[k]);if(!PT.gmO)PT.gmO=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false});e=PTOM[k]=[[geo,k==='rovo'?dlVM():k==='relitto'?MC.dvV||(MC.dvV=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.8,opacity:.25})):FHB.mat],[geo.userData.glow,k==='relitto'?MC.dvG||(MC.dvG=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,opacity:.25})):PT.gmO]].filter(q=>q[0]).map(([g,m])=>{const im=new THREE.InstancedMesh(g,m,40);im.frustumCulled=false;im.count=0;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(im);return im});return e}
/* v = velocita' propria (oltre al suolo), d = danno, hp>0 = ferma i colpi e si rompe */
function ptOb(k,x,z,o){PTO.push(Object.assign({k,x,z,v:0,d:16,w:.78,hp:0,t:0,rot:0,up:1},o||{}));ptObMesh(k)}
/* fila con corsie libere */
function ptRow(k,z,safe,o){for(let i=0;i<5;i++)if(!safe.includes(i)&&(!PT.lim||LANES[i]>=PT.lim[0]-.4&&LANES[i]<=PT.lim[1]+.4))ptOb(k,LANES[i],z,o)}
function ptObUpd(dt){if(!PTO.length){if(PT.obN){PT.obN=0;for(const k in PTOM)for(const m of PTOM[k])m.count=0}return}PT.obN=1;for(const k in PTOM)PTOM[k].n=0;
 for(let i=PTO.length-1;i>=0;i--){const o=PTO[i],pz=o.z;o.t+=dt;o.z+=(S+o.v)*dt;
  if(o.hp>0)for(const s of shots){if(s.z<o.z+.6&&s.z>o.z-1.2&&Math.abs(s.x-o.x)<.85&&s.vz<0&&!s.fn){s.life=0;o.hp-=s.dmg||1;fx.spark(o.x+rnd(-.4,.4),rnd(.6,2),o.z+.5,0xdff6ff,2,4);if(o.hp<=0){fx.debris(o.x,1.2,o.z,o.k==='uovo'?[0xff3cac,0x5a1040,0xd8ff3c]:[0xdff6ff,0x9fd0f0,0x3f7ae0],10,4,.2);SND.bx('crystalBreak',o.x,o.z);o.z=99;break}}}
  if(o.sp)o.rot+=dt*o.sp;if(o.k==='lama'||o.k==='vetro'||o.k==='rovo'||o.k==='relitto')obTick(o,dt);
  if(o.px){/* scafo contro forma vera, per tutta la lunghezza */if(o.tk>0)o.tk-=dt;if(!dying&&!(o.tk>0)&&o.z<50&&o.z+o.hz>-RVZ&&pz-o.hz<RVZ&&Math.abs(R.x-o.x)<o.w+RVX){RX.hk=0;hurt(o.d,true);shake(.16);
    if(o.tick){for(const q of PTO)if(q.tick)q.tk=o.tick;fx.spark(R.x,.2,0,0xffb000,8,5)}else if(o.k==='marea'){o.tk=9;for(let k=0;k<3;k++)fx.spark(R.x,.6,0,0x6ae0c0,6,6)}else{fx.debris(o.x,.8,0,BOSS[SV.planet].deb,10,5,.18);o.z=99}}}
  else if(pz<-.0&&o.z>=0&&o.z<50&&!dying&&Math.abs(R.x-o.x)<o.w){RX.hk=0;hurt(o.d,true);if(o.k!=='pit'){fx.debris(o.x,.8,0,BOSS[SV.planet].deb,10,5,.18);o.z=99}else{R.hop=1;fx.smoke(R.x,.1,0,PL.dust,5,.6)}shake(.2)}
  if(o.z>9){PTO[i]=PTO[PTO.length-1];PTO.length--;continue}}
 for(const o of PTO){const M=PTOM[o.k],n=M.n;if(n>=40)continue;M.n=n+1;const g=Math.min(1,o.t*4);dummy.position.set(o.x,o.k==='pit'||o.k==='lava'?0:o.k==='lama'?.62-1.7*(1-E.outB(Math.min(1,o.t/.22))):o.k==='vetro'?-2.8*(1-E.outB(Math.min(1,o.t/.3))):o.k==='relitto'?.22+.16*Math.sin(o.t*4+o.x*2)-2.6*(1-E.outB(Math.min(1,o.t/.35))):o.k==='rovo'?-1.9*(1-E.outB(Math.min(1,o.t/.32))):o.k==='onda'?-3.6*(1-E.outC(Math.min(1,o.t/.75))):(g-1)*1.6+(o.hop?Math.abs(Math.sin(o.t*5))*.3:o.bob!=null?Math.sin(o.t*7+o.bob*1.7)*.3:0),o.z);o.k==='lama'?dummy.rotation.set(0,.24*Math.sin(o.t*4+o.x*2),-o.rot):o.k==='vetro'?dummy.rotation.set(-.1+.05*Math.sin(o.t*5+o.x),.14*Math.sin(o.t*2.6+o.x*2),.05*Math.sin(o.t*4+o.x*3)):dummy.rotation.set(o.rot,0,0);if(o.k==='relitto'){dummy.rotation.set(-.2+.22*Math.sin(o.t*2.7+o.x),.5*Math.sin(o.t*1.9+o.x*2),.3*Math.sin(o.t*2.3+o.x*3));dummy.scale.setScalar(1)}else if(o.k==='rovo'){const w=Math.sin(o.t*9+o.x*2);dummy.scale.set(1-.05*w,1+.13*w,1+.16*w);dummy.rotation.set(.14*w,0,.05*Math.sin(o.t*6+o.x))}else dummy.scale.setScalar(o.s||1);dummy.updateMatrix();for(const m of M)m.setMatrixAt(n,dummy.matrix);if(o.k==='onda'||o.k==='lama')obX(o)}
 for(const k in PTOM)for(const m of PTOM[k]){m.count=PTOM[k].n;m.instanceMatrix.needsUpdate=true}}
function ptObClear(){PTO.length=0;for(const k in PTOM)for(const m of PTOM[k])m.count=0}
/* corsie libere concatenate: la prossima e' sempre raggiungibile da quella di prima */
function ptSafe(st,n,lo,hi){st.l=clamp((st.l==null?2:st.l)+pick(st.far?[-2,-1,1,2]:[-1,-1,1,1,0]),lo,hi);const s=[st.l];while(s.length<n){const q=clamp(st.l+pick([-1,1]),lo,hi);if(!s.includes(q))s.push(q);else if(hi-lo<n)break;else s.push(rint(lo,hi))}return s}
/* ---------- passaggi speciali ---------- */
const PTSEG=10;
function ptPassOn(s){const pl=SV.planet,rk=PT_RK[pl],n=12,z0=-84,its=[];for(let i=0;i<n;i++)its.push({x:0,z:z0-i*PTSEG-PTSEG/2,end:26});
 PT.pass={z:z0,len:n*PTSEG,off:13,st:{l:2},in:0,hz:1.5};PT.gap={z:z0+2,len:n*PTSEG+4};for(const L of BD)for(const o of L.it)o.hid=ptHid(o.z)?1:0;for(const L of BDO)for(let i=L.it.length-1;i>=0;i--)if(ptHid(L.it[i].z))ptDrop(L,i);
 const {B,S,rr}=fhTools(17+pl);
 if(pl===4)ptStrip('onde',a=>{/* 7.3.0: su Augura il mare si apre: due pareti d'acqua con la cresta che si arriccia sopra la strada (profilo x, y, colore; la schiuma e' luminosa) */
  const Y=[[4.15,-.1,0x1a1040],[4.7,.7,0x20124e],[5.3,2.6,0x2c1a70],[5.6,5,0x3a2690],[5.3,7.2,0x5a40b8],[4.5,8.8,0x8a68ec],[3.5,9.4,0xf0e8ff],[2.9,8.9,0xf0e8ff],[4.6,9.9,0x8a68ec],[7,8.6,0x3a2690],[11,3,0x20124e],[14,-.4,0x1a1040]],M=8;
  for(const q of[-1,1])for(const gl of[0,1]){const V=[],C=[],c=new THREE.Color(),pt=(i,k)=>{const w=i>1&&i<11?.22*Math.sin(k/M*6.283+i*.7+q):0;return[q*(Y[i][0]+w),Y[i][1]+(i>4&&i<10?.3*Math.sin(k/M*6.283*2+q):0),-5+k/M*10]};
   for(let i=0;i<Y.length-1;i++){if((i<8?1:0)!==gl)continue;for(let k=0;k<M;k++){const A=pt(i,k),B=pt(i+1,k),D=pt(i+1,k+1),E=pt(i,k+1),T=q>0?[A,D,B,A,E,D]:[A,B,D,A,D,E];c.setHex(i<6&&(k*3+i*2)%7<2?Y[i+1][2]:Y[i][2]);for(const v of T){V.push(...v);C.push(c.r,c.g,c.b)}}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();a.G=gl;a(g,0xffffff,0,0,0,1,1,1);a.G=0}},its);
 else if(s.u==='tunnel')ptStrip('tun'+pl,a=>{const H=11.4;for(const q of[-1,1]){B(a,rk[1],q*5.1,H/2,0,1.2,H,10);B(a,rk[0],q*4.55,.7,0,.5,1.4,10);S(a,rk[0],[q*4.7,0,3.4],[q*4.5,H,3.4],.7);S(a,rk[0],[q*4.5,H,3.4],[0,H+1.6,3.4],.7);for(let k=0;k<4;k++)a('dode',k%2?rk[0]:rk[1],q*(3.05+rr()*.8),.35,-4.2+k*2.7,1.1+rr()*.5,.9+rr()*.6,1.4,rr()*3,rr()*3,0);a.G=1;B(a,rk[2],q*4.44,4.6,-1.4,.12,.5,1.5);B(a,rk[2],q*4.42,1.5,0,.06,.09,9.4);a.G=0}B(a,rk[1],0,H+1.9,0,10.6,.6,10);S(a,0x000000,[-4.4,9.6,0],[-4.4,9.6,9.9],.2)},its);
 else if(s.u==='canyon')ptStrip('can'+pl,a=>{for(const q of[-1,1]){for(let k=0;k<4;k++){const h=8+rr()*5,z=-3.8+k*2.6;B(a,k%2?rk[0]:rk[1],q*(5.7+rr()*.6),h/2-.3,z,2.6,h,3.1,rr()*.06,rr()*.3,q*.05);B(a,rk[0],q*(4.7+rr()*.2),1.2+rr(),z+1,1,2.6+rr()*2,1.8,0,rr()*.5,q*.12)}for(let k=0;k<4;k++)a('dode',k%2?rk[1]:rk[0],q*(3.1+rr()*.7),.35,-4.2+k*2.7,1.2+rr()*.5,1+rr()*.6,1.4,rr()*3,rr()*3,0);a.G=1;S(a,rk[2],[q*4.55,.2,-2],[q*4.5,3.6+rr()*2,-.4],.09);S(a,rk[2],[q*4.5,3.4,-.4],[q*4.52,5.6,1.2],.07);a.G=0}},its);
 else if(pl!==2)ptStrip('pon'+pl,a=>{/* 7.8.0: ponte naturale, lastra di roccia (o ghiaccio) sul vuoto con pilastri che salgono dal fondo */for(const q of[-1,1]){B(a,0x000000,q*21,.02,0,33.4,.02,10);for(let k=0;k<5;k++)a('dode',k%2?rk[0]:rk[1],q*(4.55+rr()*.25),.16,-4+k*2,1.1+rr()*.4,.7+rr()*.5,2.3,0,rr()*.5,rr()*.3);S(a,rk[0],[q*7.4,-7,-1],[q*(6.8+rr()),4+rr()*3,0],2.2,'cyl6');a('dode',rk[1],q*7,4.6,0,2.6,1.5,2.4,rr(),rr(),0);a.G=1;S(a,rk[2],[q*6.1,.2,-.6],[q*6,3.4,.2],.08);a.G=0}for(let k=0;k<4;k++)B(a,rk[1],(rr()-.5)*1.4,.02,-4+k*2.6,6+rr()*2,.03,.1,0,rr()*.3-.15)},its);
 else ptStrip('pon'+pl,a=>{for(const q of[-1,1]){B(a,0x000000,q*21,.02,0,33.4,.02,10);B(a,rk[0],q*4.5,.1,0,.5,.5,10);B(a,rk[1],q*4.55,1.1,0,.16,.16,10);for(const z of[-3.8,1.2])B(a,rk[1],q*4.55,.7,z,.2,1.1,.24);S(a,rk[0],[q*5.3,-6,0],[q*5.1,9.4,0],.7);S(a,rk[1],[q*5.1,9.2,0],[q*4.6,1,-5],.12);S(a,rk[1],[q*5.1,9.2,0],[q*4.6,1,5],.12);a.G=1;B(a,rk[2],q*5.1,9.7,0,.5,.4,.5);a.G=0}for(let k=0;k<4;k++)B(a,rk[1],0,.02,-4+k*2.6,8.2,.03,.12)},its)}
/* true se un pezzo di bordo cadrebbe dentro un passaggio (non va disegnato) */
const ptHid=z=>!!(PT.gap&&z<PT.gap.z+4&&z>PT.gap.z-PT.gap.len-4);
function ptPassTick(dt,s){const p=PT.pass;if(!p){runLen=phaseT;return}p.z+=S*dt;const nar=s.u!=='ponte',lo=nar?1:0,hi=nar?3:4,tail=p.z-p.len,easy=cycle<1;tS=Math.min(9.4+.45*cycle,12);
 if(PT.gap){PT.gap.z=p.z+2;if(tail>-150)PT.gap=null}
 if(!p.in&&p.z>-5){p.in=1;if(nar)PT.lim=[LANES[1]-.35,LANES[3]+.35];if(s.u==='tunnel')PT.dimT=.42;shake(.1);SND.rg('door')}
 /* file di ostacoli: p.off = distanza dall'imbocco della prossima */
 while(p.off<p.len-8&&p.z-p.off>-54){const k=s.u==='ponte'?'pit':s.u==='tunnel'?'barr':'rock',n=nar?(Math.random()<(easy?.75:.4)?2:1):easy?3:2;ptRow(k,p.z-p.off,ptSafe(p.st,n,lo,hi),{d:15});p.off+=rnd(12.5,15.5)-cycle*.4}
 if(s.u==='canyon'&&p.in&&tail<-18&&(p.hz-=dt)<=0){p.hz=rnd(2,3.2);arHazard(LANES[rint(1,3)],0)}
 if(s.u==='ponte'&&p.in&&Math.random()<dt*2)fx.debris(rnd(-4,4),.1,rnd(3,7),BOSS[SV.planet].deb,3,3,.2);
 if(tail>-3){PT.lim=null;if(!PT.done){PT.done=1;PT.dimT=1;runLen=phaseT+7.4}}else runLen=phaseT+20}
/* ---------- bivio: il gioco si ferma e si tocca una delle due caselle (4.8.0, richiesta utente; prima si sceglieva guidando) ---------- */
const PTIC={};/* cartelli: icona su tela, una volta sola */
function ptIcon(k){if(PTIC[k])return PTIC[k];/* 7.5.0: la stessa icona delle caselle, presa da icone.png */const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),bg=()=>{g.fillStyle='#05060f';g.fillRect(0,0,64,64);g.strokeStyle=k==='strada'?'#ffffff':k==='passo'?'#00e5ff':'#ff2a2a';g.lineWidth=4;g.strokeRect(3,3,58,58)};bg();
 const t=new THREE.CanvasTexture(c),im=new Image(),q=Math.max(0,PXB.indexOf(k));t.magFilter=THREE.NearestFilter;/* immagine dentro il codice: da file:// una tela con immagini esterne non si puo' passare alla scheda grafica */im.onload=()=>{g.imageSmoothingEnabled=false;g.drawImage(im,q*48,0,48,48,8,8,48,48);t.needsUpdate=true};im.src=PXS;return PTIC[k]=new THREE.MeshBasicMaterial({map:t,fog:false})}
let PTF=null;
/* cosa si legge sulle schede in alto: effetto reale della tappa */
const PTW={strada:['Nemici e incontri','Enemies and encounters'],agguato:['Tanti nemici, tante essenze','Many enemies, lots of essence'],passo:['Ostacoli da schivare','Obstacles to dodge'],tempesta:['Vento e buio: se resisti, un oggetto','Wind and darkness: hold on for an item'],arena:['Ondate di nemici: dà un oggetto','Waves of enemies: gives an item']};
/* PB = strada che si apre (uniform BND, vedi inizio di game.js). z = bivio, k = forza, u = oltre la curva il mondo si accosta al ramo scelto,
   s = lato scelto, h = quota dei rami (0 curva, + sale, - scende), v = vista allargata, sl = rallentamento attivo, rl = rollio della camera.
   5.0.0 (richiesta utente): l'altra strada non si specchia e non si ricongiunge. Alla scelta (pbTag) cio' che le appartiene passa nello spazio BNO e se ne va
   intero con lei; la strada presa ha un bordo interno suo, che da BNW0 a BNW1 si riallarga una corsia alla volta mentre la si percorre. */
const PBZ=-21;/* dove ci si ferma, in metri dal bivio */
const PB={on:0,z:0,k:0,u:0,s:0,t:0,h:[0,0],v:0,sl:0,rl:0,lx:0,ly:0,ge:null,rk:null,ar:null,hi:0,tg:0};
const pbSm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* fondo del colore della nebbia sotto l'orizzonte: dove una strada scende e l'altra sale si vedeva il vuoto nero */
function pbBack(on){if(!PB.bk){if(!on)return;const m=PB.bk=new THREE.Mesh(new THREE.PlaneGeometry(900,120),new THREE.MeshBasicMaterial({fog:false}));m.position.set(0,-61,-196);m.frustumCulled=false;m.renderOrder=-1;scene.add(m)}PB.bk.visible=!!on;if(on)PB.bk.material.color.copy(scene.fog.color)}
function pbSet(){BND[0]=PB.k;BND[1]=PB.z;BND[2]=BND[3]=BNK;BND[4]=PB.h[0];BND[5]=PB.h[1];BND[6]=PB.u;BND[7]=PB.s}
function pbCam(){gP.y+=1.5*PB.v;gP.z+=2.6*PB.v;gL.z-=3.4*PB.v;gL.y+=3.1*PB.v;gL.x+=PB.lx;gL.y+=PB.ly}
/* terra di mezzo: lo stesso materiale del suolo (stesso colore, stesso confine fra le zone); su Augura e' mare, con la schiuma lungo le due rive */
function pbMidMat(){if(PB.mm)return PB.mm;const m=PB.mm=edgeMat.clone();m.color=edgeMat.color;m.onBeforeCompile=s=>{edgeMat.onBeforeCompile(s);s.uniforms.uBd={value:BND};s.uniforms.uMz={value:0};PB.mu=s.uniforms.uMz;
  s.vertexShader='varying float vK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vK=1.+uBd[0].w*bdF(max(0.,uBd[0].y-(modelMatrix*vec4(position,1.)).z))/.95;');
  s.fragmentShader='varying float vK;\n'+s.fragmentShader.replace('vec4 sa=umAll(umX(vS.x),vS.y);sc=sa.rgb;',`float mx=umX(vS.x),mr=mx*vK,md=(.95-abs(mx))*vK,mw=vS.y-uO;vec4 sa=vec4(umCol(mr,vS.y,smoothstep(.6,3.,md)),.25);if(md<.1+.06*sin(2.3*mw)+.03*sin(7.*mw))sa.rgb=vec3(.74,.68,1.)*uTn;else if(abs(md-.6-.14*sin(1.3*mw+uT))<.045)sa.rgb=mix(sa.rgb,vec3(.4,.34,.9)*uTn,.7);sc=sa.rgb;`)};m.customProgramCacheKey=()=>'pbmid';return m}
/* colline basse fra le due strade: quota diversa a ogni bivio, il bordo e' frastagliato e piatto dove tocca la strada */
function pbHill(pl){const p=PB.sp.geometry.attributes.position,nx=13,nz=45,sea=pl===4,R=Array.from({length:(nx+1)*(nz+1)},()=>Math.random());
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const d=j/(nz-1)*BNL,x=(i/6-1),q=Math.abs(x),k=j*nx+i,n=R[j*nx+i],wide=1+BNK*(d<BNC?BNC*Math.pow(d/BNC,3)*(1-.5*d/BNC):d-BNC/2)/.95;
   /* .95 m di bordo restano piatti in metri veri; poi sale */const in_=clamp((1-q)*.95*wide/2.6,0,1),H=(sea?.75:1.35)*pbSm(5,22,d)*(1-.45*pbSm(46,64,d))*(1-pbSm(76,87,d));
   p.setZ(k,.02+H*in_*in_*(3-2*in_)*(sea?.55+.45*Math.sin(d*.8+x*2.1):.68+n*.42));
   p.setX(k,BNX*(q>.99?Math.sign(x)*(1+(j&&!sea?R[(j*7+i)%R.length]*.34:0)):x))}p.needsUpdate=true}
const pbSponda=pl=>a=>{const {rr}=fhTools(31+pl),K=[[0x8e562e,0x6c3e20,0xa86a3c],[0xf2f8fc,0xd2e4f0,0xb6e2f6],[0x2f7a22,0x4a6a30,0x3c9a2a],[0x5a3a30,0x3a2622,0x7a4a38]][pl];
   for(const q of[-1,1])for(let d=.5;d<BNL-3;d+=1.1+rr()*1.7){const w=.22+rr()*rr()*.5,x=q*(1+w*.62+rr()*.12);/* tutto oltre .97: il pezzo viaggia intero con la sponda, senza stirarsi */if(pl===2&&rr()<.55)for(let i=0;i<4;i++)a('cone',K[i%3],q*(1.16+rr()*.3),.16+rr()*.1,-d+(rr()-.5)*.5,.13,.4+rr()*.3,.13,(rr()-.5)*.6,0,(rr()-.5)*.35);else a('dode',K[(rr()*3)|0],x,w*.1,-d,w*.8,w*(pl===1?.45:.62),w*(1+rr()*.7),rr()*.5,rr()*3,0)}};
/* cosa sta fra le due strade: lo sperone (stessa roccia del bordo delle arene) e modelli del pianeta, in metri veri: [modello, distanza dal bivio, x, scala, giro] */
const PBS=[[['r_massi',21,-1.2,.62,.4],['r_lame',30,-2.6,.8,.1],['r_spire',42,1.2,.85,2.6],['r_mesa',58,-5,.8,.2],['r_massi',52,6.6,1.1,1]],
 [['shards',21,-.8,.7,0],['m_arco',32,-2.2,.62,.1],['seracs',43,1.6,.8,.4],['m_monte',60,-5,.72,.2],['shards',50,6.6,1,1]],
 [['palm',21,-.6,.7,0],['p_masks',30,-2.4,.8,.3],['tree',41,1.6,.85,0],['p_house',57,-3.6,.9,.3],['palm',50,-6.6,1,1]],
 [['f_lapilli',21,-1,.6,.4],['f_canne',32,-2.8,.72,.2],['f_lapilli',42,4,1,1],['f_vulcano',60,-5.6,.72,.2]],[]];
/* Augura: tutto acqua. Onda che si arriccia (modulo del bordo d'arena) e la cresta alta che divide le due strade */
function umOnda(H,L,n,wd,seed){const id='um_onda'+H+'_'+L;return fhGeometry(id,a=>{a.G=1;const rr=fhTools(seed).rr,P=[[wd,-.3,0x24145a],[wd*.72,.34,0x2f1d78],[wd*.46,.68,0x3a2690],[wd*.28,.9,0x4a34a0],[wd*.13,1,0x7a5cd8],[.04*wd,.99,0xb494ff],[-.13*wd,.86,0xf0e8ff],[-.08*wd,.76,0x7a5cd8],[.05*wd,.62,0x4a34a0],[.09*wd,.34,0x2f1d78],[0,.06,0x24145a],[-.12*wd,-.3,0xb494ff]];
  const g=new THREE.BufferGeometry(),p=[],c=[],C=new THREE.Color(),K=[];for(let j=0;j<=n;j++){const v=j/n,e=Math.pow(Math.sin(Math.PI*clamp(v,.0,1)),.55);K.push([(v-.5)*L,H*e*(.92+.1*Math.sin(j*1.3+seed)+.05*rr())+.02,.16*wd*Math.sin(j*.9+seed*2),.12+.88*e])}
  for(let j=0;j<n;j++)for(let i=0;i<P.length-1;i++){const q=(a,b)=>[P[b][0]*K[a][3]+K[a][2],Math.max(-.3,P[b][1]*K[a][1]),K[a][0]],A=q(j,i),B=q(j,i+1),D=q(j+1,i),E=q(j+1,i+1);p.push(...A,...B,...D,...B,...E,...D);C.setHex(P[i+1][2]);for(let k=0;k<6;k++)c.push(C.r,C.g,C.b)}
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();a(g,0xffffff,0,0,0,1,1,1);
  for(let k=0;k<n;k+=2){const s=.08+rr()*.12;a('dode',k%3?0xf0e8ff:0xb494ff,-.2*wd-rr()*.4,.05+rr()*H*.5,(k/n-.45)*L*.8,s,s,s)}})}
const umOn2=(H,L,n,wd,s)=>{const g=umOnda(H,L,n,wd,s);return[[g.userData.glow,UMB.gm]]};
/* griglie fitte solo durante il bivio: fuori dal bivio il suolo torna a 2 triangoli */
function pbGrid(w,l,xs,n){const g=new THREE.PlaneGeometry(w,l,xs.length-1,n),p=g.attributes.position,u=g.attributes.uv,m=xs.length;for(let i=0;i<p.count;i++){const x=xs[i%m];p.setX(i,x);u.setX(i,x/w+.5)}return g}
function pbGeo(){if(PB.ge)return;const X=BNX,G=PB.ge={tr:pbGrid(8.4,LEN,[-4.2,-3,-1.9,-X,0,X,1.9,3,4.2],70),ou:pbGrid(260,260,[-130,-60,-28,-12,-X,0,X,12,28,60,130],86),ra:new THREE.BoxGeometry(1,1,1,1,1,70),tr0:track.geometry,ou0:outer.geometry,ra0:RAILS[0].geometry};
 const X2=Array.from({length:13},(_,i)=>X*(i/6-1)),g=PB.g=new THREE.Group(),sp=PB.sp=new THREE.Mesh(pbGrid(X*2,BNL,X2,44),pbMidMat());sp.rotation.x=-Math.PI/2;sp.position.set(BNO,.05,-BNL/2);sp.receiveShadow=true;g.add(sp);
 PB.ir=[-1,1].map(s=>{const m=new THREE.Mesh(G.ra,railMat);m.scale.set(.08,.1,BNL);m.position.set(BNO+s*(X+.05),.07,-BNL/2);g.add(m);return m});
 /* l'altra strada: suolo, terreno e bordo esterno. Si accendono alla scelta, un filo piu' bassi di quelli del ramo preso */
 PB.al=[[G.tr,groundMat,track,-.01],[G.ou,edgeMat,outer,-.01]].map(([q,m,o,y])=>{const n=new THREE.Mesh(q,m);n.rotation.copy(o.rotation);n.position.copy(o.position);n.position.x+=BNO;n.position.y+=y;n.receiveShadow=true;scene.add(n);return n});
 {const r=RAILS[0],n=new THREE.Mesh(G.ra,railMat);n.scale.copy(r.scale);n.position.copy(r.position);scene.add(n);PB.al.push(n)}
 for(const n of PB.al){n.frustumCulled=false;n.visible=false;n.updateMatrixWorld()}g.traverse(o=>o.frustumCulled=false);scene.add(g)}
/* alla scelta: i bordi dell'altra strada restano con lei; quelli oltre BNL (fuori vista) diventano il lato interno della propria, piu' avanti, e affiorano dal terreno */
function pbTag(){const s=PB.s,z=PB.z;PB.tg=1;zfPick(s);PB.al[2].position.x=BNO-s*4.25;for(const n of PB.al)n.visible=true;
 for(const A of[BD,BDO])for(const L of A){let i=0;for(const o of L.it){if(o.side===s||o.z>=z+9)continue;const d=z-o.z;if(d<BNL)o.ob=1;else if(d<BNL+48&&i++%2){o.z=z-54-(d-BNL)*.7;o.gw=1}}}
 for(const p of props)if(p.position.x*s<0&&p.position.z<z+9&&z-p.position.z<BNL){p.position.x+=BNO;p.traverse(o=>o.frustumCulled=false)}}
function pbOn(z){pbGeo();const G=PB.ge;track.geometry=G.tr;outer.geometry=G.ou;for(const r of RAILS)r.geometry=G.ra;const q=window.__fkq!=null?window.__fkq:Math.random();
 PB.on=1;pbBack(1);PB.k1=0;PB.z=z;PB.k=PB.u=PB.t=PB.v=PB.sl=PB.rl=PB.lx=PB.ly=PB.s=PB.tg=0;PB.h[0]=q<.4?0:q<.7?6.5:-5.5;PB.h[1]=q<.4?0:q<.7?-5.5:6.5;PB.g.visible=true;
 const pl=SV.planet,q1=[];pbHill(pl);PB.st=[];const mid=(k,n,its)=>PB.st.push(ptWm(k,n,its.map(o=>({...o,x:BNM+o.x,y:-9,y1:o.y||0,z:z+o.z,end:40}))));
 if(pl===4){mid('prua4',umOn2(1.7,17,16,1.15,5),[{x:-.05,z:-7.6,ry:0},{x:.05,z:-7.6,ry:Math.PI}])}
 else{mid('prua'+pl,['r_prua','m_prua','p_prua','f_prua'][pl],[{x:0,z:0}]);const by={};for(const [n,d,x,sc,ry] of PBS[pl])(by[n]||(by[n]=[])).push({x,z:-d,s:sc,ry});for(const n in by)mid('mez_'+n,n,by[n]);
  /* gli stessi cumuli del lato esterno, lungo le due strade; dove la strada si riallarga stanno piu' in la' */
  {const e=[];for(const q of[-1,1])for(let d=19+(q>0?4:0);d<84;d+=8.5+Math.random()*3){const F=d<BNC?BNC*Math.pow(d/BNC,3)*(1-.5*d/BNC):d-BNC/2,g=d<BNC?(d/BNC)*(d/BNC)*(3-2*d/BNC):1,x=.95+BNK*F-.75-5.5*pbSm(BNW0,BNW1,d),sc=Math.min(1,.42+(d-19)/30);if(x>1)e.push({x:q*x,z:-d,s:sc*rnd(.85,1.1),ry:(q>0?Math.PI:0)-q*Math.atan(BNK*g)})}mid('cumuli'+pl,'edge',e)}
  /* sassi, neve, ciuffi o scorie lungo le due sponde: x +-.95 e' il bordo della strada, che nello shader li porta con se' */
  PB.sd=ptStrip('sponda'+pl,pbSponda(pl),[{x:BNO,z,end:BNL+18}])}
 PB.jb=0}
/* all'imbocco di ogni strada, sul lato esterno, ci sono gia' i luoghi della zona dove porta */
function pbMouth(op,z){if(!ED.P)return;for(const L of BD)if(L.st)for(let i=L.it.length-1;i>=0;i--)if(L.it[i].z<z-13)ptDrop(L,i);ED.z=-1e4;/* il regista riparte al cambio di zona */
 op.forEach((o,i)=>{const sd=i?1:-1,Z=EDZ[SV.planet][o.z];let d=24;const S=edRead(Z).filter(q=>q.it.length&&q.it.every(w=>edHas(w[0]))),A=S.length?[pick(S),pick(S)]:[];for(const q of A)for(const [n] of q.it){const h=EDM[n][6];d+=h*.6;if(d<76)edPut(n,sd,z-d);d+=h*.9+3}
  if(Z.F.length)for(let q=20;q<80;q+=rnd(14,24)){const n=pick(Z.F);if(edHas(n))edPut(n,sd,z-q)}})}
function pbOff(){if(PB.sl||PB.hi)pbHud(0);if(!PB.on)return;PB.on=0;pbBack(0);if(PB.lm){if(PT.lim===PB.lm)PT.lim=null;PB.lm=null}PB.sl=0;PB.rl=0;PB.v=0;BND[0]=0;const G=PB.ge;track.geometry=G.tr0;outer.geometry=G.ou0;for(const r of RAILS)r.geometry=G.ra0;PB.g.visible=false;for(const n of PB.al)n.visible=false;
 for(const e of[...(PB.st||[]),PB.sd])if(e&&e.on){e.on=0;e.it.length=0;for(const m of e.m)m.visible=false}}
function pbTick(dt){if(!PB.on)return;const z=PB.z+=S*dt;if(PB.jb>=0)pbJob();
 PB.k=Math.min(1,PB.k+dt/1.3);if(z>0&&!PB.s)PB.s=R.x<0?-1:1;if(PB.s&&!PB.tg)pbTag();
 PB.u=PB.s?pbSm(PBZ+1,3,z):0;PB.v=pbSm(-62,-34,z)*(1-pbSm(-14,10,z));
 /* sguardo verso il ramo prima di arrivarci, rollio che segue la curva (massimo a meta', zero in entrata e in uscita) */
 const s=PB.s,q=clamp((z+5)/BNC,0,1),h=s?PB.h[s<0?0:1]:0,e=pbSm(PBZ,2,z)*(1-pbSm(BNC-20,BNC+8,z));PB.lx=s*2.9*e;PB.ly=h*.3*e*(1-pbSm(14,34,z));PB.rl=-s*.26*q*(1-q);
 PB.g.position.z=z;if(PB.k<1||!PB.k1){PB.k1=PB.k>=1;for(const e of PB.st)for(const o of e.it)o.y=o.y1-9*(1-PB.k)}
 if(z>0&&s){const q=-s*S*dt*170*BNK*6*Math.max(0,z/BNC*(1-z/BNC))/BNC;skyOrb.position.x=clamp(skyOrb.position.x+q,-88,88);skyRing.position.x=skyOrb.position.x;stars.rotation.y-=q*.005;
  /* corsie disponibili: due sul ramo, poi quelle che riaffiorano dal bordo interno; la tappa dopo aspetta la strada intera */
  const w=PB.w=pbSm(BNW0,BNW1,z),c=Math.max(-3.5,1.75-5.25*w);if(!PT.lim)PT.lim=PB.lm=[0,0];PT.lim[0]=s>0?c:-3.5;PT.lim[1]=s>0?3.5:-c;
  if(z<BNW1)runLen=Math.max(runLen,phaseT+(BNW1-z)/Math.max(6,S)+.9)}
 if(z>BNE)pbOff()}
/* le due caselle da toccare, in basso a portata di pollice: icona, verso, nome ed effetto dei due rami */
function pbHud(op){const el=ui('forkH');clearTimeout(PB.to);if(!op){PB.hi=0;el.hidden=true;ui('app').classList.remove('fkw');return}
 PB.hi=1;PB.sel=0;PB.t0=performance.now();SND.film('bivio');el.className='';el.innerHTML=`<p class="fq">${$t('Tocca una strada','Tap a road')}</p>`;ui('app').classList.add('fkw');op.forEach((o,i)=>{const h=PB.h[i],c=document.createElement('button');c.dataset.s=i?1:-1;c.className='px fk '+(i?'r':'l');
  const up=h>0?-45:h<0?45:0,ar=`<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="transform:${i?'':'scaleX(-1) '}rotate(${up}deg)"><path fill="currentColor" d="M1 6h7V2h2v2h2v2h2v4h-2v2h-2v2H8v-4H1z"/></svg>`;
  c.innerHTML=`<div class="fd">${i?'':ar}<span>${i?$t('Destra','Right'):$t('Sinistra','Left')}${h?' · '+(h>0?$t('sale','climbs'):$t('scende','descends')):''}</span>${i?ar:''}</div><div class="fb">${pxI(PXI.bv[o.k]!=null?PXI.bv[o.k]:PXI.bv.strada)}<b>${o.k==='passo'?rgT(PTPS[o.u]):rgT(PTK[o.k].n)}</b></div><p>${rgT(PTW[o.k])}</p>`;
  el.appendChild(c)});el.hidden=false;retrig(el,'in')}
/* scelta (s -1 sinistra, 1 destra): si riparte subito a tutta velocita', il rover imbocca il ramo da solo. I primi 200 ms non contano: potrebbe essere il dito che guidava */
function pbGo(s){const f=PT.fork;if(!f||f.sd||!PB.hi||state!=='fork'||performance.now()-PB.t0<200&&!window.__fkA)return;f.sd=PB.sel=PB.s=s;pbTag();SND.film('ramo',{x:s*1.5,p:SV.planet,d:.5});const el=ui('forkH');for(const c of el.querySelectorAll('.fk'))c.classList.toggle('on',+c.dataset.s===s);el.classList.add('ok');PB.to=setTimeout(()=>pbHud(0),650);
 state='play';keys.ArrowLeft=keys.ArrowRight=false;S=10;tS=16;R.inv=Math.max(R.inv||0,1.2);SND.rg('go');HAPT.play([10,24,10],1);fovKick=3}
ui('forkH').addEventListener('pointerdown',e=>{const c=e.target.closest('.fk');if(!c||state!=='fork')return;e.stopPropagation();e.preventDefault();audio();pbGo(+c.dataset.s)});
ui('forkH').addEventListener('click',e=>{const c=e.target.closest('.fk');if(c&&state==='fork')pbGo(+c.dataset.s)});/* tastiera e lettori di schermo */
addEventListener('keydown',e=>{if(state==='fork'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();e.stopImmediatePropagation();pbGo(e.key==='ArrowLeft'?-1:1)}},true);
function ptForkOn(nx){if(!PTF){PTF={g:new THREE.Group(),s:[]};for(const q of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),ptIcon('strada'));m.position.set(q*(.96+.016),2.7,1.05+.16);m.rotation.set(0,q*.1,-q*.05);PTF.g.add(m);PTF.s.push(m)}scene.add(PTF.g)}
 peakDone=true;const z=-80,sw=Math.random()<.5,A={k:nx.k,z:nx.z,u:nx.u},B=nx.alt,op=sw?[B,A]:[A,B];PT.fkop=op;pbOn(z);PT.fork={op,z,on:1};PTF.s.forEach((m,i)=>{m.material=ptIcon(op[i].k);m.scale.setScalar(1)});PTF.g.visible=true;PTF.g.position.set(0,0,z);
 SND.rg('show')}
function ptForkTick(dt,nx){const f=PT.fork;if(!f)return;const pz=f.z;f.z+=S*dt;PTF.g.position.z=f.z;if(PT.step===1)runLen=Math.max(runLen,phaseT+5);
 /* ci si arriva di corsa, frenata breve, poi tutto fermo (state 'fork') finche' non si tocca una casella; dalla pausa si torna qui */
 if(f.z<0){if(!f.sd){tS=f.z<PBZ-15?Math.max(tS,15):6;PB.sl=f.z>PBZ-15?1:0;
   if(f.z>=PBZ){if(!PB.hi)pbHud(f.op);state='fork';touching=false;if(dragId!=null){try{canvas.releasePointerCapture(dragId)}catch(_){}dragId=null}rsUp();HAPT.play([12],1);if(window.__fkA)pbGo(window.__fkA);return}}
  else{PB.sl=0;tS=17;PTF.s.forEach((m,i)=>m.scale.setScalar(damp(m.scale.x,f.sd===(i?1:-1)?1.12:.86,10,dt)));/* i cartelli rientrano nello sperone prima di passare davanti al rover */const y=5*pbSm(-10,-3.5,f.z);PTF.g.position.y=-y;for(const e of PB.st)if(e.mv)e.mv.position.y=-y}}
 if(f.sd&&f.z<16&&R.tx*f.sd<2.05)ptHold(f.z<-1.5?damp(R.tx,f.sd*2.2,3.4,dt):f.sd*2.05);/* si accosta da solo, senza scatto */
 if(pz<0&&f.z>=0){const o=f.op[f.sd<0?0:1];run.sg[run.si+1]={k:o.k,z:o.z,u:o.u,n:nx.n};SND.whoosh(R.x,'sciame');PB.sl=0;PT.step=2;runLen=phaseT+6;ptPre(run.sg[run.si+1]);if(ED.z<-900)ED.z=-96}
 if(f.z>20){PTF.g.visible=false;PT.fork=null}}
/* ---------- zona segreta: due pietre chiare e un filo di luce sul bordo di una strada ---------- */
function ptSecret(dt){const c=PT.sec;if(!c.on){if(phaseT>runLen*c.t&&!RX.sf&&!RG.arc.length&&!(branchT>0)&&!(gate.visible&&gate.position.z<-15)){c.on=1;c.z=-62;const pl=SV.planet,rk=PT_RK[pl];ptStrip('seg'+pl,a=>{const {B}=fhTools(31);for(const z of[-1.3,1.3]){a('dode',rk[0],1.25,.9,z,.9,2.2,.8,.2,.4,.1);a('dode',rk[1],1.4,2,z*.9,.6,1,.6)}a.G=1;B(a,rk[2],0,.05,-1.1,1.3,.03,.09);B(a,rk[2],0,.05,1.1,1.3,.03,.09);B(a,rk[2],.95,1.1,-1.02,.07,1.1,.07);B(a,rk[2],.95,1.1,1.02,.07,1.1,.07);a.G=0},[{x:c.sd*3.3,z:-62,ry:c.sd<0?Math.PI:0}])}return}
 const pz=c.z;c.z+=S*dt;if(SV.fx&&Math.random()<dt*9)SG.add({x:c.sd*rnd(2.9,3.7),y:rnd(.1,.6),z:c.z+rnd(-1,1),vx:0,vy:rnd(1,2),vz:0,life:.9,s0:.1,s1:0,c:CC(PT_RK[SV.planet][2]),k:1,scroll:1});
 if(pz<0&&c.z>=0){const ok=Math.abs(R.x-c.sd*3.2)<.72&&!dying;PT.sec=null;if(ok){const s=ptSt();run.sg.splice(run.si+1,0,{k:'segreta',n:s.n,z:(()=>{let q;do q=rint(4,WVAR[SV.planet].length-1);while(WVAR[SV.planet][q]===WV.src);return q})()});SV.sgN=(SV.sgN||0)+1;
   SND.rg('bless');HAPT.play([20,40,20,40,30],1);flashScreen('#'+PT_RK[SV.planet][2].toString(16).padStart(6,'0'),1,.9);clearWorld();ptEnter(run.si+1,'cut');PT.dimT=.55;S=6}}}
function ptSecTick(dt){tS=7;PT.dimT=.55;if(SV.fx&&Math.random()<dt*16)SG.add({x:rnd(-7,7),y:rnd(.2,5),z:rnd(-34,-2),vx:0,vy:rnd(.3,1),vz:0,life:1.6,s0:.03,s1:.16,ease:E.bell,c:CC(PT_RK[SV.planet][2]),k:.8,scroll:1});
 if(phaseT<runLen-4){PT.spT-=dt;if(PT.spT<=0){PT.spT=1.05;for(let i=0;i<2;i++)spawnE('lume',LANES[rint(0,4)],-40-i*4,{t:rnd(0,6)})}}
 else if(!PT.done&&phaseT>runLen-1.4&&!enemies.some(e=>!e.dead&&e.z<-4)){PT.done=1;ptPrize('segreta',3)}
 runLen=Math.max(runLen,PT.done?0:phaseT+1.3)}
/* premio dopo mini-boss e zona segreta: nuclei e un oggetto (rgGift: uno o due proposti) */
function ptNu(n){run.nu=(run.nu||0)+n;dmgNum(R.x,2.4,0,$t(`+${n} NUCLEI`,`+${n} CORES`,`+${n} NÚCLEOS`),0xff8ac8,'st');if(SND.ready)SND.unlock()}
function ptPrize(kind,nu){if(nu)ptNu(run.asc&&kind!=='segreta'?Math.round(nu*1.5):nu);const ids=rgDraw(1);if(!ids.length)return;clearWorld();PT.dimT=1;rgGift({kind:'premio',k:kind==='segreta'?$t('TESORO DELLA ZONA SEGRETA','SECRET ZONE TREASURE'):kind==='tempesta'?$t('QUELLO CHE HA LASCIATO IL VENTO','WHAT THE WIND LEFT BEHIND'):kind==='caccia'?$t('TROFEO DI CACCIA','HUNTING TROPHY'):$t('BOTTINO DEL GUARDIANO','GUARDIAN LOOT'),ids,end:()=>{rgBack();runLen=phaseT+7;if(ptBig(kind)&&rsPlace())runLen=8.2}})}
/* ---------- guardiano e inseguimento (5.0.0): finche' sono vivi non si passa. Dopo 45 s la preda si stanca e i colpi le fanno sempre piu' male, cosi' nessuno resta bloccato ---------- */
function ptFoeTick(dt,s){if(GU.cr)guCorpseTick(dt);if(PT.foeOut>0){PT.foeOut-=dt;if(PT.foeOut<=0){if(s.k==='caccia')foChaseOn();else foMiniOn()}}
 if(s.k==='caccia')tS=PT.step>1?9:12.5+.3*cycle;else tS=PT.done?8:6.2;
 if(!PT.done){runLen=phaseT+20;if(PT.foe&&!foAlive()){PT.done=1;PT.pz=1.7;PT.dimT=1;AR.hz.length=0;for(const e of enemies)if(!e.dead&&!e.d.crate)killE(e,null);}}
 if(PT.done&&PT.pz>0){PT.pz-=dt;runLen=phaseT+20;if(PT.pz<=0&&!evoQ.length){PT.pz=0;ptPrize(s.k,rint(8,11))}else if(PT.pz<=0)PT.pz=.2}}
/* ---------- aree nuove: archi e oggetti propri, nello stesso sistema dei bordi ---------- */
const ptLay=pl=>{const s=WV.src;return s?s.b!=null?s.b:WVAR[pl].indexOf(s):-1};
function ptFam(key,build,its){const geo=fhGeometry('ar_'+key,build);if(PT.dry)return;for(const [g,m] of[[geo,FHB.mat],[geo.userData.glow,ptGm(PLANETS.indexOf(PL))]]){if(!g)continue;bdLayer(g,m,its.length,i=>({...its[i]}),'=fh');const L=BD[BD.length-1].m;L.userData.fh=1;L.instanceMatrix.setUsage(THREE.DynamicDrawUsage)}}
const ptOver=(n,s)=>Array.from({length:n},(_,i)=>({side:1,x:0,y:0,z:-150+i*170/n+rnd(-2,2),sx:1,sy:s||1,sz:1,ry:0})),
 ptSide=(n,lo,hi,s0,s1,rj)=>Array.from({length:n},(_,i)=>{const sd=i%2?1:-1,s=rnd(s0,s1);return{side:sd,x:rnd(lo,hi),y:0,z:-152+(i>>1)*340/n+(sd>0?170/n:0)+rnd(-2,2),sx:s,sy:s,sz:s,ry:rnd(-rj,rj)+(sd<0?Math.PI:0)}}),
 ptTile=(sd,x)=>Array.from({length:10},(_,i)=>({side:sd,x,y:0,z:-146+i*17,sx:1,sy:1,sz:1,ry:sd<0?Math.PI:0}));
function ptArea(){const a=WV.ar;if(!a||!PTAR[a])return;PTAR[a]()}
const PTAR={
 /* 7.8.0: solo natura. Gola con ponti di roccia sopra la strada e massi incastrati */
 fond(){ptFam('gola',a=>{const {S,rr}=fhTools(3),K=[0x6c3e20,0x8e562e,0x5a3420];const P=[[7.6,-.4],[7.3,4.4],[6.2,8.6],[3.2,11.4],[0,12.2]];for(const q of[-1,1])for(let k=0;k<4;k++){const w=2.7-.3*k;S(a,K[k%3],[q*P[k][0],P[k][1],rr()*.8-.4],[q*P[k+1][0],P[k+1][1],rr()*.8-.4],w,'cyl6')}
   for(const [x,y,s] of[[-6.6,.6,2.4],[6.9,.5,2],[-6.9,7.2,1.7],[1.4,12.6,2.2],[-2.2,12.2,1.9]])a('dode',K[1],x,y,.5,s*1.2,s*.8,s*1.1,rr()*3,rr()*3,0)},ptOver(6));
  ptFam('sassi',a=>{const {rr}=fhTools(3);for(let k=0;k<9;k++)a('dode',k%3?0x6c3e20:0x9e6236,.7+rr()*.9,.12+rr()*.2,-7.6+k*1.9,1+rr()*.8,.6+rr()*.6,1+rr()*.8,rr()*3,rr()*3,0)},ptTile(1,4.75).concat(ptTile(-1,4.75)))},
 /* scheletro di un gigante del deserto: costole d'osso sopra la strada, spina dorsale in alto */
 relitti(){ptFam('ossa',a=>{const {S}=fhTools(3),b=0xc8a884,d=0x9c7850;const P=[[6.6,-.5],[8.1,4.2],[7.2,8.4],[4.2,11.4],[0,12.6]];for(const q of[-1,1])for(let k=0;k<4;k++)S(a,k?b:d,[q*P[k][0],P[k][1],-.2*k],[q*P[k+1][0],P[k+1][1],-.2*k-.2],.42+.13*k,'cyl6');
   a('dode',b,0,12.9,-.8,2.3,1.5,2.6);a('cone',d,0,14.2,-1.2,.8,2,1.3,-.3);S(a,d,[0,12.7,-.8],[0,12.7,8],.8,'cyl6')},ptOver(9));
  ptFam('ossi',a=>{const {S}=fhTools(3),b=0xc8a884;for(const s of[0,1]){S(a,b,[.4+s*1.4,-.2,-1+s*2],[1.6+s*1.4,.5,.6+s*2],.3,'cyl6');a('dode',b,1.6+s*1.4,.5,.6+s*2,.6,.5,.6)}},ptSide(16,5.2,7.4,.8,1.3,3))},
 lago(){ptFam('lastre',a=>{const {B}=fhTools(3);B(a,0x9fd0f0,.6,.5,0,2.6,.5,2.4,.1,.4,.5);B(a,0xdff6ff,.5,.78,0,2.3,.1,2.1,.1,.4,.5);B(a,0x3f7ae0,1.9,.3,1.4,1.6,.4,1.8,-.2,.9,-.3);B(a,0x0a1a3a,1.2,.03,-.2,4.6,.02,4)},ptSide(26,5.2,8,.8,1.3,.6));
  ptFam('guglie',a=>{for(const [x,z,h,w,r] of[[0,0,9,1.7,.06],[1.7,.9,5.6,1.2,-.16],[-1.5,.7,4.4,1.1,.2],[.7,-1.4,3.2,.9,-.1]]){a('cone',0x3f7ae0,x,h/2-.3,z,w,h,w,0,0,r);a('cone',0xdff6ff,x-.12*w,h/2-.1,z+.16*w,w*.72,h*.94,w*.72,0,0,r)}a('dode',0xdff6ff,0,0,0,4.4,1,3.6)},ptSide(8,7.5,12,.9,1.25,.5))},
 aurora(){ptFam('volta',a=>{const {S,rr}=fhTools(3);const P=[[6.6,-.4],[7.6,5],[6.2,9.4],[3,12.4],[0,13.2]];for(const q of[-1,1])for(let k=0;k<4;k++){S(a,k%2?0x3f7ae0:0x1f4a8a,[q*P[k][0],P[k][1],rr()-.5],[q*P[k+1][0],P[k+1][1],rr()-.5],1.7-.2*k,'cyl6')}for(let k=0;k<7;k++){const x=-4.8+k*1.6,h=1.1+rr()*1.4;a('cone',k%2?0x9ff3ff:0xdff6ff,x,12.6-Math.abs(x)*.42-h/2,.3,.5,h,.5,Math.PI,0,0)}a.G=1;for(const [x,y] of[[-6.2,2.2],[6.4,3.4],[-5.9,6.6]]){a('oct',0x7a5cff,x,y,.8,.6,1.7,.6,.3,0,x>0?.6:-.6);a('oct',0x9ff3ff,x*.97,y-.7,1,.35,1,.35,.3,0,x>0?.9:-.9)}a.G=0},ptOver(11))},
 radici(){ptFam('arcorad',a=>{const {S,rr}=fhTools(3);for(const [o,w,c] of[[0,1.5,0x4a2e1a],[1.3,.9,0x7a4a1a]]){const P=[[-9,-.6],[-7.4,5+o],[-3.6,11.2+o*.5],[1.4,12.6+o*.3],[5.6,9.6+o],[7.6,3.4],[8.8,-.6]];for(let k=0;k<6;k++)S(a,k%2?c:0x4a2e1a,[P[k][0],P[k][1],o*1.4+Math.sin(k)*.5],[P[k+1][0],P[k+1][1],o*1.4+Math.sin(k+1)*.5],w*(1-.06*k),'cyl6')}for(let k=0;k<6;k++)a('dode',k%2?0x3c9a2a:0x1f5a18,-6+k*2.3,10.6+Math.sin(k*1.7)+(Math.abs(k-2.5)<2?1.6:0),.2,2.2,.8,1.8,rr(),rr(),0);for(let k=0;k<5;k++)S(a,0x2f6b2a,[-5+k*2.4,11,.3],[-5.1+k*2.4,10-rr(),.4],.09)},ptOver(8))},
 lumi(){ptFam('steli',a=>{const {S}=fhTools(3);for(const q of[-1,1]){const P=[[6.4,-.2],[7.2,4.6],[6,8.8],[3.2,11.4]];for(let k=0;k<3;k++)S(a,k%2?0x3c9a2a:0x1f5a18,[q*P[k][0],P[k][1],q],[q*P[k+1][0],P[k+1][1],q],.42-.08*k,'cyl6');for(let k=0;k<4;k++)a('oct',0x2f6b2a,q*(3.2+Math.cos(k*1.57)*.6),11.1,q+Math.sin(k*1.57)*.6,.9,.16,.5,0,-k*1.57,.5);a.G=1;a('sph',0xd8ff3c,q*3.1,10.8,q,.8,1.1,.8);a.G=0}},ptOver(9));
  ptFam('ninfee',a=>{for(let k=0;k<3;k++)a('cyl',k%2?0x1f5a18:0x3c9a2a,.8+k*.9,.05,-.6+k*.7,1.5,.05,1.3);for(let k=0;k<7;k++){const n=k*.9;a('oct',0xff3cac,1+Math.cos(n)*.42,.42,-.2+Math.sin(n)*.42,.3,.8,.14,.3*Math.sin(n),-n,-.5)}a.G=1;a('sph',0xd8ff3c,1,.42,-.2,.34,.34,.34);a('cyl',0x8ad62a,2.6,.09,.8,.5,.03,.5);a.G=0},ptSide(26,5.1,8.6,.8,1.4,3))},
 orlo(){ptFam('parete',a=>{const {B,S,rr}=fhTools(3);for(let k=0;k<7;k++){const h=9+rr()*5;B(a,k%2?0x2a1a17:0x4a3a3a,1.8+rr()*.8,h/2-.5,-7.4+k*2.5,3.2,h,2.9,0,rr()*.3,.06)}a.G=1;for(const z of[-5,1,6]){S(a,0xff6a00,[.1,.2,z],[.16,4+rr()*3,z+1],.13);S(a,0xffb000,[.12,3,z+.6],[.18,6.4,z-.6],.08)}a.G=0},ptTile(-1,5.6));
  ptFam('lagolava',a=>{const {B,rr}=fhTools(3);a.G=1;B(a,0xff6a00,16,.08,0,31,.05,17);for(let k=0;k<9;k++)B(a,k%2?0xffb000:0xfff07a,2+rr()*22,.13,-7+rr()*14,2+rr()*3,.04,.5);a.G=0;for(let k=0;k<11;k++)a('dode',k%2?0x2a1a1a:0x4a3a3a,1.5+rr()*20,.1,-8+rr()*16,1.6+rr()*2,.6+rr()*.8,1.4+rr()*1.4,rr(),rr()*3,0)},ptTile(1,5.4))},
 cenere(){ptFam('arsi',a=>{const {S}=fhTools(3);S(a,0x2a1a1a,[0,-.4,0],[.5,5.2,.2],.62,'cyl6');S(a,0x2a1a1a,[.5,5,.2],[-.6,9.4,.6],.4,'cyl6');for(const [y,x,z,l] of[[3.4,1.6,.8,1.6],[5.2,-1.9,-.6,1.4],[6.6,1.8,-.9,1.8],[7.8,-2,.9,1.2]]){S(a,0x200606,[.2,y,.2],[x,y+l,z],.22,'cyl6');S(a,0x200606,[x,y+l,z],[x*1.6,y+l*1.7,z*1.4],.1,'cyl6')}a('dode',0x4a3a3a,0,0,0,2,.7,2);a.G=1;S(a,0xff6a00,[.32,1,.36],[.52,3.6,.5],.09);S(a,0xffb000,[-.12,5.8,.62],[-.3,7,.72],.07);a.G=0},ptSide(34,5.6,11,.8,1.35,3))},
 stelle(){/* 7.3.0: solo la pioggia di stelle in cielo (ptAmb), niente nel mare */}};
/* ---------- barra della corsa ---------- */
/* tacche dei tre scontri sulla barra del percorso: mini boss, inseguimento (piene quando sono battuti) e boss del pianeta in fondo */
let ptMk=null,ptMg=null;
function ptMarks(){if(!ptMk)ptMk=[...document.querySelectorAll('#route .m')];if(ptMg!==run.sg){ptMg=run.sg;const L=run.sg.filter(s=>s.k==='mini'||s.k==='caccia');ptMk.forEach((m,i)=>{const s=L[i];m.hidden=!s;if(s)m.style.left=100*s.n/run.sN+'%'})}
 let i=0;for(let j=0;j<run.sg.length;j++){const k=run.sg[j].k;if((k==='mini'||k==='caccia')&&i<2){const m=ptMk[i++],v=!!(j<run.si||j===run.si&&PT.done);if(m.on!==v)m.classList.toggle('on',m.on=v)}}}
function ptHud(){if(run&&run.sg)ptMarks();const p=ptPct(run),el=ui('progI');hs(el,'transform',`scaleX(${(p/100).toFixed(2)})`);hs(ui('rGiro'),'t',p+'%')}
/* aggiornamento comune, chiamato a ogni passo di gioco */
function ptWorldTick(dt){if(PT.pass||PT.prH){const p=PT.pass,on=p&&p.z-p.len<18;PT.prH=on?1:0;for(const o of props)o.visible=!(on&&o.position.z<p.z+6&&o.position.z>p.z-p.len-6)}tmFx(dt);pbTick(dt);ptOldUpd(S*dt);ptStripUpd(S*dt);zfUpd(S*dt);awMove(S*dt);ptEnvTick(dt);ptOmen(dt)}
function ptReset(){pbOff();PT.om=null;if(PT.sec&&PT.sec.on)PT.sec=null;PT.pass=null;PT.gap=null;PT.lim=null;PT.fork=null;PT.lanes.length=0;PT.dimT=1;tmOff();if(PT.prH){PT.prH=0;for(const o of props)o.visible=true}if(PTF)PTF.g.visible=false;ptStripClear();foClear();sgClear()}

/* pochi nemici nelle tappe con un protagonista (creatura, guardiano, passaggio) */
function ptSpawn(){spawnT=.5;const k=PT.k;if(ptCalm()||PT.done||window.__nosp||k==='segreta')return;
 if(k==='passo'){const p=PT.pass;if(p&&p.z<-46){pattern();spawnT=rnd(1,1.5);return}if(p&&p.z-p.len>-60)return;spawnE(Math.random()<.25?'crate':'scarabeo',LANES[p?p.st.l:2],-46);spawnT=rnd(1.8,2.6);return}
 if(k==='tempesta')return;
 if(k==='caccia'){if(PT.foeOut>0||foCinOn())return;for(const i of freeLanes(rint(1,2)))spawnE(Math.random()<.22?'crate':'scarabeo',LANES[i],-46-rnd(0,3));spawnT=rnd(1.9,2.7);return}
 if(PT.foe){if(enemies.filter(e=>!e.dead&&!e.d.mid&&!e.d.crate).length<3)spawnE('sciame',LANES[rint(0,4)],-46);spawnT=rnd(2.6,3.6)}}
/* fine di un'arena o di un boss: premio, poi si riparte o atterra Zarko */
function ptExit(){tS=0;const s=ptSt(),nx=ptNx();
 if(s.k==='zarko'){if(phaseT>.6&&ship.st==='off'&&S<.5){ship.st='land';ship.t=0;czDecide();shopM.visible=true;shopM.position.set(0,14,-20);shopM.rotation.set(0,0,0);camMode='shop';camK=2.2}
  if(ship.st==='idle'&&ship.t>1.1&&state==='play')openShop();return}
 if(!nx){if(phaseT>5&&state==='play'&&!evoQ.length&&(!SOUL.n||phaseT>9))rgWin();return}
 if(RG.got!==run.si){if(phaseT>2.3&&!evoQ.length&&(!SOUL.n||phaseT>6))rgReward();return}
 if(phaseT>1.5&&!evoQ.length){if(rsPlace())return;camMode='game';camK=5;ptGo();if(nx.k!=='zarko'){SND.rev();S=1}}}
