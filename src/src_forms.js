//@@DATA
/* ROGUELITE, tappa 4: FAMIGLIE e TRASFORMAZIONI. Ogni oggetto sta in una famiglia (L); con 3 oggetti della stessa famiglia nella stessa corsa il rover si
   trasforma: aspetto e potere nuovi fino a fine corsa (run.tf). L'oggetto attivo conta finche' lo porti; una trasformazione ottenuta non si perde. */
const RGF={
 natura:{c:0x7dd85a,n:['NATURA','NATURE'],tn:['Giungla a cingoli','Rolling Jungle'],td:['Liane spinose frustano chi si avvicina. A ogni ondata ricresci un po’.','Thorny vines lash anyone who gets close. You regrow a little every wave.'],
  ic:'<path d="M12 21V9M12 13C7 13 4 10 4 5c5 0 8 3 8 8zM12 10c0-4 3-6 8-6 0 5-3 8-8 8M8 21h8"/>',L:['paperella','lumaca','girasole','cactus','fungo','fischietto','seme']},
 giochi:{c:0xff9a2f,n:['GIOCHI','TOYS'],tn:['Gran luna park','Grand Carnival'],td:['Ogni 8 nemici distrutti partono fuochi d’artificio. L’oggetto attivo si ricarica al doppio.','Every 8 kills set off fireworks. Your active item recharges twice as fast.'],
  ic:'<circle cx="12" cy="10" r="7"/><path d="M12 3v14M5 10h14M7 5l10 10M17 5 7 15M12 17l-4 5h8z"/>',L:['yoyo','tamburo','trombetta','barattolo','pulsante','jukebox','scatolone','ombrello','palla','calamita']},
 tempesta:{c:0xfff07a,n:['TEMPESTA','STORM'],tn:['Occhio del ciclone','Eye of the Storm'],td:['Chi ti si avvicina brucia e gela insieme, e dal cielo cadono fulmini.','Anyone who gets close burns and freezes at once, and lightning falls from the sky.'],
  ic:'<path d="M7 14a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1A3.800 3.800 0 0 1 17 14M13 11l-3 5h4l-3 6"/>',L:['lacrima','brace','nocciolo','tuono','bilancia','prisma']},
 astri:{c:0x8ab8ff,n:['ASTRI','STARS'],tn:['Costellazione','Constellation'],td:['Cinque stelle ti girano attorno e sparano raggi, ognuna al suo bersaglio.','Five stars orbit you and fire beams, each at its own target.'],
  ic:'<path d="M5 17l5-9 6 4 4-7M5 17l9 3 2-8"/><circle cx="5" cy="17" r="1.500"/><circle cx="10" cy="8" r="1.500"/><circle cx="16" cy="12" r="1.500"/><circle cx="20" cy="5" r="1.500"/><circle cx="14" cy="20" r="1.500"/>',L:['stella','anello','specchio','lente','clessidra','borraccia','rampino','leva']},
 macchine:{c:0xc8d2dc,n:['MACCHINE','MACHINES'],tn:['Fortezza mobile','Rolling Fortress'],td:['Due torrette sparano con te. A ogni ondata si alza uno scudo.','Two turrets fire along with you. A shield goes up every wave.'],
  ic:'<path d="M3 20h18v-7H3zM6 13V8h4v5M14 13V8h4v5M8 8V3M16 8V3M7 16.500h10"/>',L:['ingranaggio','satellite','drone','scatola','orologio','cannone','bussola','doppiofondo','sterzata','cartello']},
 luce:{c:0xfff0c0,n:['LUCE','LIGHT'],tn:['Serafino a cingoli','Treaded Seraph'],td:['Ogni 4 secondi una lancia di luce attraversa la tua corsia e cancella i colpi nemici.','Every 4 seconds a lance of light sweeps your lane and erases enemy shots.'],
  ic:'<path d="M12 8v13M12 11C9 4 5 3 2 4c0 5 3 9 10 11M12 11c3-7 7-8 10-7 0 5-3 9-10 11"/><circle cx="12" cy="5" r="2"/>',L:['piuma','campana','custodi','cuore','silenzio','candela','rugiada']},
 ombra:{c:0xb08aff,n:['OMBRA','SHADOW'],tn:['Sovrano del vuoto','Void Sovereign'],td:['Riprendi metà della vita ceduta. Ogni 5 secondi il vuoto risucchia i nemici e ti cura.','You take back half the health you gave up. Every 5 seconds the void drains enemies and heals you.'],
  ic:'<path d="M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3z"/><circle cx="12" cy="12" r="2.500"/>',L:['corona','occhio','catena','cuorenero','falce','eco']}
};
for(const f in RGF)for(const id of RGF[f].L)RGI[id].g=f;
//@@CODE
const RF={on:Object.create(null),n:Object.create(null),look:{},cd:0,cd2:0,k:0,t:0,al:1};
const rfTag=id=>{const f=RGF[RGI[id].g];return f?rgT(f.n):''};
/* conta gli oggetti per famiglia e fa scattare le trasformazioni nuove (da rgSync e quando cambia l'oggetto attivo) */
function rfSync(){for(const f in RGF){RF.n[f]=0;RF.on[f]=0}if(!run){rfLook();return}
 for(const id of run.it||[])if(RGI[id])RF.n[RGI[id].g]++;if(run.ac&&RGI[run.ac.id])RF.n[RGI[run.ac.id].g]++;
 run.tf=(run.tf||[]).filter(f=>RGF[f]);for(const f in RGF)if(RF.n[f]>=3&&!run.tf.includes(f)){run.tf.push(f);rfNew(f)}
 for(const f of run.tf)RF.on[f]=1;rfLook()}
function rfNew(f){const F=RGF[f];SV.tfd=SV.tfd||{};SV.tfd[f]=1;if(f==='natura')rkRover('corteccia');if(f==='ombra'&&run.mh){const r=hp/maxHP();run.mh*=.5;hp=Math.max(1,maxHP()*r)}
 setTimeout(()=>{if(!run||state==='menu'||state==='over')return;const c=ui('stCard');c.style.setProperty('--c',hex(F.c));c.innerHTML=rgIcon(F.ic)+`<div><small>${$t('TRASFORMAZIONE','TRANSFORMATION')} · ${rgT(F.n)}</small><b>${rgT(F.tn)}</b><p>${rgT(F.td)}</p></div>`;
  c.hidden=false;retrig(c,'in');clearTimeout(c._t);c._t=setTimeout(()=>{c.hidden=true},3600);R.hop=1;fx.ring(R.x,.06,0,F.c,5,.7);fx.ring(R.x,.06,0,0xffffff,3,.45);SG.flash(R.x,1,0,F.c,4,.5);flashScreen(hex(F.c),.4,.5);SND.unlock();HAPT.play([20,40,30],1)},650)}
/* quanti oggetti della famiglia avresti prendendo questo: riga sulla scheda di scelta */
function rfCard(id){const g=RGI[id].g,F=RGF[g];if(!F||!run)return '';const swap=RGI[id].a&&run.ac&&RGI[run.ac.id]&&RGI[run.ac.id].g===g?1:0,n=(RF.n[g]||0)+1-swap,own=(run.tf||[]).includes(g);
 const pt=RGI[id].pl==null?'':`<u style="color:${n>=3&&!own?'#000':'#fff'};text-decoration:none"> · ${plTag(id)}</u>`;
 return `<em class="fam${n>=3&&!own?' full':''}" style="--f:${hex(F.c)}">${rgT(F.n)}${own?'':` ${Math.min(3,n)}/3`}${n>=3&&!own?` · ${rgT(F.tn).toUpperCase()}`:''}${pt}</em>`}
/* ogni passo (da rxPlay) */
function rfPlay(dt,firing,live,u){RF.t+=dt;const x=R.x,on=RF.on;
 for(const f in RF.look){const g=RF.look[f];if(!g.visible)continue;if(f==='astri'){g.rotation.y=RF.t*1.5}else if(f==='luce'){const a=Math.sin(RF.t*3)*.16;g.userData.w[0].rotation.y=-a;g.userData.w[1].rotation.y=a}else if(f==='tempesta')g.rotation.y=RF.t*.9;else if(f==='ombra')g.rotation.y=-RF.t*.7}
 if(!live||dying)return;const cd=RG.cd;
 if(on.natura&&!(cd.tfN>0)){const e=rgNear(x,-1,null,9.5);if(e){cd.tfN=1.3;for(const s of[-.5,.5])ZAP.bolt(x+s,.5,-.6,e.x,e.y+.4,e.z,0x7dd85a,{w:.15,life:.3,jag:.16,n:9});fx.spark(e.x,e.y+.4,e.z,0x7dd85a,8,6);SND.rg('bite',x);hitE(e,26*u,'@liane')}}
 if(on.tempesta){if(!(cd.tfT>0)){cd.tfT=.5;for(const e of enemies)if(rxOk(e)&&e.z>-10&&e.z<2){e.slow=Math.max(e.slow||0,.7);axDot(e,7*u,1,0xff6a00,'@fuoco')}}
  if(!(cd.tfT2>0)){let b=null,k=0;for(const e of enemies)if(rxOk(e)&&e.z>-28&&e.z<-1&&Math.random()*++k<1)b=e;if(b){cd.tfT2=1.5;ZAP.bolt(b.x+rnd(-1.5,1.5),12,b.z,b.x,b.y+.3,b.z,0xfff07a,{w:.2,life:.28,jag:.2,n:10});fx.flash(b.x,b.y+.4,b.z,0xffffff,2,.16);SND.rg('zap',b.x);hitE(b,24*u,'@tempesta')}}
  if(SV.fx&&Math.random()<dt*8){const a=rnd(0,6.28);SG.add({x:x+Math.cos(a)*1.9,y:.3,z:Math.sin(a)*1.9,vx:-Math.sin(a)*3,vy:.5,vz:Math.cos(a)*3,life:.5,s0:.12,s1:0,c:CC(Math.random()<.5?0xff8a3d:0x9ff3ff),k:.8,scroll:0})}}
 if(on.astri&&!(cd.tfA>0)){let n=0;const g=RF.look.astri;for(const e of enemies){if(!rxOk(e)||e.z>1||e.z<-26)continue;const a=n*1.2566+RF.t*1.5;ZAP.bolt(x+Math.sin(a)*1.7,1.45,Math.cos(a)*1.7,e.x,e.y+.4,e.z,0xcfe2ff,{w:.12,life:.2,jag:.02,n:4});fx.spark(e.x,e.y+.4,e.z,0x8ab8ff,5,5);hitE(e,18*u,'@astri');if(++n>=5)break}if(n){cd.tfA=2.2;SND.rg('sign')}}
 if(on.macchine&&firing&&!(cd.tfM>0)){cd.tfM=.2;RF.al*=-1;const e=rgNear(x,-4,null,28),px=x+RF.al*.92,vx=e?clamp((e.x-px)/Math.max(2,-1-e.z)*28,-9,9):0;addShot('b',0xffb000,px,.95,-.9,vx,-28,6*u,'@torrette')}
 if(on.luce&&!(cd.tfL>0)&&enemies.some(e=>rxOk(e)&&e.z<0&&Math.abs(e.x-x)<1.1+e.d.r)){cd.tfL=4;fx.beam(x,.7,-1.5,-44,0xfff0c0,1.5,.26);fx.beam(x,.7,-1.5,-44,0xffffff,.6,.2);SND.rg('lance',x);shake(.08);
  for(const e of enemies)if(rxOk(e)&&e.z<0&&Math.abs(e.x-x)<1+e.d.r)hitE(e,42*u,'@serafino');for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(!q.lob&&q.z<1&&q.z>-32&&Math.abs(q.x-x)<1){fx.spark(q.x,q.y,q.z,0xfff0c0,3,4);put(q.k,q.m);eshots.splice(i,1)}}}
 if(on.ombra&&!(cd.tfO>0)&&enemies.some(e=>rxOk(e)&&e.z>-24&&e.z<1)){cd.tfO=5;fx.ring(x,.06,-7,0xb08aff,9,.6);fx.ring(x,.06,-7,0x7a5cff,5,.45);SND.rg('pact');let n=0;for(const e of enemies)if(rxOk(e)&&e.z>-24&&e.z<1){n++;if(!e.d.boss){const d=clamp(x-e.x,-1,1);e.x+=d;e.bx+=d;e.slow=Math.max(e.slow||0,1.2)}SG.add({x:e.x,y:e.y+.5,z:e.z,vx:(x-e.x)*1.6,vy:.2,vz:-e.z*1.6,life:.6,s0:.3,s1:.05,c:CC(0xb08aff),k:.9,scroll:0});hitE(e,16*u,'@vuoto')}rxHeal(Math.min(.04,.008*n),0)}}
function rfKill(){if(RF.on.giochi&&++RF.k>=8){RF.k=0;const u=rgU(),C=[0xff6ec7,0x37e0ff,0xfff07a,0x7dffb0,0xff9a2f];for(let i=0;i<5;i++)rxHoming(rgNear(R.x+(i-2)*1.6,-10,null,30),R.x+(i-2)*.3,-.5,(i-2)*4.5,-10,22*u,C[i],'@fuochi',C[i]);for(let i=0;i<3;i++)SG.flash(R.x+rnd(-3,3),rnd(2.5,4.5),rnd(-12,-5),C[rint(0,4)],2.6,.4);SND.rg('juke')}}
/* inizio di un'ondata o del boss (da rxActTick) */
function rfWave(){if(RF.on.natura)rxHeal(.05,0);if(RF.on.macchine){shield=Math.max(shield,15);SND.shieldUp()}}

/* ---------- aspetto: un gruppo per trasformazione, costruito la prima volta ---------- */
const RFD={
 natura(g){const v=ZM(0x3aa05c,.9),l=ZM(0x9ad86a,.9);for(let i=0;i<4;i++){const t=P('tor',v,1.12,.78,1.5,0,.66,-.75+i*.45,g);t.rotation.z=i%2?.14:-.14}
  for(let i=0;i<16;i++){const s=i%2?1:-1,z=-1+i*.13;const f=P('oct',l,.22,.08,.34,s*(.84+(i%3)*.08),.62+(i%4)*.17,z,g);f.rotation.set(.3,s*.8,s*(.5+(i%3)*.2))}
  for(const p of[[-.62,1.1,.5],[.66,1.02,.1],[-.5,1.05,-.6]]){P('ico',ZM(0xff7ac0,.8),.3,.22,.3,p[0],p[1],p[2],g);P('sph',ZG(0xffc83d),.13,.12,.13,p[0],p[1]+.1,p[2],g)}},
 giochi(g){for(const s of[-1,1])P('cyl',ZM(0xfff6e6,.8),.06,1.7,.06,s*.86,1.35,.5,g);const C=[0xff7ac0,0x7fd0c8,0xffc83d,0x9ad86a,0xff9a2a];
  for(let i=0;i<9;i++){const u=i/8*2-1;P('sph',ZG(C[i%5]),.17,.2,.17,u*.86,2.18-.34*(1-u*u),.5,g)}for(const s of[-1,1]){const f=P('cone',ZM(s<0?0xff7ac0:0x2a8a9a,.8),.34,.34,.06,s*1.04,2.1,.5,g);f.rotation.z=-s*Math.PI/2}
  for(let i=0;i<6;i++)for(const s of[-1,1])P('box',ZM(i%2?0xfff6e6:0xff7ac0,.8),.07,.3,.3,s*.9,.62,-.85+i*.32,g)},
 tempesta(g){const c=MS(0x5a6478),d=MS(0x8a96aa);for(let i=0;i<4;i++){const a=i*1.571,x=Math.cos(a)*1.45,z=Math.sin(a)*1.45;P('sph',c,.46,.3,.42,x,1.7,z,g);P('sph',d,.34,.26,.34,x+.17,1.78,z+.1,g);P('sph',c,.3,.22,.3,x-.18,1.68,z-.08,g);const b=P('box',GL(0xfff07a),.07,.34,.05,x,1.44,z,g);b.rotation.z=.4;P('box',GL(0xfff07a),.06,.28,.05,x+.03,1.2,z,g).rotation.z=-.4}},
 astri(g){for(let i=0;i<5;i++){const a=i*1.2566,x=Math.sin(a)*1.7,z=Math.cos(a)*1.7;P('oct',ZG(0xfff6e6),.2,.52,.2,x,1.45,z,g);P('oct',ZG(0x6a7aff),.46,.18,.18,x,1.45,z,g);P('oct',ZG(0x6a7aff),.18,.18,.46,x,1.45,z,g)}},
 macchine(g){const m=MS(0x6a7684),k=MS(0x2b2f36);for(const s of[-1,1]){P('box',m,.4,.42,.8,s*.95,.9,.05,g);P('box',k,.44,.12,.5,s*.95,1.14,.05,g);for(const q of[-.09,.09]){P('cyl',k,.1,.85,.1,s*.95+q,.95,-.72,g).rotation.x=Math.PI/2;P('cyl',GL(0xffb000),.08,.06,.08,s*.95+q,.95,-1.16,g).rotation.x=Math.PI/2}P('box',GL(0xffb000),.05,.1,.4,s*1.17,.95,.1,g);P('cyl',m,.06,.7,.06,s*.8,1.5,.35,g)}P('box',m,1.500,.3,.14,0,.62,-1.2,g)},
 luce(g){g.userData.w=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.42,1.1,.45);g.add(w);for(let i=0;i<5;i++){const L=1.500-.17*i,a=.95-.32*i,f=P('oct',i%2?GL(0xfff0c0):M(0xffffff),L,.2,.09,s*Math.cos(a)*L*.5,Math.sin(a)*L*.5+.05,.03*i,w);f.rotation.z=s*a}P('oct',GL(0xffe0a0),.26,.26,.2,0,0,0,w);return w})},
 ombra(g){const d=ZM(0x140a07,.8),v=ZG(0x6a7aff);for(let i=0;i<7;i++){const a=i*.8976,x=Math.sin(a)*1.45,z=Math.cos(a)*1.45;const s=P('oct',d,.24,.9+.24*(i%2),.24,x,1.1,z,g);s.rotation.set(Math.cos(a)*.35,0,-Math.sin(a)*.35);P('oct',v,.1,.44,.1,x*1.09,1.1,z*1.09,g)}}
};
const RFP={natura:'g',giochi:'g',tempesta:'g',astri:'g',macchine:'ch',luce:'ch',ombra:'g'};
function rfLook(){const on=state!=='menu'&&state!=='warp'&&!!run,V=run&&run.tf?run.tf.slice(-2):[];/* al massimo due trasformazioni addosso: i poteri restano tutti */for(const f in RFD){const h=on&&RF.on[f]===1&&V.includes(f);let g=RF.look[f];if(!g){if(!h)continue;g=RF.look[f]=new THREE.Group();RFD[f](g);castAll(g);(R[RFP[f]]||R.g).add(g);btReg(g)}g.visible=h}}
/* elenco nella Raccolta */
function rfCatalog(){const f=SV.tfd||{},K=Object.keys(RGF);return `<p class="cth">${$t('TRASFORMAZIONI','TRANSFORMATIONS')} <em>${K.filter(k=>f[k]).length}/${K.length}</em></p><p class="mhint">${$t('Tre oggetti della stessa famiglia nella stessa corsa trasformano il rover','Three items of the same family in one run transform the rover')}</p>`+
 K.map(k=>{const F=RGF[k],ok=f[k];return `<div class="wr px${ok?'':' lk'}" style="--ic:${hex(F.c)}"><span class="ic">${rgIcon(F.ic)}</span><div><b>${ok?rgT(F.tn):'???'}</b><small>${ok?rgT(F.td):$t(`3 oggetti ${rgT(F.n)}`,`3 ${rgT(F.n)} items`,`3 objetos ${rgT(F.n)}`)}</small></div><span class="ctg">${rgT(F.n)}</span></div>`}).join('')}
